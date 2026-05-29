import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import {
  Zap,
  Shield,
  BarChart3,
  Users,
  Code2,
  GitBranch,
  ArrowRight,
  Star,
  Github,
  Twitter,
  Linkedin,
  Menu,
  X,
  Check,
  TrendingUp,
} from 'lucide-react'

export const Route = createFileRoute('/')({
  component: LandingPage,
})

// ─── Design tokens ───────────────────────────────────────────────────────────
const BG = '#080d1a'
const BG_CARD = '#0d1526'
const BG_FOOTER = '#050910'
const BORDER = 'rgba(148, 163, 184, 0.08)'
const BORDER_MED = 'rgba(148, 163, 184, 0.16)'
const MUTED = '#94a3b8'
const GRAD = 'linear-gradient(135deg, #6366f1, #8b5cf6)'
const GRAD_HERO = 'linear-gradient(135deg, #a5b4fc 0%, #c4b5fd 45%, #f0abfc 100%)'

const SYNE: React.CSSProperties = { fontFamily: "'Syne', system-ui, sans-serif" }
const DMANS: React.CSSProperties = { fontFamily: "'DM Sans', system-ui, sans-serif" }

const GRAD_TEXT: React.CSSProperties = {
  background: GRAD_HERO,
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  backgroundClip: 'text',
}

