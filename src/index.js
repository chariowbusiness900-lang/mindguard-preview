/**
 * MindGuard - Preview Static Server
 */

export default {
  async fetch(request, env, ctx) {
    const html = `<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>MindGuard - Preview</title>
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
        .preview-card {
            max-width: 700px;
            width: 100%;
            background: linear-gradient(135deg, #0b0f19 0%, #1a102f 100%);
            border: 3px solid #00ffcc;
            box-shadow: 0 0 50px rgba(0, 255, 204, 0.3);
            border-radius: 20px;
            padding: 50px;
            text-align: center;
        }
        .badge {
            display: inline-block;
            background: rgba(0, 255, 204, 0.15);
            color: #00ffcc;
            border: 1px solid #00ffcc;
            padding: 8px 20px;
            font-family: 'JetBrains Mono', monospace;
            font-size: 14px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 2px;
            border-radius: 6px;
            margin-bottom: 25px;
        }
        h1 {
            font-size: 48px;
            font-weight: 900;
            margin-bottom: 20px;
            background: linear-gradient(90deg, #ffffff 30%, #00ffcc 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
        p {
            font-size: 18px;
            color: #a0aec0;
            margin-bottom: 35px;
            line-height: 1.6;
        }
        .link-box {
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid rgba(255, 255, 255, 0.15);
            padding: 15px;
            border-radius: 10px;
            font-family: 'JetBrains Mono', monospace;
            font-size: 15px;
            color: #00ffcc;
            margin-bottom: 30px;
            word-break: break-all;
        }
        .footer {
            font-size: 14px;
            color: #ff007f;
            font-family: 'JetBrains Mono', monospace;
            border-top: 1px solid rgba(255,255,255,0.1);
            padding-top: 25px;
        }
    </style>
</head>
<body>
    <div class="preview-card">
        <div class="badge">MINDGUARD &bull; PREVIEW MODE</div>
        <h1>Interface de Prévisualisation</h1>
        <p>Mémoire personnalisée pour IA hébergée sur Cloudflare avec protocoles HTTPS.</p>
        <div class="link-box">mindguard.chariowbusiness900.workers.dev</div>
        <div class="footer">CHARIOWBUSINESS &bull; GITHUB: @chariowbusiness900-lang</div>
    </div>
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
