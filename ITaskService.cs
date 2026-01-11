
using Task_Managament.Web.Models;
using Task_Managament.Web.Models.DTO;


namespace Task_Managament.Web.Services;

public interface ITaskService
{
    Task<List<TaskItem>> GetUserTasksAsync(string userId);
    Task<TaskItem> CreateTaskAsync(TaskDto dto, string userId);
    Task<TaskItem> UpdateTaskAsync(int id, TaskDto dto, string userId);
    Task DeleteTaskAsync(int id, string userId);
}
