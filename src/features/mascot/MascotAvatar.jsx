export default function MascotAvatar({ size = 40, mood = 'happy', bob = false }) {
  const sleepy = mood === 'sleepy';
  const caring = mood === 'caring';

  return (
    <svg
      className={`mascot-svg${bob ? ' is-bob' : ''}`}
      width={size}
      height={size}
      viewBox="0 0 100 100"
      aria-hidden="true"
      focusable="false"
    >
      {/* ears */}
      <polygon points="12,44 18,8 46,28" fill="#f28c28" />
      <polygon points="88,44 82,8 54,28" fill="#f28c28" />
      <polygon points="21,36 23,18 38,28" fill="#ffd2b0" />
      <polygon points="79,36 77,18 62,28" fill="#ffd2b0" />

      {/* head + cream face */}
      <ellipse cx="50" cy="58" rx="40" ry="34" fill="#f28c28" />
      <ellipse cx="31" cy="70" rx="18" ry="14" fill="#fff6ec" />
      <ellipse cx="69" cy="70" rx="18" ry="14" fill="#fff6ec" />
      <ellipse cx="50" cy="74" rx="20" ry="14" fill="#fff6ec" />

      {/* blush */}
      <circle cx="24" cy="66" r="5" fill="#ff9aa2" opacity="0.55" />
      <circle cx="76" cy="66" r="5" fill="#ff9aa2" opacity="0.55" />

      {/* eyes */}
      {sleepy ? (
        <>
          <path d="M30 55 Q36 60 42 55" stroke="#2b2118" strokeWidth="3" strokeLinecap="round" fill="none" />
          <path d="M58 55 Q64 60 70 55" stroke="#2b2118" strokeWidth="3" strokeLinecap="round" fill="none" />
          <text x="78" y="26" fontSize="16" fontWeight="700" fill="#6b7280">z</text>
        </>
      ) : (
        <>
          <g className="mascot-eye">
            <ellipse cx="36" cy="54" rx="5" ry="7" fill="#2b2118" />
            <circle cx="37.6" cy="51" r="1.8" fill="#fff" />
          </g>
          <g className="mascot-eye">
            <ellipse cx="64" cy="54" rx="5" ry="7" fill="#2b2118" />
            <circle cx="65.6" cy="51" r="1.8" fill="#fff" />
          </g>
        </>
      )}

      {/* worried brows when caring */}
      {caring && (
        <>
          <path d="M29 43 Q36 41 43 46" stroke="#2b2118" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M71 43 Q64 41 57 46" stroke="#2b2118" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </>
      )}

      {/* nose */}
      <ellipse cx="50" cy="65" rx="4.5" ry="3.2" fill="#2b2118" />

      {/* mouth */}
      {sleepy ? (
        <ellipse cx="50" cy="75" rx="3" ry="3.5" fill="#c0644a" />
      ) : caring ? (
        <path d="M44 72 Q50 76 56 72" stroke="#2b2118" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      ) : (
        <path d="M42 71 Q46 77 50 71 Q54 77 58 71" stroke="#2b2118" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      )}
    </svg>
  );
}