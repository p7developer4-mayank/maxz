<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    use HasFactory;

    // This is the specific code that fixes the "MassAssignmentException"
    protected $fillable = [
        'name',
        'price',
        'stock',
        'image',
    ];
}