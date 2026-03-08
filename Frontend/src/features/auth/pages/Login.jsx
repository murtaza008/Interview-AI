import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router'
import "../auth.form.scss"
import { useAuth } from '../hooks/useAuth'

const Login = () => {

    const { loading, handleLogin } = useAuth()
    const navigate = useNavigate()

    const [ email, setEmail ] = useState("")
    const [ password, setPassword ] = useState("")
    const [ error, setError ] = useState("")

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!email.trim() || !password.trim()) {
            setError("Please enter both email and password.")
            return
        }

        setError("")

        await handleLogin({ email, password })
        navigate('/')
    }

    if (loading) {
        return (
            <main className="auth-loading">
                <h1>Signing you in...</h1>
            </main>
        )
    }


    return (
        <main className="auth-page">
            <div className="form-container">
                <h1>Welcome back</h1>
                <p className="form-subtitle">Sign in to continue crafting your AI-powered interview strategy.</p>
                <form onSubmit={handleSubmit} className="auth-form">
                    <div className="input-group">
                        <label htmlFor="email">Email</label>
                        <input
                            value={email}
                            onChange={(e) => { setEmail(e.target.value) }}
                            type="email"
                            id="email"
                            name='email'
                            placeholder='Enter email address'
                            autoComplete="email"
                        />
                    </div>
                    <div className="input-group">
                        <label htmlFor="password">Password</label>
                        <input
                            value={password}
                            onChange={(e) => { setPassword(e.target.value) }}
                            type="password"
                            id="password"
                            name='password'
                            placeholder='Enter password'
                            autoComplete="current-password"
                        />
                    </div>
                    {error && <p className="auth-error">{error}</p>}
                    <button
                        className='button primary-button auth-submit'
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? "Signing in..." : "Login"}
                    </button>
                </form>
                <p className="auth-switch">
                    Don&apos;t have an account? <Link to={"/register"} >Create one</Link>
                </p>
            </div>
        </main>
    )
}

export default Login