import { useEffect, useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useBrass } from '../store'

export default function VerifyEmailPage() {
  const navigate = useNavigate()
  const { verifyToken, resendVerification } = useBrass()
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token')
  const ran = useRef(false)

  const [status, setStatus] = useState<'pending' | 'success' | 'error'>(token ? 'pending' : 'error')
  const [message, setMessage] = useState(token ? '' : '유효하지 않은 인증 링크입니다.')
  const [expired, setExpired] = useState(false)
  const [email, setEmail] = useState('')
  const [pw, setPw] = useState('')
  const [resendErr, setResendErr] = useState('')
  const [resent, setResent] = useState(false)

  useEffect(() => {
    if (!token || ran.current) return
    ran.current = true
    verifyToken(token)
      .then(() => {
        setStatus('success')
        setMessage('이메일 인증이 완료되었습니다. 이제 로그인할 수 있습니다.')
      })
      .catch((e) => {
        const msg = (e as Error).message || '인증에 실패했습니다. 링크가 만료되었거나 유효하지 않습니다.'
        setStatus('error')
        setMessage(msg)
        setExpired(msg.includes('만료'))
      })
  }, [token, verifyToken])

  const doResend = async () => {
    setResendErr('')
    setResent(false)
    try {
      await resendVerification(email.trim(), pw)
      setResent(true)
    } catch (e) {
      setResendErr((e as Error).message)
    }
  }

  return (
    <section>
      <div className="authpg" style={{ textAlign: 'center' }}>
        <h1 className="atitle">이메일 인증</h1>
        {status === 'pending' && <p className="mnote">인증 처리 중입니다…</p>}
        {status === 'success' && <p className="aok">{message}</p>}
        {status === 'error' && <p className="aerr">{message}</p>}
        {status === 'error' && expired && (
          <div style={{ textAlign: 'left', marginTop: 18 }}>
            <p className="mnote" style={{ textAlign: 'center' }}>
              인증 메일을 다시 받으려면 이메일과 비밀번호를 입력해 주세요.
            </p>
            <div className="mfield">
              <input placeholder="이메일" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className="mfield">
              <input type="password" placeholder="비밀번호" value={pw} onChange={(e) => setPw(e.target.value)} />
            </div>
            {resendErr && <p className="aerr">{resendErr}</p>}
            {resent && <p className="aok">인증 메일을 다시 보냈습니다.</p>}
            <button className="moreb" style={{ margin: '0 0 14px' }} onClick={doResend}>
              인증 메일 재발송
            </button>
          </div>
        )}
        <button className="bigbtn w100 bbox" style={{ marginTop: 18 }} onClick={() => navigate('/login')}>
          로그인 페이지로 이동
        </button>
      </div>
    </section>
  )
}
