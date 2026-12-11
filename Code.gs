// e.g. ${Fe^{2+}_{x}O_{y}^{2-}}$
const FORMULA_REGEX = '\\$\\{.+?\\}\\$';
const SUBSCRIPT_REGEX = /_{.+?}/;
const SUPERSCRIPT_REGEX = /\^{.+?}/;
const FORMULA_MARKERS_HALF_LENGTH = 2;
const SSCRIPT_MARKERS_LENGTH = 3;

function init() {
  DocumentApp
  .getUi()
  .createMenu("Chemical Formula Formatter")
  .addItem("Format chemical formulas", "formatChemicalFormulas")
  .addToUi();
}

function formatChemicalFormulas() {
  let body = DocumentApp.getActiveDocument().getBody();

  // Match each formula
  let formulaRange = body.findText(FORMULA_REGEX);
  let formulaMatch = [];
  while (formulaRange != null) {
    formulaMatch.push(formulaRange);
    formulaRange = body.findText(FORMULA_REGEX, formulaRange);
  }

  for (let i = formulaMatch.length - 1; i >= 0; i -= 1) {
    const formulaStart = formulaMatch[i].getStartOffset();
    let formulaEnd = formulaMatch[i].getEndOffsetInclusive();
    let formulaText = formulaMatch[i].getElement().asText();

    // Remove ${}$
    formulaText.deleteText(formulaStart, formulaStart + 1);
    formulaEnd -= FORMULA_MARKERS_HALF_LENGTH;
    formulaText.deleteText(formulaEnd - 1, formulaEnd);
    let formula = formulaText.getText().substring(formulaStart, formulaEnd);

    // Match each subscript
    let subscript = formula.match(SUBSCRIPT_REGEX);
    while (subscript != null) {
      const subscriptStart = formulaStart + subscript.index;
      const subscriptEnd = formulaStart + subscript.index + subscript[0].length - 1;

      formulaText.setTextAlignment(subscriptStart, subscriptEnd, DocumentApp.TextAlignment.SUBSCRIPT);
      // Remove _{}
      formulaText.deleteText(subscriptStart, subscriptStart + 1);
      formulaText.deleteText(subscriptEnd - 2, subscriptEnd - 2);

      formulaEnd -= SSCRIPT_MARKERS_LENGTH;
      formula = formulaText.getText().substring(formulaStart, formulaEnd);
      subscript = formula.match(SUBSCRIPT_REGEX);
    }

    // Match each superscript
    let superscript = formula.match(SUPERSCRIPT_REGEX);
    while (superscript != null) {
      const superscriptStart = formulaStart + superscript.index;
      const superscriptEnd = formulaStart + superscript.index + superscript[0].length - 1;

      formulaText.setTextAlignment(superscriptStart, superscriptEnd, DocumentApp.TextAlignment.SUPERSCRIPT);
      // Remove ^{}
      formulaText.deleteText(superscriptStart, superscriptStart + 1);
      formulaText.deleteText(superscriptEnd - 2, superscriptEnd - 2);

      formulaEnd -= SSCRIPT_MARKERS_LENGTH;
      formula = formulaText.getText().substring(formulaStart, formulaEnd);
      superscript = formula.match(SUPERSCRIPT_REGEX);
    }
  }
}
