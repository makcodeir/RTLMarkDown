(function () {
  'use strict';

  const editor = document.getElementById('editor');
  const preview = document.getElementById('preview');
  const saveButton = document.getElementById('saveBtn');
  const filenameInput = document.getElementById('filenameInput');
  const languageToggle = document.getElementById('languageToggle');
  const languageCallout = document.getElementById('languageCallout');
  const directionBadge = document.getElementById('directionBadge');
  const directionButtons = document.querySelectorAll('[data-dir]');
  const translations = {
    en: {
      heroEyebrow: 'BIDI-ready static editor',
      siteTitle: 'RTL Sketch Markdown',
      siteDescription: 'Write, preview, highlight code, shape images, and download Markdown without a backend.',
      languageCallout: 'برای فارسی اینجا کلیک کن',
      saveButton: 'Save .md',
      filenameLabel: 'File name',
      directionLabel: 'Direction',
      undoButton: 'Undo',
      redoButton: 'Redo',
      emojiButton: 'Emoji',
      imageButton: 'Image',
      tableButton: 'Table',
      alignLabel: 'Align',
      centerOption: 'Center',
      leftOption: 'Left',
      rightOption: 'Right',
      widthLabel: 'Width',
      heightLabel: 'Height',
      applyImageButton: 'Apply to image',
      rowsLabel: 'Rows',
      columnsLabel: 'Columns',
      insertTableButton: 'Insert table',
      tableHint: 'Pick a grid size or use the inputs above.',
      shortcutsEyebrow: 'Keyboard cheat sheet',
      shortcutsTitle: 'Markdown Shortcuts',
      closeButton: 'Close',
      editingHeading: 'Editing',
      actionHeader: 'Action',
      shortcutHeader: 'Shortcut',
      whatItDoesHeader: 'What it does',
      undoAction: 'Undo',
      undoDescription: 'Restores the previous editor state',
      redoAction: 'Redo',
      redoDescription: 'Restores the next editor state',
      redoAltDescription: 'Alternative redo shortcut',
      formattingHeading: 'Basic Formatting',
      syntaxHeader: 'Syntax',
      boldAction: 'Bold',
      italicAction: 'Italic',
      underlineAction: 'Underline',
      strikethroughAction: 'Strikethrough',
      highlightAction: 'Highlight',
      headingsHeading: 'Headings',
      heading1Action: 'Heading 1',
      heading2Action: 'Heading 2',
      heading3Action: 'Heading 3',
      increaseLevelAction: 'Increase level',
      decreaseLevelAction: 'Decrease level',
      addsSyntax: 'Adds',
      removesSyntax: 'Removes',
      elementsHeading: 'Elements',
      insertLinkAction: 'Insert Link',
      insertImageAction: 'Insert Image',
      inlineCodeAction: 'Inline Code',
      codeBlockAction: 'Code Block',
      shortcutFooterBefore: 'Use',
      shortcutFooterMiddle: 'instead of',
      shortcutFooterAfter: 'on macOS. Shortcuts work while the editor is focused.',
      editorTitle: 'Editor',
      previewTitle: 'Live Preview',
      instantBadge: 'instant'
    },
    fa: {
      heroEyebrow: 'ویرایشگر ایستای آماده برای متن دوجهته',
      siteTitle: 'مارک‌داون طرح‌دستی راست‌به‌چپ',
      siteDescription: 'مارک‌داون بنویس، پیش‌نمایش بگیر، کد را برجسته کن، تصویرها را شکل بده و بدون بک‌اند دانلود کن.',
      languageCallout: 'Click here for English',
      saveButton: 'ذخیره .md',
      filenameLabel: 'نام فایل',
      directionLabel: 'جهت متن',
      undoButton: 'بازگشت',
      redoButton: 'انجام دوباره',
      emojiButton: 'ایموجی',
      imageButton: 'تصویر',
      tableButton: 'جدول',
      alignLabel: 'تراز',
      centerOption: 'وسط',
      leftOption: 'چپ',
      rightOption: 'راست',
      widthLabel: 'عرض',
      heightLabel: 'ارتفاع',
      applyImageButton: 'اعمال روی تصویر',
      rowsLabel: 'ردیف‌ها',
      columnsLabel: 'ستون‌ها',
      insertTableButton: 'درج جدول',
      tableHint: 'اندازه جدول را از شبکه انتخاب کن یا از ورودی‌های بالا استفاده کن.',
      shortcutsEyebrow: 'راهنمای میان‌برهای کیبورد',
      shortcutsTitle: 'میان‌برهای مارک‌داون',
      closeButton: 'بستن',
      editingHeading: 'ویرایش',
      actionHeader: 'عملیات',
      shortcutHeader: 'میان‌بر',
      whatItDoesHeader: 'کارکرد',
      undoAction: 'بازگشت',
      undoDescription: 'وضعیت قبلی ویرایشگر را برمی‌گرداند',
      redoAction: 'انجام دوباره',
      redoDescription: 'وضعیت بعدی ویرایشگر را برمی‌گرداند',
      redoAltDescription: 'میان‌بر جایگزین انجام دوباره',
      formattingHeading: 'قالب‌بندی پایه',
      syntaxHeader: 'نحو',
      boldAction: 'پررنگ',
      italicAction: 'کج',
      underlineAction: 'زیرخط',
      strikethroughAction: 'خط‌خورده',
      highlightAction: 'برجسته',
      headingsHeading: 'سربرگ‌ها',
      heading1Action: 'سربرگ ۱',
      heading2Action: 'سربرگ ۲',
      heading3Action: 'سربرگ ۳',
      increaseLevelAction: 'افزایش سطح',
      decreaseLevelAction: 'کاهش سطح',
      addsSyntax: 'اضافه می‌کند',
      removesSyntax: 'حذف می‌کند',
      elementsHeading: 'عناصر',
      insertLinkAction: 'درج لینک',
      insertImageAction: 'درج تصویر',
      inlineCodeAction: 'کد درون‌خطی',
      codeBlockAction: 'بلوک کد',
      shortcutFooterBefore: 'در macOS از',
      shortcutFooterMiddle: 'به‌جای',
      shortcutFooterAfter: 'استفاده کن. میان‌برها وقتی ویرایشگر فعال است کار می‌کنند.',
      editorTitle: 'ویرایشگر',
      previewTitle: 'پیش‌نمایش زنده',
      instantBadge: 'فوری'
    }
  };
  let currentLanguage = 'en';
  let renderTimer;

  function debounce(callback, delay) {
    return function debounced() {
      window.clearTimeout(renderTimer);
      renderTimer = window.setTimeout(callback, delay);
    };
  }

  function renderMarkdown() {
    const markdown = editor.value.replace(/==([^=\n][\s\S]*?[^=\n])==/g, '<mark>$1</mark>');

    preview.innerHTML = marked.parse(markdown, { breaks: true, gfm: true });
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

  function updateLanguageToggle() {
    const nextLanguage = currentLanguage === 'en' ? 'fa' : 'en';
    languageToggle.textContent = currentLanguage === 'en' ? '🌐 FA' : '🌐 EN';
    languageToggle.setAttribute('aria-label', `Switch language to ${nextLanguage === 'fa' ? 'Persian' : 'English'}`);
    languageToggle.setAttribute('aria-pressed', String(currentLanguage === 'fa'));
  }

  function translatePage() {
    const dictionary = translations[currentLanguage];

    document.querySelectorAll('[data-i18n]').forEach((element) => {
      const translation = dictionary[element.dataset.i18n];

      if (translation) {
        element.textContent = translation;
      }
    });
  }

  function setLanguage(language) {
    if (!Object.prototype.hasOwnProperty.call(translations, language) || language === currentLanguage) {
      return;
    }

    currentLanguage = language;
    document.documentElement.lang = currentLanguage;
    document.body.setAttribute('dir', currentLanguage === 'fa' ? 'rtl' : 'ltr');
    languageCallout.setAttribute('dir', currentLanguage === 'fa' ? 'ltr' : 'rtl');
    translatePage();
    updateLanguageToggle();
  }

  function initMarked() {
    marked.use({
      mangle: false,
      headerIds: false
    });
  }

  function getMarkdownFilename() {
    const rawName = filenameInput.value.trim();
    const safeName = rawName.replace(/[\\/:*?"<>|]+/g, '-').replace(/^\.+$/, '');
    const fallbackName = safeName || 'document';

    return fallbackName.toLowerCase().endsWith('.md') ? fallbackName : `${fallbackName}.md`;
  }

  function bindEvents() {
    const debouncedRender = debounce(renderMarkdown, 90);

    editor.addEventListener('input', debouncedRender);
    directionButtons.forEach((button) => {
      button.addEventListener('click', () => setDirection(button.dataset.dir));
    });

    languageToggle.addEventListener('click', () => {
      setLanguage(currentLanguage === 'en' ? 'fa' : 'en');
    });

    saveButton.addEventListener('click', () => {
      const filename = getMarkdownFilename();

      filenameInput.value = filename;
      window.MarkdownExport.downloadMarkdown(editor.value, filename);
    });
  }

  function init() {
    initMarked();
    window.MarkdownToolbar.initToolbar(editor);
    bindEvents();
    translatePage();
    setDirection('auto');
    updateLanguageToggle();
    renderMarkdown();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
