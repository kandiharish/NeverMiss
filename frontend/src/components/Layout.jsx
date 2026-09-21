import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { 
    LogOut, Home, Heart, Users, 
    BarChart2, Stethoscope, Activity, UserCircle 
} from 'lucide-react';
import InteractiveLabBackground from './InteractiveLabBackground';

const Layout = () => {
    const { logout, currentUser } = useAuth();
    const [role, setRole] = useState('patient');
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const fetchRole = async () => {
            try {
                const token = currentUser.accessToken || 'mock-token-abc';
                const res = await axios.get('/api/profile', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setRole(res.data?.data?.role || 'patient');
            } catch (err) {
                console.warn("Failed to fetch role, defaulting to patient:", err.message);
            }
        };
        if (currentUser) fetchRole();
    }, [currentUser]);
    
    const handleLogout = async () => {
        try {
            await logout();
            navigate('/login');
        } catch (error) {
            console.error("Failed to log out", error);
        }
    };

    // Role-Based Navigation Items
    const patientItems = [
        { to: "/app", icon: <Home size={18} />, label: "Home" },
        { to: "/app/dashboard", icon: <Heart size={18} />, label: "Medication Hub" },
        { to: "/app/wellness", icon: <Activity size={18} />, label: "Wellness AI" },
        { to: "/app/reports", icon: <BarChart2 size={18} />, label: "Health Insights" },
        { to: "/app/appointments", icon: <Stethoscope size={18} />, label: "Doctor Network" }
    ];

    const caregiverItems = [
        { to: "/app", icon: <Home size={18} />, label: "Home" },
        { to: "/app/family", icon: <Users size={18} />, label: "Family Guardian" },
        { to: "/app/appointments", icon: <Stethoscope size={18} />, label: "Medical Network" },
        { to: "/app/reports", icon: <BarChart2 size={18} />, label: "Global Reports" }
    ];

    const navItems = role === 'caregiver' ? caregiverItems : patientItems;

    return (
        <div className="min-h-screen bg-[#F8FAFC] flex flex-col relative font-sans">
            <InteractiveLabBackground />

            <header className="fixed top-0 left-0 right-0 h-20 bg-white/80 backdrop-blur-2xl border-b border-blue-50 z-50 px-8 flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-8">
                    <Link to="/app" className="flex items-center gap-0 group">
                        <img src="/logo.jpeg" alt="Logo" className="w-12 h-12 rounded-xl object-cover shadow-lg shadow-blue-500/20 group-hover:rotate-6 transition-transform" />
                        <img src="/sideName.png" alt="NeverMiss" className="h-8 ml-2 object-contain" />
                    </Link>

                    <nav className="hidden xl:flex items-center bg-blue-50/50 p-1 rounded-2xl border border-blue-100/50">
                        {navItems.map((item) => (
                            <Link 
                                key={item.to}
                                to={item.to} 
                                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl transition-all duration-300 text-sm font-bold ${location.pathname === item.to ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}
                            >
                                {item.icon}
                                <span>{item.label}</span>
                            </Link>
                        ))}
                    </nav>
                </div>

                <div className="flex items-center gap-3">
                    <div className="hidden md:flex flex-col items-end mr-2">
                        <p className="text-xs font-black text-slate-900 capitalize">{role} Mode</p>
                        <p className="text-[10px] font-bold text-blue-500 uppercase">Verified Account</p>
                    </div>
                    
                    <Link to="/app/profile" className="w-11 h-11 bg-white rounded-2xl flex items-center justify-center text-slate-500 hover:text-rose-500 transition-all border border-slate-200/50 shadow-sm hover:shadow-md">
                        <UserCircle size={22} />
                    </Link>

                    <div className="h-8 w-[1px] bg-slate-200 mx-2 hidden md:block"></div>

                    <button 
                        onClick={handleLogout}
                        className="p-3 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-2xl transition-all"
                        title="Logout"
                    >
                        <LogOut size={22} />
                    </button>
                </div>
            </header>

            {/* Main Scrollable Content */}
            <main className="flex-1 pt-28 pb-12 overflow-x-hidden">
                <div className="max-w-7xl mx-auto px-6 md:px-12">
                    <Outlet />
                </div>
            </main>

            {/* Mobile Bottom Navigation (Smart for small screens) */}
            <nav className="xl:hidden fixed bottom-6 left-6 right-6 h-16 bg-white/80 backdrop-blur-xl border border-white/30 rounded-2xl shadow-2xl z-50 flex items-center justify-around px-4">
                {navItems.slice(0, 5).map((item) => (
                    <Link 
                        key={item.to}
                        to={item.to} 
                        className={`p-3 rounded-xl transition-all ${location.pathname === item.to ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20 scale-110' : 'text-slate-400'}`}
                    >
                        {item.icon}
                    </Link>
                ))}
            </nav>
        </div>
    );
};

export default Layout;
