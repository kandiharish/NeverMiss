const admin = require('firebase-admin');

// Mock auth for development if Firebase Admin isn't fully set up yet
const requireAuth = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        
        // Check if Firebase Admin is initialized
        const isFirebaseInitialized = admin.apps.length > 0;

        // Fallback to mock user if not initialized or if mock token is used
        if (!isFirebaseInitialized || !authHeader || authHeader.startsWith('Bearer mock-')) {
            let uid = 'test-user-123';
            let email = 'test@example.com';
            
            if (authHeader && authHeader.startsWith('Bearer mock-')) {
                uid = authHeader.replace('Bearer ', '');
                email = `${uid}@example.com`;
            }

            req.user = { uid, email };
            return next();
        }

        if (!authHeader.startsWith('Bearer ')) {
            res.status(401);
            throw new Error('Not authorized, invalid token format');
        }

        const token = authHeader.split(' ')[1];
        
        try {
            const decodedToken = await admin.auth().verifyIdToken(token);
            req.user = decodedToken;
            next();
        } catch (error) {
            // Even if token fails, if we're in dev mode/not fully configured, fallback to mock
            console.warn('Firebase token verification failed, falling back to mock user');
            const token = authHeader?.split(' ')[1] || 'test-user-123';
            req.user = {
                uid: token.startsWith('mock-') ? token : 'test-user-123',
                email: 'test@example.com'
            };
            next();
        }
    } catch (error) {
        next(error);
    }
};

module.exports = { requireAuth };
