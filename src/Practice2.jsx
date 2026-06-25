import React from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link
} from 'react-router-dom';
import './App.css';

function Practice2() {
  return (
    <Router>
      <nav>
        <Link to="/" className="font-bold text-blue-300 p-10 text-2xl">HOME</Link> 
        <Link to="/about" className="font-bold text-purple-300 text-2xl">ABOUT</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </Router>
  );
}

function Home() {
  return (
    <div>
      <h1>I AM HOME</h1>
    </div>
  );
}

function About() {
  return (
    <div>
      <h1>I AM ABOUT</h1>
    </div>
  );
}



export default Practice2;
