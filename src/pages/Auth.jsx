import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Eye, EyeOff, LockKeyhole, UserRound } from 'lucide-react'
import { useApp } from '../context/AppContext'
import BrandWordmark from '../components/BrandWordmark'

export default function Auth() {
  const { users, login, switchUser } = useApp()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const submit = (event) => {
    event.preventDefault()
    if (!username.trim()) {
      setError('Enter your username.')
      return
    }
    if (!password) {
      setError('Enter your password.')
      return
    }
    if (!login(username)) {
      setError('Username not found. Use an account shown below.')
      return
    }
    navigate('/', { replace: true })
  }
  return (
    <main className="auth-page">
      <section className="auth-art">
        <div className="auth-art-top"><Link className="brand" to="/" aria-label="Refresh, ReSwap home"><BrandWordmark /></Link></div>
        <div className="auth-art-copy"><span className="eyebrow">Community wardrobe</span><h1>Style moves<br /><em>better together.</em></h1><p>Buy, swap, and share unused fashion in a safer, lighter way.</p></div>
      </section>
      <section className="auth-form-wrap">
        <form className="auth-form" onSubmit={submit}>
          <div className="auth-heading">
            <span className="eyebrow">Welcome back</span>
            <h2>Sign in to ReSwap</h2>
            <p>Continue to your fashion marketplace.</p>
          </div>
          <label>Username
            <div className="auth-input"><UserRound size={18} /><input required autoComplete="username" value={username} onChange={(e) => { setUsername(e.target.value); setError('') }} placeholder="Enter your username" /></div>
          </label>
          <label>Password
            <div className="auth-input"><LockKeyhole size={18} /><input required autoComplete="current-password" type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => { setPassword(e.target.value); setError('') }} placeholder="Enter your password" /><button type="button" onClick={() => setShowPassword(!showPassword)} aria-label="Toggle password visibility">{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button></div>
          </label>
          {error && <p className="form-error auth-error">{error}</p>}
          <button className="btn primary full auth-submit" type="submit">Sign in <ArrowRight size={17} /></button>
          <div className="demo-divider"><span>Or continue as a demo account</span></div>
          <div className="demo-accounts">
            {users.map((user) => (
              <button type="button" key={user.id} onClick={() => { switchUser(user.id); navigate('/', { replace: true }) }}>
                <img src={user.avatar} alt="" />
                <span><strong>{user.name}</strong><small>{user.category}</small></span>
                <ArrowRight size={16} />
              </button>
            ))}
          </div>
          <p className="auth-disclaimer">Local demo only. Any password is accepted and is never saved. Demo usernames include konduri pranathi.</p>
        </form>
      </section>
    </main>
  )
}
