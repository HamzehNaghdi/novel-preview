"use strict";

/*
 * Runs inside Markdown Preview.
 *
 * A drop cap stands three lines deep. Any paragraph that starts beside
 * it (lines 1 to 3) or directly beneath it (line 4) is set without a
 * first-line indent; indents resume from line 5. Line positions depend
 * on the window width and the font, so they are measured, not guessed.
 */
(function () {
  const LINES_WITHOUT_INDENT = 4;
  let frame = 0;

  function apply() {
    document
      .querySelectorAll("p.np-after-cap")
      .forEach((paragraph) => paragraph.classList.remove("np-after-cap"));

    document.querySelectorAll("p.np-first").forEach((first) => {
      const lineHeight = parseFloat(getComputedStyle(first).lineHeight);

      if (!lineHeight) {
        return;
      }

      const limit =
        first.getBoundingClientRect().top +
        LINES_WITHOUT_INDENT * lineHeight -
        1;
      let next = first.nextElementSibling;

      while (
        next &&
        next.tagName === "P" &&
        next.getBoundingClientRect().top < limit
      ) {
        next.classList.add("np-after-cap");
        next = next.nextElementSibling;
      }
    });
  }

  function schedule() {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(apply);
  }

  window.addEventListener("load", schedule);
  window.addEventListener("resize", schedule);
  window.addEventListener("vscode.markdown.updateContent", schedule);

  if (document.fonts) {
    document.fonts.ready.then(schedule);
  }

  schedule();
})();
