interface Skill {
    id: number;
    name: string;
    status: string;
}

// カードのHTMLを作る専門の関数
function createSkillCard(skill: Skill) {
    const li = document.createElement('li');
    li.className = "p-4 bg-white shadow rounded-lg border-l-4 border-blue-500 flex justify-between items-center";
    
    // HTMLの中身（右側に削除ボタン ✖ を追加しました）
    li.innerHTML = `
        <div class="flex-grow">
            <div class="font-bold text-lg">${skill.name}</div>
            <div class="mt-2">
                <select class="status-select border p-1 rounded text-sm bg-gray-50 cursor-pointer">
                    <option value="Learning" ${skill.status === 'Learning' ? 'selected' : ''}>Learning</option>
                    <option value="Next" ${skill.status === 'Next' ? 'selected' : ''}>Next</option>
                    <option value="Done" ${skill.status === 'Done' ? 'selected' : ''}>Done</option>
                </select>
            </div>
        </div>
        <button class="delete-btn text-red-400 hover:text-red-600 font-bold p-2 text-xl transition">
            ✖
        </button>
    `;

    // --- ここはさっき作った更新（PATCH）処理そのまま ---
    const selectElement = li.querySelector('.status-select') as HTMLSelectElement;
    selectElement.addEventListener('change', async (e) => {
        const newStatus = (e.target as HTMLSelectElement).value;
        const token = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '';

        const response = await fetch(`/api/skills/${skill.id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json', 'X-CSRF-TOKEN': token },
            body: JSON.stringify({ status: newStatus })
        });
        if (response.ok) {
            console.log(`${skill.name}のステータスを ${newStatus} に更新しました！`);
        }
    });

    // ★ここから新規追加！削除（DELETE）処理★
    const deleteBtn = li.querySelector('.delete-btn') as HTMLButtonElement;
    deleteBtn.addEventListener('click', async () => {
        // 間違えて押した時のために、確認メッセージを出す
        if (!confirm(`「${skill.name}」を削除してもよろしいですか？`)) {
            return; // キャンセルされたらここで処理を止める
        }

        const token = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '';

        // Laravelの destroy 処理に向けて、DELETE通信を投げる！
        const response = await fetch(`/api/skills/${skill.id}`, {
            method: 'DELETE',
            headers: { 'X-CSRF-TOKEN': token }
        });

        if (response.ok) {
            console.log(`${skill.name}を削除しました！`);
            // ★魔法のコード：画面のリストからこのカード(li)自体をシュッと消し去る
            li.remove();
        } else {
            alert('削除に失敗しました。');
        }
    });

    return li;
}

// 最初の読み込み処理
async function fetchSkills() {
    const response = await fetch('/api/skills');
    const data: Skill[] = await response.json();
    const listElement = document.getElementById('skill-list');
    
    if (listElement) {
        listElement.innerHTML = '';
        data.forEach(skill => {
            listElement.appendChild(createSkillCard(skill));
        });
    }
}

// ★ここからが新規追加の処理！★
const form = document.getElementById('skill-form') as HTMLFormElement;

form.addEventListener('submit', async (e) => {
    // 1. ブラウザが勝手に画面をリロードするのを止める（超重要）
    e.preventDefault();

    const nameInput = document.getElementById('skill-name') as HTMLInputElement;
    const statusInput = document.getElementById('skill-status') as HTMLSelectElement;
    // Bladeの <meta> タグから合言葉（CSRFトークン）を取得
    const token = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '';

    // 2. Laravel（シェフ）に向かってデータを投げる！
    const response = await fetch('/api/skills', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-CSRF-TOKEN': token // セキュリティの合言葉を添える
        },
        body: JSON.stringify({
            name: nameInput.value,
            status: statusInput.value
        })
    });

    // 3. 成功したか、怒られた（エラー）かで分岐する
    if (response.ok) {
        const newSkill: Skill = await response.json();
        const listElement = document.getElementById('skill-list');
        listElement?.appendChild(createSkillCard(newSkill));
        nameInput.value = '';
        
    } else if (response.status === 422) {
        // ★ここを追加！ 422 は Laravel が「ルール違反！」と怒った時の暗号です
        const errorData = await response.json();
        
        // Laravelが自動で作ってくれたエラーメッセージ（英語）を取り出す
        if (errorData.errors && errorData.errors.name) {
            alert("エラー: " + errorData.errors.name[0]); // 「名前は必須です」などを画面に出す
        } else {
            alert("入力内容にエラーがあります。");
        }
        
    } else {
        alert('サーバーで予期せぬエラーが発生しました。');
    }
});

// 最初に一度だけ一覧を取りに行く
fetchSkills();