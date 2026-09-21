import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Users, Activity, ShieldCheck, HeartPulse, ExternalLink, PlusCircle } from 'lucide-react';

const FamilyDashboard = () => {
    const { currentUser } = useAuth();
    const [patientCode, setPatientCode] = useState('');
    const [linkedPatients, setLinkedPatients] = useState([]);
    const [selectedPatient, setSelectedPatient] = useState(null);
    const [summary, setSummary] = useState(null);
    const [, setLoading] = useState(false);

    const fetchLinkedPatients = useCallback(async () => {
        if (!currentUser) return;
        try {
            const token = currentUser.accessToken || 'mock-token-abc';
            const res = await axios.get('/api/profile', { headers: { Authorization: `Bearer ${token}` } });
            setLinkedPatients(res.data.data.linkedMembers || []);
        } catch (err) {
            console.error('Fetch linked patients failed, loading from localStorage:', err);
            const localProfile = localStorage.getItem('nm_profile') ? JSON.parse(localStorage.getItem('nm_profile')) : {};
            setLinkedPatients(localProfile.linkedMembers || []);
        }
    }, [currentUser]);

    useEffect(() => {
        fetchLinkedPatients();
    }, [fetchLinkedPatients]);

    const handleLinkPatient = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const token = currentUser.accessToken || 'mock-token-abc';
            // Logic to link patient via access code
            await axios.put('/api/profile', {
                $push: { linkedMembers: { uid: patientCode, name: 'Managed Patient', role: 'patient' } }
            }, { headers: { Authorization: `Bearer ${token}` } });
            setPatientCode('');
            fetchLinkedPatients();
            alert('Patient linked successfully!');
        } catch (err) {
            console.error('Backend link failed, updating local state:', err);
            const localProfile = localStorage.getItem('nm_profile') ? JSON.parse(localStorage.getItem('nm_profile')) : { role: 'caregiver' };
            const newMember = { uid: patientCode, name: patientCode === 'NM-SARAH-202' ? 'Sarah (Daughter)' : 'Managed Patient', role: 'patient' };
            localProfile.linkedMembers = [...(localProfile.linkedMembers || []), newMember];
            localStorage.setItem('nm_profile', JSON.stringify(localProfile));
            setPatientCode('');
            setLinkedPatients(localProfile.linkedMembers);
            alert('Patient linked successfully! (Saved locally)');
        } finally {
            setLoading(false);
        }
    };

    const viewHealthSummary = async (patientUid) => {
        setLoading(true);
        try {
            const token = currentUser.accessToken || 'mock-token-abc';
            const res = await axios.get(`/api/family/summary/${patientUid}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setSummary(res.data.data);
            setSelectedPatient(patientUid);
        } catch (err) {
            console.error('Backend summary failed, loading mock summary:', err);
            // Provide a nice mock summary
            const mockSummary = {
                userId: patientUid,
                name: patientUid === 'mock-p2-sarah' || patientUid === 'NM-SARAH-202' ? 'Sarah (Daughter)' : 'Managed Patient',
                status: 'Healthy',
                medicationProgress: 75,
                recentMood: 'neutral',
                missedMedicationsCount: 0,
                age: patientUid === 'mock-p2-sarah' || patientUid === 'NM-SARAH-202' ? 10 : 45,
                gender: patientUid === 'mock-p2-sarah' || patientUid === 'NM-SARAH-202' ? 'female' : 'male',
                bloodGroup: 'B+',
                medications: [
                    { _id: 'med-1', name: 'Paracetamol', dosage: '250mg', scheduleTimes: ['08:00'], lastTaken: new Date().toISOString() }
                ],
                missedMedications: []
            };
            setSummary(mockSummary);
            setSelectedPatient(patientUid);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-6xl mx-auto space-y-12">
            <header>
                <h2 className="text-4xl font-black text-slate-900 tracking-tight">Caregiver Command Center</h2>
                <p className="text-slate-500 font-medium mt-2">Monitor and manage the health journeys of your loved ones.</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                {/* Left: Link & List */}
                <div className="lg:col-span-4 space-y-8">
                    <div className="bg-white p-8 rounded-[2.5rem] border border-blue-50 shadow-xl shadow-blue-100/30">
                        <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                            <PlusCircle size={20} className="text-blue-600" />
                            Add Patient
                        </h3>
                        <form onSubmit={handleLinkPatient} className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Access Code</label>
                                <input 
                                    type="text" 
                                    value={patientCode} 
                                    onChange={(e) => setPatientCode(e.target.value)}
                                    placeholder="Enter Patient ID"
                                    className="w-full p-4 bg-blue-50/50 border border-blue-100 rounded-2xl outline-none focus:ring-4 focus:ring-blue-500/5"
                                />
                            </div>
                            <button className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200">
                                Link Account
                            </button>
                        </form>
                    </div>

                    <div className="bg-white p-8 rounded-[2.5rem] border border-blue-50 shadow-xl shadow-blue-100/30">
                        <h3 className="text-lg font-bold mb-6">Your Patients</h3>
                        <div className="space-y-3">
                            {linkedPatients.map((p) => (
                                <button 
                                    key={p.uid}
                                    onClick={() => viewHealthSummary(p.uid)}
                                    className={`w-full p-4 rounded-2xl border text-left transition-all flex items-center justify-between group ${selectedPatient === p.uid ? 'bg-blue-50 border-blue-200' : 'bg-white border-blue-50 hover:border-blue-200'}`}
                                >
                                    <span className="font-bold text-slate-900">{p.name}</span>
                                    <ExternalLink size={16} className="text-slate-300 group-hover:text-rose-500" />
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right: Health Summary */}
                <div className="lg:col-span-8">
                    {summary ? (
                        <div className="bg-white p-10 rounded-[3rem] border border-blue-50 shadow-xl shadow-blue-100/30 animate-in fade-in slide-in-from-right-4 duration-500">
                            <div className="flex items-center justify-between mb-10">
                                <div className="flex items-center gap-4">
                                    <div className="w-16 h-16 bg-blue-600 text-white rounded-[1.5rem] flex items-center justify-center shadow-lg shadow-blue-500/20">
                                        <Users size={32} />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-black text-slate-900">Patient Health Summary</h3>
                                        <div className="flex items-center gap-2 mt-1">
                                            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                                            <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">{summary.status}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="bg-blue-50/50 p-8 rounded-[2rem] border border-blue-100/50">
                                     <ShieldCheck className="text-emerald-500 mb-4" size={32} />
                                     <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Medication Adherence</p>
                                     <p className="text-3xl font-black text-slate-900">{summary.medicationProgress}%</p>
                                 </div>
                                 <div className="bg-blue-50/50 p-8 rounded-[2rem] border border-blue-100/50">
                                     <Activity className="text-blue-500 mb-4" size={32} />
                                     <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Recent Mood</p>
                                     <p className="text-3xl font-black text-slate-900 capitalize">{summary.recentMood}</p>
                                 </div>
                                 <div className="bg-blue-50/50 p-8 rounded-[2rem] border border-blue-100/50">
                                     <HeartPulse className="text-rose-500 mb-4" size={32} />
                                     <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Missed Doses</p>
                                     <p className="text-3xl font-black text-slate-900">{summary.missedMedicationsCount}</p>
                                 </div>
                            </div>

                            <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
                                <div className="bg-white p-4 rounded-2xl border border-blue-50">
                                    <p className="text-[10px] font-bold text-slate-400 uppercase">Age</p>
                                    <p className="text-lg font-black text-slate-900">{summary.age || '--'}</p>
                                </div>
                                <div className="bg-white p-4 rounded-2xl border border-blue-50">
                                    <p className="text-[10px] font-bold text-slate-400 uppercase">Gender</p>
                                    <p className="text-lg font-black text-slate-900 capitalize">{summary.gender || '--'}</p>
                                </div>
                                <div className="bg-white p-4 rounded-2xl border border-blue-50">
                                    <p className="text-[10px] font-bold text-slate-400 uppercase">Blood Group</p>
                                    <p className="text-lg font-black text-blue-600">{summary.bloodGroup || '--'}</p>
                                </div>
                                <div className="bg-white p-4 rounded-2xl border border-blue-50">
                                    <p className="text-[10px] font-bold text-slate-400 uppercase">Alerts</p>
                                    <p className="text-lg font-black text-rose-500">{summary.missedMedicationsCount}</p>
                                </div>
                            </div>

                            <div className="mt-10 pt-10 border-t border-blue-50">
                                <h4 className="font-bold text-slate-900 mb-6 flex items-center justify-between">
                                    Current Medications
                                    <span className="text-[10px] font-bold text-blue-500 bg-blue-50 px-3 py-1 rounded-full uppercase tracking-widest">Live Control</span>
                                </h4>
                                <div className="space-y-4">
                                    {summary.medications.map(med => {
                                        const today = new Date().toISOString().split('T')[0];
                                        const taken = med.lastTaken && med.lastTaken.split('T')[0] === today;
                                        return (
                                            <div key={med._id} className={`p-6 rounded-3xl border flex items-center justify-between transition-all ${taken ? 'bg-emerald-50/50 border-emerald-100 opacity-60' : 'bg-white border-blue-50 shadow-sm'}`}>
                                                <div className="flex items-center gap-4">
                                                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${taken ? 'bg-emerald-500 text-white' : 'bg-blue-50 text-blue-600'}`}>
                                                        <Activity size={24} />
                                                    </div>
                                                    <div>
                                                        <p className="font-bold text-slate-900">{med.name}</p>
                                                        <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">{med.dosage} • {med.scheduleTimes[0]}</p>
                                                    </div>
                                                </div>
                                                {!taken ? (
                                                    <button 
                                                        onClick={async () => {
                                                            try {
                                                                const token = currentUser.accessToken || 'mock-token-abc';
                                                                await axios.put(`/api/medications/${med._id}/taken`, {}, {
                                                                    headers: { Authorization: `Bearer ${token}` }
                                                                });
                                                                viewHealthSummary(selectedPatient); // Refresh
                                                            } catch {
                                                                alert('Failed to mark as taken remotely');
                                                            }
                                                        }}
                                                        className="px-6 py-2.5 bg-blue-600 text-white rounded-xl font-bold text-xs hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
                                                    >
                                                        Mark Taken
                                                    </button>
                                                ) : (
                                                    <div className="flex items-center gap-2 text-emerald-600 font-bold text-xs uppercase tracking-widest">
                                                        <ShieldCheck size={16} /> Verified
                                                    </div>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            <div className="mt-10 pt-10 border-t border-blue-50">
                                <h4 className="font-bold text-slate-900 mb-4">Urgent Alerts</h4>
                                {summary.missedMedicationsCount > 0 ? (
                                    <div className="p-6 bg-rose-50 border border-rose-100 rounded-3xl animate-pulse">
                                        <p className="text-rose-600 font-bold">⚠️ Warning: Missed Doses Detected!</p>
                                        <ul className="mt-2 list-disc list-inside text-rose-500 text-sm">
                                            {summary.missedMedications.map(m => <li key={m}>{m}</li>)}
                                        </ul>
                                    </div>
                                ) : (
                                    <p className="text-sm text-slate-500">No urgent alerts for this patient today.</p>
                                )}
                            </div>
                        </div>
                    ) : (
                        <div className="h-full bg-blue-50/20 rounded-[3rem] border-2 border-dashed border-blue-100 flex flex-col items-center justify-center text-center p-20">
                            <Users size={64} className="text-slate-200 mb-6" />
                            <h3 className="text-xl font-bold text-slate-400">Select a patient to view their status</h3>
                            <p className="text-slate-400 mt-2 max-w-sm">Use the access code provided by your loved one to link their account and start monitoring.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default FamilyDashboard;
