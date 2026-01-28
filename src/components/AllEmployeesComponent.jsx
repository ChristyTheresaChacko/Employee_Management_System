import React, { useEffect, useState } from "react";
import { deleteEmployee, listEmployees } from "../services/EmployeeService";
import { listDepartments } from "../services/DepartmentService";
import { useNavigate } from "react-router-dom";

const AllEmployeesComponent = () => {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);

  const [nameQuery, setNameQuery] = useState("");
  const [deptFilter, setDeptFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const pageSize = 3; // ✅ 3 cards per page
  const navigator = useNavigate();

  useEffect(() => {
    loadDepartments();
    fetchEmployees();
  }, []);

  useEffect(() => {
    fetchEmployees();
  }, [nameQuery, deptFilter]);

  const loadDepartments = async () => {
    try {
      const res = await listDepartments();
      setDepartments(res.data || []);
    } catch (error) {
      console.error("Error loading departments:", error);
    }
  };

  const fetchEmployees = async () => {
    try {
      const res = await listEmployees();
      let data = Array.isArray(res.data) ? res.data : [];

      if (nameQuery.trim() !== "") {
        data = data.filter((e) =>
          `${e.firstName} ${e.lastName}`
            .toLowerCase()
            .includes(nameQuery.toLowerCase())
        );
      }

      if (deptFilter.trim() !== "") {
        data = data.filter(
          (e) =>
            e.department &&
            e.department.name.toLowerCase() === deptFilter.toLowerCase()
        );
      }

      setEmployees(data);
      setCurrentPage(1);
    } catch (error) {
      console.error("Error fetching employees:", error);
    }
  };

  const removeEmployee = (id) => {
    if (!window.confirm("Are you sure you want to delete this employee?")) return;
    deleteEmployee(id)
      .then(() => {
        setEmployees((prev) => prev.filter((e) => e.id !== id));
      })
      .catch((err) => console.error(err));
  };

  const updateEmployee = (id) => navigator(`/update-employee/${id}`);
  const addEmployee = () => navigator("/add-employee");

  
  const totalPages = Math.ceil(employees.length / pageSize);
  const paginatedEmployees = employees.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const cardColors = ["#d9ead3", "#e6f4ea", "#f1f8f4", "#cfe2cf", "#b7d6b7"];

  
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage]);

  return (
    <div className="container mt-4">
      {/* 🔍 Filter + Search Section */}
      <div className="card border-0 shadow-sm mb-4 p-3">
        <div className="row g-3 align-items-center">
          <div className="col-md-5">
            <input
              type="text"
              className="form-control"
              placeholder="Search by employee name"
              value={nameQuery}
              onChange={(e) => setNameQuery(e.target.value)}
            />
          </div>

          <div className="col-md-5">
            <select
              className="form-select"
              value={deptFilter}
              onChange={(e) => setDeptFilter(e.target.value)}
            >
              <option value="">All Departments</option>
              {departments.map((dept) => (
                <option key={dept.id} value={dept.name}>
                  {dept.name}
                </option>
              ))}
            </select>
          </div>

          <div className="col-md-2 text-end">
            <button
              className="btn btn-secondary w-100"
              onClick={() => {
                setNameQuery("");
                setDeptFilter("");
                fetchEmployees();
              }}
            >
              Clear
            </button>
          </div>
        </div>
      </div>

      <div className="row justify-content-center">
        {paginatedEmployees.map((emp, idx) => (
          <div key={emp.id} className="col-md-4 mb-4 d-flex">
            <div
              className="card w-100 border-0 shadow-sm"
              style={{
                backgroundColor: cardColors[idx % cardColors.length],
                borderRadius: "1rem",
              }}
            >
              <div className="card-body d-flex flex-column justify-content-between">
                <div>
                  <div className="d-flex justify-content-between align-items-center">
                    <h5 className="fw-bold text-dark mb-0">
                      {emp.firstName} {emp.lastName}
                    </h5>
                    <span className="badge text-bg-success" style={{ fontSize: "0.8rem" }}>
                      ID:{emp.id}
                    </span>
                  </div>

                  <div className="mt-3 text-start">
                    <p className="mb-1">
                      <strong>Email:</strong> {emp.email}
                    </p>
                    <p className="mb-1">
                      <strong>Role:</strong> {emp.role || "—"}
                    </p>
                    <p className="mb-1">
                      <strong>Department:</strong>{" "}
                      {emp.department ? emp.department.name : "—"}
                    </p>
                    <p className="mb-1">
                      <strong>Experience:</strong> {emp.experience} yrs
                    </p>
                    <p className="mb-1">
                      <strong>Salary:</strong> ₹{emp.salary?.toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="d-flex justify-content-between mt-3">
                  <button
                    className="btn btn-success btn-sm px-3"
                    onClick={() => updateEmployee(emp.id)}
                  >
                    Update
                  </button>
                  <button
                    className="btn btn-danger btn-sm px-3"
                    onClick={() => removeEmployee(emp.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {paginatedEmployees.length === 0 && (
          <p className="text-center text-muted mt-5">No employees found.</p>
        )}
      </div>

      {employees.length > pageSize && (
        <div className="d-flex justify-content-center mt-3">
          <nav>
            <ul className="pagination mb-0">
              <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                <button 
                  className="page-link"
                  onClick={() => setCurrentPage(currentPage - 1)}
                >
                  &laquo; Prev
                </button>
              </li>

              {Array.from({ length: totalPages }, (_, i) => (
                <li
                  key={i + 1}
                  className={`page-item ${currentPage === i + 1 ? "active" : ""}`}
                >
                  <button style={{
          background:
            "linear-gradient(120deg, rgba(25,135,84,0.95), rgba(13,202,240,0.85))",
        }}
                    className="page-link"
                    onClick={() => setCurrentPage(i + 1)}
                  >
                    {i + 1}
                  </button>
                </li>
              ))}

              <li
                className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}
              >
                <button
                  className="page-link"
                  onClick={() => setCurrentPage(currentPage + 1)}
                >
                  Next &raquo;
                </button>
              </li>
            </ul>
          </nav>
        </div>
      )}

      
    

      {employees.length > 0 && (
        <p className="text-center text-muted mt-2">
          Showing {(currentPage - 1) * pageSize + 1}–
          {Math.min(currentPage * pageSize, employees.length)} of{" "}
          {employees.length} employees
        </p>
      )}
    </div>
  );
};

export default AllEmployeesComponent;
