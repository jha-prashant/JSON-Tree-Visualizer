# Documentation — JSON Tree Visualizer

## Overview
This frontend-only application parses JSON and renders it as an interactive tree using React Flow. Each JSON value becomes a node; objects and arrays become parent nodes for their children.

## Key components
- `App.jsx` — layout, JSON input textarea, controls, and sample JSON.
- `TreeVisualizer.jsx` — main visualization component using React Flow. Exposes imperative API via `ref`:
  - `setData(parsedJson)` — render JSON.
  - `clear()` — clear all nodes/edges.
- `parseJsonToGraph.js` — utility to convert JSON -> nodes/edges.

## Search behavior
Search matches by exact JSON path produced by `parseJsonToGraph` (paths use `$` root, dot notation, and array indices like `[0]`). Example: `$.user.projects[0].name`

When a match is found:
- The node is highlighted with a glow.
- The view centers on the node.
- A "Match found" message is shown. If no match, "No match found" is shown.

## Copy path
Clicking a node copies its path to the clipboard. The UI displays the last selected path.

## Export as image
Uses `html-to-image` to create a PNG of the visualizer container.

## Extending & Testing
- To support very large JSON, replace layout with dagre or worker-based layout.
- Add unit tests for `jsonToGraph` using Jest.
- Improve search to support wildcard or partial path matching.

