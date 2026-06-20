import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar.js';
import MainPage from './components/MainPage/MainPage.js';
import RegisterPage from './components/RegisterPage/RegisterPage.js';
import LoginPage from './components/LoginPage/LoginPage.js';
import DetailsPage from './components/DetailsPage/DetailsPage.js';
import SearchPage from './components/SearchPage/SearchPage.js';

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/app" element={<MainPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/details/:id" element={<DetailsPage />} />
      </Routes>
      <footer className="site-footer">
        GiftLink — give it a second life. Built by Sahil Mansuri.
      </footer>
    </>
  );
}

export default App;
