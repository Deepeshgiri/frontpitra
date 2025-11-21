import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../../api/axios'
import { API_ENDPOINTS } from '../../utils/constants'

export default function Register() {
	const [form, setForm] = useState({ name: '', email: '', password: '', role: 'customer' })
	const [error, setError] = useState('')
	const [loading, setLoading] = useState(false)
	const navigate = useNavigate()

	const handleSubmit = async (e) => {
		e.preventDefault()
		setLoading(true)
		setError('')
		try {
			await api.post(API_ENDPOINTS.AUTH.REGISTER, form)
			navigate('/login')
		} catch (err) {
			setError(err.response?.data?.error || 'Registration failed')
		} finally {
			setLoading(false)
		}
	}

	return (
		<div className="min-h-screen flex items-center justify-center bg-gray-50">
			<div className="max-w-md w-full space-y-8">
				<div>
					<h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
						Create your account
					</h2>
				</div>
				<form className="mt-8 space-y-6" onSubmit={handleSubmit}>
					{error && (
						<div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
							{error}
						</div>
					)}
					<div className="space-y-4">
						<input
							type="text"
							placeholder="Full Name"
							value={form.name}
							onChange={(e) => setForm({ ...form, name: e.target.value })}
							className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
							required
						/>
						<input
							type="email"
							placeholder="Email address"
							value={form.email}
							onChange={(e) => setForm({ ...form, email: e.target.value })}
							className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
							required
						/>
						<input
							type="password"
							placeholder="Password"
							value={form.password}
							onChange={(e) => setForm({ ...form, password: e.target.value })}
							className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
							required
						/>
						<select
							value={form.role}
							onChange={(e) => setForm({ ...form, role: e.target.value })}
							className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
						>
							<option value="customer">Customer</option>
							<option value="seller">Seller</option>
						</select>
					</div>
					<button
						type="submit"
						disabled={loading}
						className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
					>
						{loading ? 'Creating account...' : 'Register'}
					</button>
					<div className="text-center">
						<Link to="/login" className="text-blue-600 hover:underline">
							Already have an account? Sign in
						</Link>
					</div>
				</form>
			</div>
		</div>
	)
}