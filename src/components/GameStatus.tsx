import { languages } from '../languages'
import { getFarewellText } from '../utils'
import type { JSX } from 'react'

type GameStatusProps = {
    isGameWon: boolean,
    isGameLost: boolean,
    isGameOver: boolean,
    isLastGuessIncorrect: boolean,
    wrongGuessCount: number
}

export default function GameStatus({
    isGameWon,
    isGameLost,
    isGameOver,
    isLastGuessIncorrect,
    wrongGuessCount
}:GameStatusProps): JSX.Element {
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
