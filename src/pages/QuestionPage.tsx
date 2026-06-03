import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ENNEAGRAM_QUESTIONS, LIKERT_OPTIONS } from '../data/mockData'

type Scores = Record<number, number>

export default function QuestionPage() {
  const { testId } = useParams<{ testId: string }>()
  const navigate = useNavigate()

  const questions = testId === 'enneagram' ? ENNEAGRAM_QUESTIONS : ENNEAGRAM_QUESTIONS
  const [current, setCurrent] = useState(0)
  const [scores, setScores] = useState<Scores>({})
  const [selected, setSelected] = useState<number | null>(null)
  const [animating, setAnimating] = useState(false)

  const q = questions[current]
  const progress = Math.round(((current) / questions.length) * 100)
  const isLast = current === questions.length - 1

  useEffect(() => {
    setSelected(null)
  }, [current])

  const handleSelect = (score: number) => {
    setSelected(score)
  }

  const handleNext = () => {
    if (selected === null) return
    const newScores = { ...scores, [q.id]: selected }
    setScores(newScores)

    if (isLast) {
      // 결과 계산 후 이동
      const typeScores: Record<number, number> = {}
      questions.forEach(question => {
        const s = newScores[question.id] ?? 0
        typeScores[question.type] = (typeScores[question.type] || 0) + s
      })
      const topType = Object.entries(typeScores).sort((a, b) => b[1] - a[1])[0][0]
      navigate(`/result/${testId}?type=${topType}`, { state: { typeScores } })
    } else {
      setAnimating(true)
      setTimeout(() => {
        setCurrent(c => c + 1)
        setAnimating(false)
      }, 180)
    }
  }

  const handlePrev = () => {
    if (current > 0) setCurrent(c => c - 1)
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(160deg, #FFF9F0 0%, #FFF0F8 50%, #F5EEFF 100%)',
      padding: '1.5rem 1rem 4rem',
      fontFamily: "'Noto Sans KR', sans-serif",
      display: 'flex', flexDirection: 'column', alignItems: 'center',
    }}>
      <div style={{ width: '100%', maxWidth: '520px' }}>

        {/* 헤더 */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1.5rem' }}>
          <button
            onClick={handlePrev}
            disabled={current === 0}
            style={{
              background: current === 0 ? '#F3F4F6' : 'rgba(255,255,255,0.8)',
              border: '1.5px solid #E9D5FF',
              borderRadius: '0.7rem', padding: '0.5rem 0.9rem',
              cursor: current === 0 ? 'not-allowed' : 'pointer',
              fontSize: '1rem', color: current === 0 ? '#D1D5DB' : '#7C3AED',
              opacity: current === 0 ? 0.5 : 1,
              transition: 'all 0.2s',
            }}
          >
            ←
          </button>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '0.75rem', color: '#A78BFA', fontWeight: 700, marginBottom: '0.2rem' }}>
              🔮 에니어그램 · {current + 1} / {questions.length}
            </div>
            {/* 프로그레스 바 */}
            <div style={{
              background: '#EDE9FE', borderRadius: '1rem', height: '8px', overflow: 'hidden',
            }}>
              <div style={{
                height: '100%',
                width: `${((current + (selected !== null ? 1 : 0)) / questions.length) * 100}%`,
                background: 'linear-gradient(90deg, #7C3AED, #EC4899)',
                borderRadius: '1rem',
                transition: 'width 0.4s cubic-bezier(0.34,1.56,0.64,1)',
              }} />
            </div>
          </div>
          <div style={{
            background: 'linear-gradient(135deg, #7C3AED, #EC4899)',
            color: 'white', borderRadius: '0.8rem', padding: '0.4rem 0.7rem',
            fontSize: '0.8rem', fontWeight: 800, minWidth: '42px', textAlign: 'center',
          }}>
            {progress}%
          </div>
        </div>

        {/* 질문 카드 */}
        <div style={{
          background: 'rgba(255,255,255,0.95)',
          borderRadius: '1.8rem', padding: '2rem 1.8rem',
          boxShadow: '0 8px 40px rgba(200,160,255,0.15)',
          border: '1.5px solid rgba(255,255,255,0.9)',
          marginBottom: '1.2rem',
          opacity: animating ? 0 : 1,
          transform: animating ? 'translateY(8px)' : 'translateY(0)',
          transition: 'all 0.18s ease',
        }}>
          {/* 질문 번호 배지 */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
            background: '#F5EEFF', borderRadius: '2rem', padding: '0.3rem 0.9rem',
            marginBottom: '1.2rem', color: '#7C3AED', fontSize: '0.8rem', fontWeight: 700,
          }}>
            <span>Q{current + 1}</span>
          </div>

          {/* 질문 텍스트 */}
          <p style={{
            fontSize: '1.05rem', fontWeight: 700, color: '#1C1917',
            lineHeight: 1.75, margin: 0,
          }}>
            {q.text}
          </p>
        </div>

        {/* 리커트 척도 선택 */}
        <div style={{
          background: 'rgba(255,255,255,0.9)',
          borderRadius: '1.4rem', padding: '1.4rem 1.2rem',
          boxShadow: '0 4px 20px rgba(200,160,255,0.1)',
          border: '1.5px solid rgba(255,255,255,0.9)',
          marginBottom: '1.2rem',
        }}>
          <div style={{
            fontSize: '0.8rem', color: '#A78BFA', fontWeight: 700,
            marginBottom: '1rem', textAlign: 'center',
          }}>
            얼마나 해당하나요?
          </div>

          {/* 5점 척도 버튼 */}
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            {LIKERT_OPTIONS.map((opt) => {
              const isActive = selected === opt.score
              const colors = ['#60A5FA', '#34D399', '#FBBF24', '#F472B6', '#A78BFA']
              const c = colors[opt.score - 1]
              return (
                <button
                  key={opt.score}
                  onClick={() => handleSelect(opt.score)}
                  style={{
                    flex: 1, padding: '0.7rem 0.2rem',
                    border: isActive ? `2px solid ${c}` : '1.5px solid #E5E7EB',
                    borderRadius: '0.9rem',
                    background: isActive ? `${c}22` : 'white',
                    cursor: 'pointer',
                    transition: 'all 0.18s',
                    display: 'flex', flexDirection: 'column',
                    alignItems: 'center', gap: '0.3rem',
                    transform: isActive ? 'scale(1.06)' : 'scale(1)',
                    boxShadow: isActive ? `0 3px 12px ${c}44` : 'none',
                  }}
                >
                  {/* 원형 숫자 */}
                  <div style={{
                    width: '32px', height: '32px',
                    borderRadius: '50%',
                    background: isActive ? c : '#F3F4F6',
                    color: isActive ? 'white' : '#9CA3AF',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '0.9rem', fontWeight: 800,
                    transition: 'all 0.18s',
                  }}>
                    {opt.score}
                  </div>
                  {/* 라벨 */}
                  <div style={{
                    fontSize: '0.62rem', fontWeight: 700,
                    color: isActive ? c : '#9CA3AF',
                    textAlign: 'center', lineHeight: 1.3, whiteSpace: 'pre-line',
                    transition: 'color 0.18s',
                  }}>
                    {opt.label}
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* 다음 버튼 */}
        <button
          onClick={handleNext}
          disabled={selected === null}
          style={{
            width: '100%', padding: '1rem',
            background: selected !== null
              ? 'linear-gradient(135deg, #7C3AED, #EC4899)'
              : '#E5E7EB',
            color: selected !== null ? 'white' : '#9CA3AF',
            border: 'none', borderRadius: '1rem',
            fontSize: '1rem', fontWeight: 800,
            cursor: selected !== null ? 'pointer' : 'not-allowed',
            transition: 'all 0.2s',
            boxShadow: selected !== null ? '0 4px 20px rgba(124,58,237,0.3)' : 'none',
            transform: selected !== null ? 'translateY(0)' : 'translateY(0)',
          }}
          onMouseEnter={e => {
            if (selected !== null) {
              e.currentTarget.style.transform = 'translateY(-2px)'
              e.currentTarget.style.boxShadow = '0 8px 25px rgba(124,58,237,0.4)'
            }
          }}
          onMouseLeave={e => {
            e.currentTarget.style.transform = 'translateY(0)'
            e.currentTarget.style.boxShadow = selected !== null ? '0 4px 20px rgba(124,58,237,0.3)' : 'none'
          }}
        >
          {isLast ? '결과 보기 🎉' : '다음 질문 →'}
        </button>

        {/* 진행 안내 */}
        <div style={{
          textAlign: 'center', marginTop: '1rem',
          color: '#C4B5FD', fontSize: '0.8rem',
        }}>
          {questions.length - current - 1}개 남았어요 · 솔직할수록 정확해요 💜
        </div>
      </div>
    </div>
  )
}
