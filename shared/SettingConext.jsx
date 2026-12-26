import { createContext, useContext, useState, useEffect } from "react";
import { apiFetch } from "./api";

const SettingsContext = createContext(null)

export function SettingsProvider({ children }) {

    const [settings, setSettings] = useState({})
    const [loadingSettings, setLoadingSettings] = useState(true)
    const [settingError, setError] = useState('')

    useEffect(() => {
        fetchSettings()
    }, [])

    const updateSettings = (changes) => {

        setSettings(prev => ({
            ...prev,
            ...changes
        }))
    }

    const fetchSettings = async () => {
        try {
            setError('')
            const res = await apiFetch('/businessSettings')
            setSettings(res.data)
        } catch (error) {
            setError(error.message)
            console.error('Failed to load business settings:', error)
        } finally {
            setLoadingSettings(false)
        }
    }

    return (
        <SettingsContext.Provider
            value={{ settings, loadingSettings, updateSettings, settingError, fetchSettings }}
        >
            {children}
        </SettingsContext.Provider>
    )

}

export function useSettings() {
    return useContext(SettingsContext)
}