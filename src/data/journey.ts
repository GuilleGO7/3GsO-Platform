/**
 * What /journey says besides its stages (D-056), which are entries in
 * src/content/journey/. AI has no dates, so it is not an entry: it is here.
 */
import { texts } from '../lib/lang';

export const story = texts(
	{
		heading: {
			text: {
				en: 'Five years, from how systems work to who decides',
				es: 'Cinco años, del cómo funciona al quién decide',
			},
			em: { en: 'who decides', es: 'quién decide' },
		},
		lead: {
			en: 'Computer Science in Madrid and Milano, backend for a bank, and now cyber strategy. Most of it overlapped.',
			es: 'Informática en Madrid y Milán, backend para un banco y ahora estrategia de ciberseguridad. Casi todo, a la vez.',
		},
		description: {
			en: 'Five years of work and study by Guillermo Guzmán González Ortiz, from Computer Science in Madrid and Milano to cyber strategy at Deloitte, drawn by date.',
			es: 'Cinco años de trabajo y estudios de Guillermo Guzmán González Ortiz: de la Ingeniería Informática en Madrid y Milán a la estrategia de ciberseguridad en Deloitte.',
		},
		/** The map's accessible name. */
		map: { en: 'Map of the stages, 2021 to today', es: 'Mapa de las etapas, de 2021 a hoy' },
		/** Closes the dates of a stage that goes on. */
		present: { en: 'present', es: 'hoy' },
		ai: {
			title: { en: 'AI', es: 'IA' },
			role: { en: 'Own work', es: 'Por mi cuenta' },
			dates: { en: 'Every day', es: 'Cada día' },
			summary: {
				en: 'I use it daily in my own work. The part worth learning is judgement: what to hand over, what to check, and what to keep for myself.',
				es: 'La uso a diario en mi propio trabajo. Lo que merece la pena aprender es el criterio: qué delegar, qué revisar y qué quedarme yo.',
			},
			lesson: { en: 'Where it adds value, and where it doesn’t.', es: 'Dónde aporta y dónde no.' },
			drawing: 'ai',
		},
	},
	'journey',
	['drawing'],
);
