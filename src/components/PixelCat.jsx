import { useState } from 'react'

// Draw on an integer grid so every step of the pose has a clean pixel edge.
export default function PixelCat() {
  const [take, setTake] = useState(0)
  const play = () => setTake(n => n + 1)
  return (
    <button type="button" aria-label="Play with the pixel cat" className="pixel-cat"
      onPointerEnter={event => { if (event.pointerType === 'mouse') play() }}
      onFocus={event => { if (event.target.matches(':focus-visible')) play() }} onClick={play}>
      <svg key={take} viewBox="0 0 54 26" shapeRendering="crispEdges" aria-hidden="true"
        className={take ? 'play' : ''} fill="#202437">
        <g className="yarn">
          <path fill="#315482" d="M4 19h5v1h1v1h1v4h-1v1H3v-1H2v-4h1v-1h1z"/>
          <path fill="#80c6ff" d="M4 20h5v1h1v4H3v-4h1z"/>
          <path fill="#315482" d="M4 21h2v1H4zm2 1h2v1H6zm2 1h2v1H8zm-5 0h2v1H3zm2 1h2v1H5zm5 1h4v1h-4z"/>
        </g>
        <g className="tail">
          <path d="M40 22h6v-1h2v-3h-1v-2h-1v-4h1v-1h3v1h1v3h1v2h1v6h-1v1h-2v1H40z"/>
          <path fill="#fff3dd" d="M47 12h3v3h-3z"/>
        </g>
        <path d="M25 26V15h4v-2h4v-1h7v1h3v2h2v2h1v6h-1v2h-2v1z"/>
        <path fill="#383e58" d="M35 13h5v1h2v1h1v1h-3v-1h-5z"/>
        <path fill="#fff3dd" d="M25 20h7v5h-7zm12 3h3v2h-5v-1h2z"/>
        <path fill="#73c5fb" d="M24 19h10v2H24z"/>
        <path fill="#d68b1d" d="M28 21h2v2h-2z"/>
        <g className="cat-head">
          <path d="M16 20v-6h1V8h2v1h2v2h2v1h5v-1h2V9h2V8h2v6h1v6h-1v2h-3v1H20v-1h-3v-2z"/>
          <path fill="#f8af9b" d="M18 10h1v1h1v1h1v1h-3zm14 0h1v3h-3v-1h1v-1h1z"/>
          <path fill="#fff3dd" d="M25 17h1v2h2v1h2v2h-9v-2h2v-1h2z"/>
          <path className="sleep" fill="#fff3dd" d="M19 17h4v1h-4zm9 0h4v1h-4z"/>
          <g className="awake" fill="#fff3dd">
            <path d="M19 15h4v4h-4zm9 0h4v4h-4z"/>
            <path fill="#202437" d="M19 16h2v3h-2zm9 0h2v3h-2z"/>
          </g>
          <path fill="#e78a7b" d="M24 19h3v1h-3z"/>
          <path d="M25 20h1v1h-1zm-11-2h3v1h-3zm1 2h3v1h-3zm19-2h3v1h-3zm-1 2h3v1h-3z"/>
        </g>
        <g className="paw">
          <path d="M17 26v-3h1v-1h6v4z"/>
          <path fill="#fff3dd" d="M18 25v-2h4v2z"/>
        </g>
        <path d="M25 26v-3h1v-1h4v1h1v3z"/>
        <path fill="#fff3dd" d="M26 23h4v2h-4z"/>
        <path fill="#bc436b" className="cat-heart" d="M24 0h2v1h1V0h2v1h1v2h-1v1h-1v1h-1v1h-1V5h-1V4h-1V3h-1V1h1z"/>
      </svg>
    </button>
  )
}
