import React, { useState, useRef } from 'react'
import TreeVisualizer from './components/TreeVisualizer'
import sample from './sample.json'



export default function App(){
  const [jsonText, setJsonText] = useState(JSON.stringify(sample, null, 2))
  const [error, setError] = useState(null)
  const visualizerRef = useRef()

  function handleVisualize(){
    setError(null)
    try{
      const parsed = JSON.parse(jsonText)
      visualizerRef.current?.setData(parsed)
    }catch(e){
      setError(e.message)
    }
  }

  function handleClear(){
    setJsonText('')
    setError(null)
    visualizerRef.current?.clear()
  }

  return (
    <div className="app-container">
      <header>
        <h1>JSON Tree Visualizer</h1>
        <p>Paste JSON on the left, visualize on the right (React Flow)</p>
      </header>

      <main>
        <section className="left">
          <label>JSON Input</label>
          <textarea value={jsonText} onChange={e=>setJsonText(e.target.value)} rows={20} />
          <div className="controls">
            <button onClick={handleVisualize}>Visualize</button>
            <button onClick={handleClear}>Clear</button>
          </div>
          {error && <div className="error">Invalid JSON: {error}</div>}
        </section>

        <section className="right">
          <TreeVisualizer ref={visualizerRef} />
        </section>
      </main>

      <footer>
        <small>Built for APIWIZ challenge — JSON Tree Visualizer</small>
      </footer>
    </div>
  )
}
