# Project Map: RTL Sketch Markdown

## Immutable Maintenance Manifesto

This manifesto explains how future agents must use and maintain `map.md`. This manifesto section must never be changed by future agent requests. Future updates may modify only the sections after this manifesto unless the human user explicitly asks to rewrite the manifesto itself.

- Start every future code task by reading `map.md` before inspecting source files.
- Read only the sections that match the requested capability, plus the related files and dependent sections named there.
- Do not inspect the entire project unless `map.md` is missing, stale, contradictory, or the request crosses most sections.
- When editing a capability, update the matching section in `map.md` in the same task so this file remains the routing layer for future work.
- If a new capability, file, folder, CDN, UI region, shortcut, modal, parser behavior, or dependency is added, document it in `map.md` before finishing.
- If a section depends on other sections, state exactly how they are related or shared; do not leave dependencies implicit.
- Keep capability keywords short and searchable so future agents can quickly identify the right section.
- Preserve user changes. If source files and `map.md` disagree, inspect only the smallest relevant source area, update the code as requested, then refresh `map.md`.
- All generated code comments in this project must be in English.

## Project Structure

```text
/
├── index.html          # Static application shell, toolbar, panels, editor, preview, CDN links
├── map.md              # Project routing and capability map for future agents
├── css/
│   └── style.css       # Sketch theme, layout, responsive rules, modal and Markdown preview styling
└── js/
    ├── app.js          # App initialization, Markdown rendering, BIDI direction controls, save binding
    ├── toolbar.js      # Toolbar tools, keyboard shortcuts, undo/redo history, popovers/modals
    └── export.js       # Local Markdown download via Blob
```

## Agent Routing Guide

- For layout, DOM IDs, toolbar buttons, panels, modal markup, CDN script/style order, sample editor content, or accessibility labels, read `Application Shell` first and then only its connected sections.
- For colors, sketch theme, spacing, responsive behavior, preview typography, modal appearance, image alignment, hidden states, or disabled controls, read `Visual Design System` first.
- For live preview, Markdown parsing, highlight rendering, code highlighting, bilingual content, BIDI behavior, or startup flow, read `Core App Runtime` first.
- For buttons, emoji picker, image tools, table generator, shortcuts, undo/redo, or the `?` documentation modal, read `Toolbar and Editing Tools` first.
- For local save/download behavior, read `Export and Local File Operations` first.
- For third-party library changes, read `External Runtime Dependencies` and then the section that uses the library.

## Application Shell

- Files: `index.html`
- Owns: HTML document metadata, static GitHub Pages-compatible page shell, CDN links, toolbar DOM, popover/modal DOM, hero language/save controls, editor textarea, preview article, script loading order.
- Connections:
  - Depends on `Visual Design System` because every major element uses classes styled in `css/style.css`, including `sketch-card`, `toolbar`, `tool-btn`, `popover`, `modal-backdrop`, `workspace`, `pane`, and `markdown-body`.
  - Depends on `Core App Runtime` because `#editor`, `#preview`, `#saveBtn`, `#filenameInput`, `#languageToggle`, `#directionBadge`, and `[data-dir]` are queried and controlled by `js/app.js`.
  - Depends on `Toolbar and Editing Tools` because toolbar buttons and panels are wired by `js/toolbar.js`: `#undoBtn`, `#redoBtn`, `#emojiToggle`, `#emojiPanel`, `#imageInsertBtn`, `#imageAlign`, `#imageWidth`, `#imageHeight`, `#imageApplyBtn`, `#tableToggle`, `#tablePanel`, `#tableRows`, `#tableCols`, `#insertTableBtn`, `#tableGrid`, `#tableHint`, `#shortcutsToggle`, `#shortcutsModal`, and `#shortcutsClose`.
  - Depends on `Export and Local File Operations` because `#saveBtn` triggers `window.MarkdownExport.downloadMarkdown` through `js/app.js`, using the sanitized value from `#filenameInput`.
  - Depends on `External Runtime Dependencies` because Marked and Prism CDN scripts must load before `js/app.js`, while local scripts must load in this order: `js/export.js`, `js/toolbar.js`, `js/app.js`.
