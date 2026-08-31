const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export const getCountdownEvent = async () => {
    try {
        const response = await fetch(`${API_URL}/api/events/countdown`);
        
        if (!response.ok) {
            throw new Error(`Failed to fetch event: ${response.status} ${response.statusText}`);
        }
        
        return await response.json();
    } catch (error) {
        console.error("API Service Error:", error);
        throw error;
    }
};
