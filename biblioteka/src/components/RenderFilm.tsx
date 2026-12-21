import type { Film } from '../types'

export function RenderFilm({
    plakat,
    tytul,
    rok_wydania,
    ocena,
}: Film) {
    return (
        <div className="col-md-4 mb-3">
            <div className="card">
                <img
                    className="card-img-top"
                    src={plakat}
                    alt={`Plakat filmu ${tytul}`}
                    style={{ height: '400px', objectFit: 'cover' }}
                />

                <div className="card-body">
                    <h5 className="card-title">{tytul}</h5>
                    <p className="card-text">Rok wydania: {rok_wydania}</p>
                    <span className="badge bg-warning text-dark">Ocena: {ocena}/10</span>
                    {ocena >= 8 && <span className="badge bg-success ms-1">Polecany</span>}
                </div>
            </div>
        </div>
    )
}
