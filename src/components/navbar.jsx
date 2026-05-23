import React from 'react'
import { Link } from 'react-router-dom'

const navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark bg-body-tertiary">
        <div className="container-fluid">
            <a className="navbar-brand" >Arsenal</a>
            <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav">
                <li className="nav-item">
                <Link to="/" className="nav-link" aria-current="page" href="#">Home</Link>
                </li>
                <li className="nav-item">
                <a className="nav-link" href="#">Features</a>
                </li>
                <li className="nav-item">
                <a className="nav-link" href="#">Pricing</a>
                </li>
            </ul>
            </div>
        </div>
    </nav>
  )
}

export default navbar