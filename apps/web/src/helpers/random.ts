const characters = 'abcdefghijklmnopqrstuvwxyz'
const numbers = '0123456789'

const shuffle = (text: string) => {
  const textSplited = text.split('')
  const textSplitedSize = textSplited.length

  for (let count = textSplitedSize - 1; count > 0; count--) {
    const randomNumber = Math.floor(Math.random() * (count + 1))
    const caracter = textSplited[count]

    textSplited[count] = textSplited[randomNumber]
    textSplited[randomNumber] = caracter
  }
  return textSplited.join('')
}

const getRandomCharacter = (caracters: string = '') => {
  const charactersLength = caracters.length

  const randomCharacter = caracters.charAt(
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

type RandomCaracterProps =
  | 'characters'
  | 'numbers'
  | 'charactersAndnumbers'
  | 'numbersAndcharacters'

const getRandomCharacters = (type: RandomCaracterProps, size: number = 1) => {
  if (type === 'characters') {
    return randomCharacterBySize(characters, size)
  }

  if (type === 'numbers') {
    return randomCharacterBySize(numbers, size)
  }

  if (['charactersAndnumbers', 'numbersAndcharacters'].includes(type)) {
    const strCaracter: string = getRandomCharacters('characters', size)
    const strNumber: string = getRandomCharacters('numbers', size)

    if (type === 'charactersAndnumbers') {
      return `${strCaracter}${strNumber}`
    }
    return `${strNumber}${strCaracter}`
  }

  return ''
}

export {
  shuffle,
  getRandomCharacter,
  randomCharacterBySize,
  getRandomCharacters,
}
