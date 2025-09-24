import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import './App.css';
import { ThemeProvider } from './context/ThemeContext';
import BlogPage from './pages/Blog';
import BlogPostPage from './pages/BlogPost';
import HomePage from './pages/Home';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:folder/:slug" element={<BlogPostPage />} />
          </Routes>
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;