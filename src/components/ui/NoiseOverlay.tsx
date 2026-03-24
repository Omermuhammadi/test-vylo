const NOISE_SVG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140' viewBox='0 0 140 140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.05' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E";

export default function NoiseOverlay() {
  return (
    <div
      className="fixed inset-0 z-[9998] pointer-events-none"
      style={{
        opacity: 0.028,
        mixBlendMode: "overlay",
        backgroundImage: `url(${NOISE_SVG})`,
        backgroundSize: "180px 180px",
        backgroundRepeat: "repeat",
      }}
    />
  );
}
