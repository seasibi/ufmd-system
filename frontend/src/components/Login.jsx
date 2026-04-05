import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext.jsx';
import { useNavigate } from 'react-router-dom';
import LoginHeader from './LoginHeader.jsx';
import Footer from './layout/Footer.jsx';
import styles from './Login.module.css';
import cepmo from '../assets/cepmo-logo.png';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const result = await login(formData.email, formData.password);

      if (result.success) {
        navigate('/dashboard');
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError('An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles['login-page']}>
      {/* Header */}
      <LoginHeader />

      {/* Main Content */}
      <main className={styles['login-page__main']}>
        {/* Left Side - Background */}
        <div className={styles['login-page__left']}>
          <div className={styles['login-page__background']}></div>
            <div className={styles['carousel-container']}> 
              <div className={styles['carousel-track']}>
                <div className={styles['carousel-slide']}>
                  <div className={styles['carousel-content']}>
                    <img src={cepmo} alt="CEPMO" style={{ maxWidth: '150px', margin: '0 auto', paddingBottom: '20px' }} />
                    <h2 className={styles['carousel-title']}>VISION</h2>
                    <p className={styles['carousel-text']}>
                      A sustainable city with a community enjoying the full benefits of environmental services
                    </p>
                  </div>
                </div>
                <div className={styles['carousel-slide']}>
                  <div className={styles['carousel-content']}>
                    <img src={cepmo} alt="CEPMO" style={{ maxWidth: '150px', margin: '0 auto', paddingBottom: '20px' }} />
                    <h2 className={styles['carousel-title']}>MISSION</h2>
                    <p className={styles['carousel-text']}>
                      Ensure a healthy and well-balanced environment through the effective implementation of responsive and progressive environmental programs
                    </p>
                  </div>
                </div>
              </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className={styles['login-page__right']}>
          <div className={styles['login-card']}>
            <div className={styles['login-card__header']}>
              <h1 className={styles['login-card__title']}>
                Welcome to ROOTS!
              </h1>
              <p className={styles['login-card__description']}>
                Registry of Operations & Tree Stewardship
              </p>
            </div>

            <form className={styles['login-form']} onSubmit={handleSubmit}>
              <label className={styles['login-field']}>
                <span className={styles['login-field__label']}>Email</span>
                <input
                  className={styles['login-field__input']}
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                />
              </label>

              <label className={styles['login-field']}>
                <span className={styles['login-field__label']}>Password</span>
                <input
                  className={styles['login-field__input']}
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="current-password"
                  required
                />
              </label>

              {error ? <div className={styles['login-error']}>{error}</div> : null}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-green-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors duration-200 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center"
                style={{
                  backgroundColor: loading ? '#9ca3af' : '#16a34a',
                }}
              >
                {loading ? (
                  <svg 
                    className="animate-spin h-5 w-5 mr-2" 
                    xmlns="http://www.w3.org/2000/svg" 
                    fill="none" 
                    viewBox="0 0 24 24"
                  >
                    <circle 
                      className="opacity-25" 
                      cx="12" 
                      cy="12" 
                      r="10" 
                      stroke="currentColor" 
                      strokeWidth="4"
                    ></circle>
                    <path 
                      className="opacity-75" 
                      fill="currentColor" 
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                ) : null}
                {loading ? 'Logging in…' : 'Log In'}
              </button>
            </form>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Login;
