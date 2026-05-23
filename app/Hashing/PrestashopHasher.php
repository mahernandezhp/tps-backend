<?php

namespace App\Hashing;

use Illuminate\Contracts\Hashing\Hasher as HasherContract;

class PrestashopHasher implements HasherContract
{
    /**
     * Hash the given value using modern Bcrypt instead of legacy MD5.
     */
    public function make($value, array $options = [])
    {
        return password_hash($value, PASSWORD_BCRYPT);
    }

    /**
     * Check the given plain value against a hash.
     * Intelligent check: if it looks like Bcrypt, use Bcrypt. Otherwise, fallback to MD5.
     */
    public function check($value, $hashedValue, array $options = [])
    {
        if (strlen($hashedValue) === 0) {
            return false;
        }
        
        // Check if the hash is a standard Bcrypt hash (begins with $2y$)
        if (str_starts_with($hashedValue, '$2y$') || str_starts_with($hashedValue, '$2a$')) {
            return password_verify($value, $hashedValue);
        }

        // Fallback to legacy Prestashop MD5
        $cookieKey = env('PRESTASHOP_COOKIE_KEY', '');
        return md5($cookieKey . $value) === $hashedValue;
    }

    /**
     * Check if the given hash has been hashed using the given options.
     */
    public function needsRehash($hashedValue, array $options = [])
    {
        return false;
    }

    /**
     * Get information about the given hashed value.
     */
    public function info($hashedValue)
    {
        return [
            'algo' => 'md5',
            'algoName' => 'md5',
            'options' => [],
        ];
    }
}
