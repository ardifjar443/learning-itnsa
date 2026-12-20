import { useMemo, useState } from 'react'
import { Minus, Network, Plus, RotateCcw } from 'lucide-react'

const TYPE_META = {
  router: { label: 'Router', color: 'var(--net)', bg: 'var(--net-soft)' },
  switch: { label: 'Switch', color: 'var(--net)', bg: 'var(--net-soft)' },
  l3switch: { label: 'L3 Switch', color: 'var(--net)', bg: 'var(--net-soft)' },
  server: { label: 'Server', color: 'var(--linux)', bg: 'var(--linux-soft)' },
  linux: { label: 'Linux Server', color: 'var(--linux)', bg: 'var(--linux-soft)' },
  winserver: { label: 'Windows Server', color: 'var(--net)', bg: 'var(--net-soft)' },
  pc: { label: 'PC / Client', color: 'var(--text-secondary)', bg: 'var(--surface-subtle)' },
  laptop: { label: 'Laptop', color: 'var(--text-secondary)', bg: 'var(--surface-subtle)' },
  cloud: { label: 'Cloud / WAN', color: 'var(--accent)', bg: 'var(--accent-soft)' },
  firewall: { label: 'Firewall', color: 'var(--warn)', bg: 'var(--warn-soft)' },
  ap: { label: 'Access Point', color: 'var(--accent)', bg: 'var(--accent-soft)' },
}

const NODE_W = 158
const NODE_H = 74
const COL_GAP = 290
const ROW_GAP = 166
const PAD_X = 64
const PAD_Y = 58
const LABEL_H = 22

function normalizeType(raw = 'server') {
  const key = raw.toLowerCase().trim()
  if (key === 'r' || key === 'rtr') return 'router'
  if (key === 'sw') return 'switch'
  if (key === 'mls') return 'l3switch'
  if (key === 'win' || key === 'windows') return 'winserver'
  if (key === 'debian' || key === 'srv') return 'linux'
  if (key === 'client' || key === 'host') return 'pc'
  if (key === 'isp' || key === 'wan' || key === 'internet') return 'cloud'
  if (key === 'fw') return 'firewall'
  if (key === 'wifi') return 'ap'
  return TYPE_META[key] ? key : 'server'
}

export function parseTopology(source = '') {
  const lines = source
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#') && !l.startsWith('//'))

  const result = {
    title: '',
    subtitle: '',
    note: '',
    nodes: [],
    links: [],
    zones: [],
    errors: [],
  }

  for (const line of lines) {
    if (/^title:/i.test(line)) {
      result.title = line.replace(/^title:\s*/i, '').trim()
      continue
    }
    if (/^subtitle:/i.test(line)) {
      result.subtitle = line.replace(/^subtitle:\s*/i, '').trim()
      continue
    }
    if (/^note:/i.test(line)) {
      result.note = line.replace(/^note:\s*/i, '').trim()
      continue
    }

    // zone "Label" x1,y1 x2,y2
    const zoneMatch = line.match(/^zone\s+"([^"]+)"\s+(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)$/i)
    if (zoneMatch) {
      result.zones.push({
        label: zoneMatch[1],
        x1: Number(zoneMatch[2]),
        y1: Number(zoneMatch[3]),
        x2: Number(zoneMatch[4]),
        y2: Number(zoneMatch[5]),
      })
      continue
    }

    // node <id> [<type>] "<label>" [ip: ...] [sub: ...] [@ col,row]
    const nodeMatch = line.match(/^node\s+([a-zA-Z0-9_-]+)\s+\[([a-zA-Z0-9_-]+)\]\s+"([^"]+)"(.*)$/i)
    if (nodeMatch) {
      const [, id, rawType, label, rest = ''] = nodeMatch
      const coordMatch = rest.match(/@\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)/)
      const ipMatch = rest.match(/\b(?:ip|sub):\s*([^@]+?)(?=\s+@|$|\s+(?:ip|sub):)/i)
      result.nodes.push({
        id,
        type: normalizeType(rawType),
        label,
        sub: ipMatch ? ipMatch[1].trim() : '',
        col: coordMatch ? Number(coordMatch[1]) : null,
        row: coordMatch ? Number(coordMatch[2]) : null,
      })
      continue
    }

    // link <from> <--|==|-.> <to> ["<label>"]
    const linkMatch = line.match(/^link\s+([a-zA-Z0-9_-]+)\s+(--|==|-\.)\s+([a-zA-Z0-9_-]+)(?:\s+"([^"]*)")?$/i)
    if (linkMatch) {
      result.links.push({
        from: linkMatch[1],
        style: linkMatch[2],
        to: linkMatch[3],
        label: linkMatch[4] || '',
      })
      continue
    }

    result.errors.push(line)
  }

  result.nodes.forEach((node, idx) => {
    if (node.col === null || node.row === null) {
      node.col = idx % 4
      node.row = Math.floor(idx / 4)
    }
  })

  return result
}

