'use client';
// Menú D2 + M2 (elegido por el dueño 2026-12-01, preview https://claude.ai/artifact/Rr7meaPMeVL4PkS7mM3V4J).
// Dos cosas que el CSS no puede hacer solo:
// 1. En el panel de Productos (computadora), la foto grande de la derecha cambia al modelo que señalas
//    y regresa a "Qué modelo va en cada cuarto" cuando el panel se cierra.
// 2. El menú marca la sección en la que vas (aria-current="location") mientras bajas por la portada.
import { useEffect } from 'react';

export function MenuVivo() {
  useEffect(() => {
    const limpiar: (() => void)[] = [];

    // 1. vista previa del panel
    const vista = document.querySelector<HTMLAnchorElement>('.menu-vista');
    const item = vista?.closest('.nav__item');
    if (vista && item) {
      const foto = vista.querySelector<HTMLImageElement>('img')!;
      const titulo = vista.querySelector<HTMLElement>('[data-vista-t]')!;
      const linea = vista.querySelector<HTMLElement>('[data-vista-s]')!;
      const inicial = { src: foto.getAttribute('src')!, srcset: foto.getAttribute('srcset') ?? '', t: titulo.textContent!, s: linea.textContent!, href: vista.getAttribute('href')! };
      let actual = inicial.src;
      let espera: number | undefined;
      const mostrar = (src: string, srcset: string, t: string, s: string, href: string) => {
        if (src === actual) return;
        actual = src;
        foto.classList.add('is-out');
        window.clearTimeout(espera);
        espera = window.setTimeout(() => {
          foto.setAttribute('src', src);
          if (srcset) foto.setAttribute('srcset', srcset); else foto.removeAttribute('srcset');
          titulo.textContent = t; linea.textContent = s; vista.setAttribute('href', href);
          foto.classList.remove('is-out');
        }, 150);
      };
      item.querySelectorAll<HTMLAnchorElement>('.menu-row').forEach((fila) => {
        const enter = () => mostrar(fila.dataset.foto!, fila.dataset.fotoSet ?? '', fila.dataset.nombre!, fila.dataset.corto!, fila.getAttribute('href')!);
        fila.addEventListener('pointerenter', enter);
        fila.addEventListener('focus', enter);
        limpiar.push(() => { fila.removeEventListener('pointerenter', enter); fila.removeEventListener('focus', enter); });
      });
      const salir = () => mostrar(inicial.src, inicial.srcset, inicial.t, inicial.s, inicial.href);
      item.addEventListener('pointerleave', salir);
      limpiar.push(() => item.removeEventListener('pointerleave', salir));
    }

    // 2. la sección actual
    const enlaces = [...document.querySelectorAll<HTMLAnchorElement>('.nav__links .nav__link[href*="#"]')];
    const porId = new Map<string, HTMLAnchorElement>();
    enlaces.forEach((a) => { const id = a.getAttribute('href')!.split('#')[1]; if (id) porId.set(id, a); });
    const secciones = [...porId.keys()].map((id) => document.getElementById(id)).filter((s): s is HTMLElement => !!s);
    if (secciones.length) {
      const marcar = (id: string | null) => porId.forEach((a, k) => { if (k === id) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current'); });
      const visibles = new Set<string>();
      const io = new IntersectionObserver((entradas) => {
        entradas.forEach((e) => { if (e.isIntersecting) visibles.add(e.target.id); else visibles.delete(e.target.id); });
        const primera = secciones.find((s) => visibles.has(s.id));
        marcar(primera ? primera.id : null);
      }, { rootMargin: '-45% 0px -50% 0px' });
      secciones.forEach((s) => io.observe(s));
      limpiar.push(() => io.disconnect());
    }

    return () => limpiar.forEach((f) => f());
  }, []);
  return null;
}