- Capabilities:
  - Keywords: `html-shell`, `static-page`, `github-pages`, `toolbar-markup`, `editor-textarea`, `live-preview-container`, `popover-markup`, `shortcuts-modal`, `cdn-links`, `script-order`, `accessibility-labels`, `sample-content`, `bidi-buttons`, `language-toggle`, `save-button`, `filename-input`, `custom-filename`.

## Visual Design System

- Files: `css/style.css`
- Owns: global CSS variables, sketch theme, hand-drawn typography, background texture, card borders/shadows, hero action/callout styling, filename input styling, toolbar layout, editor/preview split pane, Markdown preview styling, popovers, table grid, image alignment, shortcut modal, responsive breakpoints, disabled toolbar button states.
- Connections:
  - Depends on `Application Shell` because CSS selectors target DOM classes and IDs defined in `index.html`.
  - Supports `Core App Runtime` by styling rendered Markdown inside `.markdown-body`, including headings, blockquotes, tables, code blocks, inline code, images, and `mark` highlights created before Marked parsing.
  - Supports `Toolbar and Editing Tools` by styling `.emoji-list`, `.emoji-btn`, `.table-grid`, `.table-cell.selected`, `.filename-control`, `.help-btn`, `.modal-backdrop`, `.shortcuts-card`, `.shortcut-grid`, `kbd`, `[hidden]`, and `.tool-btn:disabled`.
- Capabilities:
  - Keywords: `sketch-theme`, `hand-drawn-ui`, `css-variables`, `responsive-layout`, `split-pane`, `hero-actions`, `language-callout`, `filename-control-style`, `toolbar-style`, `popover-style`, `modal-style`, `markdown-preview-style`, `image-alignment-style`, `table-style`, `code-style`, `keycap-style`, `highlight-style`, `disabled-button-style`, `mobile-layout`.

## Core App Runtime

- Files: `js/app.js`
- Owns: DOM startup, Marked configuration, debounced live preview rendering, Prism re-highlighting after renders, highlight syntax preprocessing, English/Persian page chrome and shortcut-documentation translation, direction toggling, save filename normalization, save button binding, initial application boot.
- Connections:
  - Depends on `Application Shell` for DOM IDs and buttons: `#editor`, `#preview`, `#saveBtn`, `#filenameInput`, `#languageToggle`, `#directionBadge`, and `[data-dir]`.
  - Depends on `Toolbar and Editing Tools` because boot calls `window.MarkdownToolbar.initToolbar(editor)` before binding app-level events.
  - Depends on `Export and Local File Operations` because save handling calls `window.MarkdownExport.downloadMarkdown(editor.value, filename)`, where `filename` comes from `#filenameInput`, invalid filename characters are replaced with `-`, blank names fall back to `document.md`, and `.md` is appended when missing.
  - Depends on `External Runtime Dependencies` because it calls global `marked` and `Prism` loaded from CDNs.
  - Shares editor input events with `Toolbar and Editing Tools`: toolbar insertions dispatch `input`, which triggers debounced preview rendering and history tracking.
- Capabilities:
  - Keywords: `app-init`, `marked-config`, `live-preview`, `debounce`, `prism-highlight`, `code-highlighting`, `highlight-markdown`, `mark-rendering`, `language-toggle`, `ui-translation`, `shortcut-doc-translation`, `lang-en`, `lang-fa`, `bidi-direction`, `dir-auto`, `dir-ltr`, `dir-rtl`, `save-binding`, `filename-normalization`, `custom-filename`, `input-render-loop`.

## Toolbar and Editing Tools

- Files: `js/toolbar.js`, `index.html`, `css/style.css`
- Owns: editor insertion helpers, undo/redo history, keyboard shortcuts, emoji picker, image insertion and resizing/alignment, table generation, visual table selector, shortcuts help modal, toolbar initialization.
- Main functions and responsibilities:
  - `insertAtCursor`: inserts text at the current selection and dispatches `input`.
  - `replaceSelection`: replaces current selection and restores a useful selection range.
  - `wrapSelection`: wraps selected text or placeholder text for formatting shortcuts.
  - `insertLink`, `insertMarkdownImage`, `insertCodeBlock`: prompt or transform editor content for common Markdown elements.
  - `setHeadingLevel`, `shiftHeadingLevel`: apply or adjust heading prefixes across selected lines.
  - `initHistory`: maintains undo/redo stacks, button disabled states, and state restoration.
  - `buildTable`, `initTableTool`, `setTableSelection`: generate Markdown tables and visual grid selection.
  - `buildImageHtml`, `updateNearestImage`, `initImageTool`: insert and update HTML image tags with width, optional height, and `data-align`.
  - `initEmojiPicker`: builds emoji buttons from the local emoji array.
  - `initShortcutHelp`: opens/closes the `?` modal and supports Escape/backdrop close.
  - `initShortcuts`: handles keyboard shortcuts while the editor is focused.
