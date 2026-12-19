// Nimbous brand logo (component/file names kept for code stability)
export function TerraPulseMark({ className = 'w-9 h-9' }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Base deep navy housing */}
      <rect
        x="2"
        y="2"
        width="44"
        height="44"
        rx="11"
        fill="#101C2C"
        stroke="#1D3557"
        strokeWidth="1.5"
      />
      {/* Nimbous cloud canopy (climate / atmosphere) */}
      <path
        d="M14.5 31H33.5A6.5 6.5 0 0 0 34.5 18.5A9.8 9.8 0 0 0 15.5 17.5A7 7 0 0 0 14.5 31Z"
        fill="#1D3557"
        fillOpacity="0.55"
        stroke="#3978E8"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Initial "N" drawn as a signal trace inside the cloud */}
      <path
        d="M20 27.5V20.5L28 27.5V20.5"
        stroke="#55D3BD"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Telemetry rain nodes */}
      <circle cx="18" cy="36.8" r="1.9" fill="#55D3BD" />
      <circle cx="24" cy="39.2" r="2" fill="#3978E8" />
      <circle cx="30" cy="36.8" r="1.9" fill="#55D3BD" fillOpacity="0.7" />
    </svg>
  );
}

export default function TerraPulseLogo({
  className = '',
  markClassName = 'w-9 h-9',
  textClassName = 'text-lg',
  showSubtitle = false,
}) {
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <TerraPulseMark className={markClassName} />
      <div className="flex flex-col">
        <span
          className={`font-heading font-extrabold uppercase tracking-[0.14em] text-[#F4F7FA] leading-none ${textClassName}`}
        >
          Nim<span className="text-[#55D3BD]">bous</span>
        </span>
        {showSubtitle && (
          <span className="font-mono text-[10px] tracking-[0.2em] text-[#55D3BD] uppercase mt-1">
            Climate Intelligence
          </span>
        )}
      </div>
    </div>
  );
}
