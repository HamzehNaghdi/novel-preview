# Changelog

All notable changes to this project will be documented in this file.

## 1.2.2

### Changed

- The source code now lives at github.com/HamzehNaghdi/novel-preview.

## 1.2.1

### Changed

- Listed in the Visualization category as well as Other.
- README: the speed note now describes 240,000 words as a very long manuscript, not a typical novel.

## 1.2.0

### Added

- Book typography for part and chapter openings: lines such as "Part One", "Chapter 1" or "Chapter 12: A Title" are set as centred openings, with or without a Markdown heading mark.
- Drop cap, three lines deep, and small-capital first line for the first paragraph of a chapter. Paragraphs that start beside or directly beneath the drop cap are set without an indent.
- Justified, hyphenated body text in British English, with old-style figures.
- Scene breaks (`***` or `* * *`) set as a centred ornament.

### Changed

- Font order: Georgia now comes before SF Arabic Rounded, so Latin text falls back to Georgia when Minion 3 is missing, and Arabic and Persian text still use SF Arabic Rounded.
- README rewritten in full, with examples for every feature.
- Status bar counter reads "308 Words  1,674 Characters", with the word count in green and the character count in blue, taken from the colour theme.

## 1.1.2

### Changed

- The counter is listed as "Novel Preview: Word Count" in the status bar menu.
- Marketplace description and keywords now mention the word and character count.

## 1.1.1

### Fixed

- Underscore emphasis markers (`_word_`) are no longer counted as characters.

## 1.1.0

### Added

- Status bar counter for Markdown files: words and characters for the whole file.
- Counts for the current selection, shown against the file total.
- Tooltip with words, characters with and without spaces, and non-empty lines.
- Markdown markers (heading hashes, blockquote markers, asterisks) are not counted as characters.

## 1.0.0

### Added

- Initial release.
- Preview each physical Markdown line as a separate paragraph.
- Preserve the original manuscript without modifying the source file.
- Support standard Markdown formatting.
- Designed for novel writing and manuscript editing.
