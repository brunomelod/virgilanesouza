import React, { useState, useEffect } from 'react'
import Header from '../../components/Header/Header'
import Footer from '../../components/Footer/Footer'
import { experiencesPT } from '../../data/experiences.pt-BR'
import { educationPT } from '../../data/education.pt-BR'
import { useLanguage } from '../../contexts/LanguageContext'
import { getTranslation } from '../../translations'
import './Home.css'

function Home() {
  const { language } = useLanguage()
  const t = (path) => getTranslation(language, path)
  const fullName = 'Virgilane Souza'
  const [displayedName, setDisplayedName] = useState('')
  const [selectedCompany, setSelectedCompany] = useState(null)
  const [selectedAboutTab, setSelectedAboutTab] = useState('resumo')
  const [selectedEducation, setSelectedEducation] = useState(null)

  const experiences = experiencesPT
  const companies = Object.keys(experiences)
  const educationItems = Object.keys(educationPT)

  useEffect(() => {
    if (!selectedCompany && companies.length > 0) {
      setSelectedCompany(companies[0])
    } else if (selectedCompany && !companies.includes(selectedCompany) && companies.length > 0) {
      setSelectedCompany(companies[0])
    }
  }, [selectedCompany, companies, language])

  useEffect(() => {
    if (!selectedEducation && educationItems.length > 0) {
      setSelectedEducation(educationItems[0])
    } else if (selectedEducation && !educationItems.includes(selectedEducation) && educationItems.length > 0) {
      setSelectedEducation(educationItems[0])
    }
  }, [selectedEducation, educationItems])

  useEffect(() => {
    let currentIndex = 0
    const typingInterval = setInterval(() => {
      if (currentIndex < fullName.length) {
        setDisplayedName(fullName.slice(0, currentIndex + 1))
        currentIndex++
      } else {
        clearInterval(typingInterval)
      }
    }, 100)

    return () => clearInterval(typingInterval)
  }, [])

  const handleEmailClick = () => {
    if (window.fbq) {
      window.fbq('track', 'Contact', {
        content_name: 'Contato por Email',
        content_category: 'Contato Direto'
      });
    }
  }

  const renderDescription = () => {
    const desc = t('intro.description')
    const parts = desc.split('Técnica em Segurança do Trabalho')
    if (parts.length === 2) {
      return (
        <>
          <span className="highlight-red">Técnica em Segurança do Trabalho</span>
          {parts[1]}
        </>
      )
    }
    return desc
  }

  return (
    <div className="curriculo-page">
      <Header />
      <section className="intro-section">
        <p className="intro-text">{t('intro.greeting')}</p>
        <h1 className="name">
          {displayedName}
          <span className="cursor">|</span>
        </h1>
        <p className="description">{renderDescription()}</p>
        <a href="mailto:vrigilanesouza@gmail.com" className="email-button" onClick={handleEmailClick}>
          {t('intro.emailButton')}
        </a>
      </section>
      <section className="about-section">
        <h2 className="about-title">{t('about.title')}</h2>
        <div className="about-tabs">
          <button
            className={`about-tab-button ${selectedAboutTab === 'resumo' ? 'active' : ''}`}
            onClick={() => setSelectedAboutTab('resumo')}
          >
            {selectedAboutTab === 'resumo' && <span className="pipe-indicator">|</span>}
            {t('about.tabs.resumo')}
          </button>
          <button
            className={`about-tab-button ${selectedAboutTab === 'skills' ? 'active' : ''}`}
            onClick={() => setSelectedAboutTab('skills')}
          >
            {selectedAboutTab === 'skills' && <span className="pipe-indicator">|</span>}
            {t('about.tabs.skills')}
          </button>
        </div>
        <div className="about-content">
          <div className="about-text">
            {selectedAboutTab === 'resumo' ? (
              <>
                <p>{t('about.resumo.p1')}</p>
                <p>{t('about.resumo.p2')}</p>
                <p>{t('about.resumo.p3')}</p>
                <p>{t('about.resumo.p4')}</p>
              </>
            ) : (
              <div style={{ marginTop: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ marginBottom: '1rem' }}>
                  {t('about.skills.technical').map((tech, index) => (
                    <span key={index} className="tech-tag" style={{ marginRight: '0.5rem', marginBottom: '0.5rem', display: 'inline-block' }}>{tech}</span>
                  ))}
                </div>
                <div>
                  {t('about.skills.soft').map((skill, index) => (
                    <span key={index} className="tech-tag" style={{ marginRight: '0.5rem', marginBottom: '0.5rem', display: 'inline-block' }}>{skill}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
          <div className="about-photo">
            <img src="/perfil-virgilane.jpeg" alt="Virgilane Souza" />
          </div>
        </div>
      </section>
      <section className="experience-section">
        <h2 className="experience-title">{t('experience.title')}</h2>
        <div className="experience-content">
          <div className="experience-companies">
            {companies.map((company, index) => (
              <button
                key={index}
                className={`company-button ${selectedCompany === company ? 'active' : ''}`}
                onClick={() => setSelectedCompany(company)}
              >
                {selectedCompany === company && <span className="pipe-indicator">|</span>}
                {company}
              </button>
            ))}
          </div>
          <div className="experience-details">
            {selectedCompany && experiences[selectedCompany] ? (
              <div className="experience-info">
                <h3 className="company-name">{selectedCompany}</h3>
                {experiences[selectedCompany].role && (
                  <p className="company-website">{experiences[selectedCompany].role}</p>
                )}
                {experiences[selectedCompany].period && (
                  <p className="experience-period">{experiences[selectedCompany].period}</p>
                )}
                {experiences[selectedCompany].location && (
                  <p className="company-website">{experiences[selectedCompany].location}</p>
                )}
                <div className="experience-description">
                  {experiences[selectedCompany].description.map((text, index) => (
                    <p key={index} className="experience-text">
                      <span className="bullet-arrow">→</span> {text}
                    </p>
                  ))}
                </div>
                {experiences[selectedCompany].technologies.length > 0 && (
                  <div className="experience-technologies">
                    {experiences[selectedCompany].technologies.map((tech, index) => (
                      <span key={index} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <p className="experience-placeholder">{t('experience.placeholder')}</p>
            )}
          </div>
        </div>
      </section>

      <section className="education-section">
        <h2 className="education-title">{t('education.title')}</h2>
        <div className="education-content">
          <div className="education-items">
            {educationItems.map((item, index) => (
              <button
                key={index}
                className={`education-button ${selectedEducation === item ? 'active' : ''}`}
                onClick={() => setSelectedEducation(item)}
              >
                {selectedEducation === item && <span className="pipe-indicator">|</span>}
                {item}
              </button>
            ))}
          </div>
          <div className="education-details">
            {selectedEducation && educationPT[selectedEducation] ? (
              <div className="education-info">
                <h3 className="education-name">{selectedEducation}</h3>
                {educationPT[selectedEducation].period && (
                  <p className="education-period">{educationPT[selectedEducation].period}</p>
                )}
                {educationPT[selectedEducation].institution && (
                  <p className="education-institution">{educationPT[selectedEducation].institution}</p>
                )}
                {educationPT[selectedEducation].grade && (
                  <p className="education-grade">{educationPT[selectedEducation].grade}</p>
                )}
                {educationPT[selectedEducation].description?.length > 0 && (
                  <div className="education-description">
                    {educationPT[selectedEducation].description.map((text, index) => (
                      <p key={index} className="education-text">
                        <span className="checkmark">✓</span> {text}
                      </p>
                    ))}
                  </div>
                )}
                {educationPT[selectedEducation].competencies?.length > 0 && (
                  <>
                    <p className="competencies-title">Destaques:</p>
                    <div className="education-competencies">
                      {educationPT[selectedEducation].competencies.map((c, index) => (
                        <span key={index} className="tech-tag">{c}</span>
                      ))}
                    </div>
                  </>
                )}
              </div>
            ) : (
              <p className="education-placeholder">{t('education.placeholder')}</p>
            )}
          </div>
        </div>
      </section>

      <Footer />
      </div>
    )
  }

export default Home
