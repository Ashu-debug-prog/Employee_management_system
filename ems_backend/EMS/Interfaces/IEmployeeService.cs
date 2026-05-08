using EMS.Models;

namespace EMS.Interfaces
{
    public interface IEmployeeService
    {
        void AddEmployee(Employee employee);
        void UpdateEmployee(Employee employee);
        void DeleteEmployee(int id);
        //Employee GetEmployeeById(int id);
        //List<Employee> GetAllEmployees();
    }
}