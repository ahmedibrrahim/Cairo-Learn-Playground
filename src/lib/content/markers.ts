// Special words that lesson writers use in the Markdown files. The renderer
// looks for them to draw boxes and panels. See content/CONTENT_FORMAT.md.
// Both languages are accepted in every file, so a mix-up never breaks a page.

/** "**Test it:** ..." — the step's check, shown as a highlighted box. */
export const TEST_IT_MARKERS = ["**Test it:**", "**جرّب:**"];

/** "**Tip:** ..." — shown as a small tip box. */
export const TIP_LABELS = ["Tip:", "نصيحة:"];

/** "## Hint" — each one starts a hint, shown closed until the learner asks (Design steps). */
export const HINT_HEADINGS = ["Hint", "تلميح"];

/** "## Not working?" — everything after it goes into a collapsible panel. */
export const NOT_WORKING_HEADINGS = ["Not working?", "لا يعمل؟"];
