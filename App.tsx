
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/Login';
import RegisterPage from './pages/Register';
import HomePage from './pages/Home';
import LyricsPage from './pages/Lyrics';
import FavoritesPage from './pages/Favorites';
import FolderDetailPage from './pages/FolderDetail';
import CreditsPage from './pages/Credits';

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="max-w-[430px] mx-auto min-h-screen bg-background-light dark:bg-background-dark shadow-2xl relative overflow-hidden">
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/hymn/:id" element={<LyricsPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/folder/:id" element={<FolderDetailPage />} />
          <Route path="/credits" element={<CreditsPage />} />
          <Route path="/" element={<Navigate to="/login" replace />} />
        </Routes>
      </div>
    </HashRouter>
  );
};

export default App;
