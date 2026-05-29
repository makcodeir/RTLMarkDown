(function () {
  'use strict';

  const editor = document.getElementById('editor');
  const preview = document.getElementById('preview');
  const saveButton = document.getElementById('saveBtn');
  const directionBadge = document.getElementById('directionBadge');
  const directionButtons = document.querySelectorAll('[data-dir]');
  let renderTimer;

  function debounce(callback, delay) {
    return function debounced() {
      window.clearTimeout(renderTimer);
      renderTimer = window.setTimeout(callback, delay);
    };
  }

  function renderMarkdown() {
    preview.innerHTML = marked.parse(editor.value, { breaks: true, gfm: true });
    preview.querySelectorAll('pre code').forEach((block) => Prism.highlightElement(block));
  }

  function setDirection(direction) {
    editor.setAttribute('dir', direction);
    preview.setAttribute('dir', direction);
    directionBadge.textContent = `dir: ${direction}`;
    directionButtons.forEach((button) => {
      button.classList.toggle('active', button.dataset.dir === direction);
    });
  }

  function initMarked() {
    marked.use({
      mangle: false,
      headerIds: false
    });
  }

  function bindEvents() {
    const debouncedRender = debounce(renderMarkdown, 90);

    editor.addEventListener('input', debouncedRender);
    directionButtons.forEach((button) => {
      button.addEventListener('click', () => setDirection(button.dataset.dir));
    });

    saveButton.addEventListener('click', () => {
      window.MarkdownExport.downloadMarkdown(editor.value, 'document.md');
    });
  }

  function init() {
    initMarked();
    window.MarkdownToolbar.initToolbar(editor);
    bindEvents();
    setDirection('auto');
    renderMarkdown();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
