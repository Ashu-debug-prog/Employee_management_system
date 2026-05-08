using EMS.Models;

namespace EMS.Interfaces
{
    public interface IEmployeeRepository
    {

        void Add(Employee employee);
        void Update(Employee employee);
        void Delete(int id);
        Employee GetById(int id);
        List<Employee> GetAll();
    }
}
