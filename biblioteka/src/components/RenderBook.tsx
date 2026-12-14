import type { Ksiazka } from '../types'

export function RenderBook({
    okladka,
    tytul,
    rok_wydania,
    liczba_stron,
}: Ksiazka) {
    return (
        <div className="col-md-4 mb-3">
            <div className="card">
                <img
                    className="card-img-top"
                    src={okladka}
                    alt={`Okładka książki ${tytul}`}
                    style={{ height: '400px', objectFit: 'cover' }}
                />

                <div className="card-body">
                    <h5 className="card-title">{tytul}</h5>
                    <p className="card-text">Rok wydania: {rok_wydania}</p>
                    <p className="card-text">Liczba stron: {liczba_stron}</p>
                    {rok_wydania < 2000 && <span className="badge bg-secondary">Klasyka</span>}
                </div>
            </div>
        </div>
    )
}
