import React, { useState, useEffect } from 'react';
import axios from 'axios';
import BookingForm from './components/BookingForm';
import BookingList from './components/BookingList';

const BOOKINGS_API = 'http://localhost:5007/api/Bookings';
const ROOMS_API = 'http://localhost:5007/api/Rooms';

function App() {
  const [bookings, setBookings] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [roomId, setRoomId] = useState('');
  const [bookingDate, setBookingDate] = useState('');
  const [editingId, setEditingId] = useState(null); 
  const [errorMessage, setErrorMessage] = useState('');

  const loadSystemData = async () => {
    try {
      const [bookingsRes, roomsRes] = await Promise.all([
        axios.get(BOOKINGS_API),
        axios.get(ROOMS_API)
      ]);
      setBookings(bookingsRes.data);
      setRooms(roomsRes.data);
      setErrorMessage('');
    } catch (error) {
      console.error("Data load failure:", error);
      setErrorMessage("Could not sync with the API database. Confirm your .NET project is running!");
    }
  };

  useEffect(() => {
    loadSystemData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      roomId: parseInt(roomId),
      bookingDate: new Date(bookingDate).toISOString()
    };

    try {
      if (editingId) {
        await axios.put(`${BOOKINGS_API}/${editingId}`, payload);
        setEditingId(null);
      } else {
        await axios.post(BOOKINGS_API, payload);
      }
      setRoomId('');
      setBookingDate('');
      loadSystemData();
    } catch (error) {
      setErrorMessage(error.response?.data || "An error occurred handling this booking.");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to cancel this booking record?")) {
      try {
        await axios.delete(`${BOOKINGS_API}/${id}`);
        loadSystemData();
      } catch (error) {
        console.error("Error deleting record:", error);
      }
    }
  };

  const startEdit = (booking) => {
    setEditingId(booking.id);
    setRoomId(booking.roomId);
    setBookingDate(booking.bookingDate.substring(0, 16)); 
  };

  const cancelEdit = () => {
    setEditingId(null);
    setRoomId('');
    setBookingDate('');
  };

  return (
    <div style={{ padding: '30px', fontFamily: 'system-ui, sans-serif', maxWidth: '900px', margin: '0 auto' }}>
      <header style={{ marginBottom: '25px', textAlign: 'center' }}>
        <h1 style={{ color: '#1a1a1a', margin: '0' }}>Pernille's Bed & Breakfast</h1>
        <p style={{ color: '#666', marginTop: '5px' }}>Reception & Administration Desk Terminal</p>
      </header>
      
      {errorMessage && (
        <div style={{ padding: '12px', backgroundColor: '#f8d7da', color: '#721c24', marginBottom: '20px', borderRadius: '6px', border: '1px solid #f5c6cb', fontWeight: '500' }}>
          ⚠️ {errorMessage}
        </div>
      )}

      <BookingForm 
        rooms={rooms}
        roomId={roomId}
        setRoomId={setRoomId}
        bookingDate={bookingDate}
        setBookingDate={setBookingDate}
        handleSubmit={handleSubmit}
        editingId={editingId}
        cancelEdit={cancelEdit}
      />

      <hr style={{ margin: '35px 0', border: '0', borderTop: '1px solid #eee' }} />

      <BookingList 
        bookings={bookings}
        startEdit={startEdit}
        handleDelete={handleDelete}
      />
    </div>
  );
}

export default App;