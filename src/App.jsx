import './App.css'
import Photo from './components/Photo'
import Timer from './components/Timer'
import Video from './components/Video'

function App() {
  const today = new Date().toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: '2-digit'
  }).toUpperCase()

  return (
    <>
      <div className="page-header">
        <span className="page-title">Studio Tools</span>
        <span className="page-date">{today}</span>
      </div>

      <div className="block photo-block">
        <div className="block-label">01 — Photo</div>
        <Photo />
      </div>

      <div className="block timer-block">
        <div className="block-label">02 — Timer</div>
        <Timer />
      </div>

      <div className="block video-block">
        <div className="block-label">03 — Video</div>
        <Video />
      </div>
    </>
  )
}

export default App