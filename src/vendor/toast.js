/* toast(text, actionLabel?, onAction?, ms = 5000)
   Shows one toast at a time. Hover or focus pauses the timer. Swipe down to dismiss.
   Text is set with textContent, so it is safe to pass user input. */
(() => {
  let timer;
  const CHECK = '<svg class="ck" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10" cy="10" r="8.25" stroke-opacity=".3"/><path pathLength="1" d="M6.3 10.4l2.6 2.6 4.8-5.6"/></svg>';
  const ERROR = '<svg class="ck" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10" cy="10" r="8.25" stroke-opacity=".3"/><path d="M10 5.6v5.1m0 3.2h.01"/></svg>';

  function dismiss(el) {
    if (!el || el.classList.contains('out')) return;
    clearTimeout(timer); el.classList.add('out');
    el.addEventListener('animationend', e => { if (e.target === el) el.remove(); });
    setTimeout(() => el.remove(), 400);                   // safety net if animations are off
  }

  function toast(text, action, onAction, ms = 5000, variant = 'default') {
    const box = document.querySelector('.toasts') ||
      document.body.appendChild(Object.assign(document.createElement('div'), { className: 'toasts' }));
    box.querySelectorAll('.toast:not(.out)').forEach(dismiss); clearTimeout(timer);   // new toast replaces the old

    const el = document.createElement('div'); el.className = `toast${variant === 'destructive' ? ' is-destructive' : ''}`; el.setAttribute('role', 'status');
    el.innerHTML = (variant === 'destructive' ? ERROR : CHECK) + '<span></span>' + (action ? '<button type="button"></button>' : '');
    el.querySelector('span').textContent = text;
    if (action) { const b = el.querySelector('button'); b.textContent = action; b.onclick = event => { dismiss(el); onAction && onAction(event); }; }
    box.appendChild(el);

    const arm = () => { clearTimeout(timer); timer = setTimeout(() => dismiss(el), ms); };
    el.onmouseenter = () => clearTimeout(timer); el.onmouseleave = arm;
    el.addEventListener('focusin', () => clearTimeout(timer));
    el.addEventListener('focusout', event => { if (!el.contains(event.relatedTarget)) arm(); }); arm();

    // Swipe down to dismiss. Upward drag is rubber-banded. Released early, it springs back.
    let y0 = null, dy = 0, t0 = 0;
    el.addEventListener('pointerdown', e => {
      if (e.target.closest('button')) return;
      y0 = e.clientY; t0 = e.timeStamp; el.setPointerCapture(e.pointerId);
      clearTimeout(timer); el.style.animation = 'none'; el.style.transition = 'none';
    });
    el.addEventListener('pointermove', e => {
      if (y0 == null) return; dy = e.clientY - y0;
      el.style.transform = `translateY(${dy > 0 ? dy : dy / 6}px)`;
    });
    const end = e => {
      if (y0 == null) return;
      const fast = dy / Math.max(1, e.timeStamp - t0) > 0.5; y0 = null;
      if (dy > 36 || fast) {
        el.style.transition = 'transform .25s cubic-bezier(.4,0,1,1), opacity .25s';
        el.style.transform = 'translateY(72px)'; el.style.opacity = 0; setTimeout(() => el.remove(), 260);
      } else {
        el.style.transition = 'transform .5s cubic-bezier(.2,1.15,.3,1)'; el.style.transform = ''; arm();
      }
      dy = 0;
    };
    el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
    return el;
  }

  toast.dismiss = target => target ? dismiss(target) : document.querySelectorAll('.toast:not(.out)').forEach(dismiss);
  window.toast = toast;
})();
