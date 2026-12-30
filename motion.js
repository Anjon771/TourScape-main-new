// All the movement on the page. Everything still works with animations turned off.
{
  const $ = (id) => document.getElementById(id);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hero = $("hero"), top = document.querySelector(".top"), make = $("make");
  const clamp = (n) => Math.min(1, Math.max(0, n)), part = (p, a, b) => clamp((p - a) / (b - a));

  // Things that rise into view
  const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); } }), { threshold: 0.15 });
  const watch = () => document.querySelectorAll(".rise,.item,.word").forEach((el) => {
    if (el.classList.contains("item")) el.style.setProperty("--n", [...el.parentNode.children].indexOf(el) % 3);
    seen.observe(el);
  });
  document.addEventListener("listed", watch); watch();

  const steps = [...document.querySelectorAll("#steps li")]; let step = -1;
  // Twelve panels open, turn round and end as a ball
  function scene(p) {
    const o = 0.12 + part(p, 0.04, 0.26) * 0.42 + part(p, 0.28, 0.44) * 0.46, r2 = part(p, 0.3, 0.46), t = part(p, 0.54, 0.68), z = part(p, 0.78, 0.9), e = t * t * (3 - 2 * t), w = 88 * o, sk = (1 - o) * 26 + 3; $("mp").setAttribute("transform", `translate(300 ${290 + z * 40}) rotate(${e * 180 + z * 70}) scale(${(0.86 + o * 0.12) * (1 - z)}) translate(-300 -290)`);
    [...$("mp").children].forEach((g, i) => { const c = i % 6, d = i > 5, s = c % 2 ? 1 : -1, x = 300 + (c - 3) * w, a = Math.tan((sk * s * Math.PI) / 180) * o, y0 = 290 - 150 * (d ? 0 : 1) * (d ? 1 : 1) - (s > 0 ? a * 100 * 0.88 : 0) * 1, h = d ? r2 : 1; g.setAttribute("transform", `matrix(${w / 100} ${a * 0.88} 0 ${0.88 * (h || 0.001)} ${x} ${y0})`); g.style.opacity = d && r2 < 0.02 ? 0 : 1; });
    const h = 300 * o; $("hl").setAttribute("transform", `translate(${300 - Math.min(214, h * 0.92)} ${330 - z * 0}) `); $("hr").setAttribute("transform", `translate(${300 + Math.min(214, h * 0.92)} 330)`); $("hl").style.opacity = $("hr").style.opacity = z > 0.4 ? 0 : 1;
    const b = part(p, 0.84, 0.92), f = part(p, 0.95, 1); $("bl").setAttribute("transform", `translate(300 ${320 + Math.sin(b * Math.PI) * -50 + f * 14}) rotate(${b * 160}) scale(${b * (1 + Math.sin(b * Math.PI) * 0.2)})`); $("ot").textContent = p < 0.52 ? "Left?" : p < 0.78 ? "Right!" : "Done."; $("ow").style.opacity = (p > 0.36 && p < 0.5) || (p > 0.64 && p < 0.76) || p > 0.93 ? 1 : 0; $("ow").setAttribute("transform", "translate(300 80)");
  }
  const AT = [0, 0.26, 0.52, 0.76]; // where each step starts, from 0 to 1
  function play(p) {
    scene(p);
    const n = AT.filter((a) => p >= a).length - 1;
    if (n !== step) { step = n; steps.forEach((s, i) => s.classList.toggle("on", i === n)); make.dataset.step = n; }
  }
  function scrolled() {
    if (!still) hero.style.setProperty("--p", clamp(scrollY / (hero.offsetHeight - innerHeight > 9 ? hero.offsetHeight - innerHeight : innerHeight)).toFixed(3));
    top.classList.toggle("solid", scrollY > hero.offsetHeight - 80);
    const r = make.getBoundingClientRect(); play(clamp(-r.top / (r.height - innerHeight)));
  }
  addEventListener("scroll", scrolled, { passive: true }); addEventListener("resize", scrolled); scrolled();

  // Small things follow the pointer a little
  if (!still) hero.addEventListener("pointermove", (e) => {
    hero.style.setProperty("--mx", (e.clientX / innerWidth - 0.5).toFixed(3));
    hero.style.setProperty("--my", (e.clientY / innerHeight - 0.5).toFixed(3));
  });

  // The product flies to the order
  document.addEventListener("added", ({ detail: img }) => {
    const open = $("open");
    open.classList.remove("bump"); void open.offsetWidth; open.classList.add("bump");
    if (still || !img) return;
    const a = img.getBoundingClientRect(), b = open.getBoundingClientRect(), f = img.cloneNode();
    f.className = "fly"; f.removeAttribute("loading");
    f.style.cssText = `left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`;
    document.body.append(f);
    const dx = b.left + b.width / 2 - a.left - a.width / 2, dy = b.top + b.height / 2 - a.top - a.height / 2;
    f.animate([{ transform: "none" }, { transform: `translate(${dx * 0.5}px,${dy * 0.5 - 120}px) rotate(180deg) scale(.7)`, offset: 0.5 }, { transform: `translate(${dx}px,${dy}px) rotate(360deg) scale(.1)`, opacity: 0.4 }], { duration: 750, easing: "ease-in-out" }).onfinish = () => f.remove();
  });
}
