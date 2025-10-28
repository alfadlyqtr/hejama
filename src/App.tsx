import { useState } from 'react'
import './App.css'

function App() {
  const [email, setEmail] = useState('')

  return (
    <>
      <main className="landing">
        <section className="hero">
          <h1>Modern booking and operations for clinics</h1>
          <p>Manage appointments, customers, billing, and insights in one place.</p>
          <div className="cta">
            <a className="btn primary" href="#get-started">Get started</a>
            <a className="btn" href="#learn-more">Learn more</a>
          </div>
          <form className="waitlist" onSubmit={(e) => { e.preventDefault(); alert(`Thanks, we will reach out at ${email}`) }}>
            <input
              placeholder="Work email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              required
            />
            <button type="submit">Join waitlist</button>
          </form>
        </section>
        <section id="features" className="features">
          <div className="feature">
            <h3>Scheduling</h3>
            <p>Simple calendar, reminders, and confirmations.</p>
          </div>
          <div className="feature">
            <h3>Billing</h3>
            <p>Plans, usage, and invoices with payment links.</p>
          </div>
          <div className="feature">
            <h3>Analytics</h3>
            <p>Dashboards for conversions, revenue, and utilization.</p>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="container">
          <span> {new Date().getFullYear()} hijama</span>
          <div className="links">
            <a href="#privacy">Privacy</a>
            <a href="#terms">Terms</a>
          </div>
        </div>
      </footer>
    </>
  )
}

export default App
