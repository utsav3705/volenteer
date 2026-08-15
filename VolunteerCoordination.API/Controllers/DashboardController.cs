using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using VolunteerCoordination.API.Services;

namespace VolunteerCoordination.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class DashboardController : ControllerBase
    {
        private readonly DashboardService _service;
        public DashboardController(DashboardService service) => _service = service;

        [HttpGet]
        public async Task<IActionResult> GetStats() => Ok(await _service.GetStats());
    }
}
