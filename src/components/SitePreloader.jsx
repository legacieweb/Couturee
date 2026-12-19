import React, { useEffect, useState } from 'react'

const SitePreloader = () => {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const started = Date.now()
    let finishTimer
    const finish = () => {
      finishTimer = window.setTimeout(() => setVisible(false), Math.max(0, 700 - (Date.now() - started)))
    }
    const limit = window.setTimeout(finish, 2000)
    if (document.readyState === 'complete') finish()
    else window.addEventListener('load', finish, { once: true })
    return () => {
      window.removeEventListener('load', finish)
      window.clearTimeout(limit)
      window.clearTimeout(finishTimer)
    }
  }, [])

  if (!visible) return null
  return (
    <div className="site-preloader" role="status" aria-label="Loading Shabil">
      <div className="site-preloader__word" aria-hidden="true">
        {Array.from('SHABIL').map((letter, index) => (
          <span className="site-preloader__letter" key={index} style={{ '--letter-index': index }}>
            <span>{letter}</span><span>{letter}</span>
          </span>
        ))}
      </div>
      <div className="site-preloader__line" aria-hidden="true" />
    </div>
  )
}

export default SitePreloader
