using Microsoft.AspNetCore.Mvc;
using System;

namespace PernilleBnbApiDB.DTO
{
    public class CreateBookingsDto 
    {
        public int RoomId { get; set; }
        public DateTime BookingDate { get; set; }

    }
}
