import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router'
import { useAuth } from '../hooks/useAuth'

const Register = () => {

    const navigate = useNavigate()
    const [ username, setUsername ] = useState("")
    const [ email, setEmail ] = useState("")
    const [ password, setPassword ] = useState("")
    const [ error, setError ] = useState("")

    const { loading, handleRegister } = useAuth()
    
    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!username.trim() || !email.trim() || !password.trim()) {
            setError("Please fill in username, email, and password.")
            return
        }

        setError("")

        await handleRegister({ username, email, password })
        navigate("/")
    }

    if (loading) {
        return (
            <main className="auth-loading">
                <h1>Creating your account...</h1>
            </main>
        )
    }

    return (
        <main className="auth-page">
            <div className="form-container">
                <h1>Create your account</h1>
                <p className="form-subtitle">Sign up in seconds and start generating tailored interview prep plans.</p>

                <form onSubmit={handleSubmit} className="auth-form">

                    <div className="input-group">
                        <label htmlFor="username">Username</label>
                        <input
                            value={username}
                            onChange={(e) => { setUsername(e.target.value) }}
                            type="text"
                            id="username"
                            name='username'
                            placeholder='Enter username'
                            autoComplete="username"
                        />
                    </div>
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
                            autoComplete="new-password"
                        />
                    </div>

                    {error && <p className="auth-error">{error}</p>}

                    <button
                        className='button primary-button auth-submit'
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? "Creating account..." : "Register"}
                    </button>

                </form>

                <p className="auth-switch">
                    Already have an account? <Link to={"/login"} >Log in</Link>
                </p>
            </div>
        </main>
    )
}

export default Register