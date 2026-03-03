import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import Home from './pages/Home';
import Wiki from './pages/Wiki';
import AI from './pages/AI';
import Tasks from './pages/Tasks';
import Transcription from './pages/Transcription';
import Admin from './pages/Admin';
import { ThemeProvider } from './context/ThemeContext';

function AppShell() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="app-shell">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="main-content">
        <Topbar onMenuClick={() => setSidebarOpen(o => !o)} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/wiki" element={<Wiki />} />
          <Route path="/ai" element={<AI />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/transcription" element={<Transcription />} />
          <Route path="/admin" element={<Admin />} />
          {/* 404 fallback */}
          <Route path="*" element={
            <div className="page" style={{ textAlign: 'center', paddingTop: 80 }}>
              <h1 style={{ fontSize: '4rem', color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>404</h1>
              <p>Page introuvable. <a href="/" style={{ color: 'var(--accent)' }}>Retour à l'accueil</a></p>
            </div>
          } />
        </Routes>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </ThemeProvider>
  );
}
