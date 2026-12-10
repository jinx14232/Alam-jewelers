const API_URL = import.meta.env.VITE_API_URL;

export async function apiFetch(endpoint, options = {}) {

    try {
        const response = await fetch(`${API_URL}${endpoint}`, options)
        const result = await response.json()

        if (!response.ok || !result.success) {
            throw new Error(result.message || result.error || 'Something went wrong')
        }
        return result

    } catch (error) {
        console.log(error)
        throw error
    }

};