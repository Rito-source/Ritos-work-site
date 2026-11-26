const galaxy = document.querySelector('.galaxy');
const overview = document.querySelector('.overview');
const station = document.querySelector('.station');
const universe = document.querySelector('.universe');
const galleryCanvas = station.querySelector('.gallery-canvas');
const stationTitle = document.querySelector('#station-title');
const outfitFilters = station.querySelector('.outfit-filters');
const runway = station.querySelector('.gallery-runway');
const distance = runway.querySelector('.runway-distance');
const field = runway.querySelector('.work-field');
const hud = document.querySelector('.hud');
const systemBack = hud.querySelector('.icon-orbit');
const preview = document.querySelector('#work-preview');
const stage = document.querySelector('#preview-stage');
const previewTitle = document.querySelector('#preview-title');
const link = document.querySelector('#preview-link');
const description = document.querySelector('#preview-description');
const message = document.querySelector('#preview-message');
const planetLinks = new Map();
let destinationTimer = null;
const compact = matchMedia('(max-width: 700px)');
let flightFrame = 0;
let galleryCards = [];
let galleryZoom = .5;
let renderedGalleryZoom = .5;
let galleryZoomFocus = null;
let lastFlightTime = 0;
let meshWorks = [];
let pinch = null;
const galleryTouches = new Map();
let flightDrag = null;
let flightPan = 0;
let flightYaw = 0;
let flightPitch = 0;
let blockDragClick = false;
let meshGallery = null;
let galleryLoading = null;

function ensureGalleryRenderer() {
  if (meshGallery || galleryLoading) return;
  const download = typeof createGalleryScene === 'function' ? Promise.resolve() : new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'gallery-scene.js?v=extended-zoom';
    script.onload = resolve;
    script.onerror = reject;
    document.head.append(script);
  });
  galleryLoading = download.then(() => {
    meshGallery = createGalleryScene(galleryCanvas, requestFlight, () => {
      meshGallery = null;
      showGalleryCanvas(false);
      document.dispatchEvent(new CustomEvent('universe:destination', { detail: document.body.dataset.station }));
      requestFlight();
    });
    if (station.hidden || !meshGallery) return;
    showGalleryCanvas(true);
    resizeFlight();
    document.dispatchEvent(new CustomEvent('universe:destination', { detail: document.body.dataset.station }));
  }).catch(error => {
    console.warn('3D preview unavailable', error?.name ?? 'NetworkError');
  }).finally(() => { galleryLoading = null; });
}
const outfitCategories = [
  { label: '头像框', icon: 'icon-frame', group: '头像框', drawing: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="9" r="2.6"/><path d="M6.7 18c.7-2.5 2.5-3.8 5.3-3.8s4.6 1.3 5.3 3.8"/>' },
  { label: '座位框', icon: 'icon-seat', group: '座位框', drawing: '<path d="M6 11V6.5A3.5 3.5 0 0 1 9.5 3h5A3.5 3.5 0 0 1 18 6.5V11M7 20v-2m10 2v-2M6 13h12"/><path d="M6 10.5a2 2 0 0 0-3 1.7V16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-3.8a2 2 0 0 0-3-1.7V14H6z"/>' },
  { label: '座驾', icon: 'icon-ride', group: '座驾', drawing: '<path d="m5 10 1.6-4.3A2.6 2.6 0 0 1 9 4h6a2.6 2.6 0 0 1 2.4 1.7L19 10M5 18v2m14-2v2M3 10h18M4 14h2m12 0h2"/><rect x="3" y="10" width="18" height="8" rx="2.5"/>' },
];

function makeCategoryIcon(drawing) {
  const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  icon.setAttribute('viewBox', '0 0 24 24');
  icon.setAttribute('aria-hidden', 'true');
  icon.setAttribute('focusable', 'false');
  icon.innerHTML = drawing;
  return icon;
}

function makeDestination(className, name, href, showName = true) {
  const entry = document.createElement('a');
  entry.className = className + ' spatial-link';
  entry.href = href;
  entry.setAttribute('aria-label', name);
  const label = document.createElement('span');
  label.className = 'spatial-name';
  label.textContent = showName ? name : "";
  label.setAttribute('aria-hidden', 'true');
  entry.append(label);

  return entry;
}

for (const cloud of clouds) {
  const named = cloud.key === 'mimoon';
  const entry = named ? makeDestination('cloud-link', 'Mimoon', '#mimoon') : document.createElement('span');
  if (!named) {
    entry.className = 'cloud-link';
    entry.setAttribute('aria-hidden', 'true');
  }
  entry.classList.toggle('unnamed-cloud', !named);
  entry.dataset.cloud = cloud.key;
  entry.style.setProperty('--fallback-x', cloud.fallback[0] + '%');
  entry.style.setProperty('--fallback-y', cloud.fallback[1] + '%');
  const color = cloud.color?.map(channel => Math.round(channel * 255)).join(',') ?? '255,198,148';
  entry.style.setProperty('--cloud-color', 'rgb(' + color + ')');
  if (cloud.key === 'mimoon') entry.classList.add('cloud-main');
  if (named) entry.addEventListener('click', event => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    clearTimeout(destinationTimer);
    document.dispatchEvent(new CustomEvent('universe:focus-cloud', { detail: cloud.key }));
    const delay = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 720;
    destinationTimer = setTimeout(() => { location.hash = cloud.key; }, delay);
  });
  galaxy.querySelector('.cloud-destinations').append(entry);
}

