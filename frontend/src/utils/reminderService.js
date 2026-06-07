import { sendNotification } from './notifications';

let reminderInterval = null;

export const startReminderCheck = (medications, onReminderTriggered) => {
    if (reminderInterval) clearInterval(reminderInterval);

    const triggeredThisMinute = new Set();

    reminderInterval = setInterval(() => {
        const now = new Date();
        const currentTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
        
        console.log(`Checking reminders at ${currentTime}... Found: ${medications.length}`);

        medications.forEach(med => {
            const today = now.toISOString().split('T')[0];
            const takenToday = med.lastTaken && med.lastTaken.split('T')[0] === today;
            const triggerKey = `${med._id}-${currentTime}`;
            
            if (takenToday || triggeredThisMinute.has(triggerKey)) return;

            const isDueScheduled = med.scheduleTimes.includes(currentTime);
            
            let isDueSnooze = false;
            if (med.snoozeUntil) {
                const snoozeDate = new Date(med.snoozeUntil);
                const snoozeTimeStr = `${String(snoozeDate.getHours()).padStart(2, '0')}:${String(snoozeDate.getMinutes()).padStart(2, '0')}`;
                isDueSnooze = snoozeTimeStr === currentTime;
            }

            if (isDueScheduled || isDueSnooze) {
                console.log(`🔔 Triggering reminder for ${med.name}`);
                sendNotification(`Time for ${med.name}!`, {
                    body: `It's ${currentTime}. Please take your dosage: ${med.dosage}`,
                    tag: med._id,
                    requireInteraction: true
                });
                
                triggeredThisMinute.add(triggerKey);
                if (onReminderTriggered) onReminderTriggered(med);
            }
        });

        // Cleanup set occasionally
        if (now.getSeconds() < 30 && triggeredThisMinute.size > 50) {
            triggeredThisMinute.clear();
        }
    }, 30000); // Check every 30 seconds for accuracy
};

export const stopReminderCheck = () => {
    if (reminderInterval) clearInterval(reminderInterval);
};
