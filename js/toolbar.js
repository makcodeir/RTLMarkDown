(function () {
  'use strict';

  const EMOJIS = ['😀', '😂', '😍', '🤔', '👏', '🔥', '✨', '🚀', '✅', '📌', '📝', '💡', '🌈', '🎯', '⚡', '❤️', '☕', '📚', '🧠', '🛠️'];
  const MAX_GRID_ROWS = 8;
  const MAX_GRID_COLS = 10;

  function insertAtCursor(textarea, text) {
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const before = textarea.value.slice(0, start);
    const after = textarea.value.slice(end);

    textarea.value = before + text + after;
    textarea.focus();
    textarea.selectionStart = textarea.selectionEnd = start + text.length;
    textarea.dispatchEvent(new Event('input', { bubbles: true }));
  }

  function buildTable(rows, cols) {
    const safeRows = Math.max(1, Number(rows) || 1);
    const safeCols = Math.max(1, Number(cols) || 1);
    const headers = Array.from({ length: safeCols }, (_, index) => `Header ${index + 1}`);
    const separator = Array.from({ length: safeCols }, () => '---');
    const body = Array.from({ length: safeRows }, () => Array.from({ length: safeCols }, () => 'Cell'));
    const lines = [headers, separator, ...body].map((row) => `| ${row.join(' | ')} |`);

    return `\n${lines.join('\n')}\n`;
  }

  function buildImageHtml(url, alt, align, width, height) {
    const safeUrl = url.replace(/"/g, '&quot;');
    const safeAlt = (alt || 'Inserted image').replace(/"/g, '&quot;');
    const safeWidth = Math.max(1, Number(width) || 420);
    const safeHeight = Number(height) > 0 ? ` height="${Math.round(Number(height))}"` : '';
    const safeAlign = ['left', 'center', 'right'].includes(align) ? align : 'center';

    return `\n<img src="${safeUrl}" alt="${safeAlt}" width="${Math.round(safeWidth)}"${safeHeight} data-align="${safeAlign}">\n`;
  }

  function updateNearestImage(textarea, align, width, height) {
    const cursor = textarea.selectionStart;
    const text = textarea.value;
    const imagePattern = /<img\b[^>]*>/gi;
    let match;
    let nearest = null;

    while ((match = imagePattern.exec(text)) !== null) {
      if (!nearest || Math.abs(match.index - cursor) < Math.abs(nearest.index - cursor)) {
        nearest = { index: match.index, value: match[0] };
      }
    }

    if (!nearest) {
      window.alert('No HTML image tag found. Insert an image first.');
      return;
    }

    const nextTag = nearest.value
      .replace(/\swidth="[^"]*"/i, '')
      .replace(/\sheight="[^"]*"/i, '')
      .replace(/\sdata-align="[^"]*"/i, '')
      .replace(/>$/, ` width="${Math.round(Number(width) || 420)}"${Number(height) > 0 ? ` height="${Math.round(Number(height))}"` : ''} data-align="${align}">`);

    textarea.value = text.slice(0, nearest.index) + nextTag + text.slice(nearest.index + nearest.value.length);
    textarea.focus();
    textarea.selectionStart = textarea.selectionEnd = nearest.index + nextTag.length;
    textarea.dispatchEvent(new Event('input', { bubbles: true }));
  }

  function initEmojiPicker(editor) {
    const toggle = document.getElementById('emojiToggle');
    const panel = document.getElementById('emojiPanel');
    const list = document.createElement('div');

    list.className = 'emoji-list';
    EMOJIS.forEach((emoji) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'emoji-btn';
      button.textContent = emoji;
      button.setAttribute('aria-label', `Insert ${emoji}`);
      button.addEventListener('click', () => insertAtCursor(editor, emoji));
      list.appendChild(button);
    });

    panel.appendChild(list);
    toggle.addEventListener('click', () => {
      panel.hidden = !panel.hidden;
    });
  }

  function initImageTool(editor) {
    const button = document.getElementById('imageInsertBtn');
    const alignInput = document.getElementById('imageAlign');
    const widthInput = document.getElementById('imageWidth');
    const heightInput = document.getElementById('imageHeight');
    const applyButton = document.getElementById('imageApplyBtn');
    const widthValue = document.getElementById('imageWidthValue');
    const heightValue = document.getElementById('imageHeightValue');

    widthInput.addEventListener('input', () => {
      widthValue.textContent = `${widthInput.value}px`;
    });

    heightInput.addEventListener('input', () => {
      heightValue.textContent = Number(heightInput.value) > 0 ? `${heightInput.value}px` : 'auto';
    });

    button.addEventListener('click', () => {
      const url = window.prompt('Image URL');
      if (!url) return;

      const alt = window.prompt('Alt text', 'Inserted image') || 'Inserted image';
      insertAtCursor(editor, buildImageHtml(url.trim(), alt, alignInput.value, widthInput.value, heightInput.value));
    });

    applyButton.addEventListener('click', () => {
      updateNearestImage(editor, alignInput.value, widthInput.value, heightInput.value);
    });
  }

  function setTableSelection(rows, cols) {
    document.querySelectorAll('.table-cell').forEach((cell) => {
      const isSelected = Number(cell.dataset.row) <= rows && Number(cell.dataset.col) <= cols;
      cell.classList.toggle('selected', isSelected);
    });
  }

  function initTableTool(editor) {
    const toggle = document.getElementById('tableToggle');
    const panel = document.getElementById('tablePanel');
    const rowsInput = document.getElementById('tableRows');
    const colsInput = document.getElementById('tableCols');
    const insertButton = document.getElementById('insertTableBtn');
    const grid = document.getElementById('tableGrid');
    const hint = document.getElementById('tableHint');

    for (let row = 1; row <= MAX_GRID_ROWS; row += 1) {
      for (let col = 1; col <= MAX_GRID_COLS; col += 1) {
        const cell = document.createElement('button');
        cell.type = 'button';
        cell.className = 'table-cell';
        cell.dataset.row = String(row);
        cell.dataset.col = String(col);
        cell.setAttribute('aria-label', `${row} rows by ${col} columns`);
        cell.addEventListener('mouseenter', () => setTableSelection(row, col));
        cell.addEventListener('click', () => {
          rowsInput.value = row;
          colsInput.value = col;
          hint.textContent = `${row} rows x ${col} columns selected.`;
        });
        grid.appendChild(cell);
      }
    }

    toggle.addEventListener('click', () => {
      panel.hidden = !panel.hidden;
    });

    insertButton.addEventListener('click', () => {
      insertAtCursor(editor, buildTable(rowsInput.value, colsInput.value));
      panel.hidden = true;
    });
  }

  function initToolbar(editor) {
    initEmojiPicker(editor);
    initImageTool(editor);
    initTableTool(editor);
  }

  window.MarkdownToolbar = {
    initToolbar,
    insertAtCursor,
    buildTable,
    buildImageHtml,
    updateNearestImage
  };
})();