// Compute where a ray from node center toward (tx, ty) exits the node rectangle.
function getRectAnchor(node, tx, ty, pad = 2) {
  const dx = tx - node.cx
  const dy = ty - node.cy
  if (Math.abs(dx) < 0.001 && Math.abs(dy) < 0.001) {
    return { x: node.cx, y: node.cy }
  }
  const hw = NODE_W / 2 + pad
  const hh = NODE_H / 2 + pad
  const sx = Math.abs(dx) > 0.001 ? hw / Math.abs(dx) : Infinity
  const sy = Math.abs(dy) > 0.001 ? hh / Math.abs(dy) : Infinity
  const s = Math.min(sx, sy)
  return { x: node.cx + dx * s, y: node.cy + dy * s }
}

// Check if line segment AB intersects rectangle centered at (cx, cy) with half-sizes (hw, hh).
function segmentHitsRect(ax, ay, bx, by, cx, cy, hw, hh) {
  const dx = bx - ax
  const dy = by - ay
  let t0 = 0
  let t1 = 1
  const checks = [
    [-dx, ax - (cx - hw)],
    [dx, cx + hw - ax],
    [-dy, ay - (cy - hh)],
    [dy, cy + hh - ay],
  ]
  for (const [p, q] of checks) {
    if (Math.abs(p) < 0.0001) {
      if (q < 0) return false
    } else {
      const r = q / p
      if (p < 0) {
        if (r > t1) return false
        if (r > t0) t0 = r
      } else {
        if (r < t0) return false
        if (r < t1) t1 = r
      }
    }
  }
  return t0 <= t1
}

function rectsOverlap(a, b, gapX = 8, gapY = 6) {
  return (
    Math.abs(a.x - b.x) < (a.w + b.w) / 2 + gapX &&
    Math.abs(a.y - b.y) < (a.h + b.h) / 2 + gapY
  )
}

