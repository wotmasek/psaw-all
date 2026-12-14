import { useState } from 'react'
import type { ReactNode } from 'react'

type RenderSectionProps = {
    /** Nagłówek sekcji, kliknięcie w niego zwija i rozwija listę. */
    tytul: string,
    /** Zawartość sekcji widoczna, gdy lista jest otwarta. */
    children: ReactNode
}

export function RenderSection({ tytul, children }: RenderSectionProps) {
    const [otwarta, setOtwarta] = useState(true)

    return (
        <section>
            <h2
                className="mt-4"
                style={{ cursor: 'pointer' }}
                onClick={() => setOtwarta(!otwarta)}
            >
                {otwarta ? '▾' : '▸'} {tytul}
            </h2>

            {otwarta && children}
        </section>
    )
}
