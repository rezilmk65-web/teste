import './StatCard.css';

const StatCard = ({ icon, label, value, gradient, trend }) => {
    return (
        <div className="stat-card card-glass animate-scaleIn">
            <div className="stat-icon-wrapper" style={{ background: gradient }}>
                <span className="stat-icon">{icon}</span>
            </div>
            <div className="stat-content">
                <div className="stat-value">{value}</div>
                <div className="stat-label">{label}</div>
                {trend && (
                    <div className={`stat-trend ${trend > 0 ? 'positive' : 'negative'}`}>
                        <span className="trend-icon">{trend > 0 ? '↑' : '↓'}</span>
                        <span className="trend-value">{Math.abs(trend)}%</span>
                    </div>
                )}
            </div>
        </div>
    );
};

export default StatCard;
