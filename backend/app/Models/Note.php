<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
//model de la note pour gérer les données des notes 
class Note extends Model
{
    protected $fillable = ['title', 'content', 'priority', 'user_id'];
}