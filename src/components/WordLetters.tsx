import React from 'react'
import clsx from 'clsx'

export default function WordLetters({
    currentWord,
    isGameLost,
    guessedLetters
}) {
      const letters = currentWord.split('').map((letter, index) => {
        const revealLetter = isGameLost || guessedLetters.includes(letter)
        const letterClassName = clsx(isGameLost && !guessedLetters.includes(letter) && "missed-letter")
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
