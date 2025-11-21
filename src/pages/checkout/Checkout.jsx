import { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { clearCart } from '../../store/slices/cartSlice'
import api from '../../api/axios'
import Toast from '../../components/Toast'
import LazyImage from '../../components/LazyImage'
import { API_ENDPOINTS } from '../../utils/constants'

export default function Checkout() {
	const navigate = useNavigate()
	const dispatch = useDispatch()
	const cartItems = useSelector(state => state.cart?.items || [])
	const [loading, setLoading] = useState(false)
	const [formData, setFormData] = useState({
		shippingAddress: '',
		city: '',
		postalCode: '',
		country: '',
		paymentMethod: 'stripe'
	})
	const [couponCode, setCouponCode] = useState('')
	const [discount, setDiscount] = useState(0)
	const [couponError, setCouponError] = useState('')
	const [toast, setToast] = useState(null)
	const [currentStep, setCurrentStep] = useState(1)
	const [errors, setErrors] = useState({})

	const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.qty), 0)
	const total = subtotal - discount

	const validateForm = () => {
		const newErrors = {}
		if (!formData.shippingAddress) newErrors.shippingAddress = 'Address is required'
		if (!formData.city) newErrors.city = 'City is required'
		if (!formData.postalCode) newErrors.postalCode = 'Postal code is required'
		if (!formData.country) newErrors.country = 'Country is required'
		setErrors(newErrors)
		return Object.keys(newErrors).length === 0
	}

	const applyCoupon = async () => {
		if (!couponCode) return
		try {
			const res = await api.post(API_ENDPOINTS.COUPONS.VALIDATE, {
				code: couponCode,
				amount: subtotal
			})
			setDiscount(res.data.discount)
			setCouponError('')
			setToast({ message: `Coupon applied! You saved $${res.data.discount.toFixed(2)}`, type: 'success' })
		} catch (err) {
			setCouponError(err.response?.data?.error || 'Invalid coupon')
			setDiscount(0)
		}
	}

	const handleSubmit = async (e) => {
		e.preventDefault()
		if (!validateForm()) {
			setToast({ message: 'Please fill in all required fields', type: 'error' })
			return
		}
		setLoading(true)
		try {
			const orderData = {
				items: cartItems.map(item => ({
					productId: item.id,
					quantity: item.qty
				})),
				sellerId: cartItems[0]?.sellerId || 1,
				couponCode: couponCode || undefined,
				discount,
				shippingAddress: formData
			}
			const res = await api.post(API_ENDPOINTS.ORDERS.LIST, orderData)
			if (res.data.clearCart) {
				dispatch(clearCart())
			}
			setToast({ message: 'Order placed successfully!', type: 'success' })
			setTimeout(() => navigate('/orders'), 1500)
		} catch (err) {
			setToast({ message: 'Checkout failed: ' + (err.response?.data?.error || err.message), type: 'error' })
		} finally {
			setLoading(false)
		}
	}

	if (cartItems.length === 0) {
		return (
			<div className="min-h-screen bg-beige flex items-center justify-center">
				<div className="nature-card p-12 text-center max-w-md">
					<div className="text-6xl mb-6">🛒</div>
					<h1 className="text-2xl font-bold serif-heading text-charcoal mb-4">Your cart is empty</h1>
					<p className="text-neutral-600 mb-8">Add some beautiful Pietradair pieces to get started</p>
					<button onClick={() => navigate('/products')} className="btn-nature px-8 py-3">
						Explore Collections
					</button>
				</div>
			</div>
		)
	}

	return (
		<div className="min-h-screen bg-beige">
			{/* Header */}
			<div className="bg-white border-b border-sand">
				<div className="max-w-6xl mx-auto px-4 py-8">
					<div className="flex items-center justify-between">
						<h1 className="text-3xl font-bold serif-heading text-charcoal">Secure Checkout</h1>
						<div className="flex items-center space-x-2 text-sm text-neutral-600">
							<span className="w-3 h-3 bg-green-400 rounded-full"></span>
							<span>SSL Secured</span>
						</div>
					</div>
					
					{/* Progress Steps */}
					<div className="flex items-center mt-8 space-x-4">
						{[1, 2, 3].map((step) => (
							<div key={step} className="flex items-center">
								<div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
									step <= currentStep ? 'element-gold text-white' : 'bg-sand text-neutral-600'
								}`}>
									{step}
								</div>
								<span className={`ml-2 text-sm ${
									step <= currentStep ? 'text-charcoal font-medium' : 'text-neutral-500'
								}`}>
									{step === 1 ? 'Shipping' : step === 2 ? 'Payment' : 'Review'}
								</span>
								{step < 3 && <div className="w-12 h-0.5 bg-sand mx-4"></div>}
							</div>
						))}
					</div>
				</div>
			</div>

			<div className="max-w-6xl mx-auto px-4 py-12">
				<div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
					{/* Main Form */}
					<div className="lg:col-span-2 space-y-8">
						{/* Shipping Information */}
						<div className="nature-card p-8">
							<h2 className="text-xl font-semibold serif-heading text-charcoal mb-6 flex items-center">
								<span className="w-8 h-8 element-gold rounded-full flex items-center justify-center text-white mr-3 text-sm">🚚</span>
								Shipping Information
							</h2>
							<form onSubmit={handleSubmit} className="space-y-6">
								<div>
									<label className="block text-sm font-medium text-charcoal mb-2">Street Address *</label>
									<input
										type="text"
										placeholder="123 Main Street, Apt 4B"
										value={formData.shippingAddress}
										onChange={(e) => setFormData({...formData, shippingAddress: e.target.value})}
										className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-gold focus:border-gold transition-all ${
											errors.shippingAddress ? 'border-red-300' : 'border-sand'
										}`}
										required
									/>
									{errors.shippingAddress && <p className="text-red-500 text-sm mt-1">{errors.shippingAddress}</p>}
								</div>
								
								<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
									<div>
										<label className="block text-sm font-medium text-charcoal mb-2">City *</label>
										<input
											type="text"
											placeholder="New York"
											value={formData.city}
											onChange={(e) => setFormData({...formData, city: e.target.value})}
											className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-gold focus:border-gold transition-all ${
												errors.city ? 'border-red-300' : 'border-sand'
											}`}
											required
										/>
										{errors.city && <p className="text-red-500 text-sm mt-1">{errors.city}</p>}
									</div>
									<div>
										<label className="block text-sm font-medium text-charcoal mb-2">Postal Code *</label>
										<input
											type="text"
											placeholder="10001"
											value={formData.postalCode}
											onChange={(e) => setFormData({...formData, postalCode: e.target.value})}
											className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-gold focus:border-gold transition-all ${
												errors.postalCode ? 'border-red-300' : 'border-sand'
											}`}
											required
										/>
										{errors.postalCode && <p className="text-red-500 text-sm mt-1">{errors.postalCode}</p>}
									</div>
								</div>
								
								<div>
									<label className="block text-sm font-medium text-charcoal mb-2">Country *</label>
									<select
										value={formData.country}
										onChange={(e) => setFormData({...formData, country: e.target.value})}
										className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-gold focus:border-gold transition-all ${
											errors.country ? 'border-red-300' : 'border-sand'
										}`}
										required
									>
										<option value="">Select Country</option>
										<option value="US">United States</option>
										<option value="CA">Canada</option>
										<option value="UK">United Kingdom</option>
										<option value="AU">Australia</option>
									</select>
									{errors.country && <p className="text-red-500 text-sm mt-1">{errors.country}</p>}
								</div>
							</form>
						</div>

						{/* Coupon Section */}
						<div className="nature-card p-8">
							<h3 className="text-lg font-semibold serif-heading text-charcoal mb-6 flex items-center">
								<span className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white mr-3 text-sm">🎫</span>
								Promo Code
							</h3>
							<div className="flex gap-4">
								<input
									type="text"
									placeholder="Enter coupon code"
									value={couponCode}
									onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
									className="flex-1 px-4 py-3 border-2 border-sand rounded-xl focus:ring-2 focus:ring-gold focus:border-gold transition-all"
								/>
								<button
									type="button"
									onClick={applyCoupon}
									className="px-6 py-3 bg-green-500 text-white rounded-xl hover:bg-green-600 transition-colors font-medium"
								>
									Apply
								</button>
							</div>
							{couponError && <p className="text-red-500 text-sm mt-3 flex items-center"><span className="mr-2">❌</span>{couponError}</p>}
							{discount > 0 && <p className="text-green-600 text-sm mt-3 flex items-center"><span className="mr-2">✅</span>Coupon applied! You saved ${discount.toFixed(2)}</p>}
						</div>

						{/* Payment Method */}
						<div className="nature-card p-8">
							<h3 className="text-lg font-semibold serif-heading text-charcoal mb-6 flex items-center">
								<span className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white mr-3 text-sm">💳</span>
								Payment Method
							</h3>
							<div className="space-y-4">
								{['stripe', 'paypal'].map((method) => (
									<label key={method} className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all ${
										formData.paymentMethod === method ? 'border-gold bg-gold/5' : 'border-sand hover:border-gold/50'
									}`}>
										<input
											type="radio"
											name="paymentMethod"
											value={method}
											checked={formData.paymentMethod === method}
											onChange={(e) => setFormData({...formData, paymentMethod: e.target.value})}
											className="mr-4 text-gold focus:ring-gold"
										/>
										<div className="flex items-center">
											<span className="text-2xl mr-3">{method === 'stripe' ? '💳' : '🅿️'}</span>
											<div>
												<div className="font-medium text-charcoal">
													{method === 'stripe' ? 'Credit Card' : 'PayPal'}
												</div>
												<div className="text-sm text-neutral-600">
													{method === 'stripe' ? 'Secure payment via Stripe' : 'Pay with your PayPal account'}
												</div>
											</div>
										</div>
									</label>
								))}
							</div>
						</div>
					</div>

					{/* Order Summary */}
					<div className="lg:col-span-1">
						<div className="nature-card p-8 sticky top-8">
							<h2 className="text-xl font-semibold serif-heading text-charcoal mb-6 flex items-center">
								<span className="w-8 h-8 element-gold rounded-full flex items-center justify-center text-white mr-3 text-sm">📋</span>
								Order Summary
							</h2>
							
							{/* Cart Items */}
							<div className="space-y-4 mb-6">
								{cartItems.map(item => (
									<div key={item.id} className="flex items-center space-x-4 p-4 bg-sand/30 rounded-xl">
										<div className="w-16 h-16 bg-white rounded-lg overflow-hidden">
											<LazyImage 
												src={item.image || '/placeholder.jpg'} 
												alt={item.name}
												className="w-full h-full object-cover"
											/>
										</div>
										<div className="flex-1">
											<h4 className="font-medium text-charcoal text-sm">{item.name}</h4>
											<p className="text-neutral-600 text-sm">Qty: {item.qty}</p>
											<p className="font-semibold text-charcoal">${(item.price * item.qty).toFixed(2)}</p>
										</div>
									</div>
								))}
							</div>

							{/* Totals */}
							<div className="border-t border-sand pt-6 space-y-3">
								<div className="flex justify-between text-neutral-600">
									<span>Subtotal</span>
									<span>${subtotal.toFixed(2)}</span>
								</div>
								<div className="flex justify-between text-neutral-600">
									<span>Shipping</span>
									<span className="text-green-600">Free</span>
								</div>
								{discount > 0 && (
									<div className="flex justify-between text-green-600">
										<span>Discount</span>
										<span>-${discount.toFixed(2)}</span>
									</div>
								)}
								<div className="border-t border-sand pt-3">
									<div className="flex justify-between text-xl font-bold text-charcoal">
										<span>Total</span>
										<span>${total.toFixed(2)}</span>
									</div>
								</div>
							</div>

							{/* Place Order Button */}
							<button
								onClick={handleSubmit}
								disabled={loading}
								className="w-full btn-nature py-4 text-lg font-medium mt-8 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
							>
								{loading ? (
									<>
										<svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
											<circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
											<path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
										</svg>
										Processing...
									</>
								) : (
									<>
										🔒 Complete Order - ${total.toFixed(2)}
									</>
								)}
							</button>

							{/* Security Notice */}
							<div className="mt-6 text-center">
								<div className="flex items-center justify-center space-x-2 text-sm text-neutral-600">
									<span>🔒</span>
									<span>Your payment information is secure and encrypted</span>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>

			{toast && (
				<Toast 
					message={toast.message} 
					type={toast.type} 
					onClose={() => setToast(null)} 
				/>
			)}
		</div>
	)
}
