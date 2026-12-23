import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProjectDetailPage from './pages/ProjectDetailPage';

export default function App() {
  const [lang, setLang] = useState('fr');
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 bg-grid-light dark:bg-grid-dark transition-colors duration-300">
        <Navbar lang={lang} setLang={setLang} theme={theme} toggleTheme={toggleTheme} />
        <Routes>
          <Route path="/" element={<HomePage lang={lang} />} />
          <Route path="/projects/:slug" element={<ProjectDetailPage lang={lang} />} />
        </Routes>
        <Footer lang={lang} setLang={setLang} />
      </div>
    </BrowserRouter>
  );
}
