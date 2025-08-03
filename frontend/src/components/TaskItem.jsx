import React from 'react';
import { FaTrash, FaEdit } from 'react-icons/fa';
import { updateTask, deleteTask } from '../services/api';

const TaskItem = ({ task, onTaskUpdated, onTaskDeleted }) => {
    const handleToggleComplete = async () => {
        try {
            await updateTask(task.id, { ...task, completed: !task.completed });
            onTaskUpdated();
        } catch (error) {
            console.error('Error updating task:', error);
        }
    };

    const handleDelete = async () => {
        try {
            await deleteTask(task.id);
            onTaskDeleted();
        } catch (error) {
            console.error('Error deleting task:', error);
        }
    };

    return (
        <div className={`p-4 mb-3 rounded-lg shadow-md ${
            task.completed ? 'bg-green-50 border-l-4 border-green-500' : 'bg-white'
        }`}>
            <div className="flex items-center justify-between">
                <div className="flex items-center">
                    <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={handleToggleComplete}
                        className="h-5 w-5 text-green-500 rounded focus:ring-green-400"
                    />
                    <div className="ml-3">
                        <h3 className={`text-lg font-medium ${
                            task.completed ? 'line-through text-gray-500' : 'text-gray-800'
                        }`}>
                            {task.title}
                        </h3>
                        {task.description && (
                            <p className="text-gray-600 mt-1">{task.description}</p>
                        )}
                    </div>
                </div>
                <button
                    onClick={handleDelete}
                    className="text-red-500 hover:text-red-700 transition-colors"
                >
                    <FaTrash />
                </button>
            </div>
            <div className="mt-2 text-sm text-gray-500">
                {new Date(task.created_at).toLocaleString()}
            </div>
        </div>
    );
};

export default TaskItem;