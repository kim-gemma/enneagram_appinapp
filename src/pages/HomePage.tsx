import { useNavigate } from 'react-router-dom'

const ANIMALS = ['🐰', '🦊', '🐼', '🦉', '🐶', '🐻']

export default function HomePage() {
  const navigate = useNavigate()

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(160deg, #FFF9F0 0%, #FFF0F8 40%, #F5EEFF 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem 1rem',
      fontFamily: "'Noto Sans KR', sans-serif",
    }}>

      {/* 떠다니는 동물 이모지 배경 */}
      <div style={{ position: 'fixed', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
        {ANIMALS.map((a, i) => (
          <span key={i} style={{
            position: 'absolute',
            fontSize: `${1.5 + (i % 3) * 0.5}rem`,
            opacity: 0.12,
            left: `${10 + i * 14}%`,
            top: `${15 + (i % 4) * 18}%`,
            animation: `float ${3 + i * 0.5}s ease-in-out infinite`,
            animationDelay: `${i * 0.4}s`,
          }}>{a}</span>
        ))}
      </div>

      {/* 메인 카드 */}
      <div style={{
        position: 'relative', zIndex: 1,
        background: 'rgba(255,255,255,0.92)',
        borderRadius: '2rem',
        padding: '3rem 2.5rem',
        maxWidth: '480px',
        width: '100%',
        textAlign: 'center',
        boxShadow: '0 8px 40px rgba(200,160,255,0.18)',
        border: '1.5px solid rgba(255,255,255,0.8)',
      }}>

        {/* 로고 영역 */}
        <div style={{ marginBottom: '1.5rem' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            width: '90px', height: '90px',
            background: 'linear-gradient(135deg, #C084FC, #F472B6)',
            borderRadius: '50%',
            fontSize: '2.8rem',
            marginBottom: '1rem',
            boxShadow: '0 4px 20px rgba(192,132,252,0.4)',
            animation: 'float 3s ease-in-out infinite',
          }}>
            🗺️
          </div>
          <div style={{ fontSize: '0.85rem', color: '#A78BFA', fontWeight: 700, letterSpacing: '0.15em', marginBottom: '0.4rem' }}>
            SELF MAP
          </div>
          <h1 style={{
            fontSize: '1.9rem', fontWeight: 900,
            background: 'linear-gradient(135deg, #7C3AED, #EC4899)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            lineHeight: 1.3, margin: 0,
          }}>
            나를 해석하는<br />6가지 지도
          </h1>
        </div>

        {/* 설명 */}
        <p style={{ color: '#78716C', fontSize: '0.95rem', lineHeight: 1.8, margin: '0 0 1.2rem' }}>
          에니어그램부터 커리어 성향까지<br />
          <strong style={{ color: '#7C3AED' }}>6가지 심리 진단</strong>으로 나를 발견해요 ✨
        </p>

        {/* 동물 캐릭터 미리보기 */}
        <div style={{
          display: 'flex', justifyContent: 'center', gap: '0.6rem',
          margin: '1.5rem 0',
          background: 'linear-gradient(135deg, #F5EEFF, #FFF0F8)',
          borderRadius: '1.2rem', padding: '1rem',
        }}>
          {['🐰', '🦊', '🐼', '🦉', '🐶', '🐻'].map((a, i) => (
            <span key={i} style={{
              fontSize: '1.8rem',
              animation: `bounce-in 0.4s cubic-bezier(0.34,1.56,0.64,1) both`,
              animationDelay: `${i * 0.08}s`,
              display: 'inline-block',
            }}>{a}</span>
          ))}
        </div>

        {/* 특징 배지 */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
          {['🎮 RPG 캐릭터 카드', '🦊 동물 유형', '📊 능력치 분석'].map((t, i) => (
            <span key={i} style={{
              background: '#F5EEFF', color: '#7C3AED',
              borderRadius: '2rem', padding: '0.4rem 0.9rem',
              fontSize: '0.8rem', fontWeight: 700,
            }}>{t}</span>
          ))}
        </div>

        {/* 시작 버튼 */}
        <button
          onClick={() => navigate('/select')}
          style={{
            width: '100%', padding: '1rem 2rem',
            background: 'linear-gradient(135deg, #7C3AED, #EC4899)',
            color: 'white', border: 'none', borderRadius: '1rem',
            fontSize: '1.1rem', fontWeight: 900,
            cursor: 'pointer',
            boxShadow: '0 4px 20px rgba(124,58,237,0.4)',
            transition: 'all 0.2s',
            letterSpacing: '-0.02em',
          }}
          onMouseEnter={e => {
            (e.target as HTMLButtonElement).style.transform = 'translateY(-2px)'
            ;(e.target as HTMLButtonElement).style.boxShadow = '0 8px 30px rgba(124,58,237,0.5)'
          }}
          onMouseLeave={e => {
            (e.target as HTMLButtonElement).style.transform = 'translateY(0)'
            ;(e.target as HTMLButtonElement).style.boxShadow = '0 4px 20px rgba(124,58,237,0.4)'
          }}
        >
          나의 지도 그리기 시작 🗺️
        </button>

        <p style={{ color: '#C4B5FD', fontSize: '0.8rem', marginTop: '1rem' }}>
          총 6가지 진단 · 무료 · 약 5~10분
        </p>
      </div>

      {/* 하단 설명 카드들 */}
      <div style={{
        position: 'relative', zIndex: 1,
        display: 'flex', gap: '1rem', marginTop: '1.5rem',
        maxWidth: '480px', width: '100%', flexWrap: 'wrap',
      }}>
        {[
          { emoji: '🔮', title: '에니어그램', desc: '9가지 성격 유형' },
          { emoji: '🌊', title: '빅파이브', desc: 'OCEAN 5요인' },
          { emoji: '💞', title: '애착유형', desc: '관계 패턴 분석' },
          { emoji: '🧠', title: '감정지능', desc: 'EQ 4가지 지표' },
          { emoji: '⚡', title: 'VIA 강점', desc: '핵심 강점 TOP5' },
          { emoji: '🚀', title: '커리어', desc: '직무 성향 분석' },
        ].map((item, i) => (
          <div key={i} style={{
            flex: '1 1 calc(33% - 0.7rem)',
            background: 'rgba(255,255,255,0.85)',
            borderRadius: '1rem', padding: '0.9rem 0.7rem',
            textAlign: 'center',
            boxShadow: '0 2px 12px rgba(200,160,255,0.1)',
            border: '1px solid rgba(255,255,255,0.8)',
            animation: `fadeInUp 0.5s ease both`,
            animationDelay: `${0.3 + i * 0.08}s`,
          }}>
            <div style={{ fontSize: '1.5rem', marginBottom: '0.3rem' }}>{item.emoji}</div>
            <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#4C1D95', marginBottom: '0.2rem' }}>{item.title}</div>
            <div style={{ fontSize: '0.7rem', color: '#9CA3AF' }}>{item.desc}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
