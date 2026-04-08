import React from 'react'
import { languages } from '../lenguages'
import { getFarewellText } from '../utils'

export default function GameStatus({
    isGameWon,
    isGameLost,
    isGameOver,
    isLastGuessIncorrect,
    wrongGuessCount
}) {
  return (
        <section aria-live='polite' role='status' className='game-status'>
          {!isGameOver && isLastGuessIncorrect &&
            <div className='farewelText'><p>{getFarewellText(languages[wrongGuessCount - 1].name)}</p></div>}
          {isGameWon &&
            <div className='won'><h1>You win!</h1> <p>Well done! 🎉</p></div>}
          {isGameLost &&
            <div className='lost'><h1>Game over!</h1> <p>You lose! Better start learning Assembly 😭</p></div>}
        </section>
  )
}
