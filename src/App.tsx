import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeaturedLuthier } from './components/FeaturedLuthier';
import { TactileExperience } from './components/TactileExperience';
import { SoundGallery } from './components/SoundGallery';
import { Craftsmanship } from './components/Craftsmanship';
import { TrialWorkflow } from './components/TrialWorkflow';
import { AcademyPage } from './pages/AcademyPage';
import { CollectionPage } from './pages/CollectionPage';
import { ProductPage } from './pages/ProductPage';

function HomePage() {
  return <ProductPage />;
}

function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="bg-white min-h-screen">
      <Navbar />
      <div className="flex items-center justify-center h-screen text-gray-300 font-serif text-2xl italic">
        {title} — Coming Soon
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/academy" element={<AcademyPage />} />
        <Route path="/collection" element={<CollectionPage />} />
        <Route path="/workshop" element={<PlaceholderPage title="The Workshop" />} />
        <Route path="/inquire" element={<PlaceholderPage title="Inquire" />} />
      </Routes>
    </Router>
  );
}

export default App;
