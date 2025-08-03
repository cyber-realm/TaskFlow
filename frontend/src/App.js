import React, { useState, useEffect } from 'react';
import TaskList from './components/TaskList';
import AddTaskForm from './components/AddTaskForm';
import TaskFilter from './components/TaskFilter';
import { getTasks } from './services/api';

function App() {
    const [tasks, setTasks] = useState([]);
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            const response = await getTasks();
            setTasks(response.data);
        } catch (error) {
            console.error('Error fetching tasks:', error);
        }
    };

    const filteredTasks = tasks.filter(task => {
        if (filter === 'completed') return task.completed;
        if (filter === 'active') return !task.completed;
        return true;
    });

    return (
        <div className="container mx-auto p-4 max-w-2xl">
            <h1 className="text-3xl font-bold text-center mb-8">TaskFlow</h1>

            <AddTaskForm onTaskAdded={fetchTasks} />

            <TaskFilter currentFilter={filter} onFilterChange={setFilter} />

            <TaskList
                tasks={filteredTasks}
                onTaskUpdated={fetchTasks}
                onTaskDeleted={fetchTasks}
            />
        </div>
    );
}

export default App;