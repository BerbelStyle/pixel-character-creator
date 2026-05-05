import { useTranslation } from 'react-i18next'
import './LanguageSelector.scss'

function LanguageSelector() {
    const { i18n } = useTranslation()

    const languages = [
        { code: 'es-ES', label: 'Español' },
        { code: 'en-GB', label: 'English' },
    ]

    return (
        <div className='language-selector'>
            <select
                value={i18n.language}
                onChange={e => i18n.changeLanguage(e.target.value)}
            >
                {languages.map(lang => (
                    <option key={lang.code} value={lang.code}>
                        {lang.label}
                    </option>
                ))}
            </select>
        </div>
    )
}

export default LanguageSelector