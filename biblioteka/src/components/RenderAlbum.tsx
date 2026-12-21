import type { Album } from '../types'
import { RenderTrack } from './RenderTrack'

export function RenderAlbum({
    okladka,
    tytul,
    wykonawca,
    gatunekL,
    rok_wydania,
    utwory,
}: Album) {
    return (
        <div className="col-md-4 mb-3">
            <div className="card">
                <img
                    className="card-img-top"
                    src={okladka}
                    alt={`Okładka albumu ${tytul}`}
                />

                <div className="card-body">
                    <h5 className="card-title">{tytul}</h5>
                    <p className="card-text">{wykonawca}, {rok_wydania}</p>
                    <p className="card-text">Gatunek: {gatunekL}</p>
                </div>

                {utwory.length === 0 && <div className="alert alert-info m-3">Brak utworów</div>}

                {utwory.length > 0 && (
                    <div className="card-body">
                        <table className="table table-striped table-hover">
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>Utwór</th>
                                    <th className="text-end">Czas</th>
                                </tr>
                            </thead>
                            <tbody>
                                {utwory.map((utwor, index) => (
                                    <RenderTrack
                                        key={utwor.tytul}
                                        numer={index + 1}
                                        {...utwor}
                                    />
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    )
}
