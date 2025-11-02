import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import CreateTask from "./pages/Createtable";
import EditTask from "./pages/Edittask";
import NotFound from "./pages/Notfound";
import "./App.css";

function App() {
  return (
    <Router>
      <nav className="navbar">
        <h2 className="logo">Task Manager</h2>
        <div>
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/create" className="nav-link">Create Task</Link>
        </div>
      </nav>

      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create" element={<CreateTask />} />
          <Route path="/edit/:id" element={<EditTask />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
