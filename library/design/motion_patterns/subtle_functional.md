# Motion Pattern: Subtle Functional

**Philosophy:** Motion serves UX, never distracts. User shouldn't notice animation — only feel smoothness.
**Use with:** PREMIUM · CONVERSION · CORPORATE · minimal_saas

---

## Scroll Reveal
```js
// IntersectionObserver — elements fade + slide up on enter
observer = new IntersectionObserver((entries) => {
  entries.forEach(el => el.isIntersecting && el.target.classList.add('visible'));
}, { threshold: 0.1 });

// CSS:
.reveal { opacity: 0; transform: translateY(16px); transition: opacity 300ms ease, transform 300ms ease; }
.reveal.visible { opacity: 1; transform: translateY(0); }
```

## Hover States
```css
/* Cards */
.card { transition: transform 200ms ease, box-shadow 200ms ease; }
.card:hover { transform: translateY(-3px); box-shadow: 0 8px 24px rgba(0,0,0,0.12); }

/* Buttons */
.btn { transition: opacity 150ms ease, transform 150ms ease; }
.btn:hover { opacity: 0.88; }
.btn-primary:hover { transform: scale(1.02); }

/* Links */
a { transition: color 150ms ease; }
```

## Nav Scroll Behavior
```js
// Adds shadow + bg on scroll
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 20);
});
// CSS: nav.scrolled { background: rgba(255,255,255,0.95); backdrop-filter: blur(12px); box-shadow: 0 1px 0 rgba(0,0,0,0.08); }
```

## Staggered Scale Reveal

```js
// Bērni parādās secīgi ar scale + translateY (stagger 0.1s)
function initStaggerReveal(parentSelector, childSelector = '[data-stagger]', options = {}) {
  const { stagger = 0.1, duration = 400, scaleFrom = 0.96 } = options;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll(`${parentSelector} ${childSelector}`)
      .forEach(el => el.style.opacity = '1');
    return;
  }

  document.querySelectorAll(parentSelector).forEach(parent => {
    const children = parent.querySelectorAll(childSelector);
    children.forEach((child, i) => {
      child.style.cssText += `
        opacity:0;
        transform:translateY(20px) scale(${scaleFrom});
        transition:opacity ${duration}ms ease, transform ${duration}ms ease;
        transition-delay:${i * stagger}s;
      `;
    });

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          children.forEach(child => {
            child.style.opacity = '1';
            child.style.transform = 'translateY(0) scale(1)';
          });
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    observer.observe(parent);
  });
}

// HTML: <div class="features-grid"> <div data-stagger>...</div> <div data-stagger>...</div> </div>
// Lietošana: initStaggerReveal('.features-grid');
// Ar custom opcijām: initStaggerReveal('.pricing-cards', '[data-stagger]', { stagger: 0.12, scaleFrom: 0.94 });
```

## Number Counter
```js
// Animates metric numbers on scroll entry
function countUp(el, target, duration = 1500) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    el.textContent = Math.floor(start).toLocaleString();
    if (start >= target) { el.textContent = target.toLocaleString(); clearInterval(timer); }
  }, 16);
}
```

---

## Rules
- Max duration: 300ms for micro-interactions, 500ms for scroll reveals
- Easing: ease-out or ease (never linear for UI)
- prefers-reduced-motion: all animations disabled
- Never animate layout properties (width, height) — only transform + opacity
