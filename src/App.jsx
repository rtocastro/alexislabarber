// src/App.jsx

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Gallery from "./components/Gallery";
import BookingForm from "./components/BookingForm";
import Location from "./components/Location";
import Footer from "./components/Footer";

import "./App.css";

function App() {
  return (
    <div className="site-wrapper">
      <Navbar />

      <main>
        <Hero />
        <Services />
        <Gallery />
        <BookingForm />
        <Location />
      </main>

      <Footer />
    </div>
  );
}

export default App;