"use strict";

const vscode = require("vscode");

/**
 * Converts each physical source line into a separate Markdown paragraph
 * only during preview rendering.
 *
 * The original Markdown document is never modified.
 */
function convertLinesToParagraphs(source) {
  const lines = source.split(/\r?\n/);
  const output = [];

  let insideFence = false;
  let fenceMarker = null;

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    const trimmed = line.trim();

    /*
     * Preserve fenced code blocks exactly as written.
     * This prevents code samples from being split into paragraphs.
     */
    const fenceMatch = trimmed.match(/^(`{3,}|~{3,})/);

    if (fenceMatch) {
      const marker = fenceMatch[1][0];

      if (!insideFence) {
        insideFence = true;
        fenceMarker = marker;
      } else if (marker === fenceMarker) {
        insideFence = false;
        fenceMarker = null;
      }

      output.push(line);
      continue;
    }

    if (insideFence) {
      output.push(line);
      continue;
    }

    /*
     * Keep existing blank lines unchanged.
     */
    if (trimmed === "") {
      output.push("");
      continue;
    }

    output.push(line);

    const nextLine = lines[index + 1];
    const nextLineIsBlank =
      nextLine === undefined || nextLine.trim() === "";

    /*
     * Insert a temporary blank line for the renderer only.
     */
    if (!nextLineIsBlank) {
      output.push("");
    }
  }

  return output.join("\n");
}

/**
 * Word, character and line counter for the status bar.
 *
 * Words: whitespace-separated tokens that contain at least one letter
 * or digit (the same rule Microsoft Word uses), so "o'clock" is one
 * word and a lone "—" or "#" is none.
 *
 * Characters: Unicode characters, not UTF-16 units. Line breaks are not
 * counted. Markdown markers that never reach the printed page are
 * ignored: heading hashes, blockquote ">" and emphasis markers (* and _).
 *
 * Lines: non-empty lines; in a one-paragraph-per-line manuscript this
 * is the paragraph count.
 */
const COUNT_DEBOUNCE_MS = 150;
const LETTER_OR_DIGIT = /[\p{L}\p{N}]/u;
const WHITESPACE = /\s/;

function countText(text) {
  const result = { words: 0, characters: 0, charactersNoSpaces: 0, lines: 0 };

  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine
      .replace(/^\s{0,3}#{1,6}\s+/, "")
      .replace(/^\s{0,3}>\s?/, "")
      .replace(/[*_]/g, "")
      .trim();

    if (line === "") {
      continue;
    }

    result.lines += 1;

    for (const token of line.split(/\s+/)) {
      if (LETTER_OR_DIGIT.test(token)) {
        result.words += 1;
      }
    }

    for (const character of line) {
      result.characters += 1;

      if (!WHITESPACE.test(character)) {
        result.charactersNoSpaces += 1;
      }
    }
  }

  return result;
}

function formatNumber(value) {
  return value.toLocaleString("en-GB");
}

function registerWordCounter(context) {
  /*
   * A status bar item takes one colour, so each number and each label
   * is its own item: the number coloured, the label in the bar's colour.
   * Higher priority sits further left.
   */
  function createItem(id, name, priority, color) {
    const item = vscode.window.createStatusBarItem(
      `hamzeh-novel-preview.${id}`,
      vscode.StatusBarAlignment.Right,
      priority
    );
    item.name = name;

    if (color) {
      item.color = new vscode.ThemeColor(color);
    }

    context.subscriptions.push(item);
    return item;
  }

  const wordsNumber = createItem("wordsNumber", "Novel Preview: Words", 104, "charts.green");
  const wordsLabel = createItem("wordsLabel", "Novel Preview: Words Label", 103);
  const charactersNumber = createItem("charactersNumber", "Novel Preview: Characters", 102, "charts.blue");
  const charactersLabel = createItem("charactersLabel", "Novel Preview: Characters Label", 101);
  const items = [wordsNumber, wordsLabel, charactersNumber, charactersLabel];

  wordsLabel.text = "Words";
  charactersLabel.text = "Characters";

  let cache = { uri: null, version: -1, counts: null };
  let timer = null;

  function documentCounts(document) {
    const uri = document.uri.toString();

    if (cache.uri !== uri || cache.version !== document.version) {
      cache = {
        uri,
        version: document.version,
        counts: countText(document.getText())
      };
    }

    return cache.counts;
  }

  function update() {
    const editor = vscode.window.activeTextEditor;

    if (!editor || editor.document.languageId !== "markdown") {
      items.forEach((item) => item.hide());
      return;
    }

    const total = documentCounts(editor.document);
    const selectedText = editor.selections
      .filter((selection) => !selection.isEmpty)
      .map((selection) => editor.document.getText(selection))
      .join("\n");

    const tooltip = new vscode.MarkdownString();

    if (selectedText !== "") {
      const selected = countText(selectedText);

      wordsNumber.text =
        `${formatNumber(selected.words)} of ${formatNumber(total.words)}`;
      charactersNumber.text =
        `${formatNumber(selected.characters)} of ${formatNumber(total.characters)}`;

      tooltip.appendMarkdown(
        "**Selection**\n\n" +
          `Words: ${formatNumber(selected.words)}  \n` +
          `Characters (with spaces): ${formatNumber(selected.characters)}  \n` +
          `Characters (no spaces): ${formatNumber(selected.charactersNoSpaces)}  \n` +
          `Lines: ${formatNumber(selected.lines)}\n\n---\n\n`
      );
    } else {
      wordsNumber.text = formatNumber(total.words);
      charactersNumber.text = formatNumber(total.characters);
    }

    tooltip.appendMarkdown(
      "**Whole file**\n\n" +
        `Words: ${formatNumber(total.words)}  \n` +
        `Characters (with spaces): ${formatNumber(total.characters)}  \n` +
        `Characters (no spaces): ${formatNumber(total.charactersNoSpaces)}  \n` +
        `Lines: ${formatNumber(total.lines)}`
    );

    items.forEach((item) => {
      item.tooltip = tooltip;
      item.show();
    });
  }

  function scheduleUpdate() {
    clearTimeout(timer);
    timer = setTimeout(update, COUNT_DEBOUNCE_MS);
  }

  context.subscriptions.push(
    vscode.window.onDidChangeActiveTextEditor(update),
    vscode.window.onDidChangeTextEditorSelection(scheduleUpdate),
    vscode.workspace.onDidChangeTextDocument((event) => {
      const editor = vscode.window.activeTextEditor;

      if (editor && event.document === editor.document) {
        scheduleUpdate();
      }
    }),
    { dispose: () => clearTimeout(timer) }
  );

  update();
}

/**
 * Book typography for part and chapter openings (Preview only).
 *
 * A line that reads "Part One", "Chapter 1", "Chapter 12: Title" or
 * "Chapter Seven — Title" becomes a set opening, with or without a
 * Markdown "#". The paragraph that follows it is marked so the
 * stylesheet can give it a drop cap and small capitals.
 */
const NUMBER_WORDS = [
  "Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight",
  "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen",
  "Sixteen", "Seventeen", "Eighteen", "Nineteen"
];
const TENS_WORDS = [
  "", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy",
  "Eighty", "Ninety"
];
const OPENING_LINE =
  /^(part|chapter)\s+([0-9]{1,2}|[ivxlc]+|[a-z]+(?:-[a-z]+)?)(?:\s*[:.–—]\s*(.+))?$/i;

function numberToWords(value) {
  if (value < 20) {
    return NUMBER_WORDS[value];
  }

  const tens = TENS_WORDS[Math.floor(value / 10)];
  const units = value % 10;

  return units === 0 ? tens : `${tens}-${NUMBER_WORDS[units].toLowerCase()}`;
}

function isNumberWord(word) {
  const lower = word.toLowerCase();

  for (let value = 1; value < 100; value += 1) {
    if (numberToWords(value).toLowerCase() === lower) {
      return true;
    }
  }

  return false;
}

function parseOpening(text) {
  const match = text.trim().match(OPENING_LINE);

  if (!match) {
    return null;
  }

  const kind = match[1].toLowerCase();
  const number = match[2];
  let label;

  if (/^[0-9]+$/.test(number)) {
    label = numberToWords(Number(number));
  } else if (/^[ivxlc]+$/i.test(number)) {
    label = number.toUpperCase();
  } else if (isNumberWord(number)) {
    label = number[0].toUpperCase() + number.slice(1).toLowerCase();
  } else {
    return null;
  }

  return { kind, label, title: match[3] ? match[3].trim() : "" };
}

function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function openingHtml(opening, markdownIt, env) {
  const kindLabel = opening.kind === "part" ? "Part" : "Chapter";
  const title = opening.title
    ? `<div class="np-opening-title">${markdownIt.renderInline(opening.title, env)}</div>`
    : "";

  return (
    `<div class="np-opening np-${opening.kind}">` +
    `<div class="np-opening-kind">${kindLabel}</div>` +
    `<div class="np-opening-number">${escapeHtml(opening.label)}</div>` +
    `${title}</div>\n`
  );
}

function applyBookTypography(state) {
  const tokens = state.tokens;
  let markNextParagraph = false;

  for (let index = 0; index < tokens.length; index += 1) {
    const token = tokens[index];
    const isBlockStart =
      token.type === "paragraph_open" || token.type === "heading_open";

    if (isBlockStart && token.level === 0) {
      const inline = tokens[index + 1];
      const close = tokens[index + 2];
      const opening =
        inline && inline.type === "inline" ? parseOpening(inline.content) : null;

      if (opening && close) {
        const html = new state.Token("html_block", "", 0);
        html.content = openingHtml(opening, state.md, state.env);
        html.map = token.map;
        tokens.splice(index, 3, html);
        markNextParagraph = true;
        continue;
      }
    }

    if (token.type === "paragraph_open") {
      token.attrSet("lang", "en-GB");

      if (markNextParagraph && token.level === 0) {
        token.attrJoin("class", "np-first");
      }

      markNextParagraph = false;
    } else if (token.type === "heading_open" || token.type === "hr") {
      markNextParagraph = false;
    }
  }
}

/**
 * VS Code activates this extension when a Markdown file or Markdown Preview is opened.
 */
function activate(context) {
  registerWordCounter(context);

  return {
    extendMarkdownIt(markdownIt) {
      markdownIt.core.ruler.before(
        "block",
        "hamzeh-novel-paragraphs",
        (state) => {
          state.src = convertLinesToParagraphs(state.src);
        }
      );

      markdownIt.core.ruler.push(
        "hamzeh-novel-typography",
        applyBookTypography
      );

      return markdownIt;
    }
  };
}

function deactivate() {}

module.exports = {
  activate,
  deactivate
};