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
