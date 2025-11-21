export default function PremiumSeparator({ variant = 'default' }) {
	return (
		<div className="relative py-8 overflow-hidden">
			<div className="flex items-center justify-center">
				<div className="w-full max-w-4xl mx-auto px-4">
					<div className="h-px bg-gradient-to-r from-transparent via-gold to-transparent opacity-30"></div>
				</div>
			</div>
		</div>
	)
}