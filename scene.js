// scene.js — malt die Winter-Nachtsszene viewport-adaptiv (nichts wird abgeschnitten).
// Sterne liegen oben, Hügel/Bäume/Geschenke unten; wird bei resize neu gezeichnet.
function sceneSvg(w, h) {
  const band = h * 0.30;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#141c2b"/><stop offset="0.55" stop-color="#1c2534"/><stop offset="1" stop-color="#2b3849"/>
</linearGradient>
<radialGradient id="moonGlow" cx="0.5" cy="0.5" r="0.5">
<stop offset="0" stop-color="#e8c87a" stop-opacity="0.5"/><stop offset="1" stop-color="#e8c87a" stop-opacity="0"/>
</radialGradient>
<linearGradient id="hill1" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#dbe4ef"/><stop offset="1" stop-color="#9fadc2"/>
</linearGradient>
<linearGradient id="hill2" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#eef2f7"/><stop offset="1" stop-color="#c3cede"/>
</linearGradient>
</defs>
    <rect width="${w}" height="${h}" fill="url(#sky)"/>`;
  const mx = w * 0.90, my = h * 0.09;
  s += `<circle cx="${mx}" cy="${my}" r="${band * 0.7}" fill="url(#moonGlow)"/>
        <circle cx="${mx}" cy="${my}" r="${band * 0.16}" fill="#f6e7c1"/>
        <path d="M${mx + band*0.12} ${my - band*0.08} a${band*0.14} ${band*0.14} 0 1 0 ${band*0.12} ${band*0.2} a${band*0.18} ${band*0.18} 0 1 1 -${band*0.12} -${band*0.2}" fill="#1c2534" opacity="0.55"/>`;

  // Sternenfeld (deterministisch, damit es bei resize stabil bleibt)
  let rnd = 7412;
  const rand = () => { rnd = (rnd * 1103515245 + 12345) % 2147483648; return rnd / 2147483648; };
  for (let i = 0; i < 70; i++) {
    const r = [1, 1, 1.5, 2, 2.5][Math.floor(rand() * 5)];
    s += `<circle cx="${rand() * w}" cy="${rand() * h * 0.8}" r="${r}" fill="#fdf6e3" opacity="${[0.35,0.5,0.65,0.8,1][Math.floor(rand()*5)]}"/>`;
  }
  for (let i = 0; i < 8; i++) {
    const x = rand() * w, y = rand() * h * 0.7, sp = 6 + rand() * 4;
    s += `<path d="M${x} ${y - sp} L${x} ${y + sp} M${x - sp} ${y} L${x + sp} ${y}" stroke="#e8c87a" stroke-width="1.6" opacity="0.7" stroke-linecap="round"/>`;
  }

  const y1 = h - band * 1.0, y2 = h - band * 0.55;
  s += `<path d="M0 ${y1} Q${w*0.25} ${y1 - band*0.55} ${w*0.5} ${y1} T${w} ${y1 - band*0.25} L${w} ${h} L0 ${h} Z" fill="url(#hill1)" opacity="0.92"/>
        <path d="M0 ${y2} Q${w*0.3} ${y2 - band*0.5} ${w*0.62} ${y2} T${w} ${y2 - band*0.3} L${w} ${h} L0 ${h} Z" fill="url(#hill2)"/>`;
  for (const [fx, fb, fs] of [[0.06,0.90,0.85],[0.16,0.97,0.62],[0.25,0.88,0.78],[0.72,0.98,0.55],[0.86,0.90,0.8],[0.95,0.96,0.66]]) {
    s += treeSvg(w * fx, h * fb, band * 1.15 * fs, band * 0.38 * fs);
  }
  const gs = Math.min(w, h) * 0.05;   // Geschenkgröße skaliert mit dem Viewport
  s += giftSvg(w * 0.03, h - band * 0.36, gs * 1.5, gs, "#c83737", "#e8c87a");
  s += giftSvg(w * 0.92, h - band * 0.28, gs * 1.1, gs * 0.75, "#1e4a5a", "#9ba2ae");
  return s + "</svg>";
}
function treeSvg(x, base, hh, w) {
  let p = `<rect x="${x - 4*hh/220}" y="${base}" width="${8*hh/220}" height="${12*hh/220}" fill="#0e2530"/>`;
  let ty = base;
  for (const [tw, th] of [[0.55,0.42],[0.72,0.52],[1.0,0.60]]) {
    const bw = w * tw, th2 = hh * th;
    p += `<path d="M${x-bw} ${ty} L${x} ${ty - th2*1.15} L${x+bw} ${ty} Z" fill="#143846"/>
          <path d="M${x-bw*0.7} ${ty-3} Q${x} ${ty - th2*0.95} ${x+bw*0.7} ${ty-3}" fill="none" stroke="#eef2f7" stroke-width="${4*hh/220}" stroke-linecap="round" opacity="0.8"/>`;
    ty -= th2 * 0.72;
  }
  return p + `<circle cx="${x}" cy="${ty - 7*hh/220}" r="${5*hh/220}" fill="#e8c87a"/>`;
}
function giftSvg(x, y, w, h, c, ribbon) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${c}"/>
          <rect x="${x + w/2 - 3}" y="${y}" width="6" height="${h}" fill="${ribbon}"/>
          <rect x="${x}" y="${y + h*0.35}" width="${w}" height="5" fill="${ribbon}"/>
          <path d="M${x + w/2 - 8} ${y} q6 -12 8 -2 q2 -10 8 2" fill="none" stroke="${ribbon}" stroke-width="3" stroke-linecap="round"/>`;
}
function renderScene() {
  const w = Math.max(320, window.innerWidth);
  const h = Math.max(400, window.innerHeight);
  let el = document.getElementById("scene");
  if (!el) { el = document.createElement("div"); el.id = "scene"; document.body.prepend(el); }
  el.innerHTML = sceneSvg(w, h);
}
window.addEventListener("resize", renderScene);
renderScene();
