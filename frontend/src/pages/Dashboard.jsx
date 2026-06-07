import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
    Clock, Pill, Activity, AlertCircle, CheckCircle2, 
    Plus, Trash2, Timer, Zap, UserCheck, ArrowRight,
    Bell, RefreshCw, Brain, Layout as LayoutIcon, Droplets, Leaf,
    Users, HeartPulse, FileText
} from 'lucide-react';
import MedicineScanner from '../components/MedicineScanner';
import { startReminderCheck, stopReminderCheck } from '../utils/reminderService';
import LifestyleTips from '../components/LifestyleTips';
import { medicineData } from '../utils/medicineData';

const Dashboard = () => {
    const { currentUser } = useAuth();
    const [medications, setMedications] = useState([]);
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [name, setName] = useState('');
    const [dosage, setDosage] = useState('');
    const [time, setTime] = useState('');
    const [error, setError] = useState(null);
    const [isCaregiver, setIsCaregiver] = useState(false);
    const [patients, setPatients] = useState([]);

    const [safetyInsights, setSafetyInsights] = useState({
        interactions: [],
        foodWarnings: [],
        lifestyleTips: [],
        exercises: []
    });

    const fetchMedications = async () => {
        try {
            const token = currentUser.accessToken || 'mock-token-abc';
            const res = await axios.get('/api/medications', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setMedications(res.data.data);
            generateSafetyInsights(res.data.data);
            localStorage.setItem('nm_medications', JSON.stringify(res.data.data));
        } catch (err) {
            console.error('Fetch medications failed, loading from localStorage:', err);
            const localMeds = localStorage.getItem('nm_medications') ? JSON.parse(localStorage.getItem('nm_medications')) : [];
            setMedications(localMeds);
            generateSafetyInsights(localMeds);
        }
    };

    const fetchProfile = async () => {
        try {
            const token = currentUser.accessToken || 'mock-token-abc';
            const res = await axios.get('/api/profile', {
                headers: { Authorization: `Bearer ${token}` }
            });
            const userData = res.data.data;
            setProfile(userData);
            localStorage.setItem('nm_profile', JSON.stringify(userData));
            
            if (userData.role === 'caregiver') {
                setIsCaregiver(true);
                if (userData.linkedMembers?.length > 0) {
                    fetchPatientSummaries(userData.linkedMembers);
                }
            } else {
                setIsCaregiver(false);
            }
        } catch (err) {
            console.error('Fetch profile failed, loading from localStorage:', err);
            const localProfile = localStorage.getItem('nm_profile') ? JSON.parse(localStorage.getItem('nm_profile')) : {
                name: currentUser?.displayName || 'Patient',
                email: currentUser?.email || 'patient@example.com',
                role: 'patient',
                patientId: 'NM-PAT-LOCAL'
            };
            setProfile(localProfile);
            setIsCaregiver(localProfile.role === 'caregiver');
        } finally {
            setLoading(false);
        }
    };

    const fetchPatientSummaries = async (members) => {
        try {
            const token = currentUser.accessToken || 'mock-token-abc';
            const summaries = await Promise.all(members.map(async (m) => {
                const uid = typeof m === 'string' ? m : m.uid;
                const res = await axios.get(`/api/family/summary/${uid}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                return res.data.data;
            }));
            setPatients(summaries);
        } catch (err) {
            console.error('Failed to fetch patients:', err);
        }
    };

    useEffect(() => {
        if (currentUser?.uid) {
            setMedications([]);
            setProfile(null);
            setName('');
            setDosage('');
            setTime('');
            setPatients([]);
            setIsCaregiver(false);
            
            fetchMedications();
            fetchProfile();
        }
        
        const askPermission = async () => {
            if ("Notification" in window) {
                await Notification.requestPermission();
            }
        };
        askPermission();
        return () => stopReminderCheck();
    }, [currentUser?.uid]);

    useEffect(() => {
        if (medications.length > 0) {
            startReminderCheck(medications);
        }
    }, [medications]);

    const performLookup = (medName) => {
        const query = medName.toLowerCase().trim();
        if (query.length > 2) {
            const data = medicineData[query];
            if (data) {
                setDosage(data.dosage);
                setTime(data.timing);
                setSafetyInsights(prev => ({
                    ...prev,
                    foodWarnings: [data.food, ...prev.foodWarnings].slice(0, 3),
                    exercises: [data.exercise, ...prev.exercises].slice(0, 3),
                    interactions: [data.interactions.length > 0 ? `With ${data.interactions[0]}` : null].filter(Boolean)
                }));
                return true;
            }
        }
        return false;
    };

    useEffect(() => {
        performLookup(name);
    }, [name]);

    const generateSafetyInsights = (meds) => {
        const insights = { interactions: [], foodWarnings: [], lifestyleTips: [], exercises: [] };
        const medNames = meds.map(m => m.name.toLowerCase());

        if (medNames.some(n => n.includes('para') || n.includes('aceta'))) {
            insights.foodWarnings.push("Avoid alcohol - increases liver strain");
            insights.lifestyleTips.push("Stay hydrated - aids metabolism");
            insights.exercises.push("Light walking only");
        }
        
        setSafetyInsights(insights);
    };

    const handleAddMedication = async (e) => {
        e.preventDefault();
        try {
            const token = currentUser.accessToken || 'mock-token-abc';
            await axios.post('/api/medications', {
                name, dosage, scheduleTimes: [time]
            }, { headers: { Authorization: `Bearer ${token}` } });
            
            alert(`✅ Reminder set for ${name}!\nDual-Mode Active: In-App & Browser Push enabled.`);
            
            setName(''); setDosage(''); setTime('');
            fetchMedications();
        } catch (err) {
            console.error('Add medication failed, saving to localStorage:', err);
            const localMeds = localStorage.getItem('nm_medications') ? JSON.parse(localStorage.getItem('nm_medications')) : [];
            const newMed = {
                _id: 'local-' + Date.now(),
                name,
                dosage,
                scheduleTimes: [time],
                lastTaken: null,
                history: [],
                isActive: true
            };
            const updatedMeds = [...localMeds, newMed];
            localStorage.setItem('nm_medications', JSON.stringify(updatedMeds));
            
            alert(`✅ Reminder set for ${name}! (Saved locally)`);
            
            setName(''); setDosage(''); setTime('');
            setMedications(updatedMeds);
            generateSafetyInsights(updatedMeds);
        }
    };

    const handleMarkTaken = async (id) => {
        try {
            const token = currentUser.accessToken || 'mock-token-abc';
            await axios.put(`/api/medications/${id}/taken`, {}, {
                headers: { Authorization: `Bearer ${token}` }
            });
            fetchMedications();
        } catch (err) {
            console.error('Mark taken failed, updating localStorage:', err);
            const localMeds = localStorage.getItem('nm_medications') ? JSON.parse(localStorage.getItem('nm_medications')) : [];
            const updatedMeds = localMeds.map(med => {
                if (med._id === id) {
                    return {
                        ...med,
                        lastTaken: new Date().toISOString(),
                        history: [...(med.history || []), { takenAt: new Date().toISOString(), status: 'taken' }]
                    };
                }
                return med;
            });
            localStorage.setItem('nm_medications', JSON.stringify(updatedMeds));
            setMedications(updatedMeds);
            generateSafetyInsights(updatedMeds);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this reminder?')) return;
        try {
            const token = currentUser.accessToken || 'mock-token-abc';
            await axios.delete(`/api/medications/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            fetchMedications();
        } catch (err) {
            console.error('Delete failed, updating localStorage:', err);
            const localMeds = localStorage.getItem('nm_medications') ? JSON.parse(localStorage.getItem('nm_medications')) : [];
            const updatedMeds = localMeds.filter(med => med._id !== id);
            localStorage.setItem('nm_medications', JSON.stringify(updatedMeds));
            setMedications(updatedMeds);
            generateSafetyInsights(updatedMeds);
        }
    };

    const downloadReport = () => {
        const today = new Date().toLocaleDateString();
        const userName = profile?.name || 'Patient';
        const stats = medications.length > 0 ? Math.round((medications.filter(m => m.lastTaken?.includes(new Date().toISOString().split('T')[0])).length / medications.length) * 100) : 0;

        let content = `NEVERMISS CLINICAL HEALTH REPORT\n`;
        content += `=================================\n`;
        content += `Generated On: ${today}\n`;
        content += `Patient Name: ${userName}\n`;
        content += `Daily Adherence: ${stats}%\n\n`;
        content += `CURRENT MEDICATION REGIMEN:\n`;
        content += `---------------------------\n`;
        
        medications.forEach((m, i) => {
            const taken = m.lastTaken?.includes(new Date().toISOString().split('T')[0]) ? 'YES' : 'NO';
            content += `${i + 1}. ${m.name}\n`;
            content += `   Dosage: ${m.dosage}\n`;
            content += `   Scheduled: ${m.scheduleTimes[0]}\n`;
            content += `   Taken Today: ${taken}\n\n`;
        });

        content += `CLINICAL RECOMMENDATIONS:\n`;
        content += `- Maintain consistent timing for BP/Heart medications.\n`;
        content += `- Ensure proper hydration (2L/day).\n`;
        content += `- Record any side effects in the Wellness Chat.\n\n`;
        content += `Report End. Generated by NeverMiss AI.`;

        const element = document.createElement("a");
        const file = new Blob([content], {type: 'text/plain'});
        element.href = URL.createObjectURL(file);
        element.download = `NeverMiss_Report_${userName}_${today}.txt`;
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
    };

    const handleSync = () => {
        setLoading(true);
        fetchProfile();
        fetchMedications();
    };

    if (loading) return (
        <div className="h-[60vh] flex flex-col items-center justify-center gap-4 text-blue-600">
            <RefreshCw className="animate-spin" size={48} />
            <p className="font-black text-xs uppercase tracking-widest">Syncing Data...</p>
        </div>
    );

    return (
        <div className="space-y-10 animate-fade-in pb-20">
            {/* CAREGIVER PORTAL (Conditional Header) */}
            {isCaregiver && (
                <div className="space-y-8 animate-in slide-in-from-top duration-500">
                    <header className="flex justify-between items-end">
                        <div>
                            <h2 className="text-4xl font-black text-slate-900 tracking-tight">Caregiver Portal</h2>
                            <p className="text-slate-500 font-medium mt-2">Monitoring {patients.length} linked health records.</p>
                        </div>
                        <div className="flex gap-4">
                            <button onClick={handleSync} className="p-4 bg-white rounded-2xl border border-slate-100 hover:bg-blue-50 transition-all" title="Refresh Data">
                                <RefreshCw size={20} className="text-blue-600" />
                            </button>
                            <button onClick={downloadReport} className="px-6 py-4 bg-white text-slate-900 border border-slate-100 rounded-2xl font-bold flex items-center gap-2 hover:bg-slate-50 transition-all">
                                <FileText size={18} className="text-blue-600" /> Download Report
                            </button>
                            <Link to="/app/profile" className="px-6 py-4 bg-slate-900 text-white rounded-2xl font-bold flex items-center gap-2">
                                <Users size={18} /> Manage Patients
                            </Link>
                        </div>
                    </header>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {patients.map(patient => (
                            <div key={patient.userId} className="glass-card p-8 bg-white border-blue-50 group hover:border-blue-300 transition-all">
                                <div className="flex justify-between items-start mb-6">
                                    <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
                                        <HeartPulse size={24} />
                                    </div>
                                    <div className={`px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest ${patient.status === 'Healthy' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600 animate-pulse'}`}>
                                        {patient.status}
                                    </div>
                                </div>
                                <h3 className="text-xl font-black text-slate-900">{patient.name}</h3>
                                <p className="text-[10px] font-bold text-slate-400 uppercase mt-1">Medication: {patient.medicationProgress}%</p>
                                <div className="w-full h-2 bg-blue-50 rounded-full mt-4 overflow-hidden">
                                    <div className="h-full bg-blue-600" style={{ width: `${patient.medicationProgress}%` }}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="h-px bg-slate-100 my-10"></div>
                </div>
            )}

            {/* 1. Clinical Intelligence Bento Header */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="md:col-span-1 glass-card p-6 bg-slate-900 text-white relative overflow-hidden">
                    <Activity className="text-blue-400 mb-4" size={24} />
                    <h3 className="font-black text-[10px] uppercase tracking-widest text-slate-400">Health Sync</h3>
                    <p className="text-2xl font-black mt-1">Active</p>
                    <div className="mt-4 space-y-3">
                        <button 
                            onClick={async () => {
                                const ok = await Notification.requestPermission();
                                if (ok === 'granted') {
                                    alert("✅ Notifications Enabled! Sending test alert...");
                                    new Notification("NeverMiss Active", { body: "Your dual-mode reminders are working perfectly!" });
                                } else {
                                    alert("❌ Notifications are blocked by your browser.");
                                }
                            }}
                            className="w-full flex items-center gap-2 text-[10px] font-bold text-blue-400 hover:text-white transition-colors"
                        >
                            <Bell size={12} /> Test Live Alerts
                        </button>
                        <div className="flex gap-2">
                            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                            <span className="text-[10px] font-bold text-slate-400">System Monitoring</span>
                        </div>
                    </div>
                </div>

                <div className="md:col-span-3 glass-card p-6 bg-white border-blue-50 flex items-center gap-6 overflow-x-auto no-scrollbar">
                    <div className="flex-shrink-0 w-60 p-5 bg-emerald-50 rounded-[2rem] border border-emerald-100">
                        <div className="flex items-center gap-2 mb-2">
                            <Leaf size={14} className="text-emerald-600" />
                            <h4 className="text-[10px] font-black text-emerald-900 uppercase">Food Pairing</h4>
                        </div>
                        <p className="text-[11px] text-emerald-700 font-bold">
                            {safetyInsights.foodWarnings[0] || "Maintain a balanced protein diet for recovery."}
                        </p>
                    </div>

                    <div className="flex-shrink-0 w-60 p-5 bg-blue-50 rounded-[2rem] border border-blue-100">
                        <div className="flex items-center gap-2 mb-2">
                            <Activity size={14} className="text-blue-600" />
                            <h4 className="text-[10px] font-black text-blue-900 uppercase">Movement</h4>
                        </div>
                        <p className="text-[11px] text-blue-700 font-bold">
                            {safetyInsights.exercises[0] || "15-min light stretching recommended today."}
                        </p>
                    </div>

                    <div className="flex-shrink-0 w-60 p-5 bg-indigo-50 rounded-[2rem] border border-indigo-100">
                        <div className="flex items-center gap-2 mb-2">
                            <Droplets size={14} className="text-indigo-600" />
                            <h4 className="text-[10px] font-black text-indigo-900 uppercase">Hydration</h4>
                        </div>
                        <p className="text-[11px] text-indigo-700 font-bold">Drink 2L water to support medication absorption.</p>
                    </div>
                </div>
            </div>

            {/* 2. Main Action Area */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-4 space-y-6">
                    <div className="glass-card p-8 bg-white border-blue-50 relative overflow-hidden shadow-2xl shadow-blue-500/5">
                        <div className="relative z-10">
                            <h3 className="text-xl font-bold mb-6 flex items-center gap-3 text-slate-900">
                                <Bell className="text-blue-600" />
                                Setup Reminders
                            </h3>
                            <MedicineScanner onScanComplete={(n, d) => { 
                                console.log('Scanner returned:', n, d);
                                setName(n);
                                if (!performLookup(n)) {
                                    setDosage(d);
                                }
                            }} />
                            <form onSubmit={handleAddMedication} className="mt-8 space-y-4">
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black text-slate-400 uppercase ml-2">Medicine</label>
                                    <input type="text" placeholder="e.g. Paracetamol" value={name} onChange={e => setName(e.target.value)} required className="w-full p-4 bg-blue-50/50 border border-blue-100 rounded-2xl outline-none focus:border-blue-500 transition-colors font-bold" />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black text-slate-400 uppercase ml-2">Dosage</label>
                                    <input type="text" placeholder="e.g. 500mg" value={dosage} onChange={e => setDosage(e.target.value)} required className="w-full p-4 bg-blue-50/50 border border-blue-100 rounded-2xl outline-none focus:border-blue-500 transition-colors font-bold" />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black text-slate-400 uppercase ml-2">Time</label>
                                    <input type="time" value={time} onChange={e => setTime(e.target.value)} required className="w-full p-4 bg-blue-50/50 border border-blue-100 rounded-2xl outline-none focus:border-blue-500 transition-colors font-bold text-slate-900" />
                                </div>
                                <button className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 mt-4">
                                    Start Dual Reminder
                                </button>
                            </form>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-8 space-y-6">
                    <div className="glass-card p-10 bg-white border-blue-50">
                        <div className="flex justify-between items-center mb-8">
                            <h3 className="text-2xl font-black text-slate-900">Active Prescriptions</h3>
                            <div className="flex items-center gap-4">
                                {!isCaregiver && (
                                    <button onClick={downloadReport} className="flex items-center gap-2 px-4 py-2 bg-slate-50 text-slate-600 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-50 hover:text-blue-600 transition-all border border-slate-100">
                                        <FileText size={14} /> Download Report
                                    </button>
                                )}
                                <div className="bg-blue-50 px-4 py-2 rounded-full text-[10px] font-bold text-blue-600 uppercase tracking-widest border border-blue-100">
                                    {medications.length} Linked
                                </div>
                            </div>
                        </div>

                        {medications.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {medications.map(med => {
                                    const today = new Date().toISOString().split('T')[0];
                                    const taken = med.lastTaken && med.lastTaken.split('T')[0] === today;
                                    return (
                                        <div key={med._id} className={`p-6 rounded-[2rem] border transition-all flex items-center justify-between group ${taken ? 'bg-emerald-50 border-emerald-100' : 'bg-slate-50 border-slate-100 hover:border-blue-200'}`}>
                                            <div className="flex items-center gap-4">
                                                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${taken ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' : 'bg-white text-blue-600 shadow-sm'}`}>
                                                    <Pill size={24} />
                                                </div>
                                                <div>
                                                    <p className="font-black text-slate-900">{med.name}</p>
                                                    <p className="text-[10px] font-bold text-slate-400 uppercase">{med.scheduleTimes[0]} • {med.dosage}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                {!taken ? (
                                                    <button onClick={() => handleMarkTaken(med._id)} className="px-4 py-2 bg-slate-900 text-white rounded-xl text-[10px] font-black hover:bg-blue-600 transition-all">Mark Taken</button>
                                                ) : (
                                                    <CheckCircle2 size={20} className="text-emerald-500" />
                                                )}
                                                <button onClick={() => handleDelete(med._id)} className="p-2 text-slate-300 hover:text-rose-500 transition-colors">
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        ) : (
                            <div className="p-20 text-center border-2 border-dashed border-slate-100 rounded-[3rem]">
                                <Clock size={48} className="text-slate-100 mx-auto mb-6" />
                                <p className="text-slate-400 font-bold">Your medication list is currently empty.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            
            <div className="glass-card p-10 bg-white border-blue-50">
                <LifestyleTips />
            </div>
        </div>
    );
};

export default Dashboard;
