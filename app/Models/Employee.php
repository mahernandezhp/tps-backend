<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class Employee extends Authenticatable
{
    use HasApiTokens, Notifiable;

    protected $connection = 'legacy';
    protected $table = 'employee';
    protected $primaryKey = 'id_employee';
    public $timestamps = false; // ps_employee doesn't have standard created_at/updated_at

    /**
     * Override the password column for authentication.
     */
    public function getAuthPassword()
    {
        return $this->passwd;
    }
    
    /**
     * The name of the "remember me" token column.
     * Prestashop doesn't have remember_token natively.
     */
    public function getRememberTokenName()
    {
        return '';
    }

    protected $hidden = [
        'passwd',
    ];
}
