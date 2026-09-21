import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Calendar, Clock, User as UserIcon, CheckCircle, Plus, MapPin, Navigation, Building2, Stethoscope as StethoscopeIcon } from 'lucide-react';

const Appointments = () => {
    const { currentUser } = useAuth();
    const [doctors, setDoctors] = useState([]);
    const [appointments, setAppointments] = useState([]);
    const [showBooking, setShowBooking] = useState(false);
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    
    // Search & Geolocation States
    const [searchLocation, setSearchLocation] = useState('');
    const [selectedDept, setSelectedDept] = useState('All');
    const [isLocating, setIsLocating] = useState(false);
    const nearbyHospitals = [
        { id: 1, name: 'City Central Hospital', dist: '1.2 km', depts: ['Cardiology', 'General'], rating: 4.8 },
        { id: 2, name: 'Apollo Health Center', dist: '3.5 km', depts: ['Orthopedic', 'Therapy'], rating: 4.6 },
        { id: 3, name: 'Wellness Clinic', dist: '0.8 km', depts: ['General', 'Pediatrics'], rating: 4.9 }
    ];

    const fetchData = useCallback(async () => {
        if (!currentUser) return;
        try {
            const token = currentUser.accessToken || 'mock-token-abc';
            const docsRes = await axios.get('/api/appointments/doctors', { headers: { Authorization: `Bearer ${token}` } });
            const appsRes = await axios.get('/api/appointments', { headers: { Authorization: `Bearer ${token}` } });
            setDoctors(docsRes.data.data);
            setAppointments(appsRes.data.data);
        } catch (err) {
            console.error('Failed to fetch appointment data:', err);
        }
    }, [currentUser]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const findMe = () => {
        setIsLocating(true);
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(async (position) => {
                const { latitude, longitude } = position.coords;
                try {
                    // Using free Nominatim API for real reverse geocoding
                    const res = await axios.get(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
                    if (res.data && res.data.display_name) {
                        setSearchLocation(res.data.display_name.split(',').slice(0, 3).join(', '));
                    } else {
                        setSearchLocation(`${latitude.toFixed(4)}, ${longitude.toFixed(4)}`);
                    }
                } catch {
                    setSearchLocation(`${latitude.toFixed(4)}, ${longitude.toFixed(4)}`);
                }
                setIsLocating(false);
            }, () => {
                alert("Location permission denied. Please enable GPS in your browser.");
                setIsLocating(false);
            });
        } else {
            alert("Geolocation is not supported by your browser.");
            setIsLocating(false);
        }
    };

    const handleBook = async (e) => {
        e.preventDefault();
        try {
            const token = currentUser.accessToken || 'mock-token-abc';
            await axios.post('/api/appointments', {
                doctorId: selectedDoctor._id,
                date,
                time,
                reason: 'Routine Checkup'
            }, { headers: { Authorization: `Bearer ${token}` } });
            setShowBooking(false);
            fetchData();
            alert('Appointment booked successfully!');
        } catch {
            alert('Failed to book appointment');
        }
    };

    const filteredDoctors = doctors.filter(doc => 
        selectedDept === 'All' || doc.specialty === selectedDept
    );

    return (
        <div className="max-w-6xl mx-auto space-y-12">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div>
                    <h2 className="text-4xl font-black text-slate-900 tracking-tight">Professional Network</h2>
                    <p className="text-slate-500 font-medium mt-2">Find specialists, discover nearby hospitals, and book consultations.</p>
                </div>
                <button 
                    onClick={() => setShowBooking(!showBooking)}
                    className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-black flex items-center gap-3 hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/20 active:scale-95"
                >
                    {showBooking ? 'Close Form' : <><Plus size={20} /> Book Consultation</>}
                </button>
            </header>

            {/* Smart Search & Discovery Bar */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-8 flex flex-col md:flex-row gap-4 bg-white p-4 rounded-[2.5rem] border border-blue-50 shadow-xl shadow-blue-500/5">
                    <div className="flex-1 relative">
                        <MapPin className="absolute left-5 top-1/2 -translate-y-1/2 text-blue-400" size={20} />
                        <input 
                            type="text" 
                            placeholder="Current Location..." 
                            value={searchLocation}
                            onChange={(e) => setSearchLocation(e.target.value)}
                            className="w-full pl-14 pr-4 py-4 bg-blue-50/50 border border-blue-50 rounded-2xl outline-none focus:ring-4 focus:ring-blue-500/5 font-bold"
                        />
                        <button 
                            onClick={findMe}
                            className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white text-blue-600 rounded-xl shadow-sm border border-blue-100 hover:bg-blue-50 transition-all"
                        >
                            <Navigation size={18} className={isLocating ? 'animate-pulse' : ''} />
                        </button>
                    </div>
                    <div className="md:w-64 relative">
                        <StethoscopeIcon className="absolute left-5 top-1/2 -translate-y-1/2 text-blue-400" size={20} />
                        <select 
                            value={selectedDept}
                            onChange={(e) => setSelectedDept(e.target.value)}
                            className="w-full pl-14 pr-10 py-4 bg-blue-50/50 border border-blue-50 rounded-2xl outline-none appearance-none font-bold text-slate-700"
                        >
                            <option value="All">All Departments</option>
                            <option value="Cardiology">Cardiology</option>
                            <option value="Neurology">Neurology</option>
                            <option value="Therapy">Therapy</option>
                            <option value="Orthopedic">Orthopedic</option>
                        </select>
                    </div>
                </div>
                <div className="lg:col-span-4 flex items-center justify-center bg-blue-600 rounded-[2.5rem] text-white p-6 shadow-xl shadow-blue-500/20">
                    <div className="text-center">
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80">Network Status</p>
                        <p className="text-xl font-black mt-1">12 Specialists Online</p>
                    </div>
                </div>
            </div>

            {showBooking && (
                <div className="bg-white p-10 rounded-[3rem] shadow-2xl border border-blue-50 animate-in fade-in slide-in-from-top-6 duration-500">
                    <div className="flex items-center gap-4 mb-10">
                        <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
                            <Building2 size={24} />
                        </div>
                        <h3 className="text-2xl font-black text-slate-900">Select Medical Expert</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                        {filteredDoctors.map(doc => (
                            <div 
                                key={doc._id} 
                                onClick={() => setSelectedDoctor(doc)}
                                className={`p-8 rounded-[2.5rem] border-2 cursor-pointer transition-all duration-300 relative group ${selectedDoctor?._id === doc._id ? 'border-blue-600 bg-blue-50 shadow-xl shadow-blue-600/10' : 'border-blue-50 hover:border-blue-200 bg-white'}`}
                            >
                                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-blue-50 mb-4 group-hover:scale-110 transition-transform">
                                    <UserIcon size={32} className="text-blue-600" />
                                </div>
                                <p className="font-black text-slate-900 text-lg leading-tight">{doc.name}</p>
                                <p className="text-xs text-blue-600 font-bold uppercase tracking-widest mt-2">{doc.specialty}</p>
                                {selectedDoctor?._id === doc._id && (
                                    <div className="absolute top-4 right-4 text-blue-600">
                                        <CheckCircle size={24} />
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    {selectedDoctor && (
                        <div className="mt-10 p-10 bg-blue-50/50 rounded-[3rem] border border-blue-100/50">
                            <form onSubmit={handleBook} className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end">
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Consultation Date</label>
                                    <input type="date" required className="w-full p-5 bg-white border border-blue-100 rounded-2xl outline-none focus:ring-4 focus:ring-blue-500/10 font-bold" value={date} onChange={e => setDate(e.target.value)} />
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Available Slot</label>
                                    <select required className="w-full p-5 bg-white border border-blue-100 rounded-2xl outline-none focus:ring-4 focus:ring-blue-500/10 font-bold text-slate-700" value={time} onChange={e => setTime(e.target.value)}>
                                        <option value="">Choose a Time</option>
                                        {selectedDoctor.availability.map(t => <option key={t} value={t}>{t}</option>)}
                                    </select>
                                </div>
                                <button className="bg-blue-600 text-white p-5 rounded-2xl font-black hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/30 active:scale-95">Confirm Appointment</button>
                            </form>
                        </div>
                    )}
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                {/* Left: Your Appointments */}
                <div className="lg:col-span-7 space-y-8">
                    <h3 className="text-2xl font-black text-slate-900 flex items-center gap-3">
                        <Calendar className="text-blue-600" /> 
                        Upcoming Schedule
                    </h3>
                    {appointments.length === 0 ? (
                        <div className="bg-white p-20 rounded-[3rem] border-2 border-dashed border-blue-100 text-center flex flex-col items-center">
                            <Clock size={48} className="text-blue-100 mb-6" />
                            <p className="text-slate-400 font-bold">No consultations scheduled yet.</p>
                            <button onClick={() => setShowBooking(true)} className="mt-4 text-blue-600 font-black text-xs uppercase tracking-widest hover:underline">Start Discovery</button>
                        </div>
                    ) : (
                        <div className="grid gap-6">
                            {appointments.map(app => (
                                <div key={app._id} className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-blue-500/5 border border-blue-50 flex items-center justify-between group hover:border-blue-300 transition-all">
                                    <div className="flex items-center gap-6">
                                        <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                                            <UserIcon size={32} />
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-black text-slate-900">{app.doctorName}</h4>
                                            <p className="text-xs text-blue-600 font-bold uppercase tracking-widest mt-1">{app.specialty}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className="flex flex-col items-end">
                                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{app.date}</p>
                                            <p className="text-lg font-black text-slate-900">{app.time}</p>
                                        </div>
                                        <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
                                            <CheckCircle size={24} />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Right: Nearby Facilities Discover */}
                <div className="lg:col-span-5 space-y-8">
                    <h3 className="text-2xl font-black text-slate-900 flex items-center gap-3">
                        <Building2 className="text-blue-600" /> 
                        Nearby Facilities
                    </h3>
                    <div className="space-y-4">
                        {nearbyHospitals.map(hosp => (
                            <div key={hosp.id} className="bg-white p-6 rounded-[2rem] border border-blue-50 shadow-lg shadow-blue-500/5 flex items-center justify-between hover:scale-[1.02] transition-all">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                                        <Building2 size={24} />
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-900">{hosp.name}</p>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{hosp.depts[0]} • {hosp.rating} ⭐</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-black text-blue-600">{hosp.dist}</p>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Distance</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="p-8 bg-slate-900 rounded-[2.5rem] text-white relative overflow-hidden">
                        <div className="relative z-10">
                            <p className="text-lg font-black mb-2 leading-tight">Need Urgent Care?</p>
                            <p className="text-xs text-slate-400 leading-relaxed mb-6">Connect with a virtual specialist in under 60 seconds.</p>
                            <button className="w-full py-4 bg-blue-600 rounded-2xl font-black hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/20">
                                Launch Tele-Health
                            </button>
                        </div>
                        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Appointments;
