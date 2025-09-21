import { useState } from 'react';
import { analyzeSentiment } from '../services/api';

export default function AnalyzeForm() {
    const [text, setText] = useState('');
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setResult(null);

        try {
            const data = await analyzeSentiment(text);
            setResult(data);
        } catch (err) {
            setError('Erro ao analisar o texto.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100vh', 
            fontFamily: 'sans-serif',
            padding: '1rem'
        }}>
            <div style={{ width: '100%', maxWidth: '500px' }}>
                <h2 style={{ textAlign: 'center' }}>Análise de sentimentos</h2>
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column' }}>
                    <textarea
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="Digite seu texto aqui"
                        rows="4"
                        style={{ width: '100%', padding: '0.5rem' }}
                    />
                    <button type="submit" style={{ marginTop: '0.5rem', padding: '0.5rem 1rem' }}>
                        Analisar
                    </button>
                </form>

                {loading && <p style={{ textAlign: 'center' }}>Carregando...</p>}
                {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}

                {result && (
                    <div style={{
                        marginTop: '1rem',
                        padding: '0.5rem',
                        border: '1px solid #ccc',
                        textAlign: 'center'
                    }}>
                        <p><strong>Label:</strong> {result.result.label}</p>
                        <p><strong>Score:</strong> {result.result.score.toFixed(3)}</p>
                    </div>
                )}
            </div>
        </div>
    );
}
