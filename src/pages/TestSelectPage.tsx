import { useNavigate } from 'react-router-dom'
import { TEST_LIST } from '../data/mockData'

export default function TestSelectPage() {
  const navigate = useNavigate()

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(160deg, #FFF9F0 0%, #FFF0F8 50%, #F5EEFF 100%)',
      padding: '2rem 1rem 4rem',
      fontFamily: "'Noto Sans KR', sans-serif",
    }}>

      {/* 헤더 */}
      <div style={{ maxWidth: '600px', margin: '0 auto 2rem', display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
        <button
          onClick={() => navigate('/')}
          style={{
            background: 'rgba(255,255,255,0.8)', border: '1.5px solid #E9D5FF',
            borderRadius: '0.7rem', padding: '0.5rem 0.9rem',
            cursor: 'pointer', fontSize: '1rem', color: '#7C3AED',
            transition: 'all 0.2s',
          }}
          onMouseEnter={e => (e.currentTarget.style.background = '#F5EEFF')}
          onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.8)')}
        >
          ←
        </button>
        <div>
          <div style={{ fontSize: '0.78rem', color: '#A78BFA', fontWeight: 700, letterSpacing: '0.12em' }}>SELF MAP</div>
          <h2 style={{ margin: 0, fontSize: '1.3rem', fontWeight: 900, color: '#3B0764' }}>
            진단 선택하기
          </h2>
        </div>
      </div>

      {/* 안내 */}
      <div style={{
        maxWidth: '600px', margin: '0 auto 1.5rem',
        background: 'rgba(255,255,255,0.85)',
        borderRadius: '1.2rem', padding: '1rem 1.4rem',
        border: '1.5px solid #EDE9FE',
        display: 'flex', alignItems: 'center', gap: '0.8rem',
      }}>
        <span style={{ fontSize: '1.5rem' }}>✨</span>
        <p style={{ margin: 0, fontSize: '0.9rem', color: '#6B7280', lineHeight: 1.7 }}>
          원하는 <strong style={{ color: '#7C3AED' }}>진단을 선택</strong>해서 시작하세요.<br />
          에니어그램부터 시작하는 걸 추천해요!
        </p>
      </div>

      {/* 진단 카드 그리드 */}
      <div style={{
        maxWidth: '600px', margin: '0 auto',
        display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)',
        gap: '1rem',
      }}>
        {TEST_LIST.map((test, i) => (
          <TestCard
            key={test.id}
            test={test}
            index={i}
            isRecommended={test.id === 'enneagram'}
            onClick={() => navigate(`/question/${test.id}`)}
          />
        ))}
      </div>

      {/* 하단 안내 */}
      <div style={{
        maxWidth: '600px', margin: '2rem auto 0', textAlign: 'center',
        color: '#C4B5FD', fontSize: '0.82rem',
      }}>
        🎮 결과는 귀여운 동물 캐릭터 카드로 확인할 수 있어요!
      </div>
    </div>
  )
}

function TestCard({
  test, index, isRecommended, onClick,
}: {
  test: typeof TEST_LIST[0]
  index: number
  isRecommended: boolean
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      style={{
        background: test.bg,
        border: isRecommended ? `2px solid ${test.color}` : '1.5px solid rgba(255,255,255,0.9)',
        borderRadius: '1.4rem',
        padding: '1.4rem 1rem',
        cursor: 'pointer',
        textAlign: 'left',
        position: 'relative',
        overflow: 'hidden',
        animation: `fadeInUp 0.45s ease both`,
        animationDelay: `${index * 0.07}s`,
        transition: 'all 0.2s',
        boxShadow: isRecommended
          ? `0 4px 20px ${test.color}33`
          : '0 2px 10px rgba(0,0,0,0.05)',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-3px) scale(1.02)'
        e.currentTarget.style.boxShadow = `0 8px 25px ${test.color}44`
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0) scale(1)'
        e.currentTarget.style.boxShadow = isRecommended ? `0 4px 20px ${test.color}33` : '0 2px 10px rgba(0,0,0,0.05)'
      }}
    >
      {/* 추천 배지 */}
      {isRecommended && (
        <div style={{
          position: 'absolute', top: '0.6rem', right: '0.6rem',
          background: test.color, color: 'white',
          fontSize: '0.65rem', fontWeight: 800, padding: '0.2rem 0.6rem',
          borderRadius: '2rem', letterSpacing: '0.05em',
        }}>
          추천 ⭐
        </div>
      )}

      {/* 이모지 */}
      <div style={{ fontSize: '2.2rem', marginBottom: '0.6rem' }}>{test.emoji}</div>

      {/* 이름 */}
      <div style={{ fontSize: '1rem', fontWeight: 900, color: '#1C1917', marginBottom: '0.3rem' }}>
        {test.name}
      </div>

      {/* 설명 */}
      <div style={{
        fontSize: '0.75rem', color: '#78716C', lineHeight: 1.6,
        marginBottom: '0.8rem', whiteSpace: 'pre-line',
      }}>
        {test.desc}
      </div>

      {/* 메타 */}
      <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
        <span style={{
          background: 'rgba(255,255,255,0.7)', borderRadius: '1rem',
          padding: '0.2rem 0.6rem', fontSize: '0.7rem', color: '#9CA3AF', fontWeight: 600,
        }}>
          📝 {test.questions}문항
        </span>
        <span style={{
          background: 'rgba(255,255,255,0.7)', borderRadius: '1rem',
          padding: '0.2rem 0.6rem', fontSize: '0.7rem', color: '#9CA3AF', fontWeight: 600,
        }}>
          ⏱ {test.minutes}분
        </span>
      </div>

      {/* 태그 */}
      <div style={{ marginTop: '0.6rem', fontSize: '0.7rem', color: test.color, fontWeight: 700 }}>
        {test.tag}
      </div>
    </button>
  )
}
