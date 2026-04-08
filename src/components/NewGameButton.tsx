import React from 'react'

export default function NewGameButton({
    isGameOver,
    resetGame
}) {
  return (
    <div>
        {isGameOver && <button onClick={resetGame}>New Game</button>}
    </div>
  )
}