- Connections:
  - Depends on `Application Shell` because every tool expects specific IDs in `index.html`: undo/redo buttons, emoji panel, image controls, table panel, shortcut modal, and editor textarea.
  - Depends on `Visual Design System` because popovers, table cells, modal, buttons, keycaps, disabled states, and hidden behavior are CSS-driven.
  - Depends on `Core App Runtime` because every editor mutation dispatches an `input` event that refreshes preview and because `initToolbar(editor)` is called during app startup.
  - Shares Markdown semantics with `Core App Runtime`: shortcut-generated Markdown must be parseable by Marked, and `==highlight==` relies on preprocessing in `js/app.js` plus `mark` styling in `css/style.css`.
  - Shares image behavior with `Visual Design System`: generated `<img>` tags use `data-align="left|center|right"`, `width`, and optional `height`; CSS controls actual preview alignment and max-width behavior.
- Keyboard shortcuts:
  - `Ctrl/Cmd + Z`: undo.
  - `Ctrl/Cmd + Y`: redo.
  - `Ctrl/Cmd + Shift + Z`: redo.
  - `Ctrl/Cmd + B`: bold using `**text**`.
  - `Ctrl/Cmd + I`: italic using `*text*`.
  - `Ctrl/Cmd + U`: underline using `<u>text</u>`.
  - `Ctrl/Cmd + Shift + X`: strikethrough using `~~text~~`.
  - `Ctrl/Cmd + Shift + H`: highlight using `==text==`.
  - `Ctrl/Cmd + 1`, `2`, `3`: heading levels 1-3.
  - `Ctrl/Cmd + =` or `+`: increase heading level.
  - `Ctrl/Cmd + -`: decrease heading level.
  - `Ctrl/Cmd + K`: insert link.
  - `Ctrl/Cmd + Shift + I`: insert Markdown image.
  - `Ctrl/Cmd + E` or ``Ctrl/Cmd + ` ``: inline code.
  - `Ctrl/Cmd + Shift + C` or ``Ctrl/Cmd + Shift + ` ``: code block.
- Capabilities:
  - Keywords: `toolbar-tools`, `undo`, `redo`, `history-stack`, `keyboard-shortcuts`, `shortcut-help`, `help-modal`, `emoji-picker`, `image-insert`, `image-resize`, `image-align`, `nearest-image-update`, `table-generator`, `visual-table-grid`, `markdown-insertions`, `bold`, `italic`, `underline`, `strikethrough`, `highlight`, `heading-shortcuts`, `link-shortcut`, `inline-code`, `code-block`.

## Export and Local File Operations

- Files: `js/export.js`, `js/app.js`, `index.html`
- Owns: local Markdown file download using `Blob`, `URL.createObjectURL`, a temporary anchor element, and URL cleanup.
- Connections:
  - Depends on `Application Shell` because the visible save trigger is `#saveBtn` and the filename source is `#filenameInput` in `index.html`.
  - Depends on `Core App Runtime` because `js/app.js` binds `#saveBtn` to `window.MarkdownExport.downloadMarkdown(editor.value, filename)` after normalizing `#filenameInput`.
  - Has no backend or network dependency; it is browser-only and GitHub Pages compatible.
- Capabilities:
  - Keywords: `download-md`, `blob-export`, `local-save`, `document-md`, `custom-filename`, `filename-input`, `filename-normalization`, `object-url`, `static-export`, `github-pages-compatible`, `no-backend`.

## External Runtime Dependencies