for (const planet of planetCatalog) {
  const entry = makeDestination('planet', planet.name, '#mimoon/' + planet.key);
  entry.dataset.planet = planet.key;
  entry.style.setProperty('--fallback-x', planet.key === 'web' ? '30%' : '70%');
  entry.style.setProperty('--fallback-y', planet.key === 'web' ? '57%' : '43%');
  const color = planet.colors[1].map(channel => Math.round(channel * 255)).join(',');
  entry.style.setProperty('--planet-color', 'rgb(' + color + ')');
  const core = document.createElement('span');
  core.className = 'planet-core';
  entry.prepend(core);
  overview.querySelector('.destinations').append(entry);
  planetLinks.set(planet.key, entry);
}

function makeImage(source, name) {
  const img = new Image();
  if (source) img.src = source;
  img.alt = name;
  img.draggable = false;
  return img;
}

function openWork(work) {
  const cover = makeImage(work.cover, work.title);
  resetPreviewZoom();
  stage.replaceChildren(cover);
  preview.classList.toggle('is-outfit', !work.url);
  previewTitle.textContent = work.title;
  description.textContent = work.description || work.group;
  description.hidden = !work.url;
  link.hidden = !work.url;
  link.parentElement.hidden = !work.url;
  if (work.url) link.href = work.url;
  else link.removeAttribute('href');
  message.hidden = true;
  preview.showModal();

  if (work.motion) {
    const animation = new Image();
    animation.alt = work.title;
    animation.onload = () => {
      if (preview.open && cover.isConnected) cover.replaceWith(animation);
    };
    animation.onerror = () => {
      if (!preview.open || !cover.isConnected) return;
      message.textContent = '动效暂时无法加载。';
      message.hidden = false;
    };
    animation.src = work.motion;
  }
}

function renderFlight(time) {
  flightFrame = 0;
  if (station.hidden) return;
  const lanes = compact.matches ? 2 : 3;
  const rows = Math.ceil(galleryCards.length / lanes);
  const scrollSize = runway.scrollHeight - runway.clientHeight;
  const fraction = scrollSize ? runway.scrollTop / scrollSize : 0;
  const camera = fraction * Math.max(0, rows - 1);

  if (meshGallery) {
    const elapsed = lastFlightTime ? Math.min(34, time - lastFlightTime) : 16;
    lastFlightTime = time;
    renderedGalleryZoom += (galleryZoom - renderedGalleryZoom) * (1 - Math.exp(-elapsed / 40));
    if (Math.abs(galleryZoom - renderedGalleryZoom) < .0001) renderedGalleryZoom = galleryZoom;
    else requestFlight();
    if (renderedGalleryZoom <= 1 && galleryZoom <= 1) galleryZoomFocus = null;
    const positions = meshGallery.render(meshWorks, {
      zoom: renderedGalleryZoom,
      zoomFocus: galleryZoomFocus,
      lanes,
      yaw: flightYaw,
      pitch: flightPitch,
      outfits: field.classList.contains('outfit-flight'),
      focused: galleryCards.findIndex(item => item.card === document.activeElement),
    });
    for (const [index, { card }] of galleryCards.entries()) {
      const point = positions.get(index);
      card.hidden = !point;
      if (!point) continue;
      card.style.setProperty('--x', point.x + '%');
      card.style.setProperty('--y', point.y + '%');
    }
    return;
  }

  for (const [index, { card, image, work }] of galleryCards.entries()) {
    const row = Math.floor(index / lanes);
    const lane = index % lanes;
    const offset = row - camera;
    const visible = offset > -.95 && offset < 3.35;
    card.hidden = !visible;
    if (!visible) continue;
    if (!image.hasAttribute('src')) image.src = work.cover;
    const x = (compact.matches ? [30, 71] : [22, 50, 78])[lane];
    const y = (compact.matches ? [60, 44] : [58, 42, 57])[lane];
    const lift = Math.min(Math.max(offset, 0), 3) * 12;
    const shuffle = row % 2 ? (lane % 2 ? -3 : 3) : 0;
    const depth = Math.min(140, -offset * 440 + lane * 15);
    card.style.setProperty('--x', x + shuffle + '%');
    card.style.setProperty('--y', y - lift + '%');
    card.style.setProperty('--depth', depth + 'px');
    card.style.setProperty('--pitch', lane % 2 ? '-5deg' : '7deg');
    card.style.setProperty('--yaw', (lane - (lanes - 1) / 2) * -15 + 'deg');
    card.style.setProperty('--roll', (index % 2 ? 7 : -8) + 'deg');
    card.style.opacity = String(Math.max(.22, Math.min(1, 1.12 - Math.max(offset, 0) * .23)));
    card.style.zIndex = String(100 - row);
  }
}

