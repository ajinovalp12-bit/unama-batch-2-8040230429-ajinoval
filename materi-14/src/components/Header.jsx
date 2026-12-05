import { useTheme } from '../context/ThemeContext'

export default function Header() {
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="app-header">
      <div>
        <h1>Buku Kontak</h1>
        <p>Kelola kontak teman, keluarga, dan rekan kerja.</p>
      </div>

      <button
        type="button"
        className="theme-button"
        onClick={toggleTheme}
      >
        {theme === 'light' ? '🌙 Mode Gelap' : '☀️ Mode Terang'}
      </button>
    </header>
  )
}
