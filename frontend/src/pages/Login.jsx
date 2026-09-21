import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { HeartPulse, ArrowRight, Eye, EyeOff, Mail, Phone, Globe } from 'lucide-react';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isSignup, setIsSignup] = useState(false);
    const [authMethod, setAuthMethod] = useState('email'); // 'email' or 'phone'
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login, signup, loginWithGoogle } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            if (isSignup) {
                await signup(email, password);
            } else {
                await login(email, password);
            }
            navigate('/app/dashboard');
        } catch (err) {
            setError(err.message || 'Failed to authenticate');
        }
        setLoading(false);
    };

    const handleGoogleLogin = async () => {
        try {
            await loginWithGoogle();
            navigate('/app/dashboard');
        } catch (err) {
            console.error('Google sign-in error:', err);
            setError('Google sign-in failed. Please try again.');
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 relative overflow-hidden font-inter">
            {/* Background elements */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-100/50 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-sky-100/50 rounded-full blur-[120px]"></div>
            </div>

            <div className="max-w-md w-full animate-fade-in">
                <div className="text-center mb-10">
                    <Link to="/" className="inline-flex items-center gap-2 mb-6 group">
                        <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-200 transition-transform group-hover:scale-110">
                            <HeartPulse size={28} />
                        </div>
                        <span className="text-2xl font-black text-slate-900 tracking-tight">NeverMiss</span>
                    </Link>
                    <h2 className="text-3xl font-bold text-slate-900">
                        {isSignup ? 'Join the Network' : 'Clinical Access'}
                    </h2>
                </div>

                <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/60 p-8 border border-slate-100 relative overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-1.5 bg-blue-600/10">
                        <div className="h-full bg-blue-600 transition-all duration-500" style={{ width: isSignup ? '100%' : '50%' }}></div>
                    </div>

                    {/* Auth Method Selector */}
                    <div className="flex gap-2 mb-8 bg-slate-50 p-1.5 rounded-2xl border border-slate-100">
                        <button 
                            onClick={() => setAuthMethod('email')}
                            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-xs transition-all ${authMethod === 'email' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-400'}`}
                        >
                            <Mail size={16} /> Email
                        </button>
                        <button 
                            onClick={() => setAuthMethod('phone')}
                            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-xs transition-all ${authMethod === 'phone' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-400'}`}
                        >
                            <Phone size={16} /> Phone
                        </button>
                    </div>

                    {error && (
                        <div className="bg-red-50 border border-red-100 text-red-600 p-4 rounded-2xl mb-6 text-sm font-medium">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">
                        {authMethod === 'email' ? (
                            <>
                                <div className="space-y-1.5">
                                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                                    <input 
                                        type="email" required placeholder="name@health.com"
                                        className="w-full bg-slate-50 border border-slate-200 text-slate-900 px-5 py-4 rounded-2xl focus:border-blue-600 outline-none transition-all font-medium"
                                        value={email} onChange={(e) => setEmail(e.target.value)}
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Password</label>
                                    <div className="relative">
                                        <input 
                                            type={showPassword ? "text" : "password"} required placeholder="••••••••"
                                            className="w-full bg-slate-50 border border-slate-200 text-slate-900 px-5 py-4 rounded-2xl focus:border-blue-600 outline-none transition-all font-medium"
                                            value={password} onChange={(e) => setPassword(e.target.value)}
                                        />
                                        <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-600">
                                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                        </button>
                                    </div>
                                </div>
                            </>
                        ) : (
                            <div className="space-y-1.5">
                                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Phone Number</label>
                                <input 
                                    type="tel" required placeholder="+1 (555) 000-0000"
                                    className="w-full bg-slate-50 border border-slate-200 text-slate-900 px-5 py-4 rounded-2xl focus:border-blue-600 outline-none transition-all font-medium"
                                />
                                <p className="text-[10px] text-slate-400 font-medium mt-2 ml-1">We will send a 6-digit verification code.</p>
                            </div>
                        )}
                        
                        <button 
                            disabled={loading}
                            className="w-full bg-blue-600 text-white font-bold py-4.5 rounded-2xl transition-all hover:bg-blue-700 hover:shadow-xl shadow-blue-200 mt-4 flex items-center justify-center gap-2 active:scale-95"
                            type="submit"
                        >
                            {loading ? 'Processing...' : (isSignup ? 'Register Account' : 'Secure Login')}
                            <ArrowRight size={18} />
                        </button>
                    </form>

                    <div className="relative my-8">
                        <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100"></div></div>
                        <div className="relative flex justify-center text-xs uppercase"><span className="bg-white px-4 text-slate-400 font-bold tracking-widest">Or Continue With</span></div>
                    </div>

                    <button 
                        onClick={handleGoogleLogin}
                        className="w-full bg-white border border-slate-200 text-slate-600 font-bold py-4 rounded-2xl hover:bg-slate-50 transition-all flex items-center justify-center gap-3 shadow-sm active:scale-95"
                    >
                        <Globe size={20} className="text-blue-600" />
                        Google Account
                    </button>

                    <div className="mt-8 pt-8 border-t border-slate-50 text-center">
                        <button onClick={() => setIsSignup(!isSignup)} className="text-sm text-slate-400 hover:text-blue-600 font-bold transition-colors">
                            {isSignup ? "Already have an account? Sign In" : "Don't have an account? Create one"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
