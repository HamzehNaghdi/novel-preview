# Novel Preview

**Read your manuscript as a book while you write it.**

Novel Preview is for novelists who write in Markdown in Visual Studio Code. It does three things:

1. It shows every line of your manuscript as its own paragraph, the way a printed novel does.
2. It sets your chapters as a book designer would: a chapter heading in the middle of the page, a large first letter, and a first line in small capitals.
3. It counts your words and characters as you write, at the bottom of the window.

It never changes your manuscript. Not one letter. Everything it does happens only in the Preview, the reading pane beside your text.

![Novel Preview: the manuscript on the left, the book page on the right, and the word count at the bottom](images/screenshot.png)

---

## Contents

- [Getting started](#getting-started)
- [One line, one paragraph](#one-line-one-paragraph)
- [Chapter and part openings](#chapter-and-part-openings)
- [The first paragraph of a chapter](#the-first-paragraph-of-a-chapter)
- [Scene breaks](#scene-breaks)
- [The body text](#the-body-text)
- [Counting words and characters](#counting-words-and-characters)
- [What Novel Preview never does](#what-novel-preview-never-does)
- [Fonts](#fonts)
- [Good to know](#good-to-know)
- [Licence](#licence)

---

## Getting started

1. Install Novel Preview from the Visual Studio Code Marketplace.
2. Open your manuscript. It must be a Markdown file: its name ends in `.md`.
3. Open the Preview beside it. On a Mac, press `Cmd+K`, let go, then press `V`. On Windows or Linux, press `Ctrl+K`, let go, then press `V`.

That is all. There is nothing to set up and there are no settings to learn. Your manuscript is on the left. Your book page is on the right. Your word count is at the bottom.

---

## One line, one paragraph

Many novelists write each paragraph on a single line. When you press Return, a new paragraph begins. This is simple and tidy. It also makes it easy to move a paragraph, to delete it, or to compare two drafts line by line.

Markdown does not see it that way. In ordinary Markdown, a new paragraph needs an **empty line** before it. Lines that follow one another without an empty line between them are glued together into one long block. So the ordinary Preview turns this:

```
She opened the door.
The room was empty.
```

into one paragraph:

> She opened the door. The room was empty.

Novel Preview keeps them apart, as you meant them:

> She opened the door.
>
> The room was empty.

Each line becomes a paragraph of its own, with a small indent at the start of its first line, just as in a printed book. Empty lines that you have written yourself are kept as they are, so a manuscript with empty lines between its paragraphs looks right too.

Code blocks, the parts of a file fenced off with three backticks (` ``` `), are left exactly as written. Their lines are never split into paragraphs.

---

## Chapter and part openings

When a line in your manuscript names a chapter or a part, Novel Preview sets it as the opening of a chapter or part in a book. The word **CHAPTER** or **PART** appears small, in capital letters with wide spaces between them. Under it comes the number, large and spelt out in words. Under that, if the chapter has a title, comes the title in italic. All of it sits in the middle of the page, with space above and below.

For example, this line in your manuscript:

```
Chapter 12: The Lamps
```

appears in the Preview like this:

```
             CHAPTER
              Twelve
            The Lamps
```

### What Novel Preview recognises

The line must contain the chapter or part heading and nothing else. All of these work:

| In your manuscript | In the Preview |
| --- | --- |
| `Chapter 1` | CHAPTER / One |
| `Chapter 12` | CHAPTER / Twelve |
| `Chapter 21` | CHAPTER / Twenty-one |
| `Chapter Seven` | CHAPTER / Seven |
| `Chapter IV` | CHAPTER / IV |
| `Chapter 3: A Title` | CHAPTER / Three / *A Title* |
| `Chapter 3. A Title` | CHAPTER / Three / *A Title* |
| `Chapter 3 — A Title` | CHAPTER / Three / *A Title* |
| `Part One` | PART / One |
| `Part 2` | PART / Two |
| `Part II: The Winter` | PART / II / *The Winter* |

A few more things:

- Capital or small letters make no difference: `chapter 1`, `CHAPTER 1` and `Chapter 1` are the same.
- Numbers from 1 to 99 are spelt out in words. Roman numerals stay as Roman numerals.
- You may put a Markdown heading mark in front of the line (`# Chapter 1` or `## Chapter 1`), or leave it out. Both give the same result. You do not need to change your manuscript at all.
- A part opening has more space above and below it than a chapter opening, so it stands apart like a part-title page in a book.

### What Novel Preview leaves alone

Ordinary sentences that happen to begin with these words are left as ordinary paragraphs. These are **not** treated as headings:

```
Chapter 1 was the hardest to write.
Part of me wanted to stay.
```

The first has more words after the number with no `:`, `.` or dash between them. The second has no number after `Part`. So both stay sentences, as they should.

---

## The first paragraph of a chapter

The paragraph that comes straight after a chapter or part opening is set in the classic way of a novel:

- **A drop cap.** The first letter is large, three lines tall. Its top lines up with the top of the first line, and its foot sits on the third line.
- **Small capitals.** The rest of the first line is set in small capitals: capital letters at the height of small letters.
- **No indent.** The first paragraph of a chapter starts flush against the left margin, without an indent.

If the first paragraph is short, the next paragraph may begin beside the drop cap, or just below it. A paragraph that starts on any of the first four lines (the three lines beside the drop cap and the one line under it) is also set without an indent, so nothing collides with the large letter. Indents begin again from the fifth line.

Novel Preview measures where every line falls in the window. If you make the window wider or narrower, it measures again.

---

## Scene breaks

To mark a break between two scenes inside a chapter, write three asterisks on a line of their own, with an empty line above and below:

```
* * *
```

or

```
***
```

In the Preview, this becomes three small asterisks in the middle of the page, with space around them. The paragraph after a scene break starts without an indent, as it does in a book.

---

## The body text

Every paragraph of your novel is set with care:

- **Justified.** Each line reaches both the left and the right margin, as in a printed book.
- **Hyphenated.** Long words are broken at the end of a line where needed, following the rules of British English, so the spaces between words stay even.
- **Old-style figures.** Numbers such as 1984 or 2026 sit inside the line like small letters, instead of standing tall like capitals. (This needs a font that has them. See [Fonts](#fonts).)
- **Ligatures and kerning.** Letter pairs such as *fi* and *fl* are joined, and the space between letters is adjusted by the font itself.
- **Italic and bold.** Text between underscores (`_like this_`) or single asterisks (`*like this*`) appears in italic. Text between double asterisks (`**like this**`) appears in bold. Quotations that start with `>` are set in from the margin, with a thin rule beside them.

---

## Counting words and characters

Whenever a Markdown file is open, two counts appear at the bottom right of the window:

```
55,690 Words   278,715 Characters
```

The number of words is in green. The number of characters is in blue. The two colours come from your colour theme, so they always suit it. The counts change as you type.

### Counting a passage

Select some text: a sentence, a paragraph, a whole chapter. The bottom of the window then shows the count of your selection beside the count of the whole file:

```
120 of 55,690 Words   640 of 278,715 Characters
```

### All the figures

Rest the mouse pointer on either count. A small box opens with every figure, for your selection (if there is one) and for the whole file:

- **Words**
- **Characters (with spaces)**
- **Characters (no spaces)**
- **Lines**: the lines that have something on them. Empty lines are not counted. If you write one paragraph to a line, this is the number of paragraphs in your manuscript.

### How words are counted

A word is anything between two spaces that has at least one letter or one digit in it. This is how Microsoft Word counts words, so your count will match what a publisher or an agent sees in Word.

- `o'clock` is one word.
- `well-known` is one word.
- `1984` is one word.
- A dash standing on its own between two spaces (` — `) is not a word.
- A Markdown heading mark (`#`) is not a word.

### How characters are counted

Every letter, digit, punctuation mark and space is one character. Letters with accents, such as *é* or *ż*, are one character each. Letters from other alphabets, such as Arabic or Persian, are counted correctly too.

Some things are not counted, because they never appear on a printed page:

- the end of a line,
- the heading mark `#` at the start of a heading,
- the mark `>` at the start of a quotation,
- the asterisks and underscores that mark *italic* and **bold** text (`*`, `_`).

### Hiding the counts

If you do not want to see the counts for a while, right-click on an empty part of the bar at the bottom of the window. A list appears. Untick the four items whose names begin with **Novel Preview**. To bring them back, tick them again.

### Speed

The count is fast. Even a very long manuscript of 240,000 words is counted in about three hundredths of a second, so you will not feel it while you type.

---

## What Novel Preview never does

- It never changes, saves, renames or moves your manuscript. Every paragraph, heading and drop cap you see exists only in the Preview.
- It never sends your text anywhere. Everything happens on your own computer.
- It never touches files that are not Markdown files. In other files, the word count does not appear.

---

## Fonts

The Preview uses **Minion 3** if it is installed on your computer. Minion 3 has true small capitals and old-style figures, so it shows everything Novel Preview can do.

If Minion 3 is not installed, the Preview uses **Georgia**, which comes with every Mac and every Windows computer. Everything still works, but small capitals and old-style figures may look simpler, because Georgia has fewer of these features.

---

## Good to know

- **The Preview is one long page.** A printed book has separate pages; the Preview does not. A part opening is shown with a large space above and below it, instead of on a page of its own.
- **Only Markdown files.** Novel Preview works with files whose names end in `.md`.
- **Your colour theme decides the colours.** The Preview follows the colours of your Visual Studio Code theme: light text on a dark background in a dark theme, dark text on a light background in a light theme.

---

## Licence

MIT
