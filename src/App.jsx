import React from 'react';
import Header from './components/Header';
import AllEmployees from './components/AllEmployeesComponent';
import Dashboard from './components/Dashboard';
import Footer from './components/Footer';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import EmployeeComponent from './components/EmployeeComponent';
import Login from './components/Login';
import SideBarMenu from './components/sideBarMenu';
import DepartmentComponent from './components/DepartmentComponent';

function App() {
  const [isLoggedIn, setIsLoggedIn] = React.useState(() => {
    return localStorage.getItem('isLoggedIn') === 'true';
  });

  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
    localStorage.setItem('isLoggedIn', 'true');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem('isLoggedIn');
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <BrowserRouter>
      <div className="min-vh-100 d-flex flex-column">
        
        <Header
          isLoggedIn={isLoggedIn}
          onLogout={handleLogout}
          onToggleSidebar={toggleSidebar}
        />

       
        <div className="d-flex flex-grow-1" style={{ minHeight: 'calc(100vh - 120px)' }}>
          {isLoggedIn && (
            <SideBarMenu
              isOpen={isSidebarOpen}
              onClose={() => setIsSidebarOpen(false)}
            />
          )}

          <main
            className="flex-grow-1"
            style={{
              backgroundColor: '#f8f9fa',
              padding: '1rem',
            }}
          >
            <Routes>
              {!isLoggedIn ? (
                <Route path="*" element={<Login onLogin={handleLogin} />} />
              ) : (
                <>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/employees" element={<AllEmployees />} />
                  <Route path="/add-employee" element={<EmployeeComponent />} />
                  <Route path="/update-employee/:id" element={<EmployeeComponent />} />
                  <Route path="/login" element={<Navigate to="/" />} />
                  <Route path="/departments" element={<DepartmentComponent />} />
                </>
              )}
            </Routes>
          </main>
        </div>

        
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
