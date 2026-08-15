using Microsoft.AspNetCore.Mvc;
using VolunteerCoordination.API.DTOs;
using VolunteerCoordination.API.Services;

namespace VolunteerCoordination.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly AuthService _authService;
        public AuthController(AuthService authService) => _authService = authService;

        [HttpPost("register")]
        public async Task<IActionResult> Register([FromBody] RegisterDto dto)
        {
            var result = await _authService.Register(dto);
            if (result == null) return BadRequest(new { message = "Email already exists" });
            return Ok(result);
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginDto dto)
        {
            var result = await _authService.Login(dto);
            if (result == null) return Unauthorized(new { message = "Invalid email or password" });
            return Ok(result);
        }
    }
}
