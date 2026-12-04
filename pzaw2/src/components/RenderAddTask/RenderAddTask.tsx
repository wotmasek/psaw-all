import 'bootstrap/dist/css/bootstrap.min.css';
import { useState } from 'react';

export function RenderAddTask(props: { addTask: (name: string) => void }) {
    const [name, setName] = useState(""); 

    return (
        <div className="form-group d-flex justify-content-center mb-2">
            <input
                type="text"
                className="form-control"
                placeholder="Enter task"
                value={ name }
                onChange={(e) => setName(e.target.value)}
            />
            <button type="button" className="btn btn-primary" onClick={() => name !== "" && props.addTask(name)}>
                Add
            </button>
        </div>
    );
}