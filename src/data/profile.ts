/**
 * Identity copy: the single source for who Guillermo is
 * (docs/08_Project_Structure.md, D-007). Journey opens with its own heading
 * and lead, in journey.ts (D-056).
 */
import { texts } from '../lib/lang';

export const profile = texts(
	{
		name: 'Guillermo Guzmán González Ortiz',
		/**
		 * The Home's sentence (D-050, D-054, D-062), one entry per line as it is
		 * set from --bp-lg; below, it wraps as running text. Joined with spaces.
		 */
		sentence: {
			en: [
				'I know how systems',
				'work inside, and',
				'use it to decide',
				'what is worth',
				'building.',
			],
			es: [
				'Conozco los sistemas',
				'por dentro, y lo uso',
				'para decidir qué',
				'merece la pena',
				'construir.',
			],
		},
		/** The words of the sentence in the accent, underlined in chalk. */
		sentenceEmphasis: { en: 'worth', es: 'merece la pena' },
		/** Condensed narrative for Home. */
		bio: {
			en: 'I work on cyber strategy at Deloitte, helping a financial institution decide how it governs security: who owns what, which gaps to close first, and how to get there. Before that, I built backend services for a bank at Accenture. Outside work, I’m building Pidio on my own.',
			es: 'Trabajo en estrategia de ciberseguridad en Deloitte, donde ayudo a una entidad financiera a decidir cómo gobierna su seguridad: quién responde de qué, qué brechas cerrar primero y cómo llegar hasta ahí. Antes desarrollé servicios backend para un banco en Accenture. Fuera del trabajo, estoy construyendo Pidio por mi cuenta.',
		},
		/** One line on AI, under the bio. */
		ai: {
			en: 'AI is part of my everyday work now, and I’m learning where it adds value and where it doesn’t.',
			es: 'La IA ya es parte de mi día a día en el trabajo, y estoy aprendiendo dónde aporta y dónde no.',
		},
		location: 'Madrid, Spain',
		/** Public contact address, used only for the platform. */
		email: 'guillermoguzmangonzalezortiz@gmail.com',
		/** The Home's description in search results and link previews (D-061). */
		siteDescription: {
			en: 'Cyber strategy at Deloitte, backend before that, and Pidio on my own. The work, the journey and how to reach me.',
			es: 'Estrategia de ciberseguridad en Deloitte, antes backend, y Pidio por mi cuenta. Mis proyectos, mi trayectoria y cómo escribirme.',
		},
	},
	'profile',
	['name', 'location', 'email'],
);
