import React from "react";
const TaskForm = ({ formValues, handleChange, handleSubmit }) => {
  return (
    <form onSubmit={handleSubmit}>
      <h3 style={{ color: "#4a148c", textAlign: "center" }}>Task Form</h3>
      <label>Title</label>
      <input
        name="title"
        value={formValues.title}
        onChange={handleChange}
        required
      />

      <label>Due Date</label>
      <input
        type="date"
        name="dueDate"
        value={formValues.dueDate}
        onChange={handleChange}
        required
      />

      <br />
      <button type="submit" style={{ marginTop: "10px", width: "100%" }}>
        Save Task
      </button>
    </form>
  );
};

export default TaskForm;
