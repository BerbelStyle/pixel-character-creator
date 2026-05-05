import type { Character } from '../../hooks/useCharacter'
import './CharacterPreview.scss'

interface Props {
    character: Character
}

function CharacterPreview({ character }: Props) {
    const skinSrc = `/assets/skins/${character.skinColor}/${character.skinStyle + 1}.png`
    const facialhairSrc = `/assets/facialhairs/${character.facialhairColor}/${character.facialhairStyle + 1}.png`
    const hairSrc = `/assets/hairs/${character.hairColor}/${character.hairStyle + 1}.png`
    const topSrc = `/assets/tops/${character.topColor}/${character.topStyle + 1}.png`
    const bottomSrc = `/assets/bottoms/${character.bottomColor}/${character.bottomStyle + 1}.png`
    const shoesSrc = `/assets/shoes/${character.shoesColor}/${character.shoesStyle + 1}.png`

    return (
        <div className="character-preview">
            <img src={skinSrc} alt="skin" />
            <img src={facialhairSrc} alt="facialhair" />
            <img src={bottomSrc} alt="bottom" />
            <img src={topSrc} alt="top" />
            <img src={hairSrc} alt="hair" />
            <img src={shoesSrc} alt="shoes" />
        </div>
    )
}

export default CharacterPreview