// ─── Root ─────────────────────────────────────────────────────────────────────
export default function LandingPage() {
  return (
    <div style={{ backgroundColor: BG, color: '#f8fafc', ...DMANS }}>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}

// ─── Navbar ───────────────────────────────────────────────────────────────────
function Navbar() {
  const [open, setOpen] = useState(false)

  const links: [string, string][] = [
    ['Features', '#features'],
    ['Testimonials', '#testimonials'],
    ['Pricing', '#pricing'],
  ]

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        background: 'rgba(8, 13, 26, 0.82)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: `1px solid ${BORDER}`,
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 24px',
          height: '68px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              width: '30px',
              height: '30px',
              borderRadius: '7px',
              background: GRAD,
              transform: 'rotate(12deg)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <div
              style={{
                width: '11px',
                height: '11px',
                borderRadius: '3px',
                background: 'rgba(255,255,255,0.92)',
                transform: 'rotate(-12deg)',
              }}
            />
          </div>
          <span style={{ ...SYNE, fontWeight: 800, fontSize: '18px', letterSpacing: '-0.03em' }}>
            Versa
          </span>
        </div>

        {/* Desktop nav */}
        <nav className="hidden md:flex" style={{ gap: '32px', display: 'flex' }}>
          {links.map(([label, href]) => (
            <NavLink key={label} href={href}>
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Right side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <GradButton href="#features" className="hidden md:inline-flex">
            Get Started <ArrowRight size={14} />
          </GradButton>
          <button
            onClick={() => setOpen((v) => !v)}
            className="md:hidden"
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: '#f8fafc',
              padding: '4px',
              display: 'flex',
            }}
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div
          style={{
            background: BG_CARD,
            borderTop: `1px solid ${BORDER}`,
            padding: '12px 24px 24px',
          }}
        >
          {links.map(([label, href]) => (
            <a
              key={label}
              href={href}
              onClick={() => setOpen(false)}
              style={{
                display: 'block',
                padding: '13px 0',
                color: MUTED,
                fontSize: '15px',
                textDecoration: 'none',
                borderBottom: `1px solid ${BORDER}`,
              }}
            >
              {label}
            </a>
          ))}
          <a
            href="#features"
            onClick={() => setOpen(false)}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              marginTop: '18px',
              background: GRAD,
              color: 'white',
              padding: '12px 20px',
              borderRadius: '9px',
              fontSize: '15px',
              fontWeight: 600,
              textDecoration: 'none',
            }}
          >
            Get Started <ArrowRight size={14} />
          </a>
        </div>
      )}
    </header>
  )
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '100px 24px 80px',
        position: 'relative',
        overflow: 'hidden',
        backgroundImage:
          'radial-gradient(circle, rgba(99, 102, 241, 0.11) 1.5px, transparent 1.5px)',
        backgroundSize: '30px 30px',
      }}
    >
      {/* Ambient glow */}
      <div
        style={{
          position: 'absolute',
          top: '15%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '700px',
          height: '500px',
          background:
            'radial-gradient(ellipse, rgba(99, 102, 241, 0.16) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '10%',
          right: '-100px',
          width: '400px',
          height: '400px',
          background:
            'radial-gradient(ellipse, rgba(139, 92, 246, 0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          maxWidth: '800px',
          width: '100%',
          textAlign: 'center',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {/* Badge */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 16px',
            borderRadius: '100px',
            border: '1px solid rgba(99, 102, 241, 0.3)',
            background: 'rgba(99, 102, 241, 0.08)',
            marginBottom: '32px',
            fontSize: '13px',
            fontWeight: 500,
            color: '#a5b4fc',
          }}
        >
          <span
            className="animate-pulse-slow"
            style={{
              width: '7px',
              height: '7px',
              borderRadius: '50%',
              background: '#6366f1',
              display: 'inline-block',
              boxShadow: '0 0 8px rgba(99, 102, 241, 0.7)',
            }}
          />
          Now in Public Beta
        </div>

        {/* Headline */}
        <h1
          style={{
            ...SYNE,
            fontSize: 'clamp(38px, 7.5vw, 78px)',
            fontWeight: 800,
            lineHeight: 1.04,
            letterSpacing: '-0.04em',
            marginBottom: '24px',
            color: '#f8fafc',
          }}
        >
          Ship product,{' '}
          <span style={GRAD_TEXT}>not infrastructure.</span>
        </h1>

        {/* Sub */}
        <p
          style={{
            fontSize: 'clamp(15px, 2vw, 18px)',
            color: MUTED,
            lineHeight: 1.7,
            maxWidth: '520px',
            margin: '0 auto 44px',
            fontWeight: 400,
          }}
        >
          Versa gives your team real-time visibility, automated pipelines, and a
          developer experience built for speed. From first commit to production
          scale.
        </p>

        {/* CTAs */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '12px',
            justifyContent: 'center',
            marginBottom: '60px',
          }}
        >
          <GradButton href="#features" large>
            Start for free <ArrowRight size={16} />
          </GradButton>
          <GhostButton href="#features" large>
            See how it works
          </GhostButton>
        </div>

        {/* Stats */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            marginBottom: '72px',
          }}
        >
          {[
            { value: '12,847', label: 'Teams shipping' },
            { value: '99.97%', label: 'Uptime SLA' },
            { value: '4.9 / 5', label: 'Avg. rating' },
          ].map((s, i) => (
            <div
              key={i}
              style={{
                textAlign: 'center',
                padding: '0 32px',
                borderRight:
                  i < 2 ? `1px solid ${BORDER_MED}` : 'none',
              }}
            >
              <div
                style={{
                  ...SYNE,
                  fontSize: '22px',
                  fontWeight: 700,
                  color: '#f8fafc',
                  letterSpacing: '-0.03em',
                }}
              >
                {s.value}
              </div>
              <div style={{ fontSize: '12px', color: MUTED, marginTop: '3px' }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* Dashboard mockup */}
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <MockDashboard />
        </div>
      </div>
    </section>
  )
}

// ─── Mock Dashboard ───────────────────────────────────────────────────────────
function MockDashboard() {
  const bars = [42, 58, 51, 74, 63, 81, 69, 88, 73, 92, 84, 97]

  return (
    <div
      className="animate-float"
      style={{
        background: 'rgba(13, 21, 38, 0.92)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        border: `1px solid ${BORDER_MED}`,
        borderRadius: '18px',
        padding: '22px',
        width: '100%',
        maxWidth: '440px',
        boxShadow:
          '0 40px 90px rgba(0,0,0,0.55), 0 0 0 1px rgba(99,102,241,0.12)',
      }}
    >
      {/* Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '18px',
        }}
      >
        <span
          style={{ fontSize: '13px', fontWeight: 600, color: '#e2e8f0', ...SYNE }}
        >
          Revenue Overview
        </span>
        <span
          style={{
            fontSize: '11px',
            padding: '3px 10px',
            borderRadius: '100px',
            background: 'rgba(99,102,241,0.14)',
            color: '#a5b4fc',
            fontWeight: 500,
          }}
        >
          May 2026
        </span>
      </div>

      {/* Metric */}
      <div style={{ marginBottom: '16px' }}>
        <div
          style={{
            ...SYNE,
            fontSize: '28px',
            fontWeight: 700,
            color: '#f8fafc',
            letterSpacing: '-0.04em',
          }}
        >
          $284,731
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '5px',
            marginTop: '4px',
          }}
        >
          <TrendingUp size={12} color="#34d399" />
          <span style={{ fontSize: '12px', color: '#34d399', fontWeight: 500 }}>
            +12.4%
          </span>
          <span style={{ fontSize: '12px', color: MUTED }}>vs last month</span>
        </div>
      </div>

      {/* Bar chart */}
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          gap: '4px',
          height: '60px',
          marginBottom: '18px',
        }}
      >
        {bars.map((h, i) => (
          <div
            key={i}
            style={{
              flex: 1,
              borderRadius: '3px 3px 0 0',
              height: `${h}%`,
              background:
                i === bars.length - 1
                  ? GRAD
                  : 'rgba(99, 102, 241, 0.2)',
              transition: 'background 0.25s',
            }}
          />
        ))}
      </div>

      {/* Bottom stats */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '10px',
          paddingTop: '14px',
          borderTop: `1px solid ${BORDER}`,
        }}
      >
        {[
          { label: 'Active Users', value: '48.2k' },
          { label: 'Conv. Rate', value: '3.74%' },
          { label: 'MRR', value: '$23.7k' },
        ].map(({ label, value }) => (
          <div key={label}>
            <div style={{ fontSize: '11px', color: MUTED, marginBottom: '3px' }}>
              {label}
            </div>
            <div
              style={{ fontSize: '13px', fontWeight: 600, color: '#f8fafc', ...SYNE }}
            >
              {value}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Features ─────────────────────────────────────────────────────────────────
const FEATURES = [
  {
    icon: <Zap size={20} />,
    title: 'Instant Deploys',
    desc: 'Push code. See it live in under 8 seconds. No YAML archaeology, no Kubernetes babysitting.',
  },
  {
    icon: <BarChart3 size={20} />,
    title: 'Real-Time Analytics',
    desc: 'Custom dashboards in under 5 minutes. Watch your metrics update as users interact, live.',
  },
  {
    icon: <Users size={20} />,
    title: 'Team Collaboration',
    desc: 'Shared preview environments, role-based access, and live pair deployment for every PR.',
  },
  {
    icon: <Shield size={20} />,
    title: 'Enterprise Security',
    desc: 'SOC 2 Type II certified. End-to-end encryption. Your data never leaves your jurisdiction.',
  },
  {
    icon: <GitBranch size={20} />,
    title: 'Automated Workflows',
    desc: 'From PR merge to staged rollout — fully automated. Build once, deploy everywhere.',
  },
  {
    icon: <Code2 size={20} />,
    title: 'Developer API',
    desc: 'Full REST and GraphQL API. Every feature, every action, fully scriptable and extendable.',
  },
]

function Features() {
  return (
    <section
      id="features"
      style={{ padding: '120px 24px', borderTop: `1px solid ${BORDER}` }}
    >
      <div style={{ maxWidth: '1120px', margin: '0 auto' }}>
        <SectionLabel>Features</SectionLabel>
        <SectionHeading>Built for builders who ship.</SectionHeading>
        <SectionSub>
          Everything your team needs from idea to production — with zero ops
          overhead.
        </SectionSub>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '18px',
            marginTop: '64px',
          }}
        >
          {FEATURES.map(({ icon, title, desc }, i) => (
            <FeatureCard key={i} icon={icon} title={title} desc={desc} />
          ))}
        </div>
      </div>
    </section>
  )
}

function FeatureCard({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode
  title: string
  desc: string
}) {
  const [hov, setHov] = useState(false)

  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: hov ? '#101c32' : BG_CARD,
        border: `1px solid ${hov ? 'rgba(99,102,241,0.28)' : BORDER}`,
        borderRadius: '14px',
        padding: '28px',
        transition: 'transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease, background 0.25s ease',
        transform: hov ? 'translateY(-4px)' : 'translateY(0)',
        boxShadow: hov
          ? '0 20px 48px rgba(99,102,241,0.12)'
          : '0 0 0 transparent',
        cursor: 'default',
      }}
    >
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '40px',
          height: '40px',
          borderRadius: '10px',
          background: hov ? GRAD : 'rgba(99,102,241,0.11)',
          color: hov ? 'white' : '#818cf8',
          marginBottom: '18px',
          transition: 'background 0.25s, color 0.25s',
        }}
      >
        {icon}
      </div>
      <h3
        style={{
          ...SYNE,
          fontSize: '15px',
          fontWeight: 700,
          color: '#f8fafc',
          marginBottom: '8px',
          letterSpacing: '-0.01em',
        }}
      >
        {title}
      </h3>
      <p
        style={{
          fontSize: '14px',
          color: MUTED,
          lineHeight: 1.65,
        }}
      >
        {desc}
      </p>
    </div>
  )
}

