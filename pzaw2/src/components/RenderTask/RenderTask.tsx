import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import type { MyFilter } from '../../types';

type RenderTaskProps = {
  id: number;
  name: string;
  status: boolean;
  filter: MyFilter;
  deleteTask: (id: number) => void;
  changeStatus: (id: number, status: boolean) => void;
};

export function RenderTask({
  id,
  name,
  status,
  filter,
  deleteTask,
  changeStatus,
}: RenderTaskProps) {
  if (filter == "all" || filter == "active" && status == true || filter == "inactive" && status == false) {
    return (
        <div className="task d-flex flex-row align-items-center me-3 mb-1">
          <input
              className="form-check-input me-2"
              type="checkbox"
              checked={status}
              onChange={() => changeStatus(id, !status)}
          />

          <label className="form-check-label h5">{name}</label>

          <button type="button" className="btn btn-outline-secondary" onClick={() => deleteTask(id)}>
              <i className="bi bi-trash"></i>
          </button>
        </div>
    );
  }
}