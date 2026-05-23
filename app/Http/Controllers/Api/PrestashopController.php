<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class PrestashopController extends Controller
{
    /**
     * Display a listing of the resource dynamically from Prestashop DB.
     */
    public function index(Request $request, $table)
    {
        try {
            // The 'legacy' connection already adds the 'ps_' prefix.
            // So requesting /apis/prestashop/product will query 'ps_product'
            $query = DB::connection('legacy')->table($table);
            
            // Allow basic filtering via query params
            $filters = $request->except(['page', 'limit']);
            foreach ($filters as $column => $value) {
                // Ensure no complex arrays to avoid exceptions
                if (is_scalar($value)) {
                    $query->where($column, $value);
                }
            }
            
            $limit = $request->input('limit', 15);
            $results = $query->paginate($limit);
            
            return response()->json($results);
        } catch (\Exception $e) {
            return response()->json([
                'error' => 'Table not found or invalid query.',
                'message' => config('app.debug') ? $e->getMessage() : 'An error occurred'
            ], 404);
        }
    }

    /**
     * Display the specified resource dynamically.
     */
    public function show($table, $id)
    {
        try {
            // Assume primary key is id_{table} for Prestashop (e.g. id_product)
            $primaryKey = 'id_' . $table;
            
            // For _lang tables, primary key is usually id_{base_table}
            if (str_ends_with($table, '_lang')) {
                 $baseTable = str_replace('_lang', '', $table);
                 $primaryKey = 'id_' . $baseTable;
            }

            // Find by primary key
            $record = DB::connection('legacy')->table($table)->where($primaryKey, $id)->first();
            
            if (!$record) {
                // Fallback to standard 'id' column if it exists
                $record = DB::connection('legacy')->table($table)->where('id', $id)->first();
            }

            if (!$record) {
                return response()->json(['error' => 'Record not found.'], 404);
            }

            return response()->json($record);
        } catch (\Exception $e) {
            return response()->json([
                'error' => 'Table not found or invalid query.',
                'message' => config('app.debug') ? $e->getMessage() : 'An error occurred'
            ], 404);
        }
    }
}