// ─── Testimonials ─────────────────────────────────────────────────────────────
const TESTIMONIALS = [
  {
    quote:
      "We cut deploy time from 34 minutes to under 2. The team finally stopped treating Friday afternoons as a risk factor.",
    name: 'Marcus Chen',
    role: 'Engineering Lead',
    company: 'Lattice',
    initials: 'MC',
    color: '#6366f1',
  },
  {
    quote:
      "Versa is the first platform we've actually had adoption on. Devs chose it themselves. That never happens with tooling.",
    name: 'Priya Nair',
    role: 'CTO',
    company: 'Meadowlark',
    initials: 'PN',
    color: '#8b5cf6',
  },
  {
    quote:
      "The environment branching model finally makes sense. We haven't had a production incident in 6 weeks and counting.",
    name: 'Daniel Ossowski',
    role: 'Senior DevOps',
    company: 'Ramp',
    initials: 'DO',
    color: '#a78bfa',
  },
]

function Testimonials() {
  return (
    <section
      id="testimonials"
      style={{ padding: '120px 24px', borderTop: `1px solid ${BORDER}` }}
    >
      <div style={{ maxWidth: '1120px', margin: '0 auto' }}>
        <SectionLabel>Testimonials</SectionLabel>
        <SectionHeading>Loved by teams everywhere.</SectionHeading>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '24px',
            marginTop: '64px',
          }}
        >
          {TESTIMONIALS.map((t, i) => (
            <TestimonialCard key={i} {...t} />
          ))}
        </div>
      </div>
    </section>
  )
}

