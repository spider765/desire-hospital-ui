import './App.css';
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Header from "./essentials/Header";
import Footer from "./essentials/Footer";
import Home from "./components/Home";
import Services from "./components/Services";
import Contact from "./components/Contact_us";
import Doctors from "./components/Doctors";
import Book from "./components/Book_appointment";
import About from "./components/About";
import Servicesform from "./components/Servicesform";
import Doctorsform from "./components/Doctorsform";

function App() {
    return (
        <Router>
            <Header />
            <div className="background">
                <Routes>
                    {/* Public routes */}
                    <Route path="/" element={<Home />} />
                    <Route path="/home" element={<Navigate to="/" replace />} />
                    <Route path="/services" element={<Services />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/doctors" element={<Doctors />} />
                    <Route path="/book" element={<Book />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/servicesform" element={<Servicesform />} />
                    <Route path="/doctorsform" element={<Doctorsform />} />
                </Routes>
            </div>
            <Footer />
        </Router>
    );
}

export default App;