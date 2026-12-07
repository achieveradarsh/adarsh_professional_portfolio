export function ArchitectureTopology() {
  return (
    <div className="relative overflow-hidden rounded-xl border border-[#34434D] bg-[#17232C]/90 p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#34434D]/80 pb-3">
        <span className="whitespace-nowrap font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#81909B]">
          SYSTEM TOPOLOGY · ENTERPRISE OPS
        </span>
        <span className="inline-flex items-center gap-1.5 whitespace-nowrap font-mono-tech text-[10px] tracking-[0.08em] text-[#19C6B4]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#19C6B4]" aria-hidden="true" />
          OBSERVABLE PIPELINES
        </span>
      </div>

      <svg
        viewBox="0 0 460 310"
        className="h-auto w-full"
        role="img"
        aria-label="Architectural diagram showing enterprise sources flowing through Python telemetry and state intelligence into actionable notifications"
      >
        <defs>
          <pattern id="topology-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="#34434D"
              strokeWidth="0.6"
              strokeOpacity="0.45"
            />
          </pattern>
        </defs>

        <rect width="460" height="310" rx="8" fill="#101820" />
        <rect width="460" height="310" rx="8" fill="url(#topology-grid)" />

        {/* Connecting flow lines */}
        <g fill="none" strokeWidth="1.4">
          <path d="M 136 62 C 175 62, 180 130, 212 145" stroke="#19C6B4" strokeOpacity="0.55" />
          <path d="M 136 155 L 212 155" stroke="#D6B779" strokeOpacity="0.65" />
          <path d="M 136 248 C 175 248, 180 180, 212 165" stroke="#19C6B4" strokeOpacity="0.55" />

          <path d="M 308 145 C 335 130, 340 88, 362 88" stroke="#19C6B4" strokeOpacity="0.6" />
          <path d="M 308 155 L 362 155" stroke="#D6B779" strokeOpacity="0.65" />
          <path d="M 308 165 C 335 180, 340 224, 362 224" stroke="#19C6B4" strokeOpacity="0.6" />
        </g>

        {/* Left nodes: Sources */}
        <g>
          <rect
            x="18"
            y="36"
            width="118"
            height="52"
            rx="6"
            fill="#1B2933"
            stroke="#34434D"
            strokeWidth="1.2"
          />
          <text x="30" y="57" fill="#D6B779" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
            CLOUD WORKFLOWS
          </text>
          <text x="30" y="75" fill="#F4F0E8" fontSize="11.5" fontFamily="Inter, sans-serif" fontWeight="500">
            Databricks API
          </text>

          <rect
            x="18"
            y="129"
            width="118"
            height="52"
            rx="6"
            fill="#1B2933"
            stroke="#34434D"
            strokeWidth="1.2"
          />
          <text x="30" y="150" fill="#19C6B4" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
            ORCHESTRATION
          </text>
          <text x="30" y="168" fill="#F4F0E8" fontSize="11.5" fontFamily="Inter, sans-serif" fontWeight="500">
            Control-M / Jobs
          </text>

          <rect
            x="18"
            y="222"
            width="118"
            height="52"
            rx="6"
            fill="#1B2933"
            stroke="#34434D"
            strokeWidth="1.2"
          />
          <text x="30" y="243" fill="#D6B779" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
            ITSM / SLA
          </text>
          <text x="30" y="261" fill="#F4F0E8" fontSize="11.5" fontFamily="Inter, sans-serif" fontWeight="500">
            ServiceNow Queue
          </text>
        </g>

        {/* Center node: Python Intelligence */}
        <g>
          <rect
            x="212"
            y="110"
            width="96"
            height="90"
            rx="8"
            fill="#17232C"
            stroke="#D6B779"
            strokeWidth="1.4"
          />
          <text
            x="260"
            y="138"
            textAnchor="middle"
            fill="#D6B779"
            fontSize="9"
            fontFamily="IBM Plex Mono, monospace"
          >
            CORE ENGINE
          </text>
          <text
            x="260"
            y="158"
            textAnchor="middle"
            fill="#F4F0E8"
            fontSize="12"
            fontFamily="Space Grotesk, sans-serif"
            fontWeight="600"
          >
            Python
          </text>
          <text
            x="260"
            y="175"
            textAnchor="middle"
            fill="#B7C0C8"
            fontSize="10"
            fontFamily="Inter, sans-serif"
          >
            Parse · State
          </text>
          <text
            x="260"
            y="189"
            textAnchor="middle"
            fill="#19C6B4"
            fontSize="9"
            fontFamily="IBM Plex Mono, monospace"
          >
            JSON / Rules
          </text>
        </g>

        {/* Right nodes: Outputs */}
        <g>
          <rect
            x="362"
            y="62"
            width="82"
            height="50"
            rx="6"
            fill="#1B2933"
            stroke="#19C6B4"
            strokeOpacity="0.65"
            strokeWidth="1.2"
          />
          <text x="372" y="83" fill="#19C6B4" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">
            ALERTS
          </text>
          <text x="372" y="99" fill="#F4F0E8" fontSize="10.5" fontFamily="Inter, sans-serif" fontWeight="500">
            Teams Cards
          </text>

          <rect
            x="362"
            y="130"
            width="82"
            height="50"
            rx="6"
            fill="#1B2933"
            stroke="#34434D"
            strokeWidth="1.2"
          />
          <text x="372" y="151" fill="#D6B779" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">
            REPORTS
          </text>
          <text x="372" y="167" fill="#F4F0E8" fontSize="10.5" fontFamily="Inter, sans-serif" fontWeight="500">
            Excel / JSON
          </text>

          <rect
            x="362"
            y="198"
            width="82"
            height="50"
            rx="6"
            fill="#1B2933"
            stroke="#34434D"
            strokeWidth="1.2"
          />
          <text x="372" y="219" fill="#19C6B4" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">
            PROACTIVE
          </text>
          <text x="372" y="235" fill="#F4F0E8" fontSize="10.5" fontFamily="Inter, sans-serif" fontWeight="500">
            SLA Signals
          </text>
        </g>

        {/* Small connector dots */}
        <circle cx="212" cy="145" r="2.5" fill="#19C6B4" />
        <circle cx="212" cy="155" r="2.5" fill="#D6B779" />
        <circle cx="212" cy="165" r="2.5" fill="#19C6B4" />
        <circle cx="308" cy="145" r="2.5" fill="#19C6B4" />
        <circle cx="308" cy="155" r="2.5" fill="#D6B779" />
        <circle cx="308" cy="165" r="2.5" fill="#19C6B4" />
      </svg>

      <div className="mt-4 grid grid-cols-3 gap-3 border-t border-[#34434D]/70 pt-3.5 text-center sm:text-left">
        <div>
          <p className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#81909B]">
            CONTEXT
          </p>
          <p className="mt-0.5 text-xs font-medium text-[#F4F0E8]">TCS Production Ops</p>
        </div>
        <div>
          <p className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#81909B]">
            FOCUS
          </p>
          <p className="mt-0.5 text-xs font-medium text-[#F4F0E8]">SRE &amp; Automation</p>
        </div>
        <div>
          <p className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#81909B]">
            INITIATIVES
          </p>
          <p className="mt-0.5 text-xs font-medium text-[#D6B779]">06 Case Studies</p>
        </div>
      </div>
    </div>
  );
}
