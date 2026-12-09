import { initializeApp } from "https://gstatic.com";
import { getDatabase, ref, set, push, onValue } from "https://gstatic.com";

// 1. FIREBASE CONFIGURATION
const firebaseConfig = {
  apiKey: "AIzaSyAjs_2g0dE7JNsoEcbaNVpozbNehrVklZg",
  authDomain: "https://firebaseapp.com",
  databaseURL: "https://firebaseio.com",
  projectId: "sportshub-rw",
  storageBucket: "sportshub-rw.firebasestorage.app",
  messagingSenderId: "104387736892",
  appId: "1:104387736892:web:c0f614b15af5df4c03da39",
  measurementId: "G-7QEH5CLYN7"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const API_KEY ="// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAjs_2g0dE7JNsoEcbaNVpozbNehrVklZg",
  authDomain: "sportshub-rw.firebaseapp.com",
  databaseURL: "https://sportshub-rw-default-rtdb.firebaseio.com",
  projectId: "sportshub-rw",
  storageBucket: "sportshub-rw.firebasestorage.app",
  messagingSenderId: "104387736892",
  appId: "1:104387736892:web:c0f614b15af5df4c03da39",
  measurementId: "G-7QEH5CLYN7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
// KURURA IMIKINO IRIMO KUBA (LIVE MATCHES) KURI API-FOOTBALL
async function fetchLiveMatches() {
    if (API_KEY === "SHYIRAMO_API_KEY_YAWE_HANO") return;
    try {
        const res = await fetch("https://api-sports.io", {
            method: "GET",
            headers: { "x-apisports-key": API_KEY }
        });
        const data = await res.json();
        if (data.response && data.response.length > 0) {
            const ticker = document.querySelector('.live-ticker');
            const rwandaMatch = ticker.firstElementChild.outerHTML;
            ticker.innerHTML = rwandaMatch;

            data.response.slice(0, 8).forEach(match => {
                const home = match.teams.home.name;
                const away = match.teams.away.name;
                const gHome = match.goals.home ?? 0;
                const gAway = match.goals.away ?? 0;
                const elapsed = match.fixture.status.elapsed || 'LIVE';
                const league = match.league.name;
                const stadium = match.fixture.venue.name || 'Stadium';

                ticker.innerHTML += `
                    <div class="match-pill" onclick="selectMatch('${home}', '${away}', '${gHome} - ${gAway}', '1.50 - 1.30', 'LIVE ${elapsed}\\'', '${stadium}', '55% Win probability', 'Over 1.5 Goals', this)">
                        <div class="live-dot">● LIVE ${elapsed}' • ${league.toUpperCase()}</div>
                        <div><strong>${home} ${gHome} - ${gAway} ${away}</strong></div>
                    </div>
                `;
            });
        }
    } catch (err) {
        console.log("API Error:", err);
    }
}
fetchLiveMatches();

// 3. FIREBASE REALTIME SYNC (ADMIN, CHAT & PREDICTIONS)
onValue(ref(db, 'liveMatch'), (snapshot) => {
    const data = snapshot.val();
    if (data) {
        if (data.score) {
            document.getElementById('match-score').innerText = data.score;
            const tickerApr = document.getElementById('ticker-apr');
            if (tickerApr) tickerApr.innerText = 'APR FC ' + data.score + ' Rayon Sports';
        }
        if (data.xg) document.getElementById('match-xg').innerText = 'xG: ' + data.xg;
        if (data.streamUrl) {
            document.getElementById('stream-box').innerHTML = `<iframe src="${data.streamUrl}" allowfullscreen></iframe>`;
        }
    }
});onValue(ref(db, 'fanChat'), (snapshot) => {
    const box = document.getElementById('chat-messages');
    if (!box) return;
    box.innerHTML = '';
    snapshot.forEach((child) => {
        const msg = child.val();
        box.innerHTML += `<p><strong style="color:#00e676;">${msg.user}:</strong> ${msg.text}</p>`;
    });
    box.scrollTop = box.scrollHeight;
});

onValue(ref(db, 'predictions'), (snapshot) => {
    const table = document.getElementById('leaderboard-table');
    if (!table) return;
    table.innerHTML = '<tr><th>#</th><th>Umufana</th><th>Pts</th></tr>';
    let rank = 1;
    snapshot.forEach((child) => {
        const p = child.val();
        table.innerHTML += `<tr><td>${rank++}</td><td>${p.user} (${p.g1}-${p.g2})</td><td><strong style="color:#00e676;">+10 pts</strong></td></tr>`;
    });
});

// 4. INTERACTIVE UI FUNCTIONS
window.selectMatch = function(t1, t2, score, xg, status, stadium, prob, tip, el) {
    document.getElementById('team1-name').innerText = t1;
    document.getElementById('team2-name').innerText = t2;
    document.getElementById('match-score').innerText = score;
    document.getElementById('match-xg').innerText = 'xG: ' + xg;
    document.getElementById('match-status').innerText = status;
    document.getElementById('match-stadium').innerText = '📍 ' + stadium;
    if (document.getElementById('ai-team')) document.getElementById('ai-team').innerText = t1;
    if (document.getElementById('ai-prob')) document.getElementById('ai-prob').innerText = prob;
    if (document.getElementById('ai-tip')) document.getElementById('ai-tip').innerText = tip;
    document.querySelectorAll('.match-pill').forEach(p => p.classList.remove('active-match'));
    el.classList.add('active-match');
};

window.switchServer = function(label, quality, btn) {
    document.getElementById('stream-quality').innerText = quality;
    document.getElementById('stream-title').innerText = 'Uri kureba: ' + label;
    document.querySelectorAll('.server-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
};

window.toggleLowData = function() {
    document.body.classList.toggle('low-data');
    const isLow = document.body.classList.contains('low-data');
    document.getElementById('low-data-status').innerText = isLow ? 'ON' : 'OFF';
};

window.changeLang = function(lang) {
    const titles = {
        rw: { nav1: 'Live Center', nav2: 'Predict & Win', nav3: 'Amakuru & Transfers', nav4: 'Shampiyona' },
        en: { nav1: 'Live Center', nav2: 'Predict & Win', nav3: 'News & Transfers', nav4: 'Standings' },
        fr: { nav1: 'Direct', nav2: 'Pronostics', nav3: 'Actualités & Transferts', nav4: 'Classement' }
    };
    document.getElementById('nav-1').innerText = titles[lang].nav1;
    document.getElementById('nav-2').innerText = titles[lang].nav2;
    document.getElementById('nav-3').innerText = titles[lang].nav3;
    document.getElementById('nav-4').innerText = titles[lang].nav4;
};window.openTab = function(tabId, btn) {
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.getElementById(tabId).classList.add('active');
    btn.classList.add('active');
};

window.sendChat = function() {
    const input = document.getElementById('chat-text');
    if (input.value.trim() !== '') {
        push(ref(db, 'fanChat'), { user: 'Umufana', text: input.value.trim() });
        input.value = '';
    }
};

window.submitPrediction = function() {
    const user = document.getElementById('pred-user').value.trim();
    const g1 = document.getElementById('pred-t1').value;
    const g2 = document.getElementById('pred-t2').value;
    if (!user) return alert('Andika izina ryawe cyangwa nimero!');
    push(ref(db, 'predictions'), { user, g1, g2 });
    alert('Igitego wateganyije cyabitswe muri Database!');
    document.getElementById('pred-user').value = '';
};

window.openModal = function(id) { document.getElementById(id).style.display = 'flex'; };
window.closeModal = function(id) { document.getElementById(id).style.display = 'none'; };

window.activateVIP = function() {
    document.getElementById('vip-btn').innerText = '✅ VIP ACTIVE';
    closeModal('vip-modal');
    alert('Konti ya VIP yafunguwe!');
};

window.openAdmin = function() {
    if (prompt('Andika umubare w\'ibanga wa Admin (admin2026):') === 'admin2026') openModal('admin-modal');
};

window.updateMatchAdmin = function() {
    const score = document.getElementById('admin-score').value;
    const xg = document.getElementById('admin-xg').value;
    const streamUrl = document.getElementById('admin-stream-url').value.trim();
    set(ref(db, 'liveMatch'), { score, xg, streamUrl });
    alert('Impinduka zabitswe muri Firebase! Abafana bose barabibona ako kanya.');
    closeModal('admin-modal');
};
