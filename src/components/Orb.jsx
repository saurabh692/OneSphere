// Each orbit: ellipse size (rx, ry), tilt in degrees, seconds per lap, and dot color.
const ORBITS = [
  { rx: 108, ry: 30, tilt: -20, seconds: 9, color: '#22d3ee' },
  { rx: 96, ry: 26, tilt: 38, seconds: 13, color: '#c4b5fd' },
  { rx: 104, ry: 24, tilt: -78, seconds: 17, color: '#ffffff' },
]

// Simplified continent outlines as [longitude, latitude] points.
const CONTINENTS = [
  // North + Central America
  [[-168,66],[-140,70],[-95,72],[-80,68],[-62,58],[-55,50],[-67,44],[-76,36],[-81,25],[-90,29],[-97,26],[-97,20],[-90,16],[-83,10],[-78,8],[-86,12],[-95,16],[-105,20],[-110,24],[-117,32],[-124,40],[-125,49],[-135,58],[-150,60],[-165,62]],
  // South America
  [[-80,8],[-62,10],[-50,0],[-35,-6],[-40,-22],[-48,-27],[-58,-38],[-66,-46],[-72,-54],[-75,-45],[-72,-30],[-70,-18],[-76,-14],[-81,-5],[-78,2]],
  // Greenland
  [[-55,60],[-45,60],[-20,70],[-20,80],[-60,82],[-70,76]],
  // Europe + Asia
  [[-9,37],[-9,43],[-2,48],[5,52],[10,56],[20,60],[28,70],[50,68],[70,73],[100,77],[140,72],[170,68],[178,65],[160,58],[140,50],[130,42],[122,38],[122,30],[120,22],[108,18],[106,10],[103,1],[98,8],[94,17],[88,22],[80,15],[77,8],[72,20],[60,25],[57,27],[50,30],[45,35],[36,36],[27,37],[24,40],[19,41],[16,38],[12,44],[5,43],[-1,37]],
  // Africa
  [[-17,15],[-10,30],[-5,36],[10,37],[32,31],[35,28],[43,12],[51,12],[40,-2],[40,-15],[35,-25],[27,-34],[18,-34],[12,-18],[9,-1],[5,5],[-8,4],[-15,10]],
  // Australia
  [[114,-22],[122,-18],[131,-12],[137,-12],[142,-11],[146,-19],[153,-27],[150,-37],[141,-38],[131,-31],[115,-34]],
]

// The map strip is MAP_W wide, centered on the sphere (radius 58).
const MAP_W = 232
const MAP_H = 116

function toPath(points) {
  const coords = points.map(([lon, lat]) => {
    const x = ((lon + 180) / 360) * MAP_W - MAP_W / 2
    const y = (-lat / 90) * (MAP_H / 2)
    return `${x.toFixed(1)} ${y.toFixed(1)}`
  })
  return `M${coords.join('L')}Z`
}

const LAND = CONTINENTS.map(toPath).join('')

// Glowing sphere with small dots circling it. Floats gently via CSS.
export default function Orb() {
  return (
    <svg className="orb" viewBox="-120 -120 240 240" aria-hidden="true">
      <defs>
        <radialGradient id="orb-fill" cx="35%" cy="30%" r="75%">
          <stop offset="0" stopColor="#c4b5fd" />
          <stop offset="0.5" stopColor="#6d4aff" />
          <stop offset="1" stopColor="#1e1b6b" />
        </radialGradient>
        <radialGradient id="orb-shade" cx="40%" cy="35%" r="70%">
          <stop offset="0.45" stopColor="#0a0840" stopOpacity="0" />
          <stop offset="1" stopColor="#0a0840" stopOpacity="0.7" />
        </radialGradient>
        <clipPath id="orb-clip">
          <circle r="58" />
        </clipPath>
      </defs>

      {ORBITS.map(({ rx, ry, tilt, seconds, color }) => (
        <g key={tilt} transform={`rotate(${tilt})`}>
          <ellipse rx={rx} ry={ry} className="orbit" />
          <circle r="4.5" fill={color} className="orbit-dot">
            <animateMotion
              dur={`${seconds}s`}
              repeatCount="indefinite"
              path={`M${-rx} 0 A${rx} ${ry} 0 1 1 ${rx} 0 A${rx} ${ry} 0 1 1 ${-rx} 0`}
            />
          </circle>
        </g>
      ))}

      <circle r="58" fill="url(#orb-fill)" />

      {/* Continents: two copies side by side that slide left, so the loop is seamless */}
      <g clipPath="url(#orb-clip)">
        <g className="map">
          <path d={LAND} className="land" />
          <path d={LAND} className="land" transform={`translate(${MAP_W} 0)`} />
        </g>
        <circle r="58" fill="url(#orb-shade)" />
      </g>
    </svg>
  )
}
