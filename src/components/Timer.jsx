import React, { useRef, useState } from 'react'

export default function Timer() {
  const [time, setTime] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const intervalRef = useRef()

  const handleStartStop = () => {
    if (isRunning) {
      clearInterval(intervalRef.current)
      setIsRunning(false)
    } else {
      clearInterval(intervalRef.current)
      intervalRef.current = setInterval(() => {
        setTime(prev => prev + 1)
      }, 10)
      setIsRunning(true)
    }
  }

  const handleReset = () => {
    clearInterval(intervalRef.current)
    setTime(0)
    setIsRunning(false)
  }

  return (
    <div className={isRunning ? 'timer-running' : ''}>
      <div className="status-line">
        {isRunning && <><span className="blink" />Running</>}
      </div>
      <div className="timer-display">
        {(time / 100).toFixed(2)}<sup>s</sup>
      </div>
      <div className="timer-controls">
        <button onClick={handleStartStop}>
          {isRunning
            ? <img src="pause.svg" alt="Pause" />
            : <img src="start.svg" alt="Start" />
          }
        </button>
        <button onClick={handleReset}>
          <img src="reset.svg" alt="Reset" />
        </button>
      </div>
    </div>
  )
}