function buildLayout(parsed) {
  const xs = parsed.nodes.map((n) => n.col)
  const ys = parsed.nodes.map((n) => n.row)
  const minCol = xs.length ? Math.min(...xs) : 0
  const maxCol = xs.length ? Math.max(...xs) : 0
  const minRow = ys.length ? Math.min(...ys) : 0
  const maxRow = ys.length ? Math.max(...ys) : 0

  const toX = (col) => PAD_X + (col - minCol) * COL_GAP + NODE_W / 2
  const toY = (row) => PAD_Y + (row - minRow) * ROW_GAP + NODE_H / 2

  const nodeMap = new Map()
  const positionedNodes = parsed.nodes.map((n) => {
    const p = { ...n, cx: toX(n.col), cy: toY(n.row) }
    nodeMap.set(n.id, p)
    return p
  })

  // Count parallel links between the same unordered node pair.
  const pairTotals = new Map()
  const pairSeen = new Map()
  for (const link of parsed.links) {
    const key = [link.from, link.to].sort().join('::')
    pairTotals.set(key, (pairTotals.get(key) || 0) + 1)
  }

  const routedLinks = parsed.links
    .map((link, idx) => {
      const a = nodeMap.get(link.from)
      const b = nodeMap.get(link.to)
      if (!a || !b) return null

      const pairKey = [link.from, link.to].sort().join('::')
      const total = pairTotals.get(pairKey) || 1
      const seen = pairSeen.get(pairKey) || 0
      pairSeen.set(pairKey, seen + 1)

      const dx = b.cx - a.cx
      const dy = b.cy - a.cy
      const dist = Math.hypot(dx, dy) || 1
      const nx = -dy / dist
      const ny = dx / dist

      // Check if straight segment passes through another node (obstacle).
      const hitsObstacle = positionedNodes.some(
        (n) =>
          n.id !== a.id &&
          n.id !== b.id &&
          segmentHitsRect(a.cx, a.cy, b.cx, b.cy, n.cx, n.cy, NODE_W / 2 + 4, NODE_H / 2 + 4),
      )

      let bend = 0
      if (total > 1) {
        bend = (seen - (total - 1) / 2) * 56
      } else if (hitsObstacle) {
        // Curve gently upward/outward around intermediate nodes.
        const isHorizontal = Math.abs(dx) >= Math.abs(dy)
        bend = isHorizontal ? (dx >= 0 ? -96 : 96) : (dy >= 0 ? -110 : 110)
      }

      // Compute anchor points aimed at the curve control point (or opposing node center).
      const midX = (a.cx + b.cx) / 2
      const midY = (a.cy + b.cy) / 2
      const ctrlX = midX + nx * bend
      const ctrlY = midY + ny * bend

      const p1 = getRectAnchor(a, Math.abs(bend) > 0.5 ? ctrlX : b.cx, Math.abs(bend) > 0.5 ? ctrlY : b.cy)
      const p2 = getRectAnchor(b, Math.abs(bend) > 0.5 ? ctrlX : a.cx, Math.abs(bend) > 0.5 ? ctrlY : a.cy)

      // Path SVG string and exact label anchor on the curve midpoint (t = 0.5).
      const isCurved = Math.abs(bend) > 0.5
      const d = isCurved
        ? `M ${p1.x} ${p1.y} Q ${ctrlX} ${ctrlY} ${p2.x} ${p2.y}`
        : `M ${p1.x} ${p1.y} L ${p2.x} ${p2.y}`

      const lx = isCurved ? 0.25 * p1.x + 0.5 * ctrlX + 0.25 * p2.x : (p1.x + p2.x) / 2
      const ly = isCurved ? 0.25 * p1.y + 0.5 * ctrlY + 0.25 * p2.y : (p1.y + p2.y) / 2

      const labelW = link.label ? Math.max(54, link.label.length * 6.5 + 16) : 0

      return {
        idx,
        ...link,
        d,
        p1,
        p2,
        lx,
        ly,
        originLx: lx,
        originLy: ly,
        labelW,
        labelH: LABEL_H,
        isHorizontal: Math.abs(dx) >= Math.abs(dy),
      }
    })
    .filter(Boolean)

  // Node bounding boxes used for label collision avoidance.
  const nodeBoxes = positionedNodes.map((n) => ({
    x: n.cx,
    y: n.cy,
    w: NODE_W,
    h: NODE_H,
  }))

  // Resolve overlaps among link labels and between labels and node boxes.
  const labelItems = routedLinks.filter((l) => l.label)
  const labelBoxes = labelItems.map((l) => ({
    ref: l,
    x: l.lx,
    y: l.ly,
    w: l.labelW,
    h: l.labelH,
  }))

  for (let iter = 0; iter < 48; iter++) {
    let moved = false

    // 1. Push overlapping labels apart.
    for (let i = 0; i < labelBoxes.length; i++) {
      for (let j = i + 1; j < labelBoxes.length; j++) {
        const A = labelBoxes[i]
        const B = labelBoxes[j]
        if (rectsOverlap(A, B, 8, 6)) {
          moved = true
          const overlapY = (A.h + B.h) / 2 + 7 - Math.abs(A.y - B.y)
          const overlapX = (A.w + B.w) / 2 + 9 - Math.abs(A.x - B.x)
          if (overlapY <= overlapX) {
            const dir = A.y <= B.y ? -1 : 1
            const shift = overlapY / 2 + 0.5
            A.y += dir * shift
            B.y -= dir * shift
          } else {
            const dir = A.x <= B.x ? -1 : 1
            const shift = overlapX / 2 + 0.5
            A.x += dir * shift
            B.x -= dir * shift
          }
        }
      }
    }

    // 2. Push labels away from device node cards.
    for (const L of labelBoxes) {
      for (const N of nodeBoxes) {
        if (rectsOverlap(L, N, 6, 6)) {
          moved = true
          const overlapY = (L.h + N.h) / 2 + 7 - Math.abs(L.y - N.y)
          const overlapX = (L.w + N.w) / 2 + 7 - Math.abs(L.x - N.x)
          if (overlapY <= overlapX) {
            const dir = L.y <= N.y ? -1 : 1
            L.y += dir * (overlapY + 1)
          } else {
            const dir = L.x <= N.x ? -1 : 1
            L.x += dir * (overlapX + 1)
          }
        }
      }
    }

    if (!moved) break
  }

  for (const item of labelBoxes) {
    item.ref.lx = item.x
    item.ref.ly = item.y
  }

  // Compute tight viewBox including any curved paths or nudged labels.
  let minX = 0
  let minY = 0
  let maxX = Math.max(480, (maxCol - minCol) * COL_GAP + NODE_W + PAD_X * 2)
  let maxY = Math.max(210, (maxRow - minRow) * ROW_GAP + NODE_H + PAD_Y * 2)

  for (const n of positionedNodes) {
    minX = Math.min(minX, n.cx - NODE_W / 2 - 28)
    minY = Math.min(minY, n.cy - NODE_H / 2 - 36)
    maxX = Math.max(maxX, n.cx + NODE_W / 2 + 28)
    maxY = Math.max(maxY, n.cy + NODE_H / 2 + 28)
  }

  for (const z of parsed.zones) {
    const zx1 = toX(Math.min(z.x1, z.x2)) - NODE_W / 2 - 26
    const zy1 = toY(Math.min(z.y1, z.y2)) - NODE_H / 2 - 34
    const zx2 = toX(Math.max(z.x1, z.x2)) + NODE_W / 2 + 26
    const zy2 = toY(Math.max(z.y1, z.y2)) + NODE_H / 2 + 24
    minX = Math.min(minX, zx1 - 12)
    minY = Math.min(minY, zy1 - 12)
    maxX = Math.max(maxX, zx2 + 12)
    maxY = Math.max(maxY, zy2 + 12)
  }

  for (const l of routedLinks) {
    if (!l.label) continue
    minX = Math.min(minX, l.lx - l.labelW / 2 - 14)
    minY = Math.min(minY, l.ly - l.labelH / 2 - 14)
    maxX = Math.max(maxX, l.lx + l.labelW / 2 + 14)
    maxY = Math.max(maxY, l.ly + l.labelH / 2 + 14)
  }

  return {
    toX,
    toY,
    positionedNodes,
    routedLinks,
    nodeMap,
    viewBox: `${minX} ${minY} ${maxX - minX} ${maxY - minY}`,
    width: maxX - minX,
    height: maxY - minY,
  }
}

