import { useState, useEffect } from 'react';
import axios from 'axios';

function Calculator() {
  const [expression, setExpression] = useState('');
  const [history, setHistory] = useState([]);

  const fetchHistory = async () => {
    const res = await axios.get('http://localhost:5000/api/history');
    setHistory(res.data);
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const handleButton = (value) => {
    setExpression(prev => prev + value);
  };

  const handleCalculate = async () => {
    if (!expression) return;
    try {
      const res = await axios.post('http://localhost:5000/api/calculate', { expression });
      setExpression(String(res.data.result));
      fetchHistory();
    } catch {
      setExpression('Error');
    }
  };

  const handleClear = () => setExpression('');

  const clearHistory = async () => {
    await axios.delete('http://localhost:5000/api/history');
    fetchHistory();
  };

  const buttons = ['7','8','9','/','4','5','6','*','1','2','3','-','0','.','C','+'];

  const styles = {
    wrapper: { maxWidth: '420px', margin: '40px auto', fontFamily: 'Arial', padding: '0 16px' },
    title: { textAlign: 'center', fontSize: '32px', fontWeight: 'bold', marginBottom: '4px' },
    subtitle: { textAlign: 'center', fontSize: '18px', color: '#3498db', marginBottom: '20px' },
    badge: { textAlign: 'center', color: '#888', marginBottom: '20px', fontSize: '13px' },
    display: { background: '#1a1a2e', color: 'white', padding: '20px', borderRadius: '12px', fontSize: '28px', textAlign: 'right', minHeight: '70px', wordBreak: 'break-all' },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px', marginTop: '12px' },
    btn: { padding: '18px', fontSize: '18px', cursor: 'pointer', borderRadius: '8px', border: '1px solid #ddd', background: '#f5f5f5', fontWeight: 'bold' },
    clearBtn: { padding: '18px', fontSize: '18px', cursor: 'pointer', borderRadius: '8px', border: 'none', background: '#e74c3c', color: 'white', fontWeight: 'bold' },
    equalBtn: { gridColumn: 'span 4', padding: '18px', fontSize: '20px', background: '#3498db', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', marginTop: '4px' },
    historyHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '30px' },
    historyTitle: { fontSize: '18px', fontWeight: 'bold' },
    clearHistBtn: { padding: '6px 14px', background: '#e74c3c', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' },
    historyItem: { padding: '10px 0', borderBottom: '1px solid #eee', fontSize: '15px' },
    noHistory: { color: '#aaa', textAlign: 'center', marginTop: '12px' }
  };

  return (
    <div style={styles.wrapper}>
      <h1 style={styles.title}>Mini Project</h1>
      <p style={styles.subtitle}>MERN Calculator</p>
      <p style={styles.badge}>MongoDB • Express • React • Node.js</p>

      <div style={styles.display}>{expression || '0'}</div>

      <div style={styles.grid}>
        {buttons.map(btn => (
          <button
            key={btn}
            onClick={() => btn === 'C' ? handleClear() : handleButton(btn)}
            style={btn === 'C' ? styles.clearBtn : styles.btn}
          >
            {btn}
          </button>
        ))}
        <button onClick={handleCalculate} style={styles.equalBtn}>=</button>
      </div>

      <div style={styles.historyHeader}>
        <h3 style={styles.historyTitle}>Calculation History</h3>
        <button onClick={clearHistory} style={styles.clearHistBtn}>Clear History</button>
      </div>

      {history.length === 0 ? (
        <p style={styles.noHistory}>No history yet. Make a calculation!</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {history.map(h => (
            <li key={h._id} style={styles.historyItem}>
              {h.expression} = <strong>{h.result}</strong>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Calculator;