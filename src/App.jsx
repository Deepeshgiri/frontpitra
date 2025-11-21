import { Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Router from './router'
import NavBar from './components/shared/NavBar'
import Footer from './components/Footer'
import WelcomeDialog from './components/WelcomeDialog'
import LoadingSpinner from './components/LoadingSpinner'
import './styles/theme.css'

export default function App() {
	return (
		<div className="min-h-screen flex flex-col bg-gradient-to-br from-cream-50 via-cream-100 to-gold-50">
			<NavBar />
			<div className="flex-1">
				<Suspense fallback={<LoadingSpinner fullPage />}>
					<Routes>
						{Router}
						<Route path="*" element={<Navigate to="/" replace />} />
					</Routes>
				</Suspense>
			</div>
			<Footer />
			<WelcomeDialog />
		</div>
	)
}

