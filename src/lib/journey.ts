/**
 * The dates of /journey (D-056): what is shown beside a stage, and where its
 * line runs on the map. Everything here is computed at build time from the
 * dates in src/content/journey/.
 */
import type { Lang } from './lang';

/** "Sep 2026" in one, "sept 2026" in the other (D-062). */
const LOCALES = { en: 'en-US', es: 'es-ES' } as const;

/** The drawings there are, one per stage, plus AI's, which has no dates and so no entry. */
export const stageDrawings = [
	'complutense',
	'milano',
	'football',
	'arm',
	'unitogether',
	'accenture',
	'deloitte',
	'pidio',
	'ai',
] as const;
export type StageDrawing = (typeof stageDrawings)[number];

interface Dates {
	start: Date;
	end?: Date;
	precision: 'month' | 'year';
}

/** "2021 – 2026", "Jan – Jun 2025", "Sep 2023 – Jul 2024", "Sep 2026 – present". */
export function shownDates({ start, end, precision }: Dates, present: string, lang: Lang): string {
	/* Content dates are calendar dates; formatting in UTC keeps them from shifting a month. */
	const month = new Intl.DateTimeFormat(LOCALES[lang], { month: 'short', timeZone: 'UTC' });
	const year = (date: Date) => String(date.getUTCFullYear());
	const monthYear = (date: Date) => `${month.format(date)} ${year(date)}`;
	if (precision === 'year') return `${year(start)} – ${end ? year(end) : present}`;
	if (!end) return `${monthYear(start)} – ${present}`;
	const from = year(start) === year(end) ? month.format(start) : monthYear(start);
	return `${from} – ${monthYear(end)}`;
}

/*
 * The map's drawing space: 1000 units for the whole time, stretched to the
 * width, by 690 for the height of --map-height. The trunk leaves room above
 * it for the page's heading, on the left, where no line runs.
 */
export const MAP = { width: 1000, height: 690 } as const;
const TRUNK = 440;
const FIRST_ABOVE = 120;
const NEXT_ABOVE = 95;
const BELOW = 90;
/** How far along the trunk a line takes to leave it, or to come back. */
const BEND = 8;

const laneY = (lane: number) =>
	lane > 0 ? TRUNK - FIRST_ABOVE - NEXT_ABOVE * (lane - 1) : TRUNK - BELOW * lane;

/** Months since year 0, so two dates subtract. */
const months = (date: Date) => date.getUTCFullYear() * 12 + date.getUTCMonth();
const round = (value: number) => Math.round(value * 10) / 10;
const share = (value: number, of: number) => `${Math.round((value / of) * 10000) / 100}%`;

export interface MapStage {
	start: Date;
	end?: Date;
	kind: string;
	lane: number;
}

export interface MapLine {
	/** The stage's line. */
	line: string;
	/** From the end of the stage before it in its lane, where there is a gap. */
	gap?: string;
	/** Where its name starts, as a share of the width. */
	x: string;
	/** The room for its name, up to the next name in its lane, where there is one. */
	room?: string;
	/** The height of its lane, as a share of the height. */
	y: string;
	/** It goes on: the line reaches the right edge, which is today. */
	open: boolean;
}

/** The stages' lines, in the order given, and the first day of each year. */
export function drawMap(stages: readonly MapStage[], today: Date) {
	const origin = Math.min(...stages.map((stage) => months(stage.start)));
	/* A stage runs to the end of its last month, and the map to the end of this one. */
	const until = months(today) + 1;
	const x = (month: number) => round(((month - origin) / (until - origin)) * MAP.width);
	const endOf = (stage: MapStage) => (stage.end ? x(months(stage.end) + 1) : MAP.width);

	const lines = stages.map((stage): MapLine => {
		const from = x(months(stage.start));
		const to = endOf(stage);
		const y = laneY(stage.lane);
		let line = `M${from} ${y}H${to}`;
		if (stage.lane < 0) {
			line = `M${round(from - BEND)} ${TRUNK}C${from} ${TRUNK} ${round(from - BEND)} ${y} ${from} ${y}H${to}`;
			/* An exchange goes back to the degree it left. */
			if (stage.kind === 'education') {
				line += `C${round(to + BEND)} ${y} ${to} ${TRUNK} ${round(to + BEND)} ${TRUNK}`;
			}
		}
		const next = stages
			.filter((other) => other.lane === stage.lane)
			.map((other) => x(months(other.start)))
			.filter((start) => start > from);
		const before = stages
			.filter((other) => stage.lane > 0 && other.lane === stage.lane && endOf(other) < from)
			.map(endOf);
		return {
			line,
			gap: before.length > 0 ? `M${Math.max(...before)} ${y}H${from}` : undefined,
			x: share(from, MAP.width),
			/* One that goes on is named at the right edge, not at its start. */
			room: stage.end && next.length > 0 ? share(Math.min(...next) - from, MAP.width) : undefined,
			y: share(y, MAP.height),
			open: !stage.end,
		};
	});

	const firstYear = Math.floor(origin / 12);
	const years = Array.from({ length: Math.floor((until - 1) / 12) - firstYear + 1 }, (_, i) => {
		const at = Math.max(0, x((firstYear + i) * 12));
		return { year: firstYear + i, at, x: share(at, MAP.width), first: i === 0 };
	});

	return { lines, years, trunk: TRUNK };
}
