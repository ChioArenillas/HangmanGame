import React, { useState } from 'react'
import { languages } from './lenguages'
import { clsx } from 'clsx'
import { getFarewellText, randomWord } from './utils'
import ConfettiContainer from './components/ConfettiContainer'
import Header from './components/Header'
import GameStatus from './components/GameStatus'
import LanguageChips from './components/LanguageChips'
import WordLetters from './components/WordLetters'
import AriaLiveStatus from './components/AriaLiveStatus'
import Keyboard from './components/Keyboard'
import NewGameButton from './components/NewGameButton'

export default function App() {

  const [currentWord, setCurrentWord] = useState<string>((): string => randomWord())
  const alphabet = "abcdefghijklmnopqrstuvwxyz"
  const [guessedLetters, setGuessedLetters] = useState<string[]>([])

  const numGuessesLeft: number = languages.length - 1
  const wrongGuessCount: number = guessedLetters.filter((letter: string): boolean => !currentWord.includes(letter)).length
  const isGameWon: boolean = currentWord.split("").every((letter: string): boolean => guessedLetters.includes(letter))
  const isGameLost: boolean = wrongGuessCount >= numGuessesLeft
  const isGameOver: boolean = isGameWon || isGameLost
  const lastGuessedLetter: string = guessedLetters[guessedLetters.length - 1]
  const isLastGuessIncorrect: boolean = lastGuessedLetter && !currentWord.includes(lastGuessedLetter)


  function addGuessedLetter(letter:string):void {
    setGuessedLetters((prevLetters:string[]):string[] =>
      prevLetters.includes(letter) ? prevLetters : [...prevLetters, letter])
  }

  function resetGame():void {
    setCurrentWord(randomWord())
    setGuessedLetters([])
  }





  return (
    <>

      <main>
        <ConfettiContainer isGameWon={isGameWon}/>
        <Header />

        <GameStatus 
          isGameWon={isGameWon}
          isGameLost={isGameLost}
          isGameOver={isGameOver}
          isLastGuessIncorrect={isLastGuessIncorrect}
          wrongGuessCount={wrongGuessCount}
        />

        <LanguageChips 
          languages={languages}
          wrongGuessCount={wrongGuessCount}
          />

        <WordLetters 
          currentWord={currentWord}
          isGameLost={isGameLost}
          guessedLetters={guessedLetters}
        />

        <AriaLiveStatus 
          currentWord={currentWord}
          lastGuessedLetter={lastGuessedLetter}
          guessedLetters={guessedLetters}
          numGuessesLeft={numGuessesLeft}
        />

        <Keyboard
        alphabet={alphabet}
        guessedLetters={guessedLetters}
        currentWord={currentWord}
        isGameOver={isGameOver}
        addGuessedLetter={addGuessedLetter}
         />

        <NewGameButton
          isGameOver={isGameOver}
          resetGame={resetGame}
        />
      </main>
    </>

  )
}
