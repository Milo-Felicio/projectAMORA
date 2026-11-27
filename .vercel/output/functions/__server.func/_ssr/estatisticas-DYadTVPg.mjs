import { i as __toESM } from "../_runtime.mjs";
import { q as require_react, x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { o as moodByValue, t as ACTIVITIES } from "./data-5OxLTXbm.mjs";
import { n as dateKey, r as useAmora } from "./router-DBHsK-e9.mjs";
import { t as Page } from "./chrome-C-ef0brT.mjs";
import { n as subDays, r as format, t as ptBR } from "../_libs/date-fns.mjs";
import { a as Cell, i as Bar, n as YAxis, o as ResponsiveContainer, r as XAxis, s as Tooltip, t as BarChart } from "../_libs/recharts+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/estatisticas-DYadTVPg.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function weekday(key) {
	const [year, month, day] = key.split("-").map(Number);
	return format(new Date(year, (month ?? 1) - 1, day), "EEE", { locale: ptBR }).replace(".", "");
}
function streakEndingToday(moods, today) {
	if (!today) return 0;
	let count = 0;
	const cursor = /* @__PURE__ */ new Date();
	if (!moods[today]) cursor.setDate(cursor.getDate() - 1);
	while (moods[dateKey(cursor)]) {
		count += 1;
		cursor.setDate(cursor.getDate() - 1);
		if (count > 366) break;
	}
	return count;
}
function EstatisticasPage() {
	const { mood, moods, activitiesByDay, routineProgress, today } = useAmora();
	const feeling = moodByValue(mood);
	const days = Array.from({ length: 7 }, (_, index) => {
		const key = dateKey(subDays(/* @__PURE__ */ new Date(), 6 - index));
		const value = moods[key];
		return {
			key,
			label: weekday(key),
			mood: value ?? null
		};
	});
	const recorded = Object.keys(moods).length;
	const weekActivities = days.reduce((sum, day) => {
		return sum + (activitiesByDay[day.key] ?? []).filter((id) => ACTIVITIES.some((item) => item.id === id)).length;
	}, 0);
	const hasChart = days.some((day) => day.mood);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Page, {
		title: "Estatísticas",
		lede: "Os últimos sete dias, só com o que você anotou.",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "stack",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "panel text-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-extrabold text-muted",
						children: "hoje"
					}), feeling ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-5xl leading-none",
						"aria-hidden": "true",
						children: feeling.emoji
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-lg font-extrabold",
						children: feeling.label
					})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 font-extrabold",
						children: "Ainda sem registro hoje."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "primary mt-4",
						children: "marcar o dia"
					})] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "stat-grid",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "panel",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-2xl font-extrabold tabular-nums",
								children: streakEndingToday(moods, today)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-bold text-muted",
								children: "dias seguidos"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "panel",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-2xl font-extrabold tabular-nums",
								children: recorded
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-bold text-muted",
								children: "dias anotados"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "panel",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-2xl font-extrabold tabular-nums",
								children: weekActivities
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-bold text-muted",
								children: "atividades na semana"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "panel",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-2xl font-extrabold tabular-nums",
								children: [
									routineProgress.done,
									"/",
									routineProgress.total
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-bold text-muted",
								children: "rotina de hoje"
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "panel",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-base font-extrabold",
							children: "Humor da semana"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm font-bold text-muted",
							children: "Quanto mais alta a barra, melhor o dia."
						}),
						hasChart ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MoodChart, {
							data: days,
							today
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-sm font-bold text-muted",
							children: "Quando você marcar um dia, a semana aparece aqui."
						})
					]
				})
			]
		})
	});
}
function MoodChart({ data, today }) {
	const [ready, setReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => setReady(true), []);
	if (!ready) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-4 h-44" });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mt-4 h-44 w-full",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
			width: "100%",
			height: "100%",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
				data,
				margin: {
					top: 8,
					right: 0,
					left: 0,
					bottom: 0
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
						dataKey: "label",
						axisLine: false,
						tickLine: false,
						tick: {
							fill: "var(--color-muted)",
							fontSize: 12,
							fontWeight: 700
						}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
						hide: true,
						domain: [0, 5]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
						cursor: { fill: "color-mix(in oklab, var(--color-berry) 8%, transparent)" },
						contentStyle: {
							background: "var(--color-surface)",
							border: "1px solid var(--color-line)",
							borderRadius: 12,
							color: "var(--color-ink)",
							fontFamily: "var(--font-sans)"
						},
						formatter: (value) => {
							const mood = moodByValue(Number(value));
							return [mood ? mood.label : "sem registro", "humor"];
						}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
						dataKey: "mood",
						radius: 8,
						maxBarSize: 28,
						children: data.map((day) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: day.key === today ? "var(--color-berry)" : "color-mix(in oklab, var(--color-berry) 55%, var(--color-line))" }, day.key))
					})
				]
			})
		})
	});
}
//#endregion
export { EstatisticasPage as component };
