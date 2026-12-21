import type { Task } from '../templates'
import '../App.css'

function TaskItem(task: Task) {
  return (
    <div className="card shadow-sm">
      <div className="card-body d-flex align-items-center gap-3">
        <label className="form-check d-flex align-items-center gap-2 flex-grow-1 mb-0">
          <input
            className="form-check-input mt-0"
            type="checkbox"
            defaultChecked={task.active}
          />
          <span className="form-check-label">{task.title}</span>
        </label>
        <button className="btn btn-outline-danger" type="button" aria-label="Usuń zadanie">
          <i className="bi bi-trash" aria-hidden="true"></i>
        </button>
      </div>
    </div>
  )
}

export default TaskItem