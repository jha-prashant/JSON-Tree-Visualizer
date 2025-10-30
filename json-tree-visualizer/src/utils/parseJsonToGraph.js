
let idCounter = 0;

export function jsonToGraph(data, parentId = null, path = '$', level = 0, position = { x: 0, y: 0 }) {
  idCounter = 0;
  const nodes = [];
  const edges = [];

  function traverse(value, parent, currentPath, x, y) {
    const id = `node-${idCounter++}`;
    let type = typeof value;
    let label = '';

    if (Array.isArray(value)) {
      type = 'array';
      label = currentPath.split('.').pop() || 'array';
    } else if (value !== null && typeof value === 'object') {
      type = 'object';
      label = currentPath.split('.').pop() || 'object';
    } else {
      type = 'primitive';
      label = `${currentPath.split('.').pop()}: ${JSON.stringify(value)}`;
    }

    const nodeColor =
      type === 'object'
        ? '#6c63ff' // purple-blue
        : type === 'array'
        ? '#4caf50' // green
        : '#ff9800'; // orange

    nodes.push({
      id,
      data: { label, path: currentPath, value, type },
      position: { x, y },
      style: {
        background: nodeColor,
        color: 'white',
        padding: 10,
        borderRadius: 8,
        fontSize: 12,
        textAlign: 'center',
        minWidth: 60,
      },
    });

    if (parent) {
      edges.push({ id: `edge-${parent.id}-${id}`, source: parent.id, target: id });
    }

    if (type === 'object') {
      const keys = Object.keys(value);
      keys.forEach((key, index) => {
        traverse(value[key], { id }, `${currentPath}.${key}`, x + 200, y + index * 100);
      });
    } else if (type === 'array') {
      value.forEach((item, index) => {
        traverse(item, { id }, `${currentPath}[${index}]`, x + 200, y + index * 100);
      });
    }
  }

  traverse(data, null, '$', 0, 0);
  return { nodes, edges };
}
