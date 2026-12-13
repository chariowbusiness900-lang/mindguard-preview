/**
 * MindGuard MCP - Live Static & Dynamic Server
 */

export default {
  async fetch(request, env, ctx) {
    const html = `<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>MindGuard MCP - Live Preview</title>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;600;800;900&family=JetBrains+Mono:wght@400;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body {
            background-color: #05050a;
            font-family: 'Outfit', sans-serif;
            color: #ffffff;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            padding: 20px;
        }
        .container {
            max-width: 800px;
            width: 100%;
            background: linear-gradient(135deg, #0b0f19 0%, #1a102f 100%);
            border: 3px solid #00ffcc;
            box-shadow: 0 0 60px rgba(0, 255, 204, 0.25);
            border-radius: 20px;
            padding: 40px;
        }
        .header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 25px;
            border-bottom: 1px solid rgba(255,255,255,0.1);
            padding-bottom: 20px;
        }
        .badge {
            background: rgba(0, 255, 204, 0.15);
            color: #00ffcc;
            border: 1px solid #00ffcc;
            padding: 6px 16px;
            font-family: 'JetBrains Mono', monospace;
            font-size: 13px;
            font-weight: 700;
            border-radius: 6px;
            text-transform: uppercase;
        }
        h1 {
            font-size: 36px;
            font-weight: 900;
            background: linear-gradient(90deg, #ffffff 30%, #00ffcc 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
        .panel {
            background: rgba(255, 255, 255, 0.03);
            border: 1px solid rgba(255, 255, 255, 0.1);
            padding: 25px;
            border-radius: 12px;
            margin-bottom: 20px;
        }
        .panel h3 {
            color: #00ffcc;
            font-family: 'JetBrains Mono', monospace;
            font-size: 18px;
            margin-bottom: 12px;
        }
        input, textarea {
            width: 100%;
            background: #05050a;
            border: 1px solid rgba(255, 255, 255, 0.2);
            padding: 12px;
            border-radius: 8px;
            color: #fff;
            font-family: 'JetBrains Mono', monospace;
            font-size: 14px;
            margin-bottom: 10px;
        }
        button {
            background: linear-gradient(135deg, #00ffcc 0%, #00bfff 100%);
            color: #05050a;
            border: none;
            padding: 12px 20px;
            font-weight: 800;
            border-radius: 8px;
            cursor: pointer;
            font-size: 14px;
            width: 100%;
        }
        button:hover { opacity: 0.9; }
        .log-box {
            background: #020205;
            padding: 15px;
            border-radius: 8px;
            font-family: 'JetBrains Mono', monospace;
            font-size: 13px;
            color: #00ffcc;
            max-height: 180px;
            overflow-y: auto;
            border: 1px solid rgba(0,255,204,0.3);
            margin-top: 10px;
        }
        .footer {
            text-align: center;
            font-size: 13px;
            color: #ff007f;
            font-family: 'JetBrains Mono', monospace;
            margin-top: 20px;
            border-top: 1px solid rgba(255,255,255,0.1);
            padding-top: 15px;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <div>
                <h1>MindGuard MCP</h1>
                <p style="color: #a0aec0; font-size: 14px; margin-top: 4px;">Live Memory & Client-Side JS Integration</p>
            </div>
            <div class="badge">🟢 LIVE ACTIVE</div>
        </div>

        <div class="panel">
            <h3>⚡ Test Live MCP Key (ex: k1)</h3>
            <input type="text" id="liveKey" value="k1" placeholder="Clé (k1, k2...)" />
            <textarea id="liveVal" placeholder="Valeur de la mémoire...">Données synchronisées pour k1 en direct.</textarea>
            <button onclick="saveLiveKey()">Enregistrer la clé live (k1)</button>
        </div>

        <div class="panel">
            <h3>📡 Console & Log MCP</h3>
            <button onclick="fetchLiveKey()" style="background: rgba(255,255,255,0.08); color: #fff; border: 1px solid rgba(255,255,255,0.2); margin-bottom: 10px;">Consulter la clé (k1)</button>
            <div class="log-box" id="logOutput">// En attente d'interaction live...</div>
        </div>

        <div class="footer">
            CHARIOWBUSINESS &bull; GITHUB: @chariowbusiness900-lang
        </div>
    </div>

    <script>
        const MCP_STORAGE_KEY = 'mindguard_mcp_store';

        function getMemoryStore() {
            try {
                return JSON.parse(localStorage.getItem(MCP_STORAGE_KEY) || '{}');
            } catch(e) {
                return {};
            }
        }

        function saveMemoryStore(store) {
            localStorage.setItem(MCP_STORAGE_KEY, JSON.stringify(store));
        }

        function log(msg) {
            const box = document.getElementById('logOutput');
            const time = new Date().toLocaleTimeString();
            box.innerText = \`[\${time}] \${msg}\\n\` + box.innerText;
        }

        function saveLiveKey() {
            const key = document.getElementById('liveKey').value.trim() || 'k1';
            const value = document.getElementById('liveVal').value.trim();
            
            const store = getMemoryStore();
            store[key] = { value, updatedAt: new Date().toISOString() };
            saveMemoryStore(store);

            log(\`SUCCESS: Clé '\${key}' enregistrée en direct.\`);
            alert(\`Clé '\${key}' enregistrée avec succès !\`);
        }

        function fetchLiveKey() {
            const key = document.getElementById('liveKey').value.trim() || 'k1';
            const store = getMemoryStore();
            const item = store[key];

            if (item) {
                log(\`RETRIEVED [\${key}]: \${item.value} (Mis à jour: \${item.updatedAt})\`);
                document.getElementById('liveVal').value = item.value;
            } else {
                log(\`WARNING: Aucune donnée trouvée pour la clé '\${key}'.\`);
            }
        }

        window.addEventListener('load', () => {
            const store = getMemoryStore();
            if (!store['k1']) {
                store['k1'] = { value: 'Valeur initiale par défaut pour k1', updatedAt: new Date().toISOString() };
                saveMemoryStore(store);
            }
            log('MindGuard MCP Client Engine Initialized. Ready for live operations.');
        });
    </script>
</body>
</html>`;

    return new Response(html, {
      headers: {
        "Content-Type": "text/html;charset=UTF-8",
        "Access-Control-Allow-Origin": "*"
      }
    });
  }
};
