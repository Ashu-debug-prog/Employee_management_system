using EMS.Interfaces;
using EMS.Models;
using EMS.Queries;

namespace EMS.QueryHandlers
{
    public class GetEmployeeByIdHandler
    {
        private readonly IEmployeeRepository _repo;

        public GetEmployeeByIdHandler(IEmployeeRepository repo)
        {
            _repo = repo;
        }

        public Employee Handle(GetEmployeeByIdQuery query)
        {
            return _repo.GetById(query.Id);
        }
    }
}