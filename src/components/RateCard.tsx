import React from 'react';

interface RateCardProps {
    title: string;
    value: string | number;
    subValue?: string;
    icon?: React.ReactNode;
    trend?: 'up' | 'down' | 'neutral';
    loading?: boolean;
}

const RateCard: React.FC<RateCardProps> = ({ title, value, subValue, trend, icon }) => {
    const formatValue = (val: string | number) => {
        let str = typeof val === 'number' ? val.toFixed(4) : String(val);
        const parts = str.split('.');
        parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, " ");
        return parts.join('.');
    };

    return (
        <div className={`glass-card ${trend ? `price-${trend}` : ''}`}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.8rem', marginBottom: '0.5rem' }}>
                {icon && <div style={{ color: 'var(--accent-color)' }}>{icon}</div>}
                <h2 style={{ margin: 0, fontSize: '1.2rem' }}>{title}</h2>
            </div>
            <div className="rate-value">
                {formatValue(value)}
            </div>
            {subValue && <div className="currency-code">{subValue}</div>}
        </div>
    );
};

export default RateCard;
