export const guidelines = `
/* A4 page dimensions and styling */
.a4-page {
  width: 210mm;
  /* min-height: 297mm; */
  margin: 0 auto;
  background: white;
  /* box-shadow: 0 0 10px rgba(0, 0, 0, 0.1); */
  box-sizing: border-box;
  position: relative;
}

/* Background image at the top of the first page */
.landingpage .background-header {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 297mm;
  /* Adjust height as needed */
  background-image: url("/bluebg.png");
  background-size: calc(100% + 2cm) auto;
  background-repeat: no-repeat;
  background-position: 0cm -10cm;
  z-index: 0;
}

.logo-landing-page {
  position: absolute;
  top: 1cm;
  left: 0cm;
  width: 18cm;
  height: 1.3cm;
  /* Adjust height as needed */
  background-image: url("/FEfi_logo.svg");
  background-size: 4cm auto;
  background-repeat: no-repeat;
  background-position: top left;
  z-index: 1;
  padding-top: 1.5cm;
  text-align: left;

}

/* Content container with padding to accommodate the background */
.content-container {
  position: relative;
  z-index: 2;
  padding: 0;
  margin: 0;
  padding: 0cm;
}

.landingpage .content-container {
  top: 3cm;
}

/* Footer styles */
.page-wrapper {
  position: relative;
  /* min-height: 297mm; */
  width: 210mm;
  /* margin: 0 auto; */
}



.page-number {
  display: inline-block;
  margin-left: auto;
}

.footer {
  font-size: 10pt;
  padding: 0.5cm 1cm;
}

.first-page {
  /* height: 297mm; */
  position: relative;
}

@media print {
  @page {
    margin: 1cm;
    size: A4 portrait;

    @top-left {
      content: "test";
      position: absolute;
      top:1cm;
      left: 1cm;
    }
  }


  .a4-page {
    width: 210mm;
    /* min-height: 287mm; */
    box-shadow: none;
    /* page-break-after: always; */
    /* break-after: always; */
  }

  .data-field {
    page-break-inside: avoid;
    break-inside: avoid;
  }

  .page-wrapper {
    position: relative;

    /* margin: 0.5cm 0; */
  }

  .content-container,
  .guidance-content,
  section {
    /* page-break-inside: avoid;
    break-inside: avoid; */
  }

  .field-details section {
    margin-top: 0;
  }



  /* Keep the page-number content visible in print mode */
  /* .second-page .page-number::after,
  .third-page .page-number::after,
  .fourth-page .page-number::after {
    display: inline-block;
  } */

  /* Ensure first page has no footer in print */

  .footer {}

  /* Prevent last page content from overflowing */
  .last-page {
    overflow: hidden;
  }

  .third-page {
    margin: 1cm 0 0 0;
    /* background-color: lightblue; */
  }
}

.last-page {
  /* page-break-before: always; */
  /* min-height: 297mm; */
  margin-bottom: 0;
  /* Add extra margin at the bottom to prevent overlap */
}

/* Basic content styling */
.guidance-template h1 {
  font-size: 56pt;
  margin-bottom: 16pt;
  line-height: 1;
  margin-top: 0;
  font-weight: 700;
  color:#253746;
}

.guidance-template h2 {
  font-size: 20pt;
  padding-top: 1cm;
  margin-top: 0;
  font-weight: 400;
  orphans: 0;
  widows: 0;
  color:#455e73;
}

.landingpage.guidance-template h2 {
  margin: 0;
}

.guidance-template p {
  font-size: 14px;
  line-height: 1.5;
  margin-bottom: 12px;
}

section.docs-availability {
  /* position: absolute;
  left: 1cm;
  right: 1cm;
  bottom: 0;
  top: auto; */
  display: flex;
  flex-direction: column;
  gap: 01mm;
  padding: 4cm 0cm 0.5cm 0cm;
  margin-bottom: 0.5cm;
  border-bottom: 1px solid rgba(158, 158, 158, 0.87);
}

.MuiChip-root {
  color: rgba(158, 158, 158, 0.87);

  .MuiSvgIcon-root {
    fill: rgba(158, 158, 158, 0.87);
  }
}

.MuiChip-root.chip-available {
  background-color: rgba(255, 255, 255, 1);
  color: #253746;

  .MuiSvgIcon-root {
    fill: #253746;
  }
}

.MuiChip-root.chip {
  background-color: rgba(255, 255, 255, 1);
}

.last-page {
  page-break-after: avoid;
  break-after: avoid;
}

section.new-fund-launch {
  /* page-break-before: always; */
}`;
