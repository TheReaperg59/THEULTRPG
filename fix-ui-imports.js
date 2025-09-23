import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Fix versioned imports in UI components
const uiDir = path.join(__dirname, 'ui');
const uiFiles = fs.readdirSync(uiDir).filter(file => file.endsWith('.tsx'));

const importFixes = [
  // Radix UI imports
  { from: /@radix-ui\/react-accordion@[\d.]+/g, to: '@radix-ui/react-accordion' },
  { from: /@radix-ui\/react-alert-dialog@[\d.]+/g, to: '@radix-ui/react-alert-dialog' },
  { from: /@radix-ui\/react-aspect-ratio@[\d.]+/g, to: '@radix-ui/react-aspect-ratio' },
  { from: /@radix-ui\/react-avatar@[\d.]+/g, to: '@radix-ui/react-avatar' },
  { from: /@radix-ui\/react-checkbox@[\d.]+/g, to: '@radix-ui/react-checkbox' },
  { from: /@radix-ui\/react-collapsible@[\d.]+/g, to: '@radix-ui/react-collapsible' },
  { from: /@radix-ui\/react-context-menu@[\d.]+/g, to: '@radix-ui/react-context-menu' },
  { from: /@radix-ui\/react-dialog@[\d.]+/g, to: '@radix-ui/react-dialog' },
  { from: /@radix-ui\/react-dropdown-menu@[\d.]+/g, to: '@radix-ui/react-dropdown-menu' },
  { from: /@radix-ui\/react-hover-card@[\d.]+/g, to: '@radix-ui/react-hover-card' },
  { from: /@radix-ui\/react-label@[\d.]+/g, to: '@radix-ui/react-label' },
  { from: /@radix-ui\/react-menubar@[\d.]+/g, to: '@radix-ui/react-menubar' },
  { from: /@radix-ui\/react-navigation-menu@[\d.]+/g, to: '@radix-ui/react-navigation-menu' },
  { from: /@radix-ui\/react-popover@[\d.]+/g, to: '@radix-ui/react-popover' },
  { from: /@radix-ui\/react-progress@[\d.]+/g, to: '@radix-ui/react-progress' },
  { from: /@radix-ui\/react-radio-group@[\d.]+/g, to: '@radix-ui/react-radio-group' },
  { from: /@radix-ui\/react-scroll-area@[\d.]+/g, to: '@radix-ui/react-scroll-area' },
  { from: /@radix-ui\/react-select@[\d.]+/g, to: '@radix-ui/react-select' },
  { from: /@radix-ui\/react-separator@[\d.]+/g, to: '@radix-ui/react-separator' },
  { from: /@radix-ui\/react-slider@[\d.]+/g, to: '@radix-ui/react-slider' },
  { from: /@radix-ui\/react-slot@[\d.]+/g, to: '@radix-ui/react-slot' },
  { from: /@radix-ui\/react-switch@[\d.]+/g, to: '@radix-ui/react-switch' },
  { from: /@radix-ui\/react-tabs@[\d.]+/g, to: '@radix-ui/react-tabs' },
  { from: /@radix-ui\/react-toggle@[\d.]+/g, to: '@radix-ui/react-toggle' },
  { from: /@radix-ui\/react-toggle-group@[\d.]+/g, to: '@radix-ui/react-toggle-group' },
  { from: /@radix-ui\/react-tooltip@[\d.]+/g, to: '@radix-ui/react-tooltip' },
  
  // Other library imports
  { from: /lucide-react@[\d.]+/g, to: 'lucide-react' },
  { from: /class-variance-authority@[\d.]+/g, to: 'class-variance-authority' },
  { from: /cmdk@[\d.]+/g, to: 'cmdk' },
  { from: /vaul@[\d.]+/g, to: 'vaul' },
  { from: /react-day-picker@[\d.]+/g, to: 'react-day-picker' },
  { from: /embla-carousel-react@[\d.]+/g, to: 'embla-carousel-react' },
  { from: /recharts@[\d.]+/g, to: 'recharts' },
  { from: /input-otp@[\d.]+/g, to: 'input-otp' },
  { from: /react-resizable-panels@[\d.]+/g, to: 'react-resizable-panels' },
  { from: /next-themes@[\d.]+/g, to: 'next-themes' },
  { from: /sonner@[\d.]+/g, to: 'sonner' },
  { from: /react-hook-form@[\d.]+/g, to: 'react-hook-form' }
];

uiFiles.forEach(file => {
  const filePath = path.join(uiDir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  let modified = false;
  
  importFixes.forEach(fix => {
    const newContent = content.replace(fix.from, fix.to);
    if (newContent !== content) {
      content = newContent;
      modified = true;
    }
  });
  
  if (modified) {
    fs.writeFileSync(filePath, content);
    console.log(`Fixed UI imports in: ${file}`);
  }
});

console.log('UI import fixing complete!');