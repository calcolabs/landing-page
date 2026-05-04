// Cursor elements removed — only update spotlight CSS vars for the ambient glow

export function initCursor(): void {
  window.addEventListener('mousemove', (e) => {
    document.documentElement.style.setProperty('--mx', e.clientX + 'px');
    document.documentElement.style.setProperty('--my', e.clientY + 'px');
  });
}
