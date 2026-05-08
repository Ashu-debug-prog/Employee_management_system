import { useState } from "react";
import { addEmployee } from "../services/employeeService";
import { useNavigate } from "react-router-dom";

function AddEmployee() {
  const [employee, setEmployee] = useState({
    name: "",
    department: "",
    salary: ""
  });
  const [errors, setErrors] = useState({});

  const navigate = useNavigate();

  const handleChange = (e) => {
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value
    });
  };

  const validate = () => {
    const newErrors = {};
    if (!employee.name.trim()) newErrors.name = "Name is required";
    if (!employee.department.trim()) newErrors.department = "Department is required";
    if (!employee.salary || employee.salary <= 0) newErrors.salary = "Valid salary is required";
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      await addEmployee(employee);
      navigate("/");
    } catch (error) {
      console.error("Error adding employee:", error);
      alert("Failed to add employee");
    }
  };

  return (
    <div className="fade-in">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card dashboard-card">
            <div className="card-body">
              <h2 className="text-center mb-4">Add New Employee</h2>

              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <label className="form-label">Name</label>
                  <input
                    type="text"
                    className={`form-control ${errors.name ? "is-invalid" : ""}`}
                    name="name"
                    value={employee.name}
                    onChange={handleChange}
                    placeholder="Enter employee name"
                  />
                  {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                </div>

                <div className="mb-4">
                  <label className="form-label">Department</label>
                  <input
                    type="text"
                    className={`form-control ${errors.department ? "is-invalid" : ""}`}
                    name="department"
                    value={employee.department}
                    onChange={handleChange}
                    placeholder="Enter department"
                  />
                  {errors.department && <div className="invalid-feedback">{errors.department}</div>}
                </div>

                <div className="mb-4">
                  <label className="form-label">Salary</label>
                  <div className="input-group">
                    <span className="input-group-text">$</span>
                    <input
                      type="number"
                      className={`form-control ${errors.salary ? "is-invalid" : ""}`}
                      name="salary"
                      value={employee.salary}
                      onChange={handleChange}
                      placeholder="Enter salary"
                      min="0"
                    />
                    {errors.salary && <div className="invalid-feedback">{errors.salary}</div>}
                  </div>
                </div>

                <div className="d-grid">
                  <button type="submit" className="btn btn-primary btn-lg">
                    Add Employee
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddEmployee;