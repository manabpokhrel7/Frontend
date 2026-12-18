import { useState } from 'react';
import axios from 'axios';




export default function Auth() {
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
        } catch (error: any) {
            setError({message: error.response?.data?.message});
            // setLogin({email: '', password: ''});
        }
    }
    return (
            <div>
                <h1>Register</h1>
                <form onSubmit={handleRegister}>
                    <input type="name" name="name" placeholder="Name" id="name" value={register.name} required onChange={onChangeRegister} />
                    <input type="email" name="email" placeholder="Email" id="email" value={register.email} required onChange={onChangeRegister} />
                    <input type="password" name="password" placeholder="Password" id="password" value={register.password} required onChange={onChangeRegister} />
                    <button type="submit">Register</button>
                </form>
                <h1>Login</h1>
                <form onSubmit={handleLogin}>
                    <input type="email" name="email" placeholder="Email" id="email" value={login.email} required onChange={onChangeLogin} />
                    <input type="password" name="password" placeholder="Password" id="password" value={login.password} required onChange={onChangeLogin} />
                    <button type="submit">Login</button>
                </form>
                <h1>Login </h1>
                {error.message && <p>{error.message}</p>}
            </div>
        )
}