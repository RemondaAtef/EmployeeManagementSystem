import { useEffect, useState } from "react";
import { googleLogout } from "@react-oauth/google";
import EmployeeTable from "./components/EmployeeTable";
import EmployeeFormModal from "./components/EmployeeFormModal";
import Login from "./components/Login";
import { getEmployees, createEmployee, updateEmployee, deleteEmployee } from "./api/employeeApi";
import "./App.css";

function decodeGoogleUser(token) {
  const payload = token.split(".")[1];
  return JSON.parse(atob(payload));
}

function App() {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);

  const [employees, setEmployees] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [modalState, setModalState] = useState(null);


  useEffect(() => {
    if (token) loadEmployees();
  }, [token]);

  function handleLoginSuccess(googleToken) {
    setToken(googleToken);
    setUser(decodeGoogleUser(googleToken));
  }

  function handleLogout() {
    googleLogout();
    setToken(null);
    setUser(null);
    setEmployees([]);
  }

  async function loadEmployees() {
    try {
      setIsLoading(true);
      setLoadError("");
      const data = await getEmployees(token);
      setEmployees(data);
    } catch (err) {
      setLoadError(err.message);
    } finally {
      setIsLoading(false);
    }
  }

  async function handleSave(formValues) {
    if (modalState?.id) {
      await updateEmployee(token, modalState.id, formValues);
    } else {
      await createEmployee(token, formValues);
    }
    setModalState(null);
    await loadEmployees();
  }

  async function handleDelete(employee) {
    const confirmed = window.confirm(`Delete ${employee.name}? This cannot be undone.`);
    if (!confirmed) return;

    await deleteEmployee(token, employee.id);
    await loadEmployees();
  }

  
  if (!token) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="page">
      <header className="page-header">
        <div>          
          <h1>Employee Management</h1>
        </div>
        <div className="header-actions">
         
          <div className="user-chip">            
            <span>{user.name}</span> <span></span>            
            <button className="btn-link" onClick={handleLogout}>
              Sign out
            </button>
          </div>
          <br></br>
         <button className="btn-primary" onClick={() => setModalState({})}>
            + Add employee
          </button>
        </div>
      </header>

      <main className="page-content">
        {isLoading && <p className="status-message">Loading employees…</p>}

        {!isLoading && loadError && <p className="status-message error">{loadError}</p>}

        {!isLoading && !loadError && (
          <EmployeeTable employees={employees} onEdit={setModalState} onDelete={handleDelete} />
        )}
      </main>

      {modalState && (
        <EmployeeFormModal
          employee={modalState.id ? modalState : null}
          onSave={handleSave}
          onCancel={() => setModalState(null)}
        />
      )}
    </div>
  );
}

export default App;
