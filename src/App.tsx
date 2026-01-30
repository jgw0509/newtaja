import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { LevelSelect } from './pages/LevelSelect';
import { Practice } from './pages/Practice';
import { GameMode } from './pages/GameMode';

function App() {
  return (
    <Router>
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

