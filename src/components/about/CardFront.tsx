"use client";

// Pixel-art letter icons (5x5 grid)
function PixelIcon({ letter }: { letter: string }) {
  // Each icon is a 5x5 grid where 1 = filled, 0 = empty
  const patterns: Record<string, number[][]> = {
    S: [
      [1, 1, 1, 1, 1],
      [1, 0, 0, 0, 0],
      [1, 1, 1, 1, 1],
      [0, 0, 0, 0, 1],
      [1, 1, 1, 1, 1],
    ],
    D: [
      [1, 1, 1, 1, 0],
      [1, 0, 0, 0, 1],
      [1, 0, 0, 0, 1],
      [1, 0, 0, 0, 1],
      [1, 1, 1, 1, 0],
    ],
    T: [
      [1, 1, 1, 1, 1],
      [0, 0, 1, 0, 0],
      [0, 0, 1, 0, 0],
      [0, 0, 1, 0, 0],
      [0, 0, 1, 0, 0],
    ],
    A: [
      [0, 1, 1, 1, 0],
      [1, 0, 0, 0, 1],
      [1, 1, 1, 1, 1],
      [1, 0, 0, 0, 1],
      [1, 0, 0, 0, 1],
    ],
  };

  const grid = patterns[letter] || patterns.S;
  const cellSize = 6;
  const gap = 1.5;

  return (
    <svg
      width={5 * (cellSize + gap)}
      height={5 * (cellSize + gap)}
      viewBox={`0 0 ${5 * (cellSize + gap)} ${5 * (cellSize + gap)}`}
    >
      {grid.flatMap((row, y) =>
        row.map((cell, x) =>
          cell ? (
            <rect
              key={`${x}-${y}`}
              x={x * (cellSize + gap)}
              y={y * (cellSize + gap)}
              width={cellSize}
              height={cellSize}
              fill="#111111"
            />
          ) : null
        )
      )}
    </svg>
  );
}

export interface ExpertiseCategory {
  letter: string;
  title: string;
  items: string[];
}

interface CardFrontProps extends ExpertiseCategory {}

export default function CardFront({ letter, title, items }: CardFrontProps) {
  // Create reversed title for the bottom mirror
  const reversedTitle = title.split("").reverse().join("");

  return (
    <div className="w-full h-full bg-white rounded-xl shadow-xl p-6 md:p-7 flex flex-col justify-between overflow-hidden">
      {/* Top section */}
      <div>
        {/* Title row with pixel icon */}
        <div className="flex items-start justify-between mb-6">
          <h3 className="font-sans font-bold text-lg md:text-xl uppercase tracking-wide text-[#111]">
            {title}
          </h3>
          <div className="flex-shrink-0 ml-3 mt-0.5">
            <PixelIcon letter={letter} />
          </div>
        </div>

        {/* Service items with dotted leaders */}
        <div className="flex flex-col gap-2.5">
          {items.map((item) => (
            <div key={item} className="flex items-baseline gap-2">
              <span className="font-sans text-sm md:text-[0.9rem] text-[#111] whitespace-nowrap">
                {item}
              </span>
              <span className="flex-1 border-b border-dotted border-[#ccc] mb-1 min-w-[20px]" />
            </div>
          ))}
        </div>
      </div>

      {/* Bottom mirrored section */}
      <div className="flex items-end justify-between mt-6">
        <div className="flex-shrink-0 mr-3 mb-0.5" style={{ transform: "rotate(180deg)" }}>
          <PixelIcon letter={letter} />
        </div>
        <span
          className="font-sans font-bold text-lg md:text-xl uppercase tracking-wide text-[#111] opacity-70"
          style={{ transform: "rotate(180deg)" }}
        >
          {reversedTitle}
        </span>
      </div>
    </div>
  );
}
