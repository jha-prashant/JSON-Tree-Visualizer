


import React, { forwardRef, useCallback, useImperativeHandle, useRef, useState } from 'react'
import 'reactflow/dist/style.css'
import ReactFlow, {
  useNodesState,
  useEdgesState,
  MiniMap,
  Controls,
  Background
} from 'reactflow'
import { jsonToGraph } from '../utils/parseJsonToGraph'
import { toPng } from 'html-to-image'


const TreeVisualizer = forwardRef((props, ref) => {
  const [nodes, setNodes, onNodesChange] = useNodesState([])
  const [edges, setEdges, onEdgesChange] = useEdgesState([])
  const [selectedPath, setSelectedPath] = useState(null)
  const rfRef = useRef(null)
  const containerRef = useRef(null)

  useImperativeHandle(ref, () => ({
    setData: (data) => {
      const { nodes: n, edges: e } = jsonToGraph(data)
      setNodes(n)
      setEdges(e)
      setSelectedPath(null)
      // fit view after small delay
      setTimeout(() => {
        rfRef.current && rfRef.current.fitView()
      }, 200)
    },
    clear: () => {
      setNodes([])
      setEdges([])
      setSelectedPath(null)
    }
  }))

  const onNodeClick = useCallback(
    (event, node) => {
      navigator.clipboard.writeText(node.data.path || '')
      setSelectedPath(node.data.path)
      // highlight clicked node
      setNodes((nds) =>
        nds.map((n) => ({
          ...n,
          style: {
            ...(n.style || {}),
            border:
              n.id === node.id ? '3px solid #ff9800' : '1px solid #bbb'
          }
        }))
      )
    },
    [setNodes]
  )

  
  const handleSearch = (ev) => {
    const q = ev.target.value.trim()
    const msgEl = ev.target.nextSibling // the message div

    if (!q) {
      // clear highlights if search box empty
      setNodes((nds) =>
        nds.map((n) => ({
          ...n,
          style: { ...n.style, boxShadow: undefined }
        }))
      )
      msgEl.textContent = ''
      setSelectedPath(null)
      return
    }

    // normalize query (remove $, brackets) & lowercase
    const normalizedQuery = q.replace(/[\$\[\]]/g, '').toLowerCase()

    // find nodes that include query in path (partial match)
    const matchedNodes = nodes.filter((n) =>
      n.data?.path?.toLowerCase().includes(normalizedQuery)
    )

    if (matchedNodes.length > 0) {
      // highlight matched nodes
      setNodes((nds) =>
        nds.map((n) => ({
          ...n,
          style: {
            ...n.style,
            boxShadow: matchedNodes.some((m) => m.id === n.id)
              ? '0 0 0 6px rgba(255,152,0,0.35)'
              : undefined
          }
        }))
      )

      // pan to first matched node
      const target = matchedNodes[0]
      rfRef.current?.setCenter(
        target.position.x + 150,
        target.position.y + 40,
        { duration: 500 }
      )

      setSelectedPath(
        matchedNodes.map((m) => m.data.path).join(', ')
      )
      msgEl.textContent = `Match found (${matchedNodes.length})`
    } else {
      // no matches
      msgEl.textContent = 'No match found'
      setSelectedPath(null)
      setNodes((nds) =>
        nds.map((n) => ({
          ...n,
          style: { ...n.style, boxShadow: undefined }
        }))
      )
    }
  }

  const downloadImage = async () => {
    if (!containerRef.current) return
    try {
      const dataUrl = await toPng(containerRef.current)
      const link = document.createElement('a')
      link.download = 'json-tree.png'
      link.href = dataUrl
      link.click()
    } catch (err) {
      console.error('export error', err)
      alert('Could not export image: ' + err.message)
    }
  }

  return (
    <div className="visualizer" ref={containerRef}>
      <div className="viz-controls">
        <input
          placeholder="Search by JSON path (e.g. $.user.address.city)"
          onChange={handleSearch}
        />
        <button onClick={() => rfRef.current && rfRef.current.fitView()}>
          Fit View
        </button>
        <button onClick={downloadImage}>Download Image</button>
        <div className="search-msg" aria-live="polite"></div>
      </div>

      <div style={{ height: 600 }}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onNodeClick={onNodeClick}
          fitView
          ref={rfRef}
          minZoom={0.1}
          maxZoom={2}
        >
          <MiniMap nodeStrokeWidth={3} />
          <Controls />
          <Background gap={12} />
        </ReactFlow>
      </div>

      {selectedPath && (
        <div className="selected">
          Selected path copied: {selectedPath}
        </div>
      )}
    </div>
  )
})

export default TreeVisualizer