function DeviceIcon({ type, color }) {
  switch (type) {
    case 'router':
      return (
        <g stroke={color} fill="none" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="0" cy="0" r="11" />
          <path d="M-5.5 0h11M0-5.5v11M-4-4l2.5 2.5M4-4L1.5-1.5M-4 4l2.5-2.5M4 4L1.5 1.5" />
        </g>
      )
    case 'switch':
    case 'l3switch':
      return (
        <g stroke={color} fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-12" y="-7" width="24" height="14" rx="2.5" />
          <path d="M-8-2.5h5M3-2.5h5M-8 2.5h5M3 2.5h5" />
          {type === 'l3switch' && <circle cx="0" cy="0" r="2.2" fill={color} stroke="none" />}
        </g>
      )
    case 'cloud':
      return (
        <path
          d="M-7 6h14a4.5 4.5 0 0 0 .5-8.95A6.5 6.5 0 0 0-5.5-2.5a5 5 0 0 0-1.5 8.5Z"
          stroke={color}
          fill="none"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )
    case 'firewall':
      return (
        <g stroke={color} fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-11" y="-8" width="22" height="16" rx="2" />
          <path d="M-11-2.5h22M-11 2.5h22M-4-8v5.5M4-2.5V2.5M-4 2.5V8M4-8v5.5" />
        </g>
      )
    case 'winserver':
      return (
        <g fill={color}>
          <rect x="-9" y="-9" width="8" height="8" rx="1" />
          <rect x="1" y="-9" width="8" height="8" rx="1" />
          <rect x="-9" y="1" width="8" height="8" rx="1" />
          <rect x="1" y="1" width="8" height="8" rx="1" />
        </g>
      )
    case 'server':
    case 'linux':
      return (
        <g stroke={color} fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-9" y="-10" width="18" height="7" rx="1.5" />
          <rect x="-9" y="-1" width="18" height="7" rx="1.5" />
          <circle cx="-5" cy="-6.5" r="0.9" fill={color} stroke="none" />
          <circle cx="-5" cy="2.5" r="0.9" fill={color} stroke="none" />
          <path d="M-1-6.5h6M-1 2.5h6" />
        </g>
      )
    case 'laptop':
      return (
        <g stroke={color} fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-9" y="-8" width="18" height="12" rx="1.8" />
          <path d="M-12 6h24" />
        </g>
      )
    case 'ap':
      return (
        <g stroke={color} fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-8-4a11 11 0 0 1 16 0M-5 0a7 7 0 0 1 10 0" />
          <circle cx="0" cy="4.5" r="1.8" fill={color} stroke="none" />
          <path d="M0 6.5V10" />
        </g>
      )
    default: // pc
      return (
        <g stroke={color} fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-10" y="-9" width="20" height="13" rx="2" />
          <path d="M-4 8h8M0 4v4" />
        </g>
      )
  }
}

