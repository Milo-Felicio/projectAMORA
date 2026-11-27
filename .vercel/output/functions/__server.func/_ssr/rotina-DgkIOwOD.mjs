import { i as __toESM } from "../_runtime.mjs";
import { q as require_react, x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { v as Check } from "../_libs/lucide-react.mjs";
import { i as PERIODS } from "./data-5OxLTXbm.mjs";
import { r as useAmora } from "./router-DBHsK-e9.mjs";
import { t as Page } from "./chrome-C-ef0brT.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/rotina-DgkIOwOD.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function RotinaPage() {
	const { routineItems, routineDone, toggleRoutine, addRoutine, removeRoutine, routineProgress } = useAmora();
	const [title, setTitle] = (0, import_react.useState)("");
	const [period, setPeriod] = (0, import_react.useState)("manha");
	const empty = routineProgress.total === 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Page, {
		title: "Rotina",
		lede: "Marque o que já fez hoje. Amanhã a lista começa de novo.",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "stack",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-extrabold text-berry",
					children: routineProgress.total === 0 ? "Nada na lista ainda." : `${routineProgress.done} de ${routineProgress.total} hoje`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "panel stack",
					onSubmit: (event) => {
						event.preventDefault();
						addRoutine(title, period);
						setTitle("");
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-sm font-extrabold",
							htmlFor: "rotina-nome",
							children: "Incluir na rotina"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "rotina-nome",
							className: "field",
							value: title,
							maxLength: 60,
							autoComplete: "off",
							placeholder: "Ex.: remédio, leitura, alongar",
							onChange: (event) => setTitle(event.target.value)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								className: "field",
								"aria-label": "Período",
								value: period,
								onChange: (event) => setPeriod(event.target.value),
								children: PERIODS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: item.id,
									children: item.label
								}, item.id))
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "primary shrink-0",
								type: "submit",
								disabled: !title.trim(),
								children: "Incluir"
							})]
						})
					]
				}),
				empty ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-bold text-muted",
					children: "Inclua o primeiro item quando quiser."
				}) : null,
				PERIODS.map((periodItem) => {
					const items = routineItems(periodItem.id);
					if (items.length === 0) return null;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "stack",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm font-extrabold tracking-wide text-muted",
							children: periodItem.label
						}), items.map((item) => {
							const on = routineDone(item.id);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-stretch gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "check-row flex-1",
									"aria-pressed": on,
									onClick: () => toggleRoutine(item.id),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "check-box",
										"aria-hidden": "true",
										children: on ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
											className: "size-4",
											strokeWidth: 3
										}) : null
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "check-title",
										children: item.title
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "ghost self-center",
									onClick: () => removeRoutine(item.id),
									children: "tirar"
								})]
							}, item.id);
						})]
					}, periodItem.id);
				})
			]
		})
	});
}
//#endregion
export { RotinaPage as component };
