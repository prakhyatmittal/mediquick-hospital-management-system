export default function PulseLine({ color = 'var(--color-accent)', className = '', height = 64 }) {
  return (
    <svg
      viewBox="0 0 900 100"
      className={className}
      style={{ width: '100%', height }}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        className="pulse-path"
        d="M0,50 L160,50 L195,50 L215,15 L240,88 L262,50 L300,50 L320,50 L340,32 L360,50 L420,50 L460,50 L480,10 L505,90 L528,50 L560,50 L620,50 L640,50 L660,28 L680,50 L740,50 L900,50"
        fill="none"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
