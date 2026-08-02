import Navbar from './components/Navbar'
import CaseGrid from './components/CaseGrid'
import { useAuth } from './context/AuthContext'
import './App.css'

function App() {
  const { user } = useAuth()

  return (
    <>
      <Navbar />
      {user ? (
        <>
          <section id="welcome">
            <h1>Welcome back, {user.name.split(' ')[0]}</h1>
          </section>
          <CaseGrid />
        </>
      ) : (
        <section id="center">
          <div>
            <h1>Case Management</h1>
            <p>Log in to view and manage your cases.</p>
          </div>
        </section>
      )}
    </>
  )
}

export default App
