using Microsoft.EntityFrameworkCore;
using VolunteerCoordination.API.Data;
using VolunteerCoordination.API.DTOs;

namespace VolunteerCoordination.API.Services
{
    public class DashboardService
    {
        private readonly AppDbContext _db;
        public DashboardService(AppDbContext db) => _db = db;

        public async Task<DashboardDto> GetStats()
        {
            return new DashboardDto
            {
                TotalVolunteers = await _db.Volunteers.CountAsync(),
                TotalEvents = await _db.Events.CountAsync(),
                PendingTasks = await _db.Tasks.CountAsync(t => t.Status != "Completed"),
                CompletedTasks = await _db.Tasks.CountAsync(t => t.Status == "Completed")
            };
        }
    }
}
