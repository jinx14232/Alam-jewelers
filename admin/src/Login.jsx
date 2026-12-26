
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import Loader from '../../shared/Loader';
import { toast } from '../../shared/notify';
import { useSettings } from '../../shared/SettingConext';

export default function Login() {

    const { settings, loadingSettings, settingError } = useSettings()
    const { login } = useAuth()
    const navigate = useNavigate()

    const [showPassword, setShowPassword] = React.useState(false);

    const [loading, setLoading] = React.useState(false);
    const [error, setError] = React.useState('');

    async function handleSubmit(e) {
        e.preventDefault()

        const formData = new FormData(e.currentTarget)

        const password = formData.get('password')
        const phone = formData.get('phone')

        setError('')
        setLoading(true)

        try {
            const result = await login(phone, password)
            toast(result.message, result.success ? 'success' : 'warning')

            if (result.success) //to dashboard
                navigate('/', { replace: true })
            else
                setError(result.message)

        } catch (err) {
            setError(err.message || 'Unable to login. Please try again.');
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="login-page">
            {(loading && <Loader variant='screen' message='Trying logging in...' />) ||
                (loadingSettings && <Loader variant='screen' message='Loading Settings...' />)
            }
            <section className="login-brand">
                <div className="brand-content">

                    <div className="logo">
                        <img src="/logo.png" alt="logo" className='login-logo' />
                        <h2>ALAM</h2>
                        <span>JEWELERS</span>
                    </div>

                    <p className="brand-tagline">
                        The Name of Trust
                    </p>

                </div>

                <div className="brand-footer">
                    <p>{settingError || settings.address}</p>
                    <span>© {new Date().getFullYear()} {settingError || settings.business_name}</span>
                </div>
            </section>

            <section className="login-content">

                <div className="login-form-wrapper">

                    <div className="login-heading">
                        <span className="login-eyebrow">ADMINISTRATION</span>
                        <h2>Welcome back</h2>
                        <p>Sign in to manage your store.</p>
                    </div>

                    <form onSubmit={handleSubmit}>

                        <div className="form-field login-field">
                            <label htmlFor="phone">Phone number</label>

                            <input
                                id="phone"
                                name='phone'
                                type="tel"
                                placeholder="03XX XXXXXXX"
                                required
                            />
                        </div>

                        <div className="form-field login-field">
                            <label htmlFor="password">Password</label>

                            <div className="password-input">
                                <input
                                    id="password"
                                    name='password'
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder="Enter your password"
                                    required
                                />

                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() => setShowPassword(prev => !prev)}
                                >
                                    {showPassword ? 'Hide' : 'Show'}
                                </button>
                            </div>
                        </div>

                        {error && (
                            <p className="login-error">{error}</p>
                        )}

                        <button
                            type="submit"
                            className="btn filled login-submit"
                            disabled={loading}
                        >
                            {loading ? 'Signing in...' : 'Sign in'}
                        </button>

                    </form>

                    <p className="login-note">
                        Authorized personnel only.
                    </p>

                </div>

            </section>

        </main>
    );
}
