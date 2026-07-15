import { useState } from "react";

const emptyForm = {
  name: "",
  email: "",
  phoneNumber: "",
  department: "",
  position: "",
  salary: "",
};

function EmployeeFormModal({ employee, onSave, onCancel }) {

  const [formValues, setFormValues] = useState(
    employee
      ? {
          name: employee.name,
          email: employee.email,
          phoneNumber: employee.phoneNumber,
          department: employee.department,
          position: employee.position,
          salary: employee.salary,
        }
      : emptyForm
  );
  const [error, setError] = useState("");
  const isEditing = Boolean(employee);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormValues((previous) => ({ ...previous, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault(); // stop the browser from doing a full page reload
    setError("");

    try {
      await onSave({
        ...formValues,
        salary: Number(formValues.salary),
      });
    } catch (err) {
      setError(err.message);
    }
  }

  return (   
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-card" onClick={(event) => event.stopPropagation()}>
        <h2>{isEditing ? "Edit employee" : "Add employee"}</h2>

        <form onSubmit={handleSubmit} className="employee-form">
          <label>
            Full name
            <input name="name" value={formValues.name} onChange={handleChange} required />
          </label>

          <label>
            Email
            <input type="email" name="email" value={formValues.email} onChange={handleChange} required />
          </label>

          <label>
            Phone number
            <input name="phoneNumber" value={formValues.phoneNumber} onChange={handleChange} />
          </label>

          <div className="form-row">
            <label>
              Department
              <input name="department" value={formValues.department} onChange={handleChange} required />
            </label>
            <label>
              Position
              <input name="position" value={formValues.position} onChange={handleChange} required />
            </label>
          </div>

          <label>
            Salary (EGP)
            <input
              type="number"
              name="salary"
              min="0"
              value={formValues.salary}
              onChange={handleChange}
              required
            />
          </label>

          {error && <p className="form-error">{error}</p>}

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onCancel}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              {isEditing ? "Save changes" : "Create employee"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EmployeeFormModal;
