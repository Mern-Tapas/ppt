import type { ReactNode } from "react";

function Pictogram({ children }: { children: ReactNode }) {
  return (
    <svg data-a="picto" aria-hidden className="flex-none" width="132" height="104" viewBox="0 0 132 104" fill="none">
      <rect width="132" height="104" rx="22" fill="#E4D8FB" />
      {children}
    </svg>
  );
}

/** Head and shoulders under a peaked cap, in a 60 x 64 box */
export function CapHead() {
  return (
    <>
      <path d="M6 64Q8 44 30 43Q52 44 54 64Z" fill="#C9A66B" />
      <circle cx="30" cy="31" r="12" fill="#F0D2AE" />
      <path d="M8 21Q30 4 52 21L50 29Q30 23 10 29Z" fill="#C9A66B" />
      <path d="M10 29Q30 23 50 29L48 34Q30 28 12 34Z" fill="#7A1F1F" />
      <circle cx="30" cy="20" r="3.5" fill="#7A1F1F" />
    </>
  );
}

const Citizen = () => (
  <g transform="translate(8 28)">
    <path d="M2 52Q4 32 22 31Q40 32 42 52Z" fill="#5E31BE" />
    <circle cx="22" cy="16" r="12" fill="#5E31BE" />
    <rect x="9" y="11" width="26" height="8" rx="4" fill="#17131F" />
  </g>
);

/** From the citizen straight to the officer */
const Direct = () => (
  <Pictogram>
    <Citizen />
    <path d="M56 38H70" stroke="#5E31BE" strokeWidth="5" strokeLinecap="round" />
    <path d="M67 29L78 38L67 47Z" fill="#5E31BE" />
    <g transform="translate(70 16)"><CapHead /></g>
  </Pictogram>
);

/** Three speech bubbles: Hindi, English, and both */
const Languages = () => (
  <Pictogram>
    <path d="M14 18H64Q70 18 70 24V50Q70 56 64 56H34L22 66V56H14Q8 56 8 50V24Q8 18 14 18Z" fill="#5E31BE" />
    <path d="M80 12H114Q120 12 120 18V42Q120 48 114 48H108V57L97 48H80Q74 48 74 42V18Q74 12 80 12Z" fill="#17131F" />
    <path d="M62 62H112Q118 62 118 68V88Q118 94 112 94H62Q56 94 56 88V68Q56 62 62 62Z" fill="#FFC94D" />
    <g className="hd" fontWeight="800" textAnchor="middle">
      <text x="39" y="47" fontSize="30" fill="#fff">अ</text>
      <text x="97" y="40" fontSize="28" fill="#fff">A</text>
      <text x="87" y="87" fontSize="24" fill="#2A1A00">अ A</text>
    </g>
  </Pictogram>
);

/** An FIR is written at the police station */
const Fir = () => (
  <Pictogram>
    <path d="M58 90V44L89 26L120 44V90Z" fill="#5E31BE" />
    <path d="M52 47L89 24L126 47" stroke="#2B1263" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M80 90V68H98V90Z" fill="#E4D8FB" />
    <circle cx="89" cy="52" r="6" fill="#FFC94D" />
    <g transform="rotate(-7 38 56)">
      <rect x="12" y="22" width="50" height="66" rx="6" fill="#fff" stroke="#17131F" strokeWidth="3" />
      <text x="37" y="45" fontSize="21" fontWeight="800" textAnchor="middle" fill="#17131F" className="hd">FIR</text>
      <path d="M20 57H54M20 67H54M20 77H42" stroke="#B79BF0" strokeWidth="4" strokeLinecap="round" />
    </g>
  </Pictogram>
);

/** Keyed by the icon names of slide 2 in content.json */
export const pictograms: Record<string, () => ReactNode> = { users: Direct, globe: Languages, "book-open": Fir };

/** Card 5: the number is wiped out of the form field, and the empty field is still accepted. */
export function EmptyField() {
  return (
    <svg aria-hidden width="464" height="112" viewBox="0 0 464 112" fill="none">
      <rect x="3" y="17" width="346" height="78" rx="16" fill="#F7F4FD" stroke="#8B5CF0" strokeWidth="4" />
      <rect x="26" y="33" width="28" height="46" rx="6" fill="#5E31BE" />
      <path d="M35 71H45" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      <path d="M76 36V76" stroke="#5E31BE" strokeWidth="4" strokeLinecap="round" />
      {Array.from({ length: 10 }, (_, i) => <circle key={i} data-a="digit" cx={100 + i * 24} cy="56" r="7" fill="#5E31BE" opacity="0.14" />)}
      <path d="M356 56H380" stroke="#1FA055" strokeWidth="6" strokeLinecap="round" />
      <g data-a="accepted">
        <circle cx="422" cy="56" r="36" fill="#1FA055" />
        <path d="M406 57L418 69L440 45" stroke="#fff" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

/** Card 6: the number stops at the senior admin's switch and does not reach the station. */
export function NumberSwitch() {
  return (
    <svg aria-hidden width="496" height="112" viewBox="0 0 496 112" fill="none">
      <rect x="4" y="20" width="150" height="72" rx="16" fill="#E9E0FB" />
      <path d="M26 40h14v32H26z" fill="#5E31BE" />
      {[56, 74, 92, 110, 128].map((x) => <circle key={x} cx={x} cy="56" r="6" fill="#5E31BE" />)}
      <path d="M160 56H192" stroke="#5E31BE" strokeWidth="6" strokeLinecap="round" />
      <rect x="200" y="28" width="112" height="56" rx="28" fill="#CFC6DE" />
      <circle data-a="knob" cx="228" cy="56" r="22" fill="#fff" stroke="#17131F" strokeWidth="4" />
      <path data-a="cut" d="M324 56H372" stroke="#BDB2D2" strokeWidth="6" strokeLinecap="round" strokeDasharray="2 14" />
      <g transform="translate(386 8)" opacity="0.55">
        <path d="M10 92V38L52 12L94 38V92Z" fill="#8F86A3" />
        <path d="M4 40L52 10L100 40" stroke="#5F5674" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M40 92V64H64V92Z" fill="#fff" />
      </g>
    </svg>
  );
}
