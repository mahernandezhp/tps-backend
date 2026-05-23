<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use App\Models\ProductImage;
use App\Models\Product;

class ImportImages extends Command
{
    protected $signature = 'app:import-images';
    protected $description = 'Import product images from Prestashop DB';

    public function handle()
    {
        $this->info('Migrando imágenes...');
        
        DB::statement('SET FOREIGN_KEY_CHECKS=0;');
        ProductImage::truncate();
        DB::statement('SET FOREIGN_KEY_CHECKS=1;');

        // Check if ps_image exists
        if (!DB::connection('legacy')->getSchemaBuilder()->hasTable('image')) {
            $this->error('Tabla ps_image no encontrada.');
            return 1;
        }

        $images = DB::connection('legacy')
            ->table('image as i')
            ->leftJoin('image_lang as il', function($join) {
                $join->on('i.id_image', '=', 'il.id_image')
                     ->where('il.id_lang', '=', 3);
            })
            ->get(['i.id_image', 'i.id_product', 'i.cover', 'il.legend']);

        $this->withProgressBar($images, function ($img) {
            // Verify if product exists
            if (Product::where('id', $img->id_product)->exists()) {
                
                // Generar path de Prestashop (ej. 123 -> 1/2/3/123.jpg)
                $pathChars = str_split((string)$img->id_image);
                $folderPath = implode('/', $pathChars);
                $remoteUrl = "https://todoparasoldar.com.mx/img/p/{$folderPath}/{$img->id_image}.jpg";
                
                // Si el modelo antiguo no usaba carpetas sino directamente ID,
                // usualmente se intenta la ruta nueva. Guardaremos la URL completa.
                ProductImage::create([
                    'product_id' => $img->id_product,
                    'image_path' => $remoteUrl,
                    'alt_text' => $img->legend ?: '',
                    'is_primary' => $img->cover ? true : false,
                ]);
            }
        });

        $this->newLine();
        $this->info('¡Imágenes migradas exitosamente!');
        return 0;
    }
}
