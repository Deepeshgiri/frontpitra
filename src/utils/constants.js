export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    ME: '/auth/me'
  },
  PRODUCTS: {
    LIST: '/products',
    CREATE: '/products',
    UPDATE: (id) => `/products/${id}`,
    DELETE: (id) => `/products/${id}`,
    GET: (id) => `/products/${id}`,
    DELETE_IMAGE: (id, imageId) => `/products/${id}/images/${imageId}`
  },
  CATEGORIES: {
    LIST: '/categories',
    CREATE: '/categories',
    UPDATE: (id) => `/categories/${id}`,
    DELETE: (id) => `/categories/${id}`,
    GET: (slug) => `/categories/${slug}`
  },
  SELLERS: {
    LIST: '/sellers',
    DASHBOARD: '/sellers/dashboard',
    REGISTER: '/sellers/register',
    ME: '/sellers/me',
    PROFILE: '/sellers/profile',
    PAYOUTS: '/sellers/payouts',
    STATUS: (id) => `/sellers/${id}/status`
  },
  ADMIN: {
    STATS: '/admin/stats',
    ORDERS: '/admin/orders',
    SETTINGS: '/admin/settings'
  },
  ORDERS: {
    LIST: '/orders',
    ME: '/orders/me',
    CREATE: '/orders',
    STATUS: (id) => `/orders/${id}/status`
  },
  CMS: {
    BANNERS: '/cms/banners',
    HERO: '/cms/hero',
    BANNER_DELETE: (id) => `/cms/banners/${id}`,
    BANNER_UPDATE: (id) => `/cms/banners/${id}`
  },
  COUPONS: {
    LIST: '/coupons',
    CREATE: '/coupons',
    UPDATE: (id) => `/coupons/${id}`,
    DELETE: (id) => `/coupons/${id}`,
    VALIDATE: '/coupons/validate'
  },
  USERS: {
    LIST: '/users',
    UPDATE: (id) => `/users/${id}`,
    DELETE: (id) => `/users/${id}`
  },
  WISHLIST: {
    LIST: '/wishlist',
    DELETE: (id) => `/wishlist/${id}`
  },
  PAGES: {
    LIST: '/pages',
    CREATE: '/pages',
    UPDATE: (id) => `/pages/${id}`,
    DELETE: (id) => `/pages/${id}`,
    GET: (slug) => `/pages/${slug}`
  },
  FOOTER: {
    ADMIN: '/footer/admin',
    CREATE: '/footer',
    UPDATE: (id) => `/footer/${id}`,
    DELETE: (id) => `/footer/${id}`
  },
  SOCIAL: {
    LIST: '/social',
    ADMIN: '/social/admin',
    CREATE: '/social',
    UPDATE: (id) => `/social/${id}`,
    DELETE: (id) => `/social/${id}`
  },
  CRAFT_STORIES: {
    LIST: '/craft-stories',
    ADMIN: '/craft-stories/admin',
    CREATE: '/craft-stories',
    UPDATE: (id) => `/craft-stories/${id}`,
    DELETE: (id) => `/craft-stories/${id}`
  },
  WELCOME_SURVEY: '/welcome-survey'
}

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  PRODUCTS: '/products',
  SELLER: {
    DASHBOARD: '/seller/dashboard',
    PRODUCTS: '/seller/products',
    ADD_PRODUCT: '/seller/products/new',
    EDIT_PRODUCT: (id) => `/seller/products/${id}/edit`
  }
}

export const USER_ROLES = {
  CUSTOMER: 'customer',
  SELLER: 'seller',
  ADMIN: 'admin'
}

export const TOAST_TYPES = {
  SUCCESS: 'success',
  ERROR: 'error',
  WARNING: 'warning',
  INFO: 'info'
}