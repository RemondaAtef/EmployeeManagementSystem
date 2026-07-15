using System.ComponentModel.DataAnnotations;

namespace EmployeeManagementSystem.Dtos
{
    public class EmployeeCreateDto
    {
        [Required]
        public string Name { get; set; } = string.Empty;     

        [Required, EmailAddress]
        public string Email { get; set; } = string.Empty;

        [Phone]
        public string PhoneNumber { get; set; } = string.Empty;

        [Required, MaxLength(50)]
        public string Department { get; set; } = string.Empty;

        [Required, MaxLength(50)]
        public string Position { get; set; } = string.Empty;

        [Range(0, double.MaxValue, ErrorMessage = "Salary cannot be negative.")]
        public decimal Salary { get; set; }
    }
}
