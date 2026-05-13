export function Grain() {
  return (
    <div className="grain" aria-hidden="true">
      <svg width="100%" height="100%">
        <defs>
          <filter id="grain" x="0" y="0" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.85"
              numOctaves={2}
              stitchTiles="stitch"
            />
            <feColorMatrix
              values="0 0 0 0 0
                      0 0 0 0 0
                      0 0 0 0 0
                      0 0 0 0.10 0"
            />
          </filter>
        </defs>
        <rect width="100%" height="100%" filter="url(#grain)" opacity="0.4" />
      </svg>
    </div>
  );
}
