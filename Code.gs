// e.g. ${Fe^{2+}_{x}O_{y}^{2-}}$
const FORMULA_REGEX = '\\$\\{.+?\\}\\$';
const SUBSCRIPT_REGEX = /_{.+?}/;
const SUPERSCRIPT_REGEX = /\^{.+?}/;

function init() {
  DocumentApp.getUi().createMenu("Chemical Formula Formatter").addItem("Format chemical formulas", "formatChemicalFormulas").addToUi();
}

function formatChemicalFormulas() {
  let body = DocumentApp.getActiveDocument().getBody();

  // Match each formula
  let formulaRange = body.findText(FORMULA_REGEX);
  let formulaMatches = [];
  while (formulaRange != null) {
    formulaMatches.push(formulaRange);
    formulaRange = body.findText(FORMULA_REGEX, formulaRange);
  }

  for (let i = formulaMatches.length - 1; i >= 0; i -= 1) {
    let formulaStart = formulaMatches[i].getStartOffset();
    let formulaEnd = formulaMatches[i].getEndOffsetInclusive();
    let formulaText = formulaMatches[i].getElement().asText();

    // Remove ${}$
    formulaText.deleteText(formulaStart, formulaStart + 1);
    formulaEnd -= 2;
    formulaText.deleteText(formulaEnd - 1, formulaEnd);
    let formula = formulaText.getText().substring(formulaStart, formulaEnd);
    console.log(formula);

    // Match each subscript
    let subscript = formula.match(SUBSCRIPT_REGEX);
    while (subscript != null) {
      let subscriptStart = formulaStart + subscript.index;
      let subscriptEnd = formulaStart + subscript.index + subscript[0].length - 1;

      formulaText.setTextAlignment(subscriptStart, subscriptEnd, DocumentApp.TextAlignment.SUBSCRIPT);
      // Remove _{}
      formulaText.deleteText(subscriptStart, subscriptStart + 1);
      formulaText.deleteText(subscriptEnd - 2, subscriptEnd - 2);

      formulaEnd -= 3;
      formula = formulaText.getText().substring(formulaStart, formulaEnd);
      subscript = formula.match(SUBSCRIPT_REGEX);
    }

    // Match each superscript
    let superscript = formula.match(SUPERSCRIPT_REGEX);
    while (superscript != null) {
      let superscriptStart = formulaStart + superscript.index;
      let superscriptEnd = formulaStart + superscript.index + superscript[0].length - 1;

      formulaText.setTextAlignment(superscriptStart, superscriptEnd, DocumentApp.TextAlignment.SUPERSCRIPT);
      // Remove ^{}
      formulaText.deleteText(superscriptStart, superscriptStart + 1);
      formulaText.deleteText(superscriptEnd - 2, superscriptEnd - 2);

      formulaEnd -= 3;
      formula = formulaText.getText().substring(formulaStart, formulaEnd);
      superscript = formula.match(SUPERSCRIPT_REGEX);
    }

    // Match each superscript
    /*let superscriptRange = bodyText.editAsText().findText('\\^\\{.+?\\}');
    while (superscriptRange != null) {
      let superscriptStart = superscriptRange.getStartOffset();
      let superscriptEnd = superscriptRange.getEndOffsetInclusive();
      
      bodyText.setTextAlignment(superscriptStart, superscriptEnd, DocumentApp.TextAlignment.SUPERSCRIPT);
      // Remove ^{}
      bodyText.deleteText(superscriptStart, superscriptStart + 1);
      bodyText.deleteText(superscriptEnd - 2, superscriptEnd - 2);

      superscriptRange = bodyText.editAsText().findText('\\^\\{.+?\\}');
    }*/
  }
}
