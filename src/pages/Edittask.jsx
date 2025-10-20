import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useTaskForm } from '../hooks/userform';
import TaskForm from '../components/Taskform';

function EditTask() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { formValues, handleChange, setFormValues } = useTaskForm({ title: '', dueDate: '' });

  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    const task = savedTasks.find(t => t.id === Number(id));
    if(task) setFormValues(task);
  }, [id, setFormValues]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    const updatedTasks = savedTasks.map(t => t.id === Number(id) ? formValues : t);
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
    navigate("/");
  };

  return <TaskForm formValues={formValues} handleChange={handleChange} handleSubmit={handleSubmit} />;
}

export default EditTask;
