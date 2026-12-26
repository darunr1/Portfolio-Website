// Orthographic line study. Keep static geometry out of the replay's client bundle.
export function Airframe() {
  return (
    <g
      strokeLinejoin="round"
      strokeLinecap="round"
      stroke="currentColor"
      strokeWidth="1.1"
      fill="var(--hull)"
    >
      <defs>
        <linearGradient id="shell" x2=".3" y2="1">
          <stop stopColor="currentColor" stopOpacity=".36" />
          <stop offset="1" stopColor="currentColor" stopOpacity=".05" />
        </linearGradient>
        <g id="motor">
          <path d="M-14 6v10q14 13 28 0V6" />
          <ellipse rx="14" ry="6" cy="6" />
          <path d="M-17 0v10c2 9 32 9 34 0V0" />
          <path d="M-17 4c2 10 32 10 34 0m-34 3c2 10 32 10 34 0" fill="none" opacity=".6" />
          <ellipse rx="17" ry="7" />
          <path d="M-14 -12V0c0 8 28 8 28 0v-12" />
          {Array.from({ length: 11 }, (_, i) => (
            <path key={i} d={`M${(i - 5) * 2.5} ${-9 + (5 - Math.abs(i - 5)) * 0.7}v8`} opacity=".54" />
          ))}
          <ellipse rx="14" ry="6" cy="-12" />
          <ellipse rx="10" ry="4" cy="-12" />
          <path d="M-8 -17v5c0 4 16 4 16 0v-5" />
          <ellipse rx="8" ry="3.5" cy="-17" />
          <path d="M-11 18q11 4 22 0" stroke="var(--accent)" strokeWidth="3" />
        </g>
        <g id="rotor">
          <g opacity=".46" fill="none" strokeWidth=".8">
            <circle r="83" />
            <circle r="79" strokeDasharray="60 42 95 51" />
            <circle r="72" strokeDasharray="37 80 117 110" />
            <circle r="85" strokeDasharray="1 8" />
          </g>
          <path id="blade" d="M-5 -4Q27 -17 75 -9L82 -3Q70 8 38 6L4 4Z" />
          <use href="#blade" transform="rotate(180)" />
          <path d="M8 -5L76 -6M-8 5L-76 6M68 -9L78 0M-68 9L-78 0" opacity=".7" />
          <circle r="8" />
          <circle r="4" fill="currentColor" />
        </g>
        <g id="beam">
          <path d="M0 -9H180V9H0Z" />
          <path d="M0 -9H180V9H0Z" fill="url(#shell)" />
          <path d="M0 -3H180M0 5H180M32 -9V9M37 -9V9M148 -9V9M152 -9V9" />
          <path d="M44 0H143" stroke="var(--accent)" opacity=".8" />
        </g>
        <g id="skid">
          <path d="M-41 -49L-60 -1L-52 2L-31 -46M36 -49L56 -4L49 0L26 -48" />
          <path d="M-75 -6L-68 1H68L75 -6L72 -9L65 -5H-65L-72 -9Z" />
          <path d="M-61 -2H60" />
          <path d="M-54 -5V2M-48 -5V2M48 -5V2M54 -5V2" strokeWidth="3" />
        </g>
      </defs>
      <use href="#skid" transform="matrix(.85 -.4 0 1 -33 58)" />
      <use href="#beam" transform="matrix(-.96 -.1 0 1 0 0)" />
      <use href="#beam" transform="matrix(-.25 -.45 1 0 0 0)" />
      <use href="#motor" x="-173" y="-18" />
      <use href="#motor" x="-45" y="-81" />
      <path d="M-53 12L-25 39L23 47L70 21L75 -4Z" />
      <path d="M-49 11L-20 34L20 41L70 15M-18 24V35M19 20V46M39 8V33" fill="none" />
      <use href="#skid" transform="matrix(.85 -.4 0 1 34 83)" />
      <path d="M-75 0L-69 23L-20 48L2 43L77 8L79 -15Z" />
      <path d="M-72 14L-20 39L77 -6M-19 31V48" fill="none" />
      <path d="M-62 16v32l21 9L-16 46V27" />
      <path d="M-42 57V37L-18 26" />
      <ellipse cx="-55" cy="41" rx="12" ry="14" transform="rotate(-25 -55 41)" />
      <ellipse cx="-58" cy="42" rx="9" ry="11" stroke="var(--accent)" />
      <ellipse cx="-58" cy="42" rx="5" ry="7" />
      <use href="#beam" transform="matrix(.96 .10 0 1 0 0)" />
      <use href="#beam" transform="matrix(.25 .45 1 0 0 0)" />
      <path d="M-82 -9L-78 10L-22 36L6 33L81 0L82 -20Z" />
      <path d="M-82 -9L-70 -21L-2 -49L26 -48L82 -20L78 -14L2 21L-23 20Z" />
      <path d="M-82 -9L-70 -21L-2 -49L26 -48L82 -20L78 -14L2 21L-23 20Z" fill="url(#shell)" />
      <path
        d="M-79 4L-22 30L4 29L80 -6M-23 20V35M3 20V33M-72 -8L-26 15L-9 13M26 -41L69 -20L48 -10"
        fill="none"
      />
      <path d="M-72 1L-58 8M-45 14L-31 21" stroke="var(--accent)" strokeWidth="3" />
      <path d="M-44 -16V-28L8 -50L51 -31V-16L-2 8Z" />
      <path d="M-44 -28L-2 -7L51 -31M-2 -7V8M-43 -20L-2 1L50 -22M-30 -22V-10M-15 -13V-2" />
      <path d="M-33 -29L8 -46L40 -31L-1 -13Z" fill="url(#shell)" />
      {Array.from({ length: 7 }, (_, i) => (
        <path key={i} d={`M${-23 + i * 5} ${-28 - i * 2.1}l21 10M${13 + i * 5} ${16 - i * 2.24}v5`} />
      ))}
      <path d="M46 -28L60 -66M60 -66L63 -75M21 -47L25 -76" strokeWidth="2" />
      <path d="M61 -69L64 -77M25 -75L26 -83" strokeWidth="3" stroke="var(--accent)" />
      <use href="#motor" x="173" y="18" />
      <use href="#motor" x="45" y="81" />
      {[
        [-45, -81, 20],
        [-173, -18, -29],
        [173, 18, 32],
        [45, 81, -12],
      ].map(([x, y, r]) => (
        <use key={x} href="#rotor" transform={`translate(${x} ${y - 17}) scale(1 .41) rotate(${r})`} />
      ))}
    </g>
  );
}
