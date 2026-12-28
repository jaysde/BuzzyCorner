{
  // Add your videos here, newest first. The id is the part after "watch?v=" in the YouTube link.
  // Example: { id: "dQw4w9WgXcQ", title: "How a Jet Engine Works in 2 Minutes" }
  const VIDEOS = [];

  const TOPICS = [
    ["AI & Chips", "#FFD400"],
    ["Big Tech", "#3FA9F5"],
    ["Money & Markets", "#2EC4B6"],
    ["Gaming Business", "#FF6B5A"],
    ["History of Tech", "#9B7BF2"],
    ["World & Geography", "#4CB868"],
    ["Science & Ideas", "#FFB020"],
  ];

  const STEPS = [
    ["Research", "Every video starts with a fact sheet built from recent, checked sources."],
    ["Script", "The facts become a story with a hook, chapters and a clear payoff."],
    ["Animate", "Hand-built 2D scenes with real maps, real logos, characters and the bee."],
    ["Upload", "Voice, music and sound go on, and the video lands on YouTube."],
  ];

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  document.getElementById("topic-list").innerHTML = TOPICS
    .map(([name, col]) => `<li><i style="background:${col}"></i>${esc(name)}</li>`).join("");

  document.getElementById("steps").innerHTML = STEPS
    .map(([t, d]) => `<li><b>${esc(t)}</b><p>${esc(d)}</p></li>`).join("");

  const vids = document.getElementById("videos");
  if (VIDEOS.length) {
    vids.innerHTML = VIDEOS.slice(0, 6).map((v) => {
      const id = encodeURIComponent(v.id);
      return `<a class="vid" href="https://www.youtube.com/watch?v=${id}" rel="noopener">
        <img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy">
        <span>${esc(v.title)}</span></a>`;
    }).join("");
  } else {
    vids.className = "";
    vids.innerHTML = `<div class="empty">
      <svg viewBox="0 0 120 100" aria-hidden="true"><use href="#bee"/></svg>
      <div><p>The newest BuzzyCorner videos are on the channel page.</p>
      <a class="btn btn-main" href="https://www.youtube.com/@BuzzyCorner/videos" rel="noopener">Browse all videos</a></div></div>`;
  }

  // Sunburst rays behind the hero screen
  const rays = document.getElementById("rays");
  if (rays) {
    const cx = 320, cy = 300, n = 18, r = 900;
    let d = "";
    for (let i = 0; i < n; i++) {
      const a1 = (i / n) * Math.PI * 2, a2 = a1 + Math.PI / n;
      d += `M${cx} ${cy}L${cx + r * Math.cos(a1)} ${cy + r * Math.sin(a1)}L${cx + r * Math.cos(a2)} ${cy + r * Math.sin(a2)}Z`;
    }
    rays.innerHTML = `<path d="${d}"/>`;
  }

  document.getElementById("yr").textContent = new Date().getFullYear();
}
