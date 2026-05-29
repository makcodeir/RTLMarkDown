(function () {
  'use strict';

  const EMOJIS = ['😀', '😂', '😍', '🤔', '👏', '🔥', '✨', '🚀', '✅', '📌', '📝', '💡', '🌈', '🎯', '⚡', '❤️', '☕', '📚', '🧠', '🛠️'];
  const MAX_GRID_ROWS = 8;
  const MAX_GRID_COLS = 10;
  let historyApi = null;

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

  function replaceSelection(textarea, text, selectionStart, selectionEnd) {
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;

    textarea.value = textarea.value.slice(0, start) + text + textarea.value.slice(end);
    textarea.focus();
    textarea.selectionStart = start + selectionStart;
    textarea.selectionEnd = start + selectionEnd;
    textarea.dispatchEvent(new Event('input', { bubbles: true }));
  }

  function wrapSelection(textarea, before, after, placeholder) {
    const selected = textarea.value.slice(textarea.selectionStart, textarea.selectionEnd) || placeholder;
    replaceSelection(textarea, before + selected + after, before.length, before.length + selected.length);
  }

  function insertLink(textarea) {
    const selected = textarea.value.slice(textarea.selectionStart, textarea.selectionEnd);
    const title = selected || window.prompt('Link title', 'Title') || 'Title';
    const url = window.prompt('Link URL', 'https://') || 'https://';

    replaceSelection(textarea, `[${title}](${url})`, 1, 1 + title.length);
  }

  function insertMarkdownImage(textarea) {
    const alt = window.prompt('Image alt text', 'Alt text') || 'Alt text';
    const url = window.prompt('Image URL', 'https://') || 'https://';

    replaceSelection(textarea, `![${alt}](${url})`, 2, 2 + alt.length);
  }

  function setHeadingLevel(textarea, level) {
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = textarea.value;
    const lineStart = text.lastIndexOf('\n', start - 1) + 1;
    const lineEnd = text.indexOf('\n', end);
    const rangeEnd = lineEnd === -1 ? text.length : lineEnd;
    const block = text.slice(lineStart, rangeEnd);
    const prefix = `${'#'.repeat(level)} `;
    const nextBlock = block
      .split('\n')
      .map((line) => prefix + line.replace(/^#{1,6}\s*/, ''))
      .join('\n');

    textarea.value = text.slice(0, lineStart) + nextBlock + text.slice(rangeEnd);
    textarea.focus();
    textarea.selectionStart = lineStart;
    textarea.selectionEnd = lineStart + nextBlock.length;
    textarea.dispatchEvent(new Event('input', { bubbles: true }));
  }

  function shiftHeadingLevel(textarea, amount) {
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = textarea.value;
    const lineStart = text.lastIndexOf('\n', start - 1) + 1;
    const lineEnd = text.indexOf('\n', end);
    const rangeEnd = lineEnd === -1 ? text.length : lineEnd;
    const block = text.slice(lineStart, rangeEnd);
    const nextBlock = block
      .split('\n')
      .map((line) => {
        const match = line.match(/^(#{1,6})\s*(.*)$/);
        const current = match ? match[1].length : 0;
        const content = match ? match[2] : line;
        const next = Math.max(0, Math.min(6, current + amount));

        return next ? `${'#'.repeat(next)} ${content}` : content;
      })
      .join('\n');

    textarea.value = text.slice(0, lineStart) + nextBlock + text.slice(rangeEnd);
    textarea.focus();
    textarea.selectionStart = lineStart;
    textarea.selectionEnd = lineStart + nextBlock.length;
    textarea.dispatchEvent(new Event('input', { bubbles: true }));
  }

  function insertCodeBlock(textarea) {
    const selected = textarea.value.slice(textarea.selectionStart, textarea.selectionEnd) || 'code';
    replaceSelection(textarea, `\n\`\`\`\n${selected}\n\`\`\`\n`, 5, 5 + selected.length);
  }

  function initHistory(editor) {
    const undoButton = document.getElementById('undoBtn');
    const redoButton = document.getElementById('redoBtn');
    const undoStack = [{ value: editor.value, start: editor.selectionStart, end: editor.selectionEnd }];
    const redoStack = [];
    const maxHistory = 120;
    let restoring = false;

    function snapshot() {
      return {
        value: editor.value,
        start: editor.selectionStart,
        end: editor.selectionEnd
      };
    }

    function updateButtons() {
      undoButton.disabled = undoStack.length <= 1;
      redoButton.disabled = redoStack.length === 0;
    }

    function push() {
      if (restoring) return;

      const current = snapshot();
      const previous = undoStack[undoStack.length - 1];
      if (previous && previous.value === current.value && previous.start === current.start && previous.end === current.end) return;

      undoStack.push(current);
      if (undoStack.length > maxHistory) undoStack.shift();
      redoStack.length = 0;
      updateButtons();
    }

    function restore(state) {
      restoring = true;
      editor.value = state.value;
      editor.focus();
      editor.selectionStart = state.start;
      editor.selectionEnd = state.end;
      editor.dispatchEvent(new Event('input', { bubbles: true }));
      restoring = false;
      updateButtons();
    }

    function undo() {
      if (undoStack.length <= 1) return;

      redoStack.push(undoStack.pop());
      restore(undoStack[undoStack.length - 1]);
    }

    function redo() {
      if (!redoStack.length) return;

      const state = redoStack.pop();
      undoStack.push(state);
      restore(state);
    }

    editor.addEventListener('input', push);
    undoButton.addEventListener('click', undo);
    redoButton.addEventListener('click', redo);
    updateButtons();

    historyApi = { undo, redo, push };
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

  function initShortcutHelp() {
    const openButton = document.getElementById('shortcutsToggle');
    const closeButton = document.getElementById('shortcutsClose');
    const modal = document.getElementById('shortcutsModal');

    function openModal() {
      modal.hidden = false;
      closeButton.focus();
    }

    function closeModal() {
      modal.hidden = true;
      openButton.focus();
    }

    openButton.addEventListener('click', openModal);
    closeButton.addEventListener('click', closeModal);
    modal.addEventListener('click', (event) => {
      if (event.target === modal) closeModal();
    });
    document.addEventListener('keydown', (event) => {
      if (!modal.hidden && event.key === 'Escape') closeModal();
    });
  }

  function initShortcuts(editor) {
    editor.addEventListener('keydown', (event) => {
      const hasModifier = event.ctrlKey || event.metaKey;
      const key = event.key.toLowerCase();

      if (!hasModifier || event.altKey) return;

      if (!event.shiftKey && key === 'z') {
        event.preventDefault();
        historyApi.undo();
      } else if (!event.shiftKey && key === 'y') {
        event.preventDefault();
        historyApi.redo();
      } else if (event.shiftKey && key === 'z') {
        event.preventDefault();
        historyApi.redo();
      } else if (!event.shiftKey && key === 'b') {
        event.preventDefault();
        wrapSelection(editor, '**', '**', 'bold text');
      } else if (!event.shiftKey && key === 'i') {
        event.preventDefault();
        wrapSelection(editor, '*', '*', 'italic text');
      } else if (!event.shiftKey && key === 'u') {
        event.preventDefault();
        wrapSelection(editor, '<u>', '</u>', 'underlined text');
      } else if (event.shiftKey && key === 'x') {
        event.preventDefault();
        wrapSelection(editor, '~~', '~~', 'deleted text');
      } else if (event.shiftKey && key === 'h') {
        event.preventDefault();
        wrapSelection(editor, '==', '==', 'highlighted text');
      } else if (!event.shiftKey && ['1', '2', '3'].includes(key)) {
        event.preventDefault();
        setHeadingLevel(editor, Number(key));
      } else if (!event.shiftKey && (key === '=' || key === '+')) {
        event.preventDefault();
        shiftHeadingLevel(editor, 1);
      } else if (!event.shiftKey && key === '-') {
        event.preventDefault();
        shiftHeadingLevel(editor, -1);
      } else if (!event.shiftKey && key === 'k') {
        event.preventDefault();
        insertLink(editor);
      } else if (event.shiftKey && key === 'i') {
        event.preventDefault();
        insertMarkdownImage(editor);
      } else if (!event.shiftKey && (key === 'e' || key === '`')) {
        event.preventDefault();
        wrapSelection(editor, '`', '`', 'code');
      } else if (event.shiftKey && (key === 'c' || key === '`')) {
        event.preventDefault();
        insertCodeBlock(editor);
      }
    });
  }

  function initToolbar(editor) {
    initHistory(editor);
    initEmojiPicker(editor);
    initImageTool(editor);
    initTableTool(editor);
    initShortcutHelp();
    initShortcuts(editor);
  }

  window.MarkdownToolbar = {
    initToolbar,
    insertAtCursor,
    buildTable,
    buildImageHtml,
    updateNearestImage,
    wrapSelection,
    setHeadingLevel,
    shiftHeadingLevel
  };
})();
