import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Research } from './pages/Research';
import { Coursework } from './pages/Coursework';
import { Life } from './pages/Life';
import { Requests } from './pages/Requests';

const App: React.FC = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          
          {/* Research Section */}
          <Route path="research" element={<Research />} />
          <Route path="research/overview" element={<Research />} />
          <Route path="research/update" element={<Research />} />
          
          {/* AECT Ideas Sub-routes */}
          <Route path="research/ideas" element={<Research />} />
          <Route path="research/ideas/past" element={<Research />} />
          <Route path="research/ideas/2026" element={<Research />} />

          <Route path="coursework" element={<Coursework />} />
          <Route path="life" element={<Life />} />
          <Route path="requests" element={<Requests />} />
          
          {/* Catch all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  );
};

export default App;