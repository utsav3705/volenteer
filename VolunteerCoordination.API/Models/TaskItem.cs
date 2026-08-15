namespace VolunteerCoordination.API.Models
{
    public class TaskItem
    {
        public int TaskID { get; set; }
        public int EventID { get; set; }
        public int VolunteerID { get; set; }
        public string TaskName { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public string Status { get; set; } = "Assigned"; // Assigned, In Progress, Completed
        public Event Event { get; set; } = null!;
        public Volunteer Volunteer { get; set; } = null!;
    }
}
