using EMS.Data;
using EMS.Interfaces;
using EMS.Models;

namespace EMS.Services
{
    public class EmployeeService : IEmployeeService
    {
        private readonly IEmployeeRepository _repo;
        private readonly AppDbContext _context;

        public EmployeeService(IEmployeeRepository repo, AppDbContext context)
        {
            _repo = repo;
            _context = context;
        }

        public void AddEmployee(Employee employee)
        {
            _repo.Add(employee);
            _context.SaveChanges();
        }

        public void UpdateEmployee(Employee employee)
        {
            _repo.Update(employee);
            _context.SaveChanges();
        }

        public void DeleteEmployee(int id)
        {
            _repo.Delete(id);
            _context.SaveChanges();
        }

        //public Employee GetEmployeeById(int id)
        //{
        //    return _repo.GetById(id);
        //}

        //public List<Employee> GetAllEmployees()
        //{
        //    return _repo.GetAll();
        //}
    }
}