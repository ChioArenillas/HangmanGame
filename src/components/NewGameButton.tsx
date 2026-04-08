import type { JSX } from "react"

type NewGameButtonProps = {
    isGameOver:boolean,
    resetGame: () => void
}

export default function NewGameButton({
    isGameOver,
    resetGame
}: NewGameButtonProps): JSX.Element | null {
  return (
    <div>
        {isGameOver && <button onClick={resetGame}>New Game</button>}
    </div>
  )
}
