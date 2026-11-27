import { x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as SERVICES } from "./data-5OxLTXbm.mjs";
import { t as Page } from "./chrome-C-ef0brT.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/emergencia-vHjZPSMu.js
var import_jsx_runtime = require_jsx_runtime();
function EmergenciaPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Page, {
		title: "Ligar para serviços de emergência",
		lede: "Se você ou alguém perto precisa de ajuda agora, estes serviços atendem no Brasil. No celular, o botão abre o discador.",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "stack",
			children: [SERVICES.map((service) => {
				const Icon = service.icon;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "panel",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "chip chip-solid",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								className: "size-5",
								strokeWidth: 2.3,
								"aria-hidden": "true"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-base font-extrabold",
									children: service.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-bold text-muted",
									children: service.detail
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "service-number",
									children: service.number
								})
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						className: "primary mt-4 w-full",
						href: `tel:${service.tel}`,
						children: ["Ligar ", service.number]
					})]
				}, service.id);
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-bold text-muted",
				children: "Se a ligação não completar, disque o número no teclado do telefone."
			})]
		})
	});
}
//#endregion
export { EmergenciaPage as component };
