/**
 * Minimalist Indian-inspired botanical & geometric SVG motifs.
 * Kept intentionally airy and hairline-thin to match the crisp white clinical aesthetic.
 */

export function LotusDivider({ className = '', align = 'center' }) {
  const justify =
    align === 'left' ? 'justify-start' : align === 'right' ? 'justify-end' : 'justify-center';

  return (
    <div className={`flex items-center gap-3 ${justify} ${className}`} aria-hidden="true">
      {align !== 'left' && (
        <span className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent to-[#C2A46C]/60" />
      )}
      <svg
        width="32"
        height="18"
        viewBox="0 0 32 18"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-[#184A20]/70 shrink-0"
      >
        {/* Minimal 5-petal lotus bud echoing the hospital's 8-leaf emblem */}
        <path
          d="M16 2.5C14.2 6 13.8 10.2 16 14.5C18.2 10.2 17.8 6 16 2.5Z"
          stroke="currentColor"
          strokeWidth="1"
          fill="#64B1B9"
          fillOpacity="0.14"
        />
        <path
          d="M16 14.5C12.8 13.5 9.8 11 8.5 7C11.4 7.8 13.8 10.2 16 14.5Z"
          stroke="currentColor"
          strokeWidth="0.9"
          fill="#184A20"
          fillOpacity="0.06"
        />
        <path
          d="M16 14.5C19.2 13.5 22.2 11 23.5 7C20.6 7.8 18.2 10.2 16 14.5Z"
          stroke="currentColor"
          strokeWidth="0.9"
          fill="#184A20"
          fillOpacity="0.06"
        />
        <path
          d="M16 14.5C11.5 15 6.8 13.6 3.5 10.8C6.5 10.2 10.5 11.4 16 14.5Z"
          stroke="#C2A46C"
          strokeWidth="0.85"
        />
        <path
          d="M16 14.5C20.5 15 25.2 13.6 28.5 10.8C25.5 10.2 21.5 11.4 16 14.5Z"
          stroke="#C2A46C"
          strokeWidth="0.85"
        />
        <circle cx="16" cy="16.2" r="1" fill="#C2A46C" />
      </svg>
      {align !== 'right' && (
        <span className="h-px w-12 sm:w-20 bg-gradient-to-l from-transparent to-[#C2A46C]/60" />
      )}
    </div>
  );
}

export function SubtleMandalaRing({ className = '' }) {
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="200" cy="200" r="192" stroke="#64B1B9" strokeOpacity="0.18" strokeWidth="1" />
      <circle
        cx="200"
        cy="200"
        r="174"
        stroke="#409FCB"
        strokeOpacity="0.14"
        strokeWidth="0.8"
        strokeDasharray="4 8"
      />
      <circle cx="200" cy="200" r="146" stroke="#184A20" strokeOpacity="0.08" strokeWidth="1" />
      {Array.from({ length: 16 }).map((_, i) => {
        const angle = (i * 360) / 16;
        return (
          <g key={i} transform={`rotate(${angle} 200 200)`}>
            <path
              d="M200 24C194 34 194 44 200 52C206 44 206 34 200 24Z"
              stroke="#184A20"
              strokeOpacity="0.12"
              strokeWidth="0.8"
              fill="#64B1B9"
              fillOpacity="0.04"
            />
          </g>
        );
      })}
    </svg>
  );
}
