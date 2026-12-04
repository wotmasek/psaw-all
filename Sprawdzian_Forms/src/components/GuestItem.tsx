export function GuestItem(props: any) {
    // dodac inicjaly jeszcze 

    return(
        <article className="list-group-item px-0 py-3">

            <div className="d-flex align-items-center gap-3">

            <div className="guest-avatar">
                UU
            </div>

            <div className="flex-grow-1">
                <div className="fw-semibold">
                    { props.name }
                </div>
                <div className="small text-secondary">
                    { props.email }
                </div>
                <div className="small text-secondary">
                    { props.phone }
                </div>
            </div>

            <div className="text-end">
                <span className="badge bg-primary">
                Standard
                </span>
                <div className="mt-2">
                    <button
                        className="btn btn-sm btn-outline-danger"
                        type="button"
                    >
                        Usuń
                    </button>
                </div>
            </div>

            </div>

        </article>
    )
}