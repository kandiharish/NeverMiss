import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Phone, Calendar, MapPin, UserCheck, Save, RefreshCw, HeartPulse, Check, Activity, Users, ArrowLeft } from 'lucide-react';

const ProfileField = ({ icon, label, value, name, onChange, type = "text", options }) => (
    <div className="bg-blue-50/30 p-6 rounded-3xl border border-blue-50 space-y-3">
        <div className="flex items-center gap-2 text-slate-400">
            {icon}
            <span className="text-[10px] font-bold uppercase tracking-widest">{label}</span>
        </div>
        {options ? (
            <select name={name} value={value || ''} onChange={onChange} className="w-full bg-transparent font-bold text-slate-900 outline-none">
                <option value="">Select {label}</option>
                {options.map(opt => <option key={opt} value={opt.toLowerCase()}>{opt}</option>)}
            </select>
        ) : (
            <input 
                name={name}
                type={type}
                value={value || ''} 
                onChange={onChange}
                className="w-full bg-transparent font-bold text-slate-900 outline-none"
                placeholder={`Enter ${label}`}
            />
        )}
    </div>
);

const Profile = () => {
    const { currentUser } = useAuth();
    const navigate = useNavigate();
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [age, setAge] = useState(null);

    const calculateAge = (dob) => {
        if (!dob) return;
        const birthDate = new Date(dob);
        const today = new Date();
        let calculatedAge = today.getFullYear() - birthDate.getFullYear();
        const m = today.getMonth() - birthDate.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
            calculatedAge--;
        }
        setAge(calculatedAge);
    };

    useEffect(() => {
        const fetchProfile = async () => {
            if (!currentUser) return;
            try {
                const token = currentUser.accessToken || 'mock-token-abc';
                const res = await axios.get('/api/profile', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                if (res.data.data) {
                    setProfile(res.data.data);
                    calculateAge(res.data.data.dateOfBirth);
                    localStorage.setItem('nm_profile', JSON.stringify(res.data.data));
                } else {
                    throw new Error('No profile data');
                }
            } catch (err) {
                console.error('Profile fetch failed, loading from localStorage:', err);
                const localProfile = localStorage.getItem('nm_profile') ? JSON.parse(localStorage.getItem('nm_profile')) : { 
                    name: currentUser.displayName || '', 
                    email: currentUser.email || '',
                    role: 'patient',
                    patientId: 'NM-PAT-' + Math.random().toString(36).substring(2, 6).toUpperCase()
                };
                setProfile(localProfile);
                calculateAge(localProfile.dateOfBirth);
            } finally {
                setLoading(false);
            }
        };
        fetchProfile();
    }, [currentUser]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setProfile(prev => ({ ...prev, [name]: value }));
        if (name === 'dateOfBirth') calculateAge(value);
    };

    const handleLink = async (targetId) => {
        if (!targetId) return;
        try {
            const token = currentUser.accessToken || 'mock-token-abc';
            const res = await axios.post('/api/profile/link', { patientId: targetId }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (res.data.success) {
                setProfile(res.data.data);
                alert('Family member linked successfully!');
            }
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to link member.');
        }
    };

    const handleSave = async () => {
        if (!profile?.name) {
            alert('Required: Name.');
            return;
        }

        setSaving(true);
        try {
            const token = currentUser.accessToken || 'mock-token-abc';
            const res = await axios.put('/api/profile', profile, {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (res.data.success) {
                localStorage.setItem('nm_profile', JSON.stringify(res.data.data));
                alert('Profile saved!');
                navigate('/app/dashboard');
            }
        } catch (err) {
            console.error('Profile save failed, updating localStorage:', err);
            localStorage.setItem('nm_profile', JSON.stringify(profile));
            alert('Profile saved locally!');
            navigate('/app/dashboard');
        } finally {
            setSaving(false);
        }
    };

    if (loading || !currentUser) return (
        <div className="h-[60vh] flex flex-col items-center justify-center gap-4 text-blue-400">
            <RefreshCw className="animate-spin" size={48} />
            <p className="font-bold uppercase tracking-widest text-[10px]">Loading Your Record</p>
        </div>
    );

    return (
        <div className="max-w-5xl mx-auto space-y-12">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div className="flex items-center gap-6">
                    <button 
                        onClick={() => navigate('/app/dashboard')}
                        className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-all border border-slate-100"
                    >
                        <ArrowLeft size={20} />
                    </button>
                    <div>
                        <h2 className="text-4xl font-black text-slate-900 tracking-tight">Health Record</h2>
                        <p className="text-slate-500 font-medium mt-2">Manage your profile details.</p>
                    </div>
                </div>
                <button 
                    onClick={handleSave}
                    disabled={saving}
                    className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-3 hover:bg-blue-700 transition-all shadow-xl shadow-blue-900/10 disabled:opacity-50"
                >
                    {saving ? <RefreshCw size={20} className="animate-spin" /> : <Save size={20} />}
                    {saving ? 'Saving...' : 'Save & Continue'}
                </button>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                {/* Left: Bio Info */}
                <div className="lg:col-span-1 space-y-8">
                    <div className="glass-card p-10 text-center bg-white border-blue-50">
                        <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-[2rem] flex items-center justify-center text-white text-4xl font-black mx-auto mb-6 shadow-lg shadow-blue-500/20">
                            {profile?.name?.[0] || 'U'}
                        </div>
                        <h3 className="text-2xl font-black text-slate-900">{profile?.name}</h3>
                        <p className="text-xs font-bold text-blue-600 uppercase tracking-widest mt-1">{profile?.role}</p>
                        
                        <div className="mt-8 pt-8 border-t border-blue-50 grid grid-cols-2 gap-4">
                            <div className="bg-blue-50/50 p-4 rounded-2xl">
                                <p className="text-[10px] font-bold text-slate-400 uppercase">Age</p>
                                <p className="text-xl font-black text-slate-900">{age || '--'}</p>
                            </div>
                            <div className="bg-blue-50/50 p-4 rounded-2xl">
                                <p className="text-[10px] font-bold text-slate-400 uppercase">Status</p>
                                <p className="text-xl font-black text-slate-900 capitalize">{profile?.gender?.[0] || '-'}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white shadow-2xl shadow-slate-900/20 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
                        <h4 className="text-[10px] font-black text-blue-400 uppercase tracking-[0.2em] mb-4">Your Access Code</h4>
                        <div className="flex items-center justify-between">
                            <span className="text-3xl font-black tracking-tighter text-white">
                                {profile?.patientId || 'NM-GEN-01'}
                            </span>
                            <button 
                                onClick={() => {
                                    navigator.clipboard.writeText(profile?.patientId);
                                    alert('Patient ID copied to clipboard!');
                                }}
                                className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-xl flex items-center justify-center transition-all"
                            >
                                <Save size={18} className="text-blue-400" />
                            </button>
                        </div>
                        <p className="text-[10px] text-slate-400 mt-4 leading-relaxed">
                            Give this ID to your caregiver so they can monitor your health remotely.
                        </p>
                    </div>

                    {profile?.role === 'caregiver' && (
                        <div className="glass-card p-8 bg-blue-600 text-white shadow-xl shadow-blue-500/20">
                            <h4 className="text-[10px] font-black uppercase mb-4 opacity-70">Link Family Member</h4>
                            <div className="space-y-4">
                                <input 
                                    id="link-patient-id"
                                    type="text" 
                                    placeholder="Enter Patient ID (e.g. NM-SARAH-202)"
                                    className="w-full p-4 bg-white/10 border border-white/20 rounded-2xl outline-none placeholder:text-white/40 font-bold"
                                />
                                <button 
                                    onClick={() => handleLink(document.getElementById('link-patient-id').value)}
                                    className="w-full py-4 bg-white text-blue-600 rounded-2xl font-black text-xs hover:bg-blue-50 transition-all shadow-lg"
                                >
                                    Add Patient
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                {/* Right: Form Fields */}
                <div className="lg:col-span-2 glass-card p-10 bg-white border-blue-50">
                    <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
                        <UserCheck className="text-blue-500" />
                        Account Details
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <ProfileField icon={<User size={14}/>} label="Full Name" name="name" value={profile?.name} onChange={handleChange} />
                        <ProfileField icon={<Mail size={14}/>} label="Email Address" name="email" value={profile?.email} onChange={handleChange} type="email" />
                        <ProfileField icon={<Phone size={14}/>} label="Phone Number" name="phone" value={profile?.phone} onChange={handleChange} />
                        <ProfileField icon={<Calendar size={14}/>} label="Date of Birth" name="dateOfBirth" value={profile?.dateOfBirth ? profile.dateOfBirth.split('T')[0] : ''} onChange={handleChange} type="date" />
                        <ProfileField icon={<Activity size={14}/>} label="Gender" name="gender" value={profile?.gender} onChange={handleChange} options={['Male', 'Female', 'Other']} />
                        <ProfileField icon={<Users size={14}/>} label="User Role" name="role" value={profile?.role} onChange={handleChange} options={['Patient', 'Caregiver']} />
                        <ProfileField icon={<MapPin size={14}/>} label="My Patient ID" name="patientId" value={profile?.patientId} onChange={handleChange} />
                        <ProfileField icon={<MapPin size={14}/>} label="Residential Address" name="address" value={profile?.address} onChange={handleChange} />
                        <ProfileField icon={<HeartPulse size={14}/>} label="Blood Group" name="bloodGroup" value={profile?.bloodGroup} onChange={handleChange} />
                    </div>

                    {profile?.linkedMembers?.length > 0 && (
                        <div className="mt-12">
                            <h4 className="text-[10px] font-black text-slate-400 uppercase mb-4">Linked Family Members</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {profile.linkedMembers.map(m => (
                                    <div key={m.uid} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 font-bold">
                                                {m.name[0]}
                                            </div>
                                            <div>
                                                <p className="text-sm font-black text-slate-900">{m.name}</p>
                                                <p className="text-[9px] font-bold text-slate-400 uppercase">{m.role}</p>
                                            </div>
                                        </div>
                                        <Check className="text-emerald-500" size={16} />
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Profile;
