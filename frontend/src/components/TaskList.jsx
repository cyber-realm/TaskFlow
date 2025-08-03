import React from 'react';
import TaskItem from './TaskItem';

const TaskList = ({ tasks, onTaskUpdated, onTaskDeleted }) => {
    if (tasks.length === 0) {
        return (
            <div className="text-center py-8 text-gray-500">
                هیچ وظیفه‌ای یافت نشد
            </div>
        );
    }

    return (
        <div className="mt-6">
            {tasks.map(task => (
                <TaskItem
                    key={task.id}
                    task={task}
                    onTaskUpdated={onTaskUpdated}
                    onTaskDeleted={onTaskDeleted}
                />
            ))}
        </div>
    );
};

export default TaskList;