import { useState } from 'react'
import type { ArchitectureNode, ArchitectureFlow } from '../../types'
import './ArchitectureDiagram.css'

interface Props {
  nodes?: ArchitectureNode[]
  flows?: ArchitectureFlow[]
  title?: string
}

export default function ArchitectureDiagram({ nodes = [], flows = [], title }: Props) {
  const [activeNode, setActiveNode] = useState<ArchitectureNode | null>(nodes[0] || null)

  if (!nodes || nodes.length === 0) return null

  return (
    <div className="arch-diagram" aria-label="System Architecture Diagram">
      <div className="arch-diagram__top">
        <div className="arch-diagram__badge">Interactive System Flow</div>
        {title && <span className="arch-diagram__title">{title}</span>}
      </div>

      {/* Nodes visual flow */}
      <div className="arch-diagram__flow">
        {nodes.map((node, i) => {
          const isSelected = activeNode?.id === node.id
          return (
            <div key={node.id} className="arch-diagram__step">
              <button
                type="button"
                className={`arch-node ${isSelected ? 'arch-node--selected' : ''}`}
                onClick={() => setActiveNode(node)}
              >
                {node.layer && <span className="arch-node__layer">{node.layer}</span>}
                <div className="arch-node__label">{node.label}</div>
                {node.sublabel && <div className="arch-node__sublabel">{node.sublabel}</div>}
              </button>

              {i < nodes.length - 1 && (
                <div className="arch-connector">
                  <div className="arch-connector__line" />
                  <span className="arch-connector__label">
                    {flows[i]?.label || '→'}
                  </span>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Node Inspector Callout */}
      {activeNode && (
        <div className="arch-inspector">
          <span className="arch-inspector__tag">{activeNode.layer || 'Subsystem'}</span>
          <span className="arch-inspector__text">
            <strong>{activeNode.label}</strong> — {activeNode.sublabel || activeNode.description || 'Core processing pipeline element'}
          </span>
        </div>
      )}
    </div>
  )
}
