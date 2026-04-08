import clsx from 'clsx'
import type { JSX } from 'react'

type WordLettersProps = {
    currentWord:string,
    isGameLost:boolean,
    guessedLetters:string[]
}

export default function WordLetters({
    currentWord,
    isGameLost,
    guessedLetters
}:WordLettersProps): JSX.Element {
      const letters:JSX.Element[] = currentWord.split('').map((letter:string, index: number): JSX.Element => {
        const revealLetter:boolean = isGameLost || guessedLetters.includes(letter)
        const letterClassName:string = clsx(isGameLost && !guessedLetters.includes(letter) && "missed-letter")
        return (
          <span className={letterClassName} key={index}>
            {revealLetter ? letter.toUpperCase() : ""}</span>
        )
      }
      )
    
  return (
        <section className='word'>
          {letters}
        </section>
  )
}
