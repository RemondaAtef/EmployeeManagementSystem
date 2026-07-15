using EmployeeManagementSystem.Dtos;

namespace EmployeeManagementSystem.Services
{
    public interface IEmployeeService
    {
        Task<List<EmployeeResponseDto>> GetAllAsync();
        Task<EmployeeResponseDto> GetByIdAsync(Guid id);
        Task<EmployeeResponseDto> CreateAsync(EmployeeCreateDto employeeDto);
        Task<EmployeeResponseDto> UpdateAsync(Guid id, EmployeeUpdateDto dto);
        Task DeleteAsync(Guid id);
    }
}
