<!DOCTYPE html>
<html lang="ja">
<head>
    <meta charset="UTF-8">
    <title>Skill Log</title>
    <!-- ★追加1: セキュリティのための「合言葉」を隠しておく -->
    <meta name="csrf-token" content="{{ csrf_token() }}">
    @vite(['resources/css/app.css', 'resources/js/app.ts'])
</head>
<body class="bg-gray-100 p-8">
    <div id="app" class="max-w-2xl mx-auto"> <!-- 少し幅を狭めてカッコよくしました -->
        <h1 class="text-3xl font-bold mb-6">学習進捗ログ</h1>

        <!-- ★追加2: 入力フォーム -->
        <form id="skill-form" class="mb-8 p-6 bg-white shadow rounded-lg border-t-4 border-green-500">
            <div class="flex gap-4">
                <input type="text" id="skill-name" placeholder="新しいスキル (例: React)" class="border p-2 rounded w-full" required>
                <select id="skill-status" class="border p-2 rounded bg-gray-50">
                    <option value="Learning">Learning</option>
                    <option value="Next">Next</option>
                    <option value="Done">Done</option>
                </select>
                <button type="submit" class="bg-green-500 text-white px-6 py-2 rounded font-bold hover:bg-green-600 transition">
                    追加
                </button>
            </div>
        </form>

        <ul id="skill-list" class="space-y-4">
            <p>読み込み中...</p>
        </ul>
    </div>
</body>
</html>