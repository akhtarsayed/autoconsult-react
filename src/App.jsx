import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Services from './pages/Services';
import About from './pages/About';
import Cases from './pages/Cases';
import Contact from './pages/Contact';

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Layout />}>
                    <Route index element={<Home />} />
                    <Route path="services.html" element={<Services />} /> {/* Keep .html for compatibility or redirect? Better to use clean paths but for now map 1:1 */}
                    <Route path="services" element={<Services />} />
                    <Route path="about.html" element={<About />} />
                    <Route path="about" element={<About />} />
                    <Route path="cases.html" element={<Cases />} />
                    <Route path="cases" element={<Cases />} />
                    <Route path="contact.html" element={<Contact />} />
                    <Route path="contact" element={<Contact />} />
                </Route>
            </Routes>
        </Router>
    );
}

export default App;
