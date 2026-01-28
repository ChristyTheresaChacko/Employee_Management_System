import React, { useEffect, useState } from "react";
import {
  createEmployee,
  getEmployee,
  updateEmployee,
} from "../services/EmployeeService";
import { listDepartments } from "../services/DepartmentService";
import { useNavigate, useParams } from "react-router-dom";

const EmployeeComponent = () => {
  const [employee, setEmployee] = useState({
    firstName: "",
    lastName: "",
    email: "",
    role: "",
    salary: "",
    experience: "",
    departmentId: "",
  });

  const [errors, setErrors] = useState({});
  const [departments, setDepartments] = useState([]);
  const [toast, setToast] = useState({ show: false, message: "", type: "" });
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    loadDepartments();
    if (id) loadEmployee();
  }, [id]);

  const loadDepartments = async () => {
    try {
      const res = await listDepartments();
      setDepartments(res.data || []);
    } catch (error) {
      console.error("Error loading departments", error);
    }
  };

  const loadEmployee = async () => {
    try {
      const res = await getEmployee(id);
      const emp = res.data;
      setEmployee({
        firstName: emp.firstName,
        lastName: emp.lastName,
        email: emp.email,
        role: emp.role,
        salary: emp.salary,
        experience: emp.experience,
        departmentId: emp.department?.id || "",
      });
    } catch (error) {
      console.error("Error loading employee", error);
    }
  };

 
  const validate = (name, value) => {
    let errorMsg = "";

    switch (name) {
      case "firstName":
      case "lastName":
        if (!value.trim()) errorMsg = `${name === "firstName" ? "First" : "Last"} name is required.`;
        else if (!/^[A-Za-z\s]+$/.test(value))
          errorMsg = "Only alphabets and spaces are allowed.";
        else if (value.trim().length < 2)
          errorMsg = "Must be at least 2 characters.";
        break;

      case "email":
        if (!value.trim()) errorMsg = "Email is required.";
        else if (!/^[\w.%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(value))
          errorMsg = "Invalid email format.";
        break;

      case "role":
        if (!value.trim()) errorMsg = "Role is required.";
        else if (!/^[A-Za-z\s]+$/.test(value))
          errorMsg = "Role must contain only letters and spaces.";
        break;

      case "salary":
        if (value === "") break;
        if (isNaN(value)) errorMsg = "Salary must be a number.";
        else if (Number(value) < 0)
          errorMsg = "Salary cannot be negative.";
        break;

      case "experience":
        if (value === "") break;
        if (isNaN(value)) errorMsg = "Experience must be a number.";
        else if (Number(value) < 0)
          errorMsg = "Experience cannot be negative.";
        break;

      case "departmentId":
        if (!value) errorMsg = "Please select a department.";
        break;

      default:
        break;
    }

    setErrors((prev) => ({ ...prev, [name]: errorMsg }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEmployee({ ...employee, [name]: value });
    validate(name, value);
  };

  const showToast = (message, type = "success") => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: "", type: "" }), 3000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    Object.keys(employee).forEach((key) => validate(key, employee[key]));

    if (
      Object.values(errors).some((err) => err) ||
      !employee.firstName ||
      !employee.lastName ||
      !employee.email ||
      !employee.role ||
      !employee.departmentId
    ) {
      showToast("Please fix all validation errors before submitting.", "danger");
      return;
    }

    const employeeData = {
      firstName: employee.firstName.trim(),
      lastName: employee.lastName.trim(),
      email: employee.email.trim(),
      role: employee.role.trim(),
      salary: Number(employee.salary) || 0,
      experience: Number(employee.experience) || 0,
      department: { id: Number(employee.departmentId) },
    };

    try {
      if (id) {
        await updateEmployee(id, employeeData);
        showToast("Employee updated successfully!", "success");
      } else {
        await createEmployee(employeeData);
        showToast("Employee created successfully!", "success");
      }
      setTimeout(() => navigate("/employees"), 2000);
    } catch (error) {
      console.error("Error saving employee:", error);
      showToast("Failed to save employee", "danger");
    }
  };

  return (
    <div
      className="container d-flex justify-content-center align-items-center"
      style={{ minHeight: "80vh" }}
    >
      <div
        className="card shadow-lg border-0 rounded-4 p-4 mx-auto"
        style={{ maxWidth: "550px" }}
      >
        <h3 className="text-center mb-4 fw-bold text-primary">
          {id ? "Edit Employee" : "Add New Employee"}
        </h3>

        <form onSubmit={handleSubmit} className="row g-3">
         
          <div className="col-md-6">
            <label className="form-label small fw-semibold mb-1">First Name</label>
            <input
              type="text"
              name="firstName"
              value={employee.firstName}
              onChange={handleChange}
              className={`form-control form-control-sm ${
                errors.firstName ? "is-invalid" : employee.firstName ? "is-valid" : ""
              }`}
            />
            {errors.firstName && <div className="invalid-feedback">{errors.firstName}</div>}
          </div>

          <div className="col-md-6">
            <label className="form-label small fw-semibold mb-1">Last Name</label>
            <input
              type="text"
              name="lastName"
              value={employee.lastName}
              onChange={handleChange}
              className={`form-control form-control-sm ${
                errors.lastName ? "is-invalid" : employee.lastName ? "is-valid" : ""
              }`}
            />
            {errors.lastName && <div className="invalid-feedback">{errors.lastName}</div>}
          </div>

          <div className="col-12">
            <label className="form-label small fw-semibold mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={employee.email}
              onChange={handleChange}
              className={`form-control form-control-sm ${
                errors.email ? "is-invalid" : employee.email ? "is-valid" : ""
              }`}
            />
            {errors.email && <div className="invalid-feedback">{errors.email}</div>}
          </div>

      
          <div className="col-md-6">
            <label className="form-label small fw-semibold mb-1">Role</label>
            <input
              type="text"
              name="role"
              value={employee.role}
              onChange={handleChange}
              className={`form-control form-control-sm ${
                errors.role ? "is-invalid" : employee.role ? "is-valid" : ""
              }`}
            />
            {errors.role && <div className="invalid-feedback">{errors.role}</div>}
          </div>

      
          <div className="col-md-6">
            <label className="form-label small fw-semibold mb-1">Experience (years)</label>
            <input
              type="number"
              name="experience"
              value={employee.experience}
              onChange={handleChange}
              className={`form-control form-control-sm ${
                errors.experience ? "is-invalid" : employee.experience ? "is-valid" : ""
              }`}
              min="0"
            />
            {errors.experience && <div className="invalid-feedback">{errors.experience}</div>}
          </div>

      
          <div className="col-md-6">
            <label className="form-label small fw-semibold mb-1">Salary (₹)</label>
            <input
              type="number"
              name="salary"
              value={employee.salary}
              onChange={handleChange}
              className={`form-control form-control-sm ${
                errors.salary ? "is-invalid" : employee.salary ? "is-valid" : ""
              }`}
              min="0"
            />
            {errors.salary && <div className="invalid-feedback">{errors.salary}</div>}
          </div>

          <div className="col-md-6">
            <label className="form-label small fw-semibold mb-1">Department</label>
            <select
              name="departmentId"
              value={employee.departmentId}
              onChange={handleChange}
              className={`form-select form-select-sm ${
                errors.departmentId
                  ? "is-invalid"
                  : employee.departmentId
                  ? "is-valid"
                  : ""
              }`}
            >
              <option value="">Select Department</option>
              {departments.map((dept) => (
                <option key={dept.id} value={dept.id}>
                  {dept.name}
                </option>
              ))}
            </select>
            {errors.departmentId && <div className="invalid-feedback">{errors.departmentId}</div>}
          </div>

          <div className="col-12 text-center mt-3">
            <button
              type="submit"
              className="btn btn-primary px-4 py-1 rounded-pill btn-sm"
              disabled={Object.values(errors).some((err) => err)}
            >
              {id ? "Update Employee" : "Create Employee"}
            </button>
          </div>
        </form>
      </div>

      {toast.show && (
        <div
          className={`toast align-items-center text-bg-${toast.type} border-0 position-fixed bottom-0 end-0 m-3 show`}
          role="alert"
        >
          <div className="d-flex">
            <div className="toast-body">{toast.message}</div>
            <button
              type="button"
              className="btn-close btn-close-white me-2 m-auto"
              onClick={() => setToast({ show: false, message: "", type: "" })}
            ></button>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmployeeComponent;
