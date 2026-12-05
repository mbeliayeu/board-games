'use strict';

const sourceDialog = document.querySelector('#source-dialog');
const sourceViewport = document.querySelector('#source-viewport');
const sourceCanvas = document.querySelector('#source-canvas');
let sourceView;

const pageImage = name => `pages/${name}.webp`;
const pageRatio = page => page === 1 || page === 7 ? 1 : 2;
const pageLabel = entry => entry.page ? `p. ${entry.page}` : 'FAQ';

function citationImage(entry, index) {
  const [left, top, right, bottom] = entry.crops[index];
  const width = right - left;
  const height = bottom - top;
  const [, images] = rulebookPages[entry.pdf];
  const split = images.length === 2;
  const offset = split && left >= 500 ? 500 : 0;
  const imageWidth = split ? 500 : 1000;
  return `<button class="citation" data-passage="${entry.id}" data-crop="${index}" type="button">
    <span class="citation-label">
      <span>${escapeHTML(entry.section)} · ${pageLabel(entry)}${entry.crops.length > 1 ? ` (${index + 1} of ${entry.crops.length})` : ''}</span>
      ${icon('external')}
    </span>
    <span class="citation-image" style="aspect-ratio:${width * pageRatio(entry.pdf)}/${height}">
      <img alt="" loading="lazy" src="${pageImage(images[offset ? 1 : 0])}"
        style="width:${100 * imageWidth / width}%;left:${-100 * (left - offset) / width}%;top:${-100 * top / height}%">
    </span>
  </button>`;
}

function cite(refs) {
  const entries = [...new Set(refs)].map(id => ({...sources[id], id}));
  const pages = [...new Set(entries.map(pageLabel))];
  const label = pages.length === 1 ? `Rulebook · ${pages[0]}` : 'Rulebook excerpts';
  return `<details class="citations"><summary>${icon('reference')}<span>${label}</span></summary>
    <div class="citation-list">${entries.flatMap(entry => entry.crops.map((_, index) =>
      citationImage(entry, index))).join('')}</div>
  </details>`;
}

function openPassage(id, index) {
  const entry = sources[id];
  const [title, images] = rulebookPages[entry.pdf];
  const [left, top, right, bottom] = entry.crops[index];
  sourceView = {zoom: 100, ratio: pageRatio(entry.pdf), left, top, right, bottom};
  document.querySelector('#source-title').textContent = title;
  document.querySelector('#source-caption').textContent =
    `${entry.section} · ${pageLabel(entry)} · PDF page ${entry.pdf} of 7`;
  document.querySelector('#source-pdf').href = `${rulebookPDF}#page=${entry.pdf}`;
  sourceCanvas.style.aspectRatio = sourceView.ratio;
  sourceCanvas.innerHTML = `${images.map(name => `<img alt="" src="${pageImage(name)}">`).join('')}
    <span class="passage-border" style="left:${left / 10}%;top:${top / 10}%;width:${(right - left) / 10}%;height:${(bottom - top) / 10}%"></span>`;
  sourceDialog.showModal();
  sourceDialog.scrollTop = 0;
  setSourceZoom(100, 0, 0);
}

function setSourceZoom(zoom, x, y) {
  sourceView.zoom = Math.max(100, Math.min(800, zoom));
  const fit = Math.min(sourceViewport.clientWidth, sourceViewport.clientHeight * sourceView.ratio);
  sourceCanvas.style.width = `${fit * sourceView.zoom / 100}px`;
  sourceViewport.scrollLeft = x * sourceCanvas.offsetWidth - sourceViewport.clientWidth / 2;
  sourceViewport.scrollTop = y * sourceCanvas.offsetHeight - sourceViewport.clientHeight / 2;
  sourceDialog.querySelector('[data-zoom="-50"]').disabled = sourceView.zoom <= 100;
  sourceDialog.querySelector('[data-zoom="50"]').disabled = sourceView.zoom >= 800;
  document.querySelector('#source-scale').value = `${sourceView.zoom}%`;
}

sourceDialog.addEventListener('click', event => {
  const control = event.target.closest('[data-zoom]');
  if (!control) return;
  const {left, top, right, bottom, zoom} = sourceView;
  if (control.dataset.zoom === 'excerpt') {
    const fitWidth = 940 * sourceViewport.clientWidth * zoom / (sourceCanvas.offsetWidth * (right - left));
    const fitHeight = 940 * sourceViewport.clientHeight * zoom / (sourceCanvas.offsetHeight * (bottom - top));
    setSourceZoom(Math.floor(Math.min(fitWidth, fitHeight) / 10) * 10,
      (left + right) / 2000, (top + bottom) / 2000);
    return;
  }
  if (control.dataset.zoom === 'page') {
    setSourceZoom(100, 0, 0);
    return;
  }
  const x = (sourceViewport.scrollLeft + sourceViewport.clientWidth / 2) / sourceCanvas.offsetWidth;
  const y = (sourceViewport.scrollTop + sourceViewport.clientHeight / 2) / sourceCanvas.offsetHeight;
  setSourceZoom(zoom + Number(control.dataset.zoom), x, y);
});

window.addEventListener('resize', () => {
  if (sourceDialog.open) setSourceZoom(100, 0, 0);
});