- Files: `index.html`, `js/app.js`, `css/style.css`
- Owns: CDN usage and global browser libraries.
- Current dependencies:
  - Google Fonts: `Architects Daughter`, `Caveat`, `Nanum Pen Script`; used by `css/style.css` CSS variables and sketch typography.
  - Prism CSS theme: loaded before local CSS; base syntax highlighting theme.
  - Marked.js `12.0.2`: loaded globally as `marked`; used in `js/app.js` for Markdown parsing with GFM and line breaks.
  - Prism.js `1.29.0`: loaded globally as `Prism`; used in `js/app.js` to highlight `pre code` blocks after every render.
  - Prism JavaScript component: adds JavaScript grammar support for fenced `js` blocks.
- Connections:
  - Depends on `Application Shell` for CDN tags and script order.
  - Supports `Core App Runtime` because rendering and code highlighting fail if Marked or Prism is absent.
  - Supports `Visual Design System` because fonts and Prism CSS affect the rendered UI and preview.
- Capabilities:
  - Keywords: `cdn`, `google-fonts`, `marked-js`, `markdown-parser`, `prism-js`, `syntax-highlighting`, `javascript-grammar`, `static-dependencies`, `no-build-step`.

## Data Flow and Shared Contracts

- Editor mutation flow:
  - `Toolbar and Editing Tools` changes `#editor.value` and dispatches `input`.
  - `Core App Runtime` listens for `input`, debounces, parses Markdown, writes `#preview.innerHTML`, then Prism highlights code blocks.
  - `Toolbar and Editing Tools` history also listens for `input` to capture undo states.
- Directionality flow:
  - `Application Shell` provides `AUTO`, `LTR`, and `RTL` buttons via `data-dir`.
  - `Core App Runtime` applies the selected `dir` value to both `#editor` and `#preview`, and updates `#directionBadge`.
  - `Visual Design System` uses logical CSS where needed, such as `border-inline-start`, so RTL/LTR rendering remains reasonable.
- Language flow:
  - `Application Shell` provides `#languageToggle` in the top-right hero controls, above `#saveBtn`, plus a callout label with no arrow icon.
  - `Application Shell` marks translatable buttons, site title/description text, and `?` shortcut-documentation text with `data-i18n`.
  - `Core App Runtime` keeps UI/documentation dictionaries for `en` and `fa`, updates matching `data-i18n` elements, updates `document.documentElement.lang`, and never changes `#editor.value` when language changes.
  - `Core App Runtime` sets page chrome direction on `body` for the selected UI language, while editor/preview direction remains controlled only by `AUTO`, `LTR`, and `RTL`; only `en` and `fa` are valid language values.
  - `Visual Design System` styles `.hero-actions`, `.language-callout`, and `.language-btn`.
- Image flow:
  - `Application Shell` provides image controls for align, width, height, and apply.
  - `Toolbar and Editing Tools` inserts or updates HTML `<img>` tags with `data-align`, `width`, and optional `height`.
  - `Core App Runtime` allows HTML through Marked rendering.
  - `Visual Design System` styles `.markdown-body img` and alignment selectors.
- Shortcut documentation flow:
  - `Application Shell` contains the `?` modal content.
  - `Toolbar and Editing Tools` implements the same shortcuts in `initShortcuts` and controls modal open/close.
  - `Visual Design System` styles the modal and keycap display.
  - When shortcuts change, update all three places together and update this `map.md` section.
- Save flow:
  - `Application Shell` provides `#saveBtn` and `#filenameInput`.
  - `Core App Runtime` reads the editor content, normalizes the filename from `#filenameInput`, updates the input to the final `.md` filename, and calls `Export and Local File Operations`.
  - `Export and Local File Operations` performs the browser download.

## Change Routing Examples

- Add a new Markdown shortcut: update `Toolbar and Editing Tools`, then update `Application Shell` shortcut modal markup, `Visual Design System` only if new styling is needed, and this file.
- Change live preview parsing: update `Core App Runtime`; inspect `External Runtime Dependencies` if parser or highlighter versions/features change.
- Change image behavior: update `Toolbar and Editing Tools`; inspect `Visual Design System` for preview layout and `Application Shell` for controls.
- Change app layout or toolbar placement: update `Application Shell` and `Visual Design System`; inspect `Toolbar and Editing Tools` only if IDs or controls change.
- Change download filename UI, filename normalization, or export type: update `Application Shell`, `Visual Design System`, `Core App Runtime`, and `Export and Local File Operations` if call arguments change.
- Add a new file or folder: update `Project Structure`, add or modify the relevant capability section, and list all dependencies explicitly.
