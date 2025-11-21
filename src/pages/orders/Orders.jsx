import { useEffect, useState } from 'react'
import api from '../../api/axios'
import { API_ENDPOINTS } from '../../utils/constants'

export default function Orders() {
	const [orders, setOrders] = useState([])
	useEffect(() => {
		api.get(API_ENDPOINTS.ORDERS.ME).then(r => setOrders(r.data.orders || [])).catch(() => {})
	}, [])
	return (
		<div className="p-4">
			<h1 className="text-xl font-semibold">My Orders</h1>
			<div className="mt-4 grid gap-3">
				{orders.map(o => (
					<div key={o.id} className="border rounded p-3">
						<div>Order #{o.id}</div>
						<div className="text-sm">Total: ${Number(o.total).toFixed(2)} | Status: {o.status}</div>
					</div>
				))}
				{orders.length === 0 && <div>No orders yet.</div>}
			</div>
		</div>
	)
}

