import { Box } from '../ui/Box'

/** Vision (red card) and mission (dark card), side by side. */
export function VisionMission({ vision, mission }) {
  return (
    <section className="sec" aria-labelledby="vm-title">
      <div className="wrap">
        <h2 id="vm-title" className="rv mb-10">
          Vision and mission
        </h2>
        <div className="g2">
          <Box className="solid rv min-h-[320px] justify-between">
            <h3 className="tag text-[11px]!">Vision</h3>
            <p className="pal acc">{vision}</p>
          </Box>
          <Box className="rv min-h-[320px] justify-between" style={{ transitionDelay: '100ms' }}>
            <h3 className="tag text-[11px]! text-volt">Mission</h3>
            <p className="pal acc">{mission}</p>
          </Box>
        </div>
      </div>
    </section>
  )
}
