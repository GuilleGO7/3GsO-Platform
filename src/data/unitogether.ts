/**
 * What UniTogether's content entry cannot own (src/content/projects/): the
 * text and label of its row on the Home, and the words inside its drawn
 * cards (D-054) and inside the three screens of its test (D-058), which
 * belong to the interface shown, not to the project.
 */
import { texts } from '../lib/lang';

const activity = {
	label: { en: 'Activities', es: 'Actividades' },
	title: { en: 'Python workshop', es: 'Taller de Python' },
	places: 24,
	open: { en: 'Sign up', es: 'Apuntarme' },
};

const report = {
	label: { en: 'Report a problem', es: 'Abrir una incidencia' },
	name: { en: 'Your name', es: 'Tu nombre' },
	nobody: { en: 'nobody', es: 'nadie' },
};

export const unitogether = texts(
	{
		label: {
			en: 'Bachelor’s thesis · Full stack · 2026',
			es: 'Trabajo de fin de grado · Full stack · 2026',
		},
		text: {
			en: 'A web platform for Computer Science students at Complutense: shared notes, activities, and a place to report a problem without being named.',
			es: 'Una plataforma web para estudiantes de Informática de la Complutense: apuntes compartidos, actividades y un sitio donde avisar de un problema sin dar tu nombre.',
		},
		/** Three drawn cards on the Home, exposed as one image with one label. */
		cards: {
			alt: {
				en: 'Three small drawings of the app: notes passing between students, an activity filling its 24 places, and a report sent without a name.',
				es: 'Tres dibujos pequeños de la app: apuntes que pasan de un estudiante a otro, una actividad que llena sus 24 plazas y una incidencia enviada sin nombre.',
			},
			notes: { label: { en: 'Shared notes', es: 'Apuntes compartidos' } },
			activity: {
				...activity,
				full: { en: 'Full · 24 of 24', es: 'Completo · 24 de 24' },
			},
			report: {
				...report,
				message: {
					en: 'The lift in the main hall is out of order.',
					es: 'El ascensor del vestíbulo no funciona.',
				},
				anonymous: { en: 'Send anonymously', es: 'Enviar sin nombre' },
				from: { en: 'From', es: 'De' },
			},
		},
		/** The three screens of the test: each is used, not only looked at. */
		screens: {
			subject: {
				label: { en: 'Subjects', es: 'Asignaturas' },
				title: { en: 'Linear Algebra', es: 'Álgebra Lineal' },
				/** Example ratings out of 5; the visitor's makes one more. */
				ratings: [2, 3, 3, 4, 4, 5],
				caption: { en: 'average difficulty, out of 5', es: 'dificultad media, sobre 5' },
				question: { en: 'How hard was it, from 1 to 5?', es: '¿Qué dificultad tuvo, del 1 al 5?' },
			},
			activity: {
				...activity,
				left: { en: '1 place left of 24', es: 'Queda 1 plaza de 24' },
				full: { en: 'Full, and one of them is yours', es: 'Completo, y una plaza es tuya' },
				cancel: { en: 'Cancel my place', es: 'Dejar mi plaza' },
			},
			report: {
				...report,
				title: {
					en: 'The lift in the main hall is out of order',
					es: 'El ascensor del vestíbulo no funciona',
				},
				status: {
					label: { en: 'Status', es: 'Estado' },
					value: { en: 'Open', es: 'Abierta' },
				},
				sender: { en: 'Sent by', es: 'Enviada por' },
				saved: { en: 'What gets saved', es: 'Lo que se guarda' },
				savedNoAuthor: { en: 'What gets saved: no author', es: 'Lo que se guarda: sin autor' },
				anonymous: { en: 'Send without my name', es: 'Enviar sin mi nombre' },
			},
			/** With none, one, two and all three tasks done. */
			tally: [
				{ text: { en: '0 of 3 done', es: '0 de 3 hechas' } },
				{ text: { en: '1 of 3 done', es: '1 de 3 hechas' } },
				{ text: { en: '2 of 3 done', es: '2 de 3 hechas' } },
				{
					text: { en: 'Three out of three. So did they.', es: 'Tres de tres. Ellos también.' },
					em: { en: 'So did they.', es: 'Ellos también.' },
				},
			],
			examples: {
				en: 'The figures in these three screens are examples.',
				es: 'Las cifras de estas tres pantallas son de ejemplo.',
			},
		},
	},
	'unitogether',
);
