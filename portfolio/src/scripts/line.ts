export const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
export interface LineDetail { value: number; p: number }

/** Subscribe to a line. Runs once straight away with the current value. */
export function onLine(id: string, fn: (d: LineDetail, set: (text: string) => void) => void) {
  const root = document.getElementById(id);
  if (!root) return;
  const input = root.querySelector('input')!;
  const label = root.querySelector('[data-text]')!;
  const set = (t: string) => { label.textContent = t; input.setAttribute('aria-valuetext', t); };
  const run = () => {
    const min = +input.min, max = +input.max, value = +input.value, p = (value - min) / (max - min);
    root.style.setProperty('--p', String(p));
    fn({ value, p }, set);
  };
  input.addEventListener('input', run);
  run();
  if (reduced || root.dataset.intro === undefined) return;

  // The first time a line comes into view it moves by itself, once, so that
  // people see it is a control. Touching it stops that for good.
  let raf = 0, touched = false;
  const stop = () => { touched = true; cancelAnimationFrame(raf); };
  ['pointerdown', 'keydown'].forEach((e) => input.addEventListener(e, stop));
  const io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    if (touched) return;
    const min = +input.min, end = +input.value, max = +input.max, t0 = performance.now(), T = 2200;
    const other = end - min > max - end ? min : max;
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / T);
      input.value = String(end + (other - end) * Math.sin(Math.PI * k) ** 2 * 0.85);
      run();
      if (k < 1) raf = requestAnimationFrame(tick); else { input.value = String(end); run(); }
    };
    raf = requestAnimationFrame(tick);
  }, { threshold: 1, rootMargin: '0px 0px -8% 0px' });
  io.observe(root);
}
