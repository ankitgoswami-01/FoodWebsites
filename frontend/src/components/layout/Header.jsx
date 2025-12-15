import React from 'react'

export default function Header() {
  return (
      <header className="header">
      {/* LEFT */}
      <div className="header-left">
        <h3>Home</h3>
      </div>

      {/* RIGHT */}
      <div className="header-right">
        <div className="user-info">
          <img
            src="/avatar.png"
            alt="user"
            className="user-avatar"
          />
          <span className="user-name">Ankit Goswami</span>
        </div>
      </div>
    </header>
  )
}
