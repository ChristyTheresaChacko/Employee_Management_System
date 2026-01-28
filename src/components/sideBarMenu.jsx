import React from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap-icons/font/bootstrap-icons.css';

const SideBarMenu = ({ isOpen, onClose }) => {
  return (
    <>
      
      <div
        className="d-none d-md-block vh-100 position-relative"
        style={{
          width: '200px',
          background: "linear-gradient(120deg, rgba(25,135,84,0.95), rgba(13,202,240,0.85))",
          padding: '1rem',
        }}
      >
        <MenuLinks />
      </div>

     
      <div
        className={`d-md-none position-fixed top-0 start-0  bg-success text-white p-3 transition ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{
          width: '180px',
          backgroundColor: '#A2D9A2',
          zIndex: 1050,
          transition: 'transform 0.3s ease-in-out',
          transform: isOpen ? 'translateX(0)' : 'translateX(-100%)',
        }}
      >
        <button
          className="btn btn-sm btn-light mb-3"
          onClick={onClose}
        >
          ✕
        </button>
        <MenuLinks />
      </div>
    </>
  );
};

const MenuLinks = () => (
  <div>
    <Link to="/" className="text-decoration-none d-flex align-items-center text-white py-2">
      <i className="bi bi-speedometer2 fs-5"></i>
      <span className="ms-2">Dashboard</span>
    </Link>
    <Link to="/employees" className="text-decoration-none d-flex align-items-center text-white py-2">
      <i className="bi bi-people fs-5"></i>
      <span className="ms-2">All Employees</span>
    </Link>
    <Link to="/add-employee" className="text-decoration-none d-flex align-items-center text-white py-2">
      <i className="bi bi-person-plus fs-5"></i>
      <span className="ms-2">Add Employee</span>
    </Link>
    <Link to="/departments" className="text-decoration-none d-flex align-items-center text-white py-2">
      <i className="bi bi-building fs-5"></i>
      <span className="ms-2">Departments</span>
    </Link>
  </div>
);

export default SideBarMenu;
