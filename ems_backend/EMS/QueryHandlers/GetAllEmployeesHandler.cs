using EMS.Interfaces;
using EMS.Models;
using EMS.Queries;

namespace EMS.QueryHandlers
{
    public class GetAllEmployeesHandler
    {
        private readonly IEmployeeRepository _repo;

        public GetAllEmployeesHandler(IEmployeeRepository repo)
        {
            _repo = repo;
        }

        public List<Employee> Handle(GetAllEmployeesQuery query)
        {
            return _repo.GetAll();
        }
    }
}