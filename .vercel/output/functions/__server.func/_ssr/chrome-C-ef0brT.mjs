import { x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { _ as ChevronLeft } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/chrome-C-ef0brT.js
var import_jsx_runtime = require_jsx_runtime();
function Wordmark({ back = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		className: "band",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "band-inner",
			children: [back ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/",
				className: "back",
				"aria-label": "Voltar ao início",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, {
					className: "size-6",
					strokeWidth: 2.4
				})
			}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "wordmark",
				children: "projeto amora"
			})]
		})
	});
}
function Page({ title, lede, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "shell",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wordmark, { back: true }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "column px-4 py-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-2xl font-extrabold leading-tight",
					children: title
				}),
				lede ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-base font-bold text-muted",
					children: lede
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-5",
					children
				})
			]
		})]
	});
}
//#endregion
export { Wordmark as n, Page as t };
