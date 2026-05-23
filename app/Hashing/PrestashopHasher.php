<?php

namespace App\Hashing;

use Illuminate\Contracts\Hashing\Hasher as HasherContract;

class PrestashopHasher implements HasherContract
{
    /**
     * Hash the given value.
     */
    public function make($value, array $options = [])
    {
        $cookieKey = env('PRESTASHOP_COOKIE_KEY', '');
        return md5($cookieKey . $value);
    }

    /**
     * Check the given plain value against a hash.
     */
    public function check($value, $hashedValue, array $options = [])
    {
        if (strlen($hashedValue) === 0) {
            return false;
        }
        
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
