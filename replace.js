const fs = require('fs');
let code = fs.readFileSync('src/layouts/Layout.astro', 'utf8');

// Add imports
code = code.replace(
  'import Form from "../components/Form.astro";', 
  'import Form from "../components/Form.astro";\nimport PrivacyModal from "../components/modals/PrivacyModal.astro";\nimport TermsModal from "../components/modals/TermsModal.astro";\nimport SuccessModal from "../components/modals/SuccessModal.astro";'
);

// Replace popup inside main
code = code.replace(
  /<!-- POPUP DE GRACIAS -->\s*<div id="successPopup"[\s\S]*?<\/button>\s*<\/div>\s*<\/div>/,
  '<SuccessModal />'
);

// Replace Modals after Footer
const footerIdx = code.indexOf('<Footer />');
if (footerIdx !== -1) {
  const scriptIdx = code.indexOf('<script>', footerIdx);
  if (scriptIdx !== -1) {
    const before = code.substring(0, footerIdx + 10);
    const after = code.substring(scriptIdx);
    code = before + '\n\t<PrivacyModal />\n\t<TermsModal />\n\n' + after;
  }
}

fs.writeFileSync('src/layouts/Layout.astro', code);
