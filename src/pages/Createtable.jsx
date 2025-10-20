import { useNavigate } from 'react-router-dom';
import { useTaskForm } from '../hooks/userform';
import TaskForm from '../components/Taskform';

function CreateTask() {
  const navigate = useNavigate();
  const { formValues, handleChange, resetForm } = useTaskForm({ title: '', dueDate: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    savedTasks.push({ ...formValues, id: Date.now() });
    localStorage.setItem("tasks", JSON.stringify(savedTasks));
    resetForm();
    navigate("/");
  };

  return <TaskForm formValues={formValues} handleChange={handleChange} handleSubmit={handleSubmit} />;
}

export default CreateTask;