function requestFlight() {
  if (!flightFrame) flightFrame = requestAnimationFrame(renderFlight);
}

function resizeFlight() {
  if (station.hidden) return;
  if (meshGallery) {
    distance.style.height = runway.clientHeight + 'px';
    field.style.height = runway.clientHeight + 'px';
    requestFlight();
    return;
  }
  const lanes = compact.matches ? 2 : 3;
  const rows = Math.ceil(galleryCards.length / lanes);
  const gap = Math.min(510, Math.max(240, runway.clientHeight * .58));
  distance.style.height = runway.clientHeight + Math.max(0, rows - 1) * gap + 'px';
  field.style.height = runway.clientHeight + 'px';
  requestFlight();
}

function loadPlanet(planet, cloud, legacyGroup) {
  ensureGalleryRenderer();
  const selection = cloud[planet.key];
  const works = selection ? planet.works.filter(work => selection.includes(work.group)) : planet.works;
  stationTitle.textContent = planet.name;
  field.classList.toggle('outfit-flight', planet.key === 'outfit');
  const isOutfit = planet.key === 'outfit';
  outfitFilters.hidden = !isOutfit;
  outfitFilters.replaceChildren();
  if (isOutfit) {
    const categories = outfitCategories.filter(category => !category.group
      || works.some(work => work.group === category.group));
    const initial = categories.find(item => item.group === legacyGroup)?.group ?? categories[0].group;
    for (const category of categories) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'icon-button spatial-link ' + category.icon;
      button.setAttribute('aria-label', category.label);
      button.setAttribute('aria-pressed', String(category.group === initial));
      const label = document.createElement('span');
      label.className = 'spatial-name';
      label.textContent = category.label;
      label.setAttribute('aria-hidden', 'true');
      button.append(makeCategoryIcon(category.drawing), label);
      button.addEventListener('click', () => {
        for (const filter of outfitFilters.children) {
          filter.setAttribute('aria-pressed', String(filter === button));
        }
        drawGallery(category.group ? works.filter(work => work.group === category.group) : works);
      });
      outfitFilters.append(button);
    }
    drawGallery(initial ? works.filter(work => work.group === initial) : works);
  } else {
    drawGallery(works, legacyGroup);
  }
}

function drawGallery(works, legacyGroup) {
  resetFlightView();
  galleryZoom = .5;
  renderedGalleryZoom = .5;
  galleryZoomFocus = null;
  lastFlightTime = 0;
  meshWorks = works;
  runway.classList.remove('over-model');
  galleryCards = works.map(work => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = work.url ? 'work' : 'work outfit';
    card.hidden = true;
    card.setAttribute('aria-haspopup', 'dialog');
    card.setAttribute('aria-label', work.title);
    const image = makeImage(null, work.title);
    card.append(image);
    card.addEventListener('click', () => openWork(work));
    return { card, image, work };
  });
  field.replaceChildren(...galleryCards.map(item => item.card));
  resizeFlight();
  runway.scrollTop = 0;
  if (legacyGroup) {
    const index = works.findIndex(work => work.group === legacyGroup);
    const lanes = compact.matches ? 2 : 3;
    const rows = Math.ceil(works.length / lanes);
    if (index >= 0 && rows > 1) {
      runway.scrollTop = Math.floor(index / lanes) / (rows - 1) * (runway.scrollHeight - runway.clientHeight);
    }
  }
  requestFlight();
}

