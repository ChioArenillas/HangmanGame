import Confetti from 'react-confetti'
import type { JSX } from 'react'

export default function ConfettiContainer({ isGameWon }: { isGameWon: boolean }): JSX.Element | null {
    return (
        <>
        {isGameWon && <Confetti />}
        </>
    )
}

