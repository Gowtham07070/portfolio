// Each tilted ellipse traces one cross-section of the twisted ring.
export default function Orbit() {
  return <svg aria-hidden="true" viewBox="-220 -220 440 440" className="orbit">
    <g transform="rotate(-32) scale(1 .82)" fill="none" stroke="currentColor" strokeWidth=".85">
      {Array.from({length: 100}, (_, i) =>
        <ellipse key={i} rx="81" ry="43" transform={`rotate(${i * 3.6}) translate(127 0) rotate(${i * 5.4})`}/>
      )}
    </g>
  </svg>
}
