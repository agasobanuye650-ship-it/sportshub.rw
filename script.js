function selectMatch(t1, t2, score, xg, status, stadium, prob, tip, el) {
    document.getElementById('team1-name').innerText = t1;
    document.getElementById('team2-name').innerText = t2;
    document.getElementById('match-score').innerText = score;
    document.getElementById('match-xg').innerText = 'xG: ' + xg;
    document.getElementById('match-status').innerText = status;
    document.getElementById('match-stadium').innerText = stadium;
    document.getElementById('ai-team').innerText = t1;
    document.getElementById('ai-prob').innerText = prob;
    document.getElementById('ai-tip').innerText = tip;
    document.querySelectorAll('.match-pill').forEach(p => p.classList.remove('active-match'));
    el.classList.add('active-match');
}

function switchServer(label, quality, btn) {
    document.getElementById('stream-quality').innerText = quality;
    document.getElementById('stream-title').innerText = 'Uri kureba: ' + label;
    document.querySelectorAll('.server-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
}

function toggleLowData() {
    document.body.classList.toggle('low-data');
    const isLow = document.body.classList.contains('low-data');
    document.getElementById('low-data-status').innerText = isLow ? 'ON' : 'OFF';
}

function changeLang(lang) {
    const titles = {
        rw: { nav1: 'Live Center', nav2: 'Predict & Win', nav3: 'Amakuru & Transfers', nav4: 'Shampiyona' },
        en: { nav1: 'Live Center', nav2: 'Predict & Win', nav3: 'News & Transfers', nav4: 'Standings' },
        fr: { nav1: 'Direct', nav2: 'Pronostics', nav3: 'Actualités & Transferts', nav4: 'Classement' }
    };
    document.getElementById('nav-1').innerText = titles[lang].nav1;
    document.getElementById('nav-2').innerText = titles[lang].nav2;
    document.getElementById('nav-3').innerText = titles[lang].nav3;
    document.getElementById('nav-4').innerText = titles[lang].nav4;
}

function openTab(tabId, btn) {
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.getElementById(tabId).classList.add('active');
    btn.classList.add('active');
}

function sendChat() {
    const input = document.getElementById('chat-text');
    if(input.value.trim() !== '') {
        const box = document.getElementById('chat-messages');
        box.innerHTML += '<p><strong style="color:#ffab00;">Umufana:</strong> ' + input.value + '</p>';
        input.value = '';
        box.scrollTop = box.scrollHeight;
    }
}

function submitPrediction() {
    const user = document.getElementById('pred-user').value.trim();
    if(!user) return alert('Andika izina ryawe cyangwa nimero!');
    const row = document.getElementById('leaderboard-table').insertRow(1);
    row.innerHTML = `<td>⭐</td><td>${user}</td><td><strong>+10 pts</strong></td>`;
    alert('Igitego wateganyije cyabitswe mu irushanwa!');
    document.getElementById('pred-user').value = '';
}

function openModal(id) { document.getElementById(id).style.display = 'flex'; }
function closeModal(id) { document.getElementById(id).style.display = 'none'; }

function activateVIP() {
    document.getElementById('vip-btn').innerText = '✅ VIP ACTIVE';
    closeModal('vip-modal');
    alert('Konti ya VIP yafunguwe! Ubu urareba muri Full HD 1080p nta matangazo.');
}

function openAdmin() {
    if(prompt('Andika umubare w\'ibanga wa Admin (admin2026):') === 'admin2026') openModal('admin-modal');
}

function updateMatchAdmin() {
    const s = document.getElementById('admin-score').value;
    const xg = document.getElementById('admin-xg').value;
    document.getElementById('match-score').innerText = s;
    document.getElementById('match-xg').innerText = 'xG: ' + xg;
    document.getElementById('ticker-apr').innerText = 'APR FC ' + s + ' Rayon Sports';
    const url = document.getElementById('admin-stream-url').value.trim();
    if(url) document.getElementById('stream-box').innerHTML = `<iframe src="${url}" allowfullscreen></iframe>`;
    closeModal('admin-modal');
}

function postNewsAdmin() {
    const t = document.getElementById('admin-news-title').value;
    const b = document.getElementById('admin-news-body').value;
    if(t && b) {
        document.getElementById('news-list').innerHTML = `<div style="padding:10px;background:#070b14;border-left:3px solid #00e676;margin-bottom:8px;border-radius:6px;"><strong style="font-size:13px;">${t}</strong><p style="font-size:12px;color:#94a3b8;">${b}</p></div>` + document.getElementById('news-list').innerHTML;
        closeModal('admin-modal');
    }
}
