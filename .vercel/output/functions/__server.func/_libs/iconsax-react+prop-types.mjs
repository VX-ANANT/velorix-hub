import { r as __toESM, t as __commonJSMin } from "../_runtime.mjs";
import { u as require_react } from "./@floating-ui/react-dom+[...].mjs";
//#region node_modules/iconsax-react/dist/esm/_rollupPluginBabelHelpers-3bc641ae.js
function _extends() {
	_extends = Object.assign || function(target) {
		for (var i = 1; i < arguments.length; i++) {
			var source = arguments[i];
			for (var key in source) if (Object.prototype.hasOwnProperty.call(source, key)) target[key] = source[key];
		}
		return target;
	};
	return _extends.apply(this, arguments);
}
function _objectWithoutPropertiesLoose(source, excluded) {
	if (source == null) return {};
	var target = {};
	var sourceKeys = Object.keys(source);
	var key, i;
	for (i = 0; i < sourceKeys.length; i++) {
		key = sourceKeys[i];
		if (excluded.indexOf(key) >= 0) continue;
		target[key] = source[key];
	}
	return target;
}
function _objectWithoutProperties(source, excluded) {
	if (source == null) return {};
	var target = _objectWithoutPropertiesLoose(source, excluded);
	var key, i;
	if (Object.getOwnPropertySymbols) {
		var sourceSymbolKeys = Object.getOwnPropertySymbols(source);
		for (i = 0; i < sourceSymbolKeys.length; i++) {
			key = sourceSymbolKeys[i];
			if (excluded.indexOf(key) >= 0) continue;
			if (!Object.prototype.propertyIsEnumerable.call(source, key)) continue;
			target[key] = source[key];
		}
	}
	return target;
}
//#endregion
//#region node_modules/prop-types/lib/ReactPropTypesSecret.js
/**
* Copyright (c) 2013-present, Facebook, Inc.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var require_ReactPropTypesSecret = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";
}));
//#endregion
//#region node_modules/prop-types/factoryWithThrowingShims.js
/**
* Copyright (c) 2013-present, Facebook, Inc.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var require_factoryWithThrowingShims = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var ReactPropTypesSecret = require_ReactPropTypesSecret();
	function emptyFunction() {}
	function emptyFunctionWithReset() {}
	emptyFunctionWithReset.resetWarningCache = emptyFunction;
	module.exports = function() {
		function shim(props, propName, componentName, location, propFullName, secret) {
			if (secret === ReactPropTypesSecret) return;
			var err = /* @__PURE__ */ new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
			err.name = "Invariant Violation";
			throw err;
		}
		shim.isRequired = shim;
		function getShim() {
			return shim;
		}
		var ReactPropTypes = {
			array: shim,
			bigint: shim,
			bool: shim,
			func: shim,
			number: shim,
			object: shim,
			string: shim,
			symbol: shim,
			any: shim,
			arrayOf: getShim,
			element: shim,
			elementType: shim,
			instanceOf: getShim,
			node: shim,
			objectOf: getShim,
			oneOf: getShim,
			oneOfType: getShim,
			shape: getShim,
			exact: getShim,
			checkPropTypes: emptyFunctionWithReset,
			resetWarningCache: emptyFunction
		};
		ReactPropTypes.PropTypes = ReactPropTypes;
		return ReactPropTypes;
	};
}));
//#endregion
//#region node_modules/prop-types/index.js
var require_prop_types = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = require_factoryWithThrowingShims()();
}));
//#endregion
//#region node_modules/iconsax-react/dist/esm/ArrowLeft2.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_prop_types = /* @__PURE__ */ __toESM(require_prop_types());
var _excluded$47 = [
	"variant",
	"color",
	"size"
];
var Bold$47 = function Bold(_ref) {
	var color = _ref.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		fill: color,
		d: "M13.978 5.319l-3.21 3.21-1.97 1.96a2.13 2.13 0 000 3.01l5.18 5.18c.68.68 1.84.19 1.84-.76V6.079c0-.96-1.16-1.44-1.84-.76z"
	}));
};
var Broken$47 = function Broken(_ref2) {
	var color = _ref2.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		stroke: color,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeMiterlimit: "10",
		strokeWidth: "1.5",
		d: "M11.19 7.94l-2.62 2.62c-.77.77-.77 2.03 0 2.8l6.52 6.52M15.09 4.04l-1.04 1.04"
	}));
};
var Bulk$47 = function Bulk(_ref3) {
	var color = _ref3.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		fill: color,
		d: "M10.77 8.52l5.05 3.79v5.61c0 .96-1.16 1.44-1.84.76L8.8 13.51a2.13 2.13 0 010-3.01l1.97-1.98z",
		opacity: ".4"
	}), /*#__PURE__*/ import_react.createElement("path", {
		fill: color,
		d: "M15.82 6.08v6.23l-5.05-3.79 3.21-3.21c.68-.67 1.84-.19 1.84.77z"
	}));
};
var Linear$47 = function Linear(_ref4) {
	var color = _ref4.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		stroke: color,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeMiterlimit: "10",
		strokeWidth: "1.5",
		d: "M15 19.92L8.48 13.4c-.77-.77-.77-2.03 0-2.8L15 4.08"
	}));
};
var Outline$47 = function Outline(_ref5) {
	var color = _ref5.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		fill: color,
		d: "M15 20.67c-.19 0-.38-.07-.53-.22l-6.52-6.52a2.74 2.74 0 010-3.86l6.52-6.52c.29-.29.77-.29 1.06 0 .29.29.29.77 0 1.06l-6.52 6.52c-.48.48-.48 1.26 0 1.74l6.52 6.52c.29.29.29.77 0 1.06-.15.14-.34.22-.53.22z"
	}));
};
var TwoTone$47 = function TwoTone(_ref6) {
	var color = _ref6.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		stroke: color,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeMiterlimit: "10",
		strokeWidth: "1.5",
		d: "M15 19.92L8.48 13.4c-.77-.77-.77-2.03 0-2.8L15 4.08"
	}));
};
var chooseVariant$47 = function chooseVariant(variant, color) {
	switch (variant) {
		case "Bold": return /*#__PURE__*/ import_react.createElement(Bold$47, { color });
		case "Broken": return /*#__PURE__*/ import_react.createElement(Broken$47, { color });
		case "Bulk": return /*#__PURE__*/ import_react.createElement(Bulk$47, { color });
		case "Linear": return /*#__PURE__*/ import_react.createElement(Linear$47, { color });
		case "Outline": return /*#__PURE__*/ import_react.createElement(Outline$47, { color });
		case "TwoTone": return /*#__PURE__*/ import_react.createElement(TwoTone$47, { color });
		default: return /*#__PURE__*/ import_react.createElement(Linear$47, { color });
	}
};
var ArrowLeft2 = /*#__PURE__*/ (0, import_react.forwardRef)(function(_ref7, ref) {
	var variant = _ref7.variant, color = _ref7.color, size = _ref7.size, rest = _objectWithoutProperties(_ref7, _excluded$47);
	return /*#__PURE__*/ import_react.createElement("svg", _extends({}, rest, {
		xmlns: "http://www.w3.org/2000/svg",
		ref,
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none"
	}), chooseVariant$47(variant, color));
});
ArrowLeft2.propTypes = {
	variant: import_prop_types.default.oneOf([
		"Linear",
		"Bold",
		"Broken",
		"Bulk",
		"Outline",
		"TwoTone"
	]),
	color: import_prop_types.default.string,
	size: import_prop_types.default.oneOfType([import_prop_types.default.string, import_prop_types.default.number])
};
ArrowLeft2.defaultProps = {
	variant: "Linear",
	color: "currentColor",
	size: "24"
};
ArrowLeft2.displayName = "ArrowLeft2";
//#endregion
//#region node_modules/iconsax-react/dist/esm/ArrowLeft.js
var _excluded$46 = [
	"variant",
	"color",
	"size"
];
var Bold$46 = function Bold(_ref) {
	var color = _ref.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		fill: color,
		d: "M16.19 2H7.81C4.17 2 2 4.17 2 7.81v8.37C2 19.83 4.17 22 7.81 22h8.37c3.64 0 5.81-2.17 5.81-5.81V7.81C22 4.17 19.83 2 16.19 2zM18 12.75H7.81l3.01 3.01c.29.29.29.77 0 1.06-.15.15-.34.22-.53.22s-.38-.07-.53-.22l-4.29-4.29a.75.75 0 010-1.06l4.29-4.29c.29-.29.77-.29 1.06 0 .29.29.29.77 0 1.06l-3.01 3.01H18c.41 0 .75.34.75.75s-.34.75-.75.75z"
	}));
};
var Broken$46 = function Broken(_ref2) {
	var color = _ref2.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		stroke: color,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeMiterlimit: "10",
		strokeWidth: "1.5",
		d: "M9.57 5.93L3.5 12l6.07 6.07M12.82 12H3.5M20.33 12h-3.48"
	}));
};
var Bulk$46 = function Bulk(_ref3) {
	var color = _ref3.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		fill: color,
		d: "M7.81 2h8.37C19.83 2 22 4.17 22 7.81v8.37c0 3.64-2.17 5.81-5.81 5.81H7.81C4.17 22 2 19.83 2 16.19V7.81C2 4.17 4.17 2 7.81 2z",
		opacity: ".4"
	}), /*#__PURE__*/ import_react.createElement("path", {
		fill: color,
		d: "M5.47 11.47l4.29-4.29c.29-.29.77-.29 1.06 0 .29.29.29.77 0 1.06l-3.01 3.01H18c.41 0 .75.34.75.75s-.34.75-.75.75H7.81l3.01 3.01c.29.29.29.77 0 1.06-.15.15-.34.22-.53.22s-.38-.07-.53-.22l-4.29-4.29a.75.75 0 010-1.06z"
	}));
};
var Linear$46 = function Linear(_ref4) {
	var color = _ref4.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		stroke: color,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeMiterlimit: "10",
		strokeWidth: "1.5",
		d: "M9.57 5.93L3.5 12l6.07 6.07M20.5 12H3.67"
	}));
};
var Outline$46 = function Outline(_ref5) {
	var color = _ref5.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		fill: color,
		d: "M9.57 18.82c-.19 0-.38-.07-.53-.22l-6.07-6.07a.754.754 0 010-1.06L9.04 5.4c.29-.29.77-.29 1.06 0 .29.29.29.77 0 1.06L4.56 12l5.54 5.54c.29.29.29.77 0 1.06-.14.15-.34.22-.53.22z"
	}), /*#__PURE__*/ import_react.createElement("path", {
		fill: color,
		d: "M20.5 12.75H3.67c-.41 0-.75-.34-.75-.75s.34-.75.75-.75H20.5c.41 0 .75.34.75.75s-.34.75-.75.75z"
	}));
};
var TwoTone$46 = function TwoTone(_ref6) {
	var color = _ref6.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		stroke: color,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeMiterlimit: "10",
		strokeWidth: "1.5",
		d: "M9.57 5.93L3.5 12l6.07 6.07"
	}), /*#__PURE__*/ import_react.createElement("path", {
		stroke: color,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeMiterlimit: "10",
		strokeWidth: "1.5",
		d: "M20.5 12H3.67",
		opacity: ".4"
	}));
};
var chooseVariant$46 = function chooseVariant(variant, color) {
	switch (variant) {
		case "Bold": return /*#__PURE__*/ import_react.createElement(Bold$46, { color });
		case "Broken": return /*#__PURE__*/ import_react.createElement(Broken$46, { color });
		case "Bulk": return /*#__PURE__*/ import_react.createElement(Bulk$46, { color });
		case "Linear": return /*#__PURE__*/ import_react.createElement(Linear$46, { color });
		case "Outline": return /*#__PURE__*/ import_react.createElement(Outline$46, { color });
		case "TwoTone": return /*#__PURE__*/ import_react.createElement(TwoTone$46, { color });
		default: return /*#__PURE__*/ import_react.createElement(Linear$46, { color });
	}
};
var ArrowLeft = /*#__PURE__*/ (0, import_react.forwardRef)(function(_ref7, ref) {
	var variant = _ref7.variant, color = _ref7.color, size = _ref7.size, rest = _objectWithoutProperties(_ref7, _excluded$46);
	return /*#__PURE__*/ import_react.createElement("svg", _extends({}, rest, {
		xmlns: "http://www.w3.org/2000/svg",
		ref,
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none"
	}), chooseVariant$46(variant, color));
});
ArrowLeft.propTypes = {
	variant: import_prop_types.default.oneOf([
		"Linear",
		"Bold",
		"Broken",
		"Bulk",
		"Outline",
		"TwoTone"
	]),
	color: import_prop_types.default.string,
	size: import_prop_types.default.oneOfType([import_prop_types.default.string, import_prop_types.default.number])
};
ArrowLeft.defaultProps = {
	variant: "Linear",
	color: "currentColor",
	size: "24"
};
ArrowLeft.displayName = "ArrowLeft";
//#endregion
//#region node_modules/iconsax-react/dist/esm/ArrowRight2.js
var _excluded$45 = [
	"variant",
	"color",
	"size"
];
var Bold$45 = function Bold(_ref) {
	var color = _ref.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		fill: color,
		d: "M15.2 10.492l-1.97-1.97-3.21-3.21c-.68-.67-1.84-.19-1.84.77v11.84c0 .96 1.16 1.44 1.84.76l5.18-5.18c.83-.82.83-2.18 0-3.01z"
	}));
};
var Broken$45 = function Broken(_ref2) {
	var color = _ref2.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		stroke: color,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeMiterlimit: "10",
		strokeWidth: "1.5",
		d: "M12.9 7.94l2.62 2.62c.77.77.77 2.03 0 2.8L9 19.87M9 4.04l1.04 1.04"
	}));
};
var Bulk$45 = function Bulk(_ref3) {
	var color = _ref3.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		fill: color,
		d: "M13.23 8.52l-5.05 3.79v5.61c0 .96 1.16 1.44 1.84.76l5.18-5.18c.83-.83.83-2.18 0-3.01l-1.97-1.97z",
		opacity: ".4"
	}), /*#__PURE__*/ import_react.createElement("path", {
		fill: color,
		d: "M8.18 6.08v6.23l5.05-3.79-3.21-3.21c-.68-.67-1.84-.19-1.84.77z"
	}));
};
var Linear$45 = function Linear(_ref4) {
	var color = _ref4.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		stroke: color,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeMiterlimit: "10",
		strokeWidth: "1.5",
		d: "M8.91 19.92l6.52-6.52c.77-.77.77-2.03 0-2.8L8.91 4.08"
	}));
};
var Outline$45 = function Outline(_ref5) {
	var color = _ref5.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		fill: color,
		d: "M8.91 20.67c-.19 0-.38-.07-.53-.22a.754.754 0 010-1.06l6.52-6.52c.48-.48.48-1.26 0-1.74L8.38 4.61a.754.754 0 010-1.06c.29-.29.77-.29 1.06 0l6.52 6.52c.51.51.8 1.2.8 1.93s-.28 1.42-.8 1.93l-6.52 6.52c-.15.14-.34.22-.53.22z"
	}));
};
var TwoTone$45 = function TwoTone(_ref6) {
	var color = _ref6.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		stroke: color,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeMiterlimit: "10",
		strokeWidth: "1.5",
		d: "M8.91 19.92l6.52-6.52c.77-.77.77-2.03 0-2.8L8.91 4.08"
	}));
};
var chooseVariant$45 = function chooseVariant(variant, color) {
	switch (variant) {
		case "Bold": return /*#__PURE__*/ import_react.createElement(Bold$45, { color });
		case "Broken": return /*#__PURE__*/ import_react.createElement(Broken$45, { color });
		case "Bulk": return /*#__PURE__*/ import_react.createElement(Bulk$45, { color });
		case "Linear": return /*#__PURE__*/ import_react.createElement(Linear$45, { color });
		case "Outline": return /*#__PURE__*/ import_react.createElement(Outline$45, { color });
		case "TwoTone": return /*#__PURE__*/ import_react.createElement(TwoTone$45, { color });
		default: return /*#__PURE__*/ import_react.createElement(Linear$45, { color });
	}
};
var ArrowRight2 = /*#__PURE__*/ (0, import_react.forwardRef)(function(_ref7, ref) {
	var variant = _ref7.variant, color = _ref7.color, size = _ref7.size, rest = _objectWithoutProperties(_ref7, _excluded$45);
	return /*#__PURE__*/ import_react.createElement("svg", _extends({}, rest, {
		xmlns: "http://www.w3.org/2000/svg",
		ref,
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none"
	}), chooseVariant$45(variant, color));
});
ArrowRight2.propTypes = {
	variant: import_prop_types.default.oneOf([
		"Linear",
		"Bold",
		"Broken",
		"Bulk",
		"Outline",
		"TwoTone"
	]),
	color: import_prop_types.default.string,
	size: import_prop_types.default.oneOfType([import_prop_types.default.string, import_prop_types.default.number])
};
ArrowRight2.defaultProps = {
	variant: "Linear",
	color: "currentColor",
	size: "24"
};
ArrowRight2.displayName = "ArrowRight2";
//#endregion
//#region node_modules/iconsax-react/dist/esm/ArrowRight.js
var _excluded$44 = [
	"variant",
	"color",
	"size"
];
var Bold$44 = function Bold(_ref) {
	var color = _ref.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		fill: color,
		d: "M16.19 2H7.81C4.17 2 2 4.17 2 7.81v8.37C2 19.83 4.17 22 7.81 22h8.37c3.64 0 5.81-2.17 5.81-5.81V7.81C22 4.17 19.83 2 16.19 2zm2.34 10.53l-4.29 4.29c-.15.15-.34.22-.53.22s-.38-.07-.53-.22a.754.754 0 010-1.06l3.01-3.01H6c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h10.19l-3.01-3.01a.754.754 0 010-1.06c.29-.29.77-.29 1.06 0l4.29 4.29a.75.75 0 010 1.06z"
	}));
};
var Broken$44 = function Broken(_ref2) {
	var color = _ref2.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		stroke: color,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeMiterlimit: "10",
		strokeWidth: "1.5",
		d: "M14.43 5.93L20.5 12l-6.07 6.07M11.01 12h9.32M3.5 12h3.47"
	}));
};
var Bulk$44 = function Bulk(_ref3) {
	var color = _ref3.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		fill: color,
		d: "M16.19 2H7.81C4.17 2 2 4.17 2 7.81v8.37C2 19.83 4.17 22 7.81 22h8.37c3.64 0 5.81-2.17 5.81-5.81V7.81C22 4.17 19.83 2 16.19 2z",
		opacity: ".4"
	}), /*#__PURE__*/ import_react.createElement("path", {
		fill: color,
		d: "M18.53 11.47l-4.29-4.29a.754.754 0 00-1.06 0c-.29.29-.29.77 0 1.06l3.01 3.01H6c-.41 0-.75.34-.75.75s.34.75.75.75h10.19l-3.01 3.01c-.29.29-.29.77 0 1.06.15.15.34.22.53.22s.38-.07.53-.22l4.29-4.29a.75.75 0 000-1.06z"
	}));
};
var Linear$44 = function Linear(_ref4) {
	var color = _ref4.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		stroke: color,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeMiterlimit: "10",
		strokeWidth: "1.5",
		d: "M14.43 5.93L20.5 12l-6.07 6.07M3.5 12h16.83"
	}));
};
var Outline$44 = function Outline(_ref5) {
	var color = _ref5.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		fill: color,
		d: "M14.43 18.82c-.19 0-.38-.07-.53-.22a.754.754 0 010-1.06L19.44 12 13.9 6.46a.754.754 0 010-1.06c.29-.29.77-.29 1.06 0l6.07 6.07c.29.29.29.77 0 1.06l-6.07 6.07c-.15.15-.34.22-.53.22z"
	}), /*#__PURE__*/ import_react.createElement("path", {
		fill: color,
		d: "M20.33 12.75H3.5c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h16.83c.41 0 .75.34.75.75s-.34.75-.75.75z"
	}));
};
var TwoTone$44 = function TwoTone(_ref6) {
	var color = _ref6.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		stroke: color,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeMiterlimit: "10",
		strokeWidth: "1.5",
		d: "M14.43 5.93L20.5 12l-6.07 6.07"
	}), /*#__PURE__*/ import_react.createElement("path", {
		stroke: color,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeMiterlimit: "10",
		strokeWidth: "1.5",
		d: "M3.5 12h16.83",
		opacity: ".4"
	}));
};
var chooseVariant$44 = function chooseVariant(variant, color) {
	switch (variant) {
		case "Bold": return /*#__PURE__*/ import_react.createElement(Bold$44, { color });
		case "Broken": return /*#__PURE__*/ import_react.createElement(Broken$44, { color });
		case "Bulk": return /*#__PURE__*/ import_react.createElement(Bulk$44, { color });
		case "Linear": return /*#__PURE__*/ import_react.createElement(Linear$44, { color });
		case "Outline": return /*#__PURE__*/ import_react.createElement(Outline$44, { color });
		case "TwoTone": return /*#__PURE__*/ import_react.createElement(TwoTone$44, { color });
		default: return /*#__PURE__*/ import_react.createElement(Linear$44, { color });
	}
};
var ArrowRight = /*#__PURE__*/ (0, import_react.forwardRef)(function(_ref7, ref) {
	var variant = _ref7.variant, color = _ref7.color, size = _ref7.size, rest = _objectWithoutProperties(_ref7, _excluded$44);
	return /*#__PURE__*/ import_react.createElement("svg", _extends({}, rest, {
		xmlns: "http://www.w3.org/2000/svg",
		ref,
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none"
	}), chooseVariant$44(variant, color));
});
ArrowRight.propTypes = {
	variant: import_prop_types.default.oneOf([
		"Linear",
		"Bold",
		"Broken",
		"Bulk",
		"Outline",
		"TwoTone"
	]),
	color: import_prop_types.default.string,
	size: import_prop_types.default.oneOfType([import_prop_types.default.string, import_prop_types.default.number])
};
ArrowRight.defaultProps = {
	variant: "Linear",
	color: "currentColor",
	size: "24"
};
ArrowRight.displayName = "ArrowRight";
//#endregion
//#region node_modules/iconsax-react/dist/esm/ArrowRotateLeft.js
var _excluded$43 = [
	"variant",
	"color",
	"size"
];
var Bold$43 = function Bold(_ref) {
	var color = _ref.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		fill: color,
		d: "M16.19 2H7.81C4.17 2 2 4.17 2 7.81v8.37C2 19.83 4.17 22 7.81 22h8.37c3.64 0 5.81-2.17 5.81-5.81V7.81C22 4.17 19.83 2 16.19 2zM12 18.58c-3.17 0-5.75-2.58-5.75-5.75 0-1.14.33-2.25.97-3.19.23-.34.7-.44 1.04-.21.34.23.44.7.21 1.04a4.26 4.26 0 003.54 6.61 4.26 4.26 0 004.25-4.25c0-2.24-1.74-4.08-3.94-4.24l.41.3c.33.24.41.71.16 1.05a.75.75 0 01-1.05.16L9.9 8.69a.769.769 0 01-.18-.18c-.01-.01-.02-.02-.03-.04a.917.917 0 01-.09-.23.942.942 0 01-.01-.29l.03-.12c.02-.07.06-.13.1-.2.02-.01.04-.03.06-.05l1.66-1.9c.27-.31.75-.34 1.06-.07.31.27.34.75.07 1.06l-.37.43a5.76 5.76 0 015.56 5.75c-.01 3.15-2.59 5.73-5.76 5.73z"
	}));
};
var Broken$43 = function Broken(_ref2) {
	var color = _ref2.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		stroke: color,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeWidth: "1.5",
		d: "M20.67 13.33c0 4.79-3.88 8.67-8.67 8.67s-8.67-3.88-8.67-8.67c0-1.78.54-3.44 1.46-4.82m4.32-3.43c.87-.26 1.83-.43 2.89-.43 3.21 0 6.02 1.75 7.51 4.34M7.87 5.32L10.76 2M7.87 5.32l3.37 2.46"
	}));
};
var Bulk$43 = function Bulk(_ref3) {
	var color = _ref3.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		fill: color,
		d: "M7.81 2h8.37C19.83 2 22 4.17 22 7.81v8.37c0 3.64-2.17 5.81-5.81 5.81H7.81C4.17 22 2 19.83 2 16.19V7.81C2 4.17 4.17 2 7.81 2z",
		opacity: ".4"
	}), /*#__PURE__*/ import_react.createElement("path", {
		fill: color,
		d: "M12 18.58c-3.17 0-5.75-2.58-5.75-5.75 0-1.14.33-2.25.97-3.19.23-.34.7-.44 1.04-.21.34.23.44.7.21 1.04a4.26 4.26 0 003.54 6.61 4.26 4.26 0 004.25-4.25c0-2.24-1.74-4.08-3.94-4.24l.41.3c.33.24.41.71.16 1.05a.75.75 0 01-1.05.16L9.9 8.69a.769.769 0 01-.18-.18c-.01-.01-.02-.02-.03-.04a.917.917 0 01-.09-.23.942.942 0 01-.01-.29l.03-.12c.02-.07.06-.13.1-.2.02-.01.04-.03.06-.05l1.66-1.9c.27-.31.75-.34 1.06-.07.31.27.34.75.07 1.06l-.37.43a5.76 5.76 0 015.56 5.75c-.01 3.15-2.59 5.73-5.76 5.73z"
	}));
};
var Linear$43 = function Linear(_ref4) {
	var color = _ref4.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		stroke: color,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeWidth: "1.5",
		d: "M9.11 5.08c.87-.26 1.83-.43 2.89-.43 4.79 0 8.67 3.88 8.67 8.67s-3.88 8.67-8.67 8.67-8.67-3.88-8.67-8.67c0-1.78.54-3.44 1.46-4.82M7.87 5.32L10.76 2M7.87 5.32l3.37 2.46"
	}));
};
var Outline$43 = function Outline(_ref5) {
	var color = _ref5.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		fill: color,
		d: "M12 22.75c-5.2 0-9.42-4.23-9.42-9.42 0-1.87.55-3.68 1.59-5.24.23-.34.7-.44 1.04-.21.34.23.44.7.21 1.04a7.925 7.925 0 006.59 12.32c4.37 0 7.92-3.55 7.92-7.92S16.37 5.4 12 5.4c-.92 0-1.82.13-2.67.39a.75.75 0 01-.94-.5c-.12-.4.1-.82.5-.94 1-.3 2.04-.46 3.11-.46 5.2 0 9.42 4.23 9.42 9.42 0 5.19-4.22 9.44-9.42 9.44z"
	}), /*#__PURE__*/ import_react.createElement("path", {
		fill: color,
		d: "M7.87 6.07a.748.748 0 01-.57-1.24l2.89-3.32c.27-.31.75-.35 1.06-.07.31.27.34.75.07 1.06L8.43 5.81c-.15.17-.36.26-.56.26z"
	}), /*#__PURE__*/ import_react.createElement("path", {
		fill: color,
		d: "M11.24 8.53c-.15 0-.31-.05-.44-.14L7.42 5.92a.751.751 0 01.89-1.21l3.37 2.46c.33.24.41.71.16 1.05a.71.71 0 01-.6.31z"
	}));
};
var TwoTone$43 = function TwoTone(_ref6) {
	var color = _ref6.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		stroke: color,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeWidth: "1.5",
		d: "M9.11 5.08c.87-.26 1.83-.43 2.89-.43 4.79 0 8.67 3.88 8.67 8.67s-3.88 8.67-8.67 8.67-8.67-3.88-8.67-8.67c0-1.78.54-3.44 1.46-4.82",
		opacity: ".4"
	}), /*#__PURE__*/ import_react.createElement("path", {
		stroke: color,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeWidth: "1.5",
		d: "M7.87 5.32L10.76 2M7.87 5.32l3.37 2.46"
	}));
};
var chooseVariant$43 = function chooseVariant(variant, color) {
	switch (variant) {
		case "Bold": return /*#__PURE__*/ import_react.createElement(Bold$43, { color });
		case "Broken": return /*#__PURE__*/ import_react.createElement(Broken$43, { color });
		case "Bulk": return /*#__PURE__*/ import_react.createElement(Bulk$43, { color });
		case "Linear": return /*#__PURE__*/ import_react.createElement(Linear$43, { color });
		case "Outline": return /*#__PURE__*/ import_react.createElement(Outline$43, { color });
		case "TwoTone": return /*#__PURE__*/ import_react.createElement(TwoTone$43, { color });
		default: return /*#__PURE__*/ import_react.createElement(Linear$43, { color });
	}
};
var ArrowRotateLeft = /*#__PURE__*/ (0, import_react.forwardRef)(function(_ref7, ref) {
	var variant = _ref7.variant, color = _ref7.color, size = _ref7.size, rest = _objectWithoutProperties(_ref7, _excluded$43);
	return /*#__PURE__*/ import_react.createElement("svg", _extends({}, rest, {
		xmlns: "http://www.w3.org/2000/svg",
		ref,
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none"
	}), chooseVariant$43(variant, color));
});
ArrowRotateLeft.propTypes = {
	variant: import_prop_types.default.oneOf([
		"Linear",
		"Bold",
		"Broken",
		"Bulk",
		"Outline",
		"TwoTone"
	]),
	color: import_prop_types.default.string,
	size: import_prop_types.default.oneOfType([import_prop_types.default.string, import_prop_types.default.number])
};
ArrowRotateLeft.defaultProps = {
	variant: "Linear",
	color: "currentColor",
	size: "24"
};
ArrowRotateLeft.displayName = "ArrowRotateLeft";
//#endregion
//#region node_modules/iconsax-react/dist/esm/ArrowUp2.js
var _excluded$42 = [
	"variant",
	"color",
	"size"
];
var Bold$42 = function Bold(_ref) {
	var color = _ref.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		fill: color,
		d: "M18.68 13.978l-3.21-3.21-1.96-1.97a2.13 2.13 0 00-3.01 0l-5.18 5.18c-.68.68-.19 1.84.76 1.84h11.84c.96 0 1.44-1.16.76-1.84z"
	}));
};
var Broken$42 = function Broken(_ref2) {
	var color = _ref2.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		stroke: color,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeMiterlimit: "10",
		strokeWidth: "1.5",
		d: "M16.01 11.15L13.4 8.53c-.77-.77-2.03-.77-2.8 0l-6.52 6.52M19.92 15.05l-1.04-1.04"
	}));
};
var Bulk$42 = function Bulk(_ref3) {
	var color = _ref3.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		fill: color,
		d: "M15.48 10.77l-3.79 5.05H6.08c-.96 0-1.44-1.16-.76-1.84L10.5 8.8a2.13 2.13 0 013.01 0l1.97 1.97z",
		opacity: ".4"
	}), /*#__PURE__*/ import_react.createElement("path", {
		fill: color,
		d: "M17.92 15.82h-6.23l3.79-5.05 3.21 3.21c.67.68.19 1.84-.77 1.84z"
	}));
};
var Linear$42 = function Linear(_ref4) {
	var color = _ref4.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		stroke: color,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeMiterlimit: "10",
		strokeWidth: "1.5",
		d: "M19.92 15.05L13.4 8.53c-.77-.77-2.03-.77-2.8 0l-6.52 6.52"
	}));
};
var Outline$42 = function Outline(_ref5) {
	var color = _ref5.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		fill: color,
		d: "M19.92 15.8c-.19 0-.38-.07-.53-.22l-6.52-6.52c-.48-.48-1.26-.48-1.74 0l-6.52 6.52c-.29.29-.77.29-1.06 0a.754.754 0 010-1.06L10.07 8a2.74 2.74 0 013.86 0l6.52 6.52c.29.29.29.77 0 1.06-.15.14-.34.22-.53.22z"
	}));
};
var TwoTone$42 = function TwoTone(_ref6) {
	var color = _ref6.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		stroke: color,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeMiterlimit: "10",
		strokeWidth: "1.5",
		d: "M19.92 15.05L13.4 8.53c-.77-.77-2.03-.77-2.8 0l-6.52 6.52"
	}));
};
var chooseVariant$42 = function chooseVariant(variant, color) {
	switch (variant) {
		case "Bold": return /*#__PURE__*/ import_react.createElement(Bold$42, { color });
		case "Broken": return /*#__PURE__*/ import_react.createElement(Broken$42, { color });
		case "Bulk": return /*#__PURE__*/ import_react.createElement(Bulk$42, { color });
		case "Linear": return /*#__PURE__*/ import_react.createElement(Linear$42, { color });
		case "Outline": return /*#__PURE__*/ import_react.createElement(Outline$42, { color });
		case "TwoTone": return /*#__PURE__*/ import_react.createElement(TwoTone$42, { color });
		default: return /*#__PURE__*/ import_react.createElement(Linear$42, { color });
	}
};
var ArrowUp2 = /*#__PURE__*/ (0, import_react.forwardRef)(function(_ref7, ref) {
	var variant = _ref7.variant, color = _ref7.color, size = _ref7.size, rest = _objectWithoutProperties(_ref7, _excluded$42);
	return /*#__PURE__*/ import_react.createElement("svg", _extends({}, rest, {
		xmlns: "http://www.w3.org/2000/svg",
		ref,
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none"
	}), chooseVariant$42(variant, color));
});
ArrowUp2.propTypes = {
	variant: import_prop_types.default.oneOf([
		"Linear",
		"Bold",
		"Broken",
		"Bulk",
		"Outline",
		"TwoTone"
	]),
	color: import_prop_types.default.string,
	size: import_prop_types.default.oneOfType([import_prop_types.default.string, import_prop_types.default.number])
};
ArrowUp2.defaultProps = {
	variant: "Linear",
	color: "currentColor",
	size: "24"
};
ArrowUp2.displayName = "ArrowUp2";
//#endregion
//#region node_modules/iconsax-react/dist/esm/Export.js
var _excluded$41 = [
	"variant",
	"color",
	"size"
];
var Bold$41 = function Bold(_ref) {
	var color = _ref.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		fill: color,
		d: "M21.14 9.898h-8.39v5.48c0 .41-.34.75-.75.75s-.75-.34-.75-.75v-5.48H2.86c-.48 0-.86.38-.86.86 0 5.89 4.11 10 10 10s10-4.11 10-10c0-.48-.38-.86-.86-.86z"
	}), /*#__PURE__*/ import_react.createElement("path", {
		fill: color,
		d: "M12.748 5.8l1.56 1.56c.29.29.77.29 1.06 0 .29-.29.29-.77 0-1.06l-2.85-2.84a.754.754 0 00-1.06 0l-2.84 2.85c-.14.15-.22.34-.22.53s.07.38.22.53c.29.29.77.29 1.06 0l1.56-1.56V9.9h1.5V5.8h.01z"
	}));
};
var Broken$41 = function Broken(_ref2) {
	var color = _ref2.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		stroke: color,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeMiterlimit: "10",
		strokeWidth: "1.5",
		d: "M17.52 18.01C16.16 19.25 14.29 20 12 20c-5 0-8-3.58-8-8M20 12c0 1.05-.17 2.05-.49 2.97M9.44 6.47L12 3.91l2.56 2.56M12 9.15V3.98M12 14.15v-1.96"
	}));
};
var Bulk$41 = function Bulk(_ref3) {
	var color = _ref3.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		fill: color,
		d: "M22 10.76a.86.86 0 00-.86-.86H2.86c-.48 0-.86.38-.86.86 0 5.89 4.11 10 10 10s10-4.12 10-10z",
		opacity: ".4"
	}), /*#__PURE__*/ import_react.createElement("path", {
		fill: color,
		d: "M12.53 3.46l2.85 2.84c.29.29.29.77 0 1.06-.29.29-.77.29-1.06 0L12.75 5.8v9.57c0 .41-.34.75-.75.75s-.75-.34-.75-.75V5.8L9.69 7.37c-.29.29-.77.29-1.06 0a.753.753 0 01-.23-.53c0-.19.07-.38.22-.53l2.85-2.84c.29-.3.77-.3 1.06-.01z"
	}));
};
var Linear$41 = function Linear(_ref4) {
	var color = _ref4.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		stroke: color,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeMiterlimit: "10",
		strokeWidth: "1.5",
		d: "M9.32 6.5l2.56-2.56 2.56 2.56M11.88 14.18V4.01M4 12c0 4.42 3 8 8 8s8-3.58 8-8"
	}));
};
var Outline$41 = function Outline(_ref5) {
	var color = _ref5.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		fill: color,
		d: "M14.44 7.25c-.19 0-.38-.07-.53-.22L11.88 5 9.85 7.03c-.29.29-.77.29-1.06 0a.754.754 0 010-1.06l2.56-2.56c.29-.29.77-.29 1.06 0l2.56 2.56c.29.29.29.77 0 1.06-.15.15-.34.22-.53.22z"
	}), /*#__PURE__*/ import_react.createElement("path", {
		fill: color,
		d: "M11.88 14.93c-.41 0-.75-.34-.75-.75V4.01c0-.41.34-.75.75-.75s.75.34.75.75v10.17c0 .42-.34.75-.75.75z"
	}), /*#__PURE__*/ import_react.createElement("path", {
		fill: color,
		d: "M12 20.75c-5.15 0-8.75-3.6-8.75-8.75 0-.41.34-.75.75-.75s.75.34.75.75c0 4.27 2.98 7.25 7.25 7.25s7.25-2.98 7.25-7.25c0-.41.34-.75.75-.75s.75.34.75.75c0 5.15-3.6 8.75-8.75 8.75z"
	}));
};
var TwoTone$41 = function TwoTone(_ref6) {
	var color = _ref6.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("g", { opacity: ".4" }, /*#__PURE__*/ import_react.createElement("path", {
		stroke: color,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeMiterlimit: "10",
		strokeWidth: "1.5",
		d: "M9.32 6.5l2.56-2.56 2.56 2.56M11.88 14.18V4.01"
	})), /*#__PURE__*/ import_react.createElement("path", {
		stroke: color,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeMiterlimit: "10",
		strokeWidth: "1.5",
		d: "M4 12c0 4.42 3 8 8 8s8-3.58 8-8"
	}));
};
var chooseVariant$41 = function chooseVariant(variant, color) {
	switch (variant) {
		case "Bold": return /*#__PURE__*/ import_react.createElement(Bold$41, { color });
		case "Broken": return /*#__PURE__*/ import_react.createElement(Broken$41, { color });
		case "Bulk": return /*#__PURE__*/ import_react.createElement(Bulk$41, { color });
		case "Linear": return /*#__PURE__*/ import_react.createElement(Linear$41, { color });
		case "Outline": return /*#__PURE__*/ import_react.createElement(Outline$41, { color });
		case "TwoTone": return /*#__PURE__*/ import_react.createElement(TwoTone$41, { color });
		default: return /*#__PURE__*/ import_react.createElement(Linear$41, { color });
	}
};
var Export = /*#__PURE__*/ (0, import_react.forwardRef)(function(_ref7, ref) {
	var variant = _ref7.variant, color = _ref7.color, size = _ref7.size, rest = _objectWithoutProperties(_ref7, _excluded$41);
	return /*#__PURE__*/ import_react.createElement("svg", _extends({}, rest, {
		xmlns: "http://www.w3.org/2000/svg",
		ref,
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none"
	}), chooseVariant$41(variant, color));
});
Export.propTypes = {
	variant: import_prop_types.default.oneOf([
		"Linear",
		"Bold",
		"Broken",
		"Bulk",
		"Outline",
		"TwoTone"
	]),
	color: import_prop_types.default.string,
	size: import_prop_types.default.oneOfType([import_prop_types.default.string, import_prop_types.default.number])
};
Export.defaultProps = {
	variant: "Linear",
	color: "currentColor",
	size: "24"
};
Export.displayName = "Export";
//#endregion
//#region node_modules/iconsax-react/dist/esm/Logout.js
var _excluded$40 = [
	"variant",
	"color",
	"size"
];
var Bold$40 = function Bold(_ref) {
	var color = _ref.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		fill: color,
		d: "M7.878 12.07c0-.41.34-.75.75-.75h5.48V2.86a.869.869 0 00-.87-.86c-5.89 0-10 4.11-10 10s4.11 10 10 10c.47 0 .86-.38.86-.86v-8.33h-5.47a.734.734 0 01-.75-.74z"
	}), /*#__PURE__*/ import_react.createElement("path", {
		fill: color,
		d: "M20.542 11.54l-2.84-2.85a.754.754 0 00-1.06 0c-.29.29-.29.77 0 1.06l1.56 1.56h-4.1v1.5h4.09l-1.56 1.56c-.29.29-.29.77 0 1.06.15.15.34.22.53.22s.38-.07.53-.22l2.84-2.85c.3-.28.3-.75.01-1.04z"
	}));
};
var Broken$40 = function Broken(_ref2) {
	var color = _ref2.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		stroke: color,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeMiterlimit: "10",
		strokeWidth: "1.5",
		d: "M6.56 14.56L4 12l2.56-2.56M9.24 12H4.07M14.24 12h-1.96M18.01 6.48C19.25 7.84 20 9.71 20 12c0 5-3.58 8-8 8M12 4c1.05 0 2.05.17 2.97.49"
	}));
};
var Bulk$40 = function Bulk(_ref3) {
	var color = _ref3.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		fill: color,
		d: "M13.24 2c.47 0 .86.38.86.86v18.29c0 .47-.38.86-.86.86-5.89 0-10-4.11-10-10S7.36 2 13.24 2z",
		opacity: ".4"
	}), /*#__PURE__*/ import_react.createElement("path", {
		fill: color,
		d: "M20.54 11.54L17.7 8.69a.754.754 0 00-1.06 0c-.29.29-.29.77 0 1.06l1.56 1.56H8.63c-.41 0-.75.34-.75.75s.34.75.75.75h9.57l-1.56 1.56c-.29.29-.29.77 0 1.06.15.15.34.22.53.22s.38-.07.53-.22l2.84-2.85a.73.73 0 000-1.04z"
	}));
};
var Linear$40 = function Linear(_ref4) {
	var color = _ref4.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		stroke: color,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeMiterlimit: "10",
		strokeWidth: "1.5",
		d: "M17.44 14.62L20 12.06 17.44 9.5M9.76 12.06h10.17M11.76 20c-4.42 0-8-3-8-8s3.58-8 8-8"
	}));
};
var Outline$40 = function Outline(_ref5) {
	var color = _ref5.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		fill: color,
		d: "M17.44 15.37c-.19 0-.38-.07-.53-.22a.754.754 0 010-1.06l2.03-2.03-2.03-2.03a.754.754 0 010-1.06c.29-.29.77-.29 1.06 0l2.56 2.56c.29.29.29.77 0 1.06l-2.56 2.56c-.15.15-.34.22-.53.22z"
	}), /*#__PURE__*/ import_react.createElement("path", {
		fill: color,
		d: "M19.93 12.81H9.76c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h10.17c.41 0 .75.34.75.75s-.34.75-.75.75z"
	}), /*#__PURE__*/ import_react.createElement("path", {
		fill: color,
		d: "M11.76 20.75c-5.15 0-8.75-3.6-8.75-8.75s3.6-8.75 8.75-8.75c.41 0 .75.34.75.75s-.34.75-.75.75c-4.27 0-7.25 2.98-7.25 7.25s2.98 7.25 7.25 7.25c.41 0 .75.34.75.75s-.34.75-.75.75z"
	}));
};
var TwoTone$40 = function TwoTone(_ref6) {
	var color = _ref6.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("g", { opacity: ".4" }, /*#__PURE__*/ import_react.createElement("path", {
		stroke: color,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeMiterlimit: "10",
		strokeWidth: "1.5",
		d: "M17.44 14.62L20 12.06 17.44 9.5M9.76 12.06h10.17"
	})), /*#__PURE__*/ import_react.createElement("path", {
		stroke: color,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeMiterlimit: "10",
		strokeWidth: "1.5",
		d: "M11.76 20c-4.42 0-8-3-8-8s3.58-8 8-8"
	}));
};
var chooseVariant$40 = function chooseVariant(variant, color) {
	switch (variant) {
		case "Bold": return /*#__PURE__*/ import_react.createElement(Bold$40, { color });
		case "Broken": return /*#__PURE__*/ import_react.createElement(Broken$40, { color });
		case "Bulk": return /*#__PURE__*/ import_react.createElement(Bulk$40, { color });
		case "Linear": return /*#__PURE__*/ import_react.createElement(Linear$40, { color });
		case "Outline": return /*#__PURE__*/ import_react.createElement(Outline$40, { color });
		case "TwoTone": return /*#__PURE__*/ import_react.createElement(TwoTone$40, { color });
		default: return /*#__PURE__*/ import_react.createElement(Linear$40, { color });
	}
};
var Logout = /*#__PURE__*/ (0, import_react.forwardRef)(function(_ref7, ref) {
	var variant = _ref7.variant, color = _ref7.color, size = _ref7.size, rest = _objectWithoutProperties(_ref7, _excluded$40);
	return /*#__PURE__*/ import_react.createElement("svg", _extends({}, rest, {
		xmlns: "http://www.w3.org/2000/svg",
		ref,
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none"
	}), chooseVariant$40(variant, color));
});
Logout.propTypes = {
	variant: import_prop_types.default.oneOf([
		"Linear",
		"Bold",
		"Broken",
		"Bulk",
		"Outline",
		"TwoTone"
	]),
	color: import_prop_types.default.string,
	size: import_prop_types.default.oneOfType([import_prop_types.default.string, import_prop_types.default.number])
};
Logout.defaultProps = {
	variant: "Linear",
	color: "currentColor",
	size: "24"
};
Logout.displayName = "Logout";
//#endregion
//#region node_modules/iconsax-react/dist/esm/Activity.js
var _excluded$39 = [
	"variant",
	"color",
	"size"
];
var Bold$39 = function Bold(_ref) {
	var color = _ref.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M16.19 2H7.81C4.17 2 2 4.17 2 7.81v8.37C2 19.83 4.17 22 7.81 22h8.37c3.64 0 5.81-2.17 5.81-5.81V7.81C22 4.17 19.83 2 16.19 2Zm1.07 7.96-2.31 2.98c-.29.37-.7.61-1.17.66-.47.06-.93-.07-1.3-.36l-1.83-1.44a.22.22 0 0 0-.19-.05c-.04 0-.11.02-.17.1l-2.38 3.09c-.15.19-.37.29-.59.29-.16 0-.32-.05-.46-.16a.749.749 0 0 1-.14-1.05l2.38-3.09c.29-.37.7-.61 1.17-.67.46-.06.93.07 1.3.36l1.83 1.44c.07.06.14.06.19.05.04 0 .11-.02.17-.1l2.31-2.98a.74.74 0 0 1 1.05-.13c.33.27.39.74.14 1.06Z",
		fill: color
	}));
};
var Broken$39 = function Broken(_ref2) {
	var color = _ref2.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M2 12.96V15c0 5 2 7 7 7h6c5 0 7-2 7-7V9c0-5-2-7-7-7H9C4 2 2 4 2 9",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "m7.33 14.492 2.38-3.09c.34-.44.97-.52 1.41-.18l1.83 1.44c.44.34 1.07.26 1.41-.17l2.31-2.98",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Bulk$39 = function Bulk(_ref3) {
	var color = _ref3.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M16.19 2H7.81C4.17 2 2 4.17 2 7.81v8.37C2 19.83 4.17 22 7.81 22h8.37c3.64 0 5.81-2.17 5.81-5.81V7.81C22 4.17 19.83 2 16.19 2Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M7.33 15.238c-.16 0-.32-.05-.46-.16a.749.749 0 0 1-.14-1.05l2.38-3.09c.29-.37.7-.61 1.17-.67.46-.06.93.07 1.3.36l1.83 1.44c.07.06.14.06.19.05.04 0 .11-.02.17-.1l2.31-2.98a.74.74 0 0 1 1.05-.13c.33.25.39.72.13 1.05l-2.31 2.98c-.29.37-.7.61-1.17.66-.47.06-.93-.07-1.3-.36l-1.83-1.44a.22.22 0 0 0-.19-.05c-.04 0-.11.02-.17.1l-2.38 3.09c-.13.2-.35.3-.58.3Z",
		fill: color
	}));
};
var Linear$39 = function Linear(_ref4) {
	var color = _ref4.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M9 22h6c5 0 7-2 7-7V9c0-5-2-7-7-7H9C4 2 2 4 2 9v6c0 5 2 7 7 7Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "m7.33 14.49 2.38-3.09c.34-.44.97-.52 1.41-.18l1.83 1.44c.44.34 1.07.26 1.41-.17l2.31-2.98",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Outline$39 = function Outline(_ref5) {
	var color = _ref5.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M15 22.75H9c-5.43 0-7.75-2.32-7.75-7.75V9c0-5.43 2.32-7.75 7.75-7.75h6c5.43 0 7.75 2.32 7.75 7.75v6c0 5.43-2.32 7.75-7.75 7.75Zm-6-20C4.39 2.75 2.75 4.39 2.75 9v6c0 4.61 1.64 6.25 6.25 6.25h6c4.61 0 6.25-1.64 6.25-6.25V9c0-4.61-1.64-6.25-6.25-6.25H9Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M7.33 15.238c-.16 0-.32-.05-.46-.16a.749.749 0 0 1-.14-1.05l2.38-3.09c.29-.37.7-.61 1.17-.67.46-.06.93.07 1.3.36l1.83 1.44c.07.06.14.06.19.05.04 0 .11-.02.17-.1l2.31-2.98a.74.74 0 0 1 1.05-.13c.33.25.39.72.13 1.05l-2.31 2.98c-.29.37-.7.61-1.17.66-.47.06-.93-.07-1.3-.36l-1.83-1.44a.22.22 0 0 0-.19-.05c-.04 0-.11.02-.17.1l-2.38 3.09c-.13.2-.35.3-.58.3Z",
		fill: color
	}));
};
var TwoTone$39 = function TwoTone(_ref6) {
	var color = _ref6.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M9 22h6c5 0 7-2 7-7V9c0-5-2-7-7-7H9C4 2 2 4 2 9v6c0 5 2 7 7 7Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".44",
		d: "m7.33 14.492 2.38-3.09c.34-.44.97-.52 1.41-.18l1.83 1.44c.44.34 1.07.26 1.41-.17l2.31-2.98",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var chooseVariant$39 = function chooseVariant(variant, color) {
	switch (variant) {
		case "Bold": return /*#__PURE__*/ import_react.createElement(Bold$39, { color });
		case "Broken": return /*#__PURE__*/ import_react.createElement(Broken$39, { color });
		case "Bulk": return /*#__PURE__*/ import_react.createElement(Bulk$39, { color });
		case "Linear": return /*#__PURE__*/ import_react.createElement(Linear$39, { color });
		case "Outline": return /*#__PURE__*/ import_react.createElement(Outline$39, { color });
		case "TwoTone": return /*#__PURE__*/ import_react.createElement(TwoTone$39, { color });
		default: return /*#__PURE__*/ import_react.createElement(Linear$39, { color });
	}
};
var Activity = /*#__PURE__*/ (0, import_react.forwardRef)(function(_ref7, ref) {
	var variant = _ref7.variant, color = _ref7.color, size = _ref7.size, rest = _objectWithoutProperties(_ref7, _excluded$39);
	return /*#__PURE__*/ import_react.createElement("svg", _extends({}, rest, {
		xmlns: "http://www.w3.org/2000/svg",
		ref,
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none"
	}), chooseVariant$39(variant, color));
});
Activity.propTypes = {
	variant: import_prop_types.default.oneOf([
		"Linear",
		"Bold",
		"Broken",
		"Bulk",
		"Outline",
		"TwoTone"
	]),
	color: import_prop_types.default.string,
	size: import_prop_types.default.oneOfType([import_prop_types.default.string, import_prop_types.default.number])
};
Activity.defaultProps = {
	variant: "Linear",
	color: "currentColor",
	size: "24"
};
Activity.displayName = "Activity";
//#endregion
//#region node_modules/iconsax-react/dist/esm/CloudAdd.js
var _excluded$38 = [
	"variant",
	"color",
	"size"
];
var Bold$38 = function Bold(_ref) {
	var color = _ref.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M12 11.531c-2.76 0-5 2.24-5 5 0 .74.16 1.44.46 2.06.08.18.17.35.27.51a4.961 4.961 0 0 0 4.27 2.43c1.82 0 3.41-.98 4.27-2.43.1-.16.19-.33.27-.51.3-.62.46-1.32.46-2.06 0-2.76-2.24-5-5-5Zm2.07 4.57-2.13 1.97c-.14.13-.33.2-.51.2-.19 0-.38-.07-.53-.22l-.99-.99a.754.754 0 0 1 0-1.06c.29-.29.77-.29 1.06 0l.48.48 1.6-1.48c.31-.28.78-.26 1.06.04s.26.77-.04 1.06Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M20.2 17.072c-.36.32-.75.59-1.17.81-.36.18-.72-.17-.66-.57.04-.29.06-.59.06-.9 0-3.58-2.92-6.5-6.5-6.5s-6.5 2.92-6.5 6.5c0 .46.05.9.14 1.33.07.35-.2.7-.55.61-3.95-.96-3.97-7.04.45-7.35h.05c-3.21-8.93 10.33-12.5 11.88-3.12 4.33.55 6.08 6.32 2.8 9.19Z",
		fill: color
	}));
};
var Broken$38 = function Broken(_ref2) {
	var color = _ref2.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M5.54 11.117c-4.68.33-4.68 7.14 0 7.47h1.92M17.47 8c4.33.55 6.08 6.32 2.8 9.19-1 .91-2.29 1.41-3.64 1.4h-.09M5.589 11.119c-2.53-7.03 5.33-10.74 9.54-7.42",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M17 16.531c0 .74-.16 1.44-.46 2.06-.08.18-.17.35-.27.51a4.961 4.961 0 0 1-4.27 2.43c-1.82 0-3.41-.98-4.27-2.43-.1-.16-.19-.33-.27-.51-.3-.62-.46-1.32-.46-2.06 0-2.76 2.24-5 5-5s5 2.24 5 5Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "m10.44 16.53.99.99 2.13-1.97",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Bulk$38 = function Bulk(_ref3) {
	var color = _ref3.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M20.27 17.189c-1 .91-2.29 1.41-3.64 1.4h-.09c.3-.62.46-1.32.46-2.06 0-2.76-2.24-5-5-5s-5 2.24-5 5c0 .74.16 1.44.46 2.06H5.54c-4.68-.33-4.68-7.14 0-7.47h.05c-3.21-8.93 10.33-12.5 11.88-3.12 4.33.55 6.08 6.32 2.8 9.19Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M12 11.531c-2.76 0-5 2.24-5 5 0 .74.16 1.44.46 2.06.08.18.17.35.27.51a4.961 4.961 0 0 0 4.27 2.43c1.82 0 3.41-.98 4.27-2.43.1-.16.19-.33.27-.51.3-.62.46-1.32.46-2.06 0-2.76-2.24-5-5-5Zm2.07 4.57-2.13 1.97c-.14.13-.33.2-.51.2-.19 0-.38-.07-.53-.22l-.99-.99a.754.754 0 0 1 0-1.06c.29-.29.77-.29 1.06 0l.48.48 1.6-1.48c.31-.28.78-.26 1.06.04s.26.77-.04 1.06Z",
		fill: color
	}));
};
var Linear$38 = function Linear(_ref4) {
	var color = _ref4.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M5.54 11.12c-4.68.33-4.68 7.14 0 7.47h1.92M5.59 11.12C2.38 2.19 15.92-1.38 17.47 8c4.33.55 6.08 6.32 2.8 9.19-1 .91-2.29 1.41-3.64 1.4h-.09",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M17 16.53c0 .74-.16 1.44-.46 2.06-.08.18-.17.35-.27.51A4.961 4.961 0 0 1 12 21.53c-1.82 0-3.41-.98-4.27-2.43-.1-.16-.19-.33-.27-.51-.3-.62-.46-1.32-.46-2.06 0-2.76 2.24-5 5-5s5 2.24 5 5Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "m10.44 16.53.99.99 2.13-1.97",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Outline$38 = function Outline(_ref5) {
	var color = _ref5.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M7.461 19.338h-1.92c-2.94-.21-4.26-2.47-4.26-4.48 0-2.01 1.32-4.28 4.21-4.48.41-.04.77.28.8.7a.75.75 0 0 1-.7.8c-1.94.14-2.81 1.6-2.81 2.99 0 1.39.87 2.85 2.81 2.99h1.87c.41 0 .75.34.75.75s-.34.73-.75.73Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M16.67 19.339h-.05c-.41 0-.79-.34-.79-.75 0-.43.32-.75.74-.75 1.23 0 2.33-.43 3.19-1.2 1.56-1.36 1.66-3.32 1.24-4.7-.42-1.37-1.59-2.94-3.63-3.19a.753.753 0 0 1-.65-.62c-.4-2.4-1.69-4.06-3.65-4.66-2.02-.63-4.38-.01-5.85 1.53-1.43 1.49-1.76 3.58-.93 5.88a.75.75 0 1 1-1.41.51c-1.01-2.82-.55-5.52 1.26-7.42 1.85-1.94 4.82-2.71 7.37-1.93 2.34.72 3.99 2.65 4.59 5.33 2.04.46 3.68 2.01 4.33 4.15.71 2.33.07 4.73-1.68 6.25-1.11 1-2.56 1.57-4.08 1.57Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M12 22.281c-2.01 0-3.89-1.07-4.92-2.8-.11-.17-.22-.37-.31-.59-.34-.71-.52-1.52-.52-2.36 0-3.17 2.58-5.75 5.75-5.75s5.75 2.58 5.75 5.75a5.4 5.4 0 0 1-.54 2.39c-.08.19-.19.39-.31.58a5.712 5.712 0 0 1-4.9 2.78Zm0-10a4.26 4.26 0 0 0-4.25 4.25c0 .62.13 1.2.38 1.73.08.17.15.31.23.44a4.227 4.227 0 0 0 3.63 2.08c1.48 0 2.87-.79 3.62-2.06.09-.15.17-.29.23-.43.27-.55.4-1.13.4-1.75.01-2.35-1.9-4.26-4.24-4.26Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M11.429 18.269c-.19 0-.38-.07-.53-.22l-.99-.99a.754.754 0 0 1 0-1.06c.29-.29.77-.29 1.06 0l.48.48 1.6-1.48c.31-.28.78-.26 1.06.04s.26.78-.04 1.06l-2.13 1.97c-.15.13-.33.2-.51.2Z",
		fill: color
	}));
};
var TwoTone$38 = function TwoTone(_ref6) {
	var color = _ref6.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("g", {
		opacity: ".4",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}, /*#__PURE__*/ import_react.createElement("path", { d: "M5.54 11.117c-4.68.33-4.68 7.14 0 7.47h1.92M5.59 11.119c-3.21-8.93 10.33-12.5 11.88-3.12 4.33.55 6.08 6.32 2.8 9.19-1 .91-2.29 1.41-3.64 1.4h-.09" })), /*#__PURE__*/ import_react.createElement("path", {
		d: "M17 16.531c0 .74-.16 1.44-.46 2.06-.08.18-.17.35-.27.51a4.961 4.961 0 0 1-4.27 2.43c-1.82 0-3.41-.98-4.27-2.43-.1-.16-.19-.33-.27-.51-.3-.62-.46-1.32-.46-2.06 0-2.76 2.24-5 5-5s5 2.24 5 5Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "m10.44 16.53.99.99 2.13-1.97",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var chooseVariant$38 = function chooseVariant(variant, color) {
	switch (variant) {
		case "Bold": return /*#__PURE__*/ import_react.createElement(Bold$38, { color });
		case "Broken": return /*#__PURE__*/ import_react.createElement(Broken$38, { color });
		case "Bulk": return /*#__PURE__*/ import_react.createElement(Bulk$38, { color });
		case "Linear": return /*#__PURE__*/ import_react.createElement(Linear$38, { color });
		case "Outline": return /*#__PURE__*/ import_react.createElement(Outline$38, { color });
		case "TwoTone": return /*#__PURE__*/ import_react.createElement(TwoTone$38, { color });
		default: return /*#__PURE__*/ import_react.createElement(Linear$38, { color });
	}
};
var CloudAdd = /*#__PURE__*/ (0, import_react.forwardRef)(function(_ref7, ref) {
	var variant = _ref7.variant, color = _ref7.color, size = _ref7.size, rest = _objectWithoutProperties(_ref7, _excluded$38);
	return /*#__PURE__*/ import_react.createElement("svg", _extends({}, rest, {
		xmlns: "http://www.w3.org/2000/svg",
		ref,
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none"
	}), chooseVariant$38(variant, color));
});
CloudAdd.propTypes = {
	variant: import_prop_types.default.oneOf([
		"Linear",
		"Bold",
		"Broken",
		"Bulk",
		"Outline",
		"TwoTone"
	]),
	color: import_prop_types.default.string,
	size: import_prop_types.default.oneOfType([import_prop_types.default.string, import_prop_types.default.number])
};
CloudAdd.defaultProps = {
	variant: "Linear",
	color: "currentColor",
	size: "24"
};
CloudAdd.displayName = "CloudAdd";
//#endregion
//#region node_modules/iconsax-react/dist/esm/Gameboy.js
var _excluded$37 = [
	"variant",
	"color",
	"size"
];
var Bold$37 = function Bold(_ref) {
	var color = _ref.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M17 2H7C4.8 2 3 3.8 3 6v12c0 2.2 1.8 4 4 4h10c2.2 0 4-1.8 4-4V6c0-2.2-1.8-4-4-4Zm-6.14 16.14c-.15.15-.34.22-.53.22s-.38-.07-.53-.22l-.65-.65-.62.62c-.15.15-.34.22-.53.22s-.38-.07-.53-.22a.754.754 0 0 1 0-1.06l.62-.62-.59-.59a.754.754 0 0 1 0-1.06c.29-.29.77-.29 1.06 0l.59.59.62-.62c.29-.29.77-.29 1.06 0 .29.29.29.77 0 1.06l-.62.62.65.65c.29.29.29.77 0 1.06Zm3.63.35c-.55 0-1-.44-1-.99v-.02c0-.55.45-1 1-1s1 .45 1 1-.45 1.01-1 1.01Zm2.02-2.16c-.55 0-1.01-.45-1.01-1s.44-1 .99-1h.02c.55 0 1 .45 1 1s-.45 1-1 1ZM18 9.25c0 .96-.79 1.75-1.75 1.75h-8.5C6.79 11 6 10.21 6 9.25v-2.5C6 5.79 6.79 5 7.75 5h8.5c.96 0 1.75.79 1.75 1.75v2.5Z",
		fill: color
	}));
};
var Broken$37 = function Broken(_ref2) {
	var color = _ref2.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M3 7c0-3 1.5-5 5-5h8c3.5 0 5 2 5 5v10c0 3-1.5 5-5 5H8c-3.5 0-5-2-5-5v-6",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M16.25 11h-8.5C6.79 11 6 10.21 6 9.25v-2.5C6 5.79 6.79 5 7.75 5h8.5c.96 0 1.75.79 1.75 1.75v2.5c0 .96-.79 1.75-1.75 1.75ZM10.3 15.281l-2.3 2.3M8.03 15.309l2.3 2.3",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M16.49 15.328h.02M14.49 17.5v-.02",
		stroke: color,
		strokeWidth: "2",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Bulk$37 = function Bulk(_ref3) {
	var color = _ref3.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M17 22H7c-2.2 0-4-1.8-4-4V6c0-2.2 1.8-4 4-4h10c2.2 0 4 1.8 4 4v12c0 2.2-1.8 4-4 4Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M16.25 11h-8.5C6.79 11 6 10.21 6 9.25v-2.5C6 5.79 6.79 5 7.75 5h8.5c.96 0 1.75.79 1.75 1.75v2.5c0 .96-.79 1.75-1.75 1.75ZM10.86 17.079l-.65-.65.62-.62c.29-.29.29-.77 0-1.06a.754.754 0 0 0-1.06 0l-.62.62-.59-.59a.754.754 0 0 0-1.06 0c-.29.29-.29.77 0 1.06l.59.59-.62.62c-.29.29-.29.77 0 1.06.15.15.34.22.53.22s.38-.07.53-.22l.62-.62.65.65c.15.15.34.22.53.22s.38-.07.53-.22c.29-.29.29-.77 0-1.06ZM16.51 16.328c-.55 0-1.01-.45-1.01-1s.44-1 .99-1h.02c.55 0 1 .45 1 1s-.45 1-1 1ZM14.49 18.49c-.55 0-1-.44-1-.99v-.02c0-.55.45-1 1-1s1 .45 1 1-.45 1.01-1 1.01Z",
		fill: color
	}));
};
var Linear$37 = function Linear(_ref4) {
	var color = _ref4.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M21 7v10c0 3-1.5 5-5 5H8c-3.5 0-5-2-5-5V7c0-3 1.5-5 5-5h8c3.5 0 5 2 5 5Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M16.25 11h-8.5C6.79 11 6 10.21 6 9.25v-2.5C6 5.79 6.79 5 7.75 5h8.5c.96 0 1.75.79 1.75 1.75v2.5c0 .96-.79 1.75-1.75 1.75ZM10.3 15.28 8 17.58M8.03 15.31l2.3 2.3",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M16.49 15.33h.02M14.49 17.5v-.02",
		stroke: color,
		strokeWidth: "2",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Outline$37 = function Outline(_ref5) {
	var color = _ref5.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M16 22.75H8c-3.65 0-5.75-2.1-5.75-5.75V7c0-3.65 2.1-5.75 5.75-5.75h8c3.65 0 5.75 2.1 5.75 5.75v10c0 3.65-2.1 5.75-5.75 5.75Zm-8-20C5.14 2.75 3.75 4.14 3.75 7v10c0 2.86 1.39 4.25 4.25 4.25h8c2.86 0 4.25-1.39 4.25-4.25V7c0-2.86-1.39-4.25-4.25-4.25H8Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M16.25 11.75h-8.5a2.5 2.5 0 0 1-2.5-2.5v-2.5a2.5 2.5 0 0 1 2.5-2.5h8.5a2.5 2.5 0 0 1 2.5 2.5v2.5a2.5 2.5 0 0 1-2.5 2.5Zm-8.5-6c-.55 0-1 .45-1 1v2.5c0 .55.45 1 1 1h8.5c.55 0 1-.45 1-1v-2.5c0-.55-.45-1-1-1h-8.5ZM8 18.329c-.19 0-.38-.07-.53-.22a.754.754 0 0 1 0-1.06l2.3-2.3c.29-.29.77-.29 1.06 0 .29.29.29.77 0 1.06l-2.3 2.3c-.15.15-.34.22-.53.22Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M10.329 18.36c-.19 0-.38-.07-.53-.22l-2.3-2.3a.754.754 0 0 1 0-1.06c.29-.29.77-.29 1.06 0l2.3 2.3c.29.29.29.77 0 1.06-.15.15-.34.22-.53.22ZM16.51 16.328c-.55 0-1.01-.45-1.01-1s.44-1 .99-1h.02c.55 0 1 .45 1 1s-.45 1-1 1ZM14.49 18.49c-.55 0-1-.44-1-.99v-.02c0-.55.45-1 1-1s1 .45 1 1-.45 1.01-1 1.01Z",
		fill: color
	}));
};
var TwoTone$37 = function TwoTone(_ref6) {
	var color = _ref6.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M21 7v10c0 3-1.5 5-5 5H8c-3.5 0-5-2-5-5V7c0-3 1.5-5 5-5h8c3.5 0 5 2 5 5Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M16.25 11h-8.5C6.79 11 6 10.21 6 9.25v-2.5C6 5.79 6.79 5 7.75 5h8.5c.96 0 1.75.79 1.75 1.75v2.5c0 .96-.79 1.75-1.75 1.75Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "m10.3 15.281-2.3 2.3M8.03 15.309l2.3 2.3",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M16.49 15.328h.02M14.49 17.5v-.02",
		stroke: color,
		strokeWidth: "2",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var chooseVariant$37 = function chooseVariant(variant, color) {
	switch (variant) {
		case "Bold": return /*#__PURE__*/ import_react.createElement(Bold$37, { color });
		case "Broken": return /*#__PURE__*/ import_react.createElement(Broken$37, { color });
		case "Bulk": return /*#__PURE__*/ import_react.createElement(Bulk$37, { color });
		case "Linear": return /*#__PURE__*/ import_react.createElement(Linear$37, { color });
		case "Outline": return /*#__PURE__*/ import_react.createElement(Outline$37, { color });
		case "TwoTone": return /*#__PURE__*/ import_react.createElement(TwoTone$37, { color });
		default: return /*#__PURE__*/ import_react.createElement(Linear$37, { color });
	}
};
var Gameboy = /*#__PURE__*/ (0, import_react.forwardRef)(function(_ref7, ref) {
	var variant = _ref7.variant, color = _ref7.color, size = _ref7.size, rest = _objectWithoutProperties(_ref7, _excluded$37);
	return /*#__PURE__*/ import_react.createElement("svg", _extends({}, rest, {
		xmlns: "http://www.w3.org/2000/svg",
		ref,
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none"
	}), chooseVariant$37(variant, color));
});
Gameboy.propTypes = {
	variant: import_prop_types.default.oneOf([
		"Linear",
		"Bold",
		"Broken",
		"Bulk",
		"Outline",
		"TwoTone"
	]),
	color: import_prop_types.default.string,
	size: import_prop_types.default.oneOfType([import_prop_types.default.string, import_prop_types.default.number])
};
Gameboy.defaultProps = {
	variant: "Linear",
	color: "currentColor",
	size: "24"
};
Gameboy.displayName = "Gameboy";
//#endregion
//#region node_modules/iconsax-react/dist/esm/Mobile.js
var _excluded$36 = [
	"variant",
	"color",
	"size"
];
var Bold$36 = function Bold(_ref) {
	var color = _ref.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M16.24 2H7.76C5 2 4 3 4 5.81v12.38C4 21 5 22 7.76 22h8.47C19 22 20 21 20 18.19V5.81C20 3 19 2 16.24 2ZM12 19.3c-.96 0-1.75-.79-1.75-1.75s.79-1.75 1.75-1.75 1.75.79 1.75 1.75-.79 1.75-1.75 1.75Zm2-13.05h-4c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h4c.41 0 .75.34.75.75s-.34.75-.75.75Z",
		fill: color
	}));
};
var Broken$36 = function Broken(_ref2) {
	var color = _ref2.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M20 11.03V17c0 4-1 5-5 5H9c-4 0-5-1-5-5V7c0-4 1-5 5-5h6c4 0 5 1 5 5M14 5.5h-4",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M12 19.1a1.55 1.55 0 1 0 0-3.1 1.55 1.55 0 0 0 0 3.1Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Bulk$36 = function Bulk(_ref3) {
	var color = _ref3.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M16.24 2H7.76C5 2 4 3 4 5.81v12.38C4 21 5 22 7.76 22h8.47C19 22 20 21 20 18.19V5.81C20 3 19 2 16.24 2Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M14 6.25h-4c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h4c.41 0 .75.34.75.75s-.34.75-.75.75ZM12 19.3a1.75 1.75 0 1 0 0-3.5 1.75 1.75 0 0 0 0 3.5Z",
		fill: color
	}));
};
var Linear$36 = function Linear(_ref4) {
	var color = _ref4.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M17 6v10c0 4-1 5-5 5H6c-4 0-5-1-5-5V6c0-4 1-5 5-5h6c4 0 5 1 5 5ZM11 4.5H7",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M9 18.1A1.55 1.55 0 1 0 9 15a1.55 1.55 0 0 0 0 3.1Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Outline$36 = function Outline(_ref5) {
	var color = _ref5.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M15 22.75H9c-4.41 0-5.75-1.34-5.75-5.75V7c0-4.41 1.34-5.75 5.75-5.75h6c4.41 0 5.75 1.34 5.75 5.75v10c0 4.41-1.34 5.75-5.75 5.75Zm-6-20c-3.58 0-4.25.68-4.25 4.25v10c0 3.57.67 4.25 4.25 4.25h6c3.58 0 4.25-.68 4.25-4.25V7c0-3.57-.67-4.25-4.25-4.25H9Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M14 6.25h-4c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h4c.41 0 .75.34.75.75s-.34.75-.75.75ZM12 19.862a2.3 2.3 0 1 1 0-4.6 2.3 2.3 0 0 1 0 4.6Zm0-3.11c-.44 0-.8.36-.8.8 0 .44.36.8.8.8.44 0 .8-.36.8-.8 0-.44-.36-.8-.8-.8Z",
		fill: color
	}));
};
var TwoTone$36 = function TwoTone(_ref6) {
	var color = _ref6.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M17 6v10c0 4-1 5-5 5H6c-4 0-5-1-5-5V6c0-4 1-5 5-5h6c4 0 5 1 5 5Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M11 4.5H7M9 18.1A1.55 1.55 0 1 0 9 15a1.55 1.55 0 0 0 0 3.1Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var chooseVariant$36 = function chooseVariant(variant, color) {
	switch (variant) {
		case "Bold": return /*#__PURE__*/ import_react.createElement(Bold$36, { color });
		case "Broken": return /*#__PURE__*/ import_react.createElement(Broken$36, { color });
		case "Bulk": return /*#__PURE__*/ import_react.createElement(Bulk$36, { color });
		case "Linear": return /*#__PURE__*/ import_react.createElement(Linear$36, { color });
		case "Outline": return /*#__PURE__*/ import_react.createElement(Outline$36, { color });
		case "TwoTone": return /*#__PURE__*/ import_react.createElement(TwoTone$36, { color });
		default: return /*#__PURE__*/ import_react.createElement(Linear$36, { color });
	}
};
var Mobile = /*#__PURE__*/ (0, import_react.forwardRef)(function(_ref7, ref) {
	var variant = _ref7.variant, color = _ref7.color, size = _ref7.size, rest = _objectWithoutProperties(_ref7, _excluded$36);
	return /*#__PURE__*/ import_react.createElement("svg", _extends({}, rest, {
		xmlns: "http://www.w3.org/2000/svg",
		ref,
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none"
	}), chooseVariant$36(variant, color));
});
Mobile.propTypes = {
	variant: import_prop_types.default.oneOf([
		"Linear",
		"Bold",
		"Broken",
		"Bulk",
		"Outline",
		"TwoTone"
	]),
	color: import_prop_types.default.string,
	size: import_prop_types.default.oneOfType([import_prop_types.default.string, import_prop_types.default.number])
};
Mobile.defaultProps = {
	variant: "Linear",
	color: "currentColor",
	size: "24"
};
Mobile.displayName = "Mobile";
//#endregion
//#region node_modules/iconsax-react/dist/esm/DocumentDownload.js
var _excluded$35 = [
	"variant",
	"color",
	"size"
];
var Bold$35 = function Bold(_ref) {
	var color = _ref.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M20.5 10.19h-2.89c-2.37 0-4.3-1.93-4.3-4.3V3c0-.55-.45-1-1-1H8.07C4.99 2 2.5 4 2.5 7.57v8.86C2.5 20 4.99 22 8.07 22h7.86c3.08 0 5.57-2 5.57-5.57v-5.24c0-.55-.45-1-1-1Zm-8.22 5.59-2 2c-.07.07-.16.13-.25.16a.671.671 0 0 1-.56 0 .662.662 0 0 1-.22-.15c-.01-.01-.02-.01-.02-.02l-2-2a.754.754 0 0 1 0-1.06c.29-.29.77-.29 1.06 0l.71.73v-4.19c0-.41.34-.75.75-.75s.75.34.75.75v4.19l.72-.72c.29-.29.77-.29 1.06 0 .29.29.29.77 0 1.06Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M17.43 8.81c.95.01 2.27.01 3.4.01.57 0 .87-.67.47-1.07-1.44-1.45-4.02-4.06-5.5-5.54-.41-.41-1.12-.13-1.12.44v3.49c0 1.46 1.24 2.67 2.75 2.67Z",
		fill: color
	}));
};
var Broken$35 = function Broken(_ref2) {
	var color = _ref2.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M9 14.352v2.65l2-2M9 11v1M9 17l-2-2M2 9c0-5 2-7 7-7h5",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M22 10v5c0 5-2 7-7 7H9c-5 0-7-2-7-7v-2.02M18 10c-3 0-4-1-4-4V2l8 8",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Bulk$35 = function Bulk(_ref3) {
	var color = _ref3.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M20.5 10.19h-2.89c-2.37 0-4.3-1.93-4.3-4.3V3c0-.55-.45-1-1-1H8.07C4.99 2 2.5 4 2.5 7.57v8.86C2.5 20 4.99 22 8.07 22h7.86c3.08 0 5.57-2 5.57-5.57v-5.24c0-.55-.45-1-1-1Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M15.8 2.21c-.41-.41-1.12-.13-1.12.44v3.49c0 1.46 1.24 2.67 2.75 2.67.95.01 2.27.01 3.4.01.57 0 .87-.67.47-1.07-1.44-1.45-4.02-4.06-5.5-5.54ZM12.28 14.72a.754.754 0 0 0-1.06 0l-.72.72v-4.19c0-.41-.34-.75-.75-.75s-.75.34-.75.75v4.19l-.72-.72a.754.754 0 0 0-1.06 0c-.29.29-.29.77 0 1.06l2 2c.01.01.02.01.02.02.06.06.14.11.22.15.1.03.19.05.29.05.1 0 .19-.02.28-.06.09-.04.17-.09.25-.16l2-2c.29-.29.29-.77 0-1.06Z",
		fill: color
	}));
};
var Linear$35 = function Linear(_ref4) {
	var color = _ref4.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M9 11v6l2-2M9 17l-2-2",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M22 10v5c0 5-2 7-7 7H9c-5 0-7-2-7-7V9c0-5 2-7 7-7h5",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M22 10h-4c-3 0-4-1-4-4V2l8 8Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Outline$35 = function Outline(_ref5) {
	var color = _ref5.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M9 17.75c-.1 0-.19-.02-.29-.06a.74.74 0 0 1-.46-.69v-6c0-.41.34-.75.75-.75s.75.34.75.75v4.19l.72-.72c.29-.29.77-.29 1.06 0 .29.29.29.77 0 1.06l-2 2c-.14.14-.34.22-.53.22Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M9 17.751c-.19 0-.38-.07-.53-.22l-2-2a.754.754 0 0 1 0-1.06c.29-.29.77-.29 1.06 0l2 2c.29.29.29.77 0 1.06-.15.15-.34.22-.53.22Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M15 22.75H9c-5.43 0-7.75-2.32-7.75-7.75V9c0-5.43 2.32-7.75 7.75-7.75h5c.41 0 .75.34.75.75s-.34.75-.75.75H9C4.39 2.75 2.75 4.39 2.75 9v6c0 4.61 1.64 6.25 6.25 6.25h6c4.61 0 6.25-1.64 6.25-6.25v-5c0-.41.34-.75.75-.75s.75.34.75.75v5c0 5.43-2.32 7.75-7.75 7.75Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M22 10.748h-4c-3.42 0-4.75-1.33-4.75-4.75v-4c0-.3.18-.58.46-.69.28-.12.6-.05.82.16l8 8a.751.751 0 0 1-.53 1.28Zm-7.25-6.94v2.19c0 2.58.67 3.25 3.25 3.25h2.19l-5.44-5.44Z",
		fill: color
	}));
};
var TwoTone$35 = function TwoTone(_ref6) {
	var color = _ref6.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("g", {
		opacity: ".4",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}, /*#__PURE__*/ import_react.createElement("path", { d: "M9 11v6l2-2M9 17l-2-2" })), /*#__PURE__*/ import_react.createElement("path", {
		d: "M22 10v5c0 5-2 7-7 7H9c-5 0-7-2-7-7V9c0-5 2-7 7-7h5",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M22 10h-4c-3 0-4-1-4-4V2l8 8Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var chooseVariant$35 = function chooseVariant(variant, color) {
	switch (variant) {
		case "Bold": return /*#__PURE__*/ import_react.createElement(Bold$35, { color });
		case "Broken": return /*#__PURE__*/ import_react.createElement(Broken$35, { color });
		case "Bulk": return /*#__PURE__*/ import_react.createElement(Bulk$35, { color });
		case "Linear": return /*#__PURE__*/ import_react.createElement(Linear$35, { color });
		case "Outline": return /*#__PURE__*/ import_react.createElement(Outline$35, { color });
		case "TwoTone": return /*#__PURE__*/ import_react.createElement(TwoTone$35, { color });
		default: return /*#__PURE__*/ import_react.createElement(Linear$35, { color });
	}
};
var DocumentDownload = /*#__PURE__*/ (0, import_react.forwardRef)(function(_ref7, ref) {
	var variant = _ref7.variant, color = _ref7.color, size = _ref7.size, rest = _objectWithoutProperties(_ref7, _excluded$35);
	return /*#__PURE__*/ import_react.createElement("svg", _extends({}, rest, {
		xmlns: "http://www.w3.org/2000/svg",
		ref,
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none"
	}), chooseVariant$35(variant, color));
});
DocumentDownload.propTypes = {
	variant: import_prop_types.default.oneOf([
		"Linear",
		"Bold",
		"Broken",
		"Bulk",
		"Outline",
		"TwoTone"
	]),
	color: import_prop_types.default.string,
	size: import_prop_types.default.oneOfType([import_prop_types.default.string, import_prop_types.default.number])
};
DocumentDownload.defaultProps = {
	variant: "Linear",
	color: "currentColor",
	size: "24"
};
DocumentDownload.displayName = "DocumentDownload";
//#endregion
//#region node_modules/iconsax-react/dist/esm/DocumentText.js
var _excluded$34 = [
	"variant",
	"color",
	"size"
];
var Bold$34 = function Bold(_ref) {
	var color = _ref.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M15.8 2.21c-.41-.41-1.12-.13-1.12.44v3.49c0 1.46 1.24 2.67 2.75 2.67.95.01 2.27.01 3.4.01.57 0 .87-.67.47-1.07-1.44-1.45-4.02-4.06-5.5-5.54Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M20.5 10.19h-2.89c-2.37 0-4.3-1.93-4.3-4.3V3c0-.55-.45-1-1-1H8.07C4.99 2 2.5 4 2.5 7.57v8.86C2.5 20 4.99 22 8.07 22h7.86c3.08 0 5.57-2 5.57-5.57v-5.24c0-.55-.45-1-1-1Zm-9 7.56h-4c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h4c.41 0 .75.34.75.75s-.34.75-.75.75Zm2-4h-6c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h6c.41 0 .75.34.75.75s-.34.75-.75.75Z",
		fill: color
	}));
};
var Broken$34 = function Broken(_ref2) {
	var color = _ref2.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M12 13h1M7 13h2.45M7 17h4M2 9c0-5 2-7 7-7h5M22 10v5c0 5-2 7-7 7H9c-5 0-7-2-7-7v-2.02M18 10c-3 0-4-1-4-4V2l8 8",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Bulk$34 = function Bulk(_ref3) {
	var color = _ref3.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M20.5 10.19h-2.89c-2.37 0-4.3-1.93-4.3-4.3V3c0-.55-.45-1-1-1H8.07C4.99 2 2.5 4 2.5 7.57v8.86C2.5 20 4.99 22 8.07 22h7.86c3.08 0 5.57-2 5.57-5.57v-5.24c0-.55-.45-1-1-1Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M15.8 2.21c-.41-.41-1.12-.13-1.12.44v3.49c0 1.46 1.24 2.67 2.75 2.67.95.01 2.27.01 3.4.01.57 0 .87-.67.47-1.07-1.44-1.45-4.02-4.06-5.5-5.54ZM13.5 13.75h-6c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h6c.41 0 .75.34.75.75s-.34.75-.75.75ZM11.5 17.75h-4c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h4c.41 0 .75.34.75.75s-.34.75-.75.75Z",
		fill: color
	}));
};
var Linear$34 = function Linear(_ref4) {
	var color = _ref4.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M21 7v10c0 3-1.5 5-5 5H8c-3.5 0-5-2-5-5V7c0-3 1.5-5 5-5h8c3.5 0 5 2 5 5Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M14.5 4.5v2c0 1.1.9 2 2 2h2M8 13h4M8 17h8",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Outline$34 = function Outline(_ref5) {
	var color = _ref5.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M16 22.75H8c-3.65 0-5.75-2.1-5.75-5.75V7c0-3.65 2.1-5.75 5.75-5.75h8c3.65 0 5.75 2.1 5.75 5.75v10c0 3.65-2.1 5.75-5.75 5.75Zm-8-20C5.14 2.75 3.75 4.14 3.75 7v10c0 2.86 1.39 4.25 4.25 4.25h8c2.86 0 4.25-1.39 4.25-4.25V7c0-2.86-1.39-4.25-4.25-4.25H8Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M18.5 9.25h-2c-1.52 0-2.75-1.23-2.75-2.75v-2c0-.41.34-.75.75-.75s.75.34.75.75v2c0 .69.56 1.25 1.25 1.25h2c.41 0 .75.34.75.75s-.34.75-.75.75ZM12 13.75H8c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h4c.41 0 .75.34.75.75s-.34.75-.75.75ZM16 17.75H8c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h8c.41 0 .75.34.75.75s-.34.75-.75.75Z",
		fill: color
	}));
};
var TwoTone$34 = function TwoTone(_ref6) {
	var color = _ref6.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M21 7v10c0 3-1.5 5-5 5H8c-3.5 0-5-2-5-5V7c0-3 1.5-5 5-5h8c3.5 0 5 2 5 5Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M14.5 4.5v2c0 1.1.9 2 2 2h2M8 13h4M8 17h8",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var chooseVariant$34 = function chooseVariant(variant, color) {
	switch (variant) {
		case "Bold": return /*#__PURE__*/ import_react.createElement(Bold$34, { color });
		case "Broken": return /*#__PURE__*/ import_react.createElement(Broken$34, { color });
		case "Bulk": return /*#__PURE__*/ import_react.createElement(Bulk$34, { color });
		case "Linear": return /*#__PURE__*/ import_react.createElement(Linear$34, { color });
		case "Outline": return /*#__PURE__*/ import_react.createElement(Outline$34, { color });
		case "TwoTone": return /*#__PURE__*/ import_react.createElement(TwoTone$34, { color });
		default: return /*#__PURE__*/ import_react.createElement(Linear$34, { color });
	}
};
var DocumentText = /*#__PURE__*/ (0, import_react.forwardRef)(function(_ref7, ref) {
	var variant = _ref7.variant, color = _ref7.color, size = _ref7.size, rest = _objectWithoutProperties(_ref7, _excluded$34);
	return /*#__PURE__*/ import_react.createElement("svg", _extends({}, rest, {
		xmlns: "http://www.w3.org/2000/svg",
		ref,
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none"
	}), chooseVariant$34(variant, color));
});
DocumentText.propTypes = {
	variant: import_prop_types.default.oneOf([
		"Linear",
		"Bold",
		"Broken",
		"Bulk",
		"Outline",
		"TwoTone"
	]),
	color: import_prop_types.default.string,
	size: import_prop_types.default.oneOfType([import_prop_types.default.string, import_prop_types.default.number])
};
DocumentText.defaultProps = {
	variant: "Linear",
	color: "currentColor",
	size: "24"
};
DocumentText.displayName = "DocumentText";
//#endregion
//#region node_modules/iconsax-react/dist/esm/Box.js
var _excluded$33 = [
	"variant",
	"color",
	"size"
];
var Bold$33 = function Bold(_ref) {
	var color = _ref.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "m20.208 7.821-7.7 4.46c-.31.18-.7.18-1.02 0l-7.7-4.46c-.55-.32-.69-1.07-.27-1.54.29-.33.62-.6.97-.79l5.42-3c1.16-.65 3.04-.65 4.2 0l5.42 3c.35.19.68.47.97.79.4.47.26 1.22-.29 1.54ZM11.43 14.139v6.82c0 .76-.77 1.26-1.45.93-2.06-1.01-5.53-2.9-5.53-2.9-1.22-.69-2.22-2.43-2.22-3.86v-5.16c0-.79.83-1.29 1.51-.9l7.19 4.17c.3.19.5.53.5.9ZM12.57 14.139v6.82c0 .76.77 1.26 1.45.93 2.06-1.01 5.53-2.9 5.53-2.9 1.22-.69 2.22-2.43 2.22-3.86v-5.16c0-.79-.83-1.29-1.51-.9l-7.19 4.17c-.3.19-.5.53-.5.9Z",
		fill: color
	}));
};
var Broken$33 = function Broken(_ref2) {
	var color = _ref2.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "m3.172 7.438 8.83 5.11 8.77-5.08M12 21.61v-9.07",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M2.39 9.169c0-1.38.99-3.06 2.2-3.73l5.34-2.97c1.14-.63 3.01-.63 4.15 0l5.34 2.97c1.21.67 2.2 2.35 2.2 3.73v5.65c0 1.38-.99 3.06-2.2 3.73l-5.34 2.97c-1.14.63-3.01.63-4.15 0l-5.34-2.97c-1.21-.67-2.2-2.35-2.2-3.73v-.82",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M17.002 13.242v-3.66l-6.07-3.51-1.05-.6-2.37-1.37",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Bulk$33 = function Bulk(_ref3) {
	var color = _ref3.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M20.098 6.94c0 .54-.29 1.03-.75 1.28l-1.74.94-1.48.79-3.07 1.66c-.33.18-.69.27-1.06.27-.37 0-.73-.09-1.06-.27l-6.29-3.39c-.46-.25-.75-.74-.75-1.28s.29-1.03.75-1.28l1.97-1.06 1.57-.85 2.75-1.48c.66-.36 1.46-.36 2.12 0l6.29 3.39c.46.25.75.74.75 1.28ZM9.899 12.788l-5.85-2.93c-.45-.23-.97-.2-1.4.06-.43.26-.68.72-.68 1.22v5.53c0 .96.53 1.82 1.39 2.25l5.85 2.92c.2.1.42.15.64.15.26 0 .52-.07.75-.22.43-.26.68-.72.68-1.22v-5.53c.01-.94-.52-1.8-1.38-2.23ZM22.03 11.15v5.53c0 .95-.529 1.81-1.389 2.24l-5.85 2.93a1.433 1.433 0 0 1-1.4-.07c-.42-.26-.68-.72-.68-1.22v-5.52c0-.96.53-1.82 1.39-2.25l2.15-1.07 1.5-.75 2.2-1.1c.45-.23.97-.21 1.4.06.42.26.68.72.68 1.22Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "m17.611 9.16-1.48.79-9.51-5.35 1.57-.85 9.18 5.18c.1.06.18.14.24.23ZM17.75 10.969v2.27c0 .41-.34.75-.75.75s-.75-.34-.75-.75v-1.52l1.5-.75Z",
		fill: color
	}));
};
var Linear$33 = function Linear(_ref4) {
	var color = _ref4.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M3.17 7.44 12 12.55l8.77-5.08M12 21.61v-9.07",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M9.93 2.48 4.59 5.45c-1.21.67-2.2 2.35-2.2 3.73v5.65c0 1.38.99 3.06 2.2 3.73l5.34 2.97c1.14.63 3.01.63 4.15 0l5.34-2.97c1.21-.67 2.2-2.35 2.2-3.73V9.18c0-1.38-.99-3.06-2.2-3.73l-5.34-2.97c-1.15-.64-3.01-.64-4.15 0Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M17 13.24V9.58L7.51 4.1",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Outline$33 = function Outline(_ref5) {
	var color = _ref5.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M12.001 13.3c-.13 0-.26-.03-.38-.1l-8.83-5.11a.752.752 0 0 1-.27-1.03.75.75 0 0 1 1.03-.27l8.45 4.89 8.4-4.86a.76.76 0 0 1 1.03.27c.21.36.08.82-.27 1.03l-8.77 5.08a.94.94 0 0 1-.39.1Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M12 22.36c-.41 0-.75-.34-.75-.75v-9.07c0-.41.34-.75.75-.75s.75.34.75.75v9.07c0 .41-.34.75-.75.75Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M12 22.75c-.88 0-1.75-.19-2.44-.57l-5.34-2.97c-1.45-.8-2.58-2.73-2.58-4.39V9.17c0-1.66 1.13-3.58 2.58-4.39l5.34-2.96c1.37-.76 3.51-.76 4.88 0l5.34 2.97c1.45.8 2.58 2.73 2.58 4.39v5.65c0 1.66-1.13 3.58-2.58 4.39l-5.34 2.96c-.69.38-1.56.57-2.44.57Zm0-20c-.63 0-1.25.13-1.71.38L4.95 6.1c-.96.54-1.81 1.97-1.81 3.08v5.65c0 1.1.85 2.54 1.81 3.08l5.34 2.97c.91.51 2.51.51 3.42 0l5.34-2.97c.96-.54 1.81-1.97 1.81-3.08V9.18c0-1.1-.85-2.54-1.81-3.08l-5.34-2.97c-.46-.25-1.08-.38-1.71-.38Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M17.001 13.99c-.41 0-.75-.34-.75-.75v-3.22l-9.12-5.26a.742.742 0 0 1-.27-1.02.74.74 0 0 1 1.02-.27l9.49 5.48c.23.13.38.38.38.65v3.66c0 .39-.34.73-.75.73Z",
		fill: color
	}));
};
var TwoTone$33 = function TwoTone(_ref6) {
	var color = _ref6.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("g", {
		opacity: ".4",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}, /*#__PURE__*/ import_react.createElement("path", { d: "m3.172 7.441 8.83 5.11 8.77-5.08M12 21.61v-9.07" }), /*#__PURE__*/ import_react.createElement("path", { d: "M9.93 2.48 4.59 5.45c-1.21.67-2.2 2.35-2.2 3.73v5.65c0 1.38.99 3.06 2.2 3.73l5.34 2.97c1.14.63 3.01.63 4.15 0l5.34-2.97c1.21-.67 2.2-2.35 2.2-3.73V9.18c0-1.38-.99-3.06-2.2-3.73l-5.34-2.97c-1.15-.64-3.01-.64-4.15 0Z" })), /*#__PURE__*/ import_react.createElement("path", {
		d: "M17.002 13.242v-3.66l-9.49-5.48",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var chooseVariant$33 = function chooseVariant(variant, color) {
	switch (variant) {
		case "Bold": return /*#__PURE__*/ import_react.createElement(Bold$33, { color });
		case "Broken": return /*#__PURE__*/ import_react.createElement(Broken$33, { color });
		case "Bulk": return /*#__PURE__*/ import_react.createElement(Bulk$33, { color });
		case "Linear": return /*#__PURE__*/ import_react.createElement(Linear$33, { color });
		case "Outline": return /*#__PURE__*/ import_react.createElement(Outline$33, { color });
		case "TwoTone": return /*#__PURE__*/ import_react.createElement(TwoTone$33, { color });
		default: return /*#__PURE__*/ import_react.createElement(Linear$33, { color });
	}
};
var Box = /*#__PURE__*/ (0, import_react.forwardRef)(function(_ref7, ref) {
	var variant = _ref7.variant, color = _ref7.color, size = _ref7.size, rest = _objectWithoutProperties(_ref7, _excluded$33);
	return /*#__PURE__*/ import_react.createElement("svg", _extends({}, rest, {
		xmlns: "http://www.w3.org/2000/svg",
		ref,
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none"
	}), chooseVariant$33(variant, color));
});
Box.propTypes = {
	variant: import_prop_types.default.oneOf([
		"Linear",
		"Bold",
		"Broken",
		"Bulk",
		"Outline",
		"TwoTone"
	]),
	color: import_prop_types.default.string,
	size: import_prop_types.default.oneOfType([import_prop_types.default.string, import_prop_types.default.number])
};
Box.defaultProps = {
	variant: "Linear",
	color: "currentColor",
	size: "24"
};
Box.displayName = "Box";
//#endregion
//#region node_modules/iconsax-react/dist/esm/Sms.js
var _excluded$32 = [
	"variant",
	"color",
	"size"
];
var Bold$32 = function Bold(_ref) {
	var color = _ref.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M17 3.5H7c-3 0-5 1.5-5 5v7c0 3.5 2 5 5 5h10c3 0 5-1.5 5-5v-7c0-3.5-2-5-5-5Zm.47 6.09-3.13 2.5c-.66.53-1.5.79-2.34.79-.84 0-1.69-.26-2.34-.79l-3.13-2.5a.77.77 0 0 1-.12-1.06c.26-.32.73-.38 1.05-.12l3.13 2.5c.76.61 2.05.61 2.81 0l3.13-2.5c.32-.26.8-.21 1.05.12.26.32.21.8-.11 1.06Z",
		fill: color
	}));
};
var Broken$32 = function Broken(_ref2) {
	var color = _ref2.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M22 12.98v2.52c0 3.5-2 5-5 5H7c-3 0-5-1.5-5-5v-7c0-3.5 2-5 5-5h10c3 0 5 1.5 5 5",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "m17 9-3.13 2.5c-1.03.82-2.72.82-3.75 0L7 9",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Bulk$32 = function Bulk(_ref3) {
	var color = _ref3.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M17 20.5H7c-3 0-5-1.5-5-5v-7c0-3.5 2-5 5-5h10c3 0 5 1.5 5 5v7c0 3.5-2 5-5 5Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M11.999 12.872c-.84 0-1.69-.26-2.34-.79l-3.13-2.5a.748.748 0 0 1 .93-1.17l3.13 2.5c.76.61 2.05.61 2.81 0l3.13-2.5c.32-.26.8-.21 1.05.12.26.32.21.8-.12 1.05l-3.13 2.5c-.64.53-1.49.79-2.33.79Z",
		fill: color
	}));
};
var Linear$32 = function Linear(_ref4) {
	var color = _ref4.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M17 20.5H7c-3 0-5-1.5-5-5v-7c0-3.5 2-5 5-5h10c3 0 5 1.5 5 5v7c0 3.5-2 5-5 5Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "m17 9-3.13 2.5c-1.03.82-2.72.82-3.75 0L7 9",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Outline$32 = function Outline(_ref5) {
	var color = _ref5.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M17 21.25H7c-3.65 0-5.75-2.1-5.75-5.75v-7c0-3.65 2.1-5.75 5.75-5.75h10c3.65 0 5.75 2.1 5.75 5.75v7c0 3.65-2.1 5.75-5.75 5.75Zm-10-17c-2.86 0-4.25 1.39-4.25 4.25v7c0 2.86 1.39 4.25 4.25 4.25h10c2.86 0 4.25-1.39 4.25-4.25v-7c0-2.86-1.39-4.25-4.25-4.25H7Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M11.999 12.868c-.84 0-1.69-.26-2.34-.79l-3.13-2.5a.748.748 0 0 1 .93-1.17l3.13 2.5c.76.61 2.05.61 2.81 0l3.13-2.5c.32-.26.8-.21 1.05.12.26.32.21.8-.12 1.05l-3.13 2.5c-.64.53-1.49.79-2.33.79Z",
		fill: color
	}));
};
var TwoTone$32 = function TwoTone(_ref6) {
	var color = _ref6.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M17 20.5H7c-3 0-5-1.5-5-5v-7c0-3.5 2-5 5-5h10c3 0 5 1.5 5 5v7c0 3.5-2 5-5 5Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "m17 9-3.13 2.5c-1.03.82-2.72.82-3.75 0L7 9",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var chooseVariant$32 = function chooseVariant(variant, color) {
	switch (variant) {
		case "Bold": return /*#__PURE__*/ import_react.createElement(Bold$32, { color });
		case "Broken": return /*#__PURE__*/ import_react.createElement(Broken$32, { color });
		case "Bulk": return /*#__PURE__*/ import_react.createElement(Bulk$32, { color });
		case "Linear": return /*#__PURE__*/ import_react.createElement(Linear$32, { color });
		case "Outline": return /*#__PURE__*/ import_react.createElement(Outline$32, { color });
		case "TwoTone": return /*#__PURE__*/ import_react.createElement(TwoTone$32, { color });
		default: return /*#__PURE__*/ import_react.createElement(Linear$32, { color });
	}
};
var Sms = /*#__PURE__*/ (0, import_react.forwardRef)(function(_ref7, ref) {
	var variant = _ref7.variant, color = _ref7.color, size = _ref7.size, rest = _objectWithoutProperties(_ref7, _excluded$32);
	return /*#__PURE__*/ import_react.createElement("svg", _extends({}, rest, {
		xmlns: "http://www.w3.org/2000/svg",
		ref,
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none"
	}), chooseVariant$32(variant, color));
});
Sms.propTypes = {
	variant: import_prop_types.default.oneOf([
		"Linear",
		"Bold",
		"Broken",
		"Bulk",
		"Outline",
		"TwoTone"
	]),
	color: import_prop_types.default.string,
	size: import_prop_types.default.oneOfType([import_prop_types.default.string, import_prop_types.default.number])
};
Sms.defaultProps = {
	variant: "Linear",
	color: "currentColor",
	size: "24"
};
Sms.displayName = "Sms";
//#endregion
//#region node_modules/iconsax-react/dist/esm/Add.js
var _excluded$31 = [
	"variant",
	"color",
	"size"
];
var Bold$31 = function Bold(_ref) {
	var color = _ref.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M16.19 2H7.81C4.17 2 2 4.17 2 7.81v8.37C2 19.83 4.17 22 7.81 22h8.37c3.64 0 5.81-2.17 5.81-5.81V7.81C22 4.17 19.83 2 16.19 2ZM18 12.75h-5.25V18c0 .41-.34.75-.75.75s-.75-.34-.75-.75v-5.25H6c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h5.25V6c0-.41.34-.75.75-.75s.75.34.75.75v5.25H18c.41 0 .75.34.75.75s-.34.75-.75.75Z",
		fill: color
	}));
};
var Broken$31 = function Broken(_ref2) {
	var color = _ref2.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M12 18V6M16 12h2M6 12h5.66M12 18V6",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Bulk$31 = function Bulk(_ref3) {
	var color = _ref3.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M16.19 2H7.81C4.17 2 2 4.17 2 7.81v8.37C2 19.83 4.17 22 7.81 22h8.37c3.64 0 5.81-2.17 5.81-5.81V7.81C22 4.17 19.83 2 16.19 2Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M18 11.25h-5.25V6c0-.41-.34-.75-.75-.75s-.75.34-.75.75v5.25H6c-.41 0-.75.34-.75.75s.34.75.75.75h5.25V18c0 .41.34.75.75.75s.75-.34.75-.75v-5.25H18c.41 0 .75-.34.75-.75s-.34-.75-.75-.75Z",
		fill: color
	}));
};
var Linear$31 = function Linear(_ref4) {
	var color = _ref4.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M6 12h12M12 18V6",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Outline$31 = function Outline(_ref5) {
	var color = _ref5.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M18 12.75H6c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h12c.41 0 .75.34.75.75s-.34.75-.75.75Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M12 18.75c-.41 0-.75-.34-.75-.75V6c0-.41.34-.75.75-.75s.75.34.75.75v12c0 .41-.34.75-.75.75Z",
		fill: color
	}));
};
var TwoTone$31 = function TwoTone(_ref6) {
	var color = _ref6.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M6 12h12",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M12 18V6",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var chooseVariant$31 = function chooseVariant(variant, color) {
	switch (variant) {
		case "Bold": return /*#__PURE__*/ import_react.createElement(Bold$31, { color });
		case "Broken": return /*#__PURE__*/ import_react.createElement(Broken$31, { color });
		case "Bulk": return /*#__PURE__*/ import_react.createElement(Bulk$31, { color });
		case "Linear": return /*#__PURE__*/ import_react.createElement(Linear$31, { color });
		case "Outline": return /*#__PURE__*/ import_react.createElement(Outline$31, { color });
		case "TwoTone": return /*#__PURE__*/ import_react.createElement(TwoTone$31, { color });
		default: return /*#__PURE__*/ import_react.createElement(Linear$31, { color });
	}
};
var Add = /*#__PURE__*/ (0, import_react.forwardRef)(function(_ref7, ref) {
	var variant = _ref7.variant, color = _ref7.color, size = _ref7.size, rest = _objectWithoutProperties(_ref7, _excluded$31);
	return /*#__PURE__*/ import_react.createElement("svg", _extends({}, rest, {
		xmlns: "http://www.w3.org/2000/svg",
		ref,
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none"
	}), chooseVariant$31(variant, color));
});
Add.propTypes = {
	variant: import_prop_types.default.oneOf([
		"Linear",
		"Bold",
		"Broken",
		"Bulk",
		"Outline",
		"TwoTone"
	]),
	color: import_prop_types.default.string,
	size: import_prop_types.default.oneOfType([import_prop_types.default.string, import_prop_types.default.number])
};
Add.defaultProps = {
	variant: "Linear",
	color: "currentColor",
	size: "24"
};
Add.displayName = "Add";
//#endregion
//#region node_modules/iconsax-react/dist/esm/CloseSquare.js
var _excluded$30 = [
	"variant",
	"color",
	"size"
];
var Bold$30 = function Bold(_ref) {
	var color = _ref.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M16.19 2H7.81C4.17 2 2 4.17 2 7.81v8.37C2 19.83 4.17 22 7.81 22h8.37c3.64 0 5.81-2.17 5.81-5.81V7.81C22 4.17 19.83 2 16.19 2Zm-.83 12.3c.29.29.29.77 0 1.06-.15.15-.34.22-.53.22s-.38-.07-.53-.22l-2.3-2.3-2.3 2.3c-.15.15-.34.22-.53.22s-.38-.07-.53-.22a.754.754 0 0 1 0-1.06l2.3-2.3-2.3-2.3a.754.754 0 0 1 0-1.06c.29-.29.77-.29 1.06 0l2.3 2.3 2.3-2.3c.29-.29.77-.29 1.06 0 .29.29.29.77 0 1.06l-2.3 2.3 2.3 2.3Z",
		fill: color
	}));
};
var Broken$30 = function Broken(_ref2) {
	var color = _ref2.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "m13.99 10.012.84-.84M9.17 14.828l2.75-2.75M14.83 14.832l-5.66-5.66M2 12.96V15c0 5 2 7 7 7h6c5 0 7-2 7-7V9c0-5-2-7-7-7H9C4 2 2 4 2 9",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Bulk$30 = function Bulk(_ref3) {
	var color = _ref3.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M16.19 2H7.81C4.17 2 2 4.17 2 7.81v8.37C2 19.83 4.17 22 7.81 22h8.37c3.64 0 5.81-2.17 5.81-5.81V7.81C22 4.17 19.83 2 16.19 2Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "m13.06 12 2.3-2.3c.29-.29.29-.77 0-1.06a.754.754 0 0 0-1.06 0l-2.3 2.3-2.3-2.3a.754.754 0 0 0-1.06 0c-.29.29-.29.77 0 1.06l2.3 2.3-2.3 2.3c-.29.29-.29.77 0 1.06.15.15.34.22.53.22s.38-.07.53-.22l2.3-2.3 2.3 2.3c.15.15.34.22.53.22s.38-.07.53-.22c.29-.29.29-.77 0-1.06l-2.3-2.3Z",
		fill: color
	}));
};
var Linear$30 = function Linear(_ref4) {
	var color = _ref4.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "m9.17 14.83 5.66-5.66M14.83 14.83 9.17 9.17M9 22h6c5 0 7-2 7-7V9c0-5-2-7-7-7H9C4 2 2 4 2 9v6c0 5 2 7 7 7Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Outline$30 = function Outline(_ref5) {
	var color = _ref5.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M9.17 15.58c-.19 0-.38-.07-.53-.22a.754.754 0 0 1 0-1.06l5.66-5.66c.29-.29.77-.29 1.06 0 .29.29.29.77 0 1.06L9.7 15.36c-.14.15-.34.22-.53.22Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M14.83 15.58c-.19 0-.38-.07-.53-.22L8.64 9.7a.754.754 0 0 1 0-1.06c.29-.29.77-.29 1.06 0l5.66 5.66c.29.29.29.77 0 1.06-.15.15-.34.22-.53.22Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M15 22.75H9c-5.43 0-7.75-2.32-7.75-7.75V9c0-5.43 2.32-7.75 7.75-7.75h6c5.43 0 7.75 2.32 7.75 7.75v6c0 5.43-2.32 7.75-7.75 7.75Zm-6-20C4.39 2.75 2.75 4.39 2.75 9v6c0 4.61 1.64 6.25 6.25 6.25h6c4.61 0 6.25-1.64 6.25-6.25V9c0-4.61-1.64-6.25-6.25-6.25H9Z",
		fill: color
	}));
};
var TwoTone$30 = function TwoTone(_ref6) {
	var color = _ref6.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("g", {
		opacity: ".4",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}, /*#__PURE__*/ import_react.createElement("path", { d: "m9.17 14.832 5.66-5.66M14.83 14.832l-5.66-5.66" })), /*#__PURE__*/ import_react.createElement("path", {
		d: "M9 22h6c5 0 7-2 7-7V9c0-5-2-7-7-7H9C4 2 2 4 2 9v6c0 5 2 7 7 7Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var chooseVariant$30 = function chooseVariant(variant, color) {
	switch (variant) {
		case "Bold": return /*#__PURE__*/ import_react.createElement(Bold$30, { color });
		case "Broken": return /*#__PURE__*/ import_react.createElement(Broken$30, { color });
		case "Bulk": return /*#__PURE__*/ import_react.createElement(Bulk$30, { color });
		case "Linear": return /*#__PURE__*/ import_react.createElement(Linear$30, { color });
		case "Outline": return /*#__PURE__*/ import_react.createElement(Outline$30, { color });
		case "TwoTone": return /*#__PURE__*/ import_react.createElement(TwoTone$30, { color });
		default: return /*#__PURE__*/ import_react.createElement(Linear$30, { color });
	}
};
var CloseSquare = /*#__PURE__*/ (0, import_react.forwardRef)(function(_ref7, ref) {
	var variant = _ref7.variant, color = _ref7.color, size = _ref7.size, rest = _objectWithoutProperties(_ref7, _excluded$30);
	return /*#__PURE__*/ import_react.createElement("svg", _extends({}, rest, {
		xmlns: "http://www.w3.org/2000/svg",
		ref,
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none"
	}), chooseVariant$30(variant, color));
});
CloseSquare.propTypes = {
	variant: import_prop_types.default.oneOf([
		"Linear",
		"Bold",
		"Broken",
		"Bulk",
		"Outline",
		"TwoTone"
	]),
	color: import_prop_types.default.string,
	size: import_prop_types.default.oneOfType([import_prop_types.default.string, import_prop_types.default.number])
};
CloseSquare.defaultProps = {
	variant: "Linear",
	color: "currentColor",
	size: "24"
};
CloseSquare.displayName = "CloseSquare";
//#endregion
//#region node_modules/iconsax-react/dist/esm/Crown.js
var _excluded$29 = [
	"variant",
	"color",
	"size"
];
var Bold$29 = function Bold(_ref) {
	var color = _ref.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M17 22H7c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h10c.41 0 .75.34.75.75s-.34.75-.75.75ZM20.35 5.52l-4 2.86c-.53.38-1.29.15-1.52-.46l-1.89-5.04c-.32-.87-1.55-.87-1.87 0l-1.9 5.03c-.23.62-.98.85-1.51.46l-4-2.86c-.8-.56-1.86.23-1.53 1.16l4.16 11.65c.14.4.52.66.94.66h9.53c.42 0 .8-.27.94-.66l4.16-11.65c.34-.93-.72-1.72-1.51-1.15Zm-5.85 9.23h-5c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h5c.41 0 .75.34.75.75s-.34.75-.75.75Z",
		fill: color
	}));
};
var Broken$29 = function Broken(_ref2) {
	var color = _ref2.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M20.1 5.69c1.56-1.12 2.31-.55 1.67 1.26l-4.04 11.31c-.14.4-.61.73-1.03.73H7.3c-.42 0-.89-.33-1.03-.73L2.13 6.67c-.59-1.66.1-2.17 1.52-1.15l3.9 2.79c.65.45 1.39.22 1.67-.51l1.76-4.69c.56-1.5 1.49-1.5 2.05 0l1.76 4.69c.28.73 1.02.96 1.66.51l.63-.45M6.5 22h11M9.5 14h5",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Bulk$29 = function Bulk(_ref3) {
	var color = _ref3.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M16.77 18.98H7.23c-.42 0-.8-.27-.94-.66L2.13 6.67c-.33-.93.73-1.72 1.52-1.15l4 2.86c.53.38 1.29.15 1.52-.46l1.89-5.04c.32-.87 1.55-.87 1.87 0l1.89 5.04a1 1 0 0 0 1.52.46l4-2.86c.8-.57 1.85.23 1.52 1.15L17.7 18.32c-.13.39-.51.66-.93.66Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M17 22H7c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h10c.41 0 .75.34.75.75s-.34.75-.75.75ZM14.5 14.75h-5c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h5c.41 0 .75.34.75.75s-.34.75-.75.75Z",
		fill: color
	}));
};
var Linear$29 = function Linear(_ref4) {
	var color = _ref4.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M2 15.29V5.71c0-1.33.77-1.65 1.71-.71L6.3 7.59c.39.39 1.03.39 1.41 0L11.29 4a.996.996 0 0 1 1.41 0l3.59 3.59c.39.39 1.03.39 1.41 0L20.29 5c.94-.94 1.71-.62 1.71.71v9.59c0 3-2 5-5 5H7c-2.76-.01-5-2.25-5-5.01Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Outline$29 = function Outline(_ref5) {
	var color = _ref5.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M17 21.042H7c-3.17 0-5.75-2.58-5.75-5.75v-9.58c0-1.3.6-1.75.96-1.9.36-.15 1.1-.26 2.02.66l2.59 2.59c.1.1.26.1.35 0l3.59-3.59c.66-.66 1.82-.66 2.47 0l3.59 3.59c.1.1.26.1.35 0l2.59-2.59c.92-.92 1.66-.8 2.02-.66.36.15.96.59.96 1.9v9.59c.01 3.43-2.3 5.74-5.74 5.74ZM2.81 5.242c-.03.08-.06.23-.06.47v9.59A4.26 4.26 0 0 0 7 19.552h10c2.58 0 4.25-1.67 4.25-4.25v-9.59c0-.24-.03-.38-.06-.46-.08.04-.2.12-.37.29l-2.59 2.59c-.66.66-1.82.66-2.47 0l-3.59-3.59c-.1-.1-.26-.1-.35 0l-3.58 3.58c-.66.66-1.82.66-2.47 0l-2.59-2.59c-.17-.17-.3-.25-.37-.29Z",
		fill: color
	}));
};
var TwoTone$29 = function TwoTone(_ref6) {
	var color = _ref6.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M2 15.29V5.71c0-1.33.77-1.65 1.71-.71L6.3 7.59c.39.39 1.03.39 1.41 0L11.29 4a.996.996 0 0 1 1.41 0l3.59 3.59c.39.39 1.03.39 1.41 0L20.29 5c.94-.94 1.71-.62 1.71.71v9.59c0 3-2 5-5 5H7c-2.76-.01-5-2.25-5-5.01Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var chooseVariant$29 = function chooseVariant(variant, color) {
	switch (variant) {
		case "Bold": return /*#__PURE__*/ import_react.createElement(Bold$29, { color });
		case "Broken": return /*#__PURE__*/ import_react.createElement(Broken$29, { color });
		case "Bulk": return /*#__PURE__*/ import_react.createElement(Bulk$29, { color });
		case "Linear": return /*#__PURE__*/ import_react.createElement(Linear$29, { color });
		case "Outline": return /*#__PURE__*/ import_react.createElement(Outline$29, { color });
		case "TwoTone": return /*#__PURE__*/ import_react.createElement(TwoTone$29, { color });
		default: return /*#__PURE__*/ import_react.createElement(Linear$29, { color });
	}
};
var Crown = /*#__PURE__*/ (0, import_react.forwardRef)(function(_ref7, ref) {
	var variant = _ref7.variant, color = _ref7.color, size = _ref7.size, rest = _objectWithoutProperties(_ref7, _excluded$29);
	return /*#__PURE__*/ import_react.createElement("svg", _extends({}, rest, {
		xmlns: "http://www.w3.org/2000/svg",
		ref,
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none"
	}), chooseVariant$29(variant, color));
});
Crown.propTypes = {
	variant: import_prop_types.default.oneOf([
		"Linear",
		"Bold",
		"Broken",
		"Bulk",
		"Outline",
		"TwoTone"
	]),
	color: import_prop_types.default.string,
	size: import_prop_types.default.oneOfType([import_prop_types.default.string, import_prop_types.default.number])
};
Crown.defaultProps = {
	variant: "Linear",
	color: "currentColor",
	size: "24"
};
Crown.displayName = "Crown";
//#endregion
//#region node_modules/iconsax-react/dist/esm/Cup.js
var _excluded$28 = [
	"variant",
	"color",
	"size"
];
var Bold$28 = function Bold(_ref) {
	var color = _ref.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M11.25 18.25H9c-1.1 0-2 .9-2 2v.25H6c-.41 0-.75.34-.75.75s.34.75.75.75h12c.41 0 .75-.34.75-.75s-.34-.75-.75-.75h-1v-.25c0-1.1-.9-2-2-2h-2.25v-2.29c-.25.03-.5.04-.75.04s-.5-.01-.75-.04v2.29Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M18.48 11.64c.66-.25 1.24-.66 1.7-1.12.93-1.03 1.54-2.26 1.54-3.7 0-1.44-1.13-2.57-2.57-2.57h-.56A3.995 3.995 0 0 0 15 2H9c-1.58 0-2.94.92-3.59 2.25h-.56c-1.44 0-2.57 1.13-2.57 2.57s.61 2.67 1.54 3.7c.46.46 1.04.87 1.7 1.12A6.98 6.98 0 0 0 12 16c2.94 0 5.44-1.8 6.48-4.36Zm-3.64-3.19-.62.76c-.1.11-.17.33-.16.48l.06.98c.04.6-.39.91-.95.69l-.91-.36a.92.92 0 0 0-.52 0l-.91.36c-.56.22-.99-.09-.95-.69l.06-.98a.751.751 0 0 0-.16-.48l-.62-.76c-.39-.46-.22-.97.36-1.12l.95-.24c.15-.04.33-.18.41-.31l.53-.82c.33-.51.85-.51 1.18 0l.53.82c.08.13.26.27.41.31l.95.24c.58.15.75.66.36 1.12Z",
		fill: color
	}));
};
var Broken$28 = function Broken(_ref2) {
	var color = _ref2.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M12.15 16.5v2.1",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M7.15 22h10v-1c0-1.1-.9-2-2-2h-6c-1.1 0-2 .9-2 2v1Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M6.15 22h12M8.51 15.07A6.99 6.99 0 0 1 5 9V6c0-2.21 1.79-4 4-4h6c2.21 0 4 1.79 4 4v3c0 3.82-3.05 6.92-6.85 7H12",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M5.47 11.652c-.75-.24-1.41-.68-1.93-1.2-.9-1-1.5-2.2-1.5-3.6s1.1-2.5 2.5-2.5h.65c-.2.46-.3.97-.3 1.5v3c0 1 .21 1.94.58 2.8ZM18.53 11.652c.75-.24 1.41-.68 1.93-1.2.9-1 1.5-2.2 1.5-3.6s-1.1-2.5-2.5-2.5h-.65c.2.46.3.97.3 1.5v3c0 1-.21 1.94-.58 2.8Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Bulk$28 = function Bulk(_ref3) {
	var color = _ref3.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M18 20.5h-1v-.25c0-1.1-.9-2-2-2h-2.25v-2.29c-.25.03-.5.04-.75.04s-.5-.01-.75-.04v2.29H9c-1.1 0-2 .9-2 2v.25H6c-.41 0-.75.34-.75.75s.34.75.75.75h12c.41 0 .75-.34.75-.75s-.34-.75-.75-.75ZM5.52 11.64c-.66-.25-1.24-.66-1.7-1.12-.93-1.03-1.54-2.26-1.54-3.7 0-1.44 1.13-2.57 2.57-2.57h.56C5.15 4.78 5 5.37 5 6v3c0 .94.18 1.83.52 2.64ZM21.72 6.82c0 1.44-.61 2.67-1.54 3.7-.46.46-1.04.87-1.7 1.12.34-.81.52-1.7.52-2.64V6c0-.63-.15-1.22-.41-1.75h.56c1.44 0 2.57 1.13 2.57 2.57Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M15 2H9C6.79 2 5 3.79 5 6v3c0 3.87 3.13 7 7 7s7-3.13 7-7V6c0-2.21-1.79-4-4-4Zm-.16 6.45-.62.76c-.1.11-.17.33-.16.48l.06.98c.04.6-.39.91-.95.69l-.91-.36a.92.92 0 0 0-.52 0l-.91.36c-.56.22-.99-.09-.95-.69l.06-.98a.751.751 0 0 0-.16-.48l-.62-.76c-.39-.46-.22-.97.36-1.12l.95-.24c.15-.04.33-.18.41-.31l.53-.82c.33-.51.85-.51 1.18 0l.53.82c.08.13.26.27.41.31l.95.24c.58.15.75.66.36 1.12Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "m14.84 8.45-.62.76c-.1.11-.17.33-.16.48l.06.98c.04.6-.39.91-.95.69l-.91-.36a.92.92 0 0 0-.52 0l-.91.36c-.56.22-.99-.09-.95-.69l.06-.98a.751.751 0 0 0-.16-.48l-.62-.76c-.39-.46-.22-.97.36-1.12l.95-.24c.15-.04.33-.18.41-.31l.53-.82c.33-.51.85-.51 1.18 0l.53.82c.08.13.26.27.41.31l.95.24c.58.15.75.66.36 1.12Z",
		fill: color
	}));
};
var Linear$28 = function Linear(_ref4) {
	var color = _ref4.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M12.15 16.5v2.1",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M7.15 22h10v-1c0-1.1-.9-2-2-2h-6c-1.1 0-2 .9-2 2v1Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M6.15 22h12M12 16c-3.87 0-7-3.13-7-7V6c0-2.21 1.79-4 4-4h6c2.21 0 4 1.79 4 4v3c0 3.87-3.13 7-7 7Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M5.47 11.65c-.75-.24-1.41-.68-1.93-1.2-.9-1-1.5-2.2-1.5-3.6s1.1-2.5 2.5-2.5h.65c-.2.46-.3.97-.3 1.5v3c0 1 .21 1.94.58 2.8ZM18.53 11.65c.75-.24 1.41-.68 1.93-1.2.9-1 1.5-2.2 1.5-3.6s-1.1-2.5-2.5-2.5h-.65c.2.46.3.97.3 1.5v3c0 1-.21 1.94-.58 2.8Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Outline$28 = function Outline(_ref5) {
	var color = _ref5.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M12.15 19.35c-.41 0-.75-.34-.75-.75v-2.1c0-.41.34-.75.75-.75s.75.34.75.75v2.1c0 .41-.34.75-.75.75Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M17.9 22.75H6.4V21c0-1.52 1.23-2.75 2.75-2.75h6c1.52 0 2.75 1.23 2.75 2.75v1.75Zm-10-1.5h8.5V21c0-.69-.56-1.25-1.25-1.25h-6c-.69 0-1.25.56-1.25 1.25v.25Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M18.15 22.75h-12c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h12c.41 0 .75.34.75.75s-.34.75-.75.75ZM18.43 12.439c-.21 0-.42-.09-.57-.26a.74.74 0 0 1-.12-.79c.34-.78.51-1.61.51-2.48v-3c0-.35-.06-.69-.18-1.05a1.64 1.64 0 0 1-.03-.11c-.03-.15-.04-.3-.04-.44 0-.41.34-.75.75-.75h.6c1.79 0 3.25 1.5 3.25 3.35 0 1.53-.63 3.04-1.72 4.13-.02.02-.08.07-.09.08-.59.49-1.26 1.04-2.16 1.29-.07.02-.13.03-.2.03Zm1.25-7.35c.05.27.07.55.07.82v3c0 .41-.03.8-.09 1.2l.17-.14c.8-.8 1.27-1.92 1.27-3.06 0-.9-.61-1.66-1.42-1.82ZM5.58 12.402a.62.62 0 0 1-.23-.04c-.82-.26-1.59-.74-2.23-1.38-1.15-1.27-1.72-2.66-1.72-4.13 0-1.82 1.43-3.25 3.25-3.25h.65c.25 0 .49.13.63.34.14.21.16.48.06.71-.16.36-.24.77-.24 1.2v3c0 .86.17 1.7.52 2.5.12.27.06.58-.13.8-.15.16-.35.25-.56.25ZM4.3 5.132c-.81.16-1.4.86-1.4 1.72 0 1.09.44 2.14 1.31 3.1.04.05.09.09.14.13-.07-.41-.1-.82-.1-1.23v-3c0-.24.02-.48.05-.72Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M12 16.75c-4.27 0-7.75-3.48-7.75-7.75V6c0-2.62 2.13-4.75 4.75-4.75h6c2.62 0 4.75 2.13 4.75 4.75v3c0 4.27-3.48 7.75-7.75 7.75Zm-3-14C7.21 2.75 5.75 4.21 5.75 6v3c0 3.45 2.8 6.25 6.25 6.25s6.25-2.8 6.25-6.25V6c0-1.79-1.46-3.25-3.25-3.25H9Z",
		fill: color
	}));
};
var TwoTone$28 = function TwoTone(_ref6) {
	var color = _ref6.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".34",
		d: "M12.15 16.5v2.1",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M7.15 22h10v-1c0-1.1-.9-2-2-2h-6c-1.1 0-2 .9-2 2v1Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M6.15 22h12M12 16c-3.87 0-7-3.13-7-7V6c0-2.21 1.79-4 4-4h6c2.21 0 4 1.79 4 4v3c0 3.87-3.13 7-7 7Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".34",
		d: "M5.47 11.652c-.75-.24-1.41-.68-1.93-1.2-.9-1-1.5-2.2-1.5-3.6s1.1-2.5 2.5-2.5h.65c-.2.46-.3.97-.3 1.5v3c0 1 .21 1.94.58 2.8ZM18.53 11.652c.75-.24 1.41-.68 1.93-1.2.9-1 1.5-2.2 1.5-3.6s-1.1-2.5-2.5-2.5h-.65c.2.46.3.97.3 1.5v3c0 1-.21 1.94-.58 2.8Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var chooseVariant$28 = function chooseVariant(variant, color) {
	switch (variant) {
		case "Bold": return /*#__PURE__*/ import_react.createElement(Bold$28, { color });
		case "Broken": return /*#__PURE__*/ import_react.createElement(Broken$28, { color });
		case "Bulk": return /*#__PURE__*/ import_react.createElement(Bulk$28, { color });
		case "Linear": return /*#__PURE__*/ import_react.createElement(Linear$28, { color });
		case "Outline": return /*#__PURE__*/ import_react.createElement(Outline$28, { color });
		case "TwoTone": return /*#__PURE__*/ import_react.createElement(TwoTone$28, { color });
		default: return /*#__PURE__*/ import_react.createElement(Linear$28, { color });
	}
};
var Cup = /*#__PURE__*/ (0, import_react.forwardRef)(function(_ref7, ref) {
	var variant = _ref7.variant, color = _ref7.color, size = _ref7.size, rest = _objectWithoutProperties(_ref7, _excluded$28);
	return /*#__PURE__*/ import_react.createElement("svg", _extends({}, rest, {
		xmlns: "http://www.w3.org/2000/svg",
		ref,
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none"
	}), chooseVariant$28(variant, color));
});
Cup.propTypes = {
	variant: import_prop_types.default.oneOf([
		"Linear",
		"Bold",
		"Broken",
		"Bulk",
		"Outline",
		"TwoTone"
	]),
	color: import_prop_types.default.string,
	size: import_prop_types.default.oneOfType([import_prop_types.default.string, import_prop_types.default.number])
};
Cup.defaultProps = {
	variant: "Linear",
	color: "currentColor",
	size: "24"
};
Cup.displayName = "Cup";
//#endregion
//#region node_modules/iconsax-react/dist/esm/Flash.js
var _excluded$27 = [
	"variant",
	"color",
	"size"
];
var Bold$27 = function Bold(_ref) {
	var color = _ref.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M17.91 10.72h-3.09v-7.2c0-1.68-.91-2.02-2.02-.76l-.8.91-6.77 7.7c-.93 1.05-.54 1.91.86 1.91h3.09v7.2c0 1.68.91 2.02 2.02.76l.8-.91 6.77-7.7c.93-1.05.54-1.91-.86-1.91Z",
		fill: color
	}));
};
var Broken$27 = function Broken(_ref2) {
	var color = _ref2.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M14.82 7.02v-3.5c0-1.68-.91-2.02-2.02-.76l-7.57 8.6c-.93 1.05-.54 1.92.87 1.92h3.09v7.2c0 1.68.91 2.02 2.02.76l7.57-8.6c.93-1.05.54-1.92-.87-1.92h-3.09",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Bulk$27 = function Bulk(_ref3) {
	var color = _ref3.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M12 3.672v16.66l-.8.91c-1.11 1.26-2.02.92-2.02-.76v-7.2H6.09c-1.4 0-1.79-.86-.86-1.91l6.77-7.7Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M18.77 12.63 12 20.33V3.67l.8-.91c1.11-1.26 2.02-.92 2.02.76v7.2h3.09c1.4 0 1.79.86.86 1.91Z",
		fill: color
	}));
};
var Linear$27 = function Linear(_ref4) {
	var color = _ref4.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M6.09 13.28h3.09v7.2c0 1.68.91 2.02 2.02.76l7.57-8.6c.93-1.05.54-1.92-.87-1.92h-3.09v-7.2c0-1.68-.91-2.02-2.02-.76l-7.57 8.6c-.92 1.06-.53 1.92.87 1.92Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Outline$27 = function Outline(_ref5) {
	var color = _ref5.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M9.99 22.75c-.2 0-.36-.04-.48-.09-.4-.15-1.08-.64-1.08-2.19v-6.45H6.09c-1.34 0-1.82-.63-1.99-1-.17-.38-.32-1.15.56-2.16l7.57-8.6c1.02-1.16 1.85-1.08 2.25-.93.4.15 1.08.64 1.08 2.19v6.45h2.34c1.34 0 1.82.63 1.99 1 .17.38.32 1.15-.56 2.16l-7.57 8.6c-.71.81-1.33 1.02-1.77 1.02Zm3.94-20.01c-.03.04-.24.14-.57.52l-7.57 8.6c-.28.32-.32.52-.32.56.02.01.2.11.62.11h3.09c.41 0 .75.34.75.75v7.2c0 .5.09.72.13.78.03-.04.24-.14.57-.52l7.57-8.6c.28-.32.32-.52.32-.56-.02-.01-.2-.11-.62-.11h-3.09c-.41 0-.75-.34-.75-.75v-7.2c.01-.5-.09-.71-.13-.78Z",
		fill: color
	}));
};
var TwoTone$27 = function TwoTone(_ref6) {
	var color = _ref6.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M6.09 13.28h3.09v7.2c0 1.68.91 2.02 2.02.76l7.57-8.6c.93-1.05.54-1.92-.87-1.92h-3.09v-7.2c0-1.68-.91-2.02-2.02-.76l-7.57 8.6c-.92 1.06-.53 1.92.87 1.92Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var chooseVariant$27 = function chooseVariant(variant, color) {
	switch (variant) {
		case "Bold": return /*#__PURE__*/ import_react.createElement(Bold$27, { color });
		case "Broken": return /*#__PURE__*/ import_react.createElement(Broken$27, { color });
		case "Bulk": return /*#__PURE__*/ import_react.createElement(Bulk$27, { color });
		case "Linear": return /*#__PURE__*/ import_react.createElement(Linear$27, { color });
		case "Outline": return /*#__PURE__*/ import_react.createElement(Outline$27, { color });
		case "TwoTone": return /*#__PURE__*/ import_react.createElement(TwoTone$27, { color });
		default: return /*#__PURE__*/ import_react.createElement(Linear$27, { color });
	}
};
var Flash = /*#__PURE__*/ (0, import_react.forwardRef)(function(_ref7, ref) {
	var variant = _ref7.variant, color = _ref7.color, size = _ref7.size, rest = _objectWithoutProperties(_ref7, _excluded$27);
	return /*#__PURE__*/ import_react.createElement("svg", _extends({}, rest, {
		xmlns: "http://www.w3.org/2000/svg",
		ref,
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none"
	}), chooseVariant$27(variant, color));
});
Flash.propTypes = {
	variant: import_prop_types.default.oneOf([
		"Linear",
		"Bold",
		"Broken",
		"Bulk",
		"Outline",
		"TwoTone"
	]),
	color: import_prop_types.default.string,
	size: import_prop_types.default.oneOfType([import_prop_types.default.string, import_prop_types.default.number])
};
Flash.defaultProps = {
	variant: "Linear",
	color: "currentColor",
	size: "24"
};
Flash.displayName = "Flash";
//#endregion
//#region node_modules/iconsax-react/dist/esm/Home2.js
var _excluded$26 = [
	"variant",
	"color",
	"size"
];
var Bold$26 = function Bold(_ref) {
	var color = _ref.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "m20.04 6.822-5.76-4.03c-1.57-1.1-3.98-1.04-5.49.13l-5.01 3.91c-1 .78-1.79 2.38-1.79 3.64v6.9c0 2.55 2.07 4.63 4.62 4.63h10.78c2.55 0 4.62-2.07 4.62-4.62v-6.78c0-1.35-.87-3.01-1.97-3.78Zm-7.29 11.18c0 .41-.34.75-.75.75s-.75-.34-.75-.75v-3c0-.41.34-.75.75-.75s.75.34.75.75v3Z",
		fill: color
	}));
};
var Broken$26 = function Broken(_ref2) {
	var color = _ref2.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M22 10.498c0-1.21-.81-2.76-1.8-3.45l-6.18-4.33c-1.4-.98-3.65-.93-5 .12l-5.39 4.2c-.9.7-1.63 2.19-1.63 3.32v7.41c0 2.32 1.89 4.22 4.21 4.22h11.58c2.32 0 4.21-1.9 4.21-4.21v-3.1M12 17.988v-3",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Bulk$26 = function Bulk(_ref3) {
	var color = _ref3.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "m20.04 6.822-5.76-4.03c-1.57-1.1-3.98-1.04-5.49.13l-5.01 3.91c-1 .78-1.79 2.38-1.79 3.64v6.9c0 2.55 2.07 4.63 4.62 4.63h10.78c2.55 0 4.62-2.07 4.62-4.62v-6.78c0-1.35-.87-3.01-1.97-3.78Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M12 18.75c-.41 0-.75-.34-.75-.75v-3c0-.41.34-.75.75-.75s.75.34.75.75v3c0 .41-.34.75-.75.75Z",
		fill: color
	}));
};
var Linear$26 = function Linear(_ref4) {
	var color = _ref4.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "m9.02 2.84-5.39 4.2C2.73 7.74 2 9.23 2 10.36v7.41c0 2.32 1.89 4.22 4.21 4.22h11.58c2.32 0 4.21-1.9 4.21-4.21V10.5c0-1.21-.81-2.76-1.8-3.45l-6.18-4.33c-1.4-.98-3.65-.93-5 .12ZM12 17.99v-3",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Outline$26 = function Outline(_ref5) {
	var color = _ref5.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M17.79 22.75H6.21c-2.74 0-4.96-2.23-4.96-4.97v-7.41c0-1.36.84-3.07 1.92-3.91l5.39-4.2C10.18 1 12.77.94 14.45 2.12l6.18 4.33c1.19.83 2.12 2.61 2.12 4.06v7.28c0 2.73-2.22 4.96-4.96 4.96ZM9.48 3.44l-5.39 4.2c-.71.56-1.34 1.83-1.34 2.73v7.41a3.47 3.47 0 0 0 3.46 3.47h11.58c1.91 0 3.46-1.55 3.46-3.46v-7.28c0-.96-.69-2.29-1.48-2.83l-6.18-4.33c-1.14-.8-3.02-.76-4.11.09Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M12 18.75c-.41 0-.75-.34-.75-.75v-3c0-.41.34-.75.75-.75s.75.34.75.75v3c0 .41-.34.75-.75.75Z",
		fill: color
	}));
};
var TwoTone$26 = function TwoTone(_ref6) {
	var color = _ref6.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "m9.02 2.838-5.39 4.2c-.9.7-1.63 2.19-1.63 3.32v7.41c0 2.32 1.89 4.22 4.21 4.22h11.58c2.32 0 4.21-1.9 4.21-4.21v-7.28c0-1.21-.81-2.76-1.8-3.45l-6.18-4.33c-1.4-.98-3.65-.93-5 .12Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".34",
		d: "M12 17.988v-3",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var chooseVariant$26 = function chooseVariant(variant, color) {
	switch (variant) {
		case "Bold": return /*#__PURE__*/ import_react.createElement(Bold$26, { color });
		case "Broken": return /*#__PURE__*/ import_react.createElement(Broken$26, { color });
		case "Bulk": return /*#__PURE__*/ import_react.createElement(Bulk$26, { color });
		case "Linear": return /*#__PURE__*/ import_react.createElement(Linear$26, { color });
		case "Outline": return /*#__PURE__*/ import_react.createElement(Outline$26, { color });
		case "TwoTone": return /*#__PURE__*/ import_react.createElement(TwoTone$26, { color });
		default: return /*#__PURE__*/ import_react.createElement(Linear$26, { color });
	}
};
var Home2 = /*#__PURE__*/ (0, import_react.forwardRef)(function(_ref7, ref) {
	var variant = _ref7.variant, color = _ref7.color, size = _ref7.size, rest = _objectWithoutProperties(_ref7, _excluded$26);
	return /*#__PURE__*/ import_react.createElement("svg", _extends({}, rest, {
		xmlns: "http://www.w3.org/2000/svg",
		ref,
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none"
	}), chooseVariant$26(variant, color));
});
Home2.propTypes = {
	variant: import_prop_types.default.oneOf([
		"Linear",
		"Bold",
		"Broken",
		"Bulk",
		"Outline",
		"TwoTone"
	]),
	color: import_prop_types.default.string,
	size: import_prop_types.default.oneOfType([import_prop_types.default.string, import_prop_types.default.number])
};
Home2.defaultProps = {
	variant: "Linear",
	color: "currentColor",
	size: "24"
};
Home2.displayName = "Home2";
//#endregion
//#region node_modules/iconsax-react/dist/esm/Instagram.js
var _excluded$25 = [
	"variant",
	"color",
	"size"
];
var Bold$25 = function Bold(_ref) {
	var color = _ref.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M16.19 2H7.81C4.17 2 2 4.17 2 7.81v8.37C2 19.83 4.17 22 7.81 22h8.37c3.64 0 5.81-2.17 5.81-5.81V7.81C22 4.17 19.83 2 16.19 2ZM12 15.88c-2.14 0-3.88-1.74-3.88-3.88 0-2.14 1.74-3.88 3.88-3.88 2.14 0 3.88 1.74 3.88 3.88 0 2.14-1.74 3.88-3.88 3.88Zm5.92-9c-.05.12-.12.23-.21.33-.1.09-.21.16-.33.21a.995.995 0 0 1-1.09-.21c-.09-.1-.16-.21-.21-.33A.995.995 0 0 1 16 6.5c0-.13.03-.26.08-.38.05-.13.12-.23.21-.33.23-.23.58-.34.9-.27.07.01.13.03.19.06.06.02.12.05.18.09.05.03.1.08.15.12.09.1.16.2.21.33.05.12.08.25.08.38s-.03.26-.08.38Z",
		fill: color
	}));
};
var Broken$25 = function Broken(_ref2) {
	var color = _ref2.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M2 13.03V15c0 5 2 7 7 7h6c5 0 7-2 7-7V9c0-5-2-7-7-7H9C4 2 2 4 2 9",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M17.636 7h.012",
		stroke: color,
		strokeWidth: "2",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Bulk$25 = function Bulk(_ref3) {
	var color = _ref3.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M16.19 2H7.81C4.17 2 2 4.17 2 7.81v8.37C2 19.83 4.17 22 7.81 22h8.37c3.64 0 5.81-2.17 5.81-5.81V7.81C22 4.17 19.83 2 16.19 2Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M12 15.881a3.88 3.88 0 1 0 0-7.76 3.88 3.88 0 0 0 0 7.76ZM17 7.5a.99.99 0 0 1-.71-.29c-.09-.1-.16-.21-.21-.33A.995.995 0 0 1 16 6.5c0-.13.03-.26.08-.38.05-.13.12-.23.21-.33.23-.23.58-.34.9-.27.07.01.13.03.19.06.06.02.12.05.18.09.05.03.1.08.15.12.09.1.16.2.21.33.05.12.08.25.08.38s-.03.26-.08.38-.12.23-.21.33c-.1.09-.21.16-.33.21-.12.05-.25.08-.38.08Z",
		fill: color
	}));
};
var Linear$25 = function Linear(_ref4) {
	var color = _ref4.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M9 22h6c5 0 7-2 7-7V9c0-5-2-7-7-7H9C4 2 2 4 2 9v6c0 5 2 7 7 7Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M17.636 7h.012",
		stroke: color,
		strokeWidth: "2",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Outline$25 = function Outline(_ref5) {
	var color = _ref5.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M15 22.75H9c-5.43 0-7.75-2.32-7.75-7.75V9c0-5.43 2.32-7.75 7.75-7.75h6c5.43 0 7.75 2.32 7.75 7.75v6c0 5.43-2.32 7.75-7.75 7.75Zm-6-20C4.39 2.75 2.75 4.39 2.75 9v6c0 4.61 1.64 6.25 6.25 6.25h6c4.61 0 6.25-1.64 6.25-6.25V9c0-4.61-1.64-6.25-6.25-6.25H9Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M12 16.25A4.26 4.26 0 0 1 7.75 12 4.26 4.26 0 0 1 12 7.75 4.26 4.26 0 0 1 16.25 12 4.26 4.26 0 0 1 12 16.25Zm0-7c-1.52 0-2.75 1.23-2.75 2.75s1.23 2.75 2.75 2.75 2.75-1.23 2.75-2.75S13.52 9.25 12 9.25ZM17 7.5c-.13 0-.26-.03-.38-.08s-.23-.12-.33-.21c-.09-.1-.17-.21-.22-.33A.986.986 0 0 1 16 6.5c0-.13.02-.26.07-.38.06-.13.13-.23.22-.33.05-.04.1-.09.15-.12.06-.04.12-.07.18-.09a1.006 1.006 0 0 1 1.09.21c.09.1.16.2.21.33.05.12.08.25.08.38s-.03.26-.08.38-.12.23-.21.33c-.1.09-.21.16-.33.21-.12.05-.25.08-.38.08Z",
		fill: color
	}));
};
var TwoTone$25 = function TwoTone(_ref6) {
	var color = _ref6.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M9 22h6c5 0 7-2 7-7V9c0-5-2-7-7-7H9C4 2 2 4 2 9v6c0 5 2 7 7 7Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".34",
		d: "M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".34",
		d: "M17.636 7h.012",
		stroke: color,
		strokeWidth: "2",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var chooseVariant$25 = function chooseVariant(variant, color) {
	switch (variant) {
		case "Bold": return /*#__PURE__*/ import_react.createElement(Bold$25, { color });
		case "Broken": return /*#__PURE__*/ import_react.createElement(Broken$25, { color });
		case "Bulk": return /*#__PURE__*/ import_react.createElement(Bulk$25, { color });
		case "Linear": return /*#__PURE__*/ import_react.createElement(Linear$25, { color });
		case "Outline": return /*#__PURE__*/ import_react.createElement(Outline$25, { color });
		case "TwoTone": return /*#__PURE__*/ import_react.createElement(TwoTone$25, { color });
		default: return /*#__PURE__*/ import_react.createElement(Linear$25, { color });
	}
};
var Instagram = /*#__PURE__*/ (0, import_react.forwardRef)(function(_ref7, ref) {
	var variant = _ref7.variant, color = _ref7.color, size = _ref7.size, rest = _objectWithoutProperties(_ref7, _excluded$25);
	return /*#__PURE__*/ import_react.createElement("svg", _extends({}, rest, {
		xmlns: "http://www.w3.org/2000/svg",
		ref,
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none"
	}), chooseVariant$25(variant, color));
});
Instagram.propTypes = {
	variant: import_prop_types.default.oneOf([
		"Linear",
		"Bold",
		"Broken",
		"Bulk",
		"Outline",
		"TwoTone"
	]),
	color: import_prop_types.default.string,
	size: import_prop_types.default.oneOfType([import_prop_types.default.string, import_prop_types.default.number])
};
Instagram.defaultProps = {
	variant: "Linear",
	color: "currentColor",
	size: "24"
};
Instagram.displayName = "Instagram";
//#endregion
//#region node_modules/iconsax-react/dist/esm/TickCircle.js
var _excluded$24 = [
	"variant",
	"color",
	"size"
];
var Bold$24 = function Bold(_ref) {
	var color = _ref.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M12 2C6.49 2 2 6.49 2 12s4.49 10 10 10 10-4.49 10-10S17.51 2 12 2Zm4.78 7.7-5.67 5.67a.75.75 0 0 1-1.06 0l-2.83-2.83a.754.754 0 0 1 0-1.06c.29-.29.77-.29 1.06 0l2.3 2.3 5.14-5.14c.29-.29.77-.29 1.06 0 .29.29.29.76 0 1.06Z",
		fill: color
	}));
};
var Broken$24 = function Broken(_ref2) {
	var color = _ref2.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M4 6c-1.25 1.67-2 3.75-2 6 0 5.52 4.48 10 10 10s10-4.48 10-10S17.52 2 12 2c-1.43 0-2.8.3-4.03.85M15 10.38l1.12-1.13",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "m7.88 12 2.74 2.75 2.55-2.54",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Bulk$24 = function Bulk(_ref3) {
	var color = _ref3.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M10.58 15.582a.75.75 0 0 1-.53-.22l-2.83-2.83a.754.754 0 0 1 0-1.06c.29-.29.77-.29 1.06 0l2.3 2.3 5.14-5.14c.29-.29.77-.29 1.06 0 .29.29.29.77 0 1.06l-5.67 5.67a.75.75 0 0 1-.53.22Z",
		fill: color
	}));
};
var Linear$24 = function Linear(_ref4) {
	var color = _ref4.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M12 22c5.5 0 10-4.5 10-10S17.5 2 12 2 2 6.5 2 12s4.5 10 10 10Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "m7.75 12 2.83 2.83 5.67-5.66",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Outline$24 = function Outline(_ref5) {
	var color = _ref5.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M12 22.75C6.07 22.75 1.25 17.93 1.25 12S6.07 1.25 12 1.25 22.75 6.07 22.75 12 17.93 22.75 12 22.75Zm0-20C6.9 2.75 2.75 6.9 2.75 12S6.9 21.25 12 21.25s9.25-4.15 9.25-9.25S17.1 2.75 12 2.75Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M10.58 15.582a.75.75 0 0 1-.53-.22l-2.83-2.83a.754.754 0 0 1 0-1.06c.29-.29.77-.29 1.06 0l2.3 2.3 5.14-5.14c.29-.29.77-.29 1.06 0 .29.29.29.77 0 1.06l-5.67 5.67a.75.75 0 0 1-.53.22Z",
		fill: color
	}));
};
var TwoTone$24 = function TwoTone(_ref6) {
	var color = _ref6.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M12 22c5.5 0 10-4.5 10-10S17.5 2 12 2 2 6.5 2 12s4.5 10 10 10Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".34",
		d: "m7.75 12.002 2.83 2.83 5.67-5.66",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var chooseVariant$24 = function chooseVariant(variant, color) {
	switch (variant) {
		case "Bold": return /*#__PURE__*/ import_react.createElement(Bold$24, { color });
		case "Broken": return /*#__PURE__*/ import_react.createElement(Broken$24, { color });
		case "Bulk": return /*#__PURE__*/ import_react.createElement(Bulk$24, { color });
		case "Linear": return /*#__PURE__*/ import_react.createElement(Linear$24, { color });
		case "Outline": return /*#__PURE__*/ import_react.createElement(Outline$24, { color });
		case "TwoTone": return /*#__PURE__*/ import_react.createElement(TwoTone$24, { color });
		default: return /*#__PURE__*/ import_react.createElement(Linear$24, { color });
	}
};
var TickCircle = /*#__PURE__*/ (0, import_react.forwardRef)(function(_ref7, ref) {
	var variant = _ref7.variant, color = _ref7.color, size = _ref7.size, rest = _objectWithoutProperties(_ref7, _excluded$24);
	return /*#__PURE__*/ import_react.createElement("svg", _extends({}, rest, {
		xmlns: "http://www.w3.org/2000/svg",
		ref,
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none"
	}), chooseVariant$24(variant, color));
});
TickCircle.propTypes = {
	variant: import_prop_types.default.oneOf([
		"Linear",
		"Bold",
		"Broken",
		"Bulk",
		"Outline",
		"TwoTone"
	]),
	color: import_prop_types.default.string,
	size: import_prop_types.default.oneOfType([import_prop_types.default.string, import_prop_types.default.number])
};
TickCircle.defaultProps = {
	variant: "Linear",
	color: "currentColor",
	size: "24"
};
TickCircle.displayName = "TickCircle";
//#endregion
//#region node_modules/iconsax-react/dist/esm/Trash.js
var _excluded$23 = [
	"variant",
	"color",
	"size"
];
var Bold$23 = function Bold(_ref) {
	var color = _ref.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M21.07 5.23c-1.61-.16-3.22-.28-4.84-.37v-.01l-.22-1.3c-.15-.92-.37-2.3-2.71-2.3h-2.62c-2.33 0-2.55 1.32-2.71 2.29l-.21 1.28c-.93.06-1.86.12-2.79.21l-2.04.2c-.42.04-.72.41-.68.82.04.41.4.71.82.67l2.04-.2c5.24-.52 10.52-.32 15.82.21h.08c.38 0 .71-.29.75-.68a.766.766 0 0 0-.69-.82ZM19.23 8.14c-.24-.25-.57-.39-.91-.39H5.68c-.34 0-.68.14-.91.39-.23.25-.36.59-.34.94l.62 10.26c.11 1.52.25 3.42 3.74 3.42h6.42c3.49 0 3.63-1.89 3.74-3.42l.62-10.25c.02-.36-.11-.7-.34-.95Zm-5.57 9.61h-3.33c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h3.33c.41 0 .75.34.75.75s-.34.75-.75.75Zm.84-4h-5c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h5c.41 0 .75.34.75.75s-.34.75-.75.75Z",
		fill: color
	}));
};
var Broken$23 = function Broken(_ref2) {
	var color = _ref2.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M21 5.98c-3.33-.33-6.68-.5-10.02-.5-1.98 0-3.96.1-5.94.3L3 5.98M8.5 4.97l.22-1.31C8.88 2.71 9 2 10.69 2h2.62c1.69 0 1.82.75 1.97 1.67l.22 1.3M15.21 22H8.79C6 22 5.91 20.78 5.8 19.21L5.15 9.14M18.85 9.14l-.65 10.07M10.33 16.5h3.33M12.82 12.5h1.68M9.5 12.5h.83",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Bulk$23 = function Bulk(_ref3) {
	var color = _ref3.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M21.07 5.23c-1.61-.16-3.22-.28-4.84-.37v-.01l-.22-1.3c-.15-.92-.37-2.3-2.71-2.3h-2.62c-2.33 0-2.55 1.32-2.71 2.29l-.21 1.28c-.93.06-1.86.12-2.79.21l-2.04.2c-.42.04-.72.41-.68.82.04.41.4.71.82.67l2.04-.2c5.24-.52 10.52-.32 15.82.21h.08c.38 0 .71-.29.75-.68a.766.766 0 0 0-.69-.82Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".399",
		d: "M19.23 8.14c-.24-.25-.57-.39-.91-.39H5.68c-.34 0-.68.14-.91.39-.23.25-.36.59-.34.94l.62 10.26c.11 1.52.25 3.42 3.74 3.42h6.42c3.49 0 3.63-1.89 3.74-3.42l.62-10.25c.02-.36-.11-.7-.34-.95Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		fillRule: "evenodd",
		clipRule: "evenodd",
		d: "M9.58 17a.75.75 0 0 1 .75-.75h3.33a.75.75 0 0 1 0 1.5h-3.33a.75.75 0 0 1-.75-.75ZM8.75 13a.75.75 0 0 1 .75-.75h5a.75.75 0 0 1 0 1.5h-5a.75.75 0 0 1-.75-.75Z",
		fill: color
	}));
};
var Linear$23 = function Linear(_ref4) {
	var color = _ref4.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M21 5.98c-3.33-.33-6.68-.5-10.02-.5-1.98 0-3.96.1-5.94.3L3 5.98M8.5 4.97l.22-1.31C8.88 2.71 9 2 10.69 2h2.62c1.69 0 1.82.75 1.97 1.67l.22 1.3M18.85 9.14l-.65 10.07C18.09 20.78 18 22 15.21 22H8.79C6 22 5.91 20.78 5.8 19.21L5.15 9.14M10.33 16.5h3.33M9.5 12.5h5",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Outline$23 = function Outline(_ref5) {
	var color = _ref5.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M21 6.73h-.08c-5.29-.53-10.57-.73-15.8-.2l-2.04.2a.755.755 0 0 1-.83-.68c-.04-.42.26-.78.67-.82l2.04-.2c5.32-.54 10.71-.33 16.11.2.41.04.71.41.67.82a.74.74 0 0 1-.74.68Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M8.5 5.72c-.04 0-.08 0-.13-.01a.753.753 0 0 1-.61-.86l.22-1.31c.16-.96.38-2.29 2.71-2.29h2.62c2.34 0 2.56 1.38 2.71 2.3l.22 1.3c.07.41-.21.8-.61.86-.41.07-.8-.21-.86-.61l-.22-1.3c-.14-.87-.17-1.04-1.23-1.04H10.7c-1.06 0-1.08.14-1.23 1.03l-.23 1.3a.75.75 0 0 1-.74.63ZM15.21 22.752H8.79c-3.49 0-3.63-1.93-3.74-3.49L4.4 9.192c-.03-.41.29-.77.7-.8.42-.02.77.29.8.7l.65 10.07c.11 1.52.15 2.09 2.24 2.09h6.42c2.1 0 2.14-.57 2.24-2.09l.65-10.07c.03-.41.39-.72.8-.7.41.03.73.38.7.8l-.65 10.07c-.11 1.56-.25 3.49-3.74 3.49Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M13.66 17.25h-3.33c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h3.33c.41 0 .75.34.75.75s-.34.75-.75.75ZM14.5 13.25h-5c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h5c.41 0 .75.34.75.75s-.34.75-.75.75Z",
		fill: color
	}));
};
var TwoTone$23 = function TwoTone(_ref6) {
	var color = _ref6.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M21 5.98c-3.33-.33-6.68-.5-10.02-.5-1.98 0-3.96.1-5.94.3L3 5.98",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".34",
		d: "m8.5 4.97.22-1.31C8.88 2.71 9 2 10.69 2h2.62c1.69 0 1.82.75 1.97 1.67l.22 1.3",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "m18.85 9.14-.65 10.07C18.09 20.78 18 22 15.21 22H8.79C6 22 5.91 20.78 5.8 19.21L5.15 9.14",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".34",
		d: "M10.33 16.5h3.33M9.5 12.5h5",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var chooseVariant$23 = function chooseVariant(variant, color) {
	switch (variant) {
		case "Bold": return /*#__PURE__*/ import_react.createElement(Bold$23, { color });
		case "Broken": return /*#__PURE__*/ import_react.createElement(Broken$23, { color });
		case "Bulk": return /*#__PURE__*/ import_react.createElement(Bulk$23, { color });
		case "Linear": return /*#__PURE__*/ import_react.createElement(Linear$23, { color });
		case "Outline": return /*#__PURE__*/ import_react.createElement(Outline$23, { color });
		case "TwoTone": return /*#__PURE__*/ import_react.createElement(TwoTone$23, { color });
		default: return /*#__PURE__*/ import_react.createElement(Linear$23, { color });
	}
};
var Trash = /*#__PURE__*/ (0, import_react.forwardRef)(function(_ref7, ref) {
	var variant = _ref7.variant, color = _ref7.color, size = _ref7.size, rest = _objectWithoutProperties(_ref7, _excluded$23);
	return /*#__PURE__*/ import_react.createElement("svg", _extends({}, rest, {
		xmlns: "http://www.w3.org/2000/svg",
		ref,
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none"
	}), chooseVariant$23(variant, color));
});
Trash.propTypes = {
	variant: import_prop_types.default.oneOf([
		"Linear",
		"Bold",
		"Broken",
		"Bulk",
		"Outline",
		"TwoTone"
	]),
	color: import_prop_types.default.string,
	size: import_prop_types.default.oneOfType([import_prop_types.default.string, import_prop_types.default.number])
};
Trash.defaultProps = {
	variant: "Linear",
	color: "currentColor",
	size: "24"
};
Trash.displayName = "Trash";
//#endregion
//#region node_modules/iconsax-react/dist/esm/WifiSquare.js
var _excluded$22 = [
	"variant",
	"color",
	"size"
];
var Bold$22 = function Bold(_ref) {
	var color = _ref.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M16.19 2H7.81C4.17 2 2 4.17 2 7.81v8.37C2 19.83 4.17 22 7.81 22h8.37c3.64 0 5.81-2.17 5.81-5.81V7.81C22 4.17 19.83 2 16.19 2Zm-1.4 14.6c-.15.19-.37.29-.59.29-.16 0-.32-.05-.46-.16-1.06-.82-2.43-.82-3.49 0-.33.25-.8.19-1.05-.13-.25-.33-.19-.8.13-1.05a4.296 4.296 0 0 1 5.32 0c.34.25.4.72.14 1.05ZM17 13.51c-.15.19-.37.29-.59.29-.16 0-.32-.05-.46-.16-2.4-1.85-5.49-1.85-7.89 0a.751.751 0 1 1-.93-1.18c2.95-2.28 6.77-2.28 9.72 0 .34.25.4.72.15 1.05Zm1.59-3.09c-.15.19-.37.29-.59.29-.16 0-.32-.05-.46-.16-3.37-2.6-7.72-2.6-11.08 0-.33.25-.8.19-1.05-.13-.25-.33-.19-.8.13-1.05 3.92-3.03 8.99-3.03 12.92 0 .33.25.39.72.13 1.05Z",
		fill: color
	}));
};
var Broken$22 = function Broken(_ref2) {
	var color = _ref2.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M6 9.96c3.63-2.81 8.37-2.81 12 0M7.6 13.049c2.67-2.06 6.14-2.06 8.81 0M9.8 16.14c1.33-1.03 3.07-1.03 4.4 0",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M2 13.05V15c0 5 2 7 7 7h6c5 0 7-2 7-7V9c0-5-2-7-7-7H9C4 2 2 4 2 9",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Bulk$22 = function Bulk(_ref3) {
	var color = _ref3.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M16.19 2H7.82C4.17 2 2 4.17 2 7.81v8.37c0 3.64 2.17 5.81 5.81 5.81h8.37c3.64 0 5.81-2.17 5.81-5.81V7.81C22 4.17 19.83 2 16.19 2Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M18 10.71c-.16 0-.32-.05-.46-.16-3.37-2.6-7.72-2.6-11.08 0-.33.25-.8.19-1.05-.13-.25-.33-.19-.8.13-1.05 3.92-3.03 8.99-3.03 12.92 0 .33.25.39.72.13 1.05-.14.19-.37.29-.59.29Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M16.4 13.8c-.16 0-.32-.05-.46-.16-2.4-1.85-5.49-1.85-7.89 0-.33.25-.8.19-1.05-.13s-.19-.8.13-1.05c2.95-2.28 6.77-2.28 9.72 0 .33.25.39.72.13 1.05-.13.19-.35.29-.58.29ZM14.2 16.891c-.16 0-.32-.05-.46-.16-1.06-.82-2.43-.82-3.49 0-.33.25-.8.19-1.05-.13-.25-.33-.19-.8.13-1.05a4.296 4.296 0 0 1 5.32 0c.33.25.39.72.13 1.05-.13.19-.35.29-.58.29Z",
		fill: color
	}));
};
var Linear$22 = function Linear(_ref4) {
	var color = _ref4.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M6 9.96c3.63-2.81 8.37-2.81 12 0M7.6 13.05c2.67-2.06 6.14-2.06 8.81 0M9.8 16.14c1.33-1.03 3.07-1.03 4.4 0",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M9 22h6c5 0 7-2 7-7V9c0-5-2-7-7-7H9C4 2 2 4 2 9v6c0 5 2 7 7 7Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Outline$22 = function Outline(_ref5) {
	var color = _ref5.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M18 10.71c-.16 0-.32-.05-.46-.16-3.37-2.6-7.72-2.6-11.08 0-.33.25-.8.19-1.05-.13-.25-.33-.19-.8.13-1.05 3.92-3.03 8.99-3.03 12.92 0 .33.25.39.72.13 1.05-.14.19-.37.29-.59.29Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M16.4 13.8c-.16 0-.32-.05-.46-.16-2.4-1.85-5.49-1.85-7.89 0-.33.25-.8.19-1.05-.13-.25-.33-.19-.8.13-1.05 2.95-2.28 6.77-2.28 9.72 0 .33.25.39.72.13 1.05-.13.19-.35.29-.58.29ZM14.2 16.891c-.16 0-.32-.05-.46-.16-1.06-.82-2.43-.82-3.49 0-.33.25-.8.19-1.05-.13-.25-.33-.19-.8.13-1.05a4.296 4.296 0 0 1 5.32 0c.33.25.39.72.13 1.05-.13.19-.35.29-.58.29Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M15 22.75H9c-5.43 0-7.75-2.32-7.75-7.75V9c0-5.43 2.32-7.75 7.75-7.75h6c5.43 0 7.75 2.32 7.75 7.75v6c0 5.43-2.32 7.75-7.75 7.75Zm-6-20C4.39 2.75 2.75 4.39 2.75 9v6c0 4.61 1.64 6.25 6.25 6.25h6c4.61 0 6.25-1.64 6.25-6.25V9c0-4.61-1.64-6.25-6.25-6.25H9Z",
		fill: color
	}));
};
var TwoTone$22 = function TwoTone(_ref6) {
	var color = _ref6.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M6 9.96c3.63-2.81 8.37-2.81 12 0M7.6 13.049c2.67-2.06 6.14-2.06 8.81 0M9.8 16.14c1.33-1.03 3.07-1.03 4.4 0",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M9 22h6c5 0 7-2 7-7V9c0-5-2-7-7-7H9C4 2 2 4 2 9v6c0 5 2 7 7 7Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var chooseVariant$22 = function chooseVariant(variant, color) {
	switch (variant) {
		case "Bold": return /*#__PURE__*/ import_react.createElement(Bold$22, { color });
		case "Broken": return /*#__PURE__*/ import_react.createElement(Broken$22, { color });
		case "Bulk": return /*#__PURE__*/ import_react.createElement(Bulk$22, { color });
		case "Linear": return /*#__PURE__*/ import_react.createElement(Linear$22, { color });
		case "Outline": return /*#__PURE__*/ import_react.createElement(Outline$22, { color });
		case "TwoTone": return /*#__PURE__*/ import_react.createElement(TwoTone$22, { color });
		default: return /*#__PURE__*/ import_react.createElement(Linear$22, { color });
	}
};
var WifiSquare = /*#__PURE__*/ (0, import_react.forwardRef)(function(_ref7, ref) {
	var variant = _ref7.variant, color = _ref7.color, size = _ref7.size, rest = _objectWithoutProperties(_ref7, _excluded$22);
	return /*#__PURE__*/ import_react.createElement("svg", _extends({}, rest, {
		xmlns: "http://www.w3.org/2000/svg",
		ref,
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none"
	}), chooseVariant$22(variant, color));
});
WifiSquare.propTypes = {
	variant: import_prop_types.default.oneOf([
		"Linear",
		"Bold",
		"Broken",
		"Bulk",
		"Outline",
		"TwoTone"
	]),
	color: import_prop_types.default.string,
	size: import_prop_types.default.oneOfType([import_prop_types.default.string, import_prop_types.default.number])
};
WifiSquare.defaultProps = {
	variant: "Linear",
	color: "currentColor",
	size: "24"
};
WifiSquare.displayName = "WifiSquare";
//#endregion
//#region node_modules/iconsax-react/dist/esm/Warning2.js
var _excluded$21 = [
	"variant",
	"color",
	"size"
];
var Bold$21 = function Bold(_ref) {
	var color = _ref.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "m19.51 5.85-5.94-3.43c-.97-.56-2.17-.56-3.15 0L4.49 5.85a3.15 3.15 0 0 0-1.57 2.73v6.84c0 1.12.6 2.16 1.57 2.73l5.94 3.43c.97.56 2.17.56 3.15 0l5.94-3.43a3.15 3.15 0 0 0 1.57-2.73V8.58a3.192 3.192 0 0 0-1.58-2.73Zm-8.26 1.9c0-.41.34-.75.75-.75s.75.34.75.75V13c0 .41-.34.75-.75.75s-.75-.34-.75-.75V7.75Zm1.67 8.88c-.05.12-.12.23-.21.33a.99.99 0 0 1-1.09.21c-.13-.05-.23-.12-.33-.21-.09-.1-.16-.21-.22-.33a.986.986 0 0 1-.07-.38c0-.26.1-.52.29-.71.1-.09.2-.16.33-.21.37-.16.81-.07 1.09.21.09.1.16.2.21.33.05.12.08.25.08.38s-.03.26-.08.38Z",
		fill: color
	}));
};
var Broken$21 = function Broken(_ref2) {
	var color = _ref2.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M12 7.75V13M2.92 8.58c0-1.12.6-2.16 1.57-2.73l5.94-3.43c.97-.56 2.17-.56 3.15 0l5.94 3.43c.97.56 1.57 1.6 1.57 2.73v6.84c0 1.12-.6 2.16-1.57 2.73l-5.94 3.43c-.97.56-2.17.56-3.15 0l-5.94-3.43a3.15 3.15 0 0 1-1.57-2.73v-2.76",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M12 16.2v.1",
		stroke: color,
		strokeWidth: "2",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Bulk$21 = function Bulk(_ref3) {
	var color = _ref3.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M21.08 8.58v6.84c0 1.12-.6 2.16-1.57 2.73l-5.94 3.43c-.97.56-2.17.56-3.15 0l-5.94-3.43a3.15 3.15 0 0 1-1.57-2.73V8.58c0-1.12.6-2.16 1.57-2.73l5.94-3.43c.97-.56 2.17-.56 3.15 0l5.94 3.43c.97.57 1.57 1.6 1.57 2.73Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M12 13.75c-.41 0-.75-.34-.75-.75V7.75c0-.41.34-.75.75-.75s.75.34.75.75V13c0 .41-.34.75-.75.75ZM12 17.249c-.13 0-.26-.03-.38-.08-.13-.05-.23-.12-.33-.21-.09-.1-.16-.21-.22-.33a.986.986 0 0 1-.07-.38c0-.26.1-.52.29-.71.1-.09.2-.16.33-.21.37-.16.81-.07 1.09.21.09.1.16.2.21.33.05.12.08.25.08.38s-.03.26-.08.38-.12.23-.21.33a.99.99 0 0 1-.71.29Z",
		fill: color
	}));
};
var Linear$21 = function Linear(_ref4) {
	var color = _ref4.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M12 7.75V13M21.08 8.58v6.84c0 1.12-.6 2.16-1.57 2.73l-5.94 3.43c-.97.56-2.17.56-3.15 0l-5.94-3.43a3.15 3.15 0 0 1-1.57-2.73V8.58c0-1.12.6-2.16 1.57-2.73l5.94-3.43c.97-.56 2.17-.56 3.15 0l5.94 3.43c.97.57 1.57 1.6 1.57 2.73Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M12 16.2v.1",
		stroke: color,
		strokeWidth: "2",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Outline$21 = function Outline(_ref5) {
	var color = _ref5.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M12 13.75c-.41 0-.75-.34-.75-.75V7.75c0-.41.34-.75.75-.75s.75.34.75.75V13c0 .41-.34.75-.75.75ZM12 17.25a.99.99 0 0 1-.71-.29c-.09-.1-.16-.21-.22-.33a.986.986 0 0 1-.07-.38c0-.26.11-.52.29-.71.37-.37 1.05-.37 1.42 0 .18.19.29.45.29.71 0 .13-.03.26-.08.38s-.12.23-.21.33a.99.99 0 0 1-.71.29Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M12 22.751c-.67 0-1.35-.17-1.95-.52l-5.94-3.43c-1.2-.7-1.95-1.99-1.95-3.38v-6.84c0-1.39.75-2.68 1.95-3.38l5.94-3.43c1.2-.7 2.69-.7 3.9 0l5.94 3.43c1.2.7 1.95 1.99 1.95 3.38v6.84c0 1.39-.75 2.68-1.95 3.38l-5.94 3.43c-.6.35-1.28.52-1.95.52Zm0-20c-.41 0-.83.11-1.2.32l-5.94 3.43c-.74.43-1.2 1.22-1.2 2.08v6.84c0 .85.46 1.65 1.2 2.08l5.94 3.43c.74.43 1.66.43 2.39 0l5.94-3.43c.74-.43 1.2-1.22 1.2-2.08v-6.84c0-.85-.46-1.65-1.2-2.08l-5.94-3.43c-.36-.21-.78-.32-1.19-.32Z",
		fill: color
	}));
};
var TwoTone$21 = function TwoTone(_ref6) {
	var color = _ref6.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M12 7.75V13",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M21.08 8.58v6.84c0 1.12-.6 2.16-1.57 2.73l-5.94 3.43c-.97.56-2.17.56-3.15 0l-5.94-3.43a3.15 3.15 0 0 1-1.57-2.73V8.58c0-1.12.6-2.16 1.57-2.73l5.94-3.43c.97-.56 2.17-.56 3.15 0l5.94 3.43c.97.57 1.57 1.6 1.57 2.73Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M12 16.2v.1",
		stroke: color,
		strokeWidth: "2",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var chooseVariant$21 = function chooseVariant(variant, color) {
	switch (variant) {
		case "Bold": return /*#__PURE__*/ import_react.createElement(Bold$21, { color });
		case "Broken": return /*#__PURE__*/ import_react.createElement(Broken$21, { color });
		case "Bulk": return /*#__PURE__*/ import_react.createElement(Bulk$21, { color });
		case "Linear": return /*#__PURE__*/ import_react.createElement(Linear$21, { color });
		case "Outline": return /*#__PURE__*/ import_react.createElement(Outline$21, { color });
		case "TwoTone": return /*#__PURE__*/ import_react.createElement(TwoTone$21, { color });
		default: return /*#__PURE__*/ import_react.createElement(Linear$21, { color });
	}
};
var Warning2 = /*#__PURE__*/ (0, import_react.forwardRef)(function(_ref7, ref) {
	var variant = _ref7.variant, color = _ref7.color, size = _ref7.size, rest = _objectWithoutProperties(_ref7, _excluded$21);
	return /*#__PURE__*/ import_react.createElement("svg", _extends({}, rest, {
		xmlns: "http://www.w3.org/2000/svg",
		ref,
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none"
	}), chooseVariant$21(variant, color));
});
Warning2.propTypes = {
	variant: import_prop_types.default.oneOf([
		"Linear",
		"Bold",
		"Broken",
		"Bulk",
		"Outline",
		"TwoTone"
	]),
	color: import_prop_types.default.string,
	size: import_prop_types.default.oneOfType([import_prop_types.default.string, import_prop_types.default.number])
};
Warning2.defaultProps = {
	variant: "Linear",
	color: "currentColor",
	size: "24"
};
Warning2.displayName = "Warning2";
//#endregion
//#region node_modules/iconsax-react/dist/esm/Global.js
var _excluded$20 = [
	"variant",
	"color",
	"size"
];
var Bold$20 = function Bold(_ref) {
	var color = _ref.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M7.649 20.91c-.03 0-.07.02-.1.02-1.94-.96-3.52-2.55-4.49-4.49 0-.03.02-.07.02-.1 1.22.36 2.48.63 3.73.84.22 1.26.48 2.51.84 3.73ZM20.94 16.45c-.99 1.99-2.64 3.6-4.65 4.57.38-1.27.7-2.55.91-3.84 1.26-.21 2.5-.48 3.72-.84-.01.04.02.08.02.11ZM21.02 7.71c-1.26-.38-2.53-.69-3.82-.91-.21-1.29-.52-2.57-.91-3.82 2.07.99 3.74 2.66 4.73 4.73ZM7.65 3.089c-.36 1.22-.62 2.46-.83 3.72-1.29.2-2.57.52-3.84.9.97-2.01 2.58-3.66 4.57-4.65.03 0 .07.03.1.03ZM15.492 6.59c-2.32-.26-4.66-.26-6.98 0 .25-1.37.57-2.74 1.02-4.06.02-.08.01-.14.02-.22.79-.19 1.6-.31 2.45-.31.84 0 1.66.12 2.44.31.01.08.01.14.03.22.45 1.33.77 2.69 1.02 4.06ZM6.59 15.492c-1.38-.25-2.74-.57-4.06-1.02-.08-.02-.14-.01-.22-.02-.19-.79-.31-1.6-.31-2.45 0-.84.12-1.66.31-2.44.08-.01.14-.01.22-.03 1.33-.44 2.68-.77 4.06-1.02-.25 2.32-.25 4.66 0 6.98ZM22 12.002c0 .85-.12 1.66-.31 2.45-.08.01-.14 0-.22.02-1.33.44-2.69.77-4.06 1.02.26-2.32.26-4.66 0-6.98 1.37.25 2.74.57 4.06 1.02.08.02.14.03.22.03.19.79.31 1.6.31 2.44ZM15.492 17.41c-.25 1.38-.57 2.74-1.02 4.06-.02.08-.02.14-.03.22-.78.19-1.6.31-2.44.31-.85 0-1.66-.12-2.45-.31-.01-.08 0-.14-.02-.22a29.77 29.77 0 0 1-1.02-4.06c1.16.13 2.32.22 3.49.22 1.17 0 2.34-.09 3.49-.22ZM15.763 15.763a30.035 30.035 0 0 1-7.526 0 30.039 30.039 0 0 1 0-7.526 30.039 30.039 0 0 1 7.526 0 30.035 30.035 0 0 1 0 7.526Z",
		fill: color
	}));
};
var Broken$20 = function Broken(_ref2) {
	var color = _ref2.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M7.54 12c0 3.04.49 6.08 1.46 9H8M7.998 3h1c-.49 1.46-.85 2.95-1.1 4.46M16.13 16.36c-.25 1.56-.62 3.12-1.13 4.64M15 3c.97 2.92 1.46 5.96 1.46 9",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M3 16v-1a28.424 28.424 0 0 0 18 0v1M3 9.002a28.424 28.424 0 0 1 18 0",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Bulk$20 = function Bulk(_ref3) {
	var color = _ref3.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M7.649 20.91c-.03 0-.07.02-.1.02-1.94-.96-3.52-2.55-4.49-4.49 0-.03.02-.07.02-.1 1.22.36 2.48.63 3.73.84.22 1.26.48 2.51.84 3.73ZM20.94 16.45c-.99 1.99-2.64 3.6-4.65 4.57.38-1.27.7-2.55.91-3.84 1.26-.21 2.5-.48 3.72-.84-.01.04.02.08.02.11ZM21.02 7.71c-1.26-.38-2.53-.69-3.82-.91-.21-1.29-.52-2.57-.91-3.82 2.07.99 3.74 2.66 4.73 4.73ZM7.65 3.089c-.36 1.22-.62 2.46-.83 3.72-1.29.2-2.57.52-3.84.9.97-2.01 2.58-3.66 4.57-4.65.03 0 .07.03.1.03Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M15.492 6.59c-2.32-.26-4.66-.26-6.98 0 .25-1.37.57-2.74 1.02-4.06.02-.08.01-.14.02-.22.79-.19 1.6-.31 2.45-.31.84 0 1.66.12 2.44.31.01.08.01.14.03.22.45 1.33.77 2.69 1.02 4.06ZM6.59 15.492c-1.38-.25-2.74-.57-4.06-1.02-.08-.02-.14-.01-.22-.02-.19-.79-.31-1.6-.31-2.45 0-.84.12-1.66.31-2.44.08-.01.14-.01.22-.03 1.33-.44 2.68-.77 4.06-1.02-.25 2.32-.25 4.66 0 6.98ZM22 12.002c0 .85-.12 1.66-.31 2.45-.08.01-.14 0-.22.02-1.33.44-2.69.77-4.06 1.02.26-2.32.26-4.66 0-6.98 1.37.25 2.74.57 4.06 1.02.08.02.14.03.22.03.19.79.31 1.6.31 2.44ZM15.492 17.41c-.25 1.38-.57 2.74-1.02 4.06-.02.08-.02.14-.03.22-.78.19-1.6.31-2.44.31-.85 0-1.66-.12-2.45-.31-.01-.08 0-.14-.02-.22a29.77 29.77 0 0 1-1.02-4.06c1.16.13 2.32.22 3.49.22 1.17 0 2.34-.09 3.49-.22ZM15.763 15.763a30.035 30.035 0 0 1-7.526 0 30.039 30.039 0 0 1 0-7.526 30.039 30.039 0 0 1 7.526 0 30.035 30.035 0 0 1 0 7.526Z",
		fill: color
	}));
};
var Linear$20 = function Linear(_ref4) {
	var color = _ref4.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M8 3h1a28.424 28.424 0 0 0 0 18H8M15 3a28.424 28.424 0 0 1 0 18",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M3 16v-1a28.424 28.424 0 0 0 18 0v1M3 9a28.424 28.424 0 0 1 18 0",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Outline$20 = function Outline(_ref5) {
	var color = _ref5.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M12 22.75C6.07 22.75 1.25 17.93 1.25 12S6.07 1.25 12 1.25 22.75 6.07 22.75 12 17.93 22.75 12 22.75Zm0-20C6.9 2.75 2.75 6.9 2.75 12S6.9 21.25 12 21.25s9.25-4.15 9.25-9.25S17.1 2.75 12 2.75Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M8.998 21.75h-1c-.41 0-.75-.34-.75-.75s.32-.74.73-.75a29.49 29.49 0 0 1 0-16.5.745.745 0 0 1-.73-.75c0-.41.34-.75.75-.75h1c.24 0 .47.12.61.31.14.2.18.45.1.68a27.948 27.948 0 0 0 0 17.53c.08.23.04.48-.1.68-.14.18-.37.3-.61.3ZM14.998 21.75a.745.745 0 0 1-.71-.99 27.948 27.948 0 0 0 0-17.53.749.749 0 1 1 1.42-.48 29.318 29.318 0 0 1 0 18.47c-.1.33-.4.53-.71.53Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M12 17.2c-2.79 0-5.57-.39-8.25-1.18-.01.4-.34.73-.75.73s-.75-.34-.75-.75v-1c0-.24.12-.47.31-.61.2-.14.45-.18.68-.1a27.948 27.948 0 0 0 17.53 0 .75.75 0 0 1 .68.1c.2.14.31.37.31.61v1c0 .41-.34.75-.75.75s-.74-.32-.75-.73c-2.69.79-5.47 1.18-8.26 1.18ZM21 9.75c-.08 0-.16-.01-.24-.04a27.948 27.948 0 0 0-17.53 0c-.4.13-.82-.08-.95-.47-.12-.4.09-.82.48-.95a29.318 29.318 0 0 1 18.47 0c.39.13.61.56.47.95a.73.73 0 0 1-.7.51Z",
		fill: color
	}));
};
var TwoTone$20 = function TwoTone(_ref6) {
	var color = _ref6.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		stroke: color,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeWidth: "1.5",
		d: "M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"
	}), /*#__PURE__*/ import_react.createElement("g", { opacity: ".4" }, /*#__PURE__*/ import_react.createElement("path", {
		stroke: color,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeWidth: "1.5",
		d: "M8 3h1a28.424 28.424 0 000 18H8M15 3a28.424 28.424 0 010 18"
	}), /*#__PURE__*/ import_react.createElement("path", {
		stroke: color,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeWidth: "1.5",
		d: "M3 16v-1a28.424 28.424 0 0018 0v1M3 9a28.424 28.424 0 0118 0"
	})));
};
var chooseVariant$20 = function chooseVariant(variant, color) {
	switch (variant) {
		case "Bold": return /*#__PURE__*/ import_react.createElement(Bold$20, { color });
		case "Broken": return /*#__PURE__*/ import_react.createElement(Broken$20, { color });
		case "Bulk": return /*#__PURE__*/ import_react.createElement(Bulk$20, { color });
		case "Linear": return /*#__PURE__*/ import_react.createElement(Linear$20, { color });
		case "Outline": return /*#__PURE__*/ import_react.createElement(Outline$20, { color });
		case "TwoTone": return /*#__PURE__*/ import_react.createElement(TwoTone$20, { color });
		default: return /*#__PURE__*/ import_react.createElement(Linear$20, { color });
	}
};
var Global = /*#__PURE__*/ (0, import_react.forwardRef)(function(_ref7, ref) {
	var variant = _ref7.variant, color = _ref7.color, size = _ref7.size, rest = _objectWithoutProperties(_ref7, _excluded$20);
	return /*#__PURE__*/ import_react.createElement("svg", _extends({}, rest, {
		xmlns: "http://www.w3.org/2000/svg",
		ref,
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none"
	}), chooseVariant$20(variant, color));
});
Global.propTypes = {
	variant: import_prop_types.default.oneOf([
		"Linear",
		"Bold",
		"Broken",
		"Bulk",
		"Outline",
		"TwoTone"
	]),
	color: import_prop_types.default.string,
	size: import_prop_types.default.oneOfType([import_prop_types.default.string, import_prop_types.default.number])
};
Global.defaultProps = {
	variant: "Linear",
	color: "currentColor",
	size: "24"
};
Global.displayName = "Global";
//#endregion
//#region node_modules/iconsax-react/dist/esm/Notification.js
var _excluded$19 = [
	"variant",
	"color",
	"size"
];
var Bold$19 = function Bold(_ref) {
	var color = _ref.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "m19.34 14.49-1-1.66c-.21-.37-.4-1.07-.4-1.48V8.82a5.91 5.91 0 0 0-3.37-5.33A2.926 2.926 0 0 0 11.99 2c-1.09 0-2.07.59-2.59 1.52-1.95.97-3.3 2.98-3.3 5.3v2.53c0 .41-.19 1.11-.4 1.47l-1.01 1.67c-.4.67-.49 1.41-.24 2.09.24.67.81 1.19 1.55 1.44 1.94.66 3.98.98 6.02.98 2.04 0 4.08-.32 6.02-.97.7-.23 1.24-.76 1.5-1.45s.19-1.45-.2-2.09ZM14.83 20.01A3.014 3.014 0 0 1 12 22c-.79 0-1.57-.32-2.12-.89-.32-.3-.56-.7-.7-1.11.13.02.26.03.4.05.23.03.47.06.71.08.57.05 1.15.08 1.73.08.57 0 1.14-.03 1.7-.08.21-.02.42-.03.62-.06l.49-.06Z",
		fill: color
	}));
};
var Broken$19 = function Broken(_ref2) {
	var color = _ref2.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M19 2c-1.66 0-3 1.34-3 3s1.34 3 3 3a2.996 2.996 0 0 0 2.83-3.99M2 14.97V15c0 5 2 7 7 7h6c5 0 7-2 7-7v-5M14 2H9C4 2 2 4 2 9v2",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Bulk$19 = function Bulk(_ref3) {
	var color = _ref3.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "m19.34 14.488-1-1.66c-.21-.37-.4-1.07-.4-1.48v-2.53c0-3.26-2.65-5.92-5.92-5.92S6.1 5.558 6.1 8.818v2.53c0 .41-.19 1.11-.4 1.47l-1.01 1.67c-.4.67-.49 1.41-.24 2.09.24.67.81 1.19 1.55 1.44 1.94.66 3.98.98 6.02.98 2.04 0 4.08-.32 6.02-.97.7-.23 1.24-.76 1.5-1.45s.19-1.45-.2-2.09Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M14.25 3.32c-.69-.27-1.44-.42-2.23-.42-.78 0-1.53.14-2.22.42.43-.81 1.28-1.32 2.22-1.32.95 0 1.79.51 2.23 1.32ZM14.83 20.01A3.014 3.014 0 0 1 12 22c-.79 0-1.57-.32-2.12-.89-.32-.3-.56-.7-.7-1.11.13.02.26.03.4.05.23.03.47.06.71.08.57.05 1.15.08 1.73.08.57 0 1.14-.03 1.7-.08.21-.02.42-.03.62-.06l.49-.06Z",
		fill: color
	}));
};
var Linear$19 = function Linear(_ref4) {
	var color = _ref4.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M12.02 2.91c-3.31 0-6 2.69-6 6v2.89c0 .61-.26 1.54-.57 2.06L4.3 15.77c-.71 1.18-.22 2.49 1.08 2.93 4.31 1.44 8.96 1.44 13.27 0 1.21-.4 1.74-1.83 1.08-2.93l-1.15-1.91c-.3-.52-.56-1.45-.56-2.06V8.91c0-3.3-2.7-6-6-6Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M13.87 3.2a6.754 6.754 0 0 0-3.7 0c.29-.74 1.01-1.26 1.85-1.26.84 0 1.56.52 1.85 1.26Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M15.02 19.06c0 1.65-1.35 3-3 3-.82 0-1.58-.34-2.12-.88a3.01 3.01 0 0 1-.88-2.12",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10"
	}));
};
var Outline$19 = function Outline(_ref5) {
	var color = _ref5.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M12.02 20.532c-2.33 0-4.66-.37-6.87-1.11-.84-.29-1.48-.88-1.76-1.65-.29-.77-.19-1.62.27-2.38l1.15-1.91c.24-.4.46-1.2.46-1.67v-2.89c0-3.72 3.03-6.75 6.75-6.75s6.75 3.03 6.75 6.75v2.89c0 .46.22 1.27.46 1.68l1.14 1.9c.43.72.51 1.59.22 2.38a2.72 2.72 0 0 1-1.71 1.65c-2.2.74-4.53 1.11-6.86 1.11Zm0-16.86c-2.89 0-5.25 2.35-5.25 5.25v2.89c0 .73-.3 1.81-.67 2.44l-1.15 1.91c-.22.37-.28.76-.15 1.09.12.34.42.6.83.74a20 20 0 0 0 12.79 0c.36-.12.64-.39.77-.75s.1-.75-.1-1.08l-1.15-1.91c-.38-.65-.67-1.72-.67-2.45v-2.88c0-2.9-2.35-5.25-5.25-5.25Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M13.88 3.94c-.07 0-.14-.01-.21-.03-.29-.08-.57-.14-.84-.18-.85-.11-1.67-.05-2.44.18-.28.09-.58 0-.77-.21a.742.742 0 0 1-.14-.78 2.724 2.724 0 0 1 2.55-1.74c1.14 0 2.14.68 2.55 1.74.1.27.05.57-.14.78-.15.16-.36.24-.56.24ZM12.02 22.809c-.99 0-1.95-.4-2.65-1.1-.7-.7-1.1-1.66-1.1-2.65h1.5c0 .59.24 1.17.66 1.59.42.42 1 .66 1.59.66 1.24 0 2.25-1.01 2.25-2.25h1.5c0 2.07-1.68 3.75-3.75 3.75Z",
		fill: color
	}));
};
var TwoTone$19 = function TwoTone(_ref6) {
	var color = _ref6.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M12.02 2.91c-3.31 0-6 2.69-6 6v2.89c0 .61-.26 1.54-.57 2.06L4.3 15.77c-.71 1.18-.22 2.49 1.08 2.93 4.31 1.44 8.96 1.44 13.27 0 1.21-.4 1.74-1.83 1.08-2.93l-1.15-1.91c-.3-.52-.56-1.45-.56-2.06V8.91c0-3.3-2.7-6-6-6Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M13.87 3.201a6.754 6.754 0 0 0-3.7 0c.29-.74 1.01-1.26 1.85-1.26.84 0 1.56.52 1.85 1.26Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M15.02 19.059c0 1.65-1.35 3-3 3-.82 0-1.58-.34-2.12-.88a3.01 3.01 0 0 1-.88-2.12",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10"
	}));
};
var chooseVariant$19 = function chooseVariant(variant, color) {
	switch (variant) {
		case "Bold": return /*#__PURE__*/ import_react.createElement(Bold$19, { color });
		case "Broken": return /*#__PURE__*/ import_react.createElement(Broken$19, { color });
		case "Bulk": return /*#__PURE__*/ import_react.createElement(Bulk$19, { color });
		case "Linear": return /*#__PURE__*/ import_react.createElement(Linear$19, { color });
		case "Outline": return /*#__PURE__*/ import_react.createElement(Outline$19, { color });
		case "TwoTone": return /*#__PURE__*/ import_react.createElement(TwoTone$19, { color });
		default: return /*#__PURE__*/ import_react.createElement(Linear$19, { color });
	}
};
var Notification = /*#__PURE__*/ (0, import_react.forwardRef)(function(_ref7, ref) {
	var variant = _ref7.variant, color = _ref7.color, size = _ref7.size, rest = _objectWithoutProperties(_ref7, _excluded$19);
	return /*#__PURE__*/ import_react.createElement("svg", _extends({}, rest, {
		xmlns: "http://www.w3.org/2000/svg",
		ref,
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none"
	}), chooseVariant$19(variant, color));
});
Notification.propTypes = {
	variant: import_prop_types.default.oneOf([
		"Linear",
		"Bold",
		"Broken",
		"Bulk",
		"Outline",
		"TwoTone"
	]),
	color: import_prop_types.default.string,
	size: import_prop_types.default.oneOfType([import_prop_types.default.string, import_prop_types.default.number])
};
Notification.defaultProps = {
	variant: "Linear",
	color: "currentColor",
	size: "24"
};
Notification.displayName = "Notification";
//#endregion
//#region node_modules/iconsax-react/dist/esm/Code1.js
var _excluded$18 = [
	"variant",
	"color",
	"size"
];
var Bold$18 = function Bold(_ref) {
	var color = _ref.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M16.19 2H7.81C4.17 2 2 4.17 2 7.81v8.37C2 19.83 4.17 22 7.81 22h8.37c3.64 0 5.81-2.17 5.81-5.81V7.81C22 4.17 19.83 2 16.19 2ZM9.94 13.27a7.077 7.077 0 0 1-2.72 2.4.742.742 0 0 1-1-.33.745.745 0 0 1 .34-1.01c.87-.43 1.61-1.09 2.14-1.89.18-.27.18-.61 0-.88-.54-.8-1.28-1.46-2.14-1.89a.74.74 0 0 1-.34-1.01c.18-.37.63-.52 1-.33 1.1.55 2.04 1.38 2.72 2.4.52.77.52 1.77 0 2.54ZM17 15.75h-4c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h4c.41 0 .75.34.75.75s-.34.75-.75.75Z",
		fill: color
	}));
};
var Broken$18 = function Broken(_ref2) {
	var color = _ref2.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M6.89 9c.98.49 1.82 1.23 2.43 2.15.35.52.35 1.19 0 1.71-.61.91-1.45 1.65-2.43 2.14",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M2 13.04V15c0 5 2 7 7 7h6c5 0 7-2 7-7V9c0-5-2-7-7-7H9C4 2 2 4 2 9M13 15h4",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Bulk$18 = function Bulk(_ref3) {
	var color = _ref3.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M22 8v8.19c0 3.64-2.17 5.81-5.81 5.81H7.81C4.17 22 2 19.83 2 16.19V8.01L22 8Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M9 17.75c-.11 0-.23-.03-.33-.08-.77-.39-1.43-.97-1.91-1.69-.4-.6-.4-1.37 0-1.97a4.91 4.91 0 0 1 1.91-1.68c.37-.19.82-.03 1.01.34.19.37.04.82-.34 1.01-.54.27-1 .68-1.33 1.18a.29.29 0 0 0 0 .31c.33.5.79.91 1.33 1.18.37.19.52.64.34 1.01-.14.24-.41.39-.68.39ZM15.21 17.75c-.28 0-.54-.15-.67-.41a.745.745 0 0 1 .34-1.01c.54-.27 1-.68 1.33-1.18a.29.29 0 0 0 0-.31c-.33-.5-.79-.91-1.33-1.18a.763.763 0 0 1-.34-1.01c.19-.37.64-.52 1.01-.34.77.39 1.43.97 1.91 1.69.4.6.4 1.37 0 1.97a4.91 4.91 0 0 1-1.91 1.68.66.66 0 0 1-.34.1ZM22 7.81V8L2 8.01v-.2C2 4.17 4.17 2 7.81 2h8.38C19.83 2 22 4.17 22 7.81Z",
		fill: color
	}));
};
var Linear$18 = function Linear(_ref4) {
	var color = _ref4.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M6.89 9c.98.49 1.82 1.23 2.43 2.15.35.52.35 1.19 0 1.71-.61.91-1.45 1.65-2.43 2.14M13 15h4",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M9 22h6c5 0 7-2 7-7V9c0-5-2-7-7-7H9C4 2 2 4 2 9v6c0 5 2 7 7 7Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Outline$18 = function Outline(_ref5) {
	var color = _ref5.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M9 17.75c-.11 0-.23-.03-.33-.08-.77-.39-1.43-.97-1.91-1.69-.4-.6-.4-1.37 0-1.97a4.91 4.91 0 0 1 1.91-1.68c.37-.19.82-.03 1.01.34.19.37.04.82-.34 1.01-.54.27-1 .68-1.33 1.18a.29.29 0 0 0 0 .31c.33.5.79.91 1.33 1.18.37.19.52.64.34 1.01-.14.24-.41.39-.68.39ZM15.21 17.75c-.28 0-.54-.15-.67-.41a.745.745 0 0 1 .34-1.01c.54-.27 1-.68 1.33-1.18a.29.29 0 0 0 0-.31c-.33-.5-.79-.91-1.33-1.18a.763.763 0 0 1-.34-1.01c.19-.37.64-.52 1.01-.34.77.39 1.43.97 1.91 1.69.4.6.4 1.37 0 1.97a4.91 4.91 0 0 1-1.91 1.68.66.66 0 0 1-.34.1Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M15 22.75H9c-5.43 0-7.75-2.32-7.75-7.75V9c0-5.43 2.32-7.75 7.75-7.75h6c5.43 0 7.75 2.32 7.75 7.75v6c0 5.43-2.32 7.75-7.75 7.75Zm-6-20C4.39 2.75 2.75 4.39 2.75 9v6c0 4.61 1.64 6.25 6.25 6.25h6c4.61 0 6.25-1.64 6.25-6.25V9c0-4.61-1.64-6.25-6.25-6.25H9Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M2.23 8.76a.749.749 0 1 1 0-1.5l19.22-.01a.749.749 0 1 1 0 1.5l-19.22.01Z",
		fill: color
	}));
};
var TwoTone$18 = function TwoTone(_ref6) {
	var color = _ref6.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M6.89 9c.98.49 1.82 1.23 2.43 2.15.35.52.35 1.19 0 1.71-.61.91-1.45 1.65-2.43 2.14M13 15h4",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M9 22h6c5 0 7-2 7-7V9c0-5-2-7-7-7H9C4 2 2 4 2 9v6c0 5 2 7 7 7Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var chooseVariant$18 = function chooseVariant(variant, color) {
	switch (variant) {
		case "Bold": return /*#__PURE__*/ import_react.createElement(Bold$18, { color });
		case "Broken": return /*#__PURE__*/ import_react.createElement(Broken$18, { color });
		case "Bulk": return /*#__PURE__*/ import_react.createElement(Bulk$18, { color });
		case "Linear": return /*#__PURE__*/ import_react.createElement(Linear$18, { color });
		case "Outline": return /*#__PURE__*/ import_react.createElement(Outline$18, { color });
		case "TwoTone": return /*#__PURE__*/ import_react.createElement(TwoTone$18, { color });
		default: return /*#__PURE__*/ import_react.createElement(Linear$18, { color });
	}
};
var Code1 = /*#__PURE__*/ (0, import_react.forwardRef)(function(_ref7, ref) {
	var variant = _ref7.variant, color = _ref7.color, size = _ref7.size, rest = _objectWithoutProperties(_ref7, _excluded$18);
	return /*#__PURE__*/ import_react.createElement("svg", _extends({}, rest, {
		xmlns: "http://www.w3.org/2000/svg",
		ref,
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none"
	}), chooseVariant$18(variant, color));
});
Code1.propTypes = {
	variant: import_prop_types.default.oneOf([
		"Linear",
		"Bold",
		"Broken",
		"Bulk",
		"Outline",
		"TwoTone"
	]),
	color: import_prop_types.default.string,
	size: import_prop_types.default.oneOfType([import_prop_types.default.string, import_prop_types.default.number])
};
Code1.defaultProps = {
	variant: "Linear",
	color: "currentColor",
	size: "24"
};
Code1.displayName = "Code1";
//#endregion
//#region node_modules/iconsax-react/dist/esm/Award.js
var _excluded$17 = [
	"variant",
	"color",
	"size"
];
var Bold$17 = function Bold(_ref) {
	var color = _ref.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M17.811 5.49v.74l-3.54-2.05c-1.34-.77-3.21-.77-4.54 0l-3.54 2.06v-.75c0-2.25 1.23-3.49 3.48-3.49h4.66c2.25 0 3.48 1.24 3.48 3.49Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "m17.84 7.968-.14-.07-1.36-.78-2.82-1.63c-.86-.5-2.18-.5-3.04 0l-2.82 1.62-1.36.8-.18.09c-1.75 1.18-1.87 1.4-1.87 3.29v4.52c0 1.89.12 2.11 1.91 3.32l4.32 2.49c.43.26.97.37 1.52.37.54 0 1.09-.12 1.52-.37l4.36-2.52c1.76-1.18 1.87-1.39 1.87-3.29v-4.52c0-1.89-.12-2.11-1.91-3.32Zm-3.05 5.53-.61.75c-.1.11-.17.32-.16.47l.06.96c.04.59-.38.89-.93.68l-.89-.36a.886.886 0 0 0-.51 0l-.89.35c-.55.22-.97-.09-.93-.68l.06-.96a.724.724 0 0 0-.16-.47l-.62-.74c-.38-.45-.21-.95.36-1.1l.93-.24c.15-.04.32-.18.4-.3l.52-.8c.32-.5.83-.5 1.16 0l.52.8c.08.13.26.26.4.3l.93.24c.57.15.74.65.36 1.1Z",
		fill: color
	}));
};
var Broken$17 = function Broken(_ref2) {
	var color = _ref2.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M18.022 18.96c1.72-1.16 1.72-1.16 1.72-2.98v-4.97c0-1.82 0-1.82-1.72-2.98l-4.73-2.73c-.71-.41-1.87-.41-2.58 0l-4.73 2.74c-1.72 1.16-1.72 1.16-1.72 2.98v4.97c0 1.82 0 1.82 1.72 2.98l4.73 2.73c.71.41 1.87.41 2.58 0l1.52-.88",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M17.5 7.63V5c0-2-1-3-3-3h-5c-2 0-3 1-3 3v2.56M12.28 16.422a.863.863 0 0 0-.55 0l-.98.39c-.6.24-1.06-.1-1.02-.74l.06-1.05c.01-.16-.07-.4-.17-.52l-.67-.81c-.41-.5-.24-1.04.39-1.2l1.02-.26c.16-.04.36-.19.44-.32l.57-.89c.35-.55.92-.55 1.27 0l.57.89c.09.14.29.28.44.32l1.02.26c.63.16.8.7.39 1.2l-.67.81c-.1.13-.18.36-.17.52",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Bulk$17 = function Bulk(_ref3) {
	var color = _ref3.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "m17.952 7.712-.14-.08-1.39-.8-2.87-1.66c-.88-.51-2.22-.51-3.1 0l-2.87 1.66-1.39.81-.18.1c-1.79 1.2-1.91 1.42-1.91 3.35v4.61c0 1.93.12 2.15 1.95 3.38l4.4 2.54c.44.26.99.38 1.55.38.55 0 1.11-.12 1.55-.38l4.44-2.57c1.79-1.2 1.91-1.42 1.91-3.35v-4.61c0-1.93-.12-2.15-1.95-3.38Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "m6.191 7.64 1.39-.81 2.74-1.58.13-.08c.88-.51 2.22-.51 3.1 0l.13.08 2.74 1.58 1.39.8V5.49c0-2.25-1.24-3.49-3.49-3.49h-4.65c-2.25 0-3.48 1.24-3.48 3.49v2.15ZM14.84 13.341l-.62.76c-.1.11-.17.33-.16.48l.06.98c.04.6-.39.91-.95.69l-.91-.36a.92.92 0 0 0-.52 0l-.91.36c-.56.22-.99-.09-.95-.69l.06-.98a.751.751 0 0 0-.16-.48l-.62-.76c-.39-.46-.22-.97.36-1.12l.95-.24c.15-.04.33-.18.41-.31l.53-.82c.33-.51.85-.51 1.18 0l.53.82c.08.13.26.27.41.31l.95.24c.58.15.75.66.36 1.12Z",
		fill: color
	}));
};
var Linear$17 = function Linear(_ref4) {
	var color = _ref4.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M4.26 11.02v4.97c0 1.82 0 1.82 1.72 2.98l4.73 2.73c.71.41 1.87.41 2.58 0l4.73-2.73c1.72-1.16 1.72-1.16 1.72-2.98v-4.97c0-1.82 0-1.82-1.72-2.98l-4.73-2.73c-.71-.41-1.87-.41-2.58 0L5.98 8.04C4.26 9.2 4.26 9.2 4.26 11.02Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M17.5 7.63V5c0-2-1-3-3-3h-5c-2 0-3 1-3 3v2.56M12.63 10.99l.57.89c.09.14.29.28.44.32l1.02.26c.63.16.8.7.39 1.2l-.67.81c-.1.13-.18.36-.17.52l.06 1.05c.04.65-.42.98-1.02.74l-.98-.39a.863.863 0 0 0-.55 0l-.98.39c-.6.24-1.06-.1-1.02-.74l.06-1.05c.01-.16-.07-.4-.17-.52l-.67-.81c-.41-.5-.24-1.04.39-1.2l1.02-.26c.16-.04.36-.19.44-.32l.57-.89c.36-.54.92-.54 1.27 0Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Outline$17 = function Outline(_ref5) {
	var color = _ref5.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M12.002 22.749c-.6 0-1.19-.14-1.67-.41l-4.73-2.73c-1.96-1.32-2.09-1.56-2.09-3.63v-4.96c0-2.07.13-2.31 2.05-3.6l4.78-2.76c.95-.55 2.38-.55 3.33 0l4.73 2.73c1.96 1.32 2.09 1.56 2.09 3.63v4.96c0 2.07-.13 2.31-2.05 3.6l-4.78 2.76c-.47.28-1.07.41-1.66.41Zm0-17c-.34 0-.68.07-.92.21l-4.73 2.73c-1.34.91-1.34.91-1.34 2.33v4.96c0 1.42 0 1.42 1.39 2.36l4.69 2.7c.48.28 1.35.28 1.83 0l4.73-2.73c1.34-.91 1.34-.91 1.34-2.33v-4.96c0-1.42 0-1.42-1.39-2.36l-4.69-2.7c-.23-.14-.57-.21-.91-.21Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M17.5 8.38c-.41 0-.75-.34-.75-.75V5c0-1.58-.67-2.25-2.25-2.25h-5c-1.58 0-2.25.67-2.25 2.25v2.56a.749.749 0 1 1-1.5 0V5c0-2.42 1.33-3.75 3.75-3.75h5c2.42 0 3.75 1.33 3.75 3.75v2.63c0 .41-.34.75-.75.75ZM13.628 17.631c-.21 0-.43-.04-.65-.13l-.98-.38-.98.39c-.53.21-1.07.16-1.47-.13-.4-.29-.61-.79-.58-1.36l.06-1.05-.67-.81c-.36-.45-.48-.97-.32-1.45.15-.47.56-.83 1.11-.97l1.02-.26.57-.89c.61-.96 1.92-.96 2.53 0l.57.89 1.02.26c.55.14.96.5 1.11.97.15.47.03 1-.33 1.44l-.67.81.06 1.05c.03.57-.18 1.06-.58 1.36-.24.17-.52.26-.82.26Zm-4.11-4.43.67.81c.23.27.36.7.34 1.05l-.06 1.05.98-.39a1.6 1.6 0 0 1 1.1 0l.98.39-.06-1.05c-.02-.35.11-.77.34-1.05l.67-.81-1.02-.26c-.34-.09-.7-.35-.89-.64l-.56-.88-.57.88c-.19.3-.55.56-.89.65l-1.03.25Z",
		fill: color
	}));
};
var TwoTone$17 = function TwoTone(_ref6) {
	var color = _ref6.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M4.262 11.021v4.97c0 1.82 0 1.82 1.72 2.98l4.73 2.73c.71.41 1.87.41 2.58 0l4.73-2.73c1.72-1.16 1.72-1.16 1.72-2.98v-4.97c0-1.82 0-1.82-1.72-2.98l-4.73-2.73c-.71-.41-1.87-.41-2.58 0l-4.73 2.73c-1.72 1.16-1.72 1.16-1.72 2.98Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M17.5 7.63V5c0-2-1-3-3-3h-5c-2 0-3 1-3 3v2.56M12.632 10.99l.57.89c.09.14.29.28.44.32l1.02.26c.63.16.8.7.39 1.2l-.67.81c-.1.13-.18.36-.17.52l.06 1.05c.04.65-.42.98-1.02.74l-.98-.39a.863.863 0 0 0-.55 0l-.98.39c-.6.24-1.06-.1-1.02-.74l.06-1.05c.01-.16-.07-.4-.17-.52l-.67-.81c-.41-.5-.24-1.04.39-1.2l1.02-.26c.16-.04.36-.19.44-.32l.57-.89c.36-.54.92-.54 1.27 0Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var chooseVariant$17 = function chooseVariant(variant, color) {
	switch (variant) {
		case "Bold": return /*#__PURE__*/ import_react.createElement(Bold$17, { color });
		case "Broken": return /*#__PURE__*/ import_react.createElement(Broken$17, { color });
		case "Bulk": return /*#__PURE__*/ import_react.createElement(Bulk$17, { color });
		case "Linear": return /*#__PURE__*/ import_react.createElement(Linear$17, { color });
		case "Outline": return /*#__PURE__*/ import_react.createElement(Outline$17, { color });
		case "TwoTone": return /*#__PURE__*/ import_react.createElement(TwoTone$17, { color });
		default: return /*#__PURE__*/ import_react.createElement(Linear$17, { color });
	}
};
var Award = /*#__PURE__*/ (0, import_react.forwardRef)(function(_ref7, ref) {
	var variant = _ref7.variant, color = _ref7.color, size = _ref7.size, rest = _objectWithoutProperties(_ref7, _excluded$17);
	return /*#__PURE__*/ import_react.createElement("svg", _extends({}, rest, {
		xmlns: "http://www.w3.org/2000/svg",
		ref,
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none"
	}), chooseVariant$17(variant, color));
});
Award.propTypes = {
	variant: import_prop_types.default.oneOf([
		"Linear",
		"Bold",
		"Broken",
		"Bulk",
		"Outline",
		"TwoTone"
	]),
	color: import_prop_types.default.string,
	size: import_prop_types.default.oneOfType([import_prop_types.default.string, import_prop_types.default.number])
};
Award.defaultProps = {
	variant: "Linear",
	color: "currentColor",
	size: "24"
};
Award.displayName = "Award";
//#endregion
//#region node_modules/iconsax-react/dist/esm/Lock.js
var _excluded$16 = [
	"variant",
	"color",
	"size"
];
var Bold$16 = function Bold(_ref) {
	var color = _ref.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M12.001 17.35a1.63 1.63 0 1 0 0-3.26 1.63 1.63 0 0 0 0 3.26Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M18.28 9.53V8.28C18.28 5.58 17.63 2 12 2S5.72 5.58 5.72 8.28v1.25C2.92 9.88 2 11.3 2 14.79v1.86C2 20.75 3.25 22 7.35 22h9.3c4.1 0 5.35-1.25 5.35-5.35v-1.86c0-3.49-.92-4.91-3.72-5.26ZM12 18.74c-1.67 0-3.02-1.36-3.02-3.02 0-1.67 1.36-3.02 3.02-3.02a3.03 3.03 0 0 1 3.02 3.02c0 1.67-1.35 3.02-3.02 3.02Zm-4.65-9.3h-.23V8.28c0-2.93.83-4.88 4.88-4.88s4.88 1.95 4.88 4.88v1.17H7.35v-.01Z",
		fill: color
	}));
};
var Broken$16 = function Broken(_ref2) {
	var color = _ref2.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M6 10V8c0-3.31 1-6 6-6s6 2.69 6 6v2M22 17v-2c0-4-1-5-5-5H7c-4 0-5 1-5 5v2c0 4 1 5 5 5h10c1.76 0 2.94-.19 3.71-.75",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M15.995 16h.008M11.995 16h.009M7.995 16h.008",
		stroke: color,
		strokeWidth: "2",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Bulk$16 = function Bulk(_ref3) {
	var color = _ref3.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M18.75 8v2.1c-.44-.06-.94-.09-1.5-.1V8c0-3.15-.89-5.25-5.25-5.25S6.75 4.85 6.75 8v2c-.56.01-1.06.04-1.5.1V8c0-2.9.7-6.75 6.75-6.75S18.75 5.1 18.75 8Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M22 15v2c0 4-1 5-5 5H7c-4 0-5-1-5-5v-2c0-3.34.7-4.59 3.25-4.9.44-.06.94-.09 1.5-.1h10.5c.56.01 1.06.04 1.5.1C21.3 10.41 22 11.66 22 15Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M8 16.999c-.13 0-.26-.03-.38-.08-.13-.05-.23-.12-.33-.21-.18-.19-.29-.45-.29-.71 0-.13.03-.26.08-.38s.12-.23.21-.33c.1-.09.2-.16.33-.21.37-.16.81-.07 1.09.21.09.1.16.21.21.33.05.12.08.25.08.38 0 .26-.11.52-.29.71-.19.18-.45.29-.71.29ZM12 17c-.27 0-.52-.11-.71-.29-.09-.1-.16-.21-.21-.33A.995.995 0 0 1 11 16c0-.27.11-.52.29-.71.37-.37 1.04-.37 1.42 0 .18.19.29.44.29.71 0 .13-.03.26-.08.38s-.12.23-.21.33c-.19.18-.45.29-.71.29ZM16 17c-.26 0-.52-.11-.71-.29-.18-.19-.29-.44-.29-.71 0-.27.11-.52.29-.71.38-.37 1.05-.37 1.42 0 .04.05.08.1.12.16.04.05.07.11.09.17.03.06.05.12.06.18.01.07.02.14.02.2 0 .26-.11.52-.29.71-.19.18-.45.29-.71.29Z",
		fill: color
	}));
};
var Linear$16 = function Linear(_ref4) {
	var color = _ref4.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M6 10V8c0-3.31 1-6 6-6s6 2.69 6 6v2M17 22H7c-4 0-5-1-5-5v-2c0-4 1-5 5-5h10c4 0 5 1 5 5v2c0 4-1 5-5 5Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M15.996 16h.01M11.995 16h.01M7.995 16h.008",
		stroke: color,
		strokeWidth: "2",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Outline$16 = function Outline(_ref5) {
	var color = _ref5.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M18 10.75c-.41 0-.75-.34-.75-.75V8c0-3.15-.89-5.25-5.25-5.25S6.75 4.85 6.75 8v2c0 .41-.34.75-.75.75s-.75-.34-.75-.75V8c0-2.9.7-6.75 6.75-6.75S18.75 5.1 18.75 8v2c0 .41-.34.75-.75.75ZM12 19.25c-1.79 0-3.25-1.46-3.25-3.25s1.46-3.25 3.25-3.25 3.25 1.46 3.25 3.25-1.46 3.25-3.25 3.25Zm0-5c-.96 0-1.75.79-1.75 1.75s.79 1.75 1.75 1.75 1.75-.79 1.75-1.75-.79-1.75-1.75-1.75Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M17 22.75H7c-4.41 0-5.75-1.34-5.75-5.75v-2c0-4.41 1.34-5.75 5.75-5.75h10c4.41 0 5.75 1.34 5.75 5.75v2c0 4.41-1.34 5.75-5.75 5.75Zm-10-12c-3.58 0-4.25.68-4.25 4.25v2c0 3.57.67 4.25 4.25 4.25h10c3.58 0 4.25-.68 4.25-4.25v-2c0-3.57-.67-4.25-4.25-4.25H7Z",
		fill: color
	}));
};
var TwoTone$16 = function TwoTone(_ref6) {
	var color = _ref6.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M6 10V8c0-3.31 1-6 6-6s6 2.69 6 6v2",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M17 22H7c-4 0-5-1-5-5v-2c0-4 1-5 5-5h10c4 0 5 1 5 5v2c0 4-1 5-5 5Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M15.995 16h.008M11.995 16h.009M7.995 16h.008",
		stroke: color,
		strokeWidth: "2",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var chooseVariant$16 = function chooseVariant(variant, color) {
	switch (variant) {
		case "Bold": return /*#__PURE__*/ import_react.createElement(Bold$16, { color });
		case "Broken": return /*#__PURE__*/ import_react.createElement(Broken$16, { color });
		case "Bulk": return /*#__PURE__*/ import_react.createElement(Bulk$16, { color });
		case "Linear": return /*#__PURE__*/ import_react.createElement(Linear$16, { color });
		case "Outline": return /*#__PURE__*/ import_react.createElement(Outline$16, { color });
		case "TwoTone": return /*#__PURE__*/ import_react.createElement(TwoTone$16, { color });
		default: return /*#__PURE__*/ import_react.createElement(Linear$16, { color });
	}
};
var Lock = /*#__PURE__*/ (0, import_react.forwardRef)(function(_ref7, ref) {
	var variant = _ref7.variant, color = _ref7.color, size = _ref7.size, rest = _objectWithoutProperties(_ref7, _excluded$16);
	return /*#__PURE__*/ import_react.createElement("svg", _extends({}, rest, {
		xmlns: "http://www.w3.org/2000/svg",
		ref,
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none"
	}), chooseVariant$16(variant, color));
});
Lock.propTypes = {
	variant: import_prop_types.default.oneOf([
		"Linear",
		"Bold",
		"Broken",
		"Bulk",
		"Outline",
		"TwoTone"
	]),
	color: import_prop_types.default.string,
	size: import_prop_types.default.oneOfType([import_prop_types.default.string, import_prop_types.default.number])
};
Lock.defaultProps = {
	variant: "Linear",
	color: "currentColor",
	size: "24"
};
Lock.displayName = "Lock";
//#endregion
//#region node_modules/iconsax-react/dist/esm/ShieldCross.js
var _excluded$15 = [
	"variant",
	"color",
	"size"
];
var Bold$15 = function Bold(_ref) {
	var color = _ref.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "m18.54 4.12-5.5-2.06c-.57-.21-1.5-.21-2.07 0l-5.5 2.06c-1.06.4-1.92 1.64-1.92 2.77v8.1c0 .81.53 1.88 1.18 2.36l5.5 4.11c.97.73 2.56.73 3.53 0l5.5-4.11c.65-.49 1.18-1.55 1.18-2.36v-8.1c.01-1.13-.85-2.37-1.9-2.77Zm-3.86 9.85c-.15.15-.34.22-.53.22s-.38-.07-.53-.22l-1.59-1.59-1.64 1.64c-.15.15-.34.22-.53.22s-.38-.07-.53-.22a.754.754 0 0 1 0-1.06l1.64-1.64-1.6-1.6a.754.754 0 0 1 0-1.06c.29-.29.77-.29 1.06 0l1.59 1.59 1.55-1.55c.29-.29.77-.29 1.06 0 .29.29.29.77 0 1.06l-1.55 1.55 1.59 1.59c.3.3.3.77.01 1.07Z",
		fill: color
	}));
};
var Broken$15 = function Broken(_ref2) {
	var color = _ref2.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "m14.148 13.441-4.25-4.25M14.102 9.238l-4.25 4.25",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M20.59 7.119c0-1.23-.94-2.59-2.09-3.02l-4.99-1.87c-.83-.31-2.19-.31-3.02 0L5.5 4.109c-1.15.43-2.09 1.79-2.09 3.01v7.43c0 1.18.78 2.73 1.73 3.44l4.3 3.21c1.41 1.06 3.73 1.06 5.14 0l4.3-3.21c.95-.71 1.73-2.26 1.73-3.44v-3.52",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Bulk$15 = function Bulk(_ref3) {
	var color = _ref3.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "m10.96 2.059-5.5 2.06c-1.05.4-1.91 1.64-1.91 2.77v8.1c0 .81.53 1.88 1.18 2.36l5.5 4.11c.97.73 2.56.73 3.53 0l5.5-4.11c.65-.49 1.18-1.55 1.18-2.36v-8.1c0-1.12-.86-2.37-1.91-2.76l-5.5-2.06c-.56-.22-1.5-.22-2.07-.01Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "m14.68 12.91-1.59-1.59 1.55-1.55c.29-.29.29-.77 0-1.06a.754.754 0 0 0-1.06 0l-1.55 1.55-1.59-1.59a.755.755 0 0 0-1.06 0c-.29.29-.29.77 0 1.06l1.59 1.59-1.64 1.64c-.29.29-.29.77 0 1.06.15.15.34.22.53.22s.38-.07.53-.22l1.64-1.64 1.59 1.59c.15.15.34.22.53.22s.38-.07.53-.22c.29-.3.29-.77 0-1.06Z",
		fill: color
	}));
};
var Linear$15 = function Linear(_ref4) {
	var color = _ref4.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M10.49 2.23 5.5 4.11c-1.15.43-2.09 1.79-2.09 3.01v7.43c0 1.18.78 2.73 1.73 3.44l4.3 3.21c1.41 1.06 3.73 1.06 5.14 0l4.3-3.21c.95-.71 1.73-2.26 1.73-3.44V7.12c0-1.23-.94-2.59-2.09-3.02l-4.99-1.87c-.85-.31-2.21-.31-3.04 0Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M14.15 13.44 9.9 9.19M14.1 9.24l-4.25 4.25",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Outline$15 = function Outline(_ref5) {
	var color = _ref5.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M11.998 22.761c-1.09 0-2.17-.32-3.02-.95l-4.3-3.21c-1.14-.85-2.03-2.63-2.03-4.04v-7.44c0-1.54 1.13-3.18 2.58-3.72l4.99-1.87c.99-.37 2.55-.37 3.54 0l4.99 1.87c1.45.54 2.58 2.18 2.58 3.72v7.43c0 1.42-.89 3.19-2.03 4.04l-4.3 3.21c-.83.64-1.91.96-3 .96Zm-1.25-19.82-4.99 1.87c-.85.32-1.6 1.4-1.6 2.32v7.43c0 .95.67 2.28 1.42 2.84l4.3 3.21c1.15.86 3.09.86 4.25 0l4.3-3.21c.76-.57 1.42-1.89 1.42-2.84v-7.44c0-.91-.75-1.99-1.6-2.32l-4.99-1.87c-.68-.24-1.84-.24-2.51.01Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M14.15 14.189c-.19 0-.38-.07-.53-.22l-4.25-4.25a.754.754 0 0 1 0-1.06c.29-.29.77-.29 1.06 0l4.25 4.25c.29.29.29.77 0 1.06-.15.14-.34.22-.53.22Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M9.85 14.232c-.19 0-.38-.07-.53-.22a.754.754 0 0 1 0-1.06l4.25-4.25c.29-.29.77-.29 1.06 0 .29.29.29.77 0 1.06l-4.25 4.25c-.14.15-.34.22-.53.22Z",
		fill: color
	}));
};
var TwoTone$15 = function TwoTone(_ref6) {
	var color = _ref6.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M10.49 2.229 5.5 4.109c-1.15.43-2.09 1.79-2.09 3.01v7.43c0 1.18.78 2.73 1.73 3.44l4.3 3.21c1.41 1.06 3.73 1.06 5.14 0l4.3-3.21c.95-.71 1.73-2.26 1.73-3.44v-7.43c0-1.23-.94-2.59-2.09-3.02l-4.99-1.87c-.85-.31-2.21-.31-3.04 0Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("g", {
		opacity: ".4",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}, /*#__PURE__*/ import_react.createElement("path", { d: "m14.152 13.441-4.25-4.25M14.102 9.242l-4.25 4.25" })));
};
var chooseVariant$15 = function chooseVariant(variant, color) {
	switch (variant) {
		case "Bold": return /*#__PURE__*/ import_react.createElement(Bold$15, { color });
		case "Broken": return /*#__PURE__*/ import_react.createElement(Broken$15, { color });
		case "Bulk": return /*#__PURE__*/ import_react.createElement(Bulk$15, { color });
		case "Linear": return /*#__PURE__*/ import_react.createElement(Linear$15, { color });
		case "Outline": return /*#__PURE__*/ import_react.createElement(Outline$15, { color });
		case "TwoTone": return /*#__PURE__*/ import_react.createElement(TwoTone$15, { color });
		default: return /*#__PURE__*/ import_react.createElement(Linear$15, { color });
	}
};
var ShieldCross = /*#__PURE__*/ (0, import_react.forwardRef)(function(_ref7, ref) {
	var variant = _ref7.variant, color = _ref7.color, size = _ref7.size, rest = _objectWithoutProperties(_ref7, _excluded$15);
	return /*#__PURE__*/ import_react.createElement("svg", _extends({}, rest, {
		xmlns: "http://www.w3.org/2000/svg",
		ref,
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none"
	}), chooseVariant$15(variant, color));
});
ShieldCross.propTypes = {
	variant: import_prop_types.default.oneOf([
		"Linear",
		"Bold",
		"Broken",
		"Bulk",
		"Outline",
		"TwoTone"
	]),
	color: import_prop_types.default.string,
	size: import_prop_types.default.oneOfType([import_prop_types.default.string, import_prop_types.default.number])
};
ShieldCross.defaultProps = {
	variant: "Linear",
	color: "currentColor",
	size: "24"
};
ShieldCross.displayName = "ShieldCross";
//#endregion
//#region node_modules/iconsax-react/dist/esm/Shield.js
var _excluded$14 = [
	"variant",
	"color",
	"size"
];
var Bold$14 = function Bold(_ref) {
	var color = _ref.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M20.41 6.961v1.83c0 .64-.3 1.24-.82 1.61l-11 8.06c-.71.52-1.68.52-2.38-.01l-1.44-1.08c-.65-.49-1.18-1.55-1.18-2.36v-8.05c0-1.12.86-2.36 1.91-2.75l5.47-2.05c.57-.21 1.49-.21 2.06 0l5.47 2.05c1.05.39 1.91 1.63 1.91 2.75ZM18.822 12.341c.66-.48 1.59-.01 1.59.81v1.88c0 .81-.53 1.86-1.18 2.35l-5.47 4.09c-.48.35-1.12.53-1.76.53-.64 0-1.28-.18-1.76-.54l-.83-.62a.997.997 0 0 1 .01-1.61l9.4-6.89Z",
		fill: color
	}));
};
var Broken$14 = function Broken(_ref2) {
	var color = _ref2.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M20.59 7.119c0-1.23-.94-2.59-2.09-3.02l-4.99-1.87c-.83-.31-2.19-.31-3.02 0L5.5 4.109c-1.15.43-2.09 1.79-2.09 3.01v7.43c0 1.18.78 2.73 1.73 3.44l4.3 3.21c1.41 1.06 3.73 1.06 5.14 0l4.3-3.21c.95-.71 1.73-2.26 1.73-3.44v-3.52",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Bulk$14 = function Bulk(_ref3) {
	var color = _ref3.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M20.41 6.961v2.84L7.4 19.341l-2.63-1.97c-.65-.49-1.18-1.54-1.18-2.35v-8.06c0-1.12.86-2.36 1.91-2.75l5.47-2.05c.57-.21 1.49-.21 2.06 0l5.47 2.05c1.05.39 1.91 1.63 1.91 2.75Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M20.41 11.172v3.85c0 .81-.53 1.86-1.18 2.35l-5.47 4.09c-.48.36-1.12.54-1.76.54-.64 0-1.28-.18-1.76-.54l-1.92-1.43 12.09-8.86Z",
		fill: color
	}));
};
var Linear$14 = function Linear(_ref4) {
	var color = _ref4.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M10.49 2.23 5.5 4.11c-1.15.43-2.09 1.79-2.09 3.01v7.43c0 1.18.78 2.73 1.73 3.44l4.3 3.21c1.41 1.06 3.73 1.06 5.14 0l4.3-3.21c.95-.71 1.73-2.26 1.73-3.44V7.12c0-1.23-.94-2.59-2.09-3.02l-4.99-1.87c-.85-.31-2.21-.31-3.04 0Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Outline$14 = function Outline(_ref5) {
	var color = _ref5.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M11.998 22.761c-1.09 0-2.17-.32-3.02-.95l-4.3-3.21c-1.14-.85-2.03-2.63-2.03-4.04v-7.44c0-1.54 1.13-3.18 2.58-3.72l4.99-1.87c.99-.37 2.55-.37 3.54 0l4.99 1.87c1.45.54 2.58 2.18 2.58 3.72v7.43c0 1.42-.89 3.19-2.03 4.04l-4.3 3.21c-.83.64-1.91.96-3 .96Zm-1.25-19.82-4.99 1.87c-.85.32-1.6 1.4-1.6 2.32v7.43c0 .95.67 2.28 1.42 2.84l4.3 3.21c1.15.86 3.09.86 4.25 0l4.3-3.21c.76-.57 1.42-1.89 1.42-2.84v-7.44c0-.91-.75-1.99-1.6-2.32l-4.99-1.87c-.68-.24-1.84-.24-2.51.01Z",
		fill: color
	}));
};
var TwoTone$14 = function TwoTone(_ref6) {
	var color = _ref6.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M10.49 2.229 5.5 4.109c-1.15.43-2.09 1.79-2.09 3.01v7.43c0 1.18.78 2.73 1.73 3.44l4.3 3.21c1.41 1.06 3.73 1.06 5.14 0l4.3-3.21c.95-.71 1.73-2.26 1.73-3.44v-7.43c0-1.23-.94-2.59-2.09-3.02l-4.99-1.87c-.85-.31-2.21-.31-3.04 0Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var chooseVariant$14 = function chooseVariant(variant, color) {
	switch (variant) {
		case "Bold": return /*#__PURE__*/ import_react.createElement(Bold$14, { color });
		case "Broken": return /*#__PURE__*/ import_react.createElement(Broken$14, { color });
		case "Bulk": return /*#__PURE__*/ import_react.createElement(Bulk$14, { color });
		case "Linear": return /*#__PURE__*/ import_react.createElement(Linear$14, { color });
		case "Outline": return /*#__PURE__*/ import_react.createElement(Outline$14, { color });
		case "TwoTone": return /*#__PURE__*/ import_react.createElement(TwoTone$14, { color });
		default: return /*#__PURE__*/ import_react.createElement(Linear$14, { color });
	}
};
var Shield = /*#__PURE__*/ (0, import_react.forwardRef)(function(_ref7, ref) {
	var variant = _ref7.variant, color = _ref7.color, size = _ref7.size, rest = _objectWithoutProperties(_ref7, _excluded$14);
	return /*#__PURE__*/ import_react.createElement("svg", _extends({}, rest, {
		xmlns: "http://www.w3.org/2000/svg",
		ref,
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none"
	}), chooseVariant$14(variant, color));
});
Shield.propTypes = {
	variant: import_prop_types.default.oneOf([
		"Linear",
		"Bold",
		"Broken",
		"Bulk",
		"Outline",
		"TwoTone"
	]),
	color: import_prop_types.default.string,
	size: import_prop_types.default.oneOfType([import_prop_types.default.string, import_prop_types.default.number])
};
Shield.defaultProps = {
	variant: "Linear",
	color: "currentColor",
	size: "24"
};
Shield.displayName = "Shield";
//#endregion
//#region node_modules/iconsax-react/dist/esm/ShieldTick.js
var _excluded$13 = [
	"variant",
	"color",
	"size"
];
var Bold$13 = function Bold(_ref) {
	var color = _ref.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "m18.54 4.12-5.5-2.06c-.57-.21-1.5-.21-2.07 0l-5.5 2.06c-1.06.4-1.92 1.64-1.92 2.77v8.1c0 .81.53 1.88 1.18 2.36l5.5 4.11c.97.73 2.56.73 3.53 0l5.5-4.11c.65-.49 1.18-1.55 1.18-2.36v-8.1c.01-1.13-.85-2.37-1.9-2.77Zm-3.06 5.6-4.3 4.3c-.15.15-.34.22-.53.22s-.38-.07-.53-.22l-1.6-1.62a.754.754 0 0 1 0-1.06c.29-.29.77-.29 1.06 0l1.08 1.08 3.77-3.77c.29-.29.77-.29 1.06 0 .29.29.29.78-.01 1.07Z",
		fill: color
	}));
};
var Broken$13 = function Broken(_ref2) {
	var color = _ref2.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "m9.05 11.87 1.61 1.61 4.3-4.3",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M20.59 7.119c0-1.23-.94-2.59-2.09-3.02l-4.99-1.87c-.83-.31-2.19-.31-3.02 0L5.5 4.109c-1.15.43-2.09 1.79-2.09 3.01v7.43c0 1.18.78 2.73 1.73 3.44l4.3 3.21c1.41 1.06 3.73 1.06 5.14 0l4.3-3.21c.95-.71 1.73-2.26 1.73-3.44v-3.52",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Bulk$13 = function Bulk(_ref3) {
	var color = _ref3.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "m10.96 2.059-5.5 2.06c-1.05.4-1.91 1.64-1.91 2.77v8.1c0 .81.53 1.88 1.18 2.36l5.5 4.11c.97.73 2.56.73 3.53 0l5.5-4.11c.65-.49 1.18-1.55 1.18-2.36v-8.1c0-1.12-.86-2.37-1.91-2.76l-5.5-2.06c-.56-.22-1.5-.22-2.07-.01Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M10.658 14.231c-.19 0-.38-.07-.53-.22l-1.61-1.61a.754.754 0 0 1 0-1.06c.29-.29.77-.29 1.06 0l1.08 1.08 3.77-3.77c.29-.29.77-.29 1.06 0 .29.29.29.77 0 1.06l-4.3 4.3c-.15.15-.34.22-.53.22Z",
		fill: color
	}));
};
var Linear$13 = function Linear(_ref4) {
	var color = _ref4.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M10.49 2.23 5.5 4.11c-1.15.43-2.09 1.79-2.09 3.01v7.43c0 1.18.78 2.73 1.73 3.44l4.3 3.21c1.41 1.06 3.73 1.06 5.14 0l4.3-3.21c.95-.71 1.73-2.26 1.73-3.44V7.12c0-1.23-.94-2.59-2.09-3.02l-4.99-1.87c-.85-.31-2.21-.31-3.04 0Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "m9.05 11.87 1.61 1.61 4.3-4.3",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Outline$13 = function Outline(_ref5) {
	var color = _ref5.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M11.998 22.761c-1.09 0-2.17-.32-3.02-.95l-4.3-3.21c-1.14-.85-2.03-2.63-2.03-4.04v-7.44c0-1.54 1.13-3.18 2.58-3.72l4.99-1.87c.99-.37 2.55-.37 3.54 0l4.99 1.87c1.45.54 2.58 2.18 2.58 3.72v7.43c0 1.42-.89 3.19-2.03 4.04l-4.3 3.21c-.83.64-1.91.96-3 .96Zm-1.25-19.82-4.99 1.87c-.85.32-1.6 1.4-1.6 2.32v7.43c0 .95.67 2.28 1.42 2.84l4.3 3.21c1.15.86 3.09.86 4.25 0l4.3-3.21c.76-.57 1.42-1.89 1.42-2.84v-7.44c0-.91-.75-1.99-1.6-2.32l-4.99-1.87c-.68-.24-1.84-.24-2.51.01Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M10.658 14.231c-.19 0-.38-.07-.53-.22l-1.61-1.61a.754.754 0 0 1 0-1.06c.29-.29.77-.29 1.06 0l1.08 1.08 3.77-3.77c.29-.29.77-.29 1.06 0 .29.29.29.77 0 1.06l-4.3 4.3c-.15.15-.34.22-.53.22Z",
		fill: color
	}));
};
var TwoTone$13 = function TwoTone(_ref6) {
	var color = _ref6.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M10.49 2.229 5.5 4.109c-1.15.43-2.09 1.79-2.09 3.01v7.43c0 1.18.78 2.73 1.73 3.44l4.3 3.21c1.41 1.06 3.73 1.06 5.14 0l4.3-3.21c.95-.71 1.73-2.26 1.73-3.44v-7.43c0-1.23-.94-2.59-2.09-3.02l-4.99-1.87c-.85-.31-2.21-.31-3.04 0Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "m9.05 11.87 1.61 1.61 4.3-4.3",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var chooseVariant$13 = function chooseVariant(variant, color) {
	switch (variant) {
		case "Bold": return /*#__PURE__*/ import_react.createElement(Bold$13, { color });
		case "Broken": return /*#__PURE__*/ import_react.createElement(Broken$13, { color });
		case "Bulk": return /*#__PURE__*/ import_react.createElement(Bulk$13, { color });
		case "Linear": return /*#__PURE__*/ import_react.createElement(Linear$13, { color });
		case "Outline": return /*#__PURE__*/ import_react.createElement(Outline$13, { color });
		case "TwoTone": return /*#__PURE__*/ import_react.createElement(TwoTone$13, { color });
		default: return /*#__PURE__*/ import_react.createElement(Linear$13, { color });
	}
};
var ShieldTick = /*#__PURE__*/ (0, import_react.forwardRef)(function(_ref7, ref) {
	var variant = _ref7.variant, color = _ref7.color, size = _ref7.size, rest = _objectWithoutProperties(_ref7, _excluded$13);
	return /*#__PURE__*/ import_react.createElement("svg", _extends({}, rest, {
		xmlns: "http://www.w3.org/2000/svg",
		ref,
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none"
	}), chooseVariant$13(variant, color));
});
ShieldTick.propTypes = {
	variant: import_prop_types.default.oneOf([
		"Linear",
		"Bold",
		"Broken",
		"Bulk",
		"Outline",
		"TwoTone"
	]),
	color: import_prop_types.default.string,
	size: import_prop_types.default.oneOfType([import_prop_types.default.string, import_prop_types.default.number])
};
ShieldTick.defaultProps = {
	variant: "Linear",
	color: "currentColor",
	size: "24"
};
ShieldTick.displayName = "ShieldTick";
//#endregion
//#region node_modules/iconsax-react/dist/esm/More.js
var _excluded$12 = [
	"variant",
	"color",
	"size"
];
var Bold$12 = function Bold(_ref) {
	var color = _ref.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M16.19 2H7.81C4.17 2 2 4.17 2 7.81v8.37C2 19.83 4.17 22 7.81 22h8.37c3.64 0 5.81-2.17 5.81-5.81V7.81C22 4.17 19.83 2 16.19 2ZM7 13.31c-.72 0-1.31-.59-1.31-1.31 0-.72.59-1.31 1.31-1.31.72 0 1.31.59 1.31 1.31 0 .72-.59 1.31-1.31 1.31Zm5 0c-.72 0-1.31-.59-1.31-1.31 0-.72.59-1.31 1.31-1.31.72 0 1.31.59 1.31 1.31 0 .72-.59 1.31-1.31 1.31Zm5 0c-.72 0-1.31-.59-1.31-1.31 0-.72.59-1.31 1.31-1.31.72 0 1.31.59 1.31 1.31 0 .72-.59 1.31-1.31 1.31Z",
		fill: color
	}));
};
var Broken$12 = function Broken(_ref2) {
	var color = _ref2.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M5 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2ZM19 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2Z",
		stroke: color,
		strokeWidth: "1.5"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M10 12c0 1.1.9 2 2 2s2-.9 2-2-.9-2-2-2",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Bulk$12 = function Bulk(_ref3) {
	var color = _ref3.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M16.19 2H7.81C4.17 2 2 4.17 2 7.81v8.37C2 19.83 4.17 22 7.81 22h8.37c3.64 0 5.81-2.17 5.81-5.81V7.81C22 4.17 19.83 2 16.19 2Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M12 10.691c-.72 0-1.31.59-1.31 1.31 0 .72.59 1.31 1.31 1.31.72 0 1.31-.59 1.31-1.31 0-.72-.59-1.31-1.31-1.31ZM7 10.691c-.72 0-1.31.59-1.31 1.31 0 .72.59 1.31 1.31 1.31.72 0 1.31-.59 1.31-1.31 0-.72-.59-1.31-1.31-1.31ZM17 10.691c-.72 0-1.31.59-1.31 1.31 0 .72.59 1.31 1.31 1.31.72 0 1.31-.59 1.31-1.31 0-.72-.59-1.31-1.31-1.31Z",
		fill: color
	}));
};
var Linear$12 = function Linear(_ref4) {
	var color = _ref4.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M5 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2ZM19 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2ZM12 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2Z",
		stroke: color,
		strokeWidth: "1.5"
	}));
};
var Outline$12 = function Outline(_ref5) {
	var color = _ref5.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M5 14.75c-1.52 0-2.75-1.23-2.75-2.75S3.48 9.25 5 9.25 7.75 10.48 7.75 12 6.52 14.75 5 14.75Zm0-4a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5ZM19 14.75c-1.52 0-2.75-1.23-2.75-2.75S17.48 9.25 19 9.25s2.75 1.23 2.75 2.75-1.23 2.75-2.75 2.75Zm0-4a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5ZM12 14.75c-1.52 0-2.75-1.23-2.75-2.75S10.48 9.25 12 9.25s2.75 1.23 2.75 2.75-1.23 2.75-2.75 2.75Zm0-4a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5Z",
		fill: color
	}));
};
var TwoTone$12 = function TwoTone(_ref6) {
	var color = _ref6.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M5 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2ZM19 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2Z",
		stroke: color,
		strokeWidth: "1.5"
	}), /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M12 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2Z",
		stroke: color,
		strokeWidth: "1.5"
	}));
};
var chooseVariant$12 = function chooseVariant(variant, color) {
	switch (variant) {
		case "Bold": return /*#__PURE__*/ import_react.createElement(Bold$12, { color });
		case "Broken": return /*#__PURE__*/ import_react.createElement(Broken$12, { color });
		case "Bulk": return /*#__PURE__*/ import_react.createElement(Bulk$12, { color });
		case "Linear": return /*#__PURE__*/ import_react.createElement(Linear$12, { color });
		case "Outline": return /*#__PURE__*/ import_react.createElement(Outline$12, { color });
		case "TwoTone": return /*#__PURE__*/ import_react.createElement(TwoTone$12, { color });
		default: return /*#__PURE__*/ import_react.createElement(Linear$12, { color });
	}
};
var More = /*#__PURE__*/ (0, import_react.forwardRef)(function(_ref7, ref) {
	var variant = _ref7.variant, color = _ref7.color, size = _ref7.size, rest = _objectWithoutProperties(_ref7, _excluded$12);
	return /*#__PURE__*/ import_react.createElement("svg", _extends({}, rest, {
		xmlns: "http://www.w3.org/2000/svg",
		ref,
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none"
	}), chooseVariant$12(variant, color));
});
More.propTypes = {
	variant: import_prop_types.default.oneOf([
		"Linear",
		"Bold",
		"Broken",
		"Bulk",
		"Outline",
		"TwoTone"
	]),
	color: import_prop_types.default.string,
	size: import_prop_types.default.oneOfType([import_prop_types.default.string, import_prop_types.default.number])
};
More.defaultProps = {
	variant: "Linear",
	color: "currentColor",
	size: "24"
};
More.displayName = "More";
//#endregion
//#region node_modules/iconsax-react/dist/esm/Menu.js
var _excluded$11 = [
	"variant",
	"color",
	"size"
];
var Bold$11 = function Bold(_ref) {
	var color = _ref.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M17.54 8.81a2.96 2.96 0 1 0 0-5.92 2.96 2.96 0 0 0 0 5.92ZM6.46 8.81a2.96 2.96 0 1 0 0-5.92 2.96 2.96 0 0 0 0 5.92ZM17.54 21.111a2.96 2.96 0 1 0 0-5.92 2.96 2.96 0 0 0 0 5.92ZM6.46 21.111a2.96 2.96 0 1 0 0-5.92 2.96 2.96 0 0 0 0 5.92Z",
		fill: color
	}));
};
var Broken$11 = function Broken(_ref2) {
	var color = _ref2.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M17.54 8.31a2.46 2.46 0 1 0 0-4.92 2.46 2.46 0 0 0 0 4.92ZM8.92 5.85c0-1.36-1.1-2.46-2.46-2.46C5.1 3.39 4 4.49 4 5.85c0 1.36 1.1 2.46 2.46 2.46M17.54 20.62c1.36 0 2.46-1.1 2.46-2.46 0-1.36-1.1-2.46-2.46-2.46-1.36 0-2.46 1.1-2.46 2.46M6.46 20.611a2.46 2.46 0 1 0 0-4.92 2.46 2.46 0 0 0 0 4.92Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Bulk$11 = function Bulk(_ref3) {
	var color = _ref3.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M17.54 8.81a2.96 2.96 0 1 0 0-5.92 2.96 2.96 0 0 0 0 5.92Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M6.46 8.81a2.96 2.96 0 1 0 0-5.92 2.96 2.96 0 0 0 0 5.92ZM17.54 21.111a2.96 2.96 0 1 0 0-5.92 2.96 2.96 0 0 0 0 5.92Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M6.46 21.111a2.96 2.96 0 1 0 0-5.92 2.96 2.96 0 0 0 0 5.92Z",
		fill: color
	}));
};
var Linear$11 = function Linear(_ref4) {
	var color = _ref4.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M17.54 8.31a2.46 2.46 0 1 0 0-4.92 2.46 2.46 0 0 0 0 4.92ZM6.46 8.31a2.46 2.46 0 1 0 0-4.92 2.46 2.46 0 0 0 0 4.92ZM17.54 20.61a2.46 2.46 0 1 0 0-4.92 2.46 2.46 0 0 0 0 4.92ZM6.46 20.61a2.46 2.46 0 1 0 0-4.92 2.46 2.46 0 0 0 0 4.92Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Outline$11 = function Outline(_ref5) {
	var color = _ref5.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M17.54 9.06c-1.77 0-3.21-1.44-3.21-3.21s1.44-3.21 3.21-3.21 3.21 1.44 3.21 3.21-1.44 3.21-3.21 3.21Zm0-4.93c-.94 0-1.71.77-1.71 1.71s.77 1.71 1.71 1.71 1.71-.77 1.71-1.71-.77-1.71-1.71-1.71ZM6.46 9.06c-1.77 0-3.21-1.44-3.21-3.21s1.44-3.21 3.21-3.21 3.21 1.44 3.21 3.21-1.44 3.21-3.21 3.21Zm0-4.93c-.94 0-1.71.77-1.71 1.71s.77 1.71 1.71 1.71 1.71-.77 1.71-1.71-.76-1.71-1.71-1.71ZM17.54 21.37c-1.77 0-3.21-1.44-3.21-3.21s1.44-3.21 3.21-3.21 3.21 1.44 3.21 3.21-1.44 3.21-3.21 3.21Zm0-4.93c-.94 0-1.71.77-1.71 1.71s.77 1.71 1.71 1.71 1.71-.77 1.71-1.71-.77-1.71-1.71-1.71ZM6.46 21.37c-1.77 0-3.21-1.44-3.21-3.21s1.44-3.21 3.21-3.21 3.21 1.44 3.21 3.21-1.44 3.21-3.21 3.21Zm0-4.93c-.94 0-1.71.77-1.71 1.71s.77 1.71 1.71 1.71 1.71-.77 1.71-1.71-.76-1.71-1.71-1.71Z",
		fill: color
	}));
};
var TwoTone$11 = function TwoTone(_ref6) {
	var color = _ref6.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M17.54 8.31a2.46 2.46 0 1 0 0-4.92 2.46 2.46 0 0 0 0 4.92Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M6.46 8.31a2.46 2.46 0 1 0 0-4.92 2.46 2.46 0 0 0 0 4.92ZM17.54 20.611a2.46 2.46 0 1 0 0-4.92 2.46 2.46 0 0 0 0 4.92Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M6.46 20.611a2.46 2.46 0 1 0 0-4.92 2.46 2.46 0 0 0 0 4.92Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var chooseVariant$11 = function chooseVariant(variant, color) {
	switch (variant) {
		case "Bold": return /*#__PURE__*/ import_react.createElement(Bold$11, { color });
		case "Broken": return /*#__PURE__*/ import_react.createElement(Broken$11, { color });
		case "Bulk": return /*#__PURE__*/ import_react.createElement(Bulk$11, { color });
		case "Linear": return /*#__PURE__*/ import_react.createElement(Linear$11, { color });
		case "Outline": return /*#__PURE__*/ import_react.createElement(Outline$11, { color });
		case "TwoTone": return /*#__PURE__*/ import_react.createElement(TwoTone$11, { color });
		default: return /*#__PURE__*/ import_react.createElement(Linear$11, { color });
	}
};
var Menu = /*#__PURE__*/ (0, import_react.forwardRef)(function(_ref7, ref) {
	var variant = _ref7.variant, color = _ref7.color, size = _ref7.size, rest = _objectWithoutProperties(_ref7, _excluded$11);
	return /*#__PURE__*/ import_react.createElement("svg", _extends({}, rest, {
		xmlns: "http://www.w3.org/2000/svg",
		ref,
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none"
	}), chooseVariant$11(variant, color));
});
Menu.propTypes = {
	variant: import_prop_types.default.oneOf([
		"Linear",
		"Bold",
		"Broken",
		"Bulk",
		"Outline",
		"TwoTone"
	]),
	color: import_prop_types.default.string,
	size: import_prop_types.default.oneOfType([import_prop_types.default.string, import_prop_types.default.number])
};
Menu.defaultProps = {
	variant: "Linear",
	color: "currentColor",
	size: "24"
};
Menu.displayName = "Menu";
//#endregion
//#region node_modules/iconsax-react/dist/esm/Setting2.js
var _excluded$10 = [
	"variant",
	"color",
	"size"
];
var Bold$10 = function Bold(_ref) {
	var color = _ref.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M20.1 9.221c-1.81 0-2.55-1.28-1.65-2.85.52-.91.21-2.07-.7-2.59l-1.73-.99c-.79-.47-1.81-.19-2.28.6l-.11.19c-.9 1.57-2.38 1.57-3.29 0l-.11-.19a1.641 1.641 0 0 0-2.26-.6l-1.73.99c-.91.52-1.22 1.69-.7 2.6.91 1.56.17 2.84-1.64 2.84-1.04 0-1.9.85-1.9 1.9v1.76c0 1.04.85 1.9 1.9 1.9 1.81 0 2.55 1.28 1.64 2.85-.52.91-.21 2.07.7 2.59l1.73.99c.79.47 1.81.19 2.28-.6l.11-.19c.9-1.57 2.38-1.57 3.29 0l.11.19c.47.79 1.49 1.07 2.28.6l1.73-.99c.91-.52 1.22-1.69.7-2.59-.91-1.57-.17-2.85 1.64-2.85 1.04 0 1.9-.85 1.9-1.9v-1.76a1.92 1.92 0 0 0-1.91-1.9Zm-8.1 6.03c-1.79 0-3.25-1.46-3.25-3.25s1.46-3.25 3.25-3.25 3.25 1.46 3.25 3.25-1.46 3.25-3.25 3.25Z",
		fill: color
	}));
};
var Broken$10 = function Broken(_ref2) {
	var color = _ref2.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M15 12c0-1.66-1.34-3-3-3s-3 1.34-3 3a2.996 2.996 0 0 0 4.17 2.76",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "m6.88 20.58 1.09.63c.79.47 1.81.19 2.28-.6l.11-.19c.9-1.57 2.38-1.57 3.29 0l.11.19c.47.79 1.49 1.07 2.28.6l1.73-.99c.91-.52 1.22-1.69.7-2.59-.91-1.57-.17-2.85 1.64-2.85 1.04 0 1.9-.85 1.9-1.9v-1.76c0-1.04-.85-1.9-1.9-1.9-1.01 0-1.69-.4-1.93-1.03-.19-.49-.11-1.13.29-1.82.52-.91.21-2.07-.7-2.59l-.81-.46M13.64 3.581c-.9 1.57-2.38 1.57-3.29 0l-.11-.19a1.655 1.655 0 0 0-2.27-.6l-1.73.99c-.91.52-1.22 1.69-.7 2.6.91 1.56.17 2.84-1.64 2.84-1.04 0-1.9.85-1.9 1.9v1.76c0 1.04.85 1.9 1.9 1.9 1.81 0 2.55 1.28 1.64 2.85",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Bulk$10 = function Bulk(_ref3) {
	var color = _ref3.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M2 12.881v-1.76c0-1.04.85-1.9 1.9-1.9 1.81 0 2.55-1.28 1.64-2.85-.52-.9-.21-2.07.7-2.59l1.73-.99c.79-.47 1.81-.19 2.28.6l.11.19c.9 1.57 2.38 1.57 3.29 0l.11-.19c.47-.79 1.49-1.07 2.28-.6l1.73.99c.91.52 1.22 1.69.7 2.59-.91 1.57-.17 2.85 1.64 2.85 1.04 0 1.9.85 1.9 1.9v1.76c0 1.04-.85 1.9-1.9 1.9-1.81 0-2.55 1.28-1.64 2.85.52.91.21 2.07-.7 2.59l-1.73.99c-.79.47-1.81.19-2.28-.6l-.11-.19c-.9-1.57-2.38-1.57-3.29 0l-.11.19c-.47.79-1.49 1.07-2.28.6l-1.73-.99a1.899 1.899 0 0 1-.7-2.59c.91-1.57.17-2.85-1.64-2.85-1.05 0-1.9-.86-1.9-1.9Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M12 15.25a3.25 3.25 0 1 0 0-6.5 3.25 3.25 0 0 0 0 6.5Z",
		fill: color
	}));
};
var Linear$10 = function Linear(_ref4) {
	var color = _ref4.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M2 12.88v-1.76c0-1.04.85-1.9 1.9-1.9 1.81 0 2.55-1.28 1.64-2.85-.52-.9-.21-2.07.7-2.59l1.73-.99c.79-.47 1.81-.19 2.28.6l.11.19c.9 1.57 2.38 1.57 3.29 0l.11-.19c.47-.79 1.49-1.07 2.28-.6l1.73.99c.91.52 1.22 1.69.7 2.59-.91 1.57-.17 2.85 1.64 2.85 1.04 0 1.9.85 1.9 1.9v1.76c0 1.04-.85 1.9-1.9 1.9-1.81 0-2.55 1.28-1.64 2.85.52.91.21 2.07-.7 2.59l-1.73.99c-.79.47-1.81.19-2.28-.6l-.11-.19c-.9-1.57-2.38-1.57-3.29 0l-.11.19c-.47.79-1.49 1.07-2.28.6l-1.73-.99a1.899 1.899 0 0 1-.7-2.59c.91-1.57.17-2.85-1.64-2.85-1.05 0-1.9-.86-1.9-1.9Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Outline$10 = function Outline(_ref5) {
	var color = _ref5.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M12 15.75c-2.07 0-3.75-1.68-3.75-3.75 0-2.07 1.68-3.75 3.75-3.75 2.07 0 3.75 1.68 3.75 3.75 0 2.07-1.68 3.75-3.75 3.75Zm0-6c-1.24 0-2.25 1.01-2.25 2.25s1.01 2.25 2.25 2.25 2.25-1.01 2.25-2.25S13.24 9.75 12 9.75Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M15.21 22.19c-.21 0-.42-.03-.63-.08-.62-.17-1.14-.56-1.47-1.11l-.12-.2c-.59-1.02-1.4-1.02-1.99 0l-.11.19c-.33.56-.85.96-1.47 1.12-.63.17-1.28.08-1.83-.25l-1.72-.99a2.65 2.65 0 0 1-.98-3.62c.29-.51.37-.97.2-1.26-.17-.29-.6-.46-1.19-.46-1.46 0-2.65-1.19-2.65-2.65v-1.76c0-1.46 1.19-2.65 2.65-2.65.59 0 1.02-.17 1.19-.46.17-.29.1-.75-.2-1.26-.35-.61-.44-1.33-.26-2.01.18-.69.62-1.26 1.24-1.61l1.73-.99c1.13-.67 2.62-.28 3.3.87l.12.2c.59 1.02 1.4 1.02 1.99 0l.11-.19c.68-1.16 2.17-1.55 3.31-.87l1.72.99a2.65 2.65 0 0 1 .98 3.62c-.29.51-.37.97-.2 1.26.17.29.6.46 1.19.46 1.46 0 2.65 1.19 2.65 2.65v1.76c0 1.46-1.19 2.65-2.65 2.65-.59 0-1.02.17-1.19.46-.17.29-.1.75.2 1.26.35.61.45 1.33.26 2.01a2.58 2.58 0 0 1-1.24 1.61l-1.73.99c-.38.21-.79.32-1.21.32ZM12 18.49c.89 0 1.72.56 2.29 1.55l.11.19c.12.21.32.36.56.42.24.06.48.03.68-.09l1.73-1a1.157 1.157 0 0 0 .43-1.57c-.57-.98-.64-1.99-.2-2.76.44-.77 1.35-1.21 2.49-1.21.64 0 1.15-.51 1.15-1.15v-1.76c0-.63-.51-1.15-1.15-1.15-1.14 0-2.05-.44-2.49-1.21-.44-.77-.37-1.78.2-2.76.15-.26.19-.57.11-.87-.08-.3-.27-.54-.53-.7l-1.73-.99a.92.92 0 0 0-1.26.33l-.11.19c-.57.99-1.4 1.55-2.29 1.55-.89 0-1.72-.56-2.29-1.55l-.11-.2a.918.918 0 0 0-1.24-.32l-1.73 1A1.157 1.157 0 0 0 6.19 6c.57.98.64 1.99.2 2.76-.44.77-1.35 1.21-2.49 1.21-.64 0-1.15.51-1.15 1.15v1.76c0 .63.51 1.15 1.15 1.15 1.14 0 2.05.44 2.49 1.21.44.77.37 1.78-.2 2.76-.15.26-.19.57-.11.87.08.3.27.54.53.7l1.73.99c.21.13.46.16.69.1.24-.06.44-.22.57-.43l.11-.19c.57-.98 1.4-1.55 2.29-1.55Z",
		fill: color
	}));
};
var TwoTone$10 = function TwoTone(_ref6) {
	var color = _ref6.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".34",
		d: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M2 12.881v-1.76c0-1.04.85-1.9 1.9-1.9 1.81 0 2.55-1.28 1.64-2.85-.52-.9-.21-2.07.7-2.59l1.73-.99c.79-.47 1.81-.19 2.28.6l.11.19c.9 1.57 2.38 1.57 3.29 0l.11-.19c.47-.79 1.49-1.07 2.28-.6l1.73.99c.91.52 1.22 1.69.7 2.59-.91 1.57-.17 2.85 1.64 2.85 1.04 0 1.9.85 1.9 1.9v1.76c0 1.04-.85 1.9-1.9 1.9-1.81 0-2.55 1.28-1.64 2.85.52.91.21 2.07-.7 2.59l-1.73.99c-.79.47-1.81.19-2.28-.6l-.11-.19c-.9-1.57-2.38-1.57-3.29 0l-.11.19c-.47.79-1.49 1.07-2.28.6l-1.73-.99a1.899 1.899 0 0 1-.7-2.59c.91-1.57.17-2.85-1.64-2.85-1.05 0-1.9-.86-1.9-1.9Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var chooseVariant$10 = function chooseVariant(variant, color) {
	switch (variant) {
		case "Bold": return /*#__PURE__*/ import_react.createElement(Bold$10, { color });
		case "Broken": return /*#__PURE__*/ import_react.createElement(Broken$10, { color });
		case "Bulk": return /*#__PURE__*/ import_react.createElement(Bulk$10, { color });
		case "Linear": return /*#__PURE__*/ import_react.createElement(Linear$10, { color });
		case "Outline": return /*#__PURE__*/ import_react.createElement(Outline$10, { color });
		case "TwoTone": return /*#__PURE__*/ import_react.createElement(TwoTone$10, { color });
		default: return /*#__PURE__*/ import_react.createElement(Linear$10, { color });
	}
};
var Setting2 = /*#__PURE__*/ (0, import_react.forwardRef)(function(_ref7, ref) {
	var variant = _ref7.variant, color = _ref7.color, size = _ref7.size, rest = _objectWithoutProperties(_ref7, _excluded$10);
	return /*#__PURE__*/ import_react.createElement("svg", _extends({}, rest, {
		xmlns: "http://www.w3.org/2000/svg",
		ref,
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none"
	}), chooseVariant$10(variant, color));
});
Setting2.propTypes = {
	variant: import_prop_types.default.oneOf([
		"Linear",
		"Bold",
		"Broken",
		"Bulk",
		"Outline",
		"TwoTone"
	]),
	color: import_prop_types.default.string,
	size: import_prop_types.default.oneOfType([import_prop_types.default.string, import_prop_types.default.number])
};
Setting2.defaultProps = {
	variant: "Linear",
	color: "currentColor",
	size: "24"
};
Setting2.displayName = "Setting2";
//#endregion
//#region node_modules/iconsax-react/dist/esm/MagicStar.js
var _excluded$9 = [
	"variant",
	"color",
	"size"
];
var Bold$9 = function Bold(_ref) {
	var color = _ref.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "m17.29 4.14-.07 3.79c-.01.52.32 1.21.74 1.52l2.48 1.88c1.59 1.2 1.33 2.67-.57 3.27l-3.23 1.01c-.54.17-1.11.76-1.25 1.31l-.77 2.94c-.61 2.32-2.13 2.55-3.39.51l-1.76-2.85c-.32-.52-1.08-.91-1.68-.88l-3.34.17c-2.39.12-3.07-1.26-1.51-3.08l1.98-2.3c.37-.43.54-1.23.37-1.77L4.27 6.42c-.59-1.9.47-2.95 2.36-2.33l2.95.97c.5.16 1.25.05 1.67-.26l3.08-2.22c1.67-1.19 3-.49 2.96 1.56Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "m21.44 20.47-3.03-3.03a.754.754 0 0 0-1.06 0c-.29.29-.29.77 0 1.06l3.03 3.03c.15.15.34.22.53.22s.38-.07.53-.22c.29-.29.29-.77 0-1.06Z",
		fill: color
	}));
};
var Broken$9 = function Broken(_ref2) {
	var color = _ref2.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M4.27 6.42c-.59-1.9.47-2.95 2.36-2.33l2.95.97c.5.16 1.25.05 1.67-.26l3.08-2.22c1.67-1.2 3-.5 2.96 1.55l-.07 3.79c-.01.52.32 1.21.74 1.52l2.48 1.88c1.59 1.2 1.33 2.67-.57 3.27l-3.23 1.01c-.54.17-1.11.76-1.25 1.31l-.77 2.94c-.61 2.32-2.13 2.55-3.39.51l-1.76-2.85c-.32-.52-1.08-.91-1.68-.88l-3.34.17c-2.39.12-3.07-1.26-1.51-3.08l1.98-2.3c.19-.22.32-.52.39-.84M21.91 21.999l-3.03-3.03",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Bulk$9 = function Bulk(_ref3) {
	var color = _ref3.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "m17.29 4.141-.07 3.79c-.01.52.32 1.21.74 1.52l2.48 1.88c1.59 1.2 1.33 2.67-.57 3.27l-3.23 1.01c-.54.17-1.11.76-1.25 1.31l-.77 2.94c-.61 2.32-2.13 2.55-3.39.51l-1.76-2.85c-.32-.52-1.08-.91-1.68-.88l-3.34.17c-2.39.12-3.07-1.26-1.51-3.08l1.98-2.3c.37-.43.54-1.23.37-1.77l-1.01-3.23c-.59-1.9.47-2.95 2.36-2.33l2.95.97c.5.16 1.25.05 1.67-.26l3.08-2.22c1.66-1.2 2.99-.5 2.95 1.55Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "m21.44 20.47-3.03-3.03a.754.754 0 0 0-1.06 0c-.29.29-.29.77 0 1.06l3.03 3.03c.15.15.34.22.53.22s.38-.07.53-.22c.29-.29.29-.77 0-1.06Z",
		fill: color
	}));
};
var Linear$9 = function Linear(_ref4) {
	var color = _ref4.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "m17.29 4.14-.07 3.79c-.01.52.32 1.21.74 1.52l2.48 1.88c1.59 1.2 1.33 2.67-.57 3.27l-3.23 1.01c-.54.17-1.11.76-1.25 1.31l-.77 2.94c-.61 2.32-2.13 2.55-3.39.51l-1.76-2.85c-.32-.52-1.08-.91-1.68-.88l-3.34.17c-2.39.12-3.07-1.26-1.51-3.08l1.98-2.3c.37-.43.54-1.23.37-1.77L4.28 6.43c-.59-1.9.47-2.95 2.36-2.33l2.95.97c.5.16 1.25.05 1.67-.26l3.08-2.22c1.66-1.2 2.99-.5 2.95 1.55ZM21.91 22l-3.03-3.03",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Outline$9 = function Outline(_ref5) {
	var color = _ref5.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M13.01 22.499c-.6 0-1.53-.29-2.42-1.75l-1.76-2.85c-.17-.28-.69-.55-1.01-.53l-3.34.17c-2 .1-2.7-.73-2.95-1.23s-.47-1.57.83-3.09l1.98-2.3c.2-.24.31-.76.22-1.06l-1.01-3.23c-.51-1.62.06-2.49.44-2.87.38-.38 1.26-.93 2.88-.39l2.95.97c.27.09.77.01 1-.15l3.08-2.22c1.41-1.02 2.43-.75 2.9-.5.47.25 1.27.93 1.24 2.67l-.07 3.79c-.01.28.22.74.44.91l2.48 1.88c1.35 1.03 1.4 2.06 1.31 2.59-.09.53-.49 1.49-2.11 1.99l-3.23 1.01c-.3.09-.67.48-.75.78l-.77 2.94c-.51 1.93-1.51 2.36-2.07 2.44-.07.02-.16.03-.26.03Zm-5.16-6.63c.86 0 1.81.52 2.25 1.24l1.76 2.85c.5.82.95 1.07 1.19 1.03.23-.03.59-.41.84-1.33l.77-2.94c.21-.8.96-1.59 1.75-1.83l3.23-1.01c.62-.19 1.02-.5 1.08-.82.06-.32-.22-.74-.74-1.14l-2.48-1.88c-.61-.46-1.05-1.38-1.04-2.14l.07-3.79c.01-.67-.15-1.17-.44-1.32-.29-.15-.78 0-1.33.39l-3.08 2.22c-.61.44-1.62.6-2.35.36l-2.95-.97c-.62-.2-1.12-.19-1.35.04-.23.23-.25.73-.06 1.35l1.01 3.23c.25.79.03 1.86-.51 2.48l-1.98 2.3c-.63.73-.73 1.24-.62 1.45.1.21.58.44 1.53.39l3.34-.17c.04.01.08.01.11.01ZM21.91 22.75c-.19 0-.38-.07-.53-.22l-3.03-3.03a.754.754 0 0 1 0-1.06c.29-.29.77-.29 1.06 0l3.03 3.03c.29.29.29.77 0 1.06-.15.15-.34.22-.53.22Z",
		fill: color
	}));
};
var TwoTone$9 = function TwoTone(_ref6) {
	var color = _ref6.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "m17.29 4.141-.07 3.79c-.01.52.32 1.21.74 1.52l2.48 1.88c1.59 1.2 1.33 2.67-.57 3.27l-3.23 1.01c-.54.17-1.11.76-1.25 1.31l-.77 2.94c-.61 2.32-2.13 2.55-3.39.51l-1.76-2.85c-.32-.52-1.08-.91-1.68-.88l-3.34.17c-2.39.12-3.07-1.26-1.51-3.08l1.98-2.3c.37-.43.54-1.23.37-1.77l-1.01-3.23c-.59-1.9.47-2.95 2.36-2.33l2.95.97c.5.16 1.25.05 1.67-.26l3.08-2.22c1.66-1.2 2.99-.5 2.95 1.55Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "m21.91 21.999-3.03-3.03",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var chooseVariant$9 = function chooseVariant(variant, color) {
	switch (variant) {
		case "Bold": return /*#__PURE__*/ import_react.createElement(Bold$9, { color });
		case "Broken": return /*#__PURE__*/ import_react.createElement(Broken$9, { color });
		case "Bulk": return /*#__PURE__*/ import_react.createElement(Bulk$9, { color });
		case "Linear": return /*#__PURE__*/ import_react.createElement(Linear$9, { color });
		case "Outline": return /*#__PURE__*/ import_react.createElement(Outline$9, { color });
		case "TwoTone": return /*#__PURE__*/ import_react.createElement(TwoTone$9, { color });
		default: return /*#__PURE__*/ import_react.createElement(Linear$9, { color });
	}
};
var MagicStar = /*#__PURE__*/ (0, import_react.forwardRef)(function(_ref7, ref) {
	var variant = _ref7.variant, color = _ref7.color, size = _ref7.size, rest = _objectWithoutProperties(_ref7, _excluded$9);
	return /*#__PURE__*/ import_react.createElement("svg", _extends({}, rest, {
		xmlns: "http://www.w3.org/2000/svg",
		ref,
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none"
	}), chooseVariant$9(variant, color));
});
MagicStar.propTypes = {
	variant: import_prop_types.default.oneOf([
		"Linear",
		"Bold",
		"Broken",
		"Bulk",
		"Outline",
		"TwoTone"
	]),
	color: import_prop_types.default.string,
	size: import_prop_types.default.oneOfType([import_prop_types.default.string, import_prop_types.default.number])
};
MagicStar.defaultProps = {
	variant: "Linear",
	color: "currentColor",
	size: "24"
};
MagicStar.displayName = "MagicStar";
//#endregion
//#region node_modules/iconsax-react/dist/esm/Star.js
var _excluded$8 = [
	"variant",
	"color",
	"size"
];
var Bold$8 = function Bold(_ref) {
	var color = _ref.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "m15.39 5.211 1.41 2.82c.19.39.7.76 1.13.84l2.55.42c1.63.27 2.01 1.45.84 2.63l-1.99 1.99c-.33.33-.52.98-.41 1.45l.57 2.46c.45 1.94-.59 2.7-2.3 1.68l-2.39-1.42c-.43-.26-1.15-.26-1.58 0l-2.39 1.42c-1.71 1.01-2.75.26-2.3-1.68l.57-2.46c.09-.48-.1-1.13-.43-1.46l-1.99-1.99c-1.17-1.17-.79-2.35.84-2.63l2.55-.42c.43-.07.94-.45 1.13-.84l1.41-2.82c.77-1.52 2.01-1.52 2.78.01ZM8 5.75H2c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h6c.41 0 .75.34.75.75s-.34.75-.75.75ZM5 19.75H2c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h3c.41 0 .75.34.75.75s-.34.75-.75.75ZM3 12.75H2c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h1c.41 0 .75.34.75.75s-.34.75-.75.75Z",
		fill: color
	}));
};
var Broken$8 = function Broken(_ref2) {
	var color = _ref2.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M21.32 11.908c1.17-1.17.79-2.35-.84-2.63l-2.55-.42c-.43-.07-.94-.45-1.13-.84l-1.41-2.82c-.76-1.53-2.01-1.53-2.77 0l-1.41 2.82c-.19.39-.7.76-1.13.84l-2.55.42c-1.63.27-2.01 1.45-.84 2.63l1.99 1.99c.33.33.52.98.41 1.45l-.57 2.46c-.45 1.94.59 2.7 2.3 1.68l2.39-1.42c.43-.26 1.15-.26 1.58 0l2.39 1.42c1.71 1.01 2.75.26 2.3-1.68l-.57-2.46M8 5H2M5 19H2M3 12H2",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Bulk$8 = function Bulk(_ref3) {
	var color = _ref3.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "m15.39 5.21 1.41 2.82c.19.39.7.76 1.13.84l2.55.42c1.63.27 2.01 1.45.84 2.63l-1.99 1.99c-.33.33-.52.98-.41 1.45l.57 2.46c.45 1.94-.59 2.7-2.3 1.68l-2.39-1.42c-.43-.26-1.15-.26-1.58 0l-2.39 1.42c-1.71 1.01-2.75.26-2.3-1.68l.57-2.46c.11-.46-.08-1.11-.41-1.45L6.7 11.92c-1.17-1.17-.79-2.35.84-2.63l2.55-.42c.43-.07.94-.45 1.13-.84l1.41-2.82c.75-1.53 1.99-1.53 2.76 0Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M8 5.75H2c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h6c.41 0 .75.34.75.75s-.34.75-.75.75ZM5 19.75H2c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h3c.41 0 .75.34.75.75s-.34.75-.75.75ZM3 12.75H2c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h1c.41 0 .75.34.75.75s-.34.75-.75.75Z",
		fill: color
	}));
};
var Linear$8 = function Linear(_ref4) {
	var color = _ref4.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "m15.39 5.21 1.41 2.82c.19.39.7.76 1.13.84l2.55.42c1.63.27 2.01 1.45.84 2.63l-1.99 1.99c-.33.33-.52.98-.41 1.45l.57 2.46c.45 1.94-.59 2.7-2.3 1.68l-2.39-1.42c-.43-.26-1.15-.26-1.58 0l-2.39 1.42c-1.71 1.01-2.75.26-2.3-1.68l.57-2.46c.11-.46-.08-1.11-.41-1.45L6.7 11.92c-1.17-1.17-.79-2.35.84-2.63l2.55-.42c.43-.07.94-.45 1.13-.84l1.41-2.82c.75-1.53 1.99-1.53 2.76 0ZM8 5H2M5 19H2M3 12H2",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Outline$8 = function Outline(_ref5) {
	var color = _ref5.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M9.481 20.689c-.5 0-.85-.17-1.06-.33-.4-.29-1.02-1.04-.63-2.72l.57-2.46c.05-.21-.06-.59-.21-.75l-1.99-1.99c-1.05-1.05-.96-1.96-.82-2.41.14-.45.6-1.24 2.06-1.49l2.55-.42c.19-.03.5-.26.58-.43l1.41-2.82c.68-1.36 1.58-1.56 2.06-1.56s1.38.2 2.06 1.56l1.41 2.82c.09.17.39.4.58.43l2.55.42c1.46.24 1.92 1.04 2.06 1.49.14.45.23 1.36-.82 2.41l-1.99 1.99c-.15.15-.26.54-.21.75l.57 2.46c.39 1.69-.23 2.43-.63 2.72-.4.29-1.29.66-2.79-.23l-2.39-1.42c-.2-.12-.62-.12-.82 0l-2.39 1.42c-.69.42-1.27.56-1.71.56Zm4.52-15.88c-.16 0-.45.19-.72.73l-1.41 2.82c-.3.61-1.01 1.13-1.68 1.24l-2.55.42c-.57.1-.83.31-.88.47-.05.16.04.48.45.89l1.99 1.99c.51.51.78 1.44.62 2.14l-.57 2.46c-.17.71-.06 1.09.05 1.18.11.08.51.07 1.13-.31l2.4-1.42c.67-.4 1.68-.4 2.34 0l2.39 1.42c.63.37 1.03.39 1.14.31.11-.08.22-.46.05-1.18l-.57-2.46c-.16-.71.1-1.63.62-2.14l1.99-1.99c.41-.41.5-.74.45-.89-.05-.15-.31-.37-.88-.47l-2.55-.42c-.67-.11-1.38-.63-1.68-1.24l-1.41-2.82c-.27-.54-.56-.73-.72-.73ZM8 5.75H2c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h6c.41 0 .75.34.75.75s-.34.75-.75.75ZM5 19.75H2c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h3c.41 0 .75.34.75.75s-.34.75-.75.75ZM3 12.75H2c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h1c.41 0 .75.34.75.75s-.34.75-.75.75Z",
		fill: color
	}));
};
var TwoTone$8 = function TwoTone(_ref6) {
	var color = _ref6.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "m15.39 5.21 1.41 2.82c.19.39.7.76 1.13.84l2.55.42c1.63.27 2.01 1.45.84 2.63l-1.99 1.99c-.33.33-.52.98-.41 1.45l.57 2.46c.45 1.94-.59 2.7-2.3 1.68l-2.39-1.42c-.43-.26-1.15-.26-1.58 0l-2.39 1.42c-1.71 1.01-2.75.26-2.3-1.68l.57-2.46c.11-.46-.08-1.11-.41-1.45L6.7 11.92c-1.17-1.17-.79-2.35.84-2.63l2.55-.42c.43-.07.94-.45 1.13-.84l1.41-2.82c.75-1.53 1.99-1.53 2.76 0Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M8 5H2M5 19H2M3 12H2",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var chooseVariant$8 = function chooseVariant(variant, color) {
	switch (variant) {
		case "Bold": return /*#__PURE__*/ import_react.createElement(Bold$8, { color });
		case "Broken": return /*#__PURE__*/ import_react.createElement(Broken$8, { color });
		case "Bulk": return /*#__PURE__*/ import_react.createElement(Bulk$8, { color });
		case "Linear": return /*#__PURE__*/ import_react.createElement(Linear$8, { color });
		case "Outline": return /*#__PURE__*/ import_react.createElement(Outline$8, { color });
		case "TwoTone": return /*#__PURE__*/ import_react.createElement(TwoTone$8, { color });
		default: return /*#__PURE__*/ import_react.createElement(Linear$8, { color });
	}
};
var Star = /*#__PURE__*/ (0, import_react.forwardRef)(function(_ref7, ref) {
	var variant = _ref7.variant, color = _ref7.color, size = _ref7.size, rest = _objectWithoutProperties(_ref7, _excluded$8);
	return /*#__PURE__*/ import_react.createElement("svg", _extends({}, rest, {
		xmlns: "http://www.w3.org/2000/svg",
		ref,
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none"
	}), chooseVariant$8(variant, color));
});
Star.propTypes = {
	variant: import_prop_types.default.oneOf([
		"Linear",
		"Bold",
		"Broken",
		"Bulk",
		"Outline",
		"TwoTone"
	]),
	color: import_prop_types.default.string,
	size: import_prop_types.default.oneOfType([import_prop_types.default.string, import_prop_types.default.number])
};
Star.defaultProps = {
	variant: "Linear",
	color: "currentColor",
	size: "24"
};
Star.displayName = "Star";
//#endregion
//#region node_modules/iconsax-react/dist/esm/Calendar.js
var _excluded$7 = [
	"variant",
	"color",
	"size"
];
var Bold$7 = function Bold(_ref) {
	var color = _ref.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M16.75 3.56V2c0-.41-.34-.75-.75-.75s-.75.34-.75.75v1.5h-6.5V2c0-.41-.34-.75-.75-.75s-.75.34-.75.75v1.56c-2.7.25-4.01 1.86-4.21 4.25-.02.29.22.53.5.53h16.92c.29 0 .53-.25.5-.53-.2-2.39-1.51-4-4.21-4.25ZM20 9.84H4c-.55 0-1 .45-1 1V17c0 3 1.5 5 5 5h8c3.5 0 5-2 5-5v-6.16c0-.55-.45-1-1-1ZM9.21 18.21c-.05.04-.1.09-.15.12-.06.04-.12.07-.18.09-.06.03-.12.05-.18.06-.07.01-.13.02-.2.02-.13 0-.26-.03-.38-.08-.13-.05-.23-.12-.33-.21-.18-.19-.29-.45-.29-.71 0-.26.11-.52.29-.71.1-.09.2-.16.33-.21.18-.08.38-.1.58-.06.06.01.12.03.18.06.06.02.12.05.18.09l.15.12c.18.19.29.45.29.71 0 .26-.11.52-.29.71Zm0-3.5c-.19.18-.45.29-.71.29-.26 0-.52-.11-.71-.29-.18-.19-.29-.45-.29-.71 0-.26.11-.52.29-.71.28-.28.72-.37 1.09-.21.13.05.24.12.33.21.18.19.29.45.29.71 0 .26-.11.52-.29.71Zm3.5 3.5c-.19.18-.45.29-.71.29-.26 0-.52-.11-.71-.29-.18-.19-.29-.45-.29-.71 0-.26.11-.52.29-.71.37-.37 1.05-.37 1.42 0 .18.19.29.45.29.71 0 .26-.11.52-.29.71Zm0-3.5-.15.12c-.06.04-.12.07-.18.09-.06.03-.12.05-.18.06-.07.01-.13.02-.2.02-.26 0-.52-.11-.71-.29-.18-.19-.29-.45-.29-.71 0-.26.11-.52.29-.71.09-.09.2-.16.33-.21.37-.16.81-.07 1.09.21.18.19.29.45.29.71 0 .26-.11.52-.29.71Zm3.5 3.5c-.19.18-.45.29-.71.29-.26 0-.52-.11-.71-.29-.18-.19-.29-.45-.29-.71 0-.26.11-.52.29-.71.37-.37 1.05-.37 1.42 0 .18.19.29.45.29.71 0 .26-.11.52-.29.71Zm0-3.5-.15.12c-.06.04-.12.07-.18.09-.06.03-.12.05-.18.06-.07.01-.14.02-.2.02-.26 0-.52-.11-.71-.29-.18-.19-.29-.45-.29-.71 0-.26.11-.52.29-.71.1-.09.2-.16.33-.21.18-.08.38-.1.58-.06.06.01.12.03.18.06.06.02.12.05.18.09l.15.12c.18.19.29.45.29.71 0 .26-.11.52-.29.71Z",
		fill: color
	}));
};
var Broken$7 = function Broken(_ref2) {
	var color = _ref2.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M8 2v3M16 2v3M3.5 9.09h17M3 13.01V8.5c0-3 1.5-5 5-5h8c3.5 0 5 2 5 5V17c0 3-1.5 5-5 5H8c-3.5 0-5-2-5-5",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M15.694 13.7h.009M15.694 16.7h.009M11.995 13.7h.009M11.995 16.7h.009M8.295 13.7h.01M8.295 16.7h.01",
		stroke: color,
		strokeWidth: "2",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Bulk$7 = function Bulk(_ref3) {
	var color = _ref3.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M16.75 3.56V2c0-.41-.34-.75-.75-.75s-.75.34-.75.75v1.5h-6.5V2c0-.41-.34-.75-.75-.75s-.75.34-.75.75v1.56c-2.7.25-4.01 1.86-4.21 4.25-.02.29.22.53.5.53h16.92c.29 0 .53-.25.5-.53-.2-2.39-1.51-4-4.21-4.25Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M20 9.84c.55 0 1 .45 1 1V17c0 3-1.5 5-5 5H8c-3.5 0-5-2-5-5v-6.16c0-.55.45-1 1-1h16Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M8.5 14.999c-.26 0-.52-.11-.71-.29-.18-.19-.29-.45-.29-.71 0-.26.11-.52.29-.71.28-.28.72-.37 1.09-.21.13.05.24.12.33.21.18.19.29.45.29.71 0 .26-.11.52-.29.71-.19.18-.45.29-.71.29ZM12 14.999c-.26 0-.52-.11-.71-.29-.18-.19-.29-.45-.29-.71 0-.26.11-.52.29-.71.09-.09.2-.16.33-.21.37-.16.81-.07 1.09.21.18.19.29.45.29.71 0 .26-.11.52-.29.71l-.15.12c-.06.04-.12.07-.18.09-.06.03-.12.05-.18.06-.07.01-.13.02-.2.02ZM15.5 15c-.26 0-.52-.11-.71-.29-.18-.19-.29-.45-.29-.71 0-.26.11-.52.29-.71.1-.09.2-.16.33-.21.18-.08.38-.1.58-.06.06.01.12.03.18.06.06.02.12.05.18.09l.15.12c.18.19.29.45.29.71 0 .26-.11.52-.29.71l-.15.12c-.06.04-.12.07-.18.09-.06.03-.12.05-.18.06-.07.01-.14.02-.2.02ZM8.5 18.5c-.13 0-.26-.03-.38-.08-.13-.05-.23-.12-.33-.21-.18-.19-.29-.45-.29-.71 0-.26.11-.52.29-.71.1-.09.2-.16.33-.21.18-.08.38-.1.58-.06.06.01.12.03.18.06.06.02.12.05.18.09l.15.12c.18.19.29.45.29.71 0 .26-.11.52-.29.71-.05.04-.1.09-.15.12-.06.04-.12.07-.18.09-.06.03-.12.05-.18.06-.07.01-.13.02-.2.02ZM12 18.5c-.26 0-.52-.11-.71-.29-.18-.19-.29-.45-.29-.71 0-.26.11-.52.29-.71.37-.37 1.05-.37 1.42 0 .18.19.29.45.29.71 0 .26-.11.52-.29.71-.19.18-.45.29-.71.29ZM15.5 18.5c-.26 0-.52-.11-.71-.29-.18-.19-.29-.45-.29-.71 0-.26.11-.52.29-.71.37-.37 1.05-.37 1.42 0 .18.19.29.45.29.71 0 .26-.11.52-.29.71-.19.18-.45.29-.71.29Z",
		fill: color
	}));
};
var Linear$7 = function Linear(_ref4) {
	var color = _ref4.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M8 2v3M16 2v3M3.5 9.09h17M21 8.5V17c0 3-1.5 5-5 5H8c-3.5 0-5-2-5-5V8.5c0-3 1.5-5 5-5h8c3.5 0 5 2 5 5Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M15.695 13.7h.009M15.695 16.7h.009M11.995 13.7h.01M11.995 16.7h.01M8.294 13.7h.01M8.294 16.7h.01",
		stroke: color,
		strokeWidth: "2",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Outline$7 = function Outline(_ref5) {
	var color = _ref5.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M8 5.75c-.41 0-.75-.34-.75-.75V2c0-.41.34-.75.75-.75s.75.34.75.75v3c0 .41-.34.75-.75.75ZM16 5.75c-.41 0-.75-.34-.75-.75V2c0-.41.34-.75.75-.75s.75.34.75.75v3c0 .41-.34.75-.75.75Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M15 22.75H9c-5.62 0-6.75-2.65-6.75-6.93V9.65c0-4.74 1.6-6.67 5.71-6.9H16.04c4.11.23 5.71 2.16 5.71 6.9v6.17c0 4.28-1.13 6.93-6.75 6.93ZM8 4.25c-2.8.16-4.25 1.04-4.25 5.4v6.17c0 3.83.73 5.43 5.25 5.43h6c4.52 0 5.25-1.6 5.25-5.43V9.65c0-4.35-1.44-5.24-4.27-5.4H8Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M20.75 18.352H3.25c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h17.5c.41 0 .75.34.75.75s-.34.75-.75.75ZM12 8.25c-1.23 0-2.27.67-2.27 1.97 0 .62.29 1.09.73 1.39-.61.36-.96.94-.96 1.62 0 1.24.95 2.01 2.5 2.01 1.54 0 2.5-.77 2.5-2.01 0-.68-.35-1.27-.97-1.62.45-.31.73-.77.73-1.39 0-1.3-1.03-1.97-2.26-1.97Zm0 2.84c-.52 0-.9-.31-.9-.8 0-.5.38-.79.9-.79s.9.29.9.79c0 .49-.38.8-.9.8ZM12 14c-.66 0-1.14-.33-1.14-.93 0-.6.48-.92 1.14-.92.66 0 1.14.33 1.14.92 0 .6-.48.93-1.14.93Z",
		fill: color
	}));
};
var TwoTone$7 = function TwoTone(_ref6) {
	var color = _ref6.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M8 2v3M16 2v3",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M3.5 9.09h17",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M21 8.5V17c0 3-1.5 5-5 5H8c-3.5 0-5-2-5-5V8.5c0-3 1.5-5 5-5h8c3.5 0 5 2 5 5Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M15.694 13.7h.009M15.694 16.7h.009M11.995 13.7h.009M11.995 16.7h.009M8.295 13.7h.01M8.295 16.7h.009",
		stroke: color,
		strokeWidth: "2",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var chooseVariant$7 = function chooseVariant(variant, color) {
	switch (variant) {
		case "Bold": return /*#__PURE__*/ import_react.createElement(Bold$7, { color });
		case "Broken": return /*#__PURE__*/ import_react.createElement(Broken$7, { color });
		case "Bulk": return /*#__PURE__*/ import_react.createElement(Bulk$7, { color });
		case "Linear": return /*#__PURE__*/ import_react.createElement(Linear$7, { color });
		case "Outline": return /*#__PURE__*/ import_react.createElement(Outline$7, { color });
		case "TwoTone": return /*#__PURE__*/ import_react.createElement(TwoTone$7, { color });
		default: return /*#__PURE__*/ import_react.createElement(Linear$7, { color });
	}
};
var Calendar = /*#__PURE__*/ (0, import_react.forwardRef)(function(_ref7, ref) {
	var variant = _ref7.variant, color = _ref7.color, size = _ref7.size, rest = _objectWithoutProperties(_ref7, _excluded$7);
	return /*#__PURE__*/ import_react.createElement("svg", _extends({}, rest, {
		xmlns: "http://www.w3.org/2000/svg",
		ref,
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none"
	}), chooseVariant$7(variant, color));
});
Calendar.propTypes = {
	variant: import_prop_types.default.oneOf([
		"Linear",
		"Bold",
		"Broken",
		"Bulk",
		"Outline",
		"TwoTone"
	]),
	color: import_prop_types.default.string,
	size: import_prop_types.default.oneOfType([import_prop_types.default.string, import_prop_types.default.number])
};
Calendar.defaultProps = {
	variant: "Linear",
	color: "currentColor",
	size: "24"
};
Calendar.displayName = "Calendar";
//#endregion
//#region node_modules/iconsax-react/dist/esm/Clock.js
var _excluded$6 = [
	"variant",
	"color",
	"size"
];
var Bold$6 = function Bold(_ref) {
	var color = _ref.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M12 2C6.49 2 2 6.49 2 12s4.49 10 10 10 10-4.49 10-10S17.51 2 12 2Zm4.35 13.57a.746.746 0 0 1-1.03.26l-3.1-1.85c-.77-.46-1.34-1.47-1.34-2.36v-4.1c0-.41.34-.75.75-.75s.75.34.75.75v4.1c0 .36.3.89.61 1.07l3.1 1.85c.36.21.48.67.26 1.03Z",
		fill: color
	}));
};
var Broken$6 = function Broken(_ref2) {
	var color = _ref2.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "m15.71 15.182-3.1-1.85c-.54-.32-.98-1.09-.98-1.72v-4.1",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M4 6c-1.25 1.67-2 3.75-2 6 0 5.52 4.48 10 10 10s10-4.48 10-10S17.52 2 12 2c-1.43 0-2.8.3-4.03.85",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Bulk$6 = function Bulk(_ref3) {
	var color = _ref3.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M15.71 15.932a.67.67 0 0 1-.38-.11l-3.1-1.85c-.77-.46-1.34-1.47-1.34-2.36v-4.1c0-.41.34-.75.75-.75s.75.34.75.75v4.1c0 .36.3.89.61 1.07l3.1 1.85c.36.21.47.67.26 1.03a.77.77 0 0 1-.65.37Z",
		fill: color
	}));
};
var Linear$6 = function Linear(_ref4) {
	var color = _ref4.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M22 12c0 5.52-4.48 10-10 10S2 17.52 2 12 6.48 2 12 2s10 4.48 10 10Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "m15.71 15.18-3.1-1.85c-.54-.32-.98-1.09-.98-1.72v-4.1",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Outline$6 = function Outline(_ref5) {
	var color = _ref5.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M12 22.75C6.07 22.75 1.25 17.93 1.25 12S6.07 1.25 12 1.25 22.75 6.07 22.75 12 17.93 22.75 12 22.75Zm0-20C6.9 2.75 2.75 6.9 2.75 12S6.9 21.25 12 21.25s9.25-4.15 9.25-9.25S17.1 2.75 12 2.75Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M15.71 15.932a.67.67 0 0 1-.38-.11l-3.1-1.85c-.77-.46-1.34-1.47-1.34-2.36v-4.1c0-.41.34-.75.75-.75s.75.34.75.75v4.1c0 .36.3.89.61 1.07l3.1 1.85c.36.21.47.67.26 1.03a.77.77 0 0 1-.65.37Z",
		fill: color
	}));
};
var TwoTone$6 = function TwoTone(_ref6) {
	var color = _ref6.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M22 12c0 5.52-4.48 10-10 10S2 17.52 2 12 6.48 2 12 2s10 4.48 10 10Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "m15.71 15.182-3.1-1.85c-.54-.32-.98-1.09-.98-1.72v-4.1",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var chooseVariant$6 = function chooseVariant(variant, color) {
	switch (variant) {
		case "Bold": return /*#__PURE__*/ import_react.createElement(Bold$6, { color });
		case "Broken": return /*#__PURE__*/ import_react.createElement(Broken$6, { color });
		case "Bulk": return /*#__PURE__*/ import_react.createElement(Bulk$6, { color });
		case "Linear": return /*#__PURE__*/ import_react.createElement(Linear$6, { color });
		case "Outline": return /*#__PURE__*/ import_react.createElement(Outline$6, { color });
		case "TwoTone": return /*#__PURE__*/ import_react.createElement(TwoTone$6, { color });
		default: return /*#__PURE__*/ import_react.createElement(Linear$6, { color });
	}
};
var Clock = /*#__PURE__*/ (0, import_react.forwardRef)(function(_ref7, ref) {
	var variant = _ref7.variant, color = _ref7.color, size = _ref7.size, rest = _objectWithoutProperties(_ref7, _excluded$6);
	return /*#__PURE__*/ import_react.createElement("svg", _extends({}, rest, {
		xmlns: "http://www.w3.org/2000/svg",
		ref,
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none"
	}), chooseVariant$6(variant, color));
});
Clock.propTypes = {
	variant: import_prop_types.default.oneOf([
		"Linear",
		"Bold",
		"Broken",
		"Bulk",
		"Outline",
		"TwoTone"
	]),
	color: import_prop_types.default.string,
	size: import_prop_types.default.oneOfType([import_prop_types.default.string, import_prop_types.default.number])
};
Clock.defaultProps = {
	variant: "Linear",
	color: "currentColor",
	size: "24"
};
Clock.displayName = "Clock";
//#endregion
//#region node_modules/iconsax-react/dist/esm/Timer.js
var _excluded$5 = [
	"variant",
	"color",
	"size"
];
var Bold$5 = function Bold(_ref) {
	var color = _ref.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M17.39 15.67 13.35 12h-2.71L6.6 15.67a3.602 3.602 0 0 0-.95 4.01A3.63 3.63 0 0 0 9.05 22h5.89c1.52 0 2.85-.91 3.4-2.32.55-1.42.18-2.99-.95-4.01Zm-3.57 2.47h-3.64a.68.68 0 0 1-.68-.68c0-.37.31-.68.68-.68h3.64c.38 0 .68.31.68.68 0 .37-.31.68-.68.68ZM18.35 4.32A3.63 3.63 0 0 0 14.95 2h-5.9a3.63 3.63 0 0 0-2.44 6.33L10.65 12h2.71l4.04-3.67a3.635 3.635 0 0 0 .95-4.01Zm-4.53 2.91h-3.64a.68.68 0 0 1-.68-.68c0-.37.31-.68.68-.68h3.64c.38 0 .68.31.68.68 0 .37-.31.68-.68.68Z",
		fill: color
	}));
};
var Broken$5 = function Broken(_ref2) {
	var color = _ref2.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "m9.61 9.83 7.65 6.95C19.29 18.62 19 22 15.24 22H8.76C5 22 4.71 18.62 6.74 16.78l10.52-9.56C19.29 5.38 19 2 15.24 2H8.76C5 2 4.71 5.38 6.74 7.22",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Bulk$5 = function Bulk(_ref3) {
	var color = _ref3.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M18.35 19.68a3.63 3.63 0 0 1-3.4 2.32h-5.9a3.62 3.62 0 0 1-3.4-2.32c-.55-1.42-.17-2.99.95-4.01L10.65 12h2.71l4.04 3.67a3.635 3.635 0 0 1 .95 4.01Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M13.82 18.141h-3.64a.68.68 0 0 1 0-1.36h3.64c.38 0 .68.31.68.68 0 .37-.31.68-.68.68ZM18.35 4.32A3.63 3.63 0 0 0 14.95 2h-5.9a3.63 3.63 0 0 0-2.44 6.33L10.65 12h2.71l4.04-3.67a3.635 3.635 0 0 0 .95-4.01Zm-4.53 2.91h-3.64a.68.68 0 0 1-.68-.68c0-.37.31-.68.68-.68h3.64c.38 0 .68.31.68.68 0 .37-.31.68-.68.68Z",
		fill: color
	}));
};
var Linear$5 = function Linear(_ref4) {
	var color = _ref4.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M15.24 2H8.76C5 2 4.71 5.38 6.74 7.22l10.52 9.56C19.29 18.62 19 22 15.24 22H8.76C5 22 4.71 18.62 6.74 16.78l10.52-9.56C19.29 5.38 19 2 15.24 2Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Outline$5 = function Outline(_ref5) {
	var color = _ref5.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M15.24 22.75H8.76c-1.89 0-3.27-.79-3.8-2.15-.55-1.42-.04-3.18 1.28-4.37L10.88 12 6.24 7.77C4.92 6.58 4.41 4.82 4.96 3.4c.53-1.37 1.91-2.15 3.8-2.15h6.48c1.89 0 3.27.79 3.8 2.15.55 1.42.04 3.18-1.28 4.37L13.12 12l4.65 4.23c1.31 1.19 1.83 2.95 1.28 4.37-.54 1.36-1.92 2.15-3.81 2.15ZM12 13.01l-4.75 4.32c-.84.77-1.21 1.89-.89 2.72.3.77 1.15 1.2 2.4 1.2h6.48c1.25 0 2.1-.42 2.4-1.2.32-.83-.04-1.95-.89-2.72L12 13.01ZM8.76 2.75c-1.25 0-2.1.42-2.4 1.2-.32.83.04 1.95.89 2.72L12 10.99l4.75-4.32c.84-.77 1.21-1.89.89-2.72-.3-.77-1.15-1.2-2.4-1.2H8.76Z",
		fill: color
	}));
};
var TwoTone$5 = function TwoTone(_ref6) {
	var color = _ref6.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M15.24 2H8.76C5 2 4.71 5.38 6.74 7.22l10.52 9.56C19.29 18.62 19 22 15.24 22H8.76C5 22 4.71 18.62 6.74 16.78l10.52-9.56C19.29 5.38 19 2 15.24 2Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var chooseVariant$5 = function chooseVariant(variant, color) {
	switch (variant) {
		case "Bold": return /*#__PURE__*/ import_react.createElement(Bold$5, { color });
		case "Broken": return /*#__PURE__*/ import_react.createElement(Broken$5, { color });
		case "Bulk": return /*#__PURE__*/ import_react.createElement(Bulk$5, { color });
		case "Linear": return /*#__PURE__*/ import_react.createElement(Linear$5, { color });
		case "Outline": return /*#__PURE__*/ import_react.createElement(Outline$5, { color });
		case "TwoTone": return /*#__PURE__*/ import_react.createElement(TwoTone$5, { color });
		default: return /*#__PURE__*/ import_react.createElement(Linear$5, { color });
	}
};
var Timer = /*#__PURE__*/ (0, import_react.forwardRef)(function(_ref7, ref) {
	var variant = _ref7.variant, color = _ref7.color, size = _ref7.size, rest = _objectWithoutProperties(_ref7, _excluded$5);
	return /*#__PURE__*/ import_react.createElement("svg", _extends({}, rest, {
		xmlns: "http://www.w3.org/2000/svg",
		ref,
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none"
	}), chooseVariant$5(variant, color));
});
Timer.propTypes = {
	variant: import_prop_types.default.oneOf([
		"Linear",
		"Bold",
		"Broken",
		"Bulk",
		"Outline",
		"TwoTone"
	]),
	color: import_prop_types.default.string,
	size: import_prop_types.default.oneOfType([import_prop_types.default.string, import_prop_types.default.number])
};
Timer.defaultProps = {
	variant: "Linear",
	color: "currentColor",
	size: "24"
};
Timer.displayName = "Timer";
//#endregion
//#region node_modules/iconsax-react/dist/esm/Link2.js
var _excluded$4 = [
	"variant",
	"color",
	"size"
];
var Bold$4 = function Bold(_ref) {
	var color = _ref.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M7.25 12c0-.41.34-.75.75-.75h3V7.5c0-.55-.45-1-1-1H7.77C4.62 6.5 1.88 9.08 2 12.22a5.5 5.5 0 0 0 1.61 3.67c1 .99 2.37 1.61 3.89 1.61H10c.55 0 1-.45 1-1v-3.75H8c-.41 0-.75-.34-.75-.75ZM20.39 8.11c-1-.99-2.37-1.61-3.89-1.61H14c-.55 0-1 .45-1 1v3.75h3c.41 0 .75.34.75.75s-.34.75-.75.75h-3v3.75c0 .55.45 1 1 1h2.23c3.15 0 5.89-2.58 5.76-5.72a5.49 5.49 0 0 0-1.6-3.67ZM13 11.25h-2v1.5h2v-1.5Z",
		fill: color
	}));
};
var Broken$4 = function Broken(_ref2) {
	var color = _ref2.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M14.988 17.5h1.51c3.02 0 5.5-2.47 5.5-5.5 0-3.02-2.47-5.5-5.5-5.5h-1.51M2.37 10.012c-.24.62-.37 1.29-.37 1.99 0 3.02 2.47 5.5 5.5 5.5H9M9 6.5H7.5c-.83 0-1.61.18-2.32.51M8 12h8",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Bulk$4 = function Bulk(_ref3) {
	var color = _ref3.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M15.408 18.592c-.4 0-.73-.33-.73-.73 0-.4.33-.73.73-.73 2.82 0 5.12-2.3 5.12-5.12 0-2.82-2.3-5.12-5.12-5.12a5.13 5.13 0 0 0-5.12 5.12c0 .4-.33.73-.73.73-.4 0-.73-.33-.73-.73 0-3.63 2.95-6.59 6.59-6.59 3.64 0 6.58 2.95 6.58 6.58s-2.95 6.59-6.59 6.59Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M22 12a6.59 6.59 0 0 1-6.59 6.59c-1.25 0-2.42-.35-3.41-.96A6.57 6.57 0 0 0 15.17 12 6.57 6.57 0 0 0 12 6.37c1-.6 2.17-.96 3.41-.96A6.59 6.59 0 0 1 22 12Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M8.59 5.41c.4 0 .73.33.73.73 0 .4-.33.73-.73.73a5.13 5.13 0 0 0-5.12 5.12c0 2.82 2.3 5.12 5.12 5.12 2.82 0 5.12-2.3 5.12-5.12 0-.4.33-.73.73-.73.4 0 .73.33.73.73 0 3.63-2.95 6.59-6.59 6.59C4.94 18.58 2 15.63 2 12s2.95-6.59 6.59-6.59Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".5",
		d: "M15.17 12A6.57 6.57 0 0 1 12 17.63c-1 .6-2.17.96-3.41.96A6.59 6.59 0 0 1 2 12a6.59 6.59 0 0 1 6.59-6.59c1.24 0 2.41.36 3.41.96A6.57 6.57 0 0 1 15.17 12Z",
		fill: color
	}));
};
var Linear$4 = function Linear(_ref4) {
	var color = _ref4.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M13.5 12c0 3.18-2.57 5.75-5.75 5.75S2 15.18 2 12s2.57-5.75 5.75-5.75",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M10 12c0-3.31 2.69-6 6-6s6 2.69 6 6-2.69 6-6 6",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Outline$4 = function Outline(_ref5) {
	var color = _ref5.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M8.99 21.501c-1.66 0-3.33-.63-4.6-1.9-2.53-2.54-2.53-6.66 0-9.19.29-.29.77-.29 1.06 0 .29.29.29.77 0 1.06a5.003 5.003 0 0 0 0 7.07 5.003 5.003 0 0 0 7.07 0c.94-.94 1.46-2.2 1.46-3.54 0-1.33-.52-2.59-1.46-3.54a.754.754 0 0 1 0-1.06c.29-.29.77-.29 1.06 0a6.45 6.45 0 0 1 1.9 4.6c0 1.74-.68 3.37-1.9 4.6a6.432 6.432 0 0 1-4.59 1.9Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M19.068 14.158c-.19 0-.38-.07-.53-.22a.754.754 0 0 1 0-1.06c2.05-2.05 2.05-5.38 0-7.42-2.05-2.05-5.38-2.05-7.42 0a5.22 5.22 0 0 0-1.54 3.71c0 1.4.55 2.72 1.54 3.71.29.29.29.77 0 1.06-.29.29-.77.29-1.06 0a6.719 6.719 0 0 1-1.98-4.77c0-1.8.7-3.5 1.98-4.77 2.63-2.63 6.91-2.63 9.55 0 2.63 2.63 2.63 6.92 0 9.55-.15.14-.35.21-.54.21Z",
		fill: color
	}));
};
var TwoTone$4 = function TwoTone(_ref6) {
	var color = _ref6.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M13.5 12c0 3.18-2.57 5.75-5.75 5.75S2 15.18 2 12s2.57-5.75 5.75-5.75",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M10 12c0-3.31 2.69-6 6-6s6 2.69 6 6-2.69 6-6 6",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var chooseVariant$4 = function chooseVariant(variant, color) {
	switch (variant) {
		case "Bold": return /*#__PURE__*/ import_react.createElement(Bold$4, { color });
		case "Broken": return /*#__PURE__*/ import_react.createElement(Broken$4, { color });
		case "Bulk": return /*#__PURE__*/ import_react.createElement(Bulk$4, { color });
		case "Linear": return /*#__PURE__*/ import_react.createElement(Linear$4, { color });
		case "Outline": return /*#__PURE__*/ import_react.createElement(Outline$4, { color });
		case "TwoTone": return /*#__PURE__*/ import_react.createElement(TwoTone$4, { color });
		default: return /*#__PURE__*/ import_react.createElement(Linear$4, { color });
	}
};
var Link2 = /*#__PURE__*/ (0, import_react.forwardRef)(function(_ref7, ref) {
	var variant = _ref7.variant, color = _ref7.color, size = _ref7.size, rest = _objectWithoutProperties(_ref7, _excluded$4);
	return /*#__PURE__*/ import_react.createElement("svg", _extends({}, rest, {
		xmlns: "http://www.w3.org/2000/svg",
		ref,
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none"
	}), chooseVariant$4(variant, color));
});
Link2.propTypes = {
	variant: import_prop_types.default.oneOf([
		"Linear",
		"Bold",
		"Broken",
		"Bulk",
		"Outline",
		"TwoTone"
	]),
	color: import_prop_types.default.string,
	size: import_prop_types.default.oneOfType([import_prop_types.default.string, import_prop_types.default.number])
};
Link2.defaultProps = {
	variant: "Linear",
	color: "currentColor",
	size: "24"
};
Link2.displayName = "Link2";
//#endregion
//#region node_modules/iconsax-react/dist/esm/Profile.js
var _excluded$3 = [
	"variant",
	"color",
	"size"
];
var Bold$3 = function Bold(_ref) {
	var color = _ref.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M12 2C9.38 2 7.25 4.13 7.25 6.75c0 2.57 2.01 4.65 4.63 4.74.08-.01.16-.01.22 0h.07a4.738 4.738 0 0 0 4.58-4.74C16.75 4.13 14.62 2 12 2ZM17.08 14.149c-2.79-1.86-7.34-1.86-10.15 0-1.27.85-1.97 2-1.97 3.23s.7 2.37 1.96 3.21c1.4.94 3.24 1.41 5.08 1.41 1.84 0 3.68-.47 5.08-1.41 1.26-.85 1.96-1.99 1.96-3.23-.01-1.23-.7-2.37-1.96-3.21Z",
		fill: color
	}));
};
var Broken$3 = function Broken(_ref2) {
	var color = _ref2.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M15.68 3.96c.48.71.76 1.56.76 2.48-.01 2.4-1.9 4.35-4.28 4.43-.1-.01-.22-.01-.33 0-2.21-.07-4-1.76-4.24-3.92C7.3 4.38 9.41 2 11.99 2M6.99 14.56c-2.42 1.62-2.42 4.26 0 5.87 2.75 1.84 7.26 1.84 10.01 0 2.42-1.62 2.42-4.26 0-5.87-2.73-1.83-7.24-1.83-10.01 0Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Bulk$3 = function Bulk(_ref3) {
	var color = _ref3.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M12 2C9.38 2 7.25 4.13 7.25 6.75c0 2.57 2.01 4.65 4.63 4.74.08-.01.16-.01.22 0h.07a4.738 4.738 0 0 0 4.58-4.74C16.75 4.13 14.62 2 12 2Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M17.08 14.149c-2.79-1.86-7.34-1.86-10.15 0-1.27.85-1.97 2-1.97 3.23s.7 2.37 1.96 3.21c1.4.94 3.24 1.41 5.08 1.41 1.84 0 3.68-.47 5.08-1.41 1.26-.85 1.96-1.99 1.96-3.23-.01-1.23-.7-2.37-1.96-3.21Z",
		fill: color
	}));
};
var Linear$3 = function Linear(_ref4) {
	var color = _ref4.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M12.16 10.87c-.1-.01-.22-.01-.33 0a4.42 4.42 0 0 1-4.27-4.43C7.56 3.99 9.54 2 12 2a4.435 4.435 0 0 1 .16 8.87ZM7.16 14.56c-2.42 1.62-2.42 4.26 0 5.87 2.75 1.84 7.26 1.84 10.01 0 2.42-1.62 2.42-4.26 0-5.87-2.74-1.83-7.25-1.83-10.01 0Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Outline$3 = function Outline(_ref5) {
	var color = _ref5.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M12.159 11.62h-.08a.543.543 0 0 0-.18 0c-2.9-.09-5.09-2.37-5.09-5.18 0-2.86 2.33-5.19 5.19-5.19 2.86 0 5.19 2.33 5.19 5.19-.01 2.81-2.21 5.09-5 5.18h-.03Zm-.16-8.87a3.7 3.7 0 0 0-3.69 3.69c0 2 1.56 3.61 3.55 3.68.05-.01.19-.01.32 0 1.96-.09 3.5-1.7 3.51-3.68a3.7 3.7 0 0 0-3.69-3.69ZM12.172 22.55c-1.96 0-3.93-.5-5.42-1.5-1.39-.92-2.15-2.18-2.15-3.55 0-1.37.76-2.64 2.15-3.57 3-1.99 7.86-1.99 10.84 0 1.38.92 2.15 2.18 2.15 3.55 0 1.37-.76 2.64-2.15 3.57-1.5 1-3.46 1.5-5.42 1.5Zm-4.59-7.36c-.96.64-1.48 1.46-1.48 2.32 0 .85.53 1.67 1.48 2.3 2.49 1.67 6.69 1.67 9.18 0 .96-.64 1.48-1.46 1.48-2.32 0-.85-.53-1.67-1.48-2.3-2.49-1.66-6.69-1.66-9.18 0Z",
		fill: color
	}));
};
var TwoTone$3 = function TwoTone(_ref6) {
	var color = _ref6.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M12.159 10.87c-.1-.01-.22-.01-.33 0a4.42 4.42 0 0 1-4.27-4.43c0-2.45 1.98-4.44 4.44-4.44a4.435 4.435 0 0 1 .16 8.87Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M7.159 14.56c-2.42 1.62-2.42 4.26 0 5.87 2.75 1.84 7.26 1.84 10.01 0 2.42-1.62 2.42-4.26 0-5.87-2.74-1.83-7.25-1.83-10.01 0Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var chooseVariant$3 = function chooseVariant(variant, color) {
	switch (variant) {
		case "Bold": return /*#__PURE__*/ import_react.createElement(Bold$3, { color });
		case "Broken": return /*#__PURE__*/ import_react.createElement(Broken$3, { color });
		case "Bulk": return /*#__PURE__*/ import_react.createElement(Bulk$3, { color });
		case "Linear": return /*#__PURE__*/ import_react.createElement(Linear$3, { color });
		case "Outline": return /*#__PURE__*/ import_react.createElement(Outline$3, { color });
		case "TwoTone": return /*#__PURE__*/ import_react.createElement(TwoTone$3, { color });
		default: return /*#__PURE__*/ import_react.createElement(Linear$3, { color });
	}
};
var Profile = /*#__PURE__*/ (0, import_react.forwardRef)(function(_ref7, ref) {
	var variant = _ref7.variant, color = _ref7.color, size = _ref7.size, rest = _objectWithoutProperties(_ref7, _excluded$3);
	return /*#__PURE__*/ import_react.createElement("svg", _extends({}, rest, {
		xmlns: "http://www.w3.org/2000/svg",
		ref,
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none"
	}), chooseVariant$3(variant, color));
});
Profile.propTypes = {
	variant: import_prop_types.default.oneOf([
		"Linear",
		"Bold",
		"Broken",
		"Bulk",
		"Outline",
		"TwoTone"
	]),
	color: import_prop_types.default.string,
	size: import_prop_types.default.oneOfType([import_prop_types.default.string, import_prop_types.default.number])
};
Profile.defaultProps = {
	variant: "Linear",
	color: "currentColor",
	size: "24"
};
Profile.displayName = "Profile";
//#endregion
//#region node_modules/iconsax-react/dist/esm/UserAdd.js
var _excluded$2 = [
	"variant",
	"color",
	"size"
];
var Bold$2 = function Bold(_ref) {
	var color = _ref.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M12 15c-5.01 0-9.09 3.36-9.09 7.5 0 .28.22.5.5.5h17.18c.28 0 .5-.22.5-.5 0-4.14-4.08-7.5-9.09-7.5ZM15.71 3.66A4.948 4.948 0 0 0 12 2c-1.4 0-2.68.57-3.59 1.51C7.54 4.41 7 5.65 7 7c0 .94.26 1.82.73 2.57.25.43.57.82.95 1.14.87.8 2.03 1.29 3.32 1.29 1.83 0 3.41-.98 4.28-2.43.26-.43.46-.91.57-1.41.1-.37.15-.76.15-1.16 0-1.28-.49-2.45-1.29-3.34Zm-1.84 4.26h-.93v.97a.939.939 0 1 1-1.88 0v-.97h-.93a.939.939 0 1 1 0-1.88h.93v-.89a.939.939 0 1 1 1.88 0v.89h.93a.939.939 0 1 1 0 1.88Z",
		fill: color
	}));
};
var Broken$2 = function Broken(_ref2) {
	var color = _ref2.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M15.02 3.01A4.944 4.944 0 0 0 12 2C9.24 2 7 4.24 7 7s2.24 5 5 5 5-2.24 5-5M3.41 22c0-3.87 3.85-7 8.59-7 .96 0 1.89.13 2.76.37",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M22 18c0 .32-.04.63-.12.93-.09.4-.25.79-.46 1.13A3.97 3.97 0 0 1 18 22a3.92 3.92 0 0 1-2.66-1.03c-.3-.26-.56-.57-.76-.91A3.92 3.92 0 0 1 14 18a3.995 3.995 0 0 1 4-4c1.18 0 2.25.51 2.97 1.33.64.71 1.03 1.65 1.03 2.67ZM19.492 17.98h-2.98M18 16.52v2.99",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Bulk$2 = function Bulk(_ref3) {
	var color = _ref3.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M21.09 21.5c0 .28-.22.5-.5.5H3.41c-.28 0-.5-.22-.5-.5 0-4.14 4.08-7.5 9.09-7.5 1.03 0 2.03.14 2.95.41-.59.7-.95 1.61-.95 2.59 0 .75.21 1.46.58 2.06.2.34.46.65.76.91.7.64 1.63 1.03 2.66 1.03 1.12 0 2.13-.46 2.85-1.2.16.54.24 1.11.24 1.7Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M20.97 14.33A3.944 3.944 0 0 0 18 13a3.995 3.995 0 0 0-4 4c0 .75.21 1.46.58 2.06.2.34.46.65.76.91.7.64 1.63 1.03 2.66 1.03 1.46 0 2.73-.78 3.42-1.94.21-.34.37-.73.46-1.13.08-.3.12-.61.12-.93 0-1.02-.39-1.96-1.03-2.67Zm-1.47 3.4h-.75v.78c0 .41-.34.75-.75.75s-.75-.34-.75-.75v-.78h-.75c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h.75v-.71c0-.41.34-.75.75-.75s.75.34.75.75v.71h.75c.41 0 .75.34.75.75s-.34.75-.75.75ZM12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z",
		fill: color
	}));
};
var Linear$2 = function Linear(_ref4) {
	var color = _ref4.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10ZM3.41 22c0-3.87 3.85-7 8.59-7 .96 0 1.89.13 2.76.37",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M22 18c0 .32-.04.63-.12.93-.09.4-.25.79-.46 1.13A3.97 3.97 0 0 1 18 22a3.92 3.92 0 0 1-2.66-1.03c-.3-.26-.56-.57-.76-.91A3.92 3.92 0 0 1 14 18a3.995 3.995 0 0 1 4-4c1.18 0 2.25.51 2.97 1.33.64.71 1.03 1.65 1.03 2.67ZM19.49 17.98h-2.98M18 16.52v2.99",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Outline$2 = function Outline(_ref5) {
	var color = _ref5.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M12 12.75c-3.17 0-5.75-2.58-5.75-5.75S8.83 1.25 12 1.25 17.75 3.83 17.75 7s-2.58 5.75-5.75 5.75Zm0-10A4.26 4.26 0 0 0 7.75 7 4.26 4.26 0 0 0 12 11.25 4.26 4.26 0 0 0 16.25 7 4.26 4.26 0 0 0 12 2.75ZM3.41 22.75c-.41 0-.75-.34-.75-.75 0-4.27 4.19-7.75 9.34-7.75 1.01 0 2 .13 2.96.4.4.11.63.52.52.92-.11.4-.52.63-.92.52-.82-.23-1.68-.34-2.56-.34-4.32 0-7.84 2.8-7.84 6.25 0 .41-.34.75-.75.75Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M18 22.75a4.7 4.7 0 0 1-3.17-1.23c-.35-.3-.66-.67-.9-1.08-.44-.72-.68-1.57-.68-2.44 0-1.25.48-2.42 1.34-3.31.9-.93 2.11-1.44 3.41-1.44 1.36 0 2.65.58 3.53 1.58A4.74 4.74 0 0 1 22.75 18c0 .38-.05.76-.15 1.12-.1.45-.29.92-.55 1.33-.83 1.42-2.39 2.3-4.05 2.3Zm0-8a3.241 3.241 0 0 0-2.78 4.92c.16.28.37.53.61.74.6.55 1.37.85 2.17.85 1.13 0 2.2-.6 2.78-1.57.17-.28.3-.6.37-.91.07-.26.1-.51.1-.77 0-.8-.3-1.57-.84-2.17-.6-.7-1.48-1.09-2.41-1.09Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M19.498 18.73h-2.99c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h2.99c.41 0 .75.34.75.75s-.34.75-.75.75Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M18 20.26c-.41 0-.75-.34-.75-.75v-2.99c0-.41.34-.75.75-.75s.75.34.75.75v2.99c0 .42-.34.75-.75.75Z",
		fill: color
	}));
};
var TwoTone$2 = function TwoTone(_ref6) {
	var color = _ref6.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M3.41 22c0-3.87 3.85-7 8.59-7 .96 0 1.89.13 2.76.37",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M22 18c0 .32-.04.63-.12.93-.09.4-.25.79-.46 1.13A3.97 3.97 0 0 1 18 22a3.92 3.92 0 0 1-2.66-1.03c-.3-.26-.56-.57-.76-.91A3.92 3.92 0 0 1 14 18a3.995 3.995 0 0 1 4-4c1.18 0 2.25.51 2.97 1.33.64.71 1.03 1.65 1.03 2.67ZM19.492 17.98h-2.98M18 16.52v2.99",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var chooseVariant$2 = function chooseVariant(variant, color) {
	switch (variant) {
		case "Bold": return /*#__PURE__*/ import_react.createElement(Bold$2, { color });
		case "Broken": return /*#__PURE__*/ import_react.createElement(Broken$2, { color });
		case "Bulk": return /*#__PURE__*/ import_react.createElement(Bulk$2, { color });
		case "Linear": return /*#__PURE__*/ import_react.createElement(Linear$2, { color });
		case "Outline": return /*#__PURE__*/ import_react.createElement(Outline$2, { color });
		case "TwoTone": return /*#__PURE__*/ import_react.createElement(TwoTone$2, { color });
		default: return /*#__PURE__*/ import_react.createElement(Linear$2, { color });
	}
};
var UserAdd = /*#__PURE__*/ (0, import_react.forwardRef)(function(_ref7, ref) {
	var variant = _ref7.variant, color = _ref7.color, size = _ref7.size, rest = _objectWithoutProperties(_ref7, _excluded$2);
	return /*#__PURE__*/ import_react.createElement("svg", _extends({}, rest, {
		xmlns: "http://www.w3.org/2000/svg",
		ref,
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none"
	}), chooseVariant$2(variant, color));
});
UserAdd.propTypes = {
	variant: import_prop_types.default.oneOf([
		"Linear",
		"Bold",
		"Broken",
		"Bulk",
		"Outline",
		"TwoTone"
	]),
	color: import_prop_types.default.string,
	size: import_prop_types.default.oneOfType([import_prop_types.default.string, import_prop_types.default.number])
};
UserAdd.defaultProps = {
	variant: "Linear",
	color: "currentColor",
	size: "24"
};
UserAdd.displayName = "UserAdd";
//#endregion
//#region node_modules/iconsax-react/dist/esm/Radio.js
var _excluded$1 = [
	"variant",
	"color",
	"size"
];
var Bold$1 = function Bold(_ref) {
	var color = _ref.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M7.75 2v3H7c-.26 0-.51.01-.75.05V2c0-.41.34-.75.75-.75s.75.34.75.75Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M17 5H7c-.26 0-.51.01-.75.05C3.67 5.35 2 7.26 2 10v7c0 3 2 5 5 5h10c3 0 5-2 5-5v-7c0-3-2-5-5-5ZM7.88 16a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5Zm6.5.25h-.5c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h.5c.41 0 .75.34.75.75s-.34.75-.75.75Zm3.5 0h-.5c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h.5c.41 0 .75.34.75.75s-.34.75-.75.75Zm0-4h-4c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h4c.41 0 .75.34.75.75s-.34.75-.75.75Z",
		fill: color
	}));
};
var Broken$1 = function Broken(_ref2) {
	var color = _ref2.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M2 14.05V17c0 3 2 5 5 5h10c3 0 5-2 5-5v-7c0-3-2-5-5-5H7c-3 0-5 2-5 5M7 2v3",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M8.5 16a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 2.5 2.5M14.5 11h4M14.5 15h.5M18 15h.5",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Bulk$1 = function Bulk(_ref3) {
	var color = _ref3.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M22 10v7c0 3-2 5-5 5H7c-3 0-5-2-5-5v-7c0-2.74 1.67-4.65 4.25-4.95.24-.04.49-.05.75-.05h10c3 0 5 2 5 5Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M7.75 2v3H7c-.26 0-.51.01-.75.05V2c0-.41.34-.75.75-.75s.75.34.75.75ZM7.879 16a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM17.879 12.25h-4c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h4c.41 0 .75.34.75.75s-.34.75-.75.75ZM14.379 16.25h-.5c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h.5c.41 0 .75.34.75.75s-.34.75-.75.75ZM17.879 16.25h-.5c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h.5c.41 0 .75.34.75.75s-.34.75-.75.75Z",
		fill: color
	}));
};
var Linear$1 = function Linear(_ref4) {
	var color = _ref4.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M17 5H7c-3 0-5 2-5 5v7c0 3 2 5 5 5h10c3 0 5-2 5-5v-7c0-3-2-5-5-5ZM7 2v3",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M8.5 16a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM14.5 11h4M14.5 15h.5M18 15h.5",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Outline$1 = function Outline(_ref5) {
	var color = _ref5.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M17 22.75H7c-3.44 0-5.75-2.31-5.75-5.75v-7c0-3.44 2.31-5.75 5.75-5.75h10c3.44 0 5.75 2.31 5.75 5.75v7c0 3.44-2.31 5.75-5.75 5.75Zm-10-17c-2.58 0-4.25 1.67-4.25 4.25v7c0 2.58 1.67 4.25 4.25 4.25h10c2.58 0 4.25-1.67 4.25-4.25v-7c0-2.58-1.67-4.25-4.25-4.25H7Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M7 5.75c-.41 0-.75-.34-.75-.75V2c0-.41.34-.75.75-.75s.75.34.75.75v3c0 .41-.34.75-.75.75ZM8.5 16.75c-1.79 0-3.25-1.46-3.25-3.25s1.46-3.25 3.25-3.25 3.25 1.46 3.25 3.25-1.46 3.25-3.25 3.25Zm0-5c-.96 0-1.75.79-1.75 1.75s.79 1.75 1.75 1.75 1.75-.79 1.75-1.75-.79-1.75-1.75-1.75ZM18.5 11.75h-4c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h4c.41 0 .75.34.75.75s-.34.75-.75.75ZM15 15.75h-.5c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h.5c.41 0 .75.34.75.75s-.34.75-.75.75ZM18.5 15.75H18c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h.5c.41 0 .75.34.75.75s-.34.75-.75.75Z",
		fill: color
	}));
};
var TwoTone$1 = function TwoTone(_ref6) {
	var color = _ref6.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M17 5H7c-3 0-5 2-5 5v7c0 3 2 5 5 5h10c3 0 5-2 5-5v-7c0-3-2-5-5-5ZM7 2v3",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M8.5 16a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM14.5 11h4M14.5 15h.5M18 15h.5",
		stroke: color,
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var chooseVariant$1 = function chooseVariant(variant, color) {
	switch (variant) {
		case "Bold": return /*#__PURE__*/ import_react.createElement(Bold$1, { color });
		case "Broken": return /*#__PURE__*/ import_react.createElement(Broken$1, { color });
		case "Bulk": return /*#__PURE__*/ import_react.createElement(Bulk$1, { color });
		case "Linear": return /*#__PURE__*/ import_react.createElement(Linear$1, { color });
		case "Outline": return /*#__PURE__*/ import_react.createElement(Outline$1, { color });
		case "TwoTone": return /*#__PURE__*/ import_react.createElement(TwoTone$1, { color });
		default: return /*#__PURE__*/ import_react.createElement(Linear$1, { color });
	}
};
var Radio = /*#__PURE__*/ (0, import_react.forwardRef)(function(_ref7, ref) {
	var variant = _ref7.variant, color = _ref7.color, size = _ref7.size, rest = _objectWithoutProperties(_ref7, _excluded$1);
	return /*#__PURE__*/ import_react.createElement("svg", _extends({}, rest, {
		xmlns: "http://www.w3.org/2000/svg",
		ref,
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none"
	}), chooseVariant$1(variant, color));
});
Radio.propTypes = {
	variant: import_prop_types.default.oneOf([
		"Linear",
		"Bold",
		"Broken",
		"Bulk",
		"Outline",
		"TwoTone"
	]),
	color: import_prop_types.default.string,
	size: import_prop_types.default.oneOfType([import_prop_types.default.string, import_prop_types.default.number])
};
Radio.defaultProps = {
	variant: "Linear",
	color: "currentColor",
	size: "24"
};
Radio.displayName = "Radio";
//#endregion
//#region node_modules/iconsax-react/dist/esm/CloudCross.js
var _excluded = [
	"variant",
	"color",
	"size"
];
var Bold = function Bold(_ref) {
	var color = _ref.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M20.17 17.57c-.53.49-1.14.86-1.8 1.11-.66.25-1.37-.23-1.37-.94v-1.32a3.53 3.53 0 0 0-3.53-3.53h-2.94A3.53 3.53 0 0 0 7 16.42V18c0 .55-.45 1-1 1h-.45C3.1 18.63 2 16.64 2 14.86c0-1.68.98-3.54 3.11-4.06-.59-2.33-.09-4.52 1.43-6.11 1.73-1.81 4.49-2.53 6.87-1.79 2.19.67 3.73 2.47 4.28 4.97 1.91.43 3.44 1.87 4.05 3.87.66 2.17.06 4.4-1.57 5.83Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M13.47 14.39h-2.94c-1.27 0-2.03.76-2.03 2.03v2.94c0 1.27.76 2.03 2.03 2.03h2.94c1.27 0 2.03-.76 2.03-2.03v-2.94c0-1.27-.76-2.03-2.03-2.03Zm.5 4.55c.25.25.25.66 0 .91a.667.667 0 0 1-.91 0L12 18.79l-1.05 1.06a.667.667 0 0 1-.91 0 .646.646 0 0 1 0-.91l1.06-1.06-1.06-1.05a.646.646 0 0 1 0-.91c.25-.25.66-.25.91 0L12 16.98l1.06-1.06c.25-.25.66-.25.91 0s.25.66 0 .91l-1.06 1.05 1.06 1.06Z",
		fill: color
	}));
};
var Broken = function Broken(_ref2) {
	var color = _ref2.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "m12.389 18.59-2.83 2.82M12.389 21.41l-2.83-2.82M11.998 3.98c-3.99-.34-8.34 3.11-6.38 8.58M16.61 20c1.34.01 2.63-.49 3.62-1.39 3.27-2.86 1.52-8.6-2.79-9.14-.24-1.45-.77-2.59-1.48-3.45M7.28 12.97c-.53-.27-1.12-.41-1.71-.4-4.66.33-4.65 7.11 0 7.44",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M15.82 9.89c.52-.26 1.08-.4 1.66-.41",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Bulk = function Bulk(_ref3) {
	var color = _ref3.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M13.47 14.39h-2.94c-1.27 0-2.03.76-2.03 2.03v2.94c0 1.27.76 2.03 2.03 2.03h2.94c1.27 0 2.03-.76 2.03-2.03v-2.94c0-1.27-.76-2.03-2.03-2.03Zm.5 4.55c.25.25.25.66 0 .91a.667.667 0 0 1-.91 0L12 18.79l-1.05 1.06a.667.667 0 0 1-.91 0 .646.646 0 0 1 0-.91l1.06-1.06-1.06-1.05a.646.646 0 0 1 0-.91c.25-.25.66-.25.91 0L12 16.98l1.06-1.06c.25-.25.66-.25.91 0s.25.66 0 .91l-1.06 1.05 1.06 1.06Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		opacity: ".4",
		d: "M21.74 11.74c-.61-2-2.13-3.44-4.04-3.87-.56-2.5-2.1-4.29-4.28-4.97-2.38-.73-5.14-.02-6.87 1.79-1.53 1.59-2.03 3.78-1.44 6.11C2.98 11.32 2 13.18 2 14.86c0 1.88 1.23 3.99 3.97 4.18H8.5v-2.63c0-1.27.76-2.03 2.03-2.03h2.94c1.27 0 2.03.76 2.03 2.03v2.63H16.35c1.42 0 2.78-.53 3.82-1.48 1.63-1.42 2.23-3.65 1.57-5.82Z",
		fill: color
	}));
};
var Linear = function Linear(_ref4) {
	var color = _ref4.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M16.61 20c1.34.01 2.63-.49 3.62-1.39 3.27-2.86 1.52-8.6-2.79-9.14C15.9.13 2.43 3.67 5.62 12.56",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M7.28 12.97c-.53-.27-1.12-.41-1.71-.4-4.66.33-4.65 7.11 0 7.44M15.82 9.89c.52-.26 1.08-.4 1.66-.41M12.39 18.59l-2.83 2.82M12.39 21.41l-2.83-2.82",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}));
};
var Outline = function Outline(_ref5) {
	var color = _ref5.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M16.652 20.752h-.04c-.41 0-.75-.34-.74-.76 0-.41.34-.74.75-.74h.04c1.14 0 2.23-.42 3.07-1.2 1.55-1.36 1.66-3.3 1.24-4.67-.42-1.37-1.58-2.92-3.61-3.18a.753.753 0 0 1-.65-.62c-.4-2.39-1.69-4.04-3.63-4.64-2.02-.62-4.35-.01-5.81 1.52-1.42 1.49-1.75 3.56-.93 5.85a.75.75 0 1 1-1.41.51c-1.01-2.81-.55-5.5 1.26-7.39 1.84-1.93 4.79-2.7 7.34-1.91 2.33.72 3.98 2.64 4.57 5.3 2.04.46 3.67 2 4.32 4.13.71 2.32.06 4.7-1.67 6.22a6.136 6.136 0 0 1-4.1 1.58Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M5.568 20.749h-.05c-2.88-.2-4.19-2.46-4.19-4.47s1.31-4.26 4.19-4.47c.75-.01 1.47.16 2.11.48.37.19.51.64.33 1.01-.19.37-.64.51-1.01.33-.42-.22-.91-.31-1.36-.32-1.89.14-2.75 1.59-2.75 2.97 0 1.38.86 2.83 2.8 2.97.41.03.72.39.69.8-.04.4-.37.7-.76.7ZM15.819 10.639c-.27 0-.54-.15-.67-.42a.746.746 0 0 1 .34-1.01c.61-.31 1.3-.48 1.98-.49.39.02.76.32.76.74.01.41-.32.76-.74.76-.46.01-.92.12-1.34.33-.1.07-.22.09-.33.09ZM9.56 22.16c-.19 0-.38-.07-.53-.22a.754.754 0 0 1 0-1.06l2.83-2.83c.29-.29.77-.29 1.06 0 .29.29.29.77 0 1.06l-2.83 2.83c-.15.15-.34.22-.53.22Z",
		fill: color
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M12.39 22.16c-.19 0-.38-.07-.53-.22l-2.83-2.83a.754.754 0 0 1 0-1.06c.29-.29.77-.29 1.06 0l2.83 2.83c.29.29.29.77 0 1.06-.15.15-.34.22-.53.22Z",
		fill: color
	}));
};
var TwoTone = function TwoTone(_ref6) {
	var color = _ref6.color;
	return /*#__PURE__*/ import_react.createElement(import_react.Fragment, null, /*#__PURE__*/ import_react.createElement("path", {
		d: "M16.61 19.999c1.34.01 2.63-.49 3.62-1.39 3.27-2.86 1.52-8.6-2.79-9.14-1.54-9.34-15.01-5.8-11.82 3.09",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("path", {
		d: "M7.28 12.97c-.53-.27-1.12-.41-1.71-.4-4.66.33-4.65 7.11 0 7.44M15.82 9.89c.52-.26 1.08-.4 1.66-.41",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}), /*#__PURE__*/ import_react.createElement("g", {
		opacity: ".4",
		stroke: color,
		strokeWidth: "1.5",
		strokeMiterlimit: "10",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	}, /*#__PURE__*/ import_react.createElement("path", { d: "m12.393 18.59-2.83 2.82M12.393 21.41l-2.83-2.82" })));
};
var chooseVariant = function chooseVariant(variant, color) {
	switch (variant) {
		case "Bold": return /*#__PURE__*/ import_react.createElement(Bold, { color });
		case "Broken": return /*#__PURE__*/ import_react.createElement(Broken, { color });
		case "Bulk": return /*#__PURE__*/ import_react.createElement(Bulk, { color });
		case "Linear": return /*#__PURE__*/ import_react.createElement(Linear, { color });
		case "Outline": return /*#__PURE__*/ import_react.createElement(Outline, { color });
		case "TwoTone": return /*#__PURE__*/ import_react.createElement(TwoTone, { color });
		default: return /*#__PURE__*/ import_react.createElement(Linear, { color });
	}
};
var CloudCross = /*#__PURE__*/ (0, import_react.forwardRef)(function(_ref7, ref) {
	var variant = _ref7.variant, color = _ref7.color, size = _ref7.size, rest = _objectWithoutProperties(_ref7, _excluded);
	return /*#__PURE__*/ import_react.createElement("svg", _extends({}, rest, {
		xmlns: "http://www.w3.org/2000/svg",
		ref,
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none"
	}), chooseVariant(variant, color));
});
CloudCross.propTypes = {
	variant: import_prop_types.default.oneOf([
		"Linear",
		"Bold",
		"Broken",
		"Bulk",
		"Outline",
		"TwoTone"
	]),
	color: import_prop_types.default.string,
	size: import_prop_types.default.oneOfType([import_prop_types.default.string, import_prop_types.default.number])
};
CloudCross.defaultProps = {
	variant: "Linear",
	color: "currentColor",
	size: "24"
};
CloudCross.displayName = "CloudCross";
//#endregion
export { Crown as A, Activity as B, WifiSquare as C, Home2 as D, Instagram as E, DocumentText as F, ArrowRight as G, Export as H, DocumentDownload as I, ArrowLeft2 as J, ArrowRight2 as K, Mobile as L, Add as M, Sms as N, Flash as O, Box as P, Gameboy as R, Warning2 as S, TickCircle as T, ArrowUp2 as U, Logout as V, ArrowRotateLeft as W, Lock as _, Link2 as a, Notification as b, Calendar as c, Setting2 as d, Menu as f, ShieldCross as g, Shield as h, Profile as i, CloseSquare as j, Cup as k, Star as l, ShieldTick as m, Radio as n, Timer as o, More as p, ArrowLeft as q, UserAdd as r, Clock as s, CloudCross as t, MagicStar as u, Award as v, Trash as w, Global as x, Code1 as y, CloudAdd as z };
