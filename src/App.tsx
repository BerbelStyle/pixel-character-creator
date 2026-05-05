import { useRef } from 'react'
import CharacterPreview from './components/CharacterPreview/CharacterPreview'
import CustomizerPanel from './components/CustomizerPanel/CustomizerPanel'
import { useCharacter } from './hooks/useCharacter'
import './App.scss'
import html2canvas from 'html2canvas'
import LanguageSelector from './components/LanguageSelector/LanguageSelector'
import { useTranslation } from 'react-i18next'

function App() {
  const { character, update } = useCharacter()
  const previewRef = useRef<HTMLDivElement>(null)
  const { t } = useTranslation()

  const handleDownload = async () => {
    if (!previewRef.current) return
    const canvas = await html2canvas(previewRef.current, {
      backgroundColor: null,
    })
    const link = document.createElement('a')
    link.download = `${character.name || 'avatar'}.png`
    link.href = canvas.toDataURL()
    link.click()
  }

  return (
    <div className="app">
      <LanguageSelector />
      <h1 className="app-title">{t("title")}</h1>
      <p className="app-subtitle">{t("subtitle")}</p>
      <CustomizerPanel character={character} update={update} onDownload={handleDownload}>
        <div ref={previewRef}>
          <CharacterPreview character={character} />
        </div>
      </CustomizerPanel>
    </div>
  )
}

export default App
