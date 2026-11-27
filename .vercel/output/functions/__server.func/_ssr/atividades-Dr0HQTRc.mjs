import { x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { v as Check } from "../_libs/lucide-react.mjs";
import { o as moodByValue, t as ACTIVITIES } from "./data-5OxLTXbm.mjs";
import { r as useAmora } from "./router-DBHsK-e9.mjs";
import { t as Page } from "./chrome-C-ef0brT.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/atividades-Dr0HQTRc.js
var import_jsx_runtime = require_jsx_runtime();
function AtividadesPage() {
	const { mood, activityDone, toggleActivity, doneActivityCount } = useAmora();
	const feeling = moodByValue(mood);
	const total = ACTIVITIES.length;
	const done = doneActivityCount === total;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Page, {
		title: "Atividades",
		lede: feeling ? `Dia ${feeling.label}. Escolha uma e marque quando terminar.` : "Escolha uma e marque quando terminar.",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "stack",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-extrabold text-berry",
				children: done ? "Tudo marcado. Pode descansar." : `${doneActivityCount} de ${total} hoje`
			}), ACTIVITIES.map((activity) => {
				const on = activityDone(activity.id);
				const Icon = activity.icon;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "check-row",
					"aria-pressed": on,
					onClick: () => toggleActivity(activity.id),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "check-box",
							"aria-hidden": "true",
							children: on ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
								className: "size-4",
								strokeWidth: 3
							}) : null
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "check-title",
								children: activity.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "check-detail",
								children: [
									activity.detail,
									" · ",
									activity.minutes,
									" min"
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
							className: "size-5 shrink-0 text-berry",
							strokeWidth: 2.2,
							"aria-hidden": "true"
						})
					]
				}, activity.id);
			})]
		})
	});
}
//#endregion
export { AtividadesPage as component };
