import { useState } from 'react';
import axios from 'axios';

export default function Auth({onAuthChange}: {onAuthChange: () => void}) {
    
    interface Register {
        name: string;
        email: string;
        password: string;
    }
    interface Error {
        message: string;
    }
    interface Login {
        email: string;
        password: string;
    }


    const [register, setRegister] = useState<Register>({name: '', email: '', password: ''});
    const [login, setLogin] = useState<Login>({email: '', password: ''});
    const [error, setError] = useState<Error>({message: ''});
    const onChangeRegister = (e: React.ChangeEvent<HTMLInputElement>) => {
        setRegister({...register, [e.target.name]: e.target.value});
    }
    const onChangeLogin = (e: React.ChangeEvent<HTMLInputElement>) => {
        setLogin({...login, [e.target.name]: e.target.value});
    }
    const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
        try {
            e.preventDefault();
            const res = await axios.post('http://localhost:8000/api/register', register);
            console.log(res);
            onAuthChange();
        } catch (error: any) {
            setError({message: error.response?.data?.message});
            setRegister({name: '', email: '', password: ''});
        }
    }
    const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
        try {
            e.preventDefault();
            const res = await axios.post('http://localhost:8000/api/login', login);
            console.log(res);
            onAuthChange();
        } catch (error: any) {
            setError({message: error.response?.data?.message});
            // setLogin({email: '', password: ''});
        }
    }

    // logout
    const handleLogout = async () => {
        try {
            const res = await axios.get('http://localhost:8000/api/logout');
            console.log(res);
            onAuthChange();
        } catch (error: any) {
            setError({message: error.response?.data?.message});
        }
    }
    
    return (
        <section className="panel auth-panel">
            <div className="auth-brand">
                <div className="auth-brand-mark">
                    <span className="brand-orb" aria-hidden="true" />
                    <div>
                        <h1>User Desk</h1>
                        <p>Sign in to manage the roster.</p>
                    </div>
                </div>
            </div>

            <div className="auth-grid">
                <div className="auth-block">
                    <h2>Register</h2>
                    <form className="auth-form" onSubmit={handleRegister}>
                        <div className="form-group">
                            <label htmlFor="register-name">Name</label>
                            <input
                                type="text"
                                name="name"
                                placeholder="Your name"
                                id="register-name"
                                value={register.name}
                                required
                                onChange={onChangeRegister}
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="register-email">Email</label>
                            <input
                                type="email"
                                name="email"
                                placeholder="you@example.com"
                                id="register-email"
                                value={register.email}
                                required
                                onChange={onChangeRegister}
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="register-password">Password</label>
                            <input
                                type="password"
                                name="password"
                                placeholder="Create a password"
                                id="register-password"
                                value={register.password}
                                required
                                onChange={onChangeRegister}
                            />
                        </div>
                        <button type="submit" className="btn btn-primary">Register</button>
                    </form>
                </div>

                <div className="auth-block">
                    <h2>Login</h2>
                    <form className="auth-form" onSubmit={handleLogin}>
                        <div className="form-group">
                            <label htmlFor="login-email">Email</label>
                            <input
                                type="email"
                                name="email"
                                placeholder="you@example.com"
                                id="login-email"
                                value={login.email}
                                required
                                onChange={onChangeLogin}
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="login-password">Password</label>
                            <input
                                type="password"
                                name="password"
                                placeholder="Your password"
                                id="login-password"
                                value={login.password}
                                required
                                onChange={onChangeLogin}
                            />
                        </div>
                        <button type="submit" className="btn btn-primary">Login</button>
                    </form>
                </div>
            </div>

            <div className="auth-session">
                {error.message ? <p className="auth-error">{error.message}</p> : <p className="field-hint">Session ready when you are.</p>}
                <button type="button" className="btn btn-ghost" onClick={handleLogout}>Logout</button>
            </div>
        </section>
    )
}
