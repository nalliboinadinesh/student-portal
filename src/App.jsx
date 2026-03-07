import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import IntroScreen from './components/IntroScreen';
import PublicLayout from './components/PublicLayout';
import PublicHome from './pages/PublicHome';
import StudentVisualization from './pages/StudentVisualization';
import AboutCollege from './pages/AboutCollege';

function App() {
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    // Check if intro has been shown in this session
    const introShown = sessionStorage.getItem('introShown');
    if (introShown) {
      setShowIntro(false);
    }
  }, []);

  const handleIntroComplete = () => {
    setShowIntro(false);
    sessionStorage.setItem('introShown', 'true');
  };

  if (showIntro) {
    return <IntroScreen onComplete={handleIntroComplete} />;
  }

  return (
    <Router>
      <PublicLayout>
        <Routes>
          <Route path="/" element={<PublicHome />} />
          <Route path="/student/:pin" element={<StudentVisualization />} />
          <Route path="/about" element={<AboutCollege />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </PublicLayout>
    </Router>
  );
}

export default App;
