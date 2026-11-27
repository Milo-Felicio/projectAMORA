import { x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as SunMedium, o as Phone, u as ListChecks, y as ChartColumn } from "../_libs/lucide-react.mjs";
import { r as MOODS } from "./data-5OxLTXbm.mjs";
import { r as useAmora } from "./router-DBHsK-e9.mjs";
import { n as Wordmark } from "./chrome-C-ef0brT.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DtR1XrQZ.js
var import_jsx_runtime = require_jsx_runtime();
var BALLOONS = [
	{
		to: "/atividades",
		title: "Atividades",
		hint: "Coisas leves para hoje",
		icon: SunMedium
	},
	{
		to: "/rotina",
		title: "Rotina",
		hint: "O ritmo do seu dia",
		icon: ListChecks
	},
	{
		to: "/estatisticas",
		title: "Estatísticas",
		hint: "Como os dias têm sido",
		icon: ChartColumn
	},
	{
		to: "/emergencia",
		title: "Ligar para serviços de emergência",
		hint: "Números que atendem agora",
		icon: Phone,
		urgent: true
	}
];
function Home() {
	const { mood, setMood } = useAmora();
	const current = MOODS.find((item) => item.value === mood) ?? null;
	const todayLabel = (/* @__PURE__ */ new Date()).toLocaleDateString("pt-BR", {
		weekday: "long",
		day: "numeric",
		month: "long"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "shell",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wordmark, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "mood-band",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "column px-4 py-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-center text-sm font-extrabold text-muted",
							suppressHydrationWarning: true,
							children: todayLabel
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-2 text-center text-2xl font-extrabold leading-tight",
							children: "como você está se sentindo hoje?"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mood-row",
							role: "radiogroup",
							"aria-label": "como você está se sentindo hoje?",
							children: MOODS.map((item) => {
								const selected = mood === item.value;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									role: "radio",
									"aria-checked": selected,
									className: "mood-btn",
									onClick: () => setMood(item.value),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mood-face",
										"aria-hidden": "true",
										children: item.emoji
									}), item.label]
								}, item.value);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: `mt-4 min-h-6 text-center text-sm font-extrabold ${current ? "text-berry" : "text-muted"}`,
							"aria-live": "polite",
							children: current ? `anotado para hoje: ${current.label}` : "escolha um rosto, do mais feliz ao mais difícil"
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "column px-4 py-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "balloon-list",
					children: BALLOONS.map((item) => {
						const Icon = item.icon;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: item.to,
							className: "balloon rise",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: item.urgent ? "chip chip-solid" : "chip",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
									className: "size-5",
									strokeWidth: 2.3
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "balloon-title",
									children: item.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "balloon-hint",
									children: item.hint
								})]
							})]
						}, item.to);
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-center text-sm font-bold text-muted",
					children: "Os registros ficam neste aparelho."
				})]
			})
		]
	});
}
//#endregion
export { Home as component };