function TestimonialCard({
  quote,
  name,
  role,
  company,
  initials,
  color,
}: (typeof TESTIMONIALS)[0]) {
  return (
    <div
      style={{
        padding: '1px',
        borderRadius: '16px',
        background: `linear-gradient(145deg, ${color}55 0%, transparent 55%, ${color}22 100%)`,
      }}
    >
      <div
        style={{
          background: BG_CARD,
          borderRadius: '15px',
          padding: '28px',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Stars */}
        <div style={{ display: 'flex', gap: '3px', marginBottom: '18px' }}>
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} size={14} fill="#fbbf24" color="#fbbf24" />
          ))}
        </div>

        {/* Quote */}
        <p
          style={{
            fontSize: '15px',
            color: '#cbd5e1',
            lineHeight: 1.72,
            marginBottom: '24px',
            flex: 1,
            fontStyle: 'italic',
          }}
        >
          "{quote}"
        </p>

        {/* Author */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '50%',
              background: `linear-gradient(135deg, ${color}, ${color}88)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '12px',
              fontWeight: 700,
              color: 'white',
              flexShrink: 0,
              ...SYNE,
            }}
          >
            {initials}
          </div>
          <div>
            <div
              style={{ fontSize: '14px', fontWeight: 600, color: '#f8fafc', ...SYNE }}
            >
              {name}
            </div>
            <div style={{ fontSize: '12px', color: MUTED }}>
              {role} · {company}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── CTA ──────────────────────────────────────────────────────────────────────
function CTA() {
  return (
    <section
      id="pricing"
      style={{ padding: '60px 0', overflow: 'hidden' }}
    >
      <div
        style={{
          background:
            'linear-gradient(135deg, #4338ca 0%, #5b21b6 40%, #6d28d9 100%)',
          padding: '96px 24px',
          clipPath: 'polygon(0 7%, 100% 0%, 100% 93%, 0% 100%)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Decorative circles */}
        {[
          { size: 320, top: '-80px', right: '-80px', opacity: 0.09 },
          { size: 180, top: '-30px', right: '-30px', opacity: 0.13 },
          { size: 400, bottom: '-120px', left: '-80px', opacity: 0.06 },
          { size: 200, bottom: '-60px', left: '5%', opacity: 0.08 },
        ].map((c, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              width: `${c.size}px`,
              height: `${c.size}px`,
              borderRadius: '50%',
              border: `1px solid rgba(255,255,255,${c.opacity})`,
              top: 'top' in c ? (c.top as string) : 'auto',
              bottom: 'bottom' in c ? (c.bottom as string) : 'auto',
              right: 'right' in c ? (c.right as string) : 'auto',
              left: 'left' in c ? (c.left as string) : 'auto',
              pointerEvents: 'none',
            }}
          />
        ))}

        <div
          style={{
            maxWidth: '620px',
            margin: '0 auto',
            textAlign: 'center',
            position: 'relative',
            zIndex: 1,
          }}
        >
          <h2
            style={{
              ...SYNE,
              fontSize: 'clamp(28px, 5vw, 52px)',
              fontWeight: 800,
              letterSpacing: '-0.04em',
              color: 'white',
              marginBottom: '16px',
              lineHeight: 1.06,
            }}
          >
            Your next deploy is one step away.
          </h2>
          <p
            style={{
              fontSize: '17px',
              color: 'rgba(255,255,255,0.72)',
              marginBottom: '44px',
              lineHeight: 1.6,
            }}
          >
            Join 12,847 teams who ship with confidence. Free to start, no credit
            card required.
          </p>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '12px',
              justifyContent: 'center',
            }}
          >
            <WhiteButton href="#">
              Start for free <ArrowRight size={15} />
            </WhiteButton>
            <OutlineWhiteButton href="#">Talk to sales</OutlineWhiteButton>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) setDone(true)
  }

  return (
    <footer style={{ background: BG_FOOTER, borderTop: `1px solid ${BORDER}` }}>
      <div
        style={{
          maxWidth: '1120px',
          margin: '0 auto',
          padding: '72px 24px 40px',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '48px',
            marginBottom: '64px',
          }}
        >
          {/* Brand */}
          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                marginBottom: '14px',
              }}
            >
              <div
                style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '6px',
                  background: GRAD,
                  transform: 'rotate(12deg)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <div
                  style={{
                    width: '10px',
                    height: '10px',
                    borderRadius: '2px',
                    background: 'rgba(255,255,255,0.92)',
                    transform: 'rotate(-12deg)',
                  }}
                />
              </div>
              <span
                style={{
                  ...SYNE,
                  fontWeight: 800,
                  fontSize: '17px',
                  letterSpacing: '-0.03em',
                }}
              >
                Versa
              </span>
            </div>
            <p
              style={{
                fontSize: '13px',
                color: MUTED,
                lineHeight: 1.65,
                maxWidth: '210px',
                marginBottom: '20px',
              }}
            >
              The modern deployment platform for teams who move fast.
            </p>
            <div style={{ display: 'flex', gap: '16px' }}>
              {[
                { icon: <Github size={17} />, href: '#' },
                { icon: <Twitter size={17} />, href: '#' },
                { icon: <Linkedin size={17} />, href: '#' },
              ].map(({ icon, href }, i) => (
                <SocialIcon key={i} href={href}>
                  {icon}
                </SocialIcon>
              ))}
            </div>
          </div>

          {/* Product */}
          <FooterCol
            title="Product"
            links={['Features', 'Pricing', 'Changelog', 'Roadmap', 'Status']}
          />

          {/* Company */}
          <FooterCol
            title="Company"
            links={['About', 'Blog', 'Careers', 'Press', 'Contact']}
          />

          {/* Newsletter */}
          <div>
            <h4
              style={{
                fontSize: '12px',
                fontWeight: 700,
                color: '#f8fafc',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                marginBottom: '12px',
                ...SYNE,
              }}
            >
              Newsletter
            </h4>
            <p
              style={{
                fontSize: '13px',
                color: MUTED,
                marginBottom: '16px',
                lineHeight: 1.6,
              }}
            >
              Product updates and engineering insights, delivered monthly.
            </p>

            {done ? (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 14px',
                  borderRadius: '9px',
                  background: 'rgba(52, 211, 153, 0.1)',
                  border: '1px solid rgba(52, 211, 153, 0.25)',
                  color: '#34d399',
                  fontSize: '13px',
                  fontWeight: 500,
                }}
              >
                <Check size={14} /> You're subscribed!
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  required
                  style={{
                    width: '100%',
                    background: 'rgba(255,255,255,0.04)',
                    border: `1px solid ${BORDER_MED}`,
                    borderRadius: '8px',
                    padding: '10px 14px',
                    fontSize: '13px',
                    color: '#f8fafc',
                    outline: 'none',
                    boxSizing: 'border-box',
                    marginBottom: '8px',
                    transition: 'border-color 0.15s',
                  }}
                  onFocus={(e) =>
                    (e.currentTarget.style.borderColor =
                      'rgba(99,102,241,0.5)')
                  }
                  onBlur={(e) =>
                    (e.currentTarget.style.borderColor = BORDER_MED)
                  }
                />
                <button
                  type="submit"
                  style={{
                    width: '100%',
                    background: GRAD,
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '10px 16px',
                    fontSize: '13px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'opacity 0.15s',
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.opacity = '0.85')
                  }
                  onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: `1px solid ${BORDER}`,
            paddingTop: '28px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
          }}
        >
          <span style={{ fontSize: '13px', color: MUTED }}>
            © 2026 Versa, Inc. All rights reserved.
          </span>
          <div style={{ display: 'flex', gap: '24px' }}>
            {['Privacy', 'Terms', 'Security'].map((link) => (
              <a
                key={link}
                href="#"
                style={{
                  fontSize: '13px',
                  color: MUTED,
                  textDecoration: 'none',
                  transition: 'color 0.15s',
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = '#f8fafc')
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = MUTED)
                }
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

// ─── Reusable primitives ──────────────────────────────────────────────────────
function NavLink({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) {
  return (
    <a
      href={href}
      style={{
        color: MUTED,
        fontSize: '14px',
        fontWeight: 500,
        textDecoration: 'none',
        transition: 'color 0.15s',
      }}
      onMouseEnter={(e) => (e.currentTarget.style.color = '#f8fafc')}
      onMouseLeave={(e) => (e.currentTarget.style.color = MUTED)}
    >
      {children}
    </a>
  )
}

function GradButton({
  href,
  children,
  large,
  className,
}: {
  href: string
  children: React.ReactNode
  large?: boolean
  className?: string
}) {
  return (
    <a
      href={href}
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        background: GRAD,
        color: 'white',
        padding: large ? '13px 28px' : '9px 22px',
        borderRadius: '9px',
        fontSize: large ? '15px' : '14px',
        fontWeight: 600,
        textDecoration: 'none',
        boxShadow: '0 4px 22px rgba(99,102,241,0.35)',
        transition: 'opacity 0.15s, transform 0.15s',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.opacity = '0.88'
        e.currentTarget.style.transform = 'translateY(-2px)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.opacity = '1'
        e.currentTarget.style.transform = 'translateY(0)'
      }}
    >
      {children}
    </a>
  )
}

function GhostButton({
  href,
  children,
  large,
}: {
  href: string
  children: React.ReactNode
  large?: boolean
}) {
  return (
    <a
      href={href}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        background: 'transparent',
        color: '#f8fafc',
        padding: large ? '13px 28px' : '9px 22px',
        borderRadius: '9px',
        fontSize: large ? '15px' : '14px',
        fontWeight: 500,
        textDecoration: 'none',
        border: `1px solid ${BORDER_MED}`,
        transition: 'border-color 0.15s, background 0.15s',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'rgba(148,163,184,0.35)'
        e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = BORDER_MED
        e.currentTarget.style.background = 'transparent'
      }}
    >
      {children}
    </a>
  )
}

function WhiteButton({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) {
  return (
    <a
      href={href}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        background: 'white',
        color: '#4338ca',
        padding: '13px 28px',
        borderRadius: '10px',
        fontSize: '15px',
        fontWeight: 700,
        textDecoration: 'none',
        boxShadow: '0 4px 20px rgba(0,0,0,0.25)',
        transition: 'transform 0.15s, box-shadow 0.15s',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-2px)'
        e.currentTarget.style.boxShadow = '0 10px 32px rgba(0,0,0,0.3)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)'
        e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.25)'
      }}
    >
      {children}
    </a>
  )
}

function OutlineWhiteButton({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) {
  return (
    <a
      href={href}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        background: 'transparent',
        color: 'white',
        padding: '13px 28px',
        borderRadius: '10px',
        fontSize: '15px',
        fontWeight: 600,
        textDecoration: 'none',
        border: '1px solid rgba(255,255,255,0.32)',
        transition: 'background 0.15s, border-color 0.15s',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = 'rgba(255,255,255,0.1)'
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.55)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = 'transparent'
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.32)'
      }}
    >
      {children}
    </a>
  )
}

function SocialIcon({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) {
  return (
    <a
      href={href}
      style={{
        display: 'flex',
        color: MUTED,
        transition: 'color 0.15s',
      }}
      onMouseEnter={(e) => (e.currentTarget.style.color = '#f8fafc')}
      onMouseLeave={(e) => (e.currentTarget.style.color = MUTED)}
    >
      {children}
    </a>
  )
}

function FooterCol({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <h4
        style={{
          fontSize: '12px',
          fontWeight: 700,
          color: '#f8fafc',
          textTransform: 'uppercase',
          letterSpacing: '0.1em',
          marginBottom: '16px',
          ...SYNE,
        }}
      >
        {title}
      </h4>
      {links.map((link) => (
        <a
          key={link}
          href="#"
          style={{
            display: 'block',
            fontSize: '14px',
            color: MUTED,
            textDecoration: 'none',
            marginBottom: '11px',
            transition: 'color 0.15s',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = '#f8fafc')}
          onMouseLeave={(e) => (e.currentTarget.style.color = MUTED)}
        >
          {link}
        </a>
      ))}
    </div>
  )
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p
      style={{
        fontSize: '12px',
        fontWeight: 600,
        color: '#6366f1',
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
        textAlign: 'center',
        marginBottom: '12px',
        ...SYNE,
      }}
    >
      {children}
    </p>
  )
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2
      style={{
        ...SYNE,
        fontSize: 'clamp(26px, 4vw, 44px)',
        fontWeight: 800,
        letterSpacing: '-0.035em',
        color: '#f8fafc',
        lineHeight: 1.08,
        textAlign: 'center',
        marginBottom: '14px',
      }}
    >
      {children}
    </h2>
  )
}

function SectionSub({ children }: { children: React.ReactNode }) {
  return (
    <p
      style={{
        fontSize: '16px',
        color: MUTED,
        maxWidth: '460px',
        margin: '0 auto',
        lineHeight: 1.65,
        textAlign: 'center',
      }}
    >
      {children}
    </p>
  )
}
