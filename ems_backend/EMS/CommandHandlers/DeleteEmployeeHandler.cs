using EMS.Commands;
using EMS.Data;
using EMS.Interfaces;
namespace EMS.CommandHandlers
{
    public class DeleteEmployeeHandler
    {
      

        private readonly IEmployeeService _service;

        public DeleteEmployeeHandler(IEmployeeService service)
        {
            _service = service;
        }
        public void Handle(DeleteEmployeeCommand command)
        {
            _service.DeleteEmployee(command.Id);
            
        }
    }
}
