using EMS.Commands;
using EMS.Data;
using EMS.Interfaces;
using EMS.Models;

namespace EMS.CommandHandlers


{
    public class UpdateEmployeeHandler
    {
        private readonly IEmployeeService _service;

        public UpdateEmployeeHandler(IEmployeeService service)
        {
            _service = service;
        }
        public void Handle(UpdateEmployeeCommand command)
        {
            var employee = new Employee
            {
                Id = command.Id,
                Name = command.Name,
                Department = command.Department,
                Salary = command.Salary
            };
            _service.UpdateEmployee(employee);

        }
    }
}
