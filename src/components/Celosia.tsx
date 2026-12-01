'use client';
// Celosía de rombos en la esquina superior derecha de "Nosotros" (opción A del preview, elegida por el dueño).
// Los rombos repiten el del logo (cuadros redondeados girados 45°) y giran como lamas de persiana:
// al pasar el cursor cerca se angostan, cambian a magenta y regresan; al hacer scroll hacia arriba pasa una ola.
// Es decoración: aria-hidden, sin eventos propios (escucha a la sección) y quieta con "reducir movimiento".
import { useEffect, useRef } from 'react';

type Pieza = { el: HTMLDivElement; x: number; y: number; fila: number; ocupado: boolean };

export function Celosia() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const campo = ref.current;
    const seccion = campo?.parentElement;
    if (!campo || !seccion) return;
    const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let piezas: Pieza[] = [];
    const timers = new Set<number>();
    const espera = (fn: () => void, ms: number) => { const t = window.setTimeout(() => { timers.delete(t); fn(); }, ms); timers.add(t); };

    const armar = () => {
      campo.textContent = '';
      piezas = [];
      const W = campo.clientWidth, H = campo.clientHeight;
      const paso = W < 260 ? 40 : 62;
      const lado = (paso * 0.9) / Math.SQRT2;
      let fila = 0;
      for (let y = paso / 2; y <= H - paso / 2 + 1; y += paso / 2, fila++) {
        const off = fila % 2 ? paso / 2 : 0;
        let col = 0;
        for (let x = paso / 2 + off; x <= W - paso / 2 + 1; x += paso, col++) {
          // solo el triángulo de la esquina; las piezas se achican hacia el borde diagonal
          const k = (W - x) / W + y / H;
          if (k > 1.02) continue;
          // degradado parejo: se achica en línea recta desde la esquina y el último queda al 55 %
          const t = Math.min(1, Math.max(0, (k - 0.1) / 0.92));
          const escala = 1 - 0.45 * t;
          const s = lado * escala;
          const el = document.createElement('div');
          el.className = 'celosia__t';
          el.dataset.c = String((fila * 3 + col * 5) % 7 === 0 ? 2 : (fila + col) % 3 === 0 ? 1 : 0);
          el.style.cssText = `left:${x - s / 2}px;top:${y - s / 2}px;width:${s}px;height:${s}px`;
          const r = document.createElement('div');
          r.className = 'celosia__r';
          el.appendChild(r);
          campo.appendChild(el);
          piezas.push({ el, x, y, fila, ocupado: false });
        }
      }
    };

    const girar = (p: Pieza, oscuro: boolean) => {
      if (quieto || p.ocupado) return;
      p.ocupado = true;
      p.el.classList.remove('gira');
      void p.el.offsetWidth;
      p.el.classList.add('gira');
      espera(() => p.el.classList.toggle('osc', oscuro), 230);
      espera(() => { p.el.classList.remove('gira'); p.ocupado = false; }, 470);
    };
    const pulso = (p: Pieza, retraso = 0) => espera(() => { girar(p, true); espera(() => girar(p, false), 1100); }, retraso);

    const alMover = (e: PointerEvent) => {
      const b = campo.getBoundingClientRect();
      const qx = e.clientX - b.left, qy = e.clientY - b.top;
      const R = campo.clientWidth < 260 ? 46 : 70;
      for (const p of piezas) {
        if (!p.ocupado && !p.el.classList.contains('osc') && Math.hypot(p.x - qx, p.y - qy) < R) pulso(p);
      }
    };

    let ultimoY = window.scrollY, ultimaOla = 0;
    const alScroll = () => {
      const dy = window.scrollY - ultimoY;
      ultimoY = window.scrollY;
      if (dy >= -3 || performance.now() - ultimaOla < 700) return;
      const b = campo.getBoundingClientRect();
      if (b.bottom < 0 || b.top > window.innerHeight) return;
      ultimaOla = performance.now();
      const max = Math.max(0, ...piezas.map((p) => p.fila));
      piezas.forEach((p) => pulso(p, (max - p.fila) * 55));
    };

    let ancho = window.innerWidth;
    const alCambiar = () => { if (window.innerWidth !== ancho) { ancho = window.innerWidth; armar(); } };

    armar();
    seccion.addEventListener('pointermove', alMover);
    seccion.addEventListener('pointerdown', alMover);
    window.addEventListener('scroll', alScroll, { passive: true });
    window.addEventListener('resize', alCambiar);
    return () => {
      seccion.removeEventListener('pointermove', alMover);
      seccion.removeEventListener('pointerdown', alMover);
      window.removeEventListener('scroll', alScroll);
      window.removeEventListener('resize', alCambiar);
      timers.forEach((t) => clearTimeout(t));
    };
  }, []);

  return <div className="celosia" ref={ref} aria-hidden="true" />;
}
