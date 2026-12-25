/**
 * The words inside the drawings of src/components/drawings/ and the hidden
 * name of each (D-056, D-062). A name that is the same in both languages and
 * stands alone, such as Java or TAM, stays in its drawing.
 */
import { texts } from '../lib/lang';

export const drawings = texts(
	{
		accenture: {
			label: {
				en: 'A request leaves the bank app, passes through a Java service, reaches two databases and comes back confirmed.',
				es: 'Una petición sale de la app del banco, pasa por un servicio en Java, llega a dos bases de datos y vuelve confirmada.',
			},
			app: { en: 'Bank app', es: 'Tu banco' },
			service: { en: 'service', es: 'servicio' },
		},
		ai: {
			label: {
				en: 'One question goes to several models; one answer is crossed out and the decision stays with a person.',
				es: 'Una pregunta va a varios modelos; una respuesta se tacha y la decisión la toma una persona.',
			},
			question: { en: 'One question', es: 'Una pregunta' },
			decision: { en: 'My decision', es: 'Mi decisión' },
		},
		arm: {
			label: {
				en: 'A robotic arm picks up a red block on the left and sets it down on the right.',
				es: 'Un brazo robótico coge un bloque rojo a la izquierda y lo deja a la derecha.',
			},
		},
		brokenPage: {
			label: {
				en: 'A phone whose page is cut, with an empty strip on the right, and the same page filling the screen.',
				es: 'Un móvil con la página cortada y una franja vacía a la derecha, y la misma página llenando la pantalla.',
			},
		},
		complutense: {
			label: {
				en: 'A computer opened into its layers: hardware, operating system, networks and software.',
				es: 'Un ordenador abierto por capas: hardware, sistema operativo, redes y software.',
			},
			/** From the bottom up. */
			layers: [
				{ en: 'Hardware', es: 'Hardware' },
				{ en: 'Operating system', es: 'Sistema operativo' },
				{ en: 'Networks', es: 'Redes' },
				{ en: 'Software', es: 'Software' },
			],
		},
		cvPage: {
			label: { en: 'A drawing of the CV: one page.', es: 'Un dibujo del CV: una página.' },
		},
		deloitte: {
			label: {
				en: 'A responsibility matrix: four decisions, four roles, and one owner in each row. The missing owner is found and filled in.',
				es: 'Una matriz de responsabilidades: cuatro decisiones, cuatro roles y un responsable en cada fila. El responsable que falta se encuentra y se añade.',
			},
			roles: [
				{ en: 'Board', es: 'Comité' },
				{ en: 'CISO', es: 'CISO' },
				{ en: 'Risk', es: 'Riesgo' },
				{ en: 'IT', es: 'TI' },
			],
			decisions: [
				{ en: 'Set the policy', es: 'Fijar la política' },
				{ en: 'Find the gaps', es: 'Buscar brechas' },
				{ en: 'Close the gaps', es: 'Cerrar brechas' },
				{ en: 'Report back', es: 'Rendir cuentas' },
			],
		},
		football: {
			label: {
				en: 'A football pitch whose centre circle holds the three sizes of a market, with the reachable one ringed.',
				es: 'Un campo de fútbol con los tres tamaños de un mercado en el círculo central, y el alcanzable rodeado.',
			},
		},
		largeType: {
			label: {
				en: 'The high-contrast letters, small before and large after.',
				es: 'Las letras del modo de alto contraste: pequeñas antes, grandes después.',
			},
		},
		milano: {
			label: {
				en: 'An arc from Madrid to Milano: one academic year.',
				es: 'Un arco de Madrid a Milán: un curso académico.',
			},
			to: { en: 'Milano', es: 'Milán' },
			year: { en: 'year', es: 'año' },
		},
		pidio: {
			label: {
				en: 'Three dishes at La Catapa put in order by their ratings: Milhojas de foie, rated 10, rises to number one.',
				es: 'Tres platos de La Catapa ordenados por su nota: Milhojas de foie, con un 10, sube al número uno.',
			},
		},
		unitogether: {
			label: {
				en: 'A usability test: the red trace wanders over the screen before it finds the Sign up button.',
				es: 'Una prueba de usabilidad: el trazo rojo da vueltas por la pantalla antes de encontrar el botón Apuntarme.',
			},
			title: { en: 'Python workshop', es: 'Taller de Python' },
			button: { en: 'Sign up', es: 'Apuntarme' },
		},
	},
	'drawings',
);
