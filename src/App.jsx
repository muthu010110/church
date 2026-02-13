import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import Home from './pages/Home';
import About from './pages/About';
import MinistriesPage from './pages/MinistriesPage';
import Contact from './pages/Contact';
import ScrollToHash from './components/ScrollToHash';
import './styles/main.scss';

// Page wrapper component for transitions
const PageWrapper = ({ children }) => {
  const location = useLocation();

  return (
    <div className="page-content" key={location.pathname}>
      {children}
    </div>
  );
};

function AppContent() {
  return (
    <div className="app">
      <ScrollToHash />
      <Navbar />
      <PageWrapper>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/ministries" element={<MinistriesPage />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </PageWrapper>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
