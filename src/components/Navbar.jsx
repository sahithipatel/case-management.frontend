import { useEffect, useRef, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import LoginModal from './LoginModal'
import './Navbar.css'

function initials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .toUpperCase()
}

export default function Navbar() {
  const { user, logout } = useAuth()
  const [loginOpen, setLoginOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <>
      <nav className="navbar">
        <div className="navbar-logo">
          <img src="/logo.png" alt="Case Management logo" className="navbar-logo-icon" />
          Case Management
        </div>

        <div className="navbar-right">
          {user ? (
            <div className="account-menu" ref={menuRef}>
              <button
                className="account-icon"
                onClick={() => setMenuOpen((open) => !open)}
                aria-label="Account menu"
              >
                {initials(user.name)}
              </button>
              {menuOpen && (
                <div className="account-dropdown">
                  <div className="account-info">
                    <div className="account-avatar">{initials(user.name)}</div>
                    <div>
                      <div className="account-name">{user.name}</div>
                      <div className="account-role">{user.role}</div>
                      <div className="account-email">{user.email}</div>
                    </div>
                  </div>
                  <button
                    className="logout-btn"
                    onClick={() => {
                      logout()
                      setMenuOpen(false)
                    }}
                  >
                    Log out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button className="login-btn" onClick={() => setLoginOpen(true)}>
              Log in
            </button>
          )}
        </div>
      </nav>

      {loginOpen && <LoginModal onClose={() => setLoginOpen(false)} />}
    </>
  )
}