const legacyGroups = {
  theme: ['web', '主题活动'], love: ['web', '真爱系列'], family: ['web', '家族互动'],
  ranking: ['web', '榜单挑战'], slime: ['web', '史莱姆系列'], vip: ['web', 'VIP 专属'],
  frame: ['outfit', '头像框'], seat: ['outfit', '座位框'], ride: ['outfit', '座驾'],
};

function showGalleryCanvas(visible) {
  galleryCanvas.hidden = !visible;
  universe.classList.toggle('has-gallery-mesh', visible);
}

function showDestination(moveFocus) {
  clearTimeout(destinationTimer);
  const [key, planetKey] = location.hash.slice(1).split('/');
  const legacy = legacyGroups[key];
  const oldPlanet = key === 'web' || key === 'outfit';
  const cloud = clouds.find(item => item.key === key && item.key === 'mimoon')
    ?? (legacy || oldPlanet || key === 'system' ? clouds[0] : null);
  const planet = cloud ? planetCatalog.find(item => item.key === (planetKey || legacy?.[0] || key)) : null;
  const destination = planet?.key ?? (cloud ? 'system' : 'galaxy');
  if (preview.open) preview.close();
  galaxy.hidden = destination !== 'galaxy';
  overview.hidden = destination !== 'system';
  station.hidden = !planet;
  showGalleryCanvas(Boolean(planet && meshGallery));
  hud.hidden = destination === 'galaxy';
  systemBack.hidden = !planet;
  if (cloud) {
    for (const [name, entry] of planetLinks) entry.href = '#' + cloud.key + '/' + name;
    systemBack.href = '#' + cloud.key;
  }
  if (planet) loadPlanet(planet, cloud, legacy?.[1]);
  else {
    galleryCards = [];
    field.replaceChildren();
  }
  document.body.dataset.station = destination;
  document.body.dataset.cloud = cloud?.key ?? '';
  document.dispatchEvent(new CustomEvent('universe:destination', { detail: destination }));
  if (moveFocus) (planet ? stationTitle : destination === 'system'
    ? overview.querySelector('h2') : galaxy.querySelector('h1')).focus({ preventScroll: true });
}

runway.addEventListener('scroll', requestFlight, { passive: true });
runway.addEventListener('focusin', requestFlight);
runway.addEventListener('focusout', requestFlight);
function setFlightView() {
  field.style.setProperty('--pan-x', flightPan + 'px');
  field.style.setProperty('--lean-y', flightYaw + 'deg');
  field.style.setProperty('--lean-x', flightPitch + 'deg');
  document.dispatchEvent(new CustomEvent('universe:flight-view', {
    detail: { pan: flightPan, yaw: flightYaw, pitch: flightPitch },
  }));
}

function resetFlightView() {
  flightPan = flightYaw = flightPitch = 0;
  setFlightView();
}

const limit = (value, max) => Math.min(max, Math.max(-max, value));

// Trackpads send Ctrl+wheel in Chromium and gesture events in Safari.
function bindDesktopZoom(element, readScale, applyScale, wheelZoom = false) {
  let gestureScale = null;
  element.addEventListener('gesturestart', event => {
    gestureScale = readScale();
    if (gestureScale !== null) event.preventDefault();
  }, { passive: false });
  element.addEventListener('gesturechange', event => {
    event.preventDefault();
    if (gestureScale !== null) applyScale(gestureScale * event.scale, event.clientX, event.clientY);
  }, { passive: false });
  element.addEventListener('gestureend', event => {
    event.preventDefault();
    gestureScale = null;
  }, { passive: false });
  element.addEventListener('wheel', event => {
    if (!wheelZoom && !event.ctrlKey) return;
    const scale = readScale();
    if (scale === null) return;
    event.preventDefault();
    if (gestureScale !== null) return;
    const pixels = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? element.clientHeight : 1);
    const delta = limit(pixels, 120);
    applyScale(scale * Math.exp(-delta * (event.ctrlKey ? .01 : .00162)), event.clientX, event.clientY);
  }, { passive: false });
}

