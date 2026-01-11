using Asp.Versioning;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

using Task_Managament.Web.Models.DTO;
using Task_Managament.Web.Services;


namespace Task_Managament.Web.Controllers;

[ApiController]
[Route("api/[controller]")]

[Authorize]  // ✅ JWT REQUIRED for ALL endpoints
public class TasksController : ControllerBase
{
    private readonly ITaskService _taskService;

    public TasksController(ITaskService taskService)
    {
        _taskService = taskService;
    }

    /// <summary>
    /// Get all tasks for authenticated user
    /// </summary>
    [HttpGet]
    public async Task<IActionResult> GetTasks()
    {
        try
        {
            var userId = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)?.Value;
            if (string.IsNullOrEmpty(userId))
                return Unauthorized();

            var tasks = await _taskService.GetUserTasksAsync(userId);
            return Ok(tasks);
        }
        catch (Exception)
        {
            return StatusCode(500, new { Message = "Failed to fetch tasks" });
        }
    }

    /// <summary>
    /// Create new task
    /// </summary>
    [HttpPost]
    public async Task<IActionResult> CreateTask([FromBody] TaskDto dto)
    {
        try
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var userId = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)?.Value;
            if (string.IsNullOrEmpty(userId))
                return Unauthorized();

            var task = await _taskService.CreateTaskAsync(dto, userId);
            return CreatedAtAction(nameof(GetTasks), new { id = task.Id }, task);
        }
        catch (Exception)
        {
            return StatusCode(500, new { Message = "Failed to create task" });
        }
    }

    /// <summary>
    /// Update existing task
    /// </summary>
    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateTask(int id, [FromBody] TaskDto dto)
    {
        try
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var userId = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)?.Value;
            if (string.IsNullOrEmpty(userId))
                return Unauthorized();

            var task = await _taskService.UpdateTaskAsync(id, dto, userId);
            return Ok(task);
        }
        catch (KeyNotFoundException)
        {
            return NotFound(new { Message = "Task not found" });
        }
        catch (Exception)
        {
            return StatusCode(500, new { Message = "Failed to update task" });
        }
    }

    /// <summary>
    /// Delete task
    /// </summary>
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteTask(int id)
    {
        try
        {
            var userId = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)?.Value;
            if (string.IsNullOrEmpty(userId))
                return Unauthorized();

            await _taskService.DeleteTaskAsync(id, userId);
            return NoContent(); // 204
        }
        catch (KeyNotFoundException)
        {
            return NotFound(new { Message = "Task not found" });
        }
        catch (Exception)
        {
            return StatusCode(500, new { Message = "Failed to delete task" });
        }
    }
}
