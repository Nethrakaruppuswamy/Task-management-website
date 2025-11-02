import React from "react";
import { Link } from "react-router-dom";

const TaskTable = ({ tasks, handleDelete }) => {
  return (
    <table>
      <thead>
        <tr>
          <th>Title</th>
          <th>Due Date</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {tasks.length === 0 ? (
          <tr>
            <td colSpan="3" style={{ textAlign: "center", color: "#777" }}>
              No tasks found
            </td>
          </tr>
        ) : (
          tasks.map((task) => (
            <tr key={task.id}>
              <td>{task.title}</td>
              <td>{task.dueDate}</td>
              <td>
                <Link to={`/edit/${task.id}`}>
                  <button style={{ backgroundColor: "#f57c00", marginRight: "8px" }}>
                    Edit
                  </button>
                </Link>
                <button
                  style={{ backgroundColor: "#d32f2f" }}
                  onClick={() => handleDelete(task.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
};

export default TaskTable;
