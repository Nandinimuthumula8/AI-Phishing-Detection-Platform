
import { useState, useEffect } from 'react'
import './App.css'

import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js'

import { Doughnut } from 'react-chartjs-2'

ChartJS.register(ArcElement, Tooltip, Legend)

function App() {
  const [url, setUrl] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [history, setHistory] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('All')

  // Fetch scan history from backend
  async function fetchHistory() {
    try {
      const response = await fetch(
        'https://ai-phishing-detection-platform-7i4k.onrender.com/history'
      )

      const data = await response.json()
      setHistory(data)

    } catch (error) {
      console.log('Unable to load scan history')
    }
  }

  // Load history when application starts
  useEffect(() => {
    fetchHistory()
  }, [])

  // Dashboard statistics
  const totalScans = history.length

  const safeScans = history.filter(
    (item) => item.prediction === 'Likely Safe'
  ).length

  const phishingScans = history.filter(
    (item) => item.prediction === 'Potential Phishing'
  ).length

  // Search and filter history
  const filteredHistory = history.filter((item) => {
    const matchesSearch = item.url
      .toLowerCase()
      .includes(searchTerm.toLowerCase())

    const matchesFilter =
      filterType === 'All' ||
      item.prediction === filterType

    return matchesSearch && matchesFilter
  })

  // Doughnut chart data
  const chartData = {
    labels: ['Safe URLs', 'Potential Phishing'],
    datasets: [
      {
        data: [safeScans, phishingScans],
        backgroundColor: ['#22c55e', '#ef4444'],
        borderColor: ['#14532d', '#7f1d1d'],
        borderWidth: 2
      }
    ]
  }

  // Chart settings
  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: '#ffffff'
        }
      }
    }
  }

  // Scan website URL
  async function scanURL() {
    if (!url.trim()) {
      setResult({
        error: 'Please enter a website URL!'
      })
      return
    }

    setLoading(true)
    setResult(null)

    try {
      const response = await fetch(
      `https://ai-phishing-detection-platform-7i4k.onrender.com/scan?url=${encodeURIComponent(url)}`
      const data = await response.json()

      // Display URL validation errors
      if (
        data.message === 'Please enter a valid website URL' ||
        data.message === 'Please enter a URL'
      ) {
        setResult({
          error: data.message
        })
        return
      }

      if (!response.ok) {
        throw new Error('URL scanning failed')
      }

      // Display scan result
      setResult(data)

      // Refresh history after successful scan
      await fetchHistory()

    } catch (error) {
      setResult({
        error: 'Backend connection failed!'
      })

    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">

      {/* Navigation Bar */}
      <nav className="navbar">
        <h2>🛡️ PhishGuard AI</h2>
        <span>AI Security Platform</span>
      </nav>

      <main className="container">

        <h1>AI-Powered Phishing Detection</h1>

        {/* Analytics Chart */}
        <div className="analytics">

          <h2>📊 Phishing Detection Analytics</h2>

          <div className="chart-container">
            <Doughnut
              data={chartData}
              options={chartOptions}
            />
          </div>

        </div>

        {/* Dashboard Statistics */}
        <div className="stats">

          <div className="stat-card">
            <h3>Total Scans</h3>
            <h2>{totalScans}</h2>
          </div>

          <div className="stat-card">
            <h3>Safe URLs</h3>
            <h2>{safeScans}</h2>
          </div>

          <div className="stat-card">
            <h3>Phishing URLs</h3>
            <h2>{phishingScans}</h2>
          </div>

        </div>

        <p>Check your website URL before you click!</p>

        {/* URL Scanner */}
        <div className="scanner">

          <h2>Website URL Scanner</h2>

          <input
            type="text"
            placeholder="Enter website URL here..."
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />

          <button
            onClick={scanURL}
            disabled={loading}
          >
            {loading ? 'Scanning...' : 'Scan URL'}
          </button>

          {/* Scan Result */}
          {result && (
            <div className="result">

              {result.error ? (
                <p>{result.error}</p>
              ) : (
                <>
                  <h3>Scan Result</h3>

                  <p>
                    <strong>URL:</strong> {result.url}
                  </p>

                  <h2>{result.prediction}</h2>

                  <p>
                    <strong>Risk Level:</strong> {result.risk}
                  </p>

                  <p>{result.message}</p>
                </>
              )}

            </div>
          )}

        </div>

        {/* Recent Scan History */}
        <div className="history">

          <h2>📋 Recent Scan History</h2>

          {/* Search and Filter */}
          <div className="history-controls">

            <input
              type="text"
              placeholder="Search website URL..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
            >
              <option value="All">All Scans</option>
              <option value="Likely Safe">Safe URLs</option>
              <option value="Potential Phishing">
                Phishing URLs
              </option>
            </select>

          </div>

          {/* History Records */}
          {history.length === 0 ? (
            <p>No scan history available yet.</p>
          ) : filteredHistory.length === 0 ? (
            <p>No matching scan records found.</p>
          ) : (

            <div className="table-container">

              <table className="history-table">

                <thead>
                  <tr>
                    <th>URL</th>
                    <th>Prediction</th>
                    <th>Risk Level</th>
                    <th>Date & Time</th>
                  </tr>
                </thead>

                <tbody>

                  {filteredHistory.map((item) => (
                    <tr key={item.id}>

                      <td>{item.url}</td>

                      <td>
                        <span
                          className={
                            item.prediction === 'Likely Safe'
                              ? 'safe-label'
                              : 'phishing-label'
                          }
                        >
                          {item.prediction}
                        </span>
                      </td>

                      <td>{item.risk}</td>

                      <td>{item.scan_time}</td>

                    </tr>
                  ))}

                </tbody>

              </table>

            </div>

          )}

        </div>

        {/* Information and Awareness Tips */}
        <div className="info">

          <h3>🛡️ Why use PhishGuard AI?</h3>

          <p>✔ Detect suspicious website URLs</p>
          <p>✔ AI-based threat prediction</p>
          <p>✔ Improve online security awareness</p>

          <h3>⚠️ Phishing Awareness Tips</h3>

          <p>1. Always check the website URL before clicking.</p>
          <p>2. Never share passwords or OTPs through unknown links.</p>
          <p>3. Avoid clicking suspicious email attachments.</p>
          <p>4. Check for spelling mistakes in website addresses.</p>
          <p>5. Use two-factor authentication for your accounts.</p>

        </div>

        <p className="disclaimer">
          Note: PhishGuard AI is an experimental detection tool.
          A Likely Safe result does not guarantee that a website is safe.
        </p>

      </main>

    </div>
  )
}

export default App
