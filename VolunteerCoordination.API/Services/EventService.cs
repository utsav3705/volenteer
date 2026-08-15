using Microsoft.EntityFrameworkCore;
using VolunteerCoordination.API.Data;
using VolunteerCoordination.API.DTOs;
using VolunteerCoordination.API.Models;

namespace VolunteerCoordination.API.Services
{
    public class EventService
    {
        private readonly AppDbContext _db;
        public EventService(AppDbContext db) => _db = db;

        public async Task<List<EventDto>> GetAll()
        {
            return await _db.Events.Select(e => new EventDto
            {
                EventID = e.EventID,
                EventName = e.EventName,
                Description = e.Description,
                Date = e.Date,
                Location = e.Location
            }).ToListAsync();
        }

        public async Task<EventDto?> GetById(int id)
        {
            var e = await _db.Events.FindAsync(id);
            if (e == null) return null;
            return new EventDto
            {
                EventID = e.EventID,
                EventName = e.EventName,
                Description = e.Description,
                Date = e.Date,
                Location = e.Location
            };
        }

        public async Task<EventDto> Create(CreateEventDto dto)
        {
            var ev = new Event
            {
                EventName = dto.EventName,
                Description = dto.Description,
                Date = dto.Date,
                Location = dto.Location
            };
            _db.Events.Add(ev);
            await _db.SaveChangesAsync();
            return new EventDto { EventID = ev.EventID, EventName = ev.EventName, Description = ev.Description, Date = ev.Date, Location = ev.Location };
        }

        public async Task<EventDto?> Update(int id, CreateEventDto dto)
        {
            var ev = await _db.Events.FindAsync(id);
            if (ev == null) return null;
            ev.EventName = dto.EventName;
            ev.Description = dto.Description;
            ev.Date = dto.Date;
            ev.Location = dto.Location;
            await _db.SaveChangesAsync();
            return new EventDto { EventID = ev.EventID, EventName = ev.EventName, Description = ev.Description, Date = ev.Date, Location = ev.Location };
        }

        public async Task<bool> Delete(int id)
        {
            var ev = await _db.Events.FindAsync(id);
            if (ev == null) return false;
            _db.Events.Remove(ev);
            await _db.SaveChangesAsync();
            return true;
        }
    }
}
