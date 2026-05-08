using Microsoft.AspNetCore.Mvc;
using EMS.CommandHandlers;
using EMS.QueryHandlers;
using EMS.Commands;
using EMS.Queries;
using EMS.Models;

namespace EMS.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class EmployeeController : ControllerBase
    {
        private readonly AddEmployeeHandler _addHandler;
        private readonly UpdateEmployeeHandler _updateHandler;
        private readonly DeleteEmployeeHandler _deleteHandler;
        private readonly GetAllEmployeesHandler _getAllHandler;
        private readonly GetEmployeeByIdHandler _getByIdHandler;

        public EmployeeController(
            AddEmployeeHandler addHandler,
            UpdateEmployeeHandler updateHandler,
            DeleteEmployeeHandler deleteHandler,
            GetAllEmployeesHandler getAllHandler,
            GetEmployeeByIdHandler getByIdHandler)
        {
            _addHandler = addHandler;
            _updateHandler = updateHandler;
            _deleteHandler = deleteHandler;
            _getAllHandler = getAllHandler;
            _getByIdHandler = getByIdHandler;
        }

        
        [HttpPost]
        public IActionResult Add(AddEmployeeCommand command)
        {
            _addHandler.Handle(command);
            return Ok("Employee Added");
        }

        [HttpGet]
        public IActionResult GetAll()
        {
            var employees = _getAllHandler.Handle(new GetAllEmployeesQuery());
            return Ok(employees);
        }

        [HttpGet("{id}")]
        public IActionResult GetById(int id)
        {
            var emp = _getByIdHandler.Handle(new GetEmployeeByIdQuery { Id = id });

            if (emp == null)
                return NotFound();

            return Ok(emp);
        }

        [HttpPut("{id}")]
        public IActionResult Update(UpdateEmployeeCommand command)
        {
            _updateHandler.Handle(command);
            return Ok("Employee Updated");
        }

        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            _deleteHandler.Handle(new DeleteEmployeeCommand { Id = id });
            return Ok("Employee Deleted");
        }
    }
}