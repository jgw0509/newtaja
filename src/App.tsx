import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { LevelSelect } from './pages/LevelSelect';
import { Practice } from './pages/Practice';
import { GameMode } from './pages/GameMode';

import { useAchievements } from './features/gamification/hooks/useAchievements';
import { AchievementToast } from './features/gamification/components/AchievementToast';

function App() {
  const { newlyUnlocked, clearNewBadge } = useAchievements();

  return (
    <Router>
      <AchievementToast badge={newlyUnlocked} onClose={clearNewBadge} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/levels/:languageId" element={<LevelSelect />} />
        <Route path="/practice/:levelId" element={<Practice />} />
        <Route path="/game" element={<GameMode />} />
      </Routes>
    </Router>
  )
}

export default App