function setGalleryZoom(value, clientX, clientY) {
  if (!Number.isFinite(value)) return;
  if (value > 1 && galleryZoomFocus === null) {
    const box = galleryCanvas.getBoundingClientRect();
    galleryZoomFocus = meshGallery.zoomTarget(
      Number.isFinite(clientX) ? clientX - box.left : box.width / 2,
      Number.isFinite(clientY) ? clientY - box.top : box.height / 2,
    );
  }
  galleryZoom = Math.max(0, value);
  if (galleryZoom <= 1 && renderedGalleryZoom <= 1) galleryZoomFocus = null;
  requestFlight();
}

runway.addEventListener('pointerdown', event => {
  if (meshGallery && event.pointerType === 'touch') {
    runway.setPointerCapture(event.pointerId);
    galleryTouches.set(event.pointerId, [event.clientX,event.clientY]);
    if (galleryTouches.size === 2) {
      const points = [...galleryTouches.values()];
      pinch = { distance: Math.hypot(points[0][0]-points[1][0],points[0][1]-points[1][1]), zoom: galleryZoom };
      flightDrag = null;
      runway.classList.remove('dragging');
      blockDragClick = true;
      return;
    }
  }
  if (!event.isPrimary || event.button !== 0) return;
  blockDragClick = false;
  flightDrag = {
    id: event.pointerId, x: event.clientX, y: event.clientY,
    top: runway.scrollTop, pan: flightPan, yaw: flightYaw, pitch: flightPitch, moved: false,
  };
});
runway.addEventListener('pointermove', event => {
  if (galleryTouches.has(event.pointerId)) galleryTouches.set(event.pointerId,[event.clientX,event.clientY]);
  if (meshGallery && pinch && galleryTouches.size === 2) {
    const points = [...galleryTouches.values()];
    const spread = Math.hypot(points[0][0]-points[1][0],points[0][1]-points[1][1]);
    const ratio = spread / Math.max(1, pinch.distance);
    const zoom = pinch.zoom + Math.log(Math.max(.1, ratio)) / 1.8;
    setGalleryZoom(zoom, (points[0][0] + points[1][0]) / 2, (points[0][1] + points[1][1]) / 2);
    return;
  }
  if (flightDrag?.id !== event.pointerId) {
    if (meshGallery && event.pointerType === 'mouse') {
      runway.classList.toggle('over-model', pickArtwork(event) !== null);
    }
    return;
  }
  const x = event.clientX - flightDrag.x;
  const y = event.clientY - flightDrag.y;
  if (!flightDrag.moved) {
    if (Math.hypot(x, y) < 8) return;
    flightDrag.moved = true;
    runway.setPointerCapture(event.pointerId);
    runway.classList.add('dragging');
  }
  if (!meshGallery) runway.scrollTop = flightDrag.top - y * 1.48;
  flightPan = limit(flightDrag.pan + x * .19, compact.matches ? 31 : 75);
  flightYaw = meshGallery
    ? (flightDrag.yaw + x * .39) % 360
    : limit(flightDrag.yaw + x * .095, 38);
  flightPitch = limit(flightDrag.pitch + y * (meshGallery ? .30 : -.035), meshGallery ? 77 : 13);
  setFlightView();
  requestFlight();
});
for (const type of ['pointerup', 'pointercancel', 'lostpointercapture', 'pointerleave']) {
  runway.addEventListener(type, event => {
    if (type === 'pointerleave' && galleryTouches.has(event.pointerId)) return;
    galleryTouches.delete(event.pointerId);
    if (galleryTouches.size < 2) pinch = null;
    if (flightDrag?.id !== event.pointerId) return;
    if (type === 'lostpointercapture' && event.target !== runway) return;
    blockDragClick = flightDrag.moved;
    flightDrag = null;
    runway.classList.remove('dragging');
  });
}
runway.addEventListener('click', event => {
  if (!blockDragClick || !event.detail) return;
  event.preventDefault();
  event.stopImmediatePropagation();
}, { capture: true });
runway.addEventListener('click', event => {
  if (!meshGallery || !event.detail || preview.open) return;
  const picked = pickArtwork(event);
  if (picked !== null) openWork(galleryCards[picked].work);
});
function pickArtwork(event) {
  const bounds = galleryCanvas.getBoundingClientRect();
  return meshGallery.pick(event.clientX - bounds.left, event.clientY - bounds.top);
}
runway.addEventListener('keydown', event => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  flightYaw += event.key === 'ArrowLeft' ? -10 : 10;
  if (!meshGallery) flightYaw = limit(flightYaw, 38);
  setFlightView();
  requestFlight();
});
bindDesktopZoom(runway, () => meshGallery ? Math.exp((galleryZoom - .5) * 1.8) : null, (scale, x, y) => {
  if (!meshGallery) return;
  if (!Number.isFinite(scale) || scale <= 0) return;
  setGalleryZoom(.5 + Math.log(scale) / 1.8, x, y);
}, true);
new ResizeObserver(resizeFlight).observe(runway);
compact.addEventListener('change', resizeFlight);
showDestination(false);
window.mimoonNavigationReady = true;
document.querySelector('#load-status').hidden = true;
window.addEventListener('hashchange', () => showDestination(true));
preview.querySelector('.close').addEventListener('click', () => preview.close());
preview.addEventListener('click', event => { if (event.target === preview) preview.close(); });
preview.addEventListener('close', () => { if (!preview.open) { stage.replaceChildren(); resetPreviewZoom(); } });


