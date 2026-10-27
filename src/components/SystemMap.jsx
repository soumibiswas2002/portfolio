import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/*
 * Hero diagram: a small system map, UI → API → Data → Insights, with a realtime
 * loop and an AI service. Hover / focus a node to trace its connections.
 * Coordinates live in a 470×450 viewBox.
 */

const W = 132;
const H = 58;

const NODES = [
  { id: 'ui', x: 100, y: 80, tag: 'L1', title: 'Interface', meta: 'React · React Native', text: 'Where people meet the system: portals, dashboards and mobile screens.' },
  { id: 'api', x: 370, y: 80, tag: 'L2', title: 'API', meta: 'REST · Auth · RBAC', text: 'Requests, permissions and business rules, one role at a time.' },
  { id: 'rt', x: 100, y: 240, tag: 'L3', title: 'Realtime', meta: 'WebSocket · MQTT', text: 'Sensor and status events pushed straight to the screen, no refresh.' },
  { id: 'data', x: 370, y: 240, tag: 'L4', title: 'Data', meta: 'MongoDB · SQL', text: 'Records, results and readings that everything else depends on.' },
  { id: 'insights', x: 235, y: 390, tag: 'L5', title: 'Insights', meta: 'Analytics · Alerts', text: 'The point of it all: analytics, alerts and decisions people can act on.' },
  { id: 'ai', x: 235, y: 160, tag: 'AI', title: 'AI', meta: 'Evaluation', text: 'AI-assisted evaluation and generation, always with a human review step.', round: true },
];

const EDGES = [
  { id: 'ui-api', from: 'ui', to: 'api', d: 'M166 80 H304', label: 'request', lx: 235, ly: 70 },
  { id: 'api-data', from: 'api', to: 'data', d: 'M370 109 V211', label: 'query', lx: 380, ly: 164, anchor: 'start' },
  { id: 'data-rt', from: 'data', to: 'rt', d: 'M304 240 H166', label: 'events', lx: 235, ly: 232 },
  { id: 'rt-ui', from: 'rt', to: 'ui', d: 'M100 211 V109', label: 'live push', lx: 90, ly: 164, anchor: 'end' },
  { id: 'api-ai', from: 'api', to: 'ai', d: 'M304 100 C280 112 266 128 255 145', dashed: true },
  { id: 'ai-data', from: 'ai', to: 'data', d: 'M255 175 C268 200 284 220 304 230', dashed: true },
  { id: 'data-ins', from: 'data', to: 'insights', d: 'M370 269 C370 345 340 390 301 390' },
  { id: 'rt-ins', from: 'rt', to: 'insights', d: 'M100 269 C100 345 130 390 169 390' },
];

