import React, { useState } from 'react';
import './App.css';
import { createBooking } from './api/bookingService';


function App() {
  const [activeTab, setActiveTab] = useState('home');

  const [name, setName] = useState('');
const [destination, setDestination] = useState('');
const [date, setDate] = useState('');
const [travelers, setTravelers] = useState('');

const handleSubmit = async () => {
  try {
    await createBooking({ name, destination, date, travelers });
    alert('Booking successful');
    // Optionally clear form:
    setName('');
    setDestination('');
    setDate('');
    setTravelers('1 Person');
  } catch (error) {
    console.error(error);
    alert('Booking failed');
  }
};

  return (
    <div className="App">
      {/* Header */}
      <header className="header">
        <h2>🌍 Travel Explorer</h2>
        <nav className="nav">
          <button onClick={() => setActiveTab('home')}>Home</button>
          <button onClick={() => setActiveTab('search')}>Search</button>
          <button onClick={() => setActiveTab('book')}>Booking</button>
          <button onClick={() => setActiveTab('about')}>About</button>
        </nav>
      </header>

      {/* Tabs */}
      <div className="tabs">
        {activeTab === 'home' && (
          <section className="tab home">
            <div className="hero">
              <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e" alt="Beach" />
              <div className="hero-text">Find Your Next Adventure 🌄</div>
            </div>
          </section>
        )}

        {activeTab === 'search' && (
          <section className="tab">
            <h2>🔍 Search Destinations</h2>
            <div className="search-box">
              <input type="text" placeholder="Enter destination..." />
              <input type="date" />
              <select>
                <option value="">Select Type</option>
                <option value="beach">Beach</option>
                <option value="mountain">Mountain</option>
                <option value="city">City</option>
              </select>
              <button>Search</button>
            </div>
          </section>
        )}

        {activeTab === 'book' && (
          <section className="tab">
            <h2>📝 Book Your Trip</h2>
            <div className="booking-form">
              <input type="text" placeholder="Full Name" value={name} onChange={(e)=> setName(e.target.value)} />
              <input type="email" placeholder="Email" value={destination} onChange={(e) => setDestination(e.target.value)}/>
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)}/>
              <select 
                value={travelers}
                onChange={(e) => setTravelers(e.target.value)}
              >
                <option value="1 Person">1 Person</option>
                <option value="2 Person">2 People</option>
                <option value="Family Pack">Family Pack</option>
              </select>
              <button onClick={handleSubmit}>Confirm Booking</button>
            </div>
          </section>
        )}

        {activeTab === 'about' && (
          <section className="tab">
            <h2>About Us</h2>
            <p>We help you explore the world with simple booking and discovery tools. Travel is just a few clicks away.</p>
            <img
              src="https://images.unsplash.com/photo-1502920917128-1aa500764ce2"
              alt="About"
              style={{ width: '100%', borderRadius: '10px', marginTop: '1rem' }}
            />
          </section>
        )}
      </div>

      <footer className="footer">
        &copy; 2025 Travel Explorer | All rights reserved.
      </footer>
    </div>
  );
}

export default App;
