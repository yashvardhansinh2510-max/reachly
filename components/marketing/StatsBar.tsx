import { AnimatedCounter } from '@/components/AnimatedCounter'
import { RevealOnScroll } from '@/components/RevealOnScroll'

const STATS = [
  { value: 47, suffix: '%', label: 'avg reply rate' },
  { value: 10000, suffix: '+', label: 'emails sent' },
  { value: 2, suffix: ' min', label: 'avg time to send' },
]

export function StatsBar() {
  return (
    <section
      style={{
        background: 'rgba(255,255,255,0.02)',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        padding: '48px 24px',
      }}
    >
      <RevealOnScroll>
        <div
          style={{
            maxWidth: '900px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '0',
          }}
        >
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '0 32px',
                borderRight: i < STATS.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none',
                gap: '8px',
              }}
            >
              <div
                style={{
                  fontSize: '52px',
                  fontWeight: 700,
                  letterSpacing: '-0.04em',
                  lineHeight: 1,
                  background: 'linear-gradient(135deg, #F2F2F7, #8E8EA0)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  display: 'inline-block',
                }}
              >
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </div>
              <div
                style={{
                  fontSize: '14px',
                  color: '#52525E',
                  letterSpacing: '-0.01em',
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </RevealOnScroll>
    </section>
  )
}
