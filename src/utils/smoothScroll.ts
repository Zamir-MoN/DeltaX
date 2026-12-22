import type Lenis from 'lenis';

let activeLenis: Lenis | null = null;

export function setLenisInstance(instance: Lenis | null): void {
  activeLenis = instance;
}

export function scrollToTopInstant(): void {
  if (activeLenis) {
    activeLenis.scrollTo(0, { immediate: true, force: true });
  }
  window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
}

export function scrollToTopSmooth(): void {
  if (activeLenis) {
    activeLenis.scrollTo(0, { duration: 0.95 });
    return;
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

export function scrollToElement(id: string, offset = -108): boolean {
  const el = document.getElementById(id);
  if (!el) return false;

  if (activeLenis) {
    activeLenis.scrollTo(el, { offset, duration: 1.0 });
  } else {
    const top = el.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  }
  return true;
}

export function scrollBySmooth(deltaY: number): void {
  const targetY = Math.max(0, window.scrollY + deltaY);
  if (activeLenis) {
    activeLenis.scrollTo(targetY, { duration: 0.85 });
    return;
  }
  window.scrollTo({ top: targetY, behavior: 'smooth' });
}
