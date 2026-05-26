import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import LandingPage from '@/pages/LandingPage';
import PackingLists from '@/pages/PackingLists';
import PackingListDetail from '@/pages/PackingListDetail';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/packing" element={<PackingLists />} />
        <Route path="/packing/:id" element={<PackingListDetail />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </Router>
  );
}

export default App;