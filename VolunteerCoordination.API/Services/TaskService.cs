using Microsoft.EntityFrameworkCore;
using VolunteerCoordination.API.Data;
using VolunteerCoordination.API.DTOs;
using VolunteerCoordination.API.Models;

namespace VolunteerCoordination.API.Services
{
    public class TaskService
    {
        private readonly AppDbContext _db;
        public TaskService(AppDbContext db) => _db = db;

        public async Task<List<TaskDto>> GetAll()
        {
            return await _db.Tasks.Include(t => t.Event).Include(t => t.Volunteer)
                .Select(t => new TaskDto
                {
                    TaskID = t.TaskID,
                    EventID = t.EventID,
                    EventName = t.Event.EventName,
                    VolunteerID = t.VolunteerID,
                    VolunteerName = t.Volunteer.Name,
                    TaskName = t.TaskName,
                    Description = t.Description,
                    Status = t.Status
                }).ToListAsync();
        }

        public async Task<TaskDto?> GetById(int id)
        {
            var t = await _db.Tasks.Include(t => t.Event).Include(t => t.Volunteer).FirstOrDefaultAsync(t => t.TaskID == id);
            if (t == null) return null;
            return new TaskDto { TaskID = t.TaskID, EventID = t.EventID, EventName = t.Event.EventName, VolunteerID = t.VolunteerID, VolunteerName = t.Volunteer.Name, TaskName = t.TaskName, Description = t.Description, Status = t.Status };
        }

        public async Task<List<TaskDto>> GetByVolunteerId(int volunteerId)
        {
            return await _db.Tasks.Include(t => t.Event).Include(t => t.Volunteer)
                .Where(t => t.VolunteerID == volunteerId)
                .Select(t => new TaskDto
                {
                    TaskID = t.TaskID,
                    EventID = t.EventID,
                    EventName = t.Event.EventName,
                    VolunteerID = t.VolunteerID,
                    VolunteerName = t.Volunteer.Name,
                    TaskName = t.TaskName,
                    Description = t.Description,
                    Status = t.Status
                }).ToListAsync();
        }

        public async Task<List<TaskDto>> GetByEventId(int eventId)
        {
            return await _db.Tasks.Include(t => t.Event).Include(t => t.Volunteer)
                .Where(t => t.EventID == eventId)
                .Select(t => new TaskDto
                {
                    TaskID = t.TaskID,
                    EventID = t.EventID,
                    EventName = t.Event.EventName,
                    VolunteerID = t.VolunteerID,
                    VolunteerName = t.Volunteer.Name,
                    TaskName = t.TaskName,
                    Description = t.Description,
                    Status = t.Status
                }).ToListAsync();
        }

        public async Task<TaskDto> Create(CreateTaskDto dto)
        {
            var task = new TaskItem
            {
                EventID = dto.EventID,
                VolunteerID = dto.VolunteerID,
                TaskName = dto.TaskName,
                Description = dto.Description,
                Status = "Assigned"
            };
            _db.Tasks.Add(task);
            await _db.SaveChangesAsync();

            // Reload with navigation props
            await _db.Entry(task).Reference(t => t.Event).LoadAsync();
            await _db.Entry(task).Reference(t => t.Volunteer).LoadAsync();

            return new TaskDto { TaskID = task.TaskID, EventID = task.EventID, EventName = task.Event.EventName, VolunteerID = task.VolunteerID, VolunteerName = task.Volunteer.Name, TaskName = task.TaskName, Description = task.Description, Status = task.Status };
        }

        public async Task<TaskDto?> UpdateStatus(int id, string status)
        {
            var task = await _db.Tasks.Include(t => t.Event).Include(t => t.Volunteer).FirstOrDefaultAsync(t => t.TaskID == id);
            if (task == null) return null;
            task.Status = NormalizeStatus(status);
            await _db.SaveChangesAsync();
            return new TaskDto { TaskID = task.TaskID, EventID = task.EventID, EventName = task.Event.EventName, VolunteerID = task.VolunteerID, VolunteerName = task.Volunteer.Name, TaskName = task.TaskName, Description = task.Description, Status = task.Status };
        }

        private static string NormalizeStatus(string status)
        {
            var s = status.ToLower().Replace(" ", "");
            return s switch
            {
                "assigned" => "Assigned",
                "inprogress" => "In Progress",
                "completed" => "Completed",
                _ => status
            };
        }

        public async Task<bool> Delete(int id)
        {
            var t = await _db.Tasks.FindAsync(id);
            if (t == null) return false;
            _db.Tasks.Remove(t);
            await _db.SaveChangesAsync();
            return true;
        }
    }
}
