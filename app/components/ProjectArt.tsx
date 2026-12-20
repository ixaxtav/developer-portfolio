// The case studies cover private systems. Use original diagrams on the index and detail pages.
function Routing() {
  return (
    <>
      <path
        d="M64 91Q70 24 162 21C256 13 311 39 307 90Q304 165 193 163C106 163 60 136 64 91Z"
        fill="var(--sky)"
        stroke="none"
      />
      <path d="M30 91h28l33-32h36M257 121h42l31-31h24M256 68h51l18-18h23M39 139h40l20-20h34" />
      <g fill="var(--highlight)">
        <circle cx="30" cy="91" r="6" />
        <circle cx="354" cy="90" r="6" />
        <circle cx="39" cy="139" r="6" />
        <circle cx="348" cy="50" r="6" />
      </g>
      <g className="layers">
        <path fill="currentColor" d="m190 63 92 49v10l-92 48-92-48v-10z" />
        <path fill="var(--paper)" d="m190 64 92 48-92 48-92-48z" />
        <g className="middle">
          <path fill="var(--highlight)" d="m190 40 92 48v10l-92 48-92-48V88Z" />
          <path d="m98 88 92 48 92-48m-92 48v10" />
        </g>
        <g className="top">
          <path fill="var(--paper)" d="m190 16 92 48v10l-92 48-92-48V64Z" />
          <path d="m98 64 92 48 92-48m-92 48v10" />
          <g strokeWidth="3.5">
            <path d="m168 52-15 12 15 12m44-24 15 12-15 12m-11-29-22 34" />
          </g>
        </g>
      </g>
    </>
  );
}
function Devices() {
  return (
    <>
      <path
        d="M64 87C65 43 112 13 205 13C280 13 314 58 316 103Q309 168 191 170Q57 170 64 87Z"
        fill="var(--sky)"
        stroke="none"
      />
      <path strokeDasharray="4 7" d="M24 130h70m192 0h70M51 85h45m188 0h45" />
      <path d="M51 121v18m-8-9h16m262-54v18m-9-9h18" />
      <g fill="currentColor">
        <path d="M103 100 92 31q4-7 8-1l15 70ZM265 100l15-70q4-6 8 1l-11 69Z" />
        <rect x="94" y="146" width="36" height="12" rx="4" />
        <rect x="250" y="146" width="36" height="12" rx="4" />
        <path d="M77 121l29-35h168l29 35v20q0 10-10 10H87q-10 0-10-10Z" />
      </g>
      <path fill="var(--paper)" d="M77 121l29-35h168l29 35Z" />
      <rect
        x="77"
        y="116"
        width="226"
        height="32"
        rx="7"
        fill="var(--highlight)"
      />
      <g fill="currentColor">
        {[98, 113, 128, 143].map((x) => (
          <circle key={x} cx={x} cy="132" r="2.6" />
        ))}
        <path d="M246 128v8m8-8v8m8-8v8m8-8v8m8-8v8" />
      </g>
      <ellipse cx="190" cy="100" rx="15" ry="4" />
      <g className="signal" strokeWidth="5">
        <circle cx="190" cy="68" r="3" fill="currentColor" />
        <path d="M175 54q15-14 30 0" />
        <path d="M161 41q29-26 58 0" />
        <path d="M147 28q43-38 86 0" />
      </g>
    </>
  );
}
function Recruiting() {
  return (
    <>
      <path
        d="M66 94Q65 20 188 18C289 12 320 54 316 97C313 153 275 165 185 167Q70 172 66 94Z"
        fill="var(--sky)"
        stroke="none"
      />
      <path d="M47 47h16m-8-8v16m260 71h20m-10-10v20M61 128h10m-5-5v10" />
      <path
        d="M316 32q0 14 13 14-13 0-13 14 0-14-13-14 13 0 13-14Z"
        fill="currentColor"
      />
      <path fill="var(--highlight)" d="M119 76h142v54q-70 54-142 0Z" />
      <path d="M119 118q72 54 142 0" />
      <path fill="currentColor" d="m119 86 71 34 71-34V74H119Z" />
      <path fill="var(--paper)" d="m190 19 115 42v7l-115 45L75 68v-7Z" />
      <path d="m75 61 115 44 115-44m-115 44v8M190 61l91 19v33" />
      <ellipse fill="var(--highlight)" cx="190" cy="61" rx="10" ry="5" />
      <g className="tassel" fill="var(--highlight)">
        <path d="m281 109-10 41q10 5 20 0Z" />
        <circle cx="281" cy="114" r="6" />
        <path d="M281 129v21" />
      </g>
    </>
  );
}

export function ProjectArt({ slug }: { slug: string }) {
  return (
    <svg
      className="project-art"
      viewBox="0 0 380 184"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {slug === "allclear" && <Routing />}
      {slug === "dataremote" && <Devices />}
      {slug === "imrecruitable" && <Recruiting />}
    </svg>
  );
}