export default function TopologyDiagram({ source }) {
  const [activeNode, setActiveNode] = useState(null)
  const [zoom, setZoom] = useState(1)

  const parsed = useMemo(() => parseTopology(source), [source])
  const layout = useMemo(() => buildLayout(parsed), [parsed])
  const minSvgWidth = Math.min(Math.max(540, Math.round(layout.width * 0.8)), 920)

  const usedTypes = useMemo(
    () => [...new Set(parsed.nodes.map((n) => n.type))],
    [parsed.nodes],
  )
  const hasTrunk = parsed.links.some((l) => l.style === '==')
  const hasDashed = parsed.links.some((l) => l.style === '-.')

  if (!parsed.nodes.length) {
    return (
      <div className="topology-card topology-empty">
        <p className="muted">Format topologi tidak memiliki node perangkat yang valid.</p>
      </div>
    )
  }

  return (
    <figure className="topology-card">
      <figcaption className="topology-head">
        {(parsed.title || parsed.subtitle) && (
          <div className="topology-title-wrap">
            <span className="topology-badge">
              <Network size={13} aria-hidden="true" />
              Topologi
            </span>
            <div>
              {parsed.title && <strong>{parsed.title}</strong>}
              {parsed.subtitle && <span className="topology-subtitle">{parsed.subtitle}</span>}
            </div>
          </div>
        )}
        <div className="topology-head-actions">
          {(parsed.title || parsed.subtitle) && (
            <span className="topology-hint">Arahkan kursor ke perangkat untuk menyorot jalur</span>
          )}
          <div className="topology-zoom-controls" role="group" aria-label="Kontrol zoom topologi">
            <button
              type="button"
              aria-label="Perkecil topologi"
              title="Perkecil topologi"
              disabled={zoom <= 0.6}
              onClick={() => setZoom((current) => Math.max(0.6, Number((current - 0.2).toFixed(1))))}
            >
              <Minus size={16} aria-hidden="true" />
            </button>
            <span aria-live="polite">{Math.round(zoom * 100)}%</span>
            <button
              type="button"
              aria-label="Perbesar topologi"
              title="Perbesar topologi"
              disabled={zoom >= 2}
              onClick={() => setZoom((current) => Math.min(2, Number((current + 0.2).toFixed(1))))}
            >
              <Plus size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Atur ulang zoom topologi"
              title="Atur ulang zoom"
              disabled={zoom === 1}
              onClick={() => setZoom(1)}
            >
              <RotateCcw size={15} aria-hidden="true" />
            </button>
          </div>
        </div>
      </figcaption>

      <div className="topology-canvas">
        <svg
          viewBox={layout.viewBox}
          role="img"
          aria-label={parsed.title || 'Diagram topologi jaringan'}
          className="topology-svg"
          style={{ width: `${zoom * 100}%`, minWidth: `${minSvgWidth * zoom}px` }}
        >
          {/* Layer 1: Optional subnet/VLAN zones */}
          {parsed.zones.map((z, idx) => {
            const x1 = layout.toX(Math.min(z.x1, z.x2)) - NODE_W / 2 - 24
            const y1 = layout.toY(Math.min(z.y1, z.y2)) - NODE_H / 2 - 30
            const x2 = layout.toX(Math.max(z.x1, z.x2)) + NODE_W / 2 + 24
            const y2 = layout.toY(Math.max(z.y1, z.y2)) + NODE_H / 2 + 20
            return (
              <g key={`zone-${idx}`} className="topology-zone">
                <rect x={x1} y={y1} width={x2 - x1} height={y2 - y1} rx="12" />
                <text x={x1 + 12} y={y1 + 17}>{z.label}</text>
              </g>
            )
          })}

          {/* Layer 2: Links (perimeter-anchored & obstacle-avoiding curves) */}
          {layout.routedLinks.map((link) => {
            const isConnected = !activeNode || activeNode === link.from || activeNode === link.to
            return (
              <g
                key={`link-${link.idx}`}
                className={`topology-link ${isConnected ? 'is-active' : 'is-dim'}`}
              >
                {link.style === '==' ? (
                  <>
                    <path d={link.d} fill="none" className="topology-line-trunk-outer" />
                    <path d={link.d} fill="none" className="topology-line-trunk-inner" />
                  </>
                ) : (
                  <path
                    d={link.d}
                    fill="none"
                    className={link.style === '-.' ? 'topology-line-dashed' : 'topology-line-solid'}
                  />
                )}
              </g>
            )
          })}

          {/* Layer 3: Device nodes */}
          {layout.positionedNodes.map((node) => {
            const meta = TYPE_META[node.type] || TYPE_META.server
            const isSelected = activeNode === node.id
            const isDim =
              activeNode &&
              activeNode !== node.id &&
              !parsed.links.some(
                (l) =>
                  (l.from === activeNode && l.to === node.id) ||
                  (l.to === activeNode && l.from === node.id),
              )
            return (
              <g
                key={node.id}
                transform={`translate(${node.cx}, ${node.cy})`}
                className={`topology-node ${isSelected ? 'is-selected' : ''} ${isDim ? 'is-dim' : ''}`}
                onMouseEnter={() => setActiveNode(node.id)}
                onMouseLeave={() => setActiveNode(null)}
                onFocus={() => setActiveNode(node.id)}
                onBlur={() => setActiveNode(null)}
                tabIndex={0}
                role="group"
                aria-label={`${meta.label} ${node.label}${node.sub ? ` ${node.sub}` : ''}`}
              >
                <rect
                  x={-NODE_W / 2}
                  y={-NODE_H / 2}
                  width={NODE_W}
                  height={NODE_H}
                  rx="10"
                  className="topology-node-box"
                />
                <rect
                  x={-NODE_W / 2}
                  y={-NODE_H / 2}
                  width="4"
                  height={NODE_H}
                  rx="2"
                  fill={meta.color}
                />
                <g transform="translate(-49, 0)">
                  <rect x="-17" y="-17" width="34" height="34" rx="8" fill={meta.bg} />
                  <DeviceIcon type={node.type} color={meta.color} />
                </g>
                <text x="-22" y={node.sub ? '-7' : '1'} className="topology-node-title">
                  {node.label.length > 17 ? `${node.label.slice(0, 16)}…` : node.label}
                </text>
                {node.sub ? (
                  <text x="-22" y="12" className="topology-node-sub">
                    {node.sub.length > 20 ? `${node.sub.slice(0, 19)}…` : node.sub}
                  </text>
                ) : (
                  <text x="-22" y="12" className="topology-node-type">
                    {meta.label}
                  </text>
                )}
              </g>
            )
          })}

          {/* Layer 4: Link label pills (always topmost, collision-resolved) */}
          {layout.routedLinks.map((link) => {
            if (!link.label) return null
            const isConnected = !activeNode || activeNode === link.from || activeNode === link.to
            const distMoved = Math.hypot(link.lx - link.originLx, link.ly - link.originLy)
            return (
              <g
                key={`lbl-${link.idx}`}
                className={`topology-link ${isConnected ? 'is-active' : 'is-dim'}`}
              >
                {distMoved > 18 && (
                  <line
                    x1={link.originLx}
                    y1={link.originLy}
                    x2={link.lx}
                    y2={link.ly}
                    className="topology-leader-line"
                  />
                )}
                <g transform={`translate(${link.lx}, ${link.ly})`} className="topology-link-label">
                  <rect
                    x={-link.labelW / 2}
                    y={-link.labelH / 2}
                    width={link.labelW}
                    height={link.labelH}
                    rx="11"
                  />
                  <text textAnchor="middle" dominantBaseline="central">{link.label}</text>
                </g>
              </g>
            )
          })}
        </svg>
      </div>

      <div className="topology-foot">
        <div className="topology-legend" aria-label="Legenda topologi">
          {usedTypes.map((type) => (
            <span className="topology-legend-item" key={type}>
              <span
                className="topology-legend-dot"
                style={{ background: (TYPE_META[type] || TYPE_META.server).color }}
                aria-hidden="true"
              />
              {(TYPE_META[type] || TYPE_META.server).label}
            </span>
          ))}
          {hasTrunk && (
            <span className="topology-legend-item">
              <span className="topology-legend-line is-trunk" aria-hidden="true" />
              Trunk / Bond
            </span>
          )}
          {hasDashed && (
            <span className="topology-legend-item">
              <span className="topology-legend-line is-dashed" aria-hidden="true" />
              Logis / VPN / Wireless
            </span>
          )}
        </div>
        {parsed.note && <p className="topology-note">{parsed.note}</p>}
        {parsed.errors.length > 0 && (
          <p className="topology-error">
            Baris tidak dikenali ({parsed.errors.length}): <code>{parsed.errors[0]}</code>
          </p>
        )}
      </div>
    </figure>
  )
}
