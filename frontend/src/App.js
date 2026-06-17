import React, { useState } from 'react';
import axios from 'axios';
import { Bar, Line, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement,
  LineElement, PointElement, ArcElement, Title, Tooltip, Legend
} from 'chart.js';
import './App.css';

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Title, Tooltip, Legend);

const API = 'http://localhost:8000';

const DATASETS = {
  sales: { label: 'Sales', icon: '📈', suggestions: ['Top 5 products by revenue', 'Monthly revenue trend', 'Which region performs best?', 'Revenue by category'] },
  employees: { label: 'Employees', icon: '👥', suggestions: ['Average salary by department', 'Who earns more than 100k?', 'Headcount by location', 'Most experienced employees'] },
  products: { label: 'Products', icon: '📦', suggestions: ['Top rated products', 'Low stock items below 50 units', 'Average price by category', 'Products with rating above 4.5'] },
  orders: { label: 'Orders', icon: '🛒', suggestions: ['Order status breakdown', 'Total revenue by city', 'Average order value', 'Pending orders list'] },
};

const CHART_COLORS = ['#534AB7', '#1D9E75', '#D85A30', '#D4537E', '#378ADD', '#639922', '#BA7517'];

export default function App() {
  const [dataset, setDataset] = useState('sales');
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const analyze = async () => {
    if (!question.trim()) return;
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const { data } = await axios.post(`${API}/analyze`, { question, dataset });
      setResult(data);
    } catch (e) {
      setError('API se error aa gaya. Backend chal raha hai? ANTHROPIC_API_KEY set hai?');
    }
    setLoading(false);
  };

  const chartData = result && result.chartType !== 'none' ? {
    labels: result.chartLabels,
    datasets: [{
      label: result.chartTitle || 'Result',
      data: result.chartValues,
      backgroundColor: result.chartType === 'bar' ? '#534AB7' : CHART_COLORS,
      borderColor: result.chartType === 'line' ? '#534AB7' : 'transparent',
      borderWidth: result.chartType === 'line' ? 2 : 0,
      borderRadius: result.chartType === 'bar' ? 4 : 0,
      fill: false,
      tension: 0.4,
    }]
  } : null;

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { display: result?.chartType === 'doughnut', labels: { color: '#b0b0cc' } },
      title: { display: !!result?.chartTitle, text: result?.chartTitle, color: '#b0b0cc' }
    },
    scales: result?.chartType === 'doughnut' ? {} : {
      x: { grid: { display: false }, ticks: { color: '#b0b0cc' } },
      y: { grid: { color: 'rgba(176,176,204,0.1)' }, ticks: { color: '#b0b0cc' } }
    }
  };

  const ChartComponent = result?.chartType === 'line' ? Line : result?.chartType === 'doughnut' ? Doughnut : Bar;

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="logo">
          <span className="logo-icon">🔍</span>
          <span className="logo-text">DataAnalyst<span className="logo-ai">AI</span></span>
        </div>
        <p className="sidebar-label">Dataset</p>
        {Object.entries(DATASETS).map(([key, ds]) => (
          <button key={key} className={`dataset-btn ${dataset === key ? 'active' : ''}`} onClick={() => { setDataset(key); setResult(null); setQuestion(''); }}>
            <span>{ds.icon}</span> {ds.label}
          </button>
        ))}
        <p className="sidebar-label" style={{ marginTop: '2rem' }}>Quick Queries</p>
        {DATASETS[dataset].suggestions.map(s => (
          <button key={s} className="suggestion-btn" onClick={() => setQuestion(s)}>{s}</button>
        ))}
      </aside>

      <main className="main">
        <div className="topbar">
          <h1 className="page-title">Natural Language Data Analyst</h1>
          <span className="badge">Powered by Claude AI</span>
        </div>

        <div className="query-card">
          <textarea
            className="query-input"
            rows={3}
            placeholder="Apna sawal likho... e.g. Top 5 products by revenue last month"
            value={question}
            onChange={e => setQuestion(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); analyze(); } }}
          />
          <button className="run-btn" onClick={analyze} disabled={loading || !question.trim()}>
            {loading ? '⏳ Analyzing...' : '▶ Analyze'}
          </button>
        </div>

        {error && <div className="error-box">{error}</div>}

        {loading && (
          <div className="loading-box">
            <div className="spinner" />
            <span>SQL generate ho raha hai aur insights nikal rahe hain...</span>
          </div>
        )}

        {result && (
          <div className="results">
            <div className="sql-block">
              <p className="block-label">Generated SQL</p>
              <pre className="sql-code">{result.sql}</pre>
            </div>

            {result.metrics?.length > 0 && (
              <div className="metrics-grid">
                {result.metrics.map((m, i) => (
                  <div key={i} className="metric-card">
                    <p className="metric-label">{m.label}</p>
                    <p className="metric-value">{m.value}</p>
                  </div>
                ))}
              </div>
            )}

            <div className="insight-box">
              💡 {result.insight}
            </div>

            {chartData && result.chartType !== 'none' && (
              <div className="chart-card">
                <ChartComponent data={chartData} options={chartOptions} />
              </div>
            )}

            {result.tableColumns && result.tableRows && (
              <div className="table-wrap">
                <table className="data-table">
                  <thead>
                    <tr>{result.tableColumns.map((c, i) => <th key={i}>{c}</th>)}</tr>
                  </thead>
                  <tbody>
                    {result.tableRows.map((row, i) => (
                      <tr key={i}>{row.map((cell, j) => <td key={j}>{cell}</td>)}</tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
