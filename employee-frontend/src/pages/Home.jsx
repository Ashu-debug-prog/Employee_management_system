import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchEmployees, removeEmployee } from "../redux/slices/employeeSlice";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { list: employees, totalCount, loading, error } = useSelector(
    (state) => state.employees
  );

  console.log('Employees in component:', employees);
  console.log('Total count:', totalCount);

  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    dispatch(fetchEmployees());
  }, [dispatch]);

  const handleDelete = (id) => {
    const confirmDelete = window.confirm("Are you sure?");
    if (!confirmDelete) return;

    dispatch(removeEmployee(id));
  };

  const filteredEmployees = employees.filter((emp) =>
    emp.name.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filteredEmployees.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedEmployees = filteredEmployees.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const totalEmployees = totalCount;
  const departmentCount = employees.reduce((acc, emp) => {
    acc[emp.department] = (acc[emp.department] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="fade-in">
      <div className="row mb-5">
        <div className="col-md-4 mb-4">
          <div className="card dashboard-card text-white bg-primary h-100">
            <div className="card-body text-center">
              <div className="display-4 mb-2">👥</div>
              <h5 className="card-title">Total Employees</h5>
              <p className="card-text display-6">{totalEmployees}</p>
            </div>
          </div>
        </div>
        <div className="col-md-8 mb-4">
          <div className="card dashboard-card h-100">
            <div className="card-body">
              <h5 className="card-title">Department Distribution</h5>
              <div className="row">
                {Object.entries(departmentCount).map(([dept, count]) => (
                  <div key={dept} className="col-md-6 mb-2">
                    <div className="d-flex justify-content-between align-items-center p-2 bg-light rounded">
                      <span className="fw-bold">{dept}</span>
                      <span className="badge bg-primary rounded-pill">{count}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="search-container mb-4">
        <div className="d-flex justify-content-between align-items-center">
          <div className="input-group w-50">
            <span className="input-group-text">🔍</span>
            <input
              type="text"
              className="form-control"
              placeholder="Search by name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button
            className="btn btn-success"
            onClick={() => navigate("/add")}
          >
            Add New Employee
          </button>
        </div>
      </div>

      <div className="card dashboard-card">
        <div className="card-body">
          <h2 className="text-center mb-4">Employee Directory</h2>

          {loading && (
            <div className="text-center">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="mt-2">Loading employees...</p>
            </div>
          )}
          {error && <div className="alert alert-danger text-center">{error}</div>}

          {!loading && !error && (
            <>
              <div className="table-responsive">
                <table className="table table-hover text-center">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Name</th>
                      <th>Department</th>
                      <th>Salary</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedEmployees.length === 0 ? (
                      <tr>
                        <td colSpan="5" className="text-muted py-4">
                          No employees found
                        </td>
                      </tr>
                    ) : (
                      paginatedEmployees.map((emp) => (
                        <tr key={emp.id}>
                          <td className="fw-bold">#{emp.id}</td>
                          <td>{emp.name}</td>
                          <td>
                            <span className="badge bg-secondary">{emp.department}</span>
                          </td>
                          <td className="fw-bold text-success">${emp.salary}</td>
                          <td>
                            <button
                              className="btn btn-primary btn-sm me-2"
                              onClick={() => navigate(`/edit/${emp.id}`)}
                            >
                              Edit
                            </button>
                            <button
                              className="btn btn-danger btn-sm"
                              onClick={() => handleDelete(emp.id)}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {totalPages > 1 && (
                <nav className="mt-4">
                  <ul className="pagination justify-content-center">
                    <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                      <button
                        className="page-link"
                        onClick={() => setCurrentPage(currentPage - 1)}
                      >
                        Previous
                      </button>
                    </li>
                    {Array.from({ length: totalPages }, (_, i) => (
                      <li
                        key={i + 1}
                        className={`page-item ${
                          currentPage === i + 1 ? "active" : ""
                        }`}
                      >
                        <button
                          className="page-link"
                          onClick={() => setCurrentPage(i + 1)}
                        >
                          {i + 1}
                        </button>
                      </li>
                    ))}
                    <li
                      className={`page-item ${
                        currentPage === totalPages ? "disabled" : ""
                      }`}
                    >
                      <button
                        className="page-link"
                        onClick={() => setCurrentPage(currentPage + 1)}
                      >
                        Next
                      </button>
                    </li>
                  </ul>
                </nav>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Home;