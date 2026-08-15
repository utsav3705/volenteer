using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using VolunteerCoordination.API.DTOs;
using VolunteerCoordination.API.Services;

namespace VolunteerCoordination.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class TasksController : ControllerBase
    {
        private readonly TaskService _service;
        public TasksController(TaskService service) => _service = service;

        [HttpGet]
        [Authorize(Roles = "Admin,Organizer")]
        public async Task<IActionResult> GetAll() => Ok(await _service.GetAll());

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var t = await _service.GetById(id);
            return t == null ? NotFound() : Ok(t);
        }

        [HttpGet("by-volunteer/{volunteerId}")]
        public async Task<IActionResult> GetByVolunteer(int volunteerId) => Ok(await _service.GetByVolunteerId(volunteerId));

        [HttpGet("by-event/{eventId}")]
        public async Task<IActionResult> GetByEvent(int eventId) => Ok(await _service.GetByEventId(eventId));

        [HttpPost]
        [Authorize(Roles = "Admin,Organizer")]
        public async Task<IActionResult> Create([FromBody] CreateTaskDto dto) => Ok(await _service.Create(dto));

        [HttpPut("{id}/status")]
        public async Task<IActionResult> UpdateStatus(int id, [FromBody] UpdateTaskStatusDto dto)
        {
            var result = await _service.UpdateStatus(id, dto.Status);
            return result == null ? NotFound() : Ok(result);
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin,Organizer")]
        public async Task<IActionResult> Delete(int id)
        {
            var ok = await _service.Delete(id);
            return ok ? NoContent() : NotFound();
        }
    }
}
