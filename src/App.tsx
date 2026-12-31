import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { AcademyPage } from './pages/AcademyPage';
import { CollectionPage } from './pages/CollectionPage';
import { ProductPage } from './pages/ProductPage';
import { AboutPage, BagPage, BowsPage, InquirePage, NotFoundPage, PackagingPage, WorkshopPage } from './pages/InfoPages';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); }, [pathname]);
  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/collection" element={<CollectionPage />} />
        <Route path="/collection/:id" element={<ProductPage />} />
        <Route path="/academy" element={<AcademyPage />} />
        <Route path="/bows" element={<BowsPage />} />
        <Route path="/workshop" element={<WorkshopPage />} />
        <Route path="/packaging" element={<PackagingPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/inquire" element={<InquirePage />} />
        <Route path="/bag" element={<BagPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Router>
  );
}

export default App;
