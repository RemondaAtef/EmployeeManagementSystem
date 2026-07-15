
import { useState } from "react";

const ROWS_PER_PAGE = 5;

function EmployeeTable({ employees, onEdit, onDelete }) {
  const [currentPage, setCurrentPage] = useState(1);

  if (employees.length === 0) {
    return (
      <div className="empty-state">
        <p>No employees yet.</p>
        <span>Click "Add employee" to create the first one.</span>
      </div>
    );
  }

  const totalPages = Math.max(1, Math.ceil(employees.length / ROWS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const startIndex = (safePage - 1) * ROWS_PER_PAGE;
  const visibleEmployees = employees.slice(startIndex, startIndex + ROWS_PER_PAGE);

  return (
    <>
      <table className="employee-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Position</th>
            <th>Salary</th>
            <th aria-label="Actions" />
          </tr>
        </thead>
        <tbody>    
          {visibleEmployees.map((employee) => (
            <tr key={employee.id}>
              <td>{employee.name}</td>
              <td>{employee.email}</td>
              <td>{employee.department}</td>
              <td>{employee.position}</td>
              <td>{employee.salary.toLocaleString()} EGP</td>
              <td className="actions-cell">
                <button className="btn-icon" onClick={() => onEdit(employee)}>
                  Edit
                </button>
                <button className="btn-icon danger" onClick={() => onDelete(employee)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {totalPages > 1 && (
        <div className="pagination">
          <button
            className="btn-secondary"
            disabled={safePage === 1}
            onClick={() => setCurrentPage(safePage - 1)}
          >
            Previous
          </button>

          <span className="pagination-status">
            Page {safePage} of {totalPages}
          </span>

          <button
            className="btn-secondary"
            disabled={safePage === totalPages}
            onClick={() => setCurrentPage(safePage + 1)}
          >
            Next
          </button>
        </div>
      )}
    </>
  );
}

export default EmployeeTable;