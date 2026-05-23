<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class Customer extends Authenticatable
{
    use HasApiTokens, Notifiable;

    protected $connection = 'legacy';
    protected $table = 'customer';
    protected $primaryKey = 'id_customer';
    protected $guarded = [];
    
    // ps_customer has date_add and date_upd instead of created_at / updated_at
    const CREATED_AT = 'date_add';
    const UPDATED_AT = 'date_upd';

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
        'secure_key',
    ];
}
