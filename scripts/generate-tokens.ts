import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { tokens, darkTokens } from '../src/tokens';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Helper to flatten object keys into CSS variable names
function flattenTokens(obj: any, prefix = 'md'): Record<string, string> {
  const result: Record<string, string> = {};

  for (const key in obj) {
    const value = obj[key];
    const newKey = `${prefix}-${key.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()}`;

    if (typeof value === 'object' && value !== null) {
      Object.assign(result, flattenTokens(value, newKey));
    } else {
      result[newKey] = value;
    }
  }

  return result;
}

function generateCss() {
  const flattenedLight = flattenTokens(tokens);
  const flattenedDark = flattenTokens(darkTokens);

  let cssContent = '@import "tailwindcss";\n\n@theme {\n';

  // Mapping System Colors to Tailwind Utilities
  // We only need to map the keys that exist in sys-color
  const sysColors = Object.keys(flattenedLight).filter(k => k.startsWith('md-sys-color-'));

  sysColors.forEach(key => {
    // md-sys-color-primary -> --color-primary
    const shortName = key.replace('md-sys-color-', '--color-');
    cssContent += `  ${shortName}: var(--${key});\n`;
  });

  cssContent += '}\n\n';

  // :root Block (Light Mode Default)
  cssContent += ':root {\n';
  Object.entries(flattenedLight).forEach(([key, value]) => {
    cssContent += `  --${key}: ${value};\n`;
  });
  cssContent += '}\n\n';

  // Dark Mode Block
  // We use @media (prefers-color-scheme: dark) AND a manual .dark class for flexibility
  const darkRules = Object.entries(flattenedDark).map(([key, value]) => {
    return `  --${key}: ${value};`;
  }).join('\n');

  cssContent += `@media (prefers-color-scheme: dark) {
  :root {
${darkRules}
  }
}

.dark {
${darkRules}
}
`;

  // Base Styles
  cssContent += `
body {
  margin: 0;
  min-width: 320px;
  min-height: 100vh;
  background-color: var(--md-sys-color-background);
  color: var(--md-sys-color-on-background);
  font-family: Roboto, system-ui, sans-serif;
}
`;

  const outputPath = path.resolve(__dirname, '../src/index.css');
  fs.writeFileSync(outputPath, cssContent);
  console.log(`✅ CSS variables generated at ${outputPath}`);
}

generateCss();
