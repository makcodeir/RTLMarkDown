(function () {
  'use strict';

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  function downloadMarkdown(content, filename) {
    downloadBlob(new Blob([content], { type: 'text/markdown;charset=utf-8' }), filename || 'document.md');
  }

  window.MarkdownExport = { downloadBlob, downloadMarkdown };
})();
