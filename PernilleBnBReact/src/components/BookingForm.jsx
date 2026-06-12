import React from 'react';

function BookingForm({ 
  rooms, 
  roomId, 
  setRoomId, 
  bookingDate, 
  setBookingDate, 
  handleSubmit, 
  editingId, 
  cancelEdit 
}) {
  
  // Group rooms by their type dynamically
  const singleRooms = rooms.filter(r => r.roomType?.toLowerCase() === 'single');
  const doubleRooms = rooms.filter(r => r.roomType?.toLowerCase() === 'double');
  const suiteRooms = rooms.filter(r => r.roomType?.toLowerCase() === 'suite');
  const premiumsuiteRooms = rooms.filter(r => r.roomType?.toLowerCase() === 'premiumsuite');

  return (
    <form onSubmit={handleSubmit} style={formStyle}>
      <h3>{editingId ? "✏️ Edit Booking Details" : "➕ Register New Guest Arrival"}</h3>
      
      <div>
        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
          Select Assigned Room Category:
        </label>
        <select 
          value={roomId} 
          onChange={(e) => setRoomId(e.target.value)} 
          required 
          style={inputStyle}
        >
          <option value="">-- Choose an Available Room --</option>
          
          {singleRooms.length > 0 && (
            <optgroup label="🛏️ Single Rooms">
              {singleRooms.map(r => (
                <option key={r.id} value={r.id}>
                  Room {r.roomNumber} — ({r.pricePerNight} kr/night)
                </option>
              ))}
            </optgroup>
          )}

          {doubleRooms.length > 0 && (
            <optgroup label="👥 Double Rooms">
              {doubleRooms.map(r => (
                <option key={r.id} value={r.id}>
                  Room {r.roomNumber} — ({r.pricePerNight} kr/night)
                </option>
              ))}
            </optgroup>
          )}

          {suiteRooms.length > 0 && (
            <optgroup label="💼 Suites">
              {suiteRooms.map(r => (
                <option key={r.id} value={r.id}>
                  Room {r.roomNumber} — ({r.pricePerNight} kr/night)
                </option>
              ))}
            </optgroup>
          )}

          {premiumsuiteRooms.length > 0 && (
            <optgroup label="✨ Premium Suites">
              {premiumsuiteRooms.map(r => (
                <option key={r.id} value={r.id}>
                  Room {r.roomNumber} — ({r.pricePerNight} kr/night)
                </option>
              ))}
            </optgroup>
          )}
        </select>
      </div>

      <div>
        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
          Booking Date & Time:
        </label>
        <input 
          type="datetime-local" 
          value={bookingDate} 
          onChange={(e) => setBookingDate(e.target.value)} 
          required 
          style={inputStyle}
        />
      </div>

      <div style={{ display: 'flex', gap: '10px', marginTop: '5px' }}>
        <button type="submit" style={submitBtnStyle}>
          {editingId ? "Update Booking" : "Confirm Booking"}
        </button>
        {editingId && (
          <button type="button" onClick={cancelEdit} style={cancelBtnStyle}>
            Cancel Edit
          </button>
        )}
      </div>
    </form>
  );
}

// Simple internal styles
const formStyle = { display: 'flex', flexDirection: 'column', gap: '15px', padding: '20px', border: '1px solid #ddd', borderRadius: '8px', backgroundColor: '#fcfcfc', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' };
const inputStyle = { width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc', fontSize: '14px' };
const submitBtnStyle = { padding: '10px 15px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' };
const cancelBtnStyle = { padding: '10px 15px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' };

export default BookingForm;