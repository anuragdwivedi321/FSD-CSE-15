// Simple deterministic 21x21 QR-style SVG matrix
function hashText(text) {
  let hash = 2166136261;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function isFinderCell(r, c) {
  return (r === 0 || r === 6 || c === 0 || c === 6) || (r >= 2 && r <= 4 && c >= 2 && c <= 4);
}

export function makeQrSvg(value, sizePx = 132) {
  const n = 21;
  let seed = hashText(value || 'SMARTMESS');
  const cells = [];

  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      let on = false;

      if (r < 7 && c < 7) {
        on = isFinderCell(r, c);
      } else if (r < 7 && c >= n - 7) {
        on = isFinderCell(r, c - (n - 7));
      } else if (r >= n - 7 && c < 7) {
        on = isFinderCell(r - (n - 7), c);
      } else if (r === 6 || c === 6) {
        on = (r + c) % 2 === 0;
      } else if ((r < 8 && c < 8) || (r < 8 && c >= n - 8) || (r >= n - 8 && c < 8)) {
        on = false;
      } else {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        on = ((seed >>> 24) & 1) === 1;
      }

      if (on) {
        cells.push(`<rect x="${c}" y="${r}" width="1" height="1" fill="#1c1917"/>`);
      }
    }
  }

  return `
    <svg width="${sizePx}" height="${sizePx}" viewBox="-1 -1 23 23" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Lunch Pass QR">
      <rect x="-1" y="-1" width="23" height="23" rx="2" fill="#ffffff"/>
      ${cells.join('')}
    </svg>
  `;
}
