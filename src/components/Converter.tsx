import React, { useState, useEffect } from 'react';
import { fetchCurrencies } from '../services/nbpService';
import type { CurrencyRate } from '../types';
import { ArrowLeftRight } from 'lucide-react';

const Converter: React.FC = () => {
    const [amount, setAmount] = useState<number>(1);
    const [fromCurrency, setFromCurrency] = useState<string>('PLN');
    const [toCurrency, setToCurrency] = useState<string>('EUR');
    const [rates, setRates] = useState<CurrencyRate[]>([]);
    const [result, setResult] = useState<number | null>(null);

    useEffect(() => {
        const getRates = async () => {
            const data = await fetchCurrencies();
            // Add PLN explicitly as it's the base for NBP table A
            const pln: CurrencyRate = { code: 'PLN', name: 'Polski Złoty', rate: 1.0 };
            setRates([pln, ...data]);
        };
        getRates();
    }, []);

    useEffect(() => {
        if (rates.length > 0) {
            handleConvert();
        }
    }, [amount, fromCurrency, toCurrency, rates]);

    const handleConvert = () => {
        const fromRate = rates.find(r => r.code === fromCurrency)?.rate || 1;
        const toRate = rates.find(r => r.code === toCurrency)?.rate || 1;

        // Formula: Amount * (FromRate / ToRate) 
        // Note: NBP rates are "X PLN for 1 Unit".
        // So 1 EUR = 4.5 PLN.
        // To convert 10 EUR to USD:
        // 10 EUR * 4.5 = 45 PLN.
        // 45 PLN / 4.0 USD_Rate = 11.25 USD.

        const valueInPLN = amount * fromRate;
        const finalValue = valueInPLN / toRate;
        setResult(finalValue);
    };

    const handleSwap = () => {
        setFromCurrency(toCurrency);
        setToCurrency(fromCurrency);
    };

    const formatValue = (val: number) => {
        const parts = val.toFixed(2).split('.');
        parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, " ");
        return parts.join('.');
    };

    return (
        <div className="glass-card" style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'left' }}>
            <h2 style={{ textAlign: 'center' }}>Przelicznik Walut</h2>
            <div style={{ display: 'grid', gap: '1rem', marginTop: '1rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Kwota</label>
                    <input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(Number(e.target.value))}
                        style={{
                            width: '100%',
                            maxWidth: '200px',
                            padding: '0.8rem',
                            borderRadius: '8px',
                            border: '1px solid #334155',
                            color: 'white',
                            background: '#0f172a'
                        }}
                    />
                </div>

                <div style={{ display: 'flex', alignItems: 'end', gap: '1rem' }}>
                    <div style={{ flex: 1 }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Z</label>
                        <select
                            value={fromCurrency}
                            onChange={(e) => setFromCurrency(e.target.value)}
                            style={{
                                width: '100%',
                                padding: '0.8rem',
                                borderRadius: '8px',
                                border: '1px solid #334155',
                                color: 'white',
                                background: '#0f172a'
                            }}
                        >
                            {rates.map(r => (
                                <option key={r.code} value={r.code}>{r.code} - {r.name}</option>
                            ))}
                        </select>
                    </div>

                    <button
                        onClick={handleSwap}
                        style={{
                            padding: '0.8rem',
                            borderRadius: '50%',
                            background: 'var(--card-bg)',
                            border: '1px solid #334155',
                            color: 'var(--text-primary)',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginBottom: '2px' // Align roughly with inputs
                        }}
                        title="Zamień waluty"
                    >
                        <ArrowLeftRight size={20} />
                    </button>

                    <div style={{ flex: 1 }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Na</label>
                        <select
                            value={toCurrency}
                            onChange={(e) => setToCurrency(e.target.value)}
                            style={{
                                width: '100%',
                                padding: '0.8rem',
                                borderRadius: '8px',
                                border: '1px solid #334155',
                                color: 'white',
                                background: '#0f172a'
                            }}
                        >
                            {rates.map(r => (
                                <option key={r.code} value={r.code}>{r.code} - {r.name}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
                    <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Wynik</div>
                    <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--accent-color)' }}>
                        {result ? formatValue(result) : '---'} <span style={{ fontSize: '1rem' }}>{toCurrency}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Converter;
