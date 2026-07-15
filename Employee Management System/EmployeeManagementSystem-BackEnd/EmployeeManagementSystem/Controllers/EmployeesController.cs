using EmployeeManagementSystem.Dtos;
using EmployeeManagementSystem.Models;
using EmployeeManagementSystem.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace EmployeeManagementSystem.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class EmployeesController : ControllerBase
    {
        private readonly IEmployeeService _employeeService;

        public EmployeesController(IEmployeeService employeeService)
        {
            _employeeService = employeeService;
        }

        [HttpGet]
        public async Task<ActionResult<List<EmployeeResponseDto>>> GetAll()
        {
            var employees = await _employeeService.GetAllAsync();
            return Ok(employees);

        }

        [HttpGet("{id}")]
        public async Task<ActionResult<EmployeeResponseDto>> GetById(Guid id)
        {
            var employees = await _employeeService.GetByIdAsync(id);
            return Ok( employees);
        }

        [HttpPost]
        public async Task<ActionResult<EmployeeResponseDto>> Create(EmployeeCreateDto employeeDto)
        {
            var createdEmployee = await _employeeService.CreateAsync(employeeDto);
            return Ok(createdEmployee);
        }

        [HttpPut("{id}")]
        public async Task<ActionResult<EmployeeResponseDto>> Update(Guid id, EmployeeUpdateDto employeeDto)
        {
            var updatedEmployee = await _employeeService.UpdateAsync(id, employeeDto);
            return Ok(updatedEmployee);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(Guid id)
        {
            await _employeeService.DeleteAsync(id);
            return NoContent();
        }
    }
}
