import React from 'react';
import { Link } from 'react-router-dom';

const TaskTable = ({ tasks, handleDelete }) => {
  return (
    <table border="1" cellPadding="10" width="100%">
      <thead>
        <tr>
          <th>Title</th>
          <th>Due Date</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {tasks.length === 0 ? (
          <tr><td colSpan="3">No tasks found</td></tr>
        ) : (
          tasks.map((task) => (
            <tr key={task.id}>
              <td>{task.title}</td>
              <td>{task.dueDate}</td>
              <td>
                <Link to={`/edit/${task.id}`}>Edit</Link> |{" "}
                <button onClick={() => handleDelete(task.id)}>Delete</button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
};

export default TaskTable;
