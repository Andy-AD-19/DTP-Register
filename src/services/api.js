import axios from 'axios'

const api = axios.create({
	baseURL: 'http://localhost:5000/api', // Change to production URL later
})

api.interceptors.request.use(
	(config) => {
		const token = localStorage.getItem('token')
		if (token) config.headers.Authorization = `Bearer ${token}`
		return config
	},
	(error) => Promise.reject(error)
)

api.interceptors.response.use(
	(response) => response,
	(error) => {
		if (error.response.status === 401) {
			// Token expired/invalid - logout or refresh (for now, logout)
			localStorage.removeItem('token')
			window.location.href = '/login'
		}
		return Promise.reject(error)
	}
)

export default api
