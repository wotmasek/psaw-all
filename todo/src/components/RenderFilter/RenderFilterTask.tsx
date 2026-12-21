import 'bootstrap/dist/css/bootstrap.min.css';
import type { MyFilter } from '../../types.ts';

export function RenderFilter({
    filter,
    setFilter,
}: {
    filter: MyFilter;
    setFilter: React.Dispatch<React.SetStateAction<MyFilter>>;
}) {
    return (
        <div className="form-group d-flex flex-row mb-3">
            <button type="button" className={filter === "all" ? "btn btn-primary" : "btn btn-secondary"} onClick={() => setFilter("all")}>Wszystkie</button>
            <button type="button" className={filter === "active" ? "btn btn-primary" : "btn btn-secondary"} onClick={() => setFilter("active")}>Aktywne</button>
            <button type="button" className={filter === "inactive" ? "btn btn-primary" : "btn btn-secondary"} onClick={() => setFilter("inactive")}>Nieaktywne</button>
        </div>
    );
}