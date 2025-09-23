import { GameProvider, useGameState } from './components/GameState';
import { MainMenu } from './components/MainMenu';
import { CharacterCreation } from './components/CharacterCreation';
import { Interview } from './components/Interview';
import { OfferLetter } from './components/OfferLetter';
import { Orientation } from './components/Orientation';
import { Gameplay } from './components/Gameplay';
import { Dashboard } from './components/Dashboard';

function GameContent() {
  const { phase } = useGameState();

  switch (phase) {
    case 'menu':
      return <MainMenu />;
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
    <GameProvider>
      <div className="size-full">
        <GameContent />
      </div>
    </GameProvider>
  );
}