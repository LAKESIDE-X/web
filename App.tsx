import React from 'react';
import '@radix-ui/themes/styles.css';
import { Theme } from '@radix-ui/themes';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Home from './src/pages/Home';
import Products from './src/pages/Products';
import Stores from './src/pages/Stores';
import Prescription from './src/pages/Prescription';
import Loyalty from './src/pages/Loyalty';
import Blog from './src/pages/Blog';
import Telehealth from './src/pages/Telehealth';
import About from './src/pages/About';
import Contact from './src/pages/Contact';
import NotFound from './src/pages/NotFound';

const App: React.FC = () => {
  return (
    <Theme appearance="inherit" radius="large" scaling="100%">
      <Router>
        <main className="min-h-screen font-sans">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/stores" element={<Stores />} />
            <Route path="/prescription" element={<Prescription />} />
            <Route path="/loyalty" element={<Loyalty />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/telehealth" element={<Telehealth />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <ToastContainer
            position="top-right"
            autoClose={3000}
            newestOnTop
            closeOnClick
            pauseOnHover
          />
        </main>
      </Router>
    </Theme>
  );
}

export default App;