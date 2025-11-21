import { createSlice } from '@reduxjs/toolkit'

const stored = (() => {
	try { return JSON.parse(localStorage.getItem('auth') || 'null') } catch { return null }
})()

const authSlice = createSlice({
	name: 'auth',
	initialState: stored || { token: null, user: null },
	reducers: {
		setAuth(state, action) {
			state.token = action.payload.token
			state.user = action.payload.user
			localStorage.setItem('auth', JSON.stringify({ token: state.token, user: state.user }))
		},
		logout(state) {
			state.token = null
			state.user = null
			localStorage.removeItem('auth')
		}
	}
})

export const { setAuth, logout } = authSlice.actions
export default authSlice.reducer

