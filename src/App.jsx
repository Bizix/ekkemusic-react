import React from 'react';
import './App.css';
import { Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import Home from './components/Home';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Music from './components/Music';
import NotFound from './components/NotFound';
import Videos from './components/Videos';
import Shows from './components/Shows';
import Press from './components/Press';
import ScrollManager from './components/ScrollManager';
import './styles/index.css';

function App() {
  return (
    <div className="app-shell">
      <ScrollManager />
      <Header />
      <main className="page-shell">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/music" element={<Music />} />
          <Route path="/videos" element={<Videos />} />
          <Route path="/shows" element={<Shows />} />
          <Route path="/press" element={<Press />} />
          <Route path="/about" element={<Press />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
