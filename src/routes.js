import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Home from './components/Home'

// Importing tasks
import Tasks from "./components/Task/Tasks";
import CreateTask from "./components/Task/CreateTask";
import TaskDetails from "./components/Task/TaskDetails";

const routing = () => (
    <div>
    <Routes>
        <Route exact path="/" element={<Home />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route path="/task/new" element={<CreateTask />} />
        <Route path="/task/view" element={<TaskDetails />} />
    </Routes>
    </div>
)
export default routing;
