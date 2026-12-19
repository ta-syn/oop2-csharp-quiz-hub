/* ============================================================
   OOP2 C# — C# Syntax Highlighter & Code Window Renderer
   ============================================================ */

(function () {
  const KEYWORDS = new Set([
    'abstract', 'as', 'base', 'bool', 'break', 'byte', 'case', 'catch', 'char',
    'class', 'const', 'continue', 'decimal', 'default', 'delegate', 'do', 'double',
    'dynamic', 'else', 'enum', 'event', 'false', 'finally', 'float', 'for',
    'foreach', 'get', 'if', 'in', 'int', 'interface', 'internal', 'is', 'long',
    'namespace', 'new', 'null', 'object', 'out', 'override', 'params', 'partial',
    'private', 'protected', 'public', 'readonly', 'ref', 'return', 'sealed', 'set',
    'short', 'static', 'string', 'struct', 'switch', 'this', 'throw', 'true', 'try',
    'typeof', 'using', 'var', 'virtual', 'void', 'while'
  ]);

  const TYPES = new Set([
    'Console', 'Nullable', 'InvalidOperationException', 'Exception', 'EventArgs',
    'LinkLabelLinkClickedEventArgs', 'Form', 'TextBox', 'Button', 'Label', 'CheckBox',
    'RadioButton', 'ComboBox', 'DateTimePicker', 'PictureBox', 'RichTextBox',
    'LinkLabel', 'Panel', 'GroupBox', 'DataGridView', 'Timer', 'MenuStrip',
    'TabControl', 'UserControl', 'MessageBox', 'Process', 'SqlConnection',
    'SqlCommand', 'SqlDataAdapter', 'SqlDataReader', 'DataSet', 'DataTable',
    'DataRelation', 'DataAccess', 'List', 'String', 'Int32', 'Object'
  ]);

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function highlightLine(rawLine) {
    let out = '';
    let i = 0;
    const len = rawLine.length;

    while (i < len) {
      // Single-line comment
      if (rawLine[i] === '/' && rawLine[i + 1] === '/') {
        out += '<span class="tok-com">' + escapeHtml(rawLine.slice(i)) + '</span>';
        break;
      }

      // Verbatim string @"..."
      if (rawLine[i] === '@' && rawLine[i + 1] === '"') {
        let j = i + 2;
        while (j < len) {
          if (rawLine[j] === '"') {
            if (rawLine[j + 1] === '"') {
              j += 2;
              continue;
            }
            j++;
            break;
          }
          j++;
        }
        out += '<span class="tok-str">' + escapeHtml(rawLine.slice(i, j)) + '</span>';
        i = j;
        continue;
      }

      // Normal string "..."
      if (rawLine[i] === '"') {
        let j = i + 1;
        while (j < len) {
          if (rawLine[j] === '\\') {
            j += 2;
            continue;
          }
          if (rawLine[j] === '"') {
            j++;
            break;
          }
          j++;
        }
        out += '<span class="tok-str">' + escapeHtml(rawLine.slice(i, j)) + '</span>';
        i = j;
        continue;
      }

      // Char literal '...'
      if (rawLine[i] === "'") {
        let j = i + 1;
        while (j < len) {
          if (rawLine[j] === '\\') { j += 2; continue; }
          if (rawLine[j] === "'") { j++; break; }
          j++;
        }
        out += '<span class="tok-str">' + escapeHtml(rawLine.slice(i, j)) + '</span>';
        i = j;
        continue;
      }

      // Numbers
      if (/[0-9]/.test(rawLine[i]) && (i === 0 || !/[A-Za-z_]/.test(rawLine[i - 1]))) {
        let j = i;
        while (j < len && /[0-9._fFdDmM]/.test(rawLine[j])) j++;
        out += '<span class="tok-num">' + escapeHtml(rawLine.slice(i, j)) + '</span>';
        i = j;
        continue;
      }

      // Identifiers / Keywords / Types / Methods
      if (/[A-Za-z_]/.test(rawLine[i])) {
        let j = i;
        while (j < len && /[A-Za-z0-9_]/.test(rawLine[j])) j++;
        const word = rawLine.slice(i, j);
        const nextChar = rawLine[j];
        if (KEYWORDS.has(word)) {
          out += '<span class="tok-kw">' + escapeHtml(word) + '</span>';
        } else if (TYPES.has(word)) {
          out += '<span class="tok-type">' + escapeHtml(word) + '</span>';
        } else if (nextChar === '(') {
          out += '<span class="tok-fn">' + escapeHtml(word) + '</span>';
        } else {
          out += escapeHtml(word);
        }
        i = j;
        continue;
      }

      out += escapeHtml(rawLine[i]);
      i++;
    }
    return out;
  }

  function renderCodeWindow(code, title = 'Program.cs', options = {}) {
    const lines = String(code || '').replace(/\r\n/g, '\n').split('\n');
    const id = 'code_' + Math.random().toString(36).slice(2, 9);
    const linesHtml = lines
      .map((line, idx) => {
        const lineNum = idx + 1;
        const clickable = options.clickableLines
          ? ` class="clickable-code-line" data-line="${lineNum}"`
          : ' class="code-line"';
        return `<div${clickable}><span class="code-line-num">${lineNum}</span><span class="code-line-text">${highlightLine(line)}</span></div>`;
      })
      .join('');

    const copyLabel = window.OOP2Lang ? window.OOP2Lang.t('copyCode') : 'Copy Code';
    return `
      <div class="code-window" data-code-id="${id}">
        <div class="code-window-header">
          <div style="display:flex;align-items:center;">
            <div class="code-dots">
              <span class="code-dot r"></span>
              <span class="code-dot y"></span>
              <span class="code-dot g"></span>
            </div>
            <span class="code-lang-label">${escapeHtml(title)}</span>
          </div>
          ${options.hideCopy ? '' : `<button type="button" class="code-copy-btn" data-copy-target="${id}">${copyLabel}</button>`}
        </div>
        <div class="code-pre">${linesHtml}</div>
        <textarea style="display:none;" id="${id}">${escapeHtml(code)}</textarea>
      </div>
    `;
  }

  function fallbackCopy(text) {
    const tmp = document.createElement('textarea');
    tmp.value = text;
    tmp.setAttribute('readonly', '');
    tmp.style.position = 'fixed';
    tmp.style.opacity = '0';
    tmp.style.pointerEvents = 'none';
    document.body.appendChild(tmp);
    tmp.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    tmp.remove();
    return ok;
  }

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.code-copy-btn');
    if (!btn) return;
    const targetId = btn.getAttribute('data-copy-target');
    const ta = document.getElementById(targetId);
    if (!ta) return;
    const text = ta.value;
    const showCopied = () => {
      btn.textContent = window.OOP2Lang ? window.OOP2Lang.t('copied') : 'Copied!';
      clearTimeout(btn._copyTimer);
      btn._copyTimer = setTimeout(() => {
        btn.textContent = window.OOP2Lang ? window.OOP2Lang.t('copyCode') : 'Copy Code';
      }, 1400);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(showCopied).catch(() => {
        if (fallbackCopy(text)) showCopied();
      });
    } else if (fallbackCopy(text)) {
      showCopied();
    }
  });

  function formatInlineCode(str) {
    return escapeHtml(str).replace(/`([^`]+)`/g, '<code>$1</code>');
  }

  window.OOP2Code = {
    escapeHtml,
    formatInlineCode,
    highlightLine,
    renderCodeWindow
  };
})();
