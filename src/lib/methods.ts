import movement from './assets/methods/movement.webp';
import pnf from './assets/methods/pnf.webp';
import relaxation from './assets/methods/relaxation.webp';
import joints from './assets/methods/joints.webp';
import posture from './assets/methods/posture.webp';
import tape from './assets/methods/tape.webp';
import tissue from './assets/methods/tissue.webp';
import needle from './assets/methods/needle.webp';
import procedos from './assets/methods/procedos.webp';
import trx from './assets/methods/trx.webp';
import board from './assets/methods/board.webp';
import massage from './assets/methods/massage.webp';
import cups from './assets/methods/cups.webp';
import ems from './assets/methods/ems.webp';

export const methods = [
	{
		image: movement,
		uk: {
			title: 'Рухова терапія',
			alt: 'Крок на невисоку дерев’яну платформу в залі фізичної терапії',
			description:
				'Заняття починається з руху, який вам складно виконувати в побуті. Наприклад, якщо важко підніматися сходами, можна почати з кроку на невисоку платформу. Фізичний терапевт спостерігає за рухом і поступово змінює висоту сходинки, темп або кількість повторень.'
		},
		en: {
			title: 'Movement therapy',
			alt: 'Stepping onto a low wooden platform in a physical therapy studio',
			description:
				'The session starts with a movement you find difficult in daily life. If climbing stairs is a challenge, for instance, you might start by stepping onto a low platform. Your physical therapist watches how you move and gradually adjusts the step height, pace or number of repetitions.'
		}
	},
	{
		image: pnf,
		uk: {
			title: 'PNF',
			alt: 'Фізична терапевтка спрямовує рух руки по діагоналі вгору',
			description:
				'PNF, або пропріоцептивна нейром’язова фасилітація, допомагає тренувати узгоджені рухи. Наприклад, ви тягнетеся рукою по діагоналі вгору, наче дістаєте чашку з полиці. Терапевт скеровує рух руками й голосом та за потреби створює легкий опір.'
		},
		en: {
			title: 'PNF',
			alt: 'A physical therapist guiding a diagonal upward reach',
			description:
				'PNF stands for proprioceptive neuromuscular facilitation. It is a way to practise coordinated movements, such as reaching diagonally upwards as if taking a cup from a shelf. Your therapist guides your arm with their hands, gives verbal cues and may add gentle resistance.'
		}
	},
	{
		image: relaxation,
		uk: {
			title: 'Постізометрична релаксація',
			alt: 'Терапевт підтримує підняту ногу під час вправи для м’язів стегна',
			description:
				'Ви на кілька секунд напружуєте м’яз, злегка натискаючи на руку терапевта. При цьому суглоб залишається нерухомим. Коли ви розслабляєте м’яз, терапевт м’яко його розтягує. Глибину розтягнення підбирають за вашими відчуттями.'
		},
		en: {
			title: 'Post-isometric relaxation',
			alt: 'A therapist supporting a raised leg during a hamstring exercise',
			description:
				'You gently press against your therapist’s hand for a few seconds, tensing the muscle while the joint stays still. Once you relax, the therapist eases the muscle into a stretch. How far you stretch depends on what feels comfortable for you.'
		}
	},
	{
		image: joints,
		uk: {
			title: 'Мануальна терапія суглобів',
			alt: 'Фізичний терапевт підтримує кисть і передпліччя під час мобілізації зап’ястка',
			description:
				'Спочатку терапевт перевіряє, у якому напрямку вам важко рухати рукою чи ногою. Потім підтримує кінцівку й виконує невеликі плавні рухи в суглобі. Після цього ви повторюєте рух самостійно, щоб порівняти відчуття й амплітуду.'
		},
		en: {
			title: 'Manual joint therapy',
			alt: 'A physical therapist supporting the hand and forearm during wrist mobilisation',
			description:
				'Your therapist first checks which movements of your arm or leg feel restricted. They support the limb and gently move the joint through a small range. Afterwards, you repeat the movement on your own to compare how it feels and how far you can move.'
		}
	},
	{
		image: posture,
		uk: {
			title: 'Фізична терапія при порушеннях постави',
			alt: 'Терапевтка допомагає відчути положення плечей під час вправи сидячи',
			description:
				'На занятті ви вчитеся помічати, як змінюється положення плечей, грудної клітки й таза, коли ви сидите, стоїте або рухаєтесь. При сколіозі фізичний терапевт враховує особливості викривлення хребта й підбирає індивідуальні вправи для тулуба та дихання.'
		},
		en: {
			title: 'Physical therapy for posture',
			alt: 'A therapist guiding shoulder position during a seated exercise',
			description:
				'You learn to notice how the position of your shoulders, rib cage and pelvis changes as you sit, stand or move. If you have scoliosis, your physical therapist tailors trunk and breathing exercises to the particular curve of your spine.'
		}
	},
	{
		image: tape,
		uk: {
			title: 'Кінезіотейпування',
			alt: 'Смужки фіолетового еластичного тейпу навколо коліна',
			description:
				'Тейп — це еластична клейка стрічка, яка розтягується разом зі шкірою під час руху. Терапевт наклеює смужки на обрану ділянку, наприклад навколо коліна. Ви згинаєте й розгинаєте ногу, щоб перевірити, чи стрічка не заважає руху. Фахівець пояснює, коли і як її зняти.'
		},
		en: {
			title: 'Kinesiology taping',
			alt: 'Purple elastic tape applied around the knee',
			description:
				'Kinesiology tape is an adhesive strip that stretches with your skin as you move. Your therapist applies the strips to a specific area, such as the knee. You bend and straighten your leg to check that the tape allows you to move freely. Your therapist explains when and how to remove it.'
		}
	},
	{
		image: tissue,
		uk: {
			title: 'Інструментальна мобілізація м’яких тканин',
			alt: 'Інструмент із заокругленим краєм під час роботи з м’язами передпліччя',
			description:
				'Під час інструментальної мобілізації м’яких тканин (IASTM) терапевт проводить по шкірі гладким краєм спеціального інструмента. Ви можете відчувати ковзання й тиск. Фахівець змінює силу натиску та напрямок руху залежно від ділянки й ваших відчуттів.'
		},
		en: {
			title: 'Instrument-assisted soft tissue mobilisation',
			alt: 'A rounded soft tissue mobilisation tool in use on the forearm',
			description:
				'During instrument-assisted soft tissue mobilisation (IASTM), your therapist glides the smooth edge of a specially shaped tool over your skin. You may feel a sliding sensation and pressure. The therapist varies the pressure and direction according to the area and your feedback.'
		}
	},
	{
		image: needle,
		uk: {
			title: 'Суха голка',
			alt: 'Тонкі одноразові голки в індивідуальних упаковках на медичному лотку',
			description:
				'Фахівець зі спеціальною підготовкою визначає чутливу ділянку м’яза й вводить у неї тонку стерильну одноразову голку. Метод називають «сухим», бо через голку не вводять ліків. Можна відчути укол або коротке посмикування м’яза, а після процедури — тимчасову болючість.'
		},
		en: {
			title: 'Dry needling',
			alt: 'Fine single-use needles in individual packs on a clinical tray',
			description:
				'A specially trained practitioner locates a sensitive spot in a muscle and inserts a fine, sterile, single-use needle. The term “dry” means that no medicine is injected. You might feel a pinprick or a brief muscle twitch, followed by temporary soreness in the area.'
		}
	},
	{
		image: procedos,
		uk: {
			title: 'Procedos 3D',
			alt: 'Крок до пронумерованої позначки на тренувальній платформі',
			description:
				'На платформі Procedos є пронумеровані позначки. За підказкою терапевта ви робите кроки або випади до різних позначок, переносите вагу з ноги на ногу й повертаєте тулуб. Розмітка допомагає повторити той самий рух і порівняти його з обох боків.'
		},
		en: {
			title: 'Procedos 3D',
			alt: 'Stepping towards a numbered target on a training mat',
			description:
				'The Procedos platform has numbered targets. Following your therapist’s cues, you step or lunge towards different targets, shift your weight from one foot to the other and rotate your trunk. The markings help you repeat the same movement and compare the two sides.'
		}
	},
	{
		image: trx,
		uk: {
			title: 'Функціональні петлі TRX',
			alt: 'Руків’я та ремені підвісних петель TRX у залі',
			description:
				'Під час вправ із петлями TRX ви працюєте з вагою власного тіла. Наприклад, тримаючись за руків’я, присідаєте до зручної глибини або підтягуєте тулуб до рук. Щоб змінити навантаження, терапевт допомагає підібрати положення стоп і кут нахилу тіла.'
		},
		en: {
			title: 'TRX suspension training',
			alt: 'Handles and straps of a TRX suspension trainer in the studio',
			description:
				'TRX exercises use your own body weight. Holding the handles, you might squat to a comfortable depth or pull your torso towards your hands in a rowing movement. Your therapist helps you adjust your foot position and body angle to change how much effort the exercise takes.'
		}
	},
	{
		image: board,
		uk: {
			title: 'Профілактор Євмінова',
			alt: 'Похила дерев’яна дошка з поперечними руків’ями для вправ',
			description:
				'Профілактор Євмінова — це похила дошка з руків’ями. Лежачи на ній, ви виконуєте повільні рухи ногами й тулубом з опорою для спини. Фізичний терапевт добирає кут нахилу дошки, показує вихідне положення та стежить за амплітудою рухів.'
		},
		en: {
			title: 'Evminov board',
			alt: 'An inclined wooden exercise board with handles across the top',
			description:
				'The Evminov board is a sloping board with handles. Lying on it with your back supported, you practise slow leg and trunk movements. Your physical therapist sets the angle of the board, shows you the starting position and monitors your range of movement.'
		}
	},
	{
		image: massage,
		uk: {
			title: 'Класичний і лікувальний масаж',
			alt: 'Розминання м’язів руками під час масажу',
			description:
				'Проводимо масаж для дорослих і дітей від 6 років. Можна обрати масаж усього тіла або зосередитися на окремій ділянці, наприклад спині чи ногах. Фахівець поєднує погладжування, розтирання й розминання та змінює силу натиску за вашими відчуттями.'
		},
		en: {
			title: 'Classic and therapeutic massage',
			alt: 'A massage therapist kneading muscle tissue by hand',
			description:
				'We offer massage for adults and children aged 6 and over. You can choose a full-body massage or focus on an area such as your back or legs. The therapist combines stroking, rubbing and kneading, adjusting the pressure to suit your comfort.'
		}
	},
	{
		image: cups,
		uk: {
			title: 'Вакуумні банки',
			alt: 'Прозорі вакуумні банки різного розміру з клапанами',
			description:
				'Фахівець ставить банки на обрану ділянку тіла й створює всередині них розрідження. Шкіра трохи піднімається, і ви можете відчути натяг. Процедура триває 10–15 хвилин. Після зняття банок на шкірі можуть тимчасово залишитися круглі сліди.'
		},
		en: {
			title: 'Cupping',
			alt: 'Clear vacuum cups of different sizes with air valves',
			description:
				'The practitioner places cups on the chosen area and creates suction inside them. This lifts the skin slightly and you may feel a pulling sensation. The session lasts 10–15 minutes. The cups can leave temporary circular marks on your skin after removal.'
		}
	},
	{
		image: ems,
		uk: {
			title: 'Електроміостимуляція',
			alt: 'Два накладні електроди на передній поверхні стегна над коліном',
			description:
				'Електроміостимуляцію застосовують, коли м’яз складно напружити самостійно. Терапевт накладає на шкіру електроди, через які надходять короткі електричні імпульси. Ви можете відчути поколювання й ритмічні скорочення м’яза. Перед процедурою фахівець перевіряє, чи підходить вам цей метод, а під час сеансу регулює інтенсивність імпульсів.'
		},
		en: {
			title: 'Electrical muscle stimulation',
			alt: 'Two adhesive electrodes on the front of the thigh above the knee',
			description:
				'Electrical muscle stimulation can be used when you find it difficult to tense a muscle on your own. Your therapist places pads on your skin to deliver short electrical pulses. You may feel tingling and rhythmic muscle contractions. The therapist checks whether the method is suitable for you beforehand and adjusts the intensity during the session.'
		}
	}
];
