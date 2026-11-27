<script lang="ts">
	import type { SiteLanguage } from '$lib/seo';
	let { language = 'uk' }: { language?: SiteLanguage } = $props();
	type FormStatus = 'idle' | 'loading' | 'success' | 'error';

	const copy = {
		uk: {
			services: ['Консультація', 'Масаж', 'Реабілітація', 'Інше'],
			required: "Будь ласка, заповніть обов'язкові поля",
			failed: 'Не вдалося надіслати заявку. Спробуйте пізніше.',
			thanks: 'Дякуємо за заявку!',
			reply: "Ми зв'яжемося з вами найближчим часом.",
			name: "Ваше ім'я",
			namePlaceholder: "Введіть ваше ім'я",
			phone: 'Номер телефону',
			service: 'Послуга',
			message: "Коментар (необов'язково)",
			messagePlaceholder: 'Зручний час або інші побажання',
			loading: 'Відправляємо...',
			submit: 'Записатись'
		},
		ru: {
			services: ['Консультация', 'Массаж', 'Реабилитация', 'Другое'],
			required: 'Пожалуйста, заполните обязательные поля',
			failed: 'Не удалось отправить заявку. Попробуйте позже.',
			thanks: 'Спасибо за заявку!',
			reply: 'Мы свяжемся с вами в ближайшее время.',
			name: 'Ваше имя',
			namePlaceholder: 'Введите ваше имя',
			phone: 'Номер телефона',
			service: 'Услуга',
			message: 'Комментарий (необязательно)',
			messagePlaceholder: 'Удобное время или другие пожелания',
			loading: 'Отправляем...',
			submit: 'Записаться'
		},
		en: {
			services: ['Consultation', 'Massage', 'Rehabilitation', 'Other'],
			required: 'Please complete the required fields',
			failed: 'We could not send your request. Please try again later.',
			thanks: 'Thank you for your request!',
			reply: 'We will contact you soon.',
			name: 'Your name',
			namePlaceholder: 'Enter your name',
			phone: 'Phone number',
			service: 'Service',
			message: 'Message (optional)',
			messagePlaceholder: 'Preferred time or other details',
			loading: 'Sending...',
			submit: 'Book a consultation'
		}
	};
	const serviceValues = ['consultation', 'massage', 'rehabilitation', 'other'];

	let name = $state('');
	let phone = $state('');
	let service = $state('consultation');
	let message = $state('');
	let status = $state<FormStatus>('idle');
	let errorMessage = $state('');

	const handleSubmit = async (e: Event) => {
		e.preventDefault();

		if (!name.trim() || !phone.trim()) {
			errorMessage = copy[language].required;
			status = 'error';
			return;
		}

		status = 'loading';
		errorMessage = '';

		try {
			const response = await fetch('/api/booking', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					name: name.trim(),
					phone: phone.trim(),
					service,
					message: message.trim()
				})
			});

			if (!response.ok) {
				throw new Error('Помилка відправки');
			}

			status = 'success';
			name = '';
			phone = '';
			service = 'consultation';
			message = '';
		} catch {
			status = 'error';
			errorMessage = copy[language].failed;
		}
	};
</script>

<form onsubmit={handleSubmit} class="booking-form space-y-5">
	{#if status === 'success'}
		<div class="rounded-xl bg-green-50 p-6 text-center">
			<svg
				class="mx-auto mb-4 h-12 w-12 text-green-500"
				fill="none"
				viewBox="0 0 24 24"
				stroke="currentColor"
			>
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="2"
					d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
				/>
			</svg>
			<h3 class="mb-2 text-lg font-semibold text-green-800">{copy[language].thanks}</h3>
			<p class="text-green-700">{copy[language].reply}</p>
		</div>
	{:else}
		<div>
			<label for="name" class="mb-2 block text-sm font-medium text-dark">
				{copy[language].name} <span class="text-primary">*</span>
			</label>
			<input
				type="text"
				id="name"
				bind:value={name}
				placeholder={copy[language].namePlaceholder}
				class="w-full rounded-xl border border-primary/15 bg-white px-4 py-3.5 text-sm transition-all duration-200 focus:border-primary focus:ring-4 focus:ring-primary/10 focus:outline-none"
				required
			/>
		</div>

		<div>
			<label for="phone" class="mb-2 block text-sm font-medium text-dark">
				{copy[language].phone} <span class="text-primary">*</span>
			</label>
			<input
				type="tel"
				id="phone"
				bind:value={phone}
				placeholder="+380 XX XXX XX XX"
				class="w-full rounded-xl border border-primary/15 bg-white px-4 py-3.5 text-sm transition-all duration-200 focus:border-primary focus:ring-4 focus:ring-primary/10 focus:outline-none"
				required
			/>
		</div>

		<div>
			<label for="service" class="mb-2 block text-sm font-medium text-dark"
				>{copy[language].service}</label
			>
			<select
				id="service"
				bind:value={service}
				class="w-full rounded-xl border border-primary/15 bg-white px-4 py-3.5 text-sm transition-all duration-200 focus:border-primary focus:ring-4 focus:ring-primary/10 focus:outline-none"
			>
				{#each serviceValues as value, index (value)}
					<option {value}>{copy[language].services[index]}</option>
				{/each}
			</select>
		</div>

		<div>
			<label for="message" class="mb-2 block text-sm font-medium text-dark">
				{copy[language].message}
			</label>
			<textarea
				id="message"
				bind:value={message}
				rows={3}
				placeholder={copy[language].messagePlaceholder}
				class="w-full resize-none rounded-xl border border-primary/15 bg-white px-4 py-3.5 text-sm transition-all duration-200 focus:border-primary focus:ring-4 focus:ring-primary/10 focus:outline-none"
			></textarea>
		</div>

		{#if status === 'error' && errorMessage}
			<div class="rounded-xl bg-red-50 p-4 text-sm text-red-700">
				{errorMessage}
			</div>
		{/if}

		<button
			type="submit"
			disabled={status === 'loading'}
			class="w-full rounded-xl bg-primary-dark py-4 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-primary disabled:cursor-not-allowed disabled:opacity-50"
		>
			{#if status === 'loading'}
				<span class="inline-flex items-center gap-2">
					<svg class="h-5 w-5 animate-spin" fill="none" viewBox="0 0 24 24">
						<circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"
						></circle>
						<path
							class="opacity-75"
							fill="currentColor"
							d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
						></path>
					</svg>
					{copy[language].loading}
				</span>
			{:else}
				{copy[language].submit}
			{/if}
		</button>
	{/if}
</form>
