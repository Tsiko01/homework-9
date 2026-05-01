import React, { useRef, useState } from 'react'

export default function Video() {
  const videoRef = useRef()
  const [isPlaying, setIsPlaying] = useState(false)

  const handleToggle = () => {
    if (videoRef.current.paused) {
      videoRef.current.play()
      setIsPlaying(true)
    } else {
      videoRef.current.pause()
      setIsPlaying(false)
    }
  }

  const forward5 = () => { videoRef.current.currentTime += 5 }
  const back5 = () => { videoRef.current.currentTime -= 5 }
  const speed2x = () => { videoRef.current.playbackRate = 2 }
  const normalSpeed = () => { videoRef.current.playbackRate = 1 }

  return (
    <>
      <video
        ref={videoRef}
        src="https://media.istockphoto.com/id/1468858652/video/cinematic-aerial-atlanta-georgia-skyline-warm-golden-hour-light-in-autumn-with-atlanta-ga.mp4?s=mp4-640x640-is&k=20&c=mzTdLFOoLMcn74DR_82GjgkYg_ENgyp5QIpJZ8avI98="
      />
      <div className="video-controls">
        <button className="btn-primary" onClick={handleToggle}>
          {isPlaying ? 'Pause' : 'Play'}
        </button>
        <button onClick={back5}>−5s</button>
        <button onClick={forward5}>+5s</button>
        <button onClick={speed2x}>2×</button>
        <button onClick={normalSpeed}>1×</button>
      </div>
    </>
  )
}