export function PaperPlane() {
  return (
    <svg
      className="paper-plane"
      aria-hidden="true"
      viewBox="0 0 400 270"
      fill="none"
      stroke="var(--ink)"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        stroke="var(--plane-accent, var(--ink))"
        strokeDasharray="6 9"
        d="M12 203C35 234 88 236 114 217"
      />
      <path
        fill="var(--sky)"
        stroke="none"
        d="M86 142C82 63 152 28 236 34C316 36 363 107 339 181C320 245 244 256 173 242C101 229 75 193 86 142Z"
      />
      <path
        strokeDasharray="6 9"
        d="M106 218C132 211 138 191 118 181C93 169 79 206 119 219C149 230 184 194 198 156"
      />
      <g className="plane">
        <path
          fill="var(--highlight)"
          d="M97 98L357 19L263 202L212 146L174 179L170 122Z"
        />
        <path fill="var(--paper)" d="M170 122L357 19L204 138L174 179Z" />
        <path fill="var(--ink)" d="M174 179L204 138L212 146Z" />
        <path d="M204 138L263 202M270 171l14-28m-23 20 8-17" />
      </g>
      <path
        fill="var(--highlight)"
        d="M90 25Q91 53 118 54Q92 55 90 83Q88 55 62 54Q89 53 90 25Z"
      />
      <path
        stroke="var(--plane-accent, var(--ink))"
        d="M43 107v19m-9-10h19M355 175v26m-13-13h26M373 143v10m-5-5h10"
      />
    </svg>
  );
}
