
using Task_Managament.Web.Models.DTO;


namespace Task_Managament.Web.Services;
public interface IAuthService
{
    Task<string> RegisterAsync(RegisterDto dto);
    Task<string> LoginAsync(LoginDto dto);
}
