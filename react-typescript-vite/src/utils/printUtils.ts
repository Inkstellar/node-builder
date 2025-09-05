import { printStyles } from './printStyles';
import { guidelines } from './Guidelines';
import { TypographyStyle } from '../store/typographySlice';

/**
 * Generates CSS styles from typography configuration for MUI classes
 * @param typographyStyles - Array of typography styles from Redux store
 * @returns CSS string with typography styles targeting MUI classes
 */
const generateTypographyCSS = (typographyStyles: TypographyStyle[]): string => {
  // Base MUI typography styles
  const baseStyles = `
    .MuiTypography-root {
      font-family: 'Roboto', 'Helvetica', 'Arial', sans-serif !important;
      line-height: 1.5 !important;
    }
  `;
  
  // Variant-specific styles
  const variantStyles = typographyStyles.map(style => `
    .MuiTypography-${style.variant} {
      font-size: ${style.fontSize}px !important;
      font-weight: ${style.fontWeight} !important;
      ${style.lineHeight ? `line-height: ${style.lineHeight} !important;` : ''}
      ${style.margin ? `margin: ${style.margin} !important;` : ''}
      ${style.padding ? `padding: ${style.padding} !important;` : ''}
    }
  `).join('\n');
  
  return baseStyles + variantStyles;
};

/**
 * Extracts all CSS from style and link elements in the document
 * @returns CSS string containing all styles from the document
 */
const extractAllStyles = (): string => {
  let cssText = '';
  
  // Extract all inline styles from <style> tags
  const styleTags = document.querySelectorAll('style');
  styleTags.forEach(tag => {
    cssText += tag.innerHTML + '\n';
  });
  
  // Extract styles from <link> elements with rel="stylesheet"
  const linkTags = document.querySelectorAll('link[rel="stylesheet"]');
  linkTags.forEach(element => {
    const link = element as HTMLLinkElement;
    const sheet = link.sheet;
    if (sheet) {
      try {
        // Try to access rules for same-origin stylesheets
        if (sheet.cssRules) {
          for (let j = 0; j < sheet.cssRules.length; j++) {
            cssText += sheet.cssRules[j].cssText + '\n';
          }
        }
      } catch (e) {
        // Cross-origin stylesheet, use @import
        console.warn('Cannot access stylesheet due to CORS:', link.href);
        cssText += `@import url('${link.href}');\n`;
      }
    } else {
      // If sheet is not available, use @import
      cssText += `@import url('${link.href}');\n`;
    }
  });
  
  return cssText;
};

/**
 * Utility function to print the content of a specified HTML element with custom styles
 * @param elementId - The ID of the HTML element to print
 * @param typographyStyles - Array of typography styles from Redux store
 */
export const printElementContent = (elementId: string, typographyStyles: TypographyStyle[]): void => {
  const content = document.getElementById(elementId);
  if (content) {
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      const typographyCSS = generateTypographyCSS(typographyStyles);
      const allStyles = extractAllStyles();
      printWindow.document.write(`
        <!DOCTYPE html>
        <html>
          <head>
            <title>Print Document</title>
            <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@mui/material@5.15.0/styles.css">
           
            <style>${guidelines}</style>
            <style>${allStyles}</style>
            <style>${typographyCSS}</style>
             <style>${printStyles}</style>
          </head>
          <body>
            <div class="print-page">
              ${content.innerHTML}
            </div>
          </body>
        </html>
      `);
      printWindow.document.close();
      printWindow.focus();
      // Wait for content to load before printing
      setTimeout(() => {
        printWindow.print();
        printWindow.close();
      }, 100);
    }
  }
};

/**
 * Utility function to download the HTML content of a specified element as a file
 * @param elementId - The ID of the HTML element to download
 * @param typographyStyles - Array of typography styles from Redux store
 * @param filename - The name of the file to download (default: 'document.html')
 */
export const downloadElementContent = (elementId: string, typographyStyles: TypographyStyle[], filename: string = 'document.html'): void => {
  const content = document.getElementById(elementId);
  if (content) {
    const typographyCSS = generateTypographyCSS(typographyStyles);
    const allStyles = extractAllStyles();
    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>${filename.replace('.html', '')}</title>
          <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@mui/material@5.15.0/styles.css">
          <style>${printStyles}</style>
          <style>${guidelines}</style>
          <style>${allStyles}</style>
          <style>${typographyCSS}</style>
        </head>
        <body>
          <div class="print-page">
            ${content.innerHTML}
          </div>
        </body>
      </html>
    `;

    // Create a Blob with the HTML content
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);

    // Create a download link and trigger the download
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();

    // Clean up
    setTimeout(() => {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 100);
  }
};