const previewTouches = new Map();
let previewZoom = 1;
let previewPan = [0, 0];
let previewGesture = null;
let renderedPreviewZoom = 1;
let previewFrame = 0;
let lastPreviewTime = 0;

function resetPreviewZoom() {
  previewTouches.clear();
  previewGesture = null;
  previewZoom = 1;
  renderedPreviewZoom = 1;
  lastPreviewTime = 0;
  previewPan = [0, 0];
  updatePreviewZoom();
}

function updatePreviewZoom() {
  if (previewFrame) return;
  previewFrame = requestAnimationFrame(time => {
    previewFrame = 0;
    const elapsed = lastPreviewTime ? Math.min(34, time - lastPreviewTime) : 16;
    lastPreviewTime = time;
    renderedPreviewZoom += (previewZoom - renderedPreviewZoom) * (1 - Math.exp(-elapsed / 40));
    if (Math.abs(previewZoom - renderedPreviewZoom) < .0001) renderedPreviewZoom = previewZoom;
    else updatePreviewZoom();
    stage.style.setProperty('--preview-zoom', renderedPreviewZoom);
    stage.style.setProperty('--preview-x', previewPan[0] + 'px');
    stage.style.setProperty('--preview-y', previewPan[1] + 'px');
  });
}

bindDesktopZoom(stage, () => previewZoom, scale => {
  if (!Number.isFinite(scale) || scale <= 0) return;
  previewZoom = Math.max(1, scale);
  const maxX = stage.clientWidth * (previewZoom - 1) / 2;
  const maxY = stage.clientHeight * (previewZoom - 1) / 2;
  previewPan = [limit(previewPan[0], maxX), limit(previewPan[1], maxY)];
  updatePreviewZoom();
});

function beginPreviewGesture() {
  const points = [...previewTouches.values()];
  if (!points.length) { previewGesture = null; return; }
  const center = points.length > 1
    ? [(points[0][0] + points[1][0]) / 2, (points[0][1] + points[1][1]) / 2]
    : points[0];
  previewGesture = {
    center, pan: [...previewPan], zoom: previewZoom,
    span: points.length > 1 ? Math.hypot(points[0][0] - points[1][0], points[0][1] - points[1][1]) : 0,
  };
}

stage.addEventListener('pointerdown', event => {
  if (event.pointerType !== 'touch') return;
  stage.setPointerCapture(event.pointerId);
  previewTouches.set(event.pointerId, [event.clientX, event.clientY]);
  beginPreviewGesture();
});
stage.addEventListener('pointermove', event => {
  if (!previewTouches.has(event.pointerId) || !previewGesture) return;
  previewTouches.set(event.pointerId, [event.clientX, event.clientY]);
  const points = [...previewTouches.values()];
  const center = points.length > 1
    ? [(points[0][0] + points[1][0]) / 2, (points[0][1] + points[1][1]) / 2]
    : points[0];
  if (points.length > 1 && previewGesture.span > 0) {
    const span = Math.hypot(points[0][0] - points[1][0], points[0][1] - points[1][1]);
    previewZoom = Math.max(1, previewGesture.zoom * span / previewGesture.span);
  }
  const maxX = stage.clientWidth * (previewZoom - 1) / 2;
  const maxY = stage.clientHeight * (previewZoom - 1) / 2;
  previewPan = [
    Math.max(-maxX, Math.min(maxX, previewGesture.pan[0] + center[0] - previewGesture.center[0])),
    Math.max(-maxY, Math.min(maxY, previewGesture.pan[1] + center[1] - previewGesture.center[1])),
  ];
  updatePreviewZoom();
});
for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
  stage.addEventListener(type, event => {
    if (!previewTouches.delete(event.pointerId)) return;
    beginPreviewGesture();
  });
}
