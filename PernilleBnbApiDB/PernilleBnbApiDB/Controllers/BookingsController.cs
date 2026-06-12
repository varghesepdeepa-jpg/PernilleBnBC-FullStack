using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PernilleBnbApiDB.Data;
using PernilleBnbApiDB.DTO;
using PernilleBnbApiDB.Models;
using System.Diagnostics;

namespace PernilleBnbApiDB.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class BookingsController : ControllerBase
    {
        private readonly BnBDbContext _context;

        public BookingsController(BnBDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Booking>>> GetBookings()
        {
            return await _context.Bookings.Include(b => b.Room).ToListAsync();
        }

        [HttpPost]
        public async Task<ActionResult<Booking>> PostBooking(CreateBookingsDto dto)
        {
            // Check if the room is already taken for that date before creating a new row
            bool isAlreadyBooked = await _context.Bookings
                .AnyAsync(b => b.RoomId == dto.RoomId && b.BookingDate.Date == dto.BookingDate.Date);

            if (isAlreadyBooked)
            {
                return BadRequest("The room is already booked for the selected date.");
            }

            var booking = new Booking
            {
                RoomId = dto.RoomId,
                BookingDate = dto.BookingDate
            };

            _context.Bookings.Add(booking);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetBookings), new { id = booking.Id }, booking);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> PutBooking(int id, CreateBookingsDto dto)
        {
            var existingBooking = await _context.Bookings.FindAsync(id);
            if (existingBooking == null)
            {
                return NotFound("Booking not found");
            }

            // Compare just the calendar Dates (.Date)      
            bool isAlreadyBooked = await _context.Bookings
                .Where(b => b.Id != id) // Exclude the current booking
                .AnyAsync(b => b.RoomId == dto.RoomId && b.BookingDate.Date == dto.BookingDate.Date);

            //Stop the process if the room is taken!
            if (isAlreadyBooked)
            {
                return BadRequest("The room is already booked for the selected date.");
            }

            existingBooking.RoomId = dto.RoomId;
            existingBooking.BookingDate = dto.BookingDate;
            await _context.SaveChangesAsync();
            return NoContent();
        }
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteBooking(int id)
        {
            var booking = await _context.Bookings.FindAsync(id);
            if (booking == null)
            {
                return NotFound("Booking not found");
            }
            _context.Bookings.Remove(booking);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}

