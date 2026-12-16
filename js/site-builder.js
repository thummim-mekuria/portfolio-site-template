// Turns a settings object (same shape as settings.json) into the finished HTML
// for index.html and each page. Used by setup.html to build the site in the
// browser, and mirrors what templates/*.j2 + build.py produce via Jinja2 -
// keep the two in sync if you change one.

function escapeHtml(value) {
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function renderIndex(settings) {
    const noteRows = (settings.sticky_note.rows || [])
        .map(([label, value]) => `                <span>${escapeHtml(label)}</span> <span>${escapeHtml(value)}</span>`)
        .join('\n');

    const pageIcons = (settings.pages || [])
        .map(page => `        <a class="icon" href="${escapeHtml(page.slug)}.html">
            <div class="emoji">${escapeHtml(page.emoji)}</div>
            <span>${escapeHtml(page.label)}</span>
        </a>`)
        .join('\n');

    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${escapeHtml(settings.name)}</title>
    <link rel="stylesheet" href="desktop.css">
    <style>
        body {
            background: ${settings.background_color};
        }
    </style>
</head>
<body>

    <div class="menubar">
        <a class="name" href="index.html">${escapeHtml(settings.name)}</a>
        <span id="clock"></span>
    </div>

    <!-- each icon: href = where it goes, svg <use> = which icon.
         icons are laid out left to right across the top in the order they appear here -->
    <div class="desktop" id="desktop">
        <!-- sticky note: drag it by the paper, click the links to open them -->
        <div class="icon note">
            <b>${escapeHtml(settings.sticky_note.title)}</b>
            <div class="rows">
${noteRows ? noteRows + '\n' : ''}                <span>email:</span>    <a href="mailto:${escapeHtml(settings.email)}">${escapeHtml(settings.email)}</a>
                <span>linkedin:</span> <a href="${escapeHtml(settings.linkedin)}" target="_blank">${escapeHtml(settings.linkedin)}</a>
                <span>github:</span>   <a href="${escapeHtml(settings.github)}" target="_blank">${escapeHtml(settings.github)}</a>
            </div>
        </div>
        <a class="icon" href="resume.pdf" target="_blank">
            <svg><use href="#i-pdf"/></svg>
            <span>resume.pdf</span>
        </a>
${pageIcons}
        <a class="icon" href="setup.html">
            <div class="emoji">⚙️</div>
            <span>setup</span>
        </a>
    </div>

    <div class="hint">click an icon to open it · drag to rearrange</div>

    <script src="desktop.js"></script>
</body>
</html>
`;
}

function renderPage(settings, page) {
    const noteBlock = page.note ? `        <!-- sticky note: drag it by the paper, click the links to open them -->
        <div class="icon note">
            <b>${escapeHtml(page.note.title)}</b>
            <div class="rows">
${(page.note.rows || []).map(([label, value]) => `                <span>${escapeHtml(label)}</span> <span>${escapeHtml(value)}</span>`).join('\n')}
            </div>
        </div>
` : '';

    const icons = (page.icons || [])
        .map(icon => `        <a class="icon" href="${escapeHtml(icon.url)}" target="_blank" rel="noopener">
            <div class="emoji">${escapeHtml(icon.emoji)}</div>
            <span>${escapeHtml(icon.label)}</span>
        </a>`)
        .join('\n');

    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${escapeHtml(page.label)} · ${escapeHtml(settings.name)}</title>
    <link rel="stylesheet" href="desktop.css">
    <style>
        body {
            background: ${page.background_color};
        }
    </style>
</head>
<body>

    <div class="menubar">
        <a class="name" href="index.html">${escapeHtml(settings.name)} <span class="path">/ ${escapeHtml(page.label)}</span></a>
        <span id="clock"></span>
    </div>

    <!-- each icon: href = where it goes, svg <use> = which icon. class="icon back" = back button, on its own first row; the rest go left to right on the rows below -->
    <div class="desktop" id="desktop">
        <a class="icon back" href="index.html">
            <div class="emoji">⬅️</div>
            <span>home</span>
        </a>
${noteBlock}${icons}
    </div>

    <div class="hint">click an icon to open it · drag to rearrange</div>

    <script src="desktop.js"></script>
</body>
</html>
`;
}
