import React, { useRef } from 'react'

export default function Photo() {
  const imageRef = useRef()

  const handleMouseMove = (e) => {
    const { left, top, height, width } = imageRef.current.getBoundingClientRect()
    const x = ((e.clientX - left) / width) * 100
    const y = ((e.clientY - top) / height) * 100
    imageRef.current.style.transformOrigin = `${x}% ${y}%`
    imageRef.current.style.transform = 'scale(3)'
  }

  const handleMouseLeave = () => {
    imageRef.current.style.transform = 'scale(1)'
    imageRef.current.style.transformOrigin = 'center'
  }

  return (
    <>
      <div className="photo-container">
        <img
          ref={imageRef}
          className="image"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          src="georgia.jpg"
          alt="Georgia"
        />
      </div>
      <p className="photo-hint">Hover to magnify</p>
    </>
  )
}