import React from 'react';

const TaskFilter = ({ currentFilter, onFilterChange }) => {
    const filters = [
        { value: 'all', label: 'همه' },
        { value: 'active', label: 'فعال' },
        { value: 'completed', label: 'انجام شده' },
    ];

    return (
        <div className="flex space-x-4 mb-6">
            {filters.map(filter => (
                <button
                    key={filter.value}
                    onClick={() => onFilterChange(filter.value)}
                    className={`px-4 py-2 rounded-lg transition-colors ${
                        currentFilter === filter.value
                            ? 'bg-blue-500 text-white'
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                >
                    {filter.label}
                </button>
            ))}
        </div>
    );
};

export default TaskFilter;