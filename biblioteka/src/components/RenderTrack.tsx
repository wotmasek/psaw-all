import type { Utwor } from '../types'

type RenderTrackProps = Utwor & {
    /** Numer porządkowy utworu na trackliście. */
    numer: number
}

function formatujCzas(sekundy: number) {
    const minuty = Math.floor(sekundy / 60);
    const sekundyReszta = sekundy % 60;

    if (sekundyReszta < 10) {
        return `${minuty}:0${sekundyReszta}`
    }

    return `${minuty}:${sekundyReszta}`
}

export function RenderTrack({
    numer,
    tytul,
    czas_trwania,
}: RenderTrackProps) {
    return (
        <tr>
            <td>{numer}</td>
            <td>{tytul}</td>
            <td className="text-end">{formatujCzas(czas_trwania)}</td>
        </tr>
    )
}
