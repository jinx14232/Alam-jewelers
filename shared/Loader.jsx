
import './Loader.css'
export default function Loader({
    variant = 'section',
    message = 'Please wait...',
}) {
    return (
        <div className={`loader loader--${variant}`} role="status">
            <div className="loader-spinner"></div>
            {message && <p>{message}</p>}
        </div>
    );
}