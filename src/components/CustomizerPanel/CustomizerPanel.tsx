import type { Character } from '../../hooks/useCharacter'
import ColorSwatches from '../ColorSwatches/ColorSwatches'
import {
    skinColors,
    hairStyles,
    hairColors,
    facialhairStyles,
    facialhairColors,
    topStyles,
    topColors,
    bottomStyles,
    bottomColors,
    shoesStyles,
    shoesColors
} from '../../data/options'
import { } from '../../data/options'
import './CustomizerPanel.scss'
import { useTranslation } from 'react-i18next'

interface Props {
    character: Character
    update: (field: keyof Character, value: string | number) => void
    children: React.ReactNode
    onDownload: () => void
}

function CustomizerPanel({ character, update, children, onDownload }: Props) {
    const { t } = useTranslation()

    return (
        <div className="panel">
            <div className="panel-top">
                <div className="panel-left">
                    <div className="panel-preview">
                        {children}
                    </div>
                    <input
                        type="text"
                        placeholder={t("buttons.name")}
                        value={character.name}
                        onChange={e => update('name', e.target.value)}
                        className="panel-name-input"
                    />
                </div>

                <div className="panel-right">

                    <span className="panel-section-label">{t("sections.appearance")}</span>

                    <div className="style-row">
                        <span className="style-row-label">{t("rows.skin")}</span>
                        <ColorSwatches
                            swatches={skinColors}
                            selected={character.skinColor}
                            onSelect={v => update('skinColor', v)}
                        />
                    </div>

                    <div className="style-row">
                        <span className="style-row-label">{t("rows.hair")}</span>
                        <div className="style-row-picker">
                            <button onClick={() => update('hairStyle', (Number(character.hairStyle) - 1 + hairStyles.length) % hairStyles.length)}>‹</button>
                            <span>{character.hairStyle + 1}</span>
                            <button onClick={() => update('hairStyle', (Number(character.hairStyle) + 1) % hairStyles.length)}>›</button>
                        </div>
                        <ColorSwatches
                            swatches={hairColors}
                            selected={character.hairColor}
                            onSelect={v => update('hairColor', v)}
                        />
                    </div>
                    <div className="style-row">
                        <span className="style-row-label">{t("rows.beard")}</span>
                        <div className="style-row-picker">
                            <button onClick={() => update('facialhairStyle', (Number(character.facialhairStyle) - 1 + facialhairStyles.length) % facialhairStyles.length)}>‹</button>
                            <span>{character.facialhairStyle + 1}</span>
                            <button onClick={() => update('facialhairStyle', (Number(character.facialhairStyle) + 1) % facialhairStyles.length)}>›</button>
                        </div>
                        <ColorSwatches
                            swatches={facialhairColors}
                            selected={character.facialhairColor}
                            onSelect={v => update('facialhairColor', v)}
                        />
                    </div>

                    <span className="panel-section-label">{t("sections.clothing")}</span>

                    <div className="style-row">
                        <span className="style-row-label">{t("rows.top")}</span>
                        <div className="style-row-picker">
                            <button onClick={() => update('topStyle', (Number(character.topStyle) - 1 + topStyles.length) % topStyles.length)}>‹</button>
                            <span>{character.topStyle + 1}</span>
                            <button onClick={() => update('topStyle', (Number(character.topStyle) + 1) % topStyles.length)}>›</button>
                        </div>
                        <ColorSwatches
                            swatches={topColors}
                            selected={character.topColor}
                            onSelect={v => update('topColor', v)}
                        />
                    </div>
                    <div className="style-row">
                        <span className="style-row-label">{t("rows.bottom")}</span>
                        <div className="style-row-picker">
                            <button onClick={() => update('bottomStyle', (Number(character.bottomStyle) - 1 + bottomStyles.length) % bottomStyles.length)}>‹</button>
                            <span>{character.bottomStyle + 1}</span>
                            <button onClick={() => update('bottomStyle', (Number(character.bottomStyle) + 1) % bottomStyles.length)}>›</button>
                        </div>
                        <ColorSwatches
                            swatches={bottomColors}
                            selected={character.bottomColor}
                            onSelect={v => update('bottomColor', v)}
                        />
                    </div>
                    <div className="style-row">
                        <span className="style-row-label">{t("rows.shoes")}</span>
                        <div className="style-row-picker">
                            <button onClick={() => update('shoesStyle', (Number(character.shoesStyle) - 1 + shoesStyles.length) % shoesStyles.length)}>‹</button>
                            <span>{character.shoesStyle + 1}</span>
                            <button onClick={() => update('shoesStyle', (Number(character.shoesStyle) + 1) % shoesStyles.length)}>›</button>
                        </div>
                        <ColorSwatches
                            swatches={shoesColors}
                            selected={character.shoesColor}
                            onSelect={v => update('shoesColor', v)}
                        />
                    </div>
                </div>
            </div>
            <div className="panel-bottom">
                <button className="panel-download" onClick={onDownload}>{t("download")}</button>
            </div>

        </div>
    )
}

export default CustomizerPanel