/** Ilustrasi orisinal: lembar jawaban, pensil, dan tanda centang. */
export function StudyIllustration() {
  return (
    <svg viewBox="0 0 240 180" className="mx-auto w-full max-w-64" aria-hidden>
      <ellipse cx="120" cy="158" rx="92" ry="10" fill="var(--muted)" />
      <rect x="62" y="22" width="106" height="132" rx="12" fill="var(--card)" stroke="var(--primary)" strokeWidth="3" />
      <rect x="78" y="38" width="46" height="8" rx="4" fill="var(--primary)" />
      {[62, 84, 106, 128].map((y, row) => (
        <g key={y}>
          {[0, 1, 2, 3, 4].map((col) => (
            <circle key={col} cx={84 + col * 16} cy={y} r="5.5"
              fill={col === [1, 3, 0, 2][row] ? "var(--primary)" : "var(--primary-soft)"} />
          ))}
        </g>
      ))}
      <g transform="rotate(28 186 96)">
        <rect x="178" y="48" width="16" height="78" rx="3" fill="var(--accent)" />
        <path d="M178 126h16l-8 18z" fill="var(--foreground)" />
      </g>
      <circle cx="60" cy="40" r="20" fill="var(--success)" />
      <path d="m51 40 7 7 12-14" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
