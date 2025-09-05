/**
 * Custom CSS styles for printable documents
 */
export const printStyles = `
body {
  font-family: 'Roboto', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Helvetica Neue', Arial, sans-serif;
}
.print-page {
  width: 210mm;
  position: relative;
}

/* Logo styles */
.print-page::before {
  content: "";
  display: block;
  background-image: url('/FEfi_logo.svg');
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center left;
  height: 10mm;
  width: 100%;
  position: absolute;
  margin-bottom: 5mm;
}

body::after {
  content: "";
  position: absolute;
  display: block;
  top: 0;
  left: 0;
  width: 100%;
  height: 150mm;
  background-image: url("/bluebg.png");
  background-size: 140% auto;
  background-repeat: no-repeat;
  background-position: 0cm -13cm;
  z-index: 1;
}

.MuiPaper-root.MuiPaper-elevation.MuiPaper-rounded.MuiPaper-elevation3.print-content-wrapper {
  margin: 0;
  box-shadow: none;
  padding: 0;
  width: 190mm;
  height: unset;
  background: none;
}
@media print {
  @page{
    size: A4;
    margin: 10mm;
  }
  .page-break {
    break-before: page;
    margin: 0;
    border: none;
  }
  .edit-icon{
    display: none;
  }
}
`;
