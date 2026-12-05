import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { NotFound } from './components/NotFound';
import { Home } from './pages/Home';

export function App() {
  const [pathname, setPathname] = useState(() => window.location.pathname);

  const isKnownRoute = pathname === '/' || pathname === '/index.html';

  const handleBackHome = () => {
    window.history.pushState({}, '', '/');
    setPathname('/');
  };

  return (
    <MotionConfig reducedMotion="user">
      {isKnownRoute ? <Home /> : <NotFound onBackHome={handleBackHome} />}
    </MotionConfig>
  );
}

export default App;
