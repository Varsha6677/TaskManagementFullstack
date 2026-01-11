//namespace Task_Managament.Web.Controllers
using Asp.Versioning;
using Microsoft.AspNetCore.Mvc;

using Task_Managament.Web.Models.DTO;
using Task_Managament.Web.Services;


namespace Task_Managament.Web.Controllers;

[ApiController]
[Route("api/[controller]")]  // ✅ API Versioning

public class AuthController : ControllerBase
{
    private readonly IAuthService _authService;

    // ✅ Dependency Injection
    public AuthController(IAuthService authService)
    {
        _authService = authService;
    }

    /// <summary>
    /// Register a new user
    /// </summary>
    [HttpPost("register")]
    public async Task<IActionResult> Register([FromBody] RegisterDto dto)
    {
        try
        {
            // ✅ Automatic DTO validation
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var token = await _authService.RegisterAsync(dto);
            return Ok(new { Token = token, Message = "Registration successful" });
        }
        catch (InvalidOperationException ex)
        {
            return Conflict(new { Message = ex.Message }); // 409
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { Message = "Registration failed", Error = ex.Message });
        }
    }

    /// <summary>
    /// Login and get JWT token
    /// </summary>
    [HttpPost("login")]
    public async Task<IActionResult> Login([FromBody] LoginDto dto)
    {
        try
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var token = await _authService.LoginAsync(dto);
            return Ok(new { Token = token, Message = "Login successful" });
        }
        catch (UnauthorizedAccessException ex)
        {
            return Unauthorized(new { Message = ex.Message });
        }
        catch (Exception)
        {
            return StatusCode(500, new { Message = "Login failed" });
        }
    }
}

