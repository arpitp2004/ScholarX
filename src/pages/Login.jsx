import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { loginAsStudent, loginAsAdmin } = useUser();

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    
    const isStudent = email === 'student@test.com' && password === '1234';
    const isAdmin = email === 'admin@test.com' && password === '1234';

    if (isStudent) {
      loginAsStudent();
      navigate('/student/dashboard');
    } else if (isAdmin) {
      loginAsAdmin();
      navigate('/admin/dashboard');
    } else {
      setError('Invalid user and password');
    }
  };

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col">
      <main className="flex-grow flex items-center justify-center px-6 py-24 relative overflow-hidden">
        {/* Subtle Atmospheric Depth Elements */}
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary-fixed/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-tertiary-container/30 blur-[120px]" />

        <div className="w-full max-w-md z-10">
          {/* Branding Anchor */}
          <div className="text-center mb-10">
            <Link to="/" className="text-3xl font-extrabold text-primary tracking-tighter block mb-2">ScholrX</Link>
            <p className="text-on-surface-variant font-medium tracking-tight">Academic Curator v2.0</p>
          </div>

          {/* Login Card */}
          <div className="bg-surface-container-lowest rounded-xl p-10 editorial-shadow relative">
            <h1 className="text-2xl font-bold text-on-surface mb-8 tracking-tight">Login</h1>
            
            {error && (
              <div className="mb-6 p-4 bg-error-container/20 border-l-4 border-error text-on-error-container text-sm font-semibold rounded flex items-center gap-3">
                <span className="material-symbols-outlined text-error">warning</span>
                {error}
              </div>
            )}

            <form className="space-y-6" onSubmit={handleLogin}>
              {/* Email Field */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider px-1" htmlFor="email">Email Address</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline text-xl">mail</span>
                  <input
                    className="w-full bg-surface-container-low border-0 border-b-2 border-transparent focus:border-primary focus:ring-0 rounded-lg py-3.5 pl-12 pr-4 text-on-surface placeholder:text-outline/60 transition-all duration-200"
                    id="email"
                    name="email"
                    placeholder="name@institution.edu"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center px-1">
                  <label className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider" htmlFor="password">Password</label>
                  <a className="text-xs font-bold text-primary hover:text-primary-dim transition-colors" href="#">Forgot?</a>
                </div>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline text-xl">lock</span>
                  <input
                    className="w-full bg-surface-container-low border-0 border-b-2 border-transparent focus:border-primary focus:ring-0 rounded-lg py-3.5 pl-12 pr-12 text-on-surface placeholder:text-outline/60 transition-all duration-200"
                    id="password"
                    name="password"
                    placeholder="••••••••"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-outline hover:text-primary transition-colors focus:outline-none flex items-center justify-center p-1 rounded-full hover:bg-surface-container-highest/20"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    <span className="material-symbols-outlined text-xl">
                      {showPassword ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>
              </div>

              {/* Primary Action */}
              <button
                type="submit"
                className="w-full primary-gradient text-on-primary font-bold py-4 rounded-lg shadow-lg hover:shadow-xl active:scale-[0.98] transition-all duration-200 mt-4 flex items-center justify-center gap-2"
              >
                Login
                <span className="material-symbols-outlined text-xl">arrow_forward</span>
              </button>
            </form>

            {/* Demo Credentials Section */}
            <div className="mt-10 pt-8 border-t border-outline-variant/15">
              <div className="flex items-center gap-2 mb-4">
                <span className="material-symbols-outlined text-secondary text-lg">info</span>
                <span className="text-xs font-bold text-secondary uppercase tracking-widest">Demo Credentials</span>
              </div>
              <div className="bg-surface-container-low rounded-lg p-4 space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-on-surface-variant font-bold">Student:</span>
                  <code className="bg-primary/10 px-2 py-0.5 rounded text-primary font-bold">student@test.com / 1234</code>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-on-surface-variant font-bold">Admin:</span>
                  <code className="bg-primary/10 px-2 py-0.5 rounded text-primary font-bold">admin@test.com / 1234</code>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Links */}
          <div className="mt-8 text-center space-x-6">
            <a className="text-sm font-medium text-on-surface-variant hover:text-primary transition-colors" href="#">Privacy Policy</a>
            <a className="text-sm font-medium text-on-surface-variant hover:text-primary transition-colors" href="#">Terms of Service</a>
            <a className="text-sm font-medium text-on-surface-variant hover:text-primary transition-colors" href="#">Help Center</a>
          </div>
        </div>
      </main>
    </div>
  );
}
