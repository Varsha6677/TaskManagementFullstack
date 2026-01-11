
using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Identity;


namespace Task_Managament.Web.Models
{

    public class ApplicationUser : IdentityUser
    {
        [Required]
        [StringLength(100)]
        public string FullName { get; set; } = string.Empty;

        // Navigation property for EF Core (1-to-Many relationship)
        public virtual ICollection<TaskItem> Tasks { get; set; } = new List<TaskItem>();
    }
}