import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../../api/axios'
import { useDispatch } from 'react-redux'
import { addToCart } from '../../store/slices/cartSlice.js'

export default function Product() {
  const { id } = useParams()
  const [p, setP] = useState(null)
  const dispatch = useDispatch()
  useEffect(() => {
    api.get(`/products/${id}`).then(r => setP(r.data))
  }, [id])
  if (!p) return <div>Loading...</div>
  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="aspect-square bg-gray-100" />
      <div>
        <h1 className="text-2xl font-semibold">{p.name}</h1>
        <div className="text-lg my-2">${Number(p.price).toFixed(2)}</div>
        <p className="mb-4">{p.description}</p>
        <button className="px-4 py-2 bg-black text-white rounded" onClick={() => dispatch(addToCart({ id: p.id, name: p.name, price: p.price }))}>Add to Cart</button>
      </div>
    </div>
  )
}


