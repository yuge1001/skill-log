<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Skill; // ← ★忘れずに！「Skillの取扱説明書を使うよ」という宣言

class SkillController extends Controller
{
    public function index()
    {
        // 以前の作り置きデータは消して、冷蔵庫（データベース）から全部持ってくる！
        return Skill::all();

    }


    public function store(Request $request)
    {

        $request->validate([
           'name' => 'required|string|max:255', // 必須(required)・文字(string)・255文字以内
           'status' => 'required|in:Learning,Next,Done', // この3つのどれかじゃないとダメ
         ]);   

        // 1. 新しい空の箱を作る
        $skill = new Skill();
        // 2. フォームから送られてきた名前とステータスを入れる
        $skill->name = $request->name;
        $skill->status = $request->status;
        // 3. 冷蔵庫（データベース）に保存！
        $skill->save();

        // 4. 「無事に保存できたよ！」と、保存したてのデータをそのまま返す
        return $skill;
    }


    // Laravelが気を利かせて、URLのIDから自動で $skill のデータを探し出してくれます！
    public function update(Request $request, Skill $skill)
    {
        // 1. 送られてきた新しいステータスで上書きする
        $skill->status = $request->status;
        
        // 2. 冷蔵庫（データベース）に保存し直す
        $skill->save();

        // 3. 更新後のデータを返す
        return $skill;
    }


    // ★新しく追加する「削除する」処理
    public function destroy(Skill $skill)
    {
        // 1. 冷蔵庫（データベース）からそのデータを完全に消し去る
        $skill->delete();

        // 2. 成功したというおしらせ（空の返事）を返す
        return response()->json(['message' => 'Deleted successfully']);
    }
}