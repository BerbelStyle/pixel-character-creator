import './ColorSwatches.scss'

interface Swatch {
    id: string
    hex: string
}

interface Props {
    swatches: Swatch[]
    selected: string
    onSelect: (id: string) => void
}

function ColorSwatches({ swatches, selected, onSelect }: Props) {
    return (
        <div className="swatches">
            {swatches.map(swatch => (
                <button
                    key={swatch.id}
                    className={`swatch ${selected === swatch.id ? 'swatch--active' : ''}`}
                    style={{ background: swatch.hex }}
                    onClick={() => onSelect(swatch.id)}
                />
            ))}
        </div>
    )
}

export default ColorSwatches