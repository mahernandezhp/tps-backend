<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use App\Models\Category;
use App\Models\Product;
use App\Models\User;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Testimonial;
use Illuminate\Support\Str;

class ImportPrestashopData extends Command
{
    protected $signature = 'app:import-prestashop';
    protected $description = 'Import all data from Prestashop legacy database (Spanish only)';

    public function handle()
    {
        $this->info('Iniciando migración total desde Prestashop...');

        try {
            DB::connection('legacy')->getPdo();
        } catch (\Exception $e) {
            $this->error('No se pudo conectar a "legacy": ' . $e->getMessage());
            return 1;
        }

        DB::statement('SET FOREIGN_KEY_CHECKS=0;');
        OrderItem::truncate();
        Order::truncate();
        Testimonial::truncate();
        User::truncate();
        Product::truncate();
        Category::truncate();
        DB::statement('SET FOREIGN_KEY_CHECKS=1;');

        $this->importCategories();
        $this->importProducts();
        $userMapping = $this->importUsers();
        $this->importOrders($userMapping);
        $this->importTestimonials();
        
        $this->info('¡Migración completada exitosamente!');
        return 0;
    }

    private function importCategories()
    {
        $this->info('Migrando categorías...');
        $legacyCategories = DB::connection('legacy')
            ->table('category as c')
            ->join('category_lang as cl', 'c.id_category', '=', 'cl.id_category')
            ->where('cl.id_lang', 3)
            ->get(['c.id_category', 'c.id_parent', 'c.active', 'cl.name', 'cl.description', 'cl.meta_title', 'cl.meta_description', 'cl.meta_keywords']);

        $categoryMapping = [];

        $this->withProgressBar($legacyCategories, function ($cat) use (&$categoryMapping) {
            $newCat = Category::create([
                'id' => $cat->id_category, // Force ID to maintain relationships
                'name' => $cat->name ?: 'Sin Nombre',
                'slug' => Str::slug($cat->name) . '-' . $cat->id_category,
                'description' => $cat->description,
                'is_active' => $cat->active,
                'meta_title' => $cat->meta_title,
                'meta_description' => $cat->meta_description,
                'meta_keywords' => $cat->meta_keywords,
                'parent_id' => null,
            ]);
            $categoryMapping[$cat->id_category] = $newCat->id;
        });

        $this->newLine();
        $this->info('Actualizando jerarquía...');

        foreach ($legacyCategories as $cat) {
            if ($cat->id_parent > 0 && isset($categoryMapping[$cat->id_parent])) {
                Category::where('id', $categoryMapping[$cat->id_category])->update([
                    'parent_id' => $categoryMapping[$cat->id_parent]
                ]);
            }
        }
    }

    private function importProducts()
    {
        $this->info('Migrando productos...');
        $legacyProducts = DB::connection('legacy')
            ->table('product as p')
            ->join('product_lang as pl', 'p.id_product', '=', 'pl.id_product')
            ->where('pl.id_lang', 3)
            ->get([
                'p.id_product', 
                'p.id_category_default', 
                'p.reference as sku', 
                'p.price', 
                'p.active', 
                'p.quantity',
                'pl.name', 
                'pl.description', 
                'pl.description_short',
                'pl.meta_title',
                'pl.meta_description',
                'pl.meta_keywords'
            ]);

        $this->withProgressBar($legacyProducts, function ($prod) {
            Product::create([
                'id' => $prod->id_product, // Force ID
                'category_id' => $prod->id_category_default > 0 ? $prod->id_category_default : null,
                'name' => $prod->name ?: 'Sin Nombre',
                'slug' => Str::slug($prod->name) . '-' . $prod->id_product,
                'sku' => $prod->sku,
                'description' => $prod->description,
                'short_description' => $prod->description_short,
                'price' => $prod->price > 0 ? $prod->price : 0,
                'stock_quantity' => $prod->quantity ?: 0,
                'is_active' => $prod->active,
                'meta_title' => $prod->meta_title,
                'meta_description' => $prod->meta_description,
                'meta_keywords' => $prod->meta_keywords,
            ]);
        });
        $this->newLine();
    }

    private function importUsers()
    {
        $this->info('Migrando empleados y clientes...');
        $employees = DB::connection('legacy')->table('employee')->get();
        $customers = DB::connection('legacy')->table('customer')->get();

        $defaultPassword = Hash::make('12345678');
        $userMapping = [];

        foreach ($employees as $emp) {
            if (!User::where('email', $emp->email)->exists()) {
                User::create([
                    'name' => trim($emp->firstname . ' ' . $emp->lastname),
                    'email' => $emp->email,
                    'password' => $defaultPassword,
                    'is_admin' => true,
                ]);
            }
        }

        $this->withProgressBar($customers, function ($cust) use ($defaultPassword, &$userMapping) {
            $user = User::where('email', $cust->email)->first();
            if (!$user) {
                $user = User::create([
                    'name' => trim($cust->firstname . ' ' . $cust->lastname),
                    'email' => $cust->email ?: 'user'.$cust->id_customer.'@todoparasoldar.com',
                    'password' => $defaultPassword,
                    'is_admin' => false,
                ]);
            }
            $userMapping[$cust->id_customer] = $user->id;
        });
        $this->newLine();
        return $userMapping;
    }

    private function importOrders($userMapping)
    {
        $this->info('Migrando pedidos y detalles...');
        $orders = DB::connection('legacy')->table('orders')->get();

        $this->withProgressBar($orders, function ($ord) use ($userMapping) {
            $user_id = isset($userMapping[$ord->id_customer]) ? $userMapping[$ord->id_customer] : null;

            $newOrder = Order::create([
                'id' => $ord->id_order,
                'user_id' => $user_id,
                'reference' => 'ORD-' . str_pad($ord->id_order, 6, '0', STR_PAD_LEFT),
                'total_amount' => $ord->total_paid_real > 0 ? $ord->total_paid_real : 0,
                'status' => 'completed',
                'payment_method' => $ord->payment,
                'created_at' => $ord->date_add,
            ]);

            $details = DB::connection('legacy')->table('order_detail')->where('id_order', $ord->id_order)->get();
            foreach ($details as $det) {
                OrderItem::create([
                    'order_id' => $newOrder->id,
                    'product_id' => Product::where('id', $det->product_id)->exists() ? $det->product_id : null,
                    'product_name' => $det->product_name,
                    'unit_price' => $det->product_price > 0 ? $det->product_price : 0,
                    'quantity' => $det->product_quantity > 0 ? $det->product_quantity : 1,
                    'total' => ($det->product_price * $det->product_quantity) > 0 ? ($det->product_price * $det->product_quantity) : 0,
                ]);
            }
        });
        $this->newLine();
    }

    private function importTestimonials()
    {
        $this->info('Migrando testimonios...');
        if (!DB::connection('legacy')->getSchemaBuilder()->hasTable('testimonials')) {
            $this->info('Tabla de testimonios no encontrada, saltando...');
            return;
        }

        $testimonials = DB::connection('legacy')->table('testimonials')->get();
        $this->withProgressBar($testimonials, function ($test) {
            Testimonial::create([
                'title' => $test->testimonial_title,
                'submitter_name' => $test->testimonial_submitter_name,
                'message' => $test->testimonial_main_message,
                'from_location' => $test->_from,
                'image_path' => $test->testimonial_img,
                'is_active' => $test->status === 'Active',
                'created_at' => $test->date_added,
            ]);
        });
        $this->newLine();
    }
}
