import React from 'react'
import { Route } from 'react-router-dom'
import ProtectedRoute from './components/shared/ProtectedRoute'
import { lazyWithRetry } from './utils/lazyUtils'

// Lazy load all page components with retry mechanism
const Home = lazyWithRetry(() => import('./pages/home/Home'))
const Login = lazyWithRetry(() => import('./pages/auth/Login'))
const Register = lazyWithRetry(() => import('./pages/auth/Register'))
const Products = lazyWithRetry(() => import('./pages/product/Products'))
const ProductDetail = lazyWithRetry(() => import('./pages/product/ProductDetail'))
const Category = lazyWithRetry(() => import('./pages/category/Category'))
const Categories = lazyWithRetry(() => import('./pages/category/Categories'))
const Cart = lazyWithRetry(() => import('./pages/cart/Cart'))
const Checkout = lazyWithRetry(() => import('./pages/checkout/Checkout'))
const Orders = lazyWithRetry(() => import('./pages/orders/Orders'))
const SellerDashboard = lazyWithRetry(() => import('./pages/seller/Dashboard'))
const SellerProducts = lazyWithRetry(() => import('./pages/seller/Products'))
const SellerOrders = lazyWithRetry(() => import('./pages/seller/Orders'))
const AddProduct = lazyWithRetry(() => import('./pages/seller/AddProduct'))
const SellerAnalytics = lazyWithRetry(() => import('./pages/seller/Analytics'))
const SellerPayouts = lazyWithRetry(() => import('./pages/seller/Payouts'))
const SellerProfile = lazyWithRetry(() => import('./pages/seller/Profile'))
const EditProduct = lazyWithRetry(() => import('./pages/seller/EditProduct'))
const Wishlist = lazyWithRetry(() => import('./pages/Wishlist'))
const AdminDashboard = lazyWithRetry(() => import('./pages/admin/Dashboard'))
const AdminSellers = lazyWithRetry(() => import('./pages/admin/Sellers'))
const AdminProducts = lazyWithRetry(() => import('./pages/admin/Products'))
const AdminOrders = lazyWithRetry(() => import('./pages/admin/Orders'))
const AdminUsers = lazyWithRetry(() => import('./pages/admin/Users'))
const AdminCategories = lazyWithRetry(() => import('./pages/admin/Categories'))
const AdminCMS = lazyWithRetry(() => import('./pages/admin/CMS'))
const CraftStoriesAdmin = lazyWithRetry(() => import('./pages/admin/CraftStoriesAdmin'))
const AdminCoupons = lazyWithRetry(() => import('./pages/admin/Coupons'))
const AdminSettings = lazyWithRetry(() => import('./pages/admin/Settings'))
const PagesAdmin = lazyWithRetry(() => import('./pages/admin/PagesAdmin'))
const FooterAdmin = lazyWithRetry(() => import('./pages/admin/FooterAdmin'))
const StaticPage = lazyWithRetry(() => import('./pages/StaticPage'))
const AboutUs = lazyWithRetry(() => import('./pages/static/AboutUs'))
const PrivacyPolicy = lazyWithRetry(() => import('./pages/static/PrivacyPolicy'))
const TermsConditions = lazyWithRetry(() => import('./pages/static/TermsConditions'))
const ShippingReturns = lazyWithRetry(() => import('./pages/static/ShippingReturns'))
const Contact = lazyWithRetry(() => import('./pages/static/Contact'))
const SocialMediaAdmin = lazyWithRetry(() => import('./pages/admin/SocialMediaAdmin'))
const BannerTest = lazyWithRetry(() => import('./pages/BannerTest'))
const RegisterStore = lazyWithRetry(() => import('./pages/seller/RegisterStore'))

