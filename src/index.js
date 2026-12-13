/**
 * MindGuard MCP - Full-Stack Application (Frontend + Backend)
 * Hosted on Cloudflare Workers (mindguard.chariowbusiness900.workers.dev)
 */

const memoryStore = new Map();

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS, PUT, DELETE",
      "Access-Control-Allow-Headers": "Content-Type, Authorization, X-MCP-Session, X-API-Key",
      "Access-Control-Max-Age": "86400",
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    const jsonRes = (data, status = 200) => {
      return new Response(JSON.stringify(data, null, 2), {
        status,
        headers: { "Content-Type": "application/json;charset=UTF-8", ...corsHeaders }
      });
    };

    // 1. Full-Stack Front-End Dashboard (HTML / CSS / JS SPA)
    if (url.pathname === "/" && request.method === "GET") {
      const html = `<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>MindGuard MCP - Full-Stack Dashboard</title>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;500;700;900&family=JetBrains+Mono:wght@400;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body {
            background-color: #05050a;
            font-family: 'Outfit', sans-serif;
            color: #ffffff;
            min-height: 100vh;
            padding: 20px;
            display: flex;
            justify-content: center;
        }
        .app-container {
            max-width: 1000px;
            width: 100%;
        }
        header {
            background: linear-gradient(135deg, #0b0f19 0%, #1a102f 100%);
            border: 2px solid #00ffcc;
            box-shadow: 0 0 40px rgba(0, 255, 204, 0.2);
            border-radius: 16px;
            padding: 30px;
            margin-bottom: 25px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 15px;
        }
        .logo-area h1 {
            font-size: 32px;
            font-weight: 900;
            background: linear-gradient(90deg, #ffffff 30%, #00ffcc 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
        .logo-area p { color: #a0aec0; font-size: 14px; margin-top: 5px; }
        .status-badge {
            background: rgba(0, 255, 204, 0.15);
            color: #00ffcc;
            border: 1px solid #00ffcc;
            padding: 8px 16px;
            border-radius: 8px;
            font-family: 'JetBrains Mono', monospace;
            font-size: 13px;
            font-weight: 700;
        }
        .grid-main {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 25px;
        }
        @media(max-width: 768px) { .grid-main { grid-template-columns: 1fr; } }
        .panel {
            background: #0b0f19;
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 16px;
            padding: 25px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.5);
        }
        .panel h2 {
            font-size: 20px;
            color: #00ffcc;
            margin-bottom: 20px;
            font-family: 'JetBrains Mono', monospace;
            display: flex;
            align-items: center;
            gap: 10px;
        }
        .form-group {
            margin-bottom: 15px;
        }
        label {
            display: block;
            font-size: 13px;
            color: #a0aec0;
            margin-bottom: 6px;
            font-family: 'JetBrains Mono', monospace;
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
        }
        textarea { resize: vertical; height: 100px; }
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
            transition: opacity 0.2s;
        }
        button:hover { opacity: 0.9; }
        .memory-list {
            max-height: 320px;
            overflow-y: auto;
            display: flex;
            flex-direction: column;
            gap: 10px;
        }
        .memory-item {
            background: rgba(255, 255, 255, 0.03);
            border: 1px solid rgba(255, 255, 255, 0.08);
            padding: 12px;
            border-radius: 8px;
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            gap: 10px;
        }
        .memory-info h4 { color: #00ffcc; font-size: 14px; font-family: 'JetBrains Mono', monospace; }
        .memory-info p { color: #cbd5e0; font-size: 13px; margin-top: 4px; word-break: break-all; }
        .del-btn {
            background: rgba(255, 0, 127, 0.2);
            color: #ff007f;
            border: 1px solid #ff007f;
            padding: 4px 8px;
            font-size: 11px;
            border-radius: 4px;
            cursor: pointer;
            width: auto;
        }
        .endpoints-box {
            margin-top: 25px;
            background: #0b0f19;
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 16px;
            padding: 25px;
        }
        .code-snippet {
            background: #020205;
            padding: 12px;
            border-radius: 6px;
            font-family: 'JetBrains Mono', monospace;
            font-size: 13px;
            color: #ff007f;
            word-break: break-all;
            margin-top: 8px;
        }
        footer {
            text-align: center;
            font-size: 13px;
            color: #ff007f;
            font-family: 'JetBrains Mono', monospace;
            margin-top: 30px;
        }
    </style>
</head>
<body>
    <div class="app-container">
        <header>
            <div class="logo-area">
                <h1>MindGuard MCP</h1>
                <p>Full-Stack AI Memory & Context Protocol Platform</p>
            </div>
            <div class="status-badge">🟢 SYSTEM ACTIVE</div>
        </header>

        <div class="grid-main">
            <!-- Panel 1: Store Memory -->
            <div class="panel">
                <h2>💾 Enregistrer une Mémoire</h2>
                <div class="form-group">
                    <label>Clé (ex: user_profile)</label>
                    <input type="text" id="keyInput" placeholder="Ex: preference_theme" />
                </div>
                <div class="form-group">
                    <label>Valeur / Contexte</label>
                    <textarea id="valInput" placeholder="Ex: L'utilisateur adore le design futuriste cyber-dark."></textarea>
                </div>
                <button onclick="saveMemory()">Sauvegarder dans MindGuard</button>
            </div>

            <!-- Panel 2: Memory Explorer -->
            <div class="panel">
                <h2>🧠 Explorateur de Mémoire</h2>
                <div class="memory-list" id="memoryList">
                    <p style="color: #a0aec0; font-size: 13px; font-family: 'JetBrains Mono', monospace;">Chargement des mémoires...</p>
                </div>
                <button onclick="loadMemories()" style="margin-top: 15px; background: rgba(255,255,255,0.05); color: #fff; border: 1px solid rgba(255,255,255,0.2);">Actualiser</button>
            </div>
        </div>

        <div class="endpoints-box">
            <h2>🔗 Liens & Endpoints Officiels</h2>
            <p style="color: #a0aec0; font-size: 14px; margin-bottom: 10px;">Connectez vos LLM web et Composio directement à ces URL sécurisées en HTTPS :</p>
            <label>Endpoint MCP (JSON-RPC) :</label>
            <div class="code-snippet">https://mindguard.chariowbusiness900.workers.dev/mcp</div>
            <label style="margin-top: 12px; display: block;">Endpoint Connexion / Auth :</label>
            <div class="code-snippet">https://mindguard.chariowbusiness900.workers.dev/connect</div>
        </div>

        <footer>
            CHARIOWBUSINESS &bull; GITHUB: @chariowbusiness900-lang
        </footer>
    </div>

    <script>
        async function loadMemories() {
            const listEl = document.getElementById('memoryList');
            try {
                const res = await fetch('/memory');
                const data = await res.json();
                if (data.success && data.memories.length > 0) {
                    listEl.innerHTML = data.memories.map(m => \`
                        <div class="memory-item">
                            <div class="memory-info">
                                <h4>\${m.key}</h4>
                                <p>\${m.value}</p>
                            </div>
                            <button class="del-btn" onclick="deleteMemory('\${m.key}')">Supprimer</button>
                        </div>
                    \`).join('');
                } else {
                    listEl.innerHTML = '<p style="color: #a0aec0; font-size: 13px; font-family: \\'JetBrains Mono\\', monospace;">Aucune mémoire enregistrée pour le moment.</p>';
                }
            } catch (err) {
                listEl.innerHTML = '<p style="color: #ff007f; font-size: 13px;">Erreur de chargement.</p>';
            }
        }

        async function saveMemory() {
            const key = document.getElementById('keyInput').value.trim();
            const value = document.getElementById('valInput').value.trim();
            if (!key || !value) {
                alert('Veuillez remplir la clé et la valeur.');
                return;
            }
            try {
                const res = await fetch('/memory', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ action: 'store', key, value })
                });
                const data = await res.json();
                if (data.success) {
                    document.getElementById('keyInput').value = '';
                    document.getElementById('valInput').value = '';
                    loadMemories();
                } else {
                    alert('Erreur: ' + data.error);
                }
            } catch (err) {
                alert('Erreur réseau: ' + err.message);
            }
        }

        async function deleteMemory(key) {
            try {
                await fetch('/memory', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ action: 'delete', key })
                });
                loadMemories();
            } catch (err) {
                alert('Erreur suppression: ' + err.message);
            }
        }

        // Load on start
        loadMemories();
    </script>
</body>
</html>`;
      return new Response(html, { headers: { "Content-Type": "text/html;charset=UTF-8", ...corsHeaders } });
    }

    // 2. Connect / Auth Route for Composio
    if (url.pathname.startsWith("/connect") || url.pathname.startsWith("/auth") || url.pathname.startsWith("/oauth")) {
      if (request.method === "GET" || request.method === "POST") {
        return jsonRes({
          success: true,
          status: "connected",
          service: "MindGuard MCP",
          message: "Connected successfully via Composio / Auth bridge",
          timestamp: new Date().toISOString()
        });
      }
    }

    // 3. SSE Transport
    if (url.pathname === "/sse" || url.pathname === "/mcp/sse") {
      const encoder = new TextEncoder();
      let timer;
      const stream = new ReadableStream({
        start(controller) {
          controller.enqueue(encoder.encode(`event: endpoint\ndata: https://mindguard.chariowbusiness900.workers.dev/mcp\n\n`));
          timer = setInterval(() => {
            try { controller.enqueue(encoder.encode(`event: ping\ndata: ${Date.now()}\n\n`)); } catch(e) { clearInterval(timer); }
          }, 15000);
        },
        cancel() { if (timer) clearInterval(timer); }
      });
      return new Response(stream, {
        headers: { "Content-Type": "text/event-stream", "Cache-Control": "no-cache", "Connection": "keep-alive", ...corsHeaders }
      });
    }

    // 4. MCP JSON-RPC (`/mcp`)
    if (url.pathname === "/mcp") {
      if (request.method === "GET") {
        return jsonRes({
          name: "mindguard-mcp",
          version: "4.0.0",
          status: "active",
          endpoints: {
            mcp: "https://mindguard.chariowbusiness900.workers.dev/mcp",
            connect: "https://mindguard.chariowbusiness900.workers.dev/connect",
            memory: "https://mindguard.chariowbusiness900.workers.dev/memory"
          }
        });
      }

      if (request.method === "POST") {
        try {
          const body = await request.json();
          const { jsonrpc = "2.0", id = 1, method, params = {} } = body;

          switch (method) {
            case "initialize":
              return jsonRes({
                jsonrpc, id,
                result: {
                  protocolVersion: "2024-11-05",
                  capabilities: { tools: { listChanged: true } },
                  serverInfo: { name: "mindguard-mcp", version: "4.0.0" }
                }
              });

            case "tools/list":
              return jsonRes({
                jsonrpc, id,
                result: {
                  tools: [
                    {
                      name: "store_memory",
                      description: "Enregistre une information persistante",
                      inputSchema: {
                        type: "object",
                        properties: { key: { type: "string" }, value: { type: "string" } },
                        required: ["key", "value"]
                      }
                    },
                    {
                      name: "get_memory",
                      description: "Récupère une mémoire par sa clé",
                      inputSchema: {
                        type: "object",
                        properties: { key: { type: "string" } },
                        required: ["key"]
                      }
                    }
                  ]
                }
              });

            case "tools/call": {
              const { name, arguments: args = {} } = params;
              if (name === "store_memory") {
                memoryStore.set(args.key, { value: args.value, time: new Date().toISOString() });
                return jsonRes({ jsonrpc, id, result: { content: [{ type: "text", text: `Mémoire '${args.key}' enregistrée.` }] } });
              }
              if (name === "get_memory") {
                const item = memoryStore.get(args.key);
                return jsonRes({ jsonrpc, id, result: { content: [{ type: "text", text: item ? JSON.stringify(item) : "Introuvable." }] } });
              }
              return jsonRes({ jsonrpc, id, error: { code: -32601, message: `Tool not found: ${name}` } });
            }

            default:
              return jsonRes({ jsonrpc, id, error: { code: -32601, message: `Method not found: ${method}` } });
          }
        } catch (e) {
          return jsonRes({ jsonrpc: "2.0", id: null, error: { code: -32700, message: e.message } }, 400);
        }
      }
    }

    // 5. REST Memory API (`/memory`)
    if (url.pathname === "/memory") {
      if (request.method === "POST") {
        try {
          const body = await request.json();
          const { action = "store", key, value } = body;
          if (action === "delete") {
            memoryStore.delete(key);
            return jsonRes({ success: true, message: "Deleted" });
          }
          if (!key || !value) return jsonRes({ success: false, error: "Missing key or value" }, 400);
          memoryStore.set(key, { value, time: new Date().toISOString() });
          return jsonRes({ success: true, key, value });
        } catch (e) {
          return jsonRes({ success: false, error: e.message }, 400);
        }
      }
      if (request.method === "GET") {
        const list = Array.from(memoryStore.entries()).map(([k, v]) => ({ key: k, ...v }));
        return jsonRes({ success: true, memories: list });
      }
    }

    // Fallback: if request expects HTML (browser), return dashboard, otherwise JSON
    const accept = request.headers.get("accept") || "";
    if (accept.includes("text/html")) {
      return fetch(new Request("https://mindguard.chariowbusiness900.workers.dev/", request));
    }

    return jsonRes({ success: true, message: "MindGuard MCP Full-Stack Active", path: url.pathname });
  },
};
