using Microsoft.EntityFrameworkCore;
using VolunteerCoordination.API.Models;

namespace VolunteerCoordination.API.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<User> Users => Set<User>();
        public DbSet<Event> Events => Set<Event>();
        public DbSet<Volunteer> Volunteers => Set<Volunteer>();
        public DbSet<TaskItem> Tasks => Set<TaskItem>();

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<User>(e =>
            {
                e.HasKey(u => u.UserID);
                e.HasIndex(u => u.Email).IsUnique();
            });

            modelBuilder.Entity<Event>(e =>
            {
                e.HasKey(ev => ev.EventID);
            });

            modelBuilder.Entity<Volunteer>(e =>
            {
                e.HasKey(v => v.VolunteerID);
                e.HasIndex(v => v.Email).IsUnique();
                e.HasOne(v => v.User).WithMany().HasForeignKey(v => v.UserID).OnDelete(DeleteBehavior.SetNull);
            });

            modelBuilder.Entity<TaskItem>(e =>
            {
                e.HasKey(t => t.TaskID);
                e.HasOne(t => t.Event).WithMany(ev => ev.Tasks).HasForeignKey(t => t.EventID).OnDelete(DeleteBehavior.Cascade);
                e.HasOne(t => t.Volunteer).WithMany(v => v.Tasks).HasForeignKey(t => t.VolunteerID).OnDelete(DeleteBehavior.Cascade);
            });

            // Seed data
            var passwordHash = BCrypt.Net.BCrypt.HashPassword("Admin@123");

            modelBuilder.Entity<User>().HasData(
                new User { UserID = 1, Name = "Admin User", Email = "admin@ngo.org", PasswordHash = passwordHash, Role = "Admin" },
                new User { UserID = 2, Name = "Organizer User", Email = "organizer@ngo.org", PasswordHash = passwordHash, Role = "Organizer" },
                new User { UserID = 3, Name = "Volunteer User", Email = "volunteer@ngo.org", PasswordHash = passwordHash, Role = "Volunteer" }
            );

            modelBuilder.Entity<Event>().HasData(
                new Event { EventID = 1, EventName = "Community Clean-Up", Description = "Neighborhood park cleaning drive", Date = new DateTime(2026, 4, 15), Location = "Central Park" },
                new Event { EventID = 2, EventName = "Food Distribution", Description = "Weekly food bank distribution event", Date = new DateTime(2026, 4, 20), Location = "Community Center" },
                new Event { EventID = 3, EventName = "Tree Plantation Drive", Description = "Plant 500 trees in the city outskirts", Date = new DateTime(2026, 5, 1), Location = "Green Valley" }
            );

            modelBuilder.Entity<Volunteer>().HasData(
                new Volunteer { VolunteerID = 1, Name = "Volunteer User", Email = "volunteer@ngo.org", Phone = "9876543210", Skills = "First Aid, Driving", UserID = 3 },
                new Volunteer { VolunteerID = 2, Name = "Priya Sharma", Email = "priya@example.com", Phone = "9876543211", Skills = "Teaching, Cooking" },
                new Volunteer { VolunteerID = 3, Name = "Rahul Verma", Email = "rahul@example.com", Phone = "9876543212", Skills = "Photography, Event Planning" }
            );

            modelBuilder.Entity<TaskItem>().HasData(
                new TaskItem { TaskID = 1, EventID = 1, VolunteerID = 1, TaskName = "Collect Trash Bags", Description = "Collect and distribute trash bags to volunteers", Status = "Assigned" },
                new TaskItem { TaskID = 2, EventID = 1, VolunteerID = 2, TaskName = "Setup Refreshment Stand", Description = "Arrange water and snacks for volunteers", Status = "In Progress" },
                new TaskItem { TaskID = 3, EventID = 2, VolunteerID = 3, TaskName = "Sort Food Packages", Description = "Sort and label food packages by category", Status = "Completed" },
                new TaskItem { TaskID = 4, EventID = 3, VolunteerID = 1, TaskName = "Transport Saplings", Description = "Coordinate transport of tree saplings to the site", Status = "Assigned" }
            );
        }
    }
}
