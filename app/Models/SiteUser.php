<?php

namespace App\Models;

use App\HasUserStamp;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class SiteUser extends Model
{
    use HasUserStamp;

    protected $table = 'site_users';

    protected $fillable = [
        'site_id',
        'user_id',
        'userCreated_id',
        'userUpdated_id'
    ];

    public function site()
    {
        return $this->belongsTo(Site::class);
    }

    public function userCreated(): BelongsTo
    {
        return $this->belongsTo(User::class, 'userCreated_id');
    }

    public function userUpdated(): BelongsTo
    {
        return $this->belongsTo(User::class, 'userUpdated_id');
    }
}
