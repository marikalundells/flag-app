import { useState } from 'react'
import './Navbar.css'

function Navbar() {
  const [darkMode, setDarkMode] = useState(false)

  function toggleDarkMode() {
    if (darkMode) {
      document.body.classList.remove('dark')
      setDarkMode(false)
    } else {
      document.body.classList.add('dark')
      setDarkMode(true)
    }
  }

  return (
    <nav className="navbar">
      <a href="/" className="navbar-title">
        The Flag App
      </a>

      <div className="navbar-right">
        <span className="navbar-mode-label">
          {darkMode ? 'Dark Mode' : 'Light Mode'}
        </span>

        <button
          className={`toggle-switch ${darkMode ? 'toggle-on' : ''}`}
          onClick={toggleDarkMode}
          aria-label="Toggle dark mode"
        >
          <span className="toggle-thumb" />
        </button>
      </div>
    </nav>
  )
}

export default Navbar