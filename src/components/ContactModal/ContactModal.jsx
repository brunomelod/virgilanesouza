import { useEffect } from 'react'
import './ContactModal.css'

function ContactModal({ isOpen, onClose, email, phone }) {
  useEffect(() => {
    if (!isOpen) return

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.()
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div className="contact-modal-overlay" role="presentation" onClick={onClose}>
      <div
        className="contact-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Informações de contato"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="contact-modal-header">
          <h3 className="contact-modal-title">Contato</h3>
          <button type="button" className="contact-modal-close" onClick={onClose} aria-label="Fechar">
            ×
          </button>
        </div>

        <div className="contact-modal-body">
          <div className="contact-modal-row">
            <span className="contact-modal-label">E-mail:</span>
            <a className="contact-modal-value" href={`mailto:${email}`}>
              {email}
            </a>
          </div>

          <div className="contact-modal-row">
            <span className="contact-modal-label">Tel/WhatsApp:</span>
            <a className="contact-modal-value" href={`tel:${phone.replace(/\s/g, '')}`}>
              {phone}
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContactModal

