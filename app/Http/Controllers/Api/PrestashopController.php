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
            
            // Allow basic and advanced filtering via query params
            $filters = $request->except(['page', 'limit']);
            foreach ($filters as $column => $value) {
                if (is_scalar($value)) {
                    // Basic exact match: ?column=value
                    $query->where($column, $value);
                } elseif (is_array($value)) {
                    // Advanced match: ?column[operator]=value (e.g. ?price[gt]=100)
                    $operators = [
                        'eq' => '=', 'neq' => '!=',
                        'gt' => '>', 'gte' => '>=',
                        'lt' => '<', 'lte' => '<=',
                        'like' => 'LIKE'
                    ];
                    foreach ($value as $op => $val) {
                        if (array_key_exists($op, $operators)) {
                            $query->where($column, $operators[$op], $op === 'like' ? "%{$val}%" : $val);
                        }
                    }
                }
            }
            
            // Allow sorting via ?sort_by=column&sort_dir=desc
            if ($request->has('sort_by')) {
                $dir = strtolower($request->input('sort_dir', 'asc')) === 'desc' ? 'desc' : 'asc';
                $query->orderBy($request->input('sort_by'), $dir);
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
