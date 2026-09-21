import { createContext, useContext, useEffect, useState } from 'react';
import { 
    onAuthStateChanged, 
    signInWithEmailAndPassword, 
    createUserWithEmailAndPassword, 
    signOut,
    GoogleAuthProvider,
    signInWithPopup
} from 'firebase/auth';
import { auth } from '../firebase';

const AuthContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
    return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
    // Mock login for development without real Firebase project connected
    const isMock = auth.app.options.apiKey === "mock-api-key";

    const [currentUser, setCurrentUser] = useState(() => {
        if (isMock && typeof window !== 'undefined') {
            const savedUser = localStorage.getItem('nm_user');
            return savedUser ? JSON.parse(savedUser) : null;
        }
        return null;
    });
    const [loading, setLoading] = useState(() => !isMock);

    const login = (email, password) => {
        if (isMock) {
            const uid = `mock-${btoa(email).substring(0, 8)}`;
            const user = { uid, email, accessToken: uid };
            setCurrentUser(user);
            localStorage.setItem('nm_user', JSON.stringify(user));
            return Promise.resolve();
        }
        return signInWithEmailAndPassword(auth, email, password);
    };

    const signup = (email, password) => {
        if (isMock) {
            const uid = `mock-${btoa(email).substring(0, 8)}`;
            const user = { uid, email, accessToken: uid };
            setCurrentUser(user);
            localStorage.setItem('nm_user', JSON.stringify(user));
            return Promise.resolve();
        }
        return createUserWithEmailAndPassword(auth, email, password);
    };

    const logout = () => {
        localStorage.removeItem('nm_user');
        if (isMock) {
            setCurrentUser(null);
            return Promise.resolve();
        }
        return signOut(auth);
    };

    const loginWithGoogle = () => {
        if (isMock) {
            const email = 'google-user@example.com';
            const uid = `mock-${btoa(email).substring(0, 8)}`;
            const user = { uid, email, accessToken: uid };
            setCurrentUser(user);
            localStorage.setItem('nm_user', JSON.stringify(user));
            return Promise.resolve();
        }
        const provider = new GoogleAuthProvider();
        return signInWithPopup(auth, provider);
    };

    useEffect(() => {
        if (isMock) return;

        // Safety timeout: if Firebase doesn't respond in 5 seconds, stop loading
        const safetyTimeout = setTimeout(() => {
            setLoading(false);
        }, 5000);

        const unsubscribe = onAuthStateChanged(auth, (user) => {
            setCurrentUser(user);
            setLoading(false);
            clearTimeout(safetyTimeout);
        });

        return () => {
            unsubscribe();
            clearTimeout(safetyTimeout);
        };
    }, [isMock]);

    const value = {
        currentUser,
        login,
        signup,
        logout,
        loginWithGoogle,
        isMock
    };

    return (
        <AuthContext.Provider value={value}>
            {loading ? (
                <div className="min-h-screen flex items-center justify-center bg-blue-50">
                    <div className="flex flex-col items-center gap-4">
                        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                        <p className="text-blue-600 font-bold animate-pulse">Initializing NeverMiss...</p>
                    </div>
                </div>
            ) : children}
        </AuthContext.Provider>
    );
};
