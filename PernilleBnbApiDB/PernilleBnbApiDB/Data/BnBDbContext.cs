using Microsoft.EntityFrameworkCore;


namespace PernilleBnbApiDB.Data;

public class BnBDbContext : DbContext
{
    public BnBDbContext(DbContextOptions<BnBDbContext> options) : base(options)
    {
    }

    public DbSet<Models.Room> Rooms { get; set; }
    public DbSet<Models.Booking> Bookings { get; set; } 
}
