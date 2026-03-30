const http = require('http');
const PORT = 3000;

const html = `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Cloud & Virtualisation | Université</title>
  <link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Exo+2:wght@300;400;600&display=swap" rel="stylesheet"/>
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --cyan: #00f5ff;
      --blue: #0066ff;
      --purple: #7b2fff;
      --dark: #020b18;
      --darker: #010810;
      --glass: rgba(0, 245, 255, 0.05);
      --border: rgba(0, 245, 255, 0.15);
    }

    body {
      background: var(--darker);
      color: #e0f7ff;
      font-family: 'Exo 2', sans-serif;
      min-height: 100vh;
      overflow-x: hidden;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }

    /* Animated grid background */
    body::before {
      content: '';
      position: fixed;
      inset: 0;
      background-image:
        linear-gradient(rgba(0,245,255,0.04) 1px, transparent 1px),
        linear-gradient(90deg, rgba(0,245,255,0.04) 1px, transparent 1px);
      background-size: 50px 50px;
      animation: gridScroll 20s linear infinite;
      pointer-events: none;
    }
    @keyframes gridScroll {
      from { transform: perspective(500px) rotateX(20deg) translateY(0); }
      to   { transform: perspective(500px) rotateX(20deg) translateY(50px); }
    }

    /* Floating orbs */
    .orb {
      position: fixed;
      border-radius: 50%;
      filter: blur(80px);
      opacity: 0.35;
      pointer-events: none;
      animation: drift 12s ease-in-out infinite alternate;
    }
    .orb-1 { width: 420px; height: 420px; background: var(--blue);   top: -100px; left: -100px; animation-delay: 0s; }
    .orb-2 { width: 350px; height: 350px; background: var(--purple); bottom: -80px; right: -80px; animation-delay: -4s; }
    .orb-3 { width: 260px; height: 260px; background: var(--cyan);   top: 50%; left: 55%; animation-delay: -8s; }
    @keyframes drift {
      from { transform: translate(0, 0) scale(1); }
      to   { transform: translate(30px, 20px) scale(1.1); }
    }

    /* Main card */
    .card {
      position: relative;
      z-index: 10;
      width: min(820px, 92vw);
      background: var(--glass);
      border: 1px solid var(--border);
      border-radius: 24px;
      padding: 60px 52px 52px;
      backdrop-filter: blur(20px);
      text-align: center;
      box-shadow:
        0 0 0 1px rgba(0,245,255,0.08),
        0 30px 80px rgba(0,0,0,0.6),
        inset 0 1px 0 rgba(255,255,255,0.06);
      animation: cardIn 1s cubic-bezier(0.16,1,0.3,1) both;
    }
    @keyframes cardIn {
      from { opacity: 0; transform: translateY(40px) scale(0.97); }
      to   { opacity: 1; transform: translateY(0) scale(1); }
    }

    /* Top badge */
    .badge {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: rgba(0,102,255,0.15);
      border: 1px solid rgba(0,102,255,0.4);
      border-radius: 100px;
      padding: 6px 18px;
      font-size: 0.72rem;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      color: var(--cyan);
      margin-bottom: 32px;
      animation: fadeDown 0.8s 0.2s both;
    }
    .badge::before {
      content: '';
      width: 6px; height: 6px;
      border-radius: 50%;
      background: var(--cyan);
      box-shadow: 0 0 8px var(--cyan);
      animation: pulse 2s infinite;
    }
    @keyframes pulse {
      0%,100% { opacity: 1; } 50% { opacity: 0.3; }
    }

    /* Welcome label */
    .welcome {
      font-family: 'Exo 2', sans-serif;
      font-weight: 300;
      font-size: 1rem;
      letter-spacing: 0.5em;
      text-transform: uppercase;
      color: rgba(0,245,255,0.6);
      margin-bottom: 14px;
      animation: fadeDown 0.8s 0.35s both;
    }

    /* Main title */
    h1 {
      font-family: 'Orbitron', sans-serif;
      font-weight: 900;
      font-size: clamp(2rem, 5.5vw, 3.6rem);
      line-height: 1.1;
      letter-spacing: -0.02em;
      background: linear-gradient(135deg, #ffffff 0%, var(--cyan) 50%, var(--blue) 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      margin-bottom: 8px;
      animation: fadeDown 0.8s 0.45s both;
    }
    h1 span {
      display: block;
      font-size: 0.7em;
      background: linear-gradient(135deg, var(--cyan), var(--purple));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      letter-spacing: 0.05em;
    }

    /* Divider */
    .divider {
      width: 80px; height: 2px;
      background: linear-gradient(90deg, transparent, var(--cyan), transparent);
      margin: 28px auto;
      animation: fadeDown 0.8s 0.55s both;
    }

    /* Description */
    .desc {
      font-size: 1.05rem;
      font-weight: 300;
      line-height: 1.8;
      color: rgba(224,247,255,0.7);
      max-width: 560px;
      margin: 0 auto 40px;
      animation: fadeDown 0.8s 0.65s both;
    }

    /* Feature pills */
    .features {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      justify-content: center;
      margin-bottom: 44px;
      animation: fadeDown 0.8s 0.75s both;
    }
    .pill {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 10px 20px;
      border-radius: 100px;
      border: 1px solid var(--border);
      background: rgba(0,245,255,0.04);
      font-size: 0.82rem;
      font-weight: 600;
      letter-spacing: 0.04em;
      color: rgba(224,247,255,0.85);
      transition: all 0.3s;
      cursor: default;
    }
    .pill:hover {
      background: rgba(0,245,255,0.1);
      border-color: rgba(0,245,255,0.4);
      color: var(--cyan);
      transform: translateY(-2px);
      box-shadow: 0 8px 24px rgba(0,245,255,0.12);
    }
    .pill-icon { font-size: 1rem; }

    /* CTA button */
    .cta {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 16px 40px;
      border-radius: 100px;
      background: linear-gradient(135deg, var(--blue), var(--purple));
      color: #fff;
      font-family: 'Orbitron', sans-serif;
      font-size: 0.78rem;
      font-weight: 700;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      text-decoration: none;
      border: none;
      cursor: pointer;
      position: relative;
      overflow: hidden;
      transition: transform 0.3s, box-shadow 0.3s;
      animation: fadeDown 0.8s 0.85s both;
    }
    .cta::before {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(135deg, rgba(255,255,255,0.15), transparent);
      opacity: 0;
      transition: opacity 0.3s;
    }
    .cta:hover { transform: translateY(-3px); box-shadow: 0 16px 40px rgba(0,102,255,0.4); }
    .cta:hover::before { opacity: 1; }

    /* Bottom stats bar */
    .stats {
      display: flex;
      justify-content: center;
      gap: 0;
      margin-top: 52px;
      border-top: 1px solid var(--border);
      padding-top: 36px;
      animation: fadeDown 0.8s 0.95s both;
    }
    .stat {
      flex: 1;
      text-align: center;
      padding: 0 24px;
      border-right: 1px solid var(--border);
    }
    .stat:last-child { border-right: none; }
    .stat-num {
      font-family: 'Orbitron', sans-serif;
      font-size: 1.8rem;
      font-weight: 900;
      color: var(--cyan);
      text-shadow: 0 0 20px rgba(0,245,255,0.5);
      display: block;
    }
    .stat-label {
      font-size: 0.72rem;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: rgba(224,247,255,0.4);
      margin-top: 4px;
    }

    @keyframes fadeDown {
      from { opacity: 0; transform: translateY(-16px); }
      to   { opacity: 1; transform: translateY(0); }
    }

    /* Scanline effect */
    .card::after {
      content: '';
      position: absolute;
      inset: 0;
      border-radius: 24px;
      background: repeating-linear-gradient(
        0deg,
        transparent,
        transparent 2px,
        rgba(0,245,255,0.012) 2px,
        rgba(0,245,255,0.012) 4px
      );
      pointer-events: none;
    }

    @media (max-width: 480px) {
      .card { padding: 40px 28px 36px; }
      .stats { flex-direction: column; gap: 20px; }
      .stat { border-right: none; border-bottom: 1px solid var(--border); padding-bottom: 20px; }
      .stat:last-child { border-bottom: none; }
    }
  </style>
</head>
<body>

  <div class="orb orb-1"></div>
  <div class="orb orb-2"></div>
  <div class="orb orb-3"></div>

  <div class="card">

    <div class="badge">Université — Semestre en cours</div>

    <p class="welcome">Bienvenue dans le cours de</p>

    <h1>
      Cloud Computing
      <span>&amp; Virtualisation</span>
    </h1>

    <div class="divider"></div>

    <p class="desc">
      Explorez les fondements de l'infrastructure moderne — de la virtualisation des
      ressources aux architectures cloud hybrides. Un voyage vers l'avenir du numérique.
    </p>

    <div class="features">
      <div class="pill"><span class="pill-icon">☁️</span> Cloud Public &amp; Privé</div>
      <div class="pill"><span class="pill-icon">⚙️</span> Virtualisation VM &amp; Conteneurs</div>
      <div class="pill"><span class="pill-icon">🔒</span> Sécurité Cloud</div>
      <div class="pill"><span class="pill-icon">🚀</span> DevOps &amp; CI/CD</div>
      <div class="pill"><span class="pill-icon">🌐</span> Réseaux Virtuels</div>
    </div>

    <button class="cta" onclick="alert('📚 Cours bientôt disponible !')">
      <span>Commencer le cours</span>
      <span>→</span>
    </button>

    <div class="stats">
      <div class="stat">
        <span class="stat-num">12</span>
        <span class="stat-label">Modules</span>
      </div>
      <div class="stat">
        <span class="stat-num">48h</span>
        <span class="stat-label">de Formation</span>
      </div>
      <div class="stat">
        <span class="stat-num">∞</span>
        <span class="stat-label">Possibilités</span>
      </div>
    </div>

  </div>

</body>
</html>`;

const server = http.createServer((req, res) => {
  // Gestion des erreurs
  res.on('error', (err) => {
    console.error('Erreur serveur:', err);
  });

  // Gestion des différentes routes
  if (req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(html);
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Page non trouvée');
  }
});

// Gestion des erreurs de serveur
server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`❌ Le port ${PORT} est déjà utilisé.`);
    console.log(`   → Essayez de changer le PORT dans le fichier.`);
  } else {
    console.error('Erreur serveur:', err);
  }
});

server.listen(PORT, () => {
  console.log(`✅ Serveur lancé avec succès !`);
  console.log(`🌐 URL: http://localhost:${PORT}`);
  console.log(`⚡ Appuyez sur Ctrl+C pour arrêter le serveur.`);
});
