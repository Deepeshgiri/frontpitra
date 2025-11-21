import axios from 'axios'
import { API_CONFIG } from '../config/api'

const api = axios.create({
	baseURL: API_CONFIG.BASE_URL
})

api.interceptors.request.use(config => {
	try {
		const stored = JSON.parse(localStorage.getItem('auth') || 'null')
		if (stored?.token) config.headers.Authorization = `Bearer ${stored.token}`
	} catch {}
	return config
})

export default api