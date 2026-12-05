import { jsPDF } from 'jspdf';

const PAGE_WIDTH = 210;
const PAGE_HEIGHT = 297;
const MARGIN = 18;
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN * 2;
const BOTTOM_LIMIT = PAGE_HEIGHT - MARGIN - 12;

function toAscii(text) {
  return String(text)
    .replace(/[\u2018\u2019\u201A\u201B]/g, "'")
    .replace(/[\u201C\u201D\u201E]/g, '"')
    .replace(/[\u2013\u2014\u2212]/g, '-')
    .replace(/\u2026/g, '...')
    .replace(/\u2192/g, '->')
    .replace(/\u2190/g, '<-')
    .replace(/[\u2022\u25CF\u25AA\u00B7]/g, '-')
    .replace(/\u00A0/g, ' ')
    .replace(/[^\x09\x0A\x0D\x20-\x7E\xA0-\xFF]/g, '');
}

function stripInline(text) {
  return toAscii(text)
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1 ($2)')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/__([^_]+)__/g, '$1')
    .replace(/\*([^*\n]+)\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1');
}

export function markdownToPdf(markdown, options = {}) {
  const {
    title = 'Documentation',
    subtitle = 'Food Manager Pro',
    fileName = 'documentation.pdf'
  } = options;

  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  let y = 0;

  const newPage = () => {
    doc.addPage();
    y = MARGIN;
  };

  const ensure = (height) => {
    if (y + height > BOTTOM_LIMIT) newPage();
  };

  const addText = (text, opts = {}) => {
    const {
      size = 10,
      style = 'normal',
      font = 'helvetica',
      indent = 0,
      lineHeight = 1.45,
      spaceAfter = 2.6,
      color = [35, 35, 45]
    } = opts;

    doc.setFont(font, style);
    doc.setFontSize(size);
    doc.setTextColor(color[0], color[1], color[2]);

    const lines = doc.splitTextToSize(text, CONTENT_WIDTH - indent);
    const lineH = size * 0.3528 * lineHeight;

    lines.forEach((line) => {
      ensure(lineH);
      doc.text(line, MARGIN + indent, y);
      y += lineH;
    });

    y += spaceAfter;
  };

  // Cover
  doc.setFillColor(46, 8, 84);
  doc.rect(0, 0, PAGE_WIDTH, 78, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(26);
  const titleLines = doc.splitTextToSize(toAscii(title), CONTENT_WIDTH);
  let coverY = 34;
  titleLines.forEach((line) => {
    doc.text(line, MARGIN, coverY);
    coverY += 11;
  });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(12);
  doc.text(toAscii(subtitle), MARGIN, coverY + 4);

  doc.setFontSize(9);
  doc.text(
    `Generated ${new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })}`,
    MARGIN,
    70
  );

  doc.setTextColor(35, 35, 45);
  y = 92;

  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  let inCode = false;
  let codeLines = [];

  const flushCode = () => {
    if (!codeLines.length) return;
    y += 1;
    codeLines.forEach((line) => {
      addText(line.length ? toAscii(line) : ' ', {
        font: 'courier',
        size: 8,
        lineHeight: 1.25,
        spaceAfter: 0,
        indent: 4,
        color: [60, 60, 80]
      });
    });
    y += 3;
    codeLines = [];
  };

  lines.forEach((raw) => {
    const line = raw.replace(/\s+$/, '');
    const trimmed = line.trim();

    if (trimmed.startsWith('```')) {
      if (inCode) {
        flushCode();
        inCode = false;
      } else {
        inCode = true;
      }
      return;
    }

    if (inCode) {
      codeLines.push(raw);
      return;
    }

    if (!trimmed) {
      y += 1.6;
      return;
    }

    if (/^---+$/.test(trimmed) || /^\*\*\*+$/.test(trimmed)) {
      ensure(6);
      y += 2;
      doc.setDrawColor(190, 190, 200);
      doc.setLineWidth(0.2);
      doc.line(MARGIN, y, PAGE_WIDTH - MARGIN, y);
      y += 5;
      return;
    }

    const heading = trimmed.match(/^(#{1,4})\s+(.*)$/);
    if (heading) {
      const level = heading[1].length;
      const text = stripInline(heading[2]);
      y += level <= 2 ? 4 : 3;
      if (level === 1) {
        addText(text, { size: 17, style: 'bold', spaceAfter: 3, color: [46, 8, 84] });
      } else if (level === 2) {
        addText(text, { size: 13, style: 'bold', spaceAfter: 2.5, color: [46, 8, 84] });
      } else if (level === 3) {
        addText(text, { size: 11, style: 'bold', spaceAfter: 2 });
      } else {
        addText(text, { size: 10, style: 'bold', spaceAfter: 1.6 });
      }
      return;
    }

    if (trimmed.startsWith('>')) {
      addText(stripInline(trimmed.replace(/^>\s?/, '')), {
        size: 9.5,
        style: 'italic',
        indent: 4,
        color: [90, 90, 110]
      });
      return;
    }

    const bullet = trimmed.match(/^[-*]\s+(.*)$/);
    if (bullet) {
      addText(`- ${stripInline(bullet[1])}`, { size: 10, indent: 4, spaceAfter: 1.4 });
      return;
    }

    const numbered = trimmed.match(/^(\d+)\.\s+(.*)$/);
    if (numbered) {
      addText(`${numbered[1]}. ${stripInline(numbered[2])}`, {
        size: 10,
        indent: 4,
        spaceAfter: 1.4
      });
      return;
    }

    if (trimmed.startsWith('|')) {
      addText(toAscii(trimmed), { font: 'courier', size: 8, indent: 2, spaceAfter: 0.8 });
      return;
    }

    addText(stripInline(trimmed), { size: 10, lineHeight: 1.45, spaceAfter: 2.6 });
  });

  if (inCode) flushCode();

  const total = doc.getNumberOfPages();
  for (let page = 1; page <= total; page += 1) {
    doc.setPage(page);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(130, 130, 145);
    doc.text(toAscii(title), MARGIN, PAGE_HEIGHT - 10);
    doc.text(`Page ${page} of ${total}`, PAGE_WIDTH - MARGIN, PAGE_HEIGHT - 10, {
      align: 'right'
    });
  }

  return { doc, fileName };
}

export function downloadMarkdownAsPdf(markdown, options = {}) {
  const { doc, fileName } = markdownToPdf(markdown, options);
  doc.save(fileName);
}