export default (
	<>
		<Route path="/" element={<Home />} />
		<Route path="/login" element={<Login />} />
		<Route path="/register" element={<Register />} />
		<Route path="/products" element={<Products />} />
		<Route path="/product/:slug" element={<ProductDetail />} />
		<Route path="/categories" element={<Categories />} />
		<Route path="/category/:slug" element={<Category />} />
		<Route path="/cart" element={<Cart />} />
		<Route path="/checkout" element={<ProtectedRoute roles={["customer","seller","admin"]}><Checkout /></ProtectedRoute>} />
		<Route path="/orders" element={<ProtectedRoute roles={["customer","seller","admin"]}><Orders /></ProtectedRoute>} />
		<Route path="/seller/dashboard" element={<ProtectedRoute roles={["seller","admin"]}><SellerDashboard /></ProtectedRoute>} />
		<Route path="/seller/products" element={<ProtectedRoute roles={["seller","admin"]}><SellerProducts /></ProtectedRoute>} />
		<Route path="/seller/orders" element={<ProtectedRoute roles={["seller","admin"]}><SellerOrders /></ProtectedRoute>} />
		<Route path="/seller/products/new" element={<ProtectedRoute roles={["seller","admin"]}><AddProduct /></ProtectedRoute>} />
		<Route path="/seller/products/:id/edit" element={<ProtectedRoute roles={["seller","admin"]}><EditProduct /></ProtectedRoute>} />
		<Route path="/seller/analytics" element={<ProtectedRoute roles={["seller","admin"]}><SellerAnalytics /></ProtectedRoute>} />
		<Route path="/seller/payouts" element={<ProtectedRoute roles={["seller","admin"]}><SellerPayouts /></ProtectedRoute>} />
		<Route path="/seller/profile" element={<ProtectedRoute roles={["seller","admin"]}><SellerProfile /></ProtectedRoute>} />
		<Route path="/wishlist" element={<ProtectedRoute roles={["customer","seller","admin"]}><Wishlist /></ProtectedRoute>} />
		<Route path="/admin" element={<ProtectedRoute roles={["admin"]}><AdminDashboard /></ProtectedRoute>} />
		<Route path="/admin/sellers" element={<ProtectedRoute roles={["admin"]}><AdminSellers /></ProtectedRoute>} />
		<Route path="/admin/products" element={<ProtectedRoute roles={["admin"]}><AdminProducts /></ProtectedRoute>} />
		<Route path="/admin/orders" element={<ProtectedRoute roles={["admin"]}><AdminOrders /></ProtectedRoute>} />
		<Route path="/admin/users" element={<ProtectedRoute roles={["admin"]}><AdminUsers /></ProtectedRoute>} />
		<Route path="/admin/categories" element={<ProtectedRoute roles={["admin"]}><AdminCategories /></ProtectedRoute>} />
		<Route path="/admin/cms" element={<ProtectedRoute roles={["admin"]}><AdminCMS /></ProtectedRoute>} />
		<Route path="/admin/craft-stories" element={<ProtectedRoute roles={["admin"]}><CraftStoriesAdmin /></ProtectedRoute>} />
		<Route path="/admin/coupons" element={<ProtectedRoute roles={["admin"]}><AdminCoupons /></ProtectedRoute>} />
		<Route path="/admin/settings" element={<ProtectedRoute roles={["admin"]}><AdminSettings /></ProtectedRoute>} />
		<Route path="/admin/pages" element={<ProtectedRoute roles={["admin"]}><PagesAdmin /></ProtectedRoute>} />
		<Route path="/admin/footer" element={<ProtectedRoute roles={["admin"]}><FooterAdmin /></ProtectedRoute>} />
		<Route path="/admin/social" element={<ProtectedRoute roles={["admin"]}><SocialMediaAdmin /></ProtectedRoute>} />
		<Route path="/pages/:slug" element={<StaticPage />} />
		<Route path="/about" element={<AboutUs />} />
		<Route path="/privacy" element={<PrivacyPolicy />} />
		<Route path="/terms" element={<TermsConditions />} />
		<Route path="/shipping" element={<ShippingReturns />} />
		<Route path="/contact" element={<Contact />} />
		<Route path="/banner-test" element={<BannerTest />} />
		<Route path="/seller/register" element={<ProtectedRoute roles={["customer","seller","admin"]}><RegisterStore /></ProtectedRoute>} />
	</>
)
