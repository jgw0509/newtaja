import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { LevelSelect } from './pages/LevelSelect';
import { Practice } from './pages/Practice';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/levels/:languageId" element={<LevelSelect />} />
        <Route path="/practice/:levelId" element={<Practice />} />
      </Routes>
    </Router>
  )
}

export default App
