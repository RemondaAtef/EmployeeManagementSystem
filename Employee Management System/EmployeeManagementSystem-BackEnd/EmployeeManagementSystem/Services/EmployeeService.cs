using AutoMapper;
using EmployeeManagementSystem.Dtos;
using EmployeeManagementSystem.Models;
using EmployeeManagementSystem.Repositories;

namespace EmployeeManagementSystem.Services
{
    public class EmployeeService : IEmployeeService
    {
        private readonly IEmployeeRepository _repository;
        private readonly IMapper _mapper;
        public EmployeeService(IMapper mapper, IEmployeeRepository repository)
        {
            _mapper = mapper;
            _repository = repository;
        }

        public async Task<EmployeeResponseDto> CreateAsync(EmployeeCreateDto employeeDto)
        {
            var employee = _mapper.Map<Employee>(employeeDto);

            var createdEmployee = await _repository.AddAsync(employee);
            return _mapper.Map<EmployeeResponseDto>(createdEmployee);
        }

        public async Task DeleteAsync(Guid id)
        {
            var employee = await _repository.GetByIdAsync(id);
            await _repository.DeleteAsync(employee);
        }

        public async Task<List<EmployeeResponseDto>> GetAllAsync()
        {
            var employees = await _repository.GetAllAsync();

            return _mapper.Map<List<EmployeeResponseDto>>(employees);
        }

        public async Task<EmployeeResponseDto> GetByIdAsync(Guid id)
        {
            var employee = await _repository.GetByIdAsync(id);
            return _mapper.Map<EmployeeResponseDto>(employee);
        }

        public async Task<EmployeeResponseDto> UpdateAsync(Guid id, EmployeeUpdateDto employeeDto)
        {
            var employee = await _repository.GetByIdAsync(id);

            _mapper.Map(employeeDto, employee);

            await _repository.UpdateAsync(employee);

            return _mapper.Map<EmployeeResponseDto>(employee);
        }
    }
}
