/**
 * The content entries in one language (D-062): each text is already picked,
 * so a component reads `headline.text` and does not know that there are two.
 */
import { getCollection } from 'astro:content';
import type { CollectionEntry } from 'astro:content';
import { inLang } from './lang';
import type { In, Lang } from './lang';

type Entry<C extends 'projects' | 'journey'> = {
	id: string;
	body?: string;
	data: In<CollectionEntry<C>['data']>;
};
export type Project = Entry<'projects'>;
export type Stage = Entry<'journey'>;

/** The published projects, in the order their entries give. */
export async function getProjects(lang: Lang): Promise<Project[]> {
	const projects = await getCollection('projects', ({ data }) => !data.draft);
	return projects
		.sort((a, b) => a.data.order - b.data.order)
		.map(({ id, data }) => ({ id, data: inLang(data, lang, id) }));
}

/** The stages of /journey, in order of start date. */
export async function getStages(lang: Lang): Promise<Stage[]> {
	const stages = await getCollection('journey');
	return stages
		.sort((a, b) => a.data.start.getTime() - b.data.start.getTime())
		.map(({ id, data }) => ({ id, data: inLang(data, lang, id) }));
}
