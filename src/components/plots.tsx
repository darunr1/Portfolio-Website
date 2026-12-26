import trace from "@/data/trace.json";
import type { picks } from "@/data/work";

function Descent() {
  const points = trace.height
    .map((v, i) => [24 + i, Math.round((180 - v * 46) * 10) / 10].join(","))
    .join(" ");
  return (
    <>
      <path fill="var(--accent)" opacity=".09" d="M172 20h30v170h-30z" />
      <path d="M172 20v170M202 20v170" stroke="var(--accent)" strokeDasharray="3 5" />
      <polyline points={points} stroke="var(--accent)" strokeWidth="2" fill="none" />
      <circle cx="172" cy="46" r="4" fill="var(--accent)" />
      <path d="M184 60v45h30" stroke="currentColor" fill="none" />
      <text x="222" y="109">
        1.50 s hold
      </text>
      <text x="24" y="213">
        0 s
      </text>
      <text x="414" y="213" textAnchor="end">
        19.50 s
      </text>
    </>
  );
}
function Signal() {
  return (
    <>
      {["TX", "RX", "FAULT"].map((label, i) => (
        <g key={label} transform={`translate(18 ${54 + i * 65})`}>
          <text y="-9">{label}</text>
          <path
            d={
              [
                "M50 0h35v-34h12v34h19v-34h22v34h127v-34h13v34h11v-34h12v34h104",
                "M50 0h103v-34h25v34h12v-34h10v34h112v-34h13v34h14v-34h25v34h41",
                "M50 0h90v-34h163v34h102",
              ][i]
            }
            fill="none"
            stroke={i === 2 ? "var(--accent)" : "currentColor"}
            strokeWidth="2"
          />
        </g>
      ))}
    </>
  );
}
function Retrieval() {
  return (
    <>
      {[0, 1, 2].map((i) => (
        <g
          key={i}
          transform={`translate(26 ${20 + i * 69})`}
          stroke={i === 1 ? "currentColor" : "var(--accent)"}
          fill="none"
        >
          <rect width="93" height="50" />
          <path d="M12 14h53M12 24h70M12 34h35" />
          <path
            d={`M93 25C160 25 148 ${94 - i * 69} 209 ${94 - i * 69}`}
            strokeDasharray={i === 1 ? "3 5" : undefined}
          />
        </g>
      ))}
      <circle cx="235" cy="114" r="18" fill="var(--surface)" stroke="var(--accent)" />
      <circle cx="235" cy="114" r="5" fill="var(--accent)" />
      <path d="M253 114H300M312 99H390M312 111H378M312 123H399M312 135H364" stroke="currentColor" />
      <text x="312" y="80">
        Athena
      </text>
      <text x="312" y="163" fill="var(--accent)">
        [1] [3]
      </text>
    </>
  );
}
export function Plot({ id }: { id: (typeof picks)[number] }) {
  return (
    <figure className="plot">
      <svg
        viewBox="0 0 438 228"
        aria-hidden="true"
        fill="currentColor"
        fontFamily="var(--mono)"
        fontSize="13"
      >
        {id === "aerodock" ? <Descent /> : id === "autohil" ? <Signal /> : <Retrieval />}
      </svg>
      <figcaption>
        {
          {
            aerodock: "Altitude / Offline trial",
            autohil: "Fault sequence / Schematic",
            ithaca: "Source retrieval / Schematic",
          }[id]
        }
      </figcaption>
    </figure>
  );
}
