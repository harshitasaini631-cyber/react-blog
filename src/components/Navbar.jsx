import React from 'react'
import { Link } from 'react-router-dom'
import '../style/navbar.css'
import { useContext } from 'react'
import { ThemeContext } from '../context/ThemeContext'

const Navbar = () => {
    const { theme, toggleTheme } = useContext(ThemeContext);
    return (
        <div class="navbar">
            <Link to="/">Home</Link>
            <Link to="/bollywood">Bollywood</Link>
            <Link to="/hollywood">Hollywood</Link>
            <Link to="/tech">Technology</Link>
            <Link to="/fitness">Fitness</Link>
            <button onClick={toggleTheme}>
                Switch to {theme === "light" ? "Dark 🌙" : "Light ☀️"}
            </button>
        </div>
    )
}

export default Navbar
