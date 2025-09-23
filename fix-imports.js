import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// List of files to fix
const filesToFix = [
  'AchievementSystem.tsx',
  'AdvancedGameplayHUD.tsx',
  'AvatarSystem.tsx',
  'CareerProgressionSystem.tsx',
  'CharacterCreation.tsx',
  'Dashboard.tsx',
  'EventSystem.tsx',
  'GameInterface.tsx',
  'Gameplay.tsx',
  'GameSettings.tsx',
  'Interview.tsx',
  'LifeEvents.tsx',
  'MainMenu.tsx',
  'MiniGamesCollection.tsx',
  'OfferLetter.tsx',
  'Orientation.tsx',
  'OrientationMiniGames.tsx',
  'RelationshipNetwork.tsx',
  'SocialMediaSystem.tsx',
  'UltraAdvancedFeatures.tsx',
  'UltraGameEngine.tsx',
  'WeatherEconomicSystem.tsx'
];

// Common fixes
const fixes = [
  // Remove React import when not needed
  {
    pattern: /import React,?\s*{([^}]*)}\s*from\s*['"]react['"];?/g,
    replacement: (match, imports) => {
      const cleanImports = imports.replace(/\s*React\s*,?\s*/g, '').trim();
      if (cleanImports.startsWith(',')) {
        return `import {${cleanImports.substring(1)}} from 'react';`;
      } else if (cleanImports.endsWith(',')) {
        return `import {${cleanImports.slice(0, -1)}} from 'react';`;
      } else if (cleanImports) {
        return `import {${cleanImports}} from 'react';`;
      } else {
        return "// React import removed";
      }
    }
  },
  // Fix standalone React import
  {
    pattern: /import React from ['"]react['"];?\n/g,
    replacement: '// React import removed\n'
  }
];

function fixFile(filePath) {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;
    
    fixes.forEach(fix => {
      const newContent = content.replace(fix.pattern, fix.replacement);
      if (newContent !== content) {
        content = newContent;
        modified = true;
      }
    });
    
    if (modified) {
      fs.writeFileSync(filePath, content);
      console.log(`Fixed: ${filePath}`);
    }
  } catch (error) {
    console.log(`Error fixing ${filePath}:`, error.message);
  }
}

// Fix all files
filesToFix.forEach(file => {
  const filePath = path.join(__dirname, file);
  if (fs.existsSync(filePath)) {
    fixFile(filePath);
  }
});

console.log('Import fixing complete!');