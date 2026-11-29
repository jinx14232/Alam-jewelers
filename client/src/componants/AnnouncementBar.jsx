const messages = [
    "GOLD & SILVER RATES UPDATED REGULARLY",
    "CRAFTED WITH ELEGANCE",
    "EXPLORE OUR LATEST COLLECTION",
    "VISIT US AT BAHRIA TOWN, ISLAMABAD"
];

export default function AnnouncementBar() {
    return (
        <div className="announcement-bar">
            <div className="announcement-track">
                {[...messages, ...messages].map((message, index) => (
                    <span key={index} className="announcement-item">
                        {message}
                        <span>|</span>
                    </span>
                ))}
            </div>
        </div>
    );
}