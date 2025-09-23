import { GameProvider, useGameState } from './components/GameState';
import { MainMenuEnhanced } from './MainMenuEnhanced';
import { CharacterCreation } from './components/CharacterCreation';
import { Interview } from './components/Interview';
import { OfferLetter } from './components/OfferLetter';
import { Orientation } from './components/Orientation';
import { Gameplay } from './components/Gameplay';
import { Dashboard } from './components/Dashboard';
import { EnhancedAudioProvider } from './components/EnhancedAudioSystem';
import { AccessibilityProvider, SkipNavigation } from './components/AccessibilitySystem';
import { GameBalanceProvider } from './components/GameBalanceSystem';
import './styles/animations.css';
import './styles/accessibility.css';

function GameContent() {
  const { phase } = useGameState();

  switch (phase) {
    case 'menu':
      return <MainMenuEnhanced />;
    case 'character':
      return <CharacterCreation />;
    case 'interview':
      return <Interview />;
    case 'offer':
      return <OfferLetter />;
    case 'orientation':
      return <Orientation />;
    case 'gameplay':
      return <Gameplay />;
    case 'dashboard':
      return <Dashboard />;
    default:
      return <MainMenu />;
  }
}

export default function App() {
  return (
    <AccessibilityProvider>
      <EnhancedAudioProvider>
        <GameBalanceProvider>
          <GameProvider>
            <SkipNavigation />
            <div id="main-content" className="size-full" tabIndex={-1}>
              <GameContent />
            </div>
          </GameProvider>
        </GameBalanceProvider>
      </EnhancedAudioProvider>
    </AccessibilityProvider>
  );
}