import { useState, useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthContext } from '../contexts/AuthContext'

const NavBar = () => {
	const { role, logout } = useContext(AuthContext)
	const navigate = useNavigate()
	const [isOpen, setIsOpen] = useState(false)

	const handleLogout = () => {
		logout()
		navigate('/login')
	}

	return (
		<nav className='navbar'>
			<div className='nav-container'>
				<Link to='/' className='nav-logo'>
					DTP Reporter
				</Link>
				<button className='nav-toggle' onClick={() => setIsOpen(!isOpen)}>
					☰
				</button>
				<div className={`nav-links ${isOpen ? 'active' : ''}`}>
					{role ? (
						<>
							<Link to='/profile' className='nav-link'>
								Profile
							</Link>
							<Link to='/dtp/mine' className='nav-link'>
								My DTPs
							</Link>
							<Link to='/dtp/new' className='nav-link'>
								Submit New DTP
							</Link>
							{role === 'admin' && (
								<>
									<Link to='/admin/dashboard' className='nav-link'>
										Dashboard
									</Link>
									<Link to='/admin/dtps' className='nav-link'>
										All DTPs
									</Link>
								</>
							)}
							<button className='btn-gradient' onClick={handleLogout}>
								Logout
							</button>
						</>
					) : (
						<>
							<Link to='/login' className='nav-link'>
								Login
							</Link>
							<Link to='/register' className='nav-link'>
								Register
							</Link>
						</>
					)}
				</div>
			</div>
		</nav>
	)
}

export default NavBar
