import React from 'react'

export default function LanguageChips({
    languages,
    wrongGuessCount
}) {
    const languageElements = languages.map((lang, index) => {
        const styles = {
            backgroundColor: lang.backgroundColor,
            color: lang.color
        }
        const isLanguageLost = index < wrongGuessCount
        return (
            <span
                className={`chip ${isLanguageLost ? "wrong" : ""}`}
                key={index} style={styles}>{lang.name}</span>
        )
    })


    return (
        <section className='language-chips'>
            {languageElements}
        </section>
    )
}
