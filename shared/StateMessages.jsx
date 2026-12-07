


export function ErrorState({ message, onRetry, title = "Something went wrong!" }) {
    return (
        <div className="error-state">
            <h3>{title}</h3>
            <p>{message}</p>

            <button onClick={onRetry}>
                ↻
            </button>
        </div>
    )
}
export function EmptyState({ title, message }) {
    return (
        <div className="empty-state">
            <h3>{title}</h3>
            <p>{message}</p>
        </div>
    )
}