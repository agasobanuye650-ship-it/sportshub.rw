import { initializeApp } from "https://gstatic.com";
import { getDatabase, ref, set, push, onValue } from "https://gstatic.com";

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

// IMIKINO Y'INGOBOKA (FALLBACK DATA) KUGIRA NGO URUBUGA RUTAJYA RUBA UBUSA
const fallbackMatches = {
    "RW": [
        { home: "APR FC", away: "Rayon Sports", score: "2 - 1", status: "LIVE 67'", stadium: "Kigali Pelé Stadium", type: "LIVE" },
        { home: "Police FC", away: "AS Kigali", score: "1 - 0", status: "FT", stadium: "Kigali Pelé Stadium", type: "FT" },
        { home: "Kiyovu Sports", away: "Mukura VS", score: "vs", status: "Ejo 15:00", stadium: "Mumena Stadium", type: "UPCOMING" }
    ],
    "UCL": [
        { home: "Real Madrid", away: "Bayern Munich", score: "3 - 2", status: "LIVE 81'", stadium: "Santiago Bernabéu", type: "LIVE" },
        { home: "Arsenal", away: "PSG", score: "vs", status: "21:00", stadium: "Emirates Stadium", type: "UPCOMING" }
    ],
    "ENG": [
        { home: "Arsenal", away: "Man City", score: "1 - 1", status: "LIVE 42'", stadium: "Emirates Stadium", type: "LIVE" },
        { home: "Liverpool", away: "Chelsea", score: "2 - 0", status: "FT", stadium: "Anfield", type: "FT" }
    ],
    "ESP": [
        { home: "Barcelona", away: "Atletico Madrid", score: "2 - 1", status: "FT", stadium: "Montjuïc", type: "FT" }
    ],
    "ITA": [
        { home: "Inter Milan", away: "AC Milan", score: "1 - 0", status: "LIVE 55'", stadium: "San Siro", type: "LIVE" }
    ],
    "GER": [
        { home: "Bayer Leverkusen", away: "Dortmund", score: "2 - 2", status: "FT", stadium: "BayArena", type: "FT" }
    ],
    "FRA": [
        { home: "PSG", away: "Marseille", score: "3 - 0", status: "FT", stadium: "Parc des Princes", type: "FT" }
    ]
};

// KWEREKANA IMIKINO AKO KANYA
window.renderMatches = function(leagueCode = "RW", filter = "ALL") {
    const container = document.getElementById('matches-container') || document.querySelector('.container') || document.body;
    const matches = fallbackMatches[leagueCode] || fallbackMatches["RW"];
    
    let html = `<div style="display:grid; gap:12px; padding:15px 4%;">`;
    matches.forEach(m => {
        if (filter !== "ALL" && m.type !== filter) return;
        const badgeColor = m.type === "LIVE" ? "#ff3d00" : (m.type === "FT" ? "#64748b" : "#00e676");
        html += `
            <div style="background:#0f1626; border:1px solid #1e293b; border-radius:10px; padding:15px; display:flex; justify-content:space-between; align-items:center;">
                <div style="font-weight:bold; font-size:15px; color:#fff;">🛡️ ${m.home}</div>
                <div style="text-align:center;">
                    <span style="background:${badgeColor}; color:#fff; padding:2px 10px; border-radius:12px; font-size:11px; font-weight:bold;">${m.status}</span>
                    <div style="font-size:24px; font-weight:800; color:#00e676; margin:4px 0;">${m.score}</div>
                    <div style="font-size:11px; color:#94a3b8;">📍 ${m.stadium}</div>
                </div>
                <div style="font-weight:bold; font-size:15px; color:#fff;">🔵 ${m.away}</div>
            </div>
        `;
    });
    html += `</div>`;

    // Simbuza ubutumwa bwa "Turimo gukurura amakuru..."
    const loadingText = Array.from(document.querySelectorAll('*')).find(el => el.innerText && el.innerText.includes('Turimo gukurura'));
    if (loadingText) {
        loadingText.innerHTML = html;
    }
};

// Kora Render ako kanya urubuga rugifunguka
window.addEventListener('DOMContentLoaded', () => {
    window.renderMatches("RW", "ALL");
});
setTimeout(() => window.renderMatches("RW", "ALL"), 500);
