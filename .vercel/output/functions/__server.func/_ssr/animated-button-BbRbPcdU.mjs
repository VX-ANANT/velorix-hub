import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { i as Slot } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { s as motion } from "../_libs/framer-motion+[...].mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/animated-button-BbRbPcdU.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var _jsxFileName = "/app/applet/src/components/ui/animated-button.tsx";
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-all duration-300 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 relative overflow-hidden", {
	variants: {
		variant: {
			default: "bg-primary text-primary-foreground hover:bg-primary/90",
			destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
			outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
			secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
			ghost: "hover:bg-accent hover:text-accent-foreground",
			link: "text-primary underline-offset-4 hover:underline",
			hero: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg hover:shadow-xl",
			heroOutline: "border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground"
		},
		size: {
			default: "h-10 px-4 py-2",
			sm: "h-9 rounded-md px-3",
			lg: "h-11 rounded-md px-8",
			xl: "h-12 px-8 text-base rounded-lg",
			icon: "h-10 w-10"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
var AnimatedButton = import_react.forwardRef(({ className, variant, size, asChild = false, children, onClick, onPointerMove, onPointerLeave, ...props }, ref) => {
	const [ripples, setRipples] = import_react.useState([]);
	const contentRef = import_react.useRef(null);
	const frameRef = import_react.useRef(null);
	import_react.useEffect(() => () => {
		if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
	}, []);
	const handleClick = (e) => {
		const rect = e.currentTarget.getBoundingClientRect();
		const x = e.clientX - rect.left;
		const y = e.clientY - rect.top;
		const id = Date.now();
		setRipples((prev) => [...prev, {
			x,
			y,
			id
		}]);
		setTimeout(() => {
			setRipples((prev) => prev.filter((ripple) => ripple.id !== id));
		}, 600);
		onClick?.(e);
	};
	const handlePointerMove = (e) => {
		onPointerMove?.(e);
		if (variant !== "hero" || e.pointerType !== "mouse" || !contentRef.current) return;
		const rect = e.currentTarget.getBoundingClientRect();
		const x = ((e.clientX - rect.left) / rect.width - .5) * 8;
		const y = ((e.clientY - rect.top) / rect.height - .5) * 6;
		if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
		frameRef.current = requestAnimationFrame(() => {
			if (contentRef.current) contentRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
		});
	};
	const handlePointerLeave = (e) => {
		onPointerLeave?.(e);
		if (contentRef.current) contentRef.current.style.transform = "translate3d(0, 0, 0)";
	};
	if (asChild) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Slot, {
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		children
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 94,
		columnNumber: 9
	}, void 0);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.button, {
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		ref,
		whileHover: {
			scale: 1.02,
			y: -2
		},
		whileTap: { scale: .95 },
		transition: {
			type: "spring",
			stiffness: 400,
			damping: 17
		},
		onClick: handleClick,
		onPointerMove: handlePointerMove,
		onPointerLeave: handlePointerLeave,
		...props,
		children: [ripples.map((ripple) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "absolute rounded-full bg-white/30 animate-ripple pointer-events-none",
			style: {
				left: ripple.x - 50,
				top: ripple.y - 50,
				width: 100,
				height: 100
			}
		}, ripple.id, false, {
			fileName: _jsxFileName,
			lineNumber: 117,
			columnNumber: 11
		}, void 0)), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			ref: contentRef,
			className: "relative z-10 flex items-center gap-2 transition-transform duration-150 ease-out motion-reduce:transform-none",
			children
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 128,
			columnNumber: 9
		}, void 0)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 101,
		columnNumber: 7
	}, void 0);
});
AnimatedButton.displayName = "AnimatedButton";
//#endregion
export { cn as n, AnimatedButton as t };
