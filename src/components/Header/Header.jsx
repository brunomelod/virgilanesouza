import './Header.css'
import { useState } from 'react'
import ContactModal from '../ContactModal/ContactModal'

function Header() {
  const [isContactOpen, setIsContactOpen] = useState(false)

  return (
    <header className="header">
      <nav className="header-links" aria-label="Links principais">
        <button
          type="button"
          className="icon-link contact-link header-link-button"
          onClick={() => setIsContactOpen(true)}
        >
          Contato
        </button>
        <a
          href="https://www.linkedin.com/in/virgilane-souza-0923081b8/"
          target="_blank"
          rel="noopener noreferrer"
          className="icon-link linkedin-link"
        >
          LinkedIn
        </a>
      </nav>

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        email="vrigilanesouza@gmail.com"
        phone="+55 71 99146-8399"
      />
    </header>
  )
}

export default Header

