import { useState } from 'react'

export interface Character {
    name: string
    skinStyle: number
    skinColor: string
    hairStyle: number
    hairColor: string
    facialhairStyle: number
    facialhairColor: string
    topStyle: number
    topColor: string
    bottomStyle: number
    bottomColor: string
    shoesStyle: number
    shoesColor: string
}

const defaultCharacter: Character = {
    name: '',
    skinStyle: 0,
    skinColor: 'light3',
    hairStyle: 0,
    hairColor: 'brown1',
    facialhairStyle: 0,
    facialhairColor: 'brown1',
    topStyle: 0,
    topColor: 'white',
    bottomStyle: 0,
    bottomColor: 'black',
    shoesStyle: 0,
    shoesColor: 'red',
}

export function useCharacter() {
    const [character, setCharacter] = useState<Character>(defaultCharacter)

    const update = (field: keyof Character, value: string | number) => {
        setCharacter(prev => ({ ...prev, [field]: value }))
    }

    return { character, update }
}