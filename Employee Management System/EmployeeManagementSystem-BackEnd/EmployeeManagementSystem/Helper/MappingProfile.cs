using AutoMapper;
using EmployeeManagementSystem.Dtos;
using EmployeeManagementSystem.Models;

namespace EmployeeManagementSystem.Helper
{
    public class MappingProfile : Profile
    {
        public MappingProfile() 
        {
            CreateMap<Employee, EmployeeResponseDto>();
            CreateMap<EmployeeCreateDto, Employee>();
            CreateMap<EmployeeUpdateDto, Employee>();
        }
    }
}
