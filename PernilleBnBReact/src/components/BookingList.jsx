import React from 'react';

function BookingList({ bookings, startEdit, handleDelete }) {
  return (
    <div style={{ marginTop: '20px' }}>
      <h3>Current System Bookings Overview</h3>
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
        <thead>
          <tr style={{ backgroundColor: '#f1f1f1' }}>
            <th style={thStyle}>ID</th>
            <th style={thStyle}>Assigned Room</th>
            <th style={thStyle}>Category</th>
            <th style={thStyle}>Date & Time</th>
            <th style={thStyle}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {bookings.length === 0 ? (
            <tr>
              <td colSpan="5" style={{ padding: '15px', textAlign: 'center', color: '#666' }}>
                No active bookings found in the database.
              </td>
            </tr>
          ) : (
            bookings.map((b) => (
              <tr key={b.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={tdStyle}>{b.id}</td>
                <td style={tdStyle}>
                  {b.room ? `Room ${b.room.roomNumber}` : `Room ID Reference: ${b.roomId}`}
                </td>
                <td style={tdStyle}>
                  {b.room ? <span style={badgeStyle(b.room.roomType)}>{b.room.roomType}</span> : 'N/A'}
                </td>
                <td style={tdStyle}>{new Date(b.bookingDate).toLocaleString()}</td>
                <td style={{ padding: '10px', display: 'flex', gap: '5px' }}>
                  <button onClick={() => startEdit(b)} style={editBtnStyle}>Change</button>
                  <button onClick={() => handleDelete(b.id)} style={deleteBtnStyle}>Cancel</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

const thStyle = { padding: '12px 10px', borderBottom: '2px solid #ddd', fontWeight: 'bold' };
const tdStyle = { padding: '12px 10px' };
const editBtnStyle = { padding: '5px 10px', backgroundColor: '#ffc107', border: 'none', borderRadius: '3px', cursor: 'pointer' };
const deleteBtnStyle = { padding: '5px 10px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '3px', cursor: 'pointer' };

const badgeStyle = (type) => {
  let bgColor = '#e2e3e5';
  let color = '#383d41';
  if (type?.toLowerCase() === 'suite') { bgColor = '#fff3cd'; color = '#856404'; }
  if (type?.toLowerCase() === 'double') { bgColor = '#cce5ff'; color = '#004085'; }
  return { padding: '3px 8px', borderRadius: '12px', fontSize: '12px', fontWeight: 'bold', backgroundColor: bgColor, color: color };
};

export default BookingList;