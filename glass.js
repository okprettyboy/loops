/* Las burbujas se inclinan en 3D hacia el mouse. Solo con mouse y si la persona no pidio reducir movimiento.
   Un solo oyente para toda la pagina: sirve tambien para filas que se crean despues.
   Las burbujas grandes se inclinan menos, para que leer y hacer clic siga siendo comodo. */
if (matchMedia("(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)").matches) {
  const SEL = ".tabs a,.soc button,.ico,.row,.item,.wall,.cover,.cov,.aboutImg,details,.glass,.one:not(.rep .one),.card,.tbl,.btn";
  let el = null, box = null;
  const off = () => { if (el) { el.classList.remove("tilt"); el.style.transform = ""; } el = box = null; };
  document.addEventListener("pointermove", e => {
    const c = e.target.closest ? e.target.closest(SEL) : null;
    if (c !== el) { off(); if (c) { el = c; box = c.getBoundingClientRect(); c.classList.add("tilt"); } }
    if (!el || e.buttons) return;
    const lim = v => Math.max(-.5, Math.min(.5, v)), deg = s => Math.min(10, 1900 / s);
    const x = lim((e.clientX - box.left) / box.width - .5), y = lim((e.clientY - box.top) / box.height - .5);
    el.style.transform = `perspective(800px) rotateX(${(-y * deg(box.height)).toFixed(2)}deg) rotateY(${(x * deg(box.width)).toFixed(2)}deg)`;
  }, { passive: true });
  document.documentElement.addEventListener("pointerleave", off);
  addEventListener("scroll", off, { passive: true });
  addEventListener("click", () => requestAnimationFrame(() => { if (el) { el.style.transform = ""; box = el.getBoundingClientRect(); } }));
}

/* Mariposas monarca al inicio de cada pagina. Solo decoran: no reciben clics ni las leen los lectores de pantalla.
   Cada una: [pose, giro, segundos, [x%, y%, ancho px] en computadora, [x%, y%, ancho px] en telefono (null = no sale)] */
{
  const base = document.currentScript.src.replace(/glass\.js.*$/, "icons/monarch-");
  const put = (sel, list) => {
    const box = document.querySelector(sel); if (!box) return;
    list.forEach(([pose, r, t, d, m]) => {
      const f = document.createElement("span"), i = document.createElement("img");
      f.className = "mon" + (m ? "" : " noM"); f.setAttribute("aria-hidden", "true"); i.alt = ""; i.src = base + pose + ".svg"; f.append(i);
      const v = { "--r": r + "deg", "--t": t + "s", "--x": d[0] + "%", "--y": d[1] + "%", "--w": d[2] + "px" };
      if (m) Object.assign(v, { "--mx": m[0] + "%", "--my": m[1] + "%", "--mw": m[2] + "px" });
      for (const k in v) f.style.setProperty(k, v[k]);
      box.append(f);
    });
  };
  if (document.body.classList.contains("reading")) put(".top", [
    [1, -18, 7, [7, 34, 52], [93, 54, 30]], [3, 6, 9, [14, 66, 46], [79, 40, 30]], [2, 14, 8, [20, 26, 34], [55, 33, 22]],
    [3, -14, 8, [78, 34, 50], [94, 32, 24]], [1, 20, 10, [86, 68, 44], [88, 80, 26]], [2, -10, 7, [93, 28, 36], null], [2, 22, 9, [4, 80, 30], null]
  ]);
  else {
    put(".discBox", [[1, -24, 8, [3, 6, 50], [5, 7, 40]], [3, 8, 9, [97, 7, 46], [94, 8, 38]], [2, 12, 7, [2, 95, 38], [4, 93, 32]], [1, 26, 10, [97, 94, 42], [95, 95, 34]],
      [3, 4, 8, [30, 110, 38], null], [2, -14, 9, [51, 113, 28], null], [1, 14, 10, [72, 109, 36], null]]);
    put("main > .head", [[1, -16, 8, [66, 26, 52], [82, 8, 28]], [3, 6, 9, [77, 58, 50], [92, 26, 30]], [2, 14, 7, [87, 24, 40], null], [1, 22, 10, [93, 72, 38], null], [2, -12, 9, [62, 76, 30], null]]);
    put("h2.sec", [[3, 8, 8, [90, 40, 44], [80, 40, 34]], [2, -14, 9, [97, -10, 30], [93, 0, 26]]]);
  }
}
