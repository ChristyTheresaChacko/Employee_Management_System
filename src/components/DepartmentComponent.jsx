import React, { useEffect, useState } from "react";
import { listDepartments } from "../services/DepartmentService";
import { listEmployees } from "../services/EmployeeService";

const DepartmentComponent = () => {
  const [departments, setDepartments] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [deptRes, empRes] = await Promise.all([
        listDepartments(),
        listEmployees(),
      ]);
      const deptData = Array.isArray(deptRes.data) ? deptRes.data : [];
      const empData = Array.isArray(empRes.data) ? empRes.data : [];

    
      const counts = empData.reduce((acc, emp) => {
        const deptName =
          emp.department?.name || emp.departmentName || "Unknown";
        acc[deptName] = (acc[deptName] || 0) + 1;
        return acc;
      }, {});

      
      const merged = deptData.map((dept) => ({
        ...dept,
        employeeCount: counts[dept.name] || 0,
      }));

      setDepartments(merged);
    } catch (error) {
      console.error("Error loading departments:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading)
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status"></div>
      </div>
    );

  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h2 className="fw-bold text-primary mb-2">Departments Overview</h2>
        <p className="text-muted">
          See all departments and their number of employees
        </p>
      </div>

      <div className="row g-4 justify-content-center">
        {departments.length > 0 ? (
          departments.map((dept, index) => (
            <div key={dept.id} className="col-12 col-md-6 col-lg-4">
              <div
                className="card border-0 shadow rounded-4 text-center h-100 p-4"
                style={{
                  background: "linear-gradient(135deg, #e8f0ff, #ffffff)",
                  borderTop: "5px solid #0d6efd",
                  transition: "transform 0.2s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1.0)")}
              >
                <div
                  className="rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3"
                  style={{
                    width: "70px",
                    height: "70px",
                    backgroundColor: "#0d6efd20",
                  }}
                >
                  <i
                    className="bi bi-building fs-3 text-primary"
                    style={{ fontSize: "1.8rem" }}
                  ></i>
                </div>
                <h5 className="fw-bold text-dark mb-1">{dept.name}</h5>
                <p className="small text-muted mb-3">Department</p>
                <span className="badge bg-primary-subtle text-primary px-3 py-2 rounded-pill">
                   {dept.employeeCount} Employees
                </span>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center text-muted py-5">
            No departments found.
          </div>
        )}
      </div>
    </div>
  );
};

export default DepartmentComponent;
