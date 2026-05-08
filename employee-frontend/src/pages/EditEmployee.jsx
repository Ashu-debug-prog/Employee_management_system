import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getEmployeeById, updateEmployee } from "../services/employeeService";

function EditEmployee() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [errors, setErrors] = useState({});

  const [employee, setEmployee] = useState({
    name: "",
    department: "",
    salary: ""
  });

  // Load employee data
  useEffect(() => {
    fetchEmployee();
  }, []);

  const fetchEmployee = async () => {
    try {
      const response = await getEmployeeById(id);
      if (!response?.data) {
        throw new Error("Employee not found");
      }
      setEmployee(response.data);
    } catch (error) {
      console.error("Error fetching employee:", error);
      setError(
        "Unable to load that employee. Please return to the list and try again."
      );
    }
  };

  // Handle input change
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

  // Submit update
  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      await updateEmployee(id, employee);
      alert("Employee updated successfully");
      navigate("/");
    } catch (error) {
      console.error("Error updating employee:", error);
      setError(
        "Update failed. The backend may not support PUT at this route."
      );
    }
  };

  return (
    <div className="fade-in">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card dashboard-card">
            <div className="card-body">
              <h2 className="text-center mb-4">Edit Employee</h2>

              {error && (
                <div className="alert alert-danger" role="alert">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <label className="form-label">Name</label>
                  <input
                    className={`form-control ${errors.name ? "is-invalid" : ""}`}
                    type="text"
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
                    className={`form-control ${errors.department ? "is-invalid" : ""}`}
                    type="text"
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
                      className={`form-control ${errors.salary ? "is-invalid" : ""}`}
                      type="number"
                      name="salary"
                      value={employee.salary}
                      onChange={handleChange}
                      placeholder="Enter salary"
                      min="0"
                    />
                    {errors.salary && <div className="invalid-feedback">{errors.salary}</div>}
                  </div>
                </div>

                <div className="d-grid gap-2">
                  <button className="btn btn-primary btn-lg" type="submit">
                    Update Employee
                  </button>
                  <button
                    className="btn btn-secondary btn-lg"
                    type="button"
                    onClick={() => navigate("/")}
                  >
                    Back to List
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

export default EditEmployee;