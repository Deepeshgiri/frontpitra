import { Link, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { logout } from '../../store/slices/authSlice'
import { useState } from 'react'

export default function NavBar() {
	const { user } = useSelector(s => s.auth)
	const { items } = useSelector(s => s.cart)
	const dispatch = useDispatch()
	const navigate = useNavigate()
	const [isMenuOpen, setIsMenuOpen] = useState(false)
	const [isProfileOpen, setIsProfileOpen] = useState(false)
	const [searchQuery, setSearchQuery] = useState('')

	const handleSearch = (e) => {
		e.preventDefault()
		if (searchQuery.trim()) {
			navigate(`/products?q=${encodeURIComponent(searchQuery.trim())}`)
			setSearchQuery('')
		}
	}

	return (
		<nav className="nature-nav sticky top-0 z-50">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="flex justify-between items-center h-16 lg:h-20">
					{/* Mobile menu button */}
					<button
						onClick={() => setIsMenuOpen(!isMenuOpen)}
						className="md:hidden p-2 rounded-md text-neutral-700 hover:text-gold transition-colors"
					>
						<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
						</svg>
					</button>

					{/* Logo */}
					<Link to="/" className="flex-shrink-0 flex items-center group">
						<div className="text-xl sm:text-2xl lg:text-3xl font-bold gold-accent serif-heading">
							Pietradair
						</div>
					</Link>

					{/* Desktop Navigation */}
					<div className="hidden md:flex md:items-center md:space-x-2 lg:space-x-4">
						<Link to="/" className="nav-link px-3 lg:px-4 py-2 text-sm lg:text-base font-medium">
							Home
						</Link>
						<Link to="/products" className="nav-link px-3 lg:px-4 py-2 text-sm lg:text-base font-medium">
							Collections
						</Link>
						<Link to="/categories" className="nav-link px-3 lg:px-4 py-2 text-sm lg:text-base font-medium">
							Craft Stories
						</Link>
					</div>

					{/* Search Bar - Desktop */}
					<div className="hidden lg:flex flex-1 max-w-lg mx-8">
						<form onSubmit={handleSearch} className="relative w-full">
							<input
								type="text"
								value={searchQuery}
								onChange={(e) => setSearchQuery(e.target.value)}
								placeholder="Search products..."
								className="w-full pl-10 pr-4 py-2 lg:py-3 bg-sand border border-beige rounded-full focus:ring-2 focus:ring-gold focus:border-gold transition-all placeholder-gray-500 text-sm lg:text-base"
							/>
							<svg className="absolute left-3 top-2.5 lg:top-3.5 h-5 w-5 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
							</svg>
						</form>
					</div>

					{/* Action Icons */}
					<div className="flex items-center space-x-2 sm:space-x-3 lg:space-x-4">
						{user && (
							<Link to="/wishlist" className="hidden sm:flex p-2 lg:p-3 text-neutral-700 hover:text-fire-500 transition-all hover:bg-white/50 rounded-full">
								<svg className="w-5 h-5 lg:w-6 lg:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
								</svg>
							</Link>
						)}
						<Link to="/cart" className="relative p-2 lg:p-3 text-neutral-700 hover:text-earth-500 transition-all hover:bg-white/50 rounded-full">
							<svg className="w-5 h-5 lg:w-6 lg:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 11-4 0v-6m4 0V9a2 2 0 10-4 0v4.01" />
							</svg>
							{items.length > 0 && (
								<span className="absolute -top-1 -right-1 element-fire text-white text-xs rounded-full h-4 w-4 lg:h-5 lg:w-5 flex items-center justify-center animate-pulse-glow">
									{items.length}
								</span>
							)}
						</Link>

						{user ? (
							<div className="relative">
								<button
									onClick={() => setIsProfileOpen(!isProfileOpen)}
									className="flex items-center space-x-1 sm:space-x-2 text-gray-700 hover:text-blue-600 transition-colors"
								>
									<div className="w-7 h-7 sm:w-8 sm:h-8 lg:w-10 lg:h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold text-sm lg:text-base">
										{user.name.charAt(0).toUpperCase()}
									</div>
									<span className="hidden lg:block font-medium text-sm lg:text-base">{user.name}</span>
									<svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
									</svg>
								</button>
								{isProfileOpen && (
									<div className="absolute right-0 mt-2 w-48 sm:w-56 bg-white rounded-md shadow-lg py-1 z-50 border">
										<Link
											to="/wishlist"
											onClick={() => setIsProfileOpen(false)}
											className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
										>
											Wishlist
										</Link>
										<Link
											to="/orders"
											onClick={() => setIsProfileOpen(false)}
											className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
										>
											My Orders
										</Link>

										{user.role === 'customer' && (
											<Link
												to="/seller/register"
												onClick={() => setIsProfileOpen(false)}
												className="block px-4 py-2 text-sm text-blue-600 hover:bg-gray-100"
											>
												Become a Seller
											</Link>
										)}
										{user.role === 'seller' && (
											<Link
												to="/seller/dashboard"
												onClick={() => setIsProfileOpen(false)}
												className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
											>
												Seller Dashboard
											</Link>
										)}
										{user.role === 'admin' && (
											<Link
												to="/admin"
												onClick={() => setIsProfileOpen(false)}
												className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
											>
												Admin Panel
											</Link>
										)}
										<button
											onClick={() => {
												dispatch(logout());
												navigate('/');
												setIsProfileOpen(false);
											}}
											className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
										>
											Logout
										</button>
									</div>
								)}

							</div>
						) : (
							<div className="flex space-x-1 sm:space-x-2">
								<Link to="/login" className="btn-nature text-xs sm:text-sm px-3 sm:px-4 py-2">
									Login
								</Link>
								<Link to="/register" className="btn-outline text-xs sm:text-sm px-3 sm:px-4 py-2">
									Register
								</Link>
							</div>
						)}
					</div>
				</div>
</div>
				{/* Mobile Menu */}
				{isMenuOpen && (
					<div className="md:hidden border-t border-beige bg-white">
						{/* Mobile Search */}
						<div className="px-4 py-3 border-b border-beige">
							<form onSubmit={handleSearch} className="relative">
								<input
									type="text"
									value={searchQuery}
									onChange={(e) => setSearchQuery(e.target.value)}
									placeholder="Search products..."
									className="w-full pl-10 pr-4 py-2 bg-sand border border-beige rounded-full focus:ring-2 focus:ring-gold focus:border-gold transition-all placeholder-gray-500 text-sm"
								/>
								<svg className="absolute left-3 top-2.5 h-5 w-5 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
								</svg>
							</form>
						</div>

						{/* Mobile Navigation Links */}
						<div className="py-2">
							<Link
								to="/"
								onClick={() => setIsMenuOpen(false)}
								className="block px-4 py-3 text-base font-medium text-neutral-700 hover:text-gold hover:bg-sand transition-colors"
							>
								Home
							</Link>
							<Link
								to="/products"
								onClick={() => setIsMenuOpen(false)}
								className="block px-4 py-3 text-base font-medium text-neutral-700 hover:text-gold hover:bg-sand transition-colors"
							>
								Collections
							</Link>
							<Link
								to="/categories"
								onClick={() => setIsMenuOpen(false)}
								className="block px-4 py-3 text-base font-medium text-neutral-700 hover:text-gold hover:bg-sand transition-colors"
							>
								Craft Stories
							</Link>

							{user && (
								<Link
									to="/wishlist"
									onClick={() => setIsMenuOpen(false)}
									className="block px-4 py-3 text-base font-medium text-neutral-700 hover:text-gold hover:bg-sand transition-colors"
								>
									Wishlist
								</Link>
							)}
						</div>
					</div>
				)}

		</nav>
	)
}
