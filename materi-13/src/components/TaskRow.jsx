import { memo } from 'react';

function TaskRow({ task, onToggle }) {
    return (
        <li className={`task-item ${task.selesai ? 'task-done' : ''}`}>
            <div className="task-info">
                <span className="task-status">
                    {task.selesai ? '✓' : '○'}
                </span>

                <span className="task-title">
                    {task.judul}
                </span>
            </div>

            <button
                type="button"
                className="task-button"
                onClick={() => onToggle(task.id)}
            >
                {task.selesai ? 'Aktifkan' : 'Selesai'}
            </button>
        </li>
    );
}

export default memo(TaskRow);