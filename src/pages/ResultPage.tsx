import { useEffect, useRef, useState } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { ENNEAGRAM_RESULTS } from '../data/mockData'

type ResultData = typeof ENNEAGRAM_RESULTS[keyof typeof ENNEAGRAM_RESULTS]

export default function ResultPage() {
  const { testId } = useParams<{ testId: string }>()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()

  const typeNum = parseInt(searchParams.get('type') || '2') as keyof typeof ENNEAGRAM_RESULTS
  const result: ResultData = ENNEAGRAM_RESULTS[typeNum] ?? ENNEAGRAM_RESULTS[2]

  const [showContent, setShowContent] = useState(false)
  const [statsVisible, setStatsVisible] = useState(false)
  const statsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const t = setTimeout(() => setShowContent(true), 100)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (!statsRef.current) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) setStatsVisible(true)
    }, { threshold: 0.3 })
    obs.observe(statsRef.current)
    return () => obs.disconnect()
  }, [showContent])

  const cardBg = result.bgGradient

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(160deg, #FFF9F0 0%, #FFF0F8 50%, #F5EEFF 100%)',
      fontFamily: "'Noto Sans KR', sans-serif",
      paddingBottom: '4rem',
    }}>

      {/* ── 헤더 ── */}
      <div style={{
        maxWidth: '720px', margin: '0 auto',
        padding: '1.5rem 1rem 0',
        display: 'flex', alignItems: 'center', gap: '0.8rem',
      }}>
        <button
          onClick={() => navigate('/select')}
          style={{
            background: 'rgba(255,255,255,0.8)', border: '1.5px solid #E9D5FF',
            borderRadius: '0.7rem', padding: '0.5rem 0.9rem',
            cursor: 'pointer', fontSize: '1rem', color: '#7C3AED',
          }}
        >
          ←
        </button>
        <div>
          <div style={{ fontSize: '0.75rem', color: '#A78BFA', fontWeight: 700 }}>
            SELF MAP · 에니어그램
          </div>
          <div style={{ fontSize: '1.1rem', fontWeight: 900, color: '#3B0764' }}>
            나의 결과 카드
          </div>
        </div>
        <button
          onClick={() => navigate('/select')}
          style={{
            marginLeft: 'auto',
            background: 'linear-gradient(135deg, #7C3AED, #EC4899)',
            color: 'white', border: 'none', borderRadius: '0.8rem',
            padding: '0.5rem 1rem', fontSize: '0.8rem', fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          다른 진단 보기
        </button>
      </div>

      <div style={{
        maxWidth: '720px', margin: '1.5rem auto 0', padding: '0 1rem',
        opacity: showContent ? 1 : 0,
        transform: showContent ? 'translateY(0)' : 'translateY(20px)',
        transition: 'all 0.5s cubic-bezier(0.34,1.56,0.64,1)',
      }}>

        {/* ═══════════════════════════════════════
            메인 결과 카드 (레퍼런스 이미지 스타일)
        ═══════════════════════════════════════ */}
        <div style={{
          background: cardBg,
          borderRadius: '2rem',
          padding: '2rem 1.5rem',
          marginBottom: '1.2rem',
          boxShadow: `0 8px 40px ${result.color}22`,
          border: `1.5px solid ${result.color}33`,
          position: 'relative', overflow: 'hidden',
        }}>
          {/* 배경 장식 */}
          <div style={{
            position: 'absolute', top: '-30px', right: '-30px',
            width: '180px', height: '180px', borderRadius: '50%',
            background: `${result.color}11`,
            pointerEvents: 'none',
          }} />
          <div style={{
            position: 'absolute', bottom: '-20px', left: '-20px',
            width: '120px', height: '120px', borderRadius: '50%',
            background: `${result.color}0A`,
            pointerEvents: 'none',
          }} />

          {/* 부제목 */}
          <div style={{ textAlign: 'center', marginBottom: '0.6rem' }}>
            <span style={{ fontSize: '0.9rem', color: '#78716C', fontWeight: 500 }}>
              당신의 성격 타입은...
            </span>
          </div>

          {/* 3열 레이아웃: 유형정보 | 캐릭터 | 대표성향 */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.4fr 1fr',
            gap: '1rem',
            alignItems: 'start',
            marginBottom: '1.5rem',
          }}>
            {/* 왼쪽: 나의 유형 */}
            <div style={{
              background: 'rgba(255,255,255,0.75)',
              borderRadius: '1.2rem', padding: '1rem 0.8rem',
              backdropFilter: 'blur(4px)',
            }}>
              <div style={{ fontSize: '0.72rem', color: '#9CA3AF', fontWeight: 700, marginBottom: '0.5rem' }}>
                나의 유형
              </div>
              <div style={{
                fontSize: '1.4rem', fontWeight: 900, color: result.color,
                marginBottom: '0.2rem',
              }}>
                Type {result.type}
              </div>
              <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#1C1917', marginBottom: '0.6rem' }}>
                {result.name}
              </div>
              <div style={{ fontSize: '0.7rem', color: '#78716C', marginBottom: '0.8rem' }}>
                {result.rpgClass}
              </div>
              {/* 태그들 */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                {result.tags.map((tag, i) => (
                  <span key={i} style={{
                    fontSize: '0.65rem', fontWeight: 700, color: result.tagColor,
                  }}>{tag}</span>
                ))}
              </div>
            </div>

            {/* 가운데: 동물 캐릭터 */}
            <div style={{ textAlign: 'center' }}>
              {/* 캐릭터 타이틀 */}
              <h2 style={{
                fontSize: '1.4rem', fontWeight: 900,
                color: '#1C1917', margin: '0 0 0.8rem',
                lineHeight: 1.2,
              }}>
                <span style={{ fontSize: '0.85rem', color: '#9CA3AF', fontWeight: 500, display: 'block', marginBottom: '0.3rem' }}>
                  당신은
                </span>
                {result.animalName}!
              </h2>

              {/* 동물 이모지 (큰 원형 배경) */}
              <div style={{
                width: '130px', height: '130px',
                background: `radial-gradient(circle, white 60%, ${result.color}22 100%)`,
                borderRadius: '50%', margin: '0 auto 0.8rem',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '5rem',
                boxShadow: `0 6px 30px ${result.color}33, inset 0 2px 10px rgba(255,255,255,0.8)`,
                animation: 'float 3s ease-in-out infinite',
                position: 'relative',
              }}>
                {result.animal}
                {/* 반짝이 */}
                {['✨', '💫', '⭐'].map((s, i) => (
                  <span key={i} style={{
                    position: 'absolute',
                    fontSize: '0.9rem',
                    top: i === 0 ? '-5px' : i === 1 ? '10px' : 'auto',
                    bottom: i === 2 ? '-5px' : 'auto',
                    left: i === 0 ? '10px' : i === 2 ? '5px' : 'auto',
                    right: i === 1 ? '-5px' : 'auto',
                    animation: `bounce-in 0.5s ease both`,
                    animationDelay: `${0.8 + i * 0.2}s`,
                  }}>{s}</span>
                ))}
              </div>

              {/* RPG 클래스 배지 */}
              <div style={{
                display: 'inline-block',
                background: result.color, color: 'white',
                borderRadius: '2rem', padding: '0.3rem 1rem',
                fontSize: '0.75rem', fontWeight: 800,
                boxShadow: `0 3px 12px ${result.color}55`,
              }}>
                {result.rpgClass}
              </div>
            </div>

            {/* 오른쪽: 대표 성향 */}
            <div style={{
              background: 'rgba(255,255,255,0.75)',
              borderRadius: '1.2rem', padding: '1rem 0.8rem',
              backdropFilter: 'blur(4px)',
            }}>
              <div style={{ fontSize: '0.72rem', color: '#9CA3AF', fontWeight: 700, marginBottom: '0.7rem' }}>
                대표 성향
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                {result.strengths.slice(0, 3).map((s, i) => {
                  const icons = ['💜', '⭐', '🌿']
                  return (
                    <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.4rem' }}>
                      <span style={{ fontSize: '0.85rem', flexShrink: 0 }}>{icons[i]}</span>
                      <span style={{ fontSize: '0.72rem', color: '#374151', lineHeight: 1.5 }}>{s}</span>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          {/* 한마디 요약 */}
          <div style={{
            background: 'rgba(255,255,255,0.8)',
            borderRadius: '1.2rem', padding: '1.2rem 1.4rem',
            textAlign: 'center',
            backdropFilter: 'blur(4px)',
          }}>
            <div style={{ fontSize: '0.8rem', color: '#9CA3AF', fontWeight: 700, marginBottom: '0.5rem' }}>
              나를 한마디로 표현하면?
            </div>
            <blockquote style={{
              margin: 0,
              fontSize: '1rem', fontWeight: 800, color: '#1C1917',
              lineHeight: 1.7, whiteSpace: 'pre-line',
            }}>
              {result.quote}
            </blockquote>
          </div>
        </div>

        {/* ─────────────────────────────────────────
            하단 3열: 능력치 | 잘맞는유형 | 오늘의메시지
        ───────────────────────────────────────── */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.1fr 1fr 0.9fr',
          gap: '1rem',
          marginBottom: '1.2rem',
        }}>

          {/* 나의 성향 분석 (능력치 바) */}
          <div ref={statsRef} style={{
            background: 'rgba(255,255,255,0.92)',
            borderRadius: '1.4rem', padding: '1.2rem',
            boxShadow: '0 4px 20px rgba(200,160,255,0.1)',
            border: '1.5px solid rgba(255,255,255,0.9)',
          }}>
            <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#3B0764', marginBottom: '1rem' }}>
              나의 성향 분석
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              {result.stats.map((stat, i) => (
                <div key={i}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#374151', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                      <span>{stat.emoji}</span>
                      <span>{stat.label}</span>
                    </span>
                    <span style={{ fontSize: '0.72rem', fontWeight: 800, color: stat.color }}>
                      {stat.value}%
                    </span>
                  </div>
                  <div style={{
                    background: '#F3F4F6', borderRadius: '1rem', height: '8px', overflow: 'hidden',
                  }}>
                    <div style={{
                      height: '100%',
                      width: statsVisible ? `${stat.value}%` : '0%',
                      background: `linear-gradient(90deg, ${stat.color}88, ${stat.color})`,
                      borderRadius: '1rem',
                      transition: `width 0.8s cubic-bezier(0.34,1.2,0.64,1)`,
                      transitionDelay: `${i * 0.12}s`,
                    }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 나와 잘 맞는 유형 */}
          <div style={{
            background: 'rgba(255,255,255,0.92)',
            borderRadius: '1.4rem', padding: '1.2rem',
            boxShadow: '0 4px 20px rgba(200,160,255,0.1)',
            border: '1.5px solid rgba(255,255,255,0.9)',
          }}>
            <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#3B0764', marginBottom: '1rem' }}>
              나와 잘 맞는 유형
            </div>
            <div style={{
              display: 'flex', justifyContent: 'space-around', alignItems: 'flex-end',
              gap: '0.5rem', padding: '0.5rem 0',
            }}>
              {result.bestMatch.map((m, i) => (
                <div key={i} style={{ textAlign: 'center' }}>
                  <div style={{
                    width: '52px', height: '52px',
                    background: 'linear-gradient(135deg, #F5EEFF, #FFF0F8)',
                    borderRadius: '50%', margin: '0 auto 0.4rem',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.8rem',
                    boxShadow: '0 3px 12px rgba(200,160,255,0.2)',
                    animation: `bounce-in 0.5s cubic-bezier(0.34,1.56,0.64,1) both`,
                    animationDelay: `${0.6 + i * 0.15}s`,
                  }}>
                    {m.animal}
                  </div>
                  <div style={{ fontSize: '0.65rem', fontWeight: 700, color: '#374151' }}>
                    Type {m.type}
                  </div>
                  <div style={{ fontSize: '0.6rem', color: '#6B7280' }}>{m.name}</div>
                  <div style={{ fontSize: '0.58rem', color: '#9CA3AF' }}>{m.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* 오늘의 메시지 */}
          <div style={{
            background: 'rgba(255,255,255,0.92)',
            borderRadius: '1.4rem', padding: '1.2rem',
            boxShadow: '0 4px 20px rgba(200,160,255,0.1)',
            border: '1.5px solid rgba(255,255,255,0.9)',
            display: 'flex', flexDirection: 'column',
          }}>
            <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#3B0764', marginBottom: '0.8rem' }}>
              오늘의 {result.animalName?.split(' ')[1] ?? result.name} 한마디
            </div>

            {/* 말풍선 */}
            <div style={{
              flex: 1,
              background: 'linear-gradient(135deg, #F5EEFF, #FFF0F8)',
              borderRadius: '1rem 1rem 1rem 0.2rem',
              padding: '0.9rem',
              marginBottom: '0.8rem',
              position: 'relative',
            }}>
              <p style={{
                margin: 0, fontSize: '0.76rem', fontWeight: 600,
                color: '#374151', lineHeight: 1.7,
              }}>
                {result.todayMessage}
              </p>
            </div>

            {/* 작은 캐릭터 */}
            <div style={{ textAlign: 'right', fontSize: '1.8rem' }}>
              {result.animal}
            </div>
          </div>
        </div>

        {/* ─────────────────────────────────────────
            강점 · 성장 포인트 · 추천 활동
        ───────────────────────────────────────── */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '1rem', marginBottom: '1.2rem',
        }}>

          {/* 강점 */}
          <div style={{
            background: 'rgba(255,255,255,0.92)',
            borderRadius: '1.4rem', padding: '1.2rem',
            boxShadow: '0 4px 16px rgba(200,160,255,0.08)',
            border: '1.5px solid rgba(255,255,255,0.9)',
          }}>
            <div style={{
              fontSize: '0.78rem', fontWeight: 800, color: '#3B0764',
              marginBottom: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.4rem',
            }}>
              <span>강점</span>
              <span style={{ fontSize: '0.9rem' }}>🐾</span>
            </div>
            <ul style={{ margin: 0, paddingLeft: '1rem' }}>
              {result.strengths.map((s, i) => (
                <li key={i} style={{
                  fontSize: '0.78rem', color: '#374151', lineHeight: 1.7,
                  marginBottom: '0.2rem',
                }}>
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* 성장 포인트 */}
          <div style={{
            background: 'rgba(255,255,255,0.92)',
            borderRadius: '1.4rem', padding: '1.2rem',
            boxShadow: '0 4px 16px rgba(200,160,255,0.08)',
            border: '1.5px solid rgba(255,255,255,0.9)',
          }}>
            <div style={{
              fontSize: '0.78rem', fontWeight: 800, color: '#3B0764',
              marginBottom: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.4rem',
            }}>
              <span>성장 포인트</span>
              <span style={{ fontSize: '0.9rem' }}>🌱</span>
            </div>
            <ul style={{ margin: 0, paddingLeft: '1rem' }}>
              {result.growthPoints.map((g, i) => (
                <li key={i} style={{
                  fontSize: '0.78rem', color: '#374151', lineHeight: 1.7,
                  marginBottom: '0.2rem',
                }}>
                  {g}
                </li>
              ))}
            </ul>
          </div>

          {/* 추천 활동 */}
          <div style={{
            background: 'rgba(255,255,255,0.92)',
            borderRadius: '1.4rem', padding: '1.2rem',
            boxShadow: '0 4px 16px rgba(200,160,255,0.08)',
            border: '1.5px solid rgba(255,255,255,0.9)',
          }}>
            <div style={{
              fontSize: '0.78rem', fontWeight: 800, color: '#3B0764',
              marginBottom: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.4rem',
            }}>
              <span>추천하는 활동</span>
              <span style={{ fontSize: '0.9rem' }}>✨</span>
            </div>
            <ul style={{ margin: 0, paddingLeft: '1rem' }}>
              {result.recommendActivity.map((a, i) => (
                <li key={i} style={{
                  fontSize: '0.78rem', color: '#374151', lineHeight: 1.7,
                  marginBottom: '0.2rem',
                }}>
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ─────────────────────────────────────────
            핵심 욕망 & 두려움
        ───────────────────────────────────────── */}
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr',
          gap: '1rem', marginBottom: '1.5rem',
        }}>
          <div style={{
            background: 'rgba(255,255,255,0.92)',
            borderRadius: '1.4rem', padding: '1.2rem',
            boxShadow: '0 4px 16px rgba(200,160,255,0.08)',
            border: `1.5px solid ${result.color}22`,
          }}>
            <div style={{ fontSize: '0.72rem', color: '#9CA3AF', fontWeight: 700, marginBottom: '0.4rem' }}>
              💜 핵심 욕망
            </div>
            <p style={{ margin: 0, fontSize: '0.85rem', fontWeight: 700, color: '#1C1917', lineHeight: 1.6 }}>
              {result.coreDesire}
            </p>
          </div>
          <div style={{
            background: 'rgba(255,255,255,0.92)',
            borderRadius: '1.4rem', padding: '1.2rem',
            boxShadow: '0 4px 16px rgba(200,160,255,0.08)',
            border: '1.5px solid rgba(255,255,255,0.9)',
          }}>
            <div style={{ fontSize: '0.72rem', color: '#9CA3AF', fontWeight: 700, marginBottom: '0.4rem' }}>
              🌫️ 핵심 두려움
            </div>
            <p style={{ margin: 0, fontSize: '0.85rem', fontWeight: 700, color: '#1C1917', lineHeight: 1.6 }}>
              {result.coreFear}
            </p>
          </div>
        </div>

        {/* ─────────────────────────────────────────
            다른 타입 미리보기 (데모용)
        ───────────────────────────────────────── */}
        <div style={{
          background: 'rgba(255,255,255,0.85)',
          borderRadius: '1.4rem', padding: '1.4rem',
          boxShadow: '0 4px 16px rgba(200,160,255,0.1)',
          border: '1.5px solid rgba(255,255,255,0.9)',
          marginBottom: '1.2rem',
        }}>
          <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#3B0764', marginBottom: '1rem', textAlign: 'center' }}>
            🔮 다른 에니어그램 타입 보기
          </div>
          <div style={{
            display: 'flex', gap: '0.5rem', justifyContent: 'center', flexWrap: 'wrap',
          }}>
            {(Object.values(ENNEAGRAM_RESULTS) as ResultData[]).map((r) => {
              const isActive = r.type === result.type
              return (
                <button
                  key={r.type}
                  onClick={() => navigate(`/result/${testId}?type=${r.type}`)}
                  style={{
                    display: 'flex', flexDirection: 'column', alignItems: 'center',
                    gap: '0.2rem', padding: '0.5rem 0.7rem',
                    background: isActive ? result.color : '#F9FAFB',
                    border: isActive ? `2px solid ${result.color}` : '1.5px solid #E5E7EB',
                    borderRadius: '0.9rem', cursor: 'pointer',
                    transition: 'all 0.18s',
                    transform: isActive ? 'scale(1.08)' : 'scale(1)',
                  }}
                  onMouseEnter={e => {
                    if (!isActive) e.currentTarget.style.background = '#F5EEFF'
                  }}
                  onMouseLeave={e => {
                    if (!isActive) e.currentTarget.style.background = '#F9FAFB'
                  }}
                >
                  <span style={{ fontSize: '1.3rem' }}>{r.animal}</span>
                  <span style={{
                    fontSize: '0.6rem', fontWeight: 700,
                    color: isActive ? 'white' : '#6B7280',
                  }}>
                    {r.name}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* ─────────────────────────────────────────
            CTA 버튼
        ───────────────────────────────────────── */}
        <div style={{ display: 'flex', gap: '0.8rem' }}>
          <button
            onClick={() => navigate('/select')}
            style={{
              flex: 1, padding: '1rem',
              background: 'white', color: '#7C3AED',
              border: '2px solid #7C3AED', borderRadius: '1rem',
              fontSize: '0.95rem', fontWeight: 800, cursor: 'pointer',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = '#F5EEFF'}
            onMouseLeave={e => e.currentTarget.style.background = 'white'}
          >
            다른 진단 하기 🗺️
          </button>
          <button
            onClick={() => navigate(`/question/${testId}`)}
            style={{
              flex: 1, padding: '1rem',
              background: 'linear-gradient(135deg, #7C3AED, #EC4899)',
              color: 'white', border: 'none', borderRadius: '1rem',
              fontSize: '0.95rem', fontWeight: 800, cursor: 'pointer',
              boxShadow: '0 4px 20px rgba(124,58,237,0.3)',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-2px)'
              e.currentTarget.style.boxShadow = '0 8px 25px rgba(124,58,237,0.4)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = '0 4px 20px rgba(124,58,237,0.3)'
            }}
          >
            다시 테스트 하기 🔄
          </button>
        </div>
      </div>
    </div>
  )
}
