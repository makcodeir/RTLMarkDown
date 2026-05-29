(function () {
  'use strict';

  const editor = document.getElementById('editor');
  const preview = document.getElementById('preview');
  const saveButton = document.getElementById('saveBtn');
  const zipExportToggle = document.getElementById('zipExportToggle');
  const zipExportPanel = document.getElementById('zipExportPanel');
  const zipRefreshButton = document.getElementById('zipRefreshBtn');
  const zipDownloadButton = document.getElementById('zipDownloadBtn');
  const zipImageList = document.getElementById('zipImageList');
  const zipStatus = document.getElementById('zipStatus');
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
      zipExportButton: 'Export as ZIP',
      zipPanelTitle: 'ZIP export',
      zipPanelHint: 'Select images to bundle and name their local files.',
      zipRefreshButton: 'Refresh images',
      zipDownloadButton: 'Download ZIP',
      zipNoImages: 'No images found. The ZIP will include only the Markdown file.',
      zipReady: 'Ready to export.',
      zipWorking: 'Building ZIP...',
      zipDone: 'ZIP download started.',
      zipFailed: 'Could not export ZIP. Check that selected image URLs allow browser downloads.',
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
      zipExportButton: 'خروجی ZIP',
      zipPanelTitle: 'خروجی ZIP',
      zipPanelHint: 'تصویرها را برای بسته‌بندی انتخاب کن و نام فایل محلی آن‌ها را بنویس.',
      zipRefreshButton: 'به‌روزرسانی تصویرها',
      zipDownloadButton: 'دانلود ZIP',
      zipNoImages: 'تصویری پیدا نشد. فایل ZIP فقط شامل مارک‌داون خواهد بود.',
      zipReady: 'آماده خروجی گرفتن.',
      zipWorking: 'در حال ساخت ZIP...',
      zipDone: 'دانلود ZIP شروع شد.',
      zipFailed: 'خروجی ZIP ساخته نشد. بررسی کن URL تصویرهای انتخاب‌شده اجازه دانلود در مرورگر بدهند.',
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
  let zipImages = [];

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

  function getZipFilename(markdownFilename) {
    return markdownFilename.replace(/\.md$/i, '') + '.zip';
  }

  function getAssetFolderName(markdownFilename) {
    return markdownFilename.replace(/\.md$/i, '') || 'document';
  }

  function getCurrentDictionary() {
    return translations[currentLanguage];
  }

  function sanitizeAssetName(name, fallbackName) {
    const withoutPath = name.trim().split(/[\\/]/).pop() || fallbackName;
    const safeName = withoutPath.replace(/[\\/:*?"<>|#?]+/g, '-').replace(/^\.+$/, '');

    return safeName || fallbackName;
  }

  function getExtensionFromUrl(url) {
    const cleanUrl = url.split('#')[0].split('?')[0];
    const match = cleanUrl.match(/\.([a-z0-9]{2,5})$/i);

    return match ? match[1].toLowerCase() : 'png';
  }

  function getDefaultImageName(url, index, alt) {
    const extension = getExtensionFromUrl(url);
    const safeAlt = alt ? sanitizeAssetName(`${alt}.${extension}`, `image-${index + 1}.${extension}`) : '';

    if (safeAlt && safeAlt !== `.${extension}`) {
      return safeAlt;
    }

    const cleanUrl = url.split('#')[0].split('?')[0];
    const sourceName = cleanUrl.split('/').pop();

    if (sourceName && /\.[a-z0-9]{2,5}$/i.test(sourceName)) {
      return sanitizeAssetName(sourceName, `image-${index + 1}.${extension}`);
    }

    return `image-${index + 1}.${extension}`;
  }

  function collectMarkdownImages(markdown) {
    const images = [];
    const seen = new Set();
    const markdownImagePattern = /!\[([^\]]*)]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
    const htmlImagePattern = /<img\b[^>]*\bsrc=(["'])(.*?)\1[^>]*>/gi;
    let match;

    while ((match = markdownImagePattern.exec(markdown)) !== null) {
      if (!seen.has(match[2])) {
        seen.add(match[2]);
        images.push({ url: match[2], alt: match[1].trim(), pattern: 'markdown' });
      }
    }

    while ((match = htmlImagePattern.exec(markdown)) !== null) {
      if (!seen.has(match[2])) {
        const altMatch = match[0].match(/\balt=(["'])(.*?)\1/i);

        seen.add(match[2]);
        images.push({ url: match[2], alt: altMatch ? altMatch[2].trim() : '', pattern: 'html' });
      }
    }

    return images;
  }

  function renderZipImages() {
    const dictionary = getCurrentDictionary();

    zipImageList.innerHTML = '';
    zipImages = collectMarkdownImages(editor.value).map((image, index) => ({
      ...image,
      selected: true,
      filename: getDefaultImageName(image.url, index, image.alt)
    }));

    if (!zipImages.length) {
      zipStatus.textContent = dictionary.zipNoImages;
      return;
    }

    zipImages.forEach((image, index) => {
      const row = document.createElement('label');
      const checkbox = document.createElement('input');
      const source = document.createElement('code');
      const filename = document.createElement('input');

      row.className = 'zip-image-item';
      checkbox.type = 'checkbox';
      checkbox.checked = image.selected;
      checkbox.addEventListener('change', () => {
        zipImages[index].selected = checkbox.checked;
      });
      source.textContent = image.alt || `Image ${index + 1}`;
      filename.type = 'text';
      filename.value = image.filename;
      filename.setAttribute('aria-label', `ZIP image filename for ${image.alt || `image ${index + 1}`}`);
      filename.addEventListener('input', () => {
        zipImages[index].filename = filename.value;
      });

      row.append(checkbox, source, filename);
      zipImageList.appendChild(row);
    });

    zipStatus.textContent = dictionary.zipReady;
  }

  function replaceImageReferences(markdown, selectedImages, assetFolderName) {
    return selectedImages.reduce((nextMarkdown, image) => {
      const localPath = `${assetFolderName}/${image.finalFilename}`;
      const escapedUrl = image.url.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

      return nextMarkdown
        .replace(new RegExp(`(!\\[[^\\]]*]\\()${escapedUrl}((?:\\s+"[^"]*")?\\))`, 'g'), `$1${localPath}$2`)
        .replace(new RegExp(`(<img\\b[^>]*\\bsrc=["'])${escapedUrl}(["'][^>]*>)`, 'gi'), `$1${localPath}$2`);
    }, markdown);
  }

  async function downloadZip() {
    const dictionary = getCurrentDictionary();
    const markdownFilename = getMarkdownFilename();
    const usedNames = new Set();
    const selectedImages = zipImages
      .filter((image) => image.selected)
      .map((image, index) => {
        const fallback = getDefaultImageName(image.url, index, image.alt);
        let finalFilename = sanitizeAssetName(image.filename, fallback);
        let suffix = 2;

        while (usedNames.has(finalFilename.toLowerCase())) {
          const extensionMatch = finalFilename.match(/(\.[^.]+)$/);
          const extension = extensionMatch ? extensionMatch[1] : '';
          const basename = extension ? finalFilename.slice(0, -extension.length) : finalFilename;

          finalFilename = `${basename}-${suffix}${extension}`;
          suffix += 1;
        }

        usedNames.add(finalFilename.toLowerCase());

        return { ...image, finalFilename };
      });

    if (!window.JSZip) {
      zipStatus.textContent = dictionary.zipFailed;
      return;
    }

    zipStatus.textContent = dictionary.zipWorking;
    zipDownloadButton.disabled = true;

    try {
      const zip = new JSZip();
      const assetFolderName = getAssetFolderName(markdownFilename);
      const markdown = replaceImageReferences(editor.value, selectedImages, assetFolderName);

      zip.file(markdownFilename, markdown);

      await Promise.all(selectedImages.map(async (image) => {
        const response = await fetch(image.url);

        if (!response.ok) {
          throw new Error(`Image request failed: ${image.url}`);
        }

        zip.file(`${assetFolderName}/${image.finalFilename}`, await response.blob());
      }));

      const blob = await zip.generateAsync({ type: 'blob' });
      window.MarkdownExport.downloadBlob(blob, getZipFilename(markdownFilename));
      filenameInput.value = markdownFilename;
      renderZipImages();
      zipStatus.textContent = dictionary.zipDone;
    } catch (error) {
      zipStatus.textContent = dictionary.zipFailed;
    } finally {
      zipDownloadButton.disabled = false;
    }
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

    zipExportToggle.addEventListener('click', () => {
      zipExportPanel.hidden = !zipExportPanel.hidden;
      if (!zipExportPanel.hidden) renderZipImages();
    });
    zipRefreshButton.addEventListener('click', renderZipImages);
    zipDownloadButton.addEventListener('click', downloadZip);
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
