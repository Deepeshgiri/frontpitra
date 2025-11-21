import { useSelector } from 'react-redux'
import { Navigate, useLocation } from 'react-router-dom'

export default function ProtectedRoute({ children, roles }) {
	const { user } = useSelector(s => s.auth)
	const loc = useLocation()
	if (!user) return <Navigate to="/login" state={{ from: loc }} replace />
	if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />
	return children
}
