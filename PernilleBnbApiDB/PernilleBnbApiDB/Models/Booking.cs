namespace PernilleBnbApiDB.Models
{
    public class Booking
    {
        public int Id { get; set; }
        public int RoomId { get; set; }
        public DateTime BookingDate { get; set; }
        public Room Room { get; set; }
    }
}
