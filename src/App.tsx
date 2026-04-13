import { onMount, onCleanup, createSignal, createEffect } from 'solid-js';
import AnimatedHero from './components/AnimatedHero';

export default function App() {
  const stored = localStorage.getItem('theme') as 'dark' | 'light' | null;
  const systemLight = window.matchMedia('(prefers-color-scheme: light)').matches;
  const [theme, setTheme] = createSignal<'dark' | 'light'>(stored ?? (systemLight ? 'light' : 'dark'));

  createEffect(() => { document.documentElement.dataset.theme = theme(); });

  const toggle = () => {
    const next = theme() === 'dark' ? 'light' : 'dark';
    setTheme(next);
    localStorage.setItem('theme', next);
  };

  onMount(() => {
    if (!window.matchMedia('(pointer: coarse)').matches) return;

    const rowValues = Array.from(document.querySelectorAll<HTMLElement>('.row-value'));

    function updateActive() {
      const mid = window.innerHeight / 2;
      let closest: HTMLElement | null = null;
      let bestDist = Infinity;
      for (const el of rowValues) {
        const r = el.getBoundingClientRect();
        const d = Math.abs((r.top + r.height / 2) - mid);
        if (d < bestDist) { bestDist = d; closest = el; }
      }
      const thresh = window.innerHeight * 0.38;
      for (const el of rowValues) {
        el.classList.toggle('active', el === closest && bestDist < thresh);
      }
    }

    window.addEventListener('scroll', updateActive, { passive: true });
    updateActive();

    onCleanup(() => window.removeEventListener('scroll', updateActive));
  });

  return (
    <>
      <AnimatedHero isLight={() => theme() === 'light'} />

      <div class="card">
        <p class="tagline">
          <span class="tagline-row1">Cloud · Full Stack · Data &amp; Analytics</span>
          <span class="tagline-row2">Consultant · Amsterdam · 20+ Years</span>
        </p>

        <div class="contact-section">
          <span class="col-label">Contact</span>
          <a href="mailto:hello@tamas.adorjani.org" class="row-item">
            <span class="row-label">Email</span>
            <span class="row-value">hello@tamas.adorjani.org</span><span class="contact-arrow">&gt;</span>
          </a>
          <a href="https://www.linkedin.com/in/tamasadorjani" target="_blank" rel="noopener" class="row-item">
            <span class="row-label">LinkedIn</span>
            <span class="row-value">tamasadorjani</span><span class="contact-arrow">&gt;</span>
          </a>
          <a href="https://github.com/tamas7" target="_blank" rel="noopener" class="row-item">
            <span class="row-label">GitHub</span>
            <span class="row-value">tamas7</span><span class="contact-arrow">&gt;</span>
          </a>
        </div>

        <div class="agent-section">
          <span class="col-label">For agents</span>
          <div class="agent-links">
            <a href="/llms.txt" class="agent-link">llms.txt</a>
            <a href="/api/profile" class="agent-link">JSON API</a>
            <a href="/card" class="agent-link">CLI card</a>
          </div>
        </div>
      </div>

      <footer>
        <p>Tamás Adorjáni · Amsterdam</p>
        <button class="theme-toggle" onClick={toggle} aria-label={`Switch to ${theme() === 'dark' ? 'light' : 'dark'} mode`}>
          <span class="theme-toggle-track"><span class="theme-toggle-thumb" /></span>
          <span class="theme-toggle-label">{theme() === 'dark' ? 'Dark' : 'Light'}</span>
        </button>
        <p>© 2026</p>
      </footer>
    </>
  );
}
