export const logActivity = async (message: string, context?: any) => {
    try {
        await fetch('http://localhost:3000/api/log', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                message,
                ...context
            }),
        });
    } catch (err) {
        // Silently fail if server is unreachable (logging is optional)
        console.warn('Failed to send log:', err);
    }
};
