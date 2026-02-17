import React, { useState, useEffect } from 'react'

function pad(n) { return String(n).padStart(2, '0') }

export default function Clock() {
  const [now, setNow] = useState(new Date())
  const [is24, setIs24] = useState(true)

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  const h = now.getHours()
  const hour = is24 ? pad(h) : String((h % 12) || 12)
  const minute = pad(now.getMinutes())
  const second = pad(now.getSeconds())
  const ampm = is24 ? '' : (h >= 12 ? 'PM' : 'AM')
  const colonOn = now.getSeconds() % 2 === 0

  return (
    <div className="clock">
      <div className="time">
        <span className="hour">{hour}</span>
        <span className={"colon " + (colonOn ? 'on' : 'off')}>:</span>
        <span className="minute">{minute}</span>
        <span className="seconds">{second}</span>
      </div>

      <div className="meta">
        <div className="date">{now.toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' })}</div>
        { !is24 && <div className="ampm">{ampm}</div> }
      </div>

      <div className="controls">
        <button className="toggle" onClick={() => setIs24(v => !v)}>
          {is24 ? 'Switch to 12-hour' : 'Switch to 24-hour'}
        </button>
      </div>
    </div>
  )
}
