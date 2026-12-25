/**
 * User-facing interface strings, in both languages (D-062).
 *
 * Kept out of components (D-026). Strings are added here when a component
 * needs one, never in advance.
 */
import { texts } from '../lib/lang';

export const ui = texts(
	{
		skipToContent: { en: 'Skip to content', es: 'Saltar al contenido' },
		siteName: { en: "3G'sO", es: "3G'sO" },
		/** Distinguishes the header and footer navigations for assistive technology. */
		primaryNavLabel: { en: 'Primary', es: 'Principal' },
		footerNavLabel: { en: 'Footer', es: 'Pie de página' },
		/** The language control. Each text is about its own language, and is in it (D-062). */
		language: {
			short: { en: 'EN', es: 'ES' },
			view: { en: 'EN, view in English', es: 'ES, ver en español' },
		},
		/** The footer's clock without JavaScript; the script appends ", HH:MM" (D-047). */
		madrid: { en: 'Madrid', es: 'Madrid' },
		/** The fixed anatomy of a project page (D-045). */
		project: {
			role: { en: 'Role', es: 'Rol' },
			period: { en: 'Period', es: 'Periodo' },
			status: { en: 'Status', es: 'Estado' },
			tech: { en: 'Built with', es: 'Hecho con' },
			/** Closes a period that has no end date. */
			ongoing: { en: 'present', es: 'hoy' },
			/** Prefix of a figure number: "Fig. 2". */
			figure: { en: 'Fig.', es: 'Fig.' },
			/** Prefix of a rule's number: "Rule 1". */
			rule: { en: 'Rule', es: 'Regla' },
			rulesHeading: { text: { en: 'The rules it keeps', es: 'Las reglas que cumple' } },
			decisionsHeading: {
				text: {
					en: 'What stayed, and what was crossed out',
					es: 'Lo que se quedó y lo que se tachó',
				},
				em: { en: 'crossed out', es: 'se tachó' },
			},
			standingHeading: { text: { en: 'Where it stands', es: 'En qué punto está' } },
			/** The date the standing figures were measured. */
			counted: { en: 'Counted', es: 'Contado el' },
			allWork: {
				text: { en: 'All work', es: 'Más proyectos' },
				em: { en: 'work', es: 'proyectos' },
			},
			/** The close's contact line, followed by the public email. */
			questions: {
				en: (title: string) => `Questions about ${title}? Write to `,
				es: (title: string) => `¿Preguntas sobre ${title}? Escríbeme a `,
			},
		},
		/** The control that pauses the Home's loops (D-053, amended). */
		motion: {
			pause: { en: 'Pause motion', es: 'Pausar el movimiento' },
			play: { en: 'Play motion', es: 'Reanudar el movimiento' },
		},
		work: {
			description: {
				en: 'Two projects by Guillermo Guzmán González Ortiz: Pidio, a Madrid food app, and UniTogether, a bachelor’s thesis.',
				es: 'Dos proyectos de Guillermo Guzmán González Ortiz: Pidio, una app para comer en Madrid, y UniTogether, un trabajo de fin de grado.',
			},
			readCase: { en: 'Read the case', es: 'Ver el proyecto' },
			/** The closing row, to /journey (D-057). */
			close: {
				text: { en: 'The journey behind it', es: 'El camino hasta aquí' },
				em: { en: 'journey', es: 'camino' },
			},
		},
		connect: {
			description: {
				en: 'How to reach Guillermo Guzmán González Ortiz: email, LinkedIn, GitHub and a one-page CV. Also four languages and a few courses.',
				es: 'Cómo contactar con Guillermo Guzmán González Ortiz: email, LinkedIn, GitHub y un CV de una página. También, cuatro idiomas y algunos cursos.',
			},
			email: { en: 'Email', es: 'Email' },
			cv: { en: 'CV', es: 'CV' },
		},
		notFound: {
			code: '404',
			title: { en: 'Page not found', es: 'Página no encontrada' },
			description: {
				en: 'This page does not exist. Continue from one of the destinations below.',
				es: 'Esta página no existe. Sigue por uno de los apartados de abajo.',
			},
			body: {
				en: 'The page you were looking for does not exist, or it has moved.',
				es: 'La página que buscas no existe o ha cambiado de sitio.',
			},
			nextHeading: { en: 'Continue from here', es: 'Sigue por aquí' },
		},
	},
	'ui',
	['code'],
);
