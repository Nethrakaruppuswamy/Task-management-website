import React from 'react';

const TaskForm = ({ formValues, handleChange, handleSubmit }) => {
  return (
    <form onSubmit={handleSubmit}>
      <label>Title:</label>
      <input
        name="title"
        value={formValues.title}
        onChange={handleChange}
        required
      />
      <br /><br />
      <label>Due Date:</label>
      <input
        type="date"
        name="dueDate"
        value={formValues.dueDate}
        onChange={handleChange}
        required
      />
      <br /><br />
      <button type="submit">Save</button>
    </form>
  );
};

export default TaskForm;
