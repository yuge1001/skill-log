<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});

use App\Http\Controllers\SkillController;

Route::get('/api/skills', [SkillController::class, 'index']);
Route::post('/api/skills', [SkillController::class, 'store']);
// {skill} の部分に「更新したいデータのID」が入ってきます（例: /api/skills/1）
Route::patch('/api/skills/{skill}', [SkillController::class, 'update']);
// ★追加：特定のIDのスキルを削除するルート
Route::delete('/api/skills/{skill}', [SkillController::class, 'destroy']);