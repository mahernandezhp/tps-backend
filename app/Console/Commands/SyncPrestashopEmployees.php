<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use App\Models\User;
use Illuminate\Support\Facades\DB;

class SyncPrestashopEmployees extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'sync:employees';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Sync Prestashop employees to the native Laravel users table';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $this->info('Starting sync of Prestashop employees...');

        try {
            // Query legacy DB. 'legacy' connection automatically adds 'ps_' prefix.
            $employees = DB::connection('legacy')->table('employee')->get();
            $count = 0;

            foreach ($employees as $emp) {
                $name = trim($emp->firstname . ' ' . $emp->lastname);
                if (empty($name)) {
                    $name = 'Employee ' . $emp->id_employee;
                }

                User::updateOrCreate(
                    ['email' => $emp->email],
                    [
                        'name' => $name,
                        'password' => $emp->passwd, // Legacy hash. Might require custom Auth provider if it's MD5.
                        'is_admin' => true, // Assuming employees have admin access
                        'ps_id_employee' => $emp->id_employee,
                        'ps_id_profile' => $emp->id_profile,
                        'ps_id_lang' => $emp->id_lang,
                        'ps_lastname' => $emp->lastname,
                        'ps_firstname' => $emp->firstname,
                        'ps_stats_date_from' => $emp->stats_date_from,
                        'ps_stats_date_to' => $emp->stats_date_to,
                        'ps_bo_color' => $emp->bo_color,
                        'ps_bo_theme' => $emp->bo_theme,
                        'ps_bo_uimode' => $emp->bo_uimode,
                        'ps_active' => $emp->active,
                    ]
                );
                $count++;
            }

            $this->info("Successfully synced $count employees!");
            return Command::SUCCESS;
            
        } catch (\Exception $e) {
            $this->error('Failed to sync employees: ' . $e->getMessage());
            return Command::FAILURE;
        }
    }
}