export default function SystemMap() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(null);
  const activeNode = NODES.find((n) => n.id === active);
  const isLinked = (edge) => active && (edge.from === active || edge.to === active);

  return (
    <figure className="relative">
      <div className="relative overflow-hidden rounded-2xl border border-line bg-paper shadow-card">
        {/* Header strip */}
        <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
          <span className="label">fig. 01 — system map</span>
          <span className="flex items-center gap-2 font-mono text-[0.625rem] uppercase tracking-widest text-sage">
            <span className="relative flex h-2 w-2">
              {!reduce && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sage opacity-60" />}
              <span className="relative inline-flex h-2 w-2 rounded-full bg-sage" />
            </span>
            live
          </span>
        </div>

        <div className="grid-paper relative">
          <svg viewBox="0 0 470 450" className="block h-auto w-full" role="group" aria-label="Diagram of a software system: interface, API, realtime, data, AI and insights layers">
            <defs>
              <marker id="arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M0 0 L8 4 L0 8 z" fill="currentColor" />
              </marker>
            </defs>

            {/* Edges */}
            {EDGES.map((edge, i) => {
              const linked = isLinked(edge);
              const dim = active && !linked;
              return (
                <g key={edge.id} className={`transition-colors duration-300 ${linked ? 'text-burnt' : 'text-ink/35'}`} opacity={dim ? 0.35 : 1}>
                  <motion.path
                    d={edge.d}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={linked ? 1.6 : 1.1}
                    strokeDasharray={edge.dashed ? '4 4' : undefined}
                    markerEnd="url(#arrow)"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.9, delay: 0.3 + i * 0.08, ease: 'easeOut' }}
                  />
                  {edge.label && (
                    <text x={edge.lx} y={edge.ly} textAnchor={edge.anchor || 'middle'} className="fill-current font-mono" fontSize="9" letterSpacing="0.06em">
                      {edge.label}
                    </text>
                  )}
                  {!reduce && (
                    <circle r="2.6" className={linked ? 'fill-burnt' : 'fill-ink/60'}>
                      <animateMotion dur={`${2.6 + (i % 3) * 0.6}s`} begin={`${1.2 + i * 0.35}s`} repeatCount="indefinite" path={edge.d} />
                    </circle>
                  )}
                </g>
              );
            })}

            {/* Nodes */}
            {NODES.map((node, i) => {
              const isActive = active === node.id;
              const dim = active && !isActive && !EDGES.some((e) => isLinked(e) && (e.from === node.id || e.to === node.id));
              return (
                <motion.g
                  key={node.id}
                  tabIndex={0}
                  aria-label={`${node.title}: ${node.text}`}
                  onMouseEnter={() => setActive(node.id)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(node.id)}
                  onBlur={() => setActive(null)}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: dim ? 0.45 : 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: active ? 0 : 0.1 + i * 0.07 }}
                  style={{ transformOrigin: `${node.x}px ${node.y}px` }}
                  className="cursor-default outline-none [&:focus-visible_.node-body]:stroke-burnt [&:focus-visible_.node-body]:[stroke-width:2]"
                >
                  {node.round ? (
                    <>
                      <circle cx={node.x} cy={node.y} r="28" className={`node-body transition-colors ${isActive ? 'fill-burnt-tint stroke-burnt' : 'fill-peri-tint stroke-peri'}`} strokeWidth="1.2" />
                      <text x={node.x} y={node.y + 1} textAnchor="middle" dominantBaseline="middle" className="fill-ink font-display" fontSize="15" fontStyle="italic">
                        AI
                      </text>
                      <text x={node.x + 34} y={node.y - 22} className="fill-ink/50 font-mono" fontSize="8">
                        eval · gen
                      </text>
                    </>
                  ) : (
                    <>
                      <rect
                        x={node.x - W / 2}
                        y={node.y - H / 2}
                        width={W}
                        height={H}
                        rx="10"
                        className={`node-body transition-colors duration-300 ${isActive ? 'fill-ink stroke-ink' : 'fill-paper stroke-ink/25'}`}
                        strokeWidth="1.2"
                      />
                      <text x={node.x - W / 2 + 12} y={node.y - 6} className={`font-display ${isActive ? 'fill-paper' : 'fill-ink'}`} fontSize="16">
                        {node.title}
                      </text>
                      <text x={node.x - W / 2 + 12} y={node.y + 14} className={`font-mono ${isActive ? 'fill-paper/70' : 'fill-ink/55'}`} fontSize="8.5">
                        {node.meta}
                      </text>
                      <text x={node.x + W / 2 - 10} y={node.y - 10} textAnchor="end" className={`font-mono ${isActive ? 'fill-burnt-tint' : 'fill-burnt'}`} fontSize="8">
                        {node.tag}
                      </text>
                    </>
                  )}
                </motion.g>
              );
            })}

            {/* Corner annotations */}
            <text x="14" y="440" className="fill-ink/40 font-mono" fontSize="8">x:470 y:450</text>
            <text x="456" y="440" textAnchor="end" className="fill-ink/40 font-mono" fontSize="8">rev. 2026</text>
          </svg>
        </div>

        {/* Caption reflects the hovered / focused node */}
        <figcaption className="flex min-h-[4.5rem] items-start gap-3 border-t border-line px-4 py-3" aria-live="polite">
          <span className="mt-0.5 font-mono text-[0.625rem] text-burnt">{activeNode ? activeNode.tag : '→'}</span>
          <p className="text-[0.8125rem] leading-snug text-ink-soft">
            {activeNode ? (
              <>
                <strong className="font-semibold text-ink">{activeNode.title}.</strong> {activeNode.text}
              </>
            ) : (
              'Hover or tab through the nodes to trace how a request becomes something people can act on.'
            )}
          </p>
        </figcaption>
      </div>

      {/* Registration marks */}
      <span aria-hidden="true" className="absolute -left-2 -top-2 h-4 w-4 border-l border-t border-burnt" />
      <span aria-hidden="true" className="absolute -bottom-2 -right-2 h-4 w-4 border-b border-r border-burnt" />
    </figure>
  );
}
