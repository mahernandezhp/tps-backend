<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Support\Str;

class SyncLegacyData extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'sync:legacy-data';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Sincroniza categorías y productos de la base de datos legacy (Prestashop) a la nueva estructura Headless.';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $this->info('Iniciando sincronización de datos desde Prestashop...');

        // $this->syncCategories();
        // $this->syncProducts();
        // $this->syncCustomers();
        $this->syncAddresses();

        $this->info('¡Sincronización completada exitosamente!');
    }

    private function syncCategories()
    {
        $this->info('Sincronizando categorías...');
        
        $categories = DB::connection('legacy')
            ->table('category as c')
            ->join('category_lang as cl', 'c.id_category', '=', 'cl.id_category')
            ->where('cl.id_lang', 1) // Asumiendo Español como 1
            ->get();

        $bar = $this->output->createProgressBar(count($categories));

        foreach ($categories as $cat) {
            // Prestashop has Root category (1) and Home (2)
            if ($cat->id_category <= 2) continue;

            Category::updateOrCreate(
                ['id' => $cat->id_category],
                [
                    'name' => $cat->name,
                    'slug' => ($cat->link_rewrite ?: Str::slug($cat->name)) . '-' . $cat->id_category,
                    'description' => strip_tags($cat->description),
                    'meta_title' => $cat->meta_title,
                    'meta_description' => $cat->meta_description,
                    'meta_keywords' => $cat->meta_keywords,
                    'is_active' => $cat->active,
                    'parent_id' => $cat->id_parent > 2 ? $cat->id_parent : null,
                ]
            );
            $bar->advance();
        }
        $bar->finish();
        $this->newLine();
    }

    private function syncProducts()
    {
        $this->info('Sincronizando productos...');

        $products = DB::connection('legacy')
            ->table('product as p')
            ->join('product_lang as pl', 'p.id_product', '=', 'pl.id_product')
            ->where('pl.id_lang', 1)
            ->get();

        $bar = $this->output->createProgressBar(count($products));

        foreach ($products as $prod) {
            $categoryId = $prod->id_category_default > 2 ? $prod->id_category_default : null;
            if ($categoryId && !Category::where('id', $categoryId)->exists()) {
                $categoryId = null;
            }

            Product::updateOrCreate(
                ['id' => $prod->id_product],
                [
                    'category_id' => $categoryId,
                    'name' => $prod->name,
                    'slug' => ($prod->link_rewrite ?: Str::slug($prod->name)) . '-' . $prod->id_product,
                    'sku' => $prod->reference ?: null,
                    'description' => $prod->description,
                    'short_description' => $prod->description_short,
                    'price' => $prod->price,
                    'stock_quantity' => $prod->quantity ?? 0,
                    'meta_title' => $prod->meta_title,
                    'meta_description' => $prod->meta_description,
                    'meta_keywords' => $prod->meta_keywords,
                    'is_active' => $prod->active,
                ]
            );
            $bar->advance();
        }
        $bar->finish();
        $this->newLine();
    }

    private function syncCustomers()
    {
        $this->info('Sincronizando clientes...');
        
        try {
            $customers = DB::connection('legacy')->table('customer')->get();
            $bar = $this->output->createProgressBar(count($customers));
            
            foreach ($customers as $customer) {
                \App\Models\User::updateOrCreate(
                    ['email' => $customer->email],
                    [
                        'id' => $customer->id_customer, // Try to keep ID if possible
                        'name' => trim($customer->firstname . ' ' . $customer->lastname),
                        'password' => $customer->passwd, // Legacy hash, may need password reset
                        'created_at' => $customer->date_add,
                        'updated_at' => $customer->date_upd
                    ]
                );
                $bar->advance();
            }
            $bar->finish();
            $this->newLine();
        } catch (\Exception $e) {
            $this->error('Error sincronizando clientes: ' . $e->getMessage());
        }
    }

    private function syncAddresses()
    {
        $this->info('Sincronizando direcciones...');
        
        try {
            $addresses = DB::connection('legacy')->table('address')->get();
            $bar = $this->output->createProgressBar(count($addresses));
            
            foreach ($addresses as $address) {
                // Ensure customer exists
                if (!\App\Models\User::where('id', $address->id_customer)->exists()) {
                    $bar->advance();
                    continue;
                }

                \App\Models\Address::updateOrCreate(
                    ['id' => $address->id_address],
                    [
                        'user_id' => $address->id_customer,
                        'first_name' => $address->firstname,
                        'last_name' => $address->lastname,
                        'address1' => $address->address1,
                        'address2' => $address->address2,
                        'city' => $address->city,
                        'state' => 'ND', // Default mapping
                        'zipcode' => $address->postcode,
                        'phone' => isset($address->phone) ? $address->phone : (isset($address->phone_mobile) ? $address->phone_mobile : null),
                        'created_at' => $address->date_add,
                        'updated_at' => $address->date_upd
                    ]
                );
                $bar->advance();
            }
            $bar->finish();
            $this->newLine();
        } catch (\Exception $e) {
            $this->error('Error sincronizando direcciones: ' . $e->getMessage());
        }
    }
}
