'use strict';

(() => {
  const data = window.LENS_MORE;
  if (!data) return;
  const $ = (id) => document.getElementById(id);
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const video = $('demo-video');
  video.controls = false;
  const still = $('demo-still');
  const dialog = $('detail-dialog');
  let scene = data.scenes[0];
  let lastStep = -1;
  let manuallyPaused = reducedMotion.matches;
  let staticView = reducedMotion.matches;
  let pageVisible = false;
  let resumeAfterDialog = false;
  let lastFocus = null;

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function setPlaybackLabel() {
    const label = video.paused ? 'Play demo' : 'Pause demo';
    $('play-pause').textContent = video.paused ? 'Play' : 'Pause';
    $('play-pause').setAttribute('aria-label', label);
  }

  function showStep(index, inspect = false) {
    const step = scene.steps[index];
    if (!step) return;
    lastStep = index;
    $('demo-mode').textContent = index === 0 ? 'Original' : `Edit ${index}`;
    for (const [i, button] of [...$('edit-steps').children].entries()) {
      button.setAttribute('aria-pressed', String(i === index));
    }
    if (inspect) {
      staticView = true;
      manuallyPaused = true;
      video.pause();
      video.hidden = true;
      still.hidden = false;
      still.src = step.image;
      still.alt = `${scene.title}: ${step.label}`;
      if (Number.isFinite(video.duration)) video.currentTime = Math.min(index * scene.stepDuration + 1, video.duration - 0.1);
      $('video-progress').style.width = `${((index + 1) / scene.steps.length) * 100}%`;
      setPlaybackLabel();
    }
  }

  async function play() {
    const requestedScene = scene;
    staticView = false;
    video.hidden = false;
    still.hidden = true;
    try {
      await video.play();
    } catch (error) {
      if (error.name === 'AbortError' || requestedScene !== scene) return;
      // Autoplay restrictions or an unavailable codec still leave step inspection usable.
      showStep(Math.max(lastStep, 0), true);
    }
    setPlaybackLabel();
  }

  function selectScene(next) {
    video.pause();
    scene = next;
    lastStep = -1;
    $('scene-title').textContent = scene.title;
    $('scene-description').textContent = scene.description;
    $('scene-position').textContent = `${String(data.scenes.indexOf(scene) + 1).padStart(2, '0')} / ${data.scenes.length} cases`;
    video.poster = scene.steps[0].image;
    video.src = scene.video;
    video.load();
    still.src = scene.steps[0].image;
    still.alt = `${scene.title}: original image`;
    $('edit-steps').replaceChildren();
    scene.steps.forEach((step, index) => {
      const button = element('button');
      button.type = 'button';
      button.setAttribute('aria-label', `${index === 0 ? 'Original' : `Edit ${index}`}: ${step.label}`);
      button.append(element('span', 'step-icon', index === 0 ? '○' : String(index)), element('span', '', step.label));
      button.addEventListener('click', () => showStep(index, true));
      $('edit-steps').append(button);
    });
    for (const button of $('scene-picker').children) {
      const selected = button.dataset.scene === scene.id;
      button.setAttribute('aria-pressed', String(selected));
      if (selected) {
        const rail = $('scene-picker');
        const offset = button.offsetLeft;
        if (offset < rail.scrollLeft || offset + button.offsetWidth > rail.scrollLeft + rail.clientWidth) {
          rail.scrollTo({ left: offset - (rail.clientWidth - button.offsetWidth) / 2, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
        }
      }
    }
    $('video-progress').style.width = '0%';
    showStep(0, manuallyPaused || reducedMotion.matches);
    if (!manuallyPaused && !reducedMotion.matches && pageVisible) play();
  }

  for (const [index, item] of data.scenes.entries()) {
    const button = element('button', 'scene-card');
    button.type = 'button';
    button.dataset.scene = item.id;
    button.setAttribute('aria-label', `Case ${index + 1}: ${item.shortTitle}`);
    button.setAttribute('aria-pressed', String(item === scene));
    const thumbnail = element('img');
    thumbnail.src = item.thumbnail || item.steps[0].image;
    thumbnail.alt = '';
    thumbnail.loading = 'lazy';
    thumbnail.width = 240;
    thumbnail.height = 160;
    button.append(thumbnail, element('span', '', `${String(index + 1).padStart(2, '0')} · ${item.shortTitle}`));
    button.addEventListener('click', () => selectScene(item));
    $('scene-picker').append(button);
  }
  $('previous-scene').addEventListener('click', () => selectScene(data.scenes[(data.scenes.indexOf(scene) - 1 + data.scenes.length) % data.scenes.length]));
  $('next-scene').addEventListener('click', () => selectScene(data.scenes[(data.scenes.indexOf(scene) + 1) % data.scenes.length]));
  video.addEventListener('timeupdate', () => {
    if (staticView) return;
    const index = Math.min(scene.steps.length - 1, Math.floor(video.currentTime / scene.stepDuration));
    if (index !== lastStep) showStep(index);
    if (Number.isFinite(video.duration) && video.duration > 0) $('video-progress').style.width = `${video.currentTime / video.duration * 100}%`;
  });
  video.addEventListener('play', setPlaybackLabel);
  video.addEventListener('pause', setPlaybackLabel);
  video.addEventListener('error', () => showStep(Math.max(lastStep, 0), true));
  $('play-pause').addEventListener('click', () => {
    if (video.paused || staticView) {
      manuallyPaused = false;
      play();
    } else {
      manuallyPaused = true;
      video.pause();
    }
  });
  $('replay').addEventListener('click', () => {
    manuallyPaused = false;
    video.currentTime = 0;
    showStep(0);
    play();
  });
  new IntersectionObserver(([entry]) => {
    pageVisible = entry.isIntersecting;
    if (!pageVisible) video.pause();
    else if (!manuallyPaused && !staticView && !dialog.open && !document.hidden) play();
  }, { threshold: 0.15 }).observe(video.parentElement);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) video.pause();
    else if (pageVisible && !manuallyPaused && !staticView && !dialog.open) play();
  });
  reducedMotion.addEventListener('change', (event) => {
    if (event.matches) showStep(Math.max(lastStep, 0), true);
  });

  function openDetail(title, category, images, content) {
    lastFocus = document.activeElement;
    resumeAfterDialog = !video.paused;
    video.pause();
    $('detail-title').textContent = title;
    $('detail-category').textContent = category;
    const container = $('detail-images');
    container.className = `detail-images ${images.length === 2 ? 'pair' : images.length > 2 ? 'sequence' : ''}`;
    container.replaceChildren();
    for (const item of images) {
      const figure = element('figure');
      const img = element('img');
      img.src = item.image;
      img.alt = item.label;
      img.addEventListener('click', () => img.classList.toggle('zoomed'));
      figure.append(img, element('figcaption', '', item.label));
      container.append(figure);
    }
    $('detail-copy').replaceChildren(...content);
    dialog.showModal();
    document.body.style.overflow = 'hidden';
  }
  $('detail-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    document.body.style.overflow = '';
    if (resumeAfterDialog && !manuallyPaused && pageVisible && !document.hidden) play();
    lastFocus?.focus();
  });
  function settings(item) {
    const parts = [item.modelLabel || 'Lens-MoRE'];
    if (Number.isFinite(item.steps)) parts.push(`${item.steps} sampling steps`);
    if (Number.isFinite(item.cfg)) parts.push(`CFG ${item.cfg}`);
    if (item.seed !== undefined) parts.push(`Seed ${item.seed}`);
    const note = item.outputNote || 'Model output, displayed with web encoding. No content retouching.';
    return element('p', 'settings', `${parts.join(' · ')}\n${note}`);
  }
  $('inspect-sequence').addEventListener('click', () => {
    const content = [element('p', '', `${scene.sourceNote || 'The source is generated by Lens-MoRE.'} Each subsequent edit uses the immediately preceding output as its input.`)];
    scene.steps.forEach((step, index) => {
      const details = element('details');
      details.open = index === Math.max(lastStep, 0);
      details.append(element('summary', '', index === 0 ? (scene.sourceDataset ? 'Source image' : 'Original generation prompt') : `Edit ${index}: ${step.label}`), element('p', '', step.prompt), settings(step));
      content.push(details);
    });
    openDetail(scene.title, 'Sequential editing', scene.steps.map((step, i) => ({ image: step.image, label: `${i === 0 ? 'Original' : `Edit ${i}`} · ${step.label}` })), content);
  });

  function filters(container, items, onChange) {
    const categories = ['All', ...new Set(items.map((item) => item.category))];
    categories.forEach((name) => {
      const button = element('button', '', name);
      button.type = 'button';
      button.setAttribute('aria-pressed', String(name === 'All'));
      button.addEventListener('click', () => {
        for (const sibling of container.children) sibling.setAttribute('aria-pressed', String(sibling === button));
        onChange(name === 'All' ? items : items.filter((item) => item.category === name));
      });
      container.append(button);
    });
  }
  function renderEdits(items) {
    $('editing-grid').replaceChildren();
    $('edit-count').textContent = `${items.length} ${items.length === 1 ? 'example' : 'examples'}`;
    items.forEach((item) => {
      const article = element('article', 'edit-card');
      const compare = element('div', 'comparison');
      if (item.previewAspectRatio) compare.style.aspectRatio = item.previewAspectRatio;
      else if (item.width && item.height) compare.style.aspectRatio = `${item.width} / ${item.height}`;
      for (const [src, side] of [[item.after, 'after'], [item.before, 'before']]) {
        const img = element('img', side);
        img.src = src;
        img.alt = `${item.title}: ${side === 'before' ? 'input image' : 'Lens-MoRE result'}`;
        img.loading = 'lazy';
        img.decoding = 'async';
        img.width = item.width || 1280;
        img.height = item.height || 960;
        if (item.previewAspectRatio) {
          img.style.objectFit = 'cover';
          img.style.objectPosition = '50% 50%';
        }
        compare.append(img);
      }
      const range = element('input');
      range.type = 'range'; range.min = '0'; range.max = '100'; range.value = '50';
      range.setAttribute('aria-label', `Compare input and result: ${item.title}`);
      range.setAttribute('aria-valuetext', '50% input visible');
      range.addEventListener('input', () => {
        compare.style.setProperty('--split', `${range.value}%`);
        range.setAttribute('aria-valuetext', `${range.value}% input visible`);
      });
      const line = element('span', 'compare-line');
      line.setAttribute('aria-hidden', 'true');
      compare.append(line, element('span', 'compare-label left', item.beforeLabel || 'Input'), element('span', 'compare-label right', item.afterLabel || 'Lens-MoRE'), range);
      const copy = element('div', 'edit-card-copy');
      const description = element('div');
      description.append(element('h3', '', item.title), element('p', '', item.category));
      const details = element('button', 'detail-button', 'Details');
      details.type = 'button';
      details.setAttribute('aria-label', `View details: ${item.title}`);
      details.addEventListener('click', () => openDetail(item.title, item.category,
        [{ image: item.before, label: item.beforeLabel || 'Input' }, { image: item.after, label: item.afterLabel || 'Lens-MoRE' }],
        [element('h3', '', item.promptLabel || 'Editing instruction'), element('p', '', item.prompt), settings(item)]));
      copy.append(description, details);
      article.append(compare, copy);
      $('editing-grid').append(article);
    });
  }
  function renderGenerations(items) {
    $('generation-grid').replaceChildren();
    $('generation-count').textContent = `${items.length} ${items.length === 1 ? 'image' : 'images'}`;
    items.forEach((item) => {
      const button = element('button', 'generation-card');
      button.type = 'button';
      button.setAttribute('aria-label', `View image and prompt: ${item.title}`);
      const img = element('img');
      img.src = item.image; img.alt = item.title; img.loading = 'lazy'; img.decoding = 'async';
      img.width = item.width; img.height = item.height;
      button.append(img, element('h3', '', item.title), element('p', '', `${item.category}${item.dataset ? ' · ' + item.dataset : ''}`));
      button.addEventListener('click', () => openDetail(item.title, 'Text-to-image generation', [{ image: item.image, label: 'Lens-MoRE' }],
        [element('h3', '', 'Generation prompt'), element('p', '', item.prompt), settings(item)]));
      $('generation-grid').append(button);
    });
  }
  filters($('edit-filters'), data.edits, renderEdits);
  filters($('generation-filters'), data.generations, renderGenerations);
  renderEdits(data.edits);
  renderGenerations(data.generations);
  selectScene(scene);
})();
