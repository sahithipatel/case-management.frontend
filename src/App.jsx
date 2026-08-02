import Navbar from './components/Navbar'
import CaseGrid from './components/CaseGrid'
import LandingPage from './components/LandingPage'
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
        <LandingPage />
      )}
    </>
  )
}

export default App
