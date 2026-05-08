using EMS.Commands;
using EMS.Interfaces;
using EMS.Models;

namespace EMS.CommandHandlers
{
    public class AddEmployeeHandler
    {
        private readonly IEmployeeService _service;

        public AddEmployeeHandler(IEmployeeService service)
        {
            _service = service;
        }

        public void Handle(AddEmployeeCommand command)
        {
            var employee = new Employee
            {
                Name = command.Name,
                Department = command.Department,
                Salary = command.Salary
            };

            _service.AddEmployee(employee); 
        }
    }
}