namespace VolunteerCoordination.API.DTOs
{
    // ── Auth ──
    public class RegisterDto
    {
        public string Name { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string Password { get; set; } = string.Empty;
        public string Role { get; set; } = "Volunteer";
    }

    public class LoginDto
    {
        public string Email { get; set; } = string.Empty;
        public string Password { get; set; } = string.Empty;
    }

    public class AuthResponseDto
    {
        public string Token { get; set; } = string.Empty;
        public string Role { get; set; } = string.Empty;
        public string Name { get; set; } = string.Empty;
        public int UserID { get; set; }
    }

    // ── Event ──
    public class EventDto
    {
        public int EventID { get; set; }
        public string EventName { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public DateTime Date { get; set; }
        public string Location { get; set; } = string.Empty;
    }

    public class CreateEventDto
    {
        public string EventName { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public DateTime Date { get; set; }
        public string Location { get; set; } = string.Empty;
    }

    // ── Volunteer ──
    public class VolunteerDto
    {
        public int VolunteerID { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string Phone { get; set; } = string.Empty;
        public string Skills { get; set; } = string.Empty;
        public int? UserID { get; set; }
    }

    public class CreateVolunteerDto
    {
        public string Name { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string Phone { get; set; } = string.Empty;
        public string Skills { get; set; } = string.Empty;
    }

    // ── Task ──
    public class TaskDto
    {
        public int TaskID { get; set; }
        public int EventID { get; set; }
        public string EventName { get; set; } = string.Empty;
        public int VolunteerID { get; set; }
        public string VolunteerName { get; set; } = string.Empty;
        public string TaskName { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public string Status { get; set; } = string.Empty;
    }

    public class CreateTaskDto
    {
        public int EventID { get; set; }
        public int VolunteerID { get; set; }
        public string TaskName { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
    }

    public class UpdateTaskStatusDto
    {
        public string Status { get; set; } = string.Empty;
    }

    // ── Dashboard ──
    public class DashboardDto
    {
        public int TotalVolunteers { get; set; }
        public int TotalEvents { get; set; }
        public int PendingTasks { get; set; }
        public int CompletedTasks { get; set; }
    }

    // ── User (for admin panel) ──
    public class UserDto
    {
        public int UserID { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string Role { get; set; } = string.Empty;
    }
}
