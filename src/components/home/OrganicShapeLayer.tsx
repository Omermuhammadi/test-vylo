"use client";

export default function OrganicShapeLayer() {
  return (
    <div className="vylo-organic-layer" aria-hidden="true">
      <svg
        className="vylo-organic-svg"
        viewBox="0 0 900 900"
        role="presentation"
      >
        <defs>
          <linearGradient id="vyloFlowGradient" x1="10%" y1="0%" x2="90%" y2="100%">
            <stop offset="0%" className="vylo-flow-stop vylo-flow-stop-1" />
            <stop offset="50%" className="vylo-flow-stop vylo-flow-stop-2" />
            <stop offset="100%" className="vylo-flow-stop vylo-flow-stop-3" />
          </linearGradient>

          <filter id="vyloGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="16" result="blur" />
            <feColorMatrix
              in="blur"
              type="matrix"
              values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 1.1 0"
            />
          </filter>
        </defs>

        <g className="vylo-flow-group">
          <path
            className="vylo-flow-path-glow"
            d="M180 430C260 275 430 255 530 405C625 545 760 525 720 405C675 260 500 255 430 420C355 590 175 595 150 470C130 370 145 305 220 240"
          />
          <path
            className="vylo-flow-path"
            d="M180 430C260 275 430 255 530 405C625 545 760 525 720 405C675 260 500 255 430 420C355 590 175 595 150 470C130 370 145 305 220 240"
          />
          <path
            className="vylo-flow-highlight"
            d="M214 390C285 292 416 286 496 406C572 521 672 512 648 422"
          />
        </g>
      </svg>
    </div>
  );
}
