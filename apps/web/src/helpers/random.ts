const characters = 'abcdefghijklmnopqrstuvwxyz'
const numbers = '0123456789'

const shuffle = (text: string) => {
  const textSplitted = text.split('')
  const textSplittedSize = textSplitted.length

  for (let count = textSplittedSize - 1; count > 0; count--) {
    const randomNumber = Math.floor(Math.random() * (count + 1))
    const character = textSplitted[count]

    textSplitted[count] = textSplitted[randomNumber]
    textSplitted[randomNumber] = character
  }
  return textSplitted.join('')
}

const getRandomCharacter = (characters: string = '') => {
  const charactersLength = characters.length

  const randomCharacter = characters.charAt(
    Math.floor(Math.random() * charactersLength)
  )

  return randomCharacter
}

const randomCharacterBySize = (characters: string, size: number) => {
  let id = ''
  for (let index = 0; index < size; index++) {
    id += getRandomCharacter(characters)
  }
  return id
}

type RandomCharacterProps =
  | 'characters'
  | 'numbers'
  | 'charactersAndNumbers'
  | 'numbersAndCharacters'

const getRandomCharacters = (type: RandomCharacterProps, size: number = 1) => {
  if (type === 'characters') {
    return randomCharacterBySize(characters, size)
  }

  if (type === 'numbers') {
    return randomCharacterBySize(numbers, size)
  }

  if (
    [
      'charactersAndNumbers',
      'numbersAndCharacters',
    ].includes(type)
  ) {
    const strCharacter: string = getRandomCharacters('characters', size)
    const strNumber: string = getRandomCharacters('numbers', size)

    if (type === 'charactersAndNumbers') {
      return `${strCharacter}${strNumber}`
    }
    return `${strNumber}${strCharacter}`
  }

  return ''
}

export {
  shuffle,
  getRandomCharacter,
  randomCharacterBySize,
  getRandomCharacters,
}
