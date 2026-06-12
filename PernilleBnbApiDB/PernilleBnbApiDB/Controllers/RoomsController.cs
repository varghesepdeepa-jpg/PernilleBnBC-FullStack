using Microsoft.AspNetCore.Mvc;
using PernilleBnbApiDB.Data;
using PernilleBnbApiDB.Models;
using Microsoft.EntityFrameworkCore;

namespace PernilleBnbApiDB.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class RoomsController : ControllerBase
    {
        private readonly BnBDbContext _context;

        public RoomsController(BnBDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Room>>> GetRooms()
        {
            return await _context.Rooms.ToListAsync();
        }
        [HttpPost]
        public async Task<ActionResult<Room>> PostRoom(Room room)
        {
            _context.Rooms.Add(room);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(GetRooms), new { id = room.Id }, room);
        }
    }
}
