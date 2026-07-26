import React from 'react';
import { Route, Routes } from 'react-router-dom';

// Your actual custom page components
import Home from './pages/Home';
import Layout from './pages/Layout';
import Dashboard from './pages/Dashboard';
import Preview from './pages/Preview';
import ResumeBuilder from './pages/Resumebuilder'; // Note: Kept lowercase 'b' to match your current file explorer
import Login from './pages/Login'; // Corrected import from pages folder

const App = () => {
  return (
    <Routes>
      {/* Home page */}
      <Route path='/' element={<Home />} />

      {/* Nested Routing Layout */}
      <Route path='app' element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path='builder/:resumeId' element={<ResumeBuilder />} />
      </Route>

      {/* Other standalone routes */}
      <Route path='view/:resumeId' element={<Preview />} />
      <Route path='login' element={<Login />} />
    </Routes>
  );
};

export default App;