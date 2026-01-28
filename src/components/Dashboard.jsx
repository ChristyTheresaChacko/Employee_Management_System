import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { listEmployees } from "../services/EmployeeService";
import { listDepartments } from "../services/DepartmentService";
 
const Dashboard = () => {
  const [totalEmployees, setTotalEmployees] = useState(0);
  const [totalDepartments, setTotalDepartments] = useState(0);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const empRes = await listEmployees();
      const employees = Array.isArray(empRes.data) ? empRes.data : [];
      setTotalEmployees(employees.length);

      const depRes = await listDepartments();
      const departments = Array.isArray(depRes.data) ? depRes.data : [];
      setTotalDepartments(departments.length);
    } catch (error) {
      console.error("Error loading dashboard data:", error);
    }
  };

  return (
    <div className="container-fluid bg-light p-4" style={{ minHeight: "100vh" }}>
      
      <div
        className="p-4 mb-4 rounded-4 text-white shadow-lg position-relative overflow-hidden"
        style={{
          background:
            "linear-gradient(120deg, rgba(25,135,84,0.95), rgba(13,202,240,0.85))",
        }}
      >
        <div className="position-absolute top-0 end-0 opacity-25">
          <i className="bi bi-grid-fill fs-1 me-4 mt-3"></i>
        </div>
        <div className="row align-items-center">
          <div className="col-md-8">
            <h2 className="fw-bold mb-2">
              Welcome back, <span className="text-warning">Admin!</span>
            </h2>
            <p className="mb-4 opacity-75">
              Great teams build great companies.
            </p>
            <Link
              to="/employees"
              className="btn btn-light text-success fw-semibold px-4 rounded-pill shadow-sm"
            >
              Go to Employee List
            </Link>
          </div>
          <div className="col-md-4 text-center">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              alt="Admin Illustration"
              className="img-fluid"
              style={{ maxHeight: "150px" }}
            />
          </div>
        </div>
      </div>

      <div className="row g-3 justify-content-center">
      
        <div className="col-12 col-sm-6 col-lg-3">
          <div className="card border-0 shadow-sm rounded-4 text-center p-3 compact-card">
            <div
              className="icon-box bg-success bg-opacity-10 text-success mb-2 mx-auto d-flex align-items-center justify-content-center"
              style={{ width: "50px", height: "50px" }}
            >
              <i className="bi bi-people-fill fs-4"></i>
            </div>
            <h6 className="fw-semibold text-muted mb-1">Employees</h6>
            <h4 className="fw-bold text-dark mb-2">{totalEmployees}</h4>
            <Link
              to="/employees"
              className="btn btn-outline-success btn-sm rounded-pill px-3"
            >
              Manage
            </Link>
          </div>
        </div>

    
        <div className="col-12 col-sm-6 col-lg-3">
          <div className="card border-0 shadow-sm rounded-4 text-center p-3 compact-card">
            <div
              className="icon-box bg-info bg-opacity-10 text-info mb-2 mx-auto d-flex align-items-center justify-content-center"
              style={{ width: "50px", height: "50px" }}
            >
              <i className="bi bi-building fs-4"></i>
            </div>
            <h6 className="fw-semibold text-muted mb-1">Departments</h6>
            <h4 className="fw-bold text-dark mb-2">{totalDepartments}</h4>
            <Link
              to="/departments"
              className="btn btn-outline-info btn-sm rounded-pill px-3"
            >
              View
            </Link>
          </div>
        </div>

       
        <div className="col-12 col-sm-6 col-lg-3">
          <div className="card border-0 shadow-sm rounded-4 text-center p-3 compact-card">
            <div
              className="icon-box bg-warning bg-opacity-10 text-warning mb-2 mx-auto d-flex align-items-center justify-content-center"
              style={{ width: "50px", height: "50px" }}
            >
              <i className="bi bi-lightning-charge-fill fs-4"></i>
            </div>
            <h6 className="fw-semibold text-muted mb-1">Avg. Emp / Dept</h6>
            <h4 className="fw-bold text-dark mb-2">
              {totalDepartments ? Math.round(totalEmployees / totalDepartments) : 0}
            </h4>
            <span className="small text-muted">Balance overview</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
