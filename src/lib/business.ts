export const business = {
	website: 'https://inbalance.rehab/',
	phoneDisplay: '+380 96 938 76 88',
	phoneHref: 'tel:+380969387688',
	email: 'in.balance.lviv@gmail.com',
	consultationPrice: '850',
	address: 'м. Львів, вул. Коцюбинського, 27',
	addressEn: '27 Kotsiubynskoho Street, Lviv',
	postalAddress: {
		streetAddress: 'вул. Коцюбинського, 27',
		addressLocality: 'Львів',
		addressCountry: 'UA'
	},
	openingHours: [
		{
			days: 'Пн–Сб',
			daysEn: 'Mon–Sat',
			hours: '8:00–20:00',
			dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
			opens: '08:00',
			closes: '20:00'
		}
	],
	mapsUrl:
		'https://www.google.com/maps/search/?api=1&query=' +
		encodeURIComponent('м. Львів, вул. Коцюбинського, 27'),
	social: {
		instagram: 'https://www.instagram.com/in_balance_rehab/',
		facebook: 'https://www.facebook.com/share/19PnHEHZ83/',
		tiktok: 'https://www.tiktok.com/@in.balance.lviv'
	}
} as const;
