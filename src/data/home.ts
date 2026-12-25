/**
 * The Home's own strings (D-054). Identity copy is in profile.ts, Pidio's in
 * its content entry, UniTogether's in its entry and in unitogether.ts.
 */
import { texts } from '../lib/lang';

export const home = texts(
	{
		/** The leaves of the Journey branch: plain text, no dates. The stages themselves are on /journey. */
		journey: [
			{
				place: { en: 'Deloitte', es: 'Deloitte' },
				role: { en: 'Cyber Strategy & Governance', es: 'Cyber Strategy & Governance' },
			},
			{
				place: { en: 'Accenture', es: 'Accenture' },
				role: { en: 'Technology Consulting', es: 'Consultoría tecnológica' },
			},
			{
				place: { en: 'Complutense, Madrid', es: 'Complutense, Madrid' },
				role: { en: 'Computer Science Engineering', es: 'Ingeniería Informática' },
			},
			{
				place: { en: 'Unimi, Milano', es: 'Unimi, Milán' },
				role: { en: 'Exchange year', es: 'Año de intercambio' },
			},
		],
		selected: { en: 'Selected work', es: 'Proyectos destacados' },
		/** The two screens the phone alternates, and the mark on the second. */
		search: {
			caption: { en: 'Where to eat', es: 'Dónde comer' },
			alt: {
				en: 'Pidio’s search screen in light mode, filtered to the Chamberí neighbourhood, led by Jingping E Hijo with a 9.3 score.',
				es: 'Pantalla de búsqueda de Pidio en modo claro, filtrada por el barrio de Chamberí. El primero es Jingping E Hijo, con un 9,3.',
			},
		},
		dish: {
			caption: { en: 'What to order', es: 'Qué pedir' },
			alt: {
				en: 'Pidio’s restaurant page for La Vaca Argentina in light mode: under What do I order here, dish number one, Provolone a la parrilla y Chorizo criollo, rated 10.',
				es: 'Ficha de La Vaca Argentina en Pidio, en modo claro. En «¿Qué pido aquí?», el plato número uno es Provolone a la parrilla y Chorizo criollo, con un 10.',
			},
			/* The "10" badge of dish number one, in pixels of the 1170 × 2402 screenshot; the leader runs along the empty row below. */
			mark: {
				box: [894, 1290, 1062, 1410] as [number, number, number, number],
				leaderY: 1597,
				label: { en: 'Dish No. 1 · rated 10', es: 'Plato nº 1 · nota 10' },
			},
		},
	},
	'home',
);
