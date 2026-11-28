// node_modules/@ionic/core/components/p-CyKwPay6.js
/*!
* (C) Ionic http://ionicframework.com - MIT License
*/
var n$2 = class {
	constructor() {
		this.m = /* @__PURE__ */ new Map();
	}
	reset(t) {
		this.m = new Map(Object.entries(t));
	}
	get(t, n) {
		const e = this.m.get(t);
		return void 0 !== e ? e : n;
	}
	getBoolean(t, n = !1) {
		const e = this.m.get(t);
		return void 0 === e ? n : "string" == typeof e ? "true" === e : !!e;
	}
	getNumber(t, n) {
		const e = parseFloat(this.m.get(t));
		return isNaN(e) ? void 0 !== n ? n : NaN : e;
	}
	set(t, n) {
		this.m.set(t, n);
	}
};
var e = new n$2();
var u;
(function(t) {
	t.OFF = "OFF", t.ERROR = "ERROR", t.WARN = "WARN", t.DEBUG = "DEBUG";
})(u || (u = {}));
var f$1 = {
	[u.OFF]: 0,
	[u.ERROR]: 1,
	[u.WARN]: 2,
	[u.DEBUG]: 3
};
var a = (t) => {
	return f$1[String(e.get("logLevel", u.WARN)).toUpperCase()] >= f$1[t];
};
var d$1 = (t, ...n) => {
	if (a(u.WARN)) return console.warn(`[Ionic Warning]: ${t}`, ...n);
};
var h = (t, ...n) => {
	if (a(u.ERROR)) return console.error(`[Ionic Error]: ${t}`, ...n);
};
var b = ((t) => (t.Undefined = "undefined", t.Null = "null", t.String = "string", t.Number = "number", t.SpecialNumber = "number", t.Boolean = "boolean", t.BigInt = "bigint", t))(b || {});
var $ = ((t) => (t.Array = "array", t.Date = "date", t.Map = "map", t.Object = "object", t.RegularExpression = "regexp", t.Set = "set", t.Channel = "channel", t.Symbol = "symbol", t))($ || {});
var S = (t) => {
	if (t.__stencil__getHostRef) return t.__stencil__getHostRef();
};
var x = (t, n) => (0, console.error)(t, n);
var L = "undefined" != typeof window ? window : {};
L.HTMLElement;
var R = {
	i: 0,
	u: "",
	jmp: (t) => t(),
	raf: (t) => requestAnimationFrame(t),
	ael: (t, n, e, o) => t.addEventListener(n, e, o),
	rel: (t, n, e, o) => t.removeEventListener(n, e, o),
	ce: (t, n) => new CustomEvent(t, n)
};
(() => {
	var t;
	let n = !1;
	try {
		null == (t = L.document) || t.addEventListener("e", null, Object.defineProperty({}, "passive", { get() {
			n = !0;
		} }));
	} catch (t) {}
	return n;
})();
(() => {
	try {
		return !!L.document.adoptedStyleSheets && (new CSSStyleSheet(), "function" == typeof new CSSStyleSheet().replaceSync);
	} catch (t) {}
	return !1;
})() && (() => !!L.document && Object.getOwnPropertyDescriptor(L.document.adoptedStyleSheets, "length").writable)();
var D = [];
var H = [];
var W = () => {
	var t;
	return (null == (t = L.document) ? void 0 : t.hidden) ? setTimeout(q, 16) : R.raf(q);
};
var P = (t) => {
	for (let n = 0; n < t.length; n++) try {
		t[n](performance.now());
	} catch (t) {
		x(t);
	}
	t.length = 0;
};
var q = () => {
	P(D), P(H), D.length > 0 && W();
};
var Yt = (t) => {
	var n;
	return null == (n = S(t)) ? void 0 : n.L;
};
// node_modules/@ionic/core/components/p-ZjP4CjeZ.js
/*!
* (C) Ionic http://ionicframework.com - MIT License
*/
var d = "undefined" != typeof window ? window : void 0;
var o = "undefined" != typeof document ? document : void 0;
// node_modules/@ionic/core/components/p-B2T8YxDT.js
/*!
* (C) Ionic http://ionicframework.com - MIT License
*/
var t$1;
var i = (e, o, i) => {
	const n = o.startsWith("animation") ? (r = e, void 0 === t$1 && (t$1 = void 0 === r.style.animationName && void 0 !== r.style.webkitAnimationName ? "-webkit-" : ""), t$1) : "";
	var r;
	e.style.setProperty(n + o, i);
};
var n$1 = (e = [], o) => {
	if (void 0 !== o) {
		const t = Array.isArray(o) ? o : [o];
		return [...e, ...t];
	}
	return e;
};
var r$1 = (t) => {
	let r, a, s, d$2, f, l, c, v, m, u, y, p = [], g = [], A = [], b = !1, C = {}, E = [], h$1 = [], S = {}, k = 0, w = !1, R = !1, j = !0, T = !1, D = !0, F = !1;
	const K = t, P = [], W = [], I = [], M = [], Z = [], x = [], q = [], z = [], B = [], G = [], H = [], J = "function" == typeof AnimationEffect || void 0 !== d && "function" == typeof d.AnimationEffect, L = "function" == typeof Element && "function" == typeof Element.prototype.animate && J, N = () => H, O = (e, o) => {
		const t = o.findIndex(((o) => o.c === e));
		t > -1 && o.splice(t, 1);
	}, Q = (e, o) => ((o?.oneTimeCallback ? W : P).push({
		c: e,
		o
	}), y), U = () => {
		L && (H.forEach(((e) => {
			e.cancel();
		})), H.length = 0);
	}, V = () => {
		x.forEach(((e) => {
			e?.parentNode && e.parentNode.removeChild(e);
		})), x.length = 0;
	}, X = () => void 0 !== f ? f : c ? c.getFill() : "both", Y = () => void 0 !== v ? v : void 0 !== l ? l : c ? c.getDirection() : "normal", $ = () => w ? "linear" : void 0 !== s ? s : c ? c.getEasing() : "linear", _ = () => R ? 0 : void 0 !== m ? m : void 0 !== a ? a : c ? c.getDuration() : 0, ee = () => void 0 !== d$2 ? d$2 : c ? c.getIterations() : 1, oe = () => void 0 !== u ? u : void 0 !== r ? r : c ? c.getDelay() : 0, te = () => {
		0 !== k && (k--, 0 === k && ((() => {
			B.forEach(((e) => e())), G.forEach(((e) => e()));
			const e = j ? 1 : 0, o = E, t = h$1, n = S;
			M.forEach(((e) => {
				const r = e.classList;
				o.forEach(((e) => r.add(e))), t.forEach(((e) => r.remove(e)));
				for (const o in n) n.hasOwnProperty(o) && i(e, o, n[o]);
			})), m = void 0, v = void 0, u = void 0, P.forEach(((o) => o.c(e, y))), W.forEach(((o) => o.c(e, y))), W.length = 0, D = !0, j && (T = !0), j = !0;
		})(), c && c.animationFinish()));
	}, ie = () => {
		(() => {
			q.forEach(((e) => e())), z.forEach(((e) => e()));
			const e = g, o = A, t = C;
			M.forEach(((n) => {
				const r = n.classList;
				e.forEach(((e) => r.add(e))), o.forEach(((e) => r.remove(e)));
				for (const e in t) t.hasOwnProperty(e) && i(n, e, t[e]);
			}));
		})(), p.length > 0 && L && (M.forEach(((e) => {
			const o = e.animate(p, {
				id: K,
				delay: oe(),
				duration: _(),
				easing: $(),
				iterations: ee(),
				fill: X(),
				direction: Y()
			});
			o.pause(), H.push(o);
		})), H.length > 0 && (H[0].onfinish = () => {
			te();
		})), b = !0;
	}, ne = (e) => {
		e = Math.min(Math.max(e, 0), .9999), L && H.forEach(((o) => {
			o.currentTime = o.effect.getComputedTiming().delay + _() * e, o.pause();
		}));
	}, re = (e) => {
		H.forEach(((e) => {
			e.effect.updateTiming({
				delay: oe(),
				duration: _(),
				easing: $(),
				iterations: ee(),
				fill: X(),
				direction: Y()
			});
		})), void 0 !== e && ne(e);
	}, ae = (e = !1, o = !0, t) => (e && Z.forEach(((i) => {
		i.update(e, o, t);
	})), L && re(t), y), se = () => {
		b && (L ? H.forEach(((e) => {
			e.pause();
		})) : M.forEach(((e) => {
			i(e, "animation-play-state", "paused");
		})), F = !0);
	}, de = (e) => new Promise(((o) => {
		e?.sync && (R = !0, Q((() => R = !1), { oneTimeCallback: !0 })), b || ie(), T && (L && (ne(0), re()), T = !1), D && (k = Z.length + 1, D = !1);
		const t = () => {
			O(i, W), o();
		}, i = () => {
			O(t, I), o();
		};
		Q(i, { oneTimeCallback: !0 }), I.push({
			c: t,
			o: { oneTimeCallback: !0 }
		}), Z.forEach(((e) => {
			e.play();
		})), L ? (H.forEach(((e) => {
			e.play();
		})), 0 !== p.length && 0 !== M.length || te()) : te(), F = !1;
	})), fe = (e, o) => {
		const t = p[0];
		return void 0 === t || void 0 !== t.offset && 0 !== t.offset ? p = [{
			offset: 0,
			[e]: o
		}, ...p] : t[e] = o, y;
	};
	return y = {
		parentAnimation: c,
		elements: M,
		childAnimations: Z,
		id: K,
		animationFinish: te,
		from: fe,
		to: (e, o) => {
			const t = p[p.length - 1];
			return void 0 === t || void 0 !== t.offset && 1 !== t.offset ? p = [...p, {
				offset: 1,
				[e]: o
			}] : t[e] = o, y;
		},
		fromTo: (e, o, t) => fe(e, o).to(e, t),
		parent: (e) => (c = e, y),
		play: de,
		pause: () => (Z.forEach(((e) => {
			e.pause();
		})), se(), y),
		stop: () => {
			Z.forEach(((e) => {
				e.stop();
			})), b && (U(), b = !1), w = !1, R = !1, D = !0, v = void 0, m = void 0, u = void 0, k = 0, T = !1, j = !0, F = !1, I.forEach(((e) => e.c(0, y))), I.length = 0;
		},
		destroy: (e) => (Z.forEach(((o) => {
			o.destroy(e);
		})), ((e) => {
			U(), e && V();
		})(e), M.length = 0, Z.length = 0, p.length = 0, P.length = 0, W.length = 0, b = !1, D = !0, y),
		keyframes: (e) => {
			const o = p !== e;
			return p = e, o && ((e) => {
				L && N().forEach(((o) => {
					const t = o.effect;
					if (t.setKeyframes) t.setKeyframes(e);
					else o.effect = new KeyframeEffect(t.target, e, t.getTiming());
				}));
			})(p), y;
		},
		addAnimation: (e) => {
			if (null != e) if (Array.isArray(e)) for (const o of e) o.parent(y), Z.push(o);
			else e.parent(y), Z.push(e);
			return y;
		},
		addElement: (o) => {
			if (null != o) if (1 === o.nodeType) M.push(o);
			else if (o.length >= 0) for (let e = 0; e < o.length; e++) M.push(o[e]);
			else h("createAnimation - Invalid addElement value.");
			return y;
		},
		update: ae,
		fill: (e) => (f = e, ae(!0), y),
		direction: (e) => (l = e, ae(!0), y),
		iterations: (e) => (d$2 = e, ae(!0), y),
		duration: (e) => (L || 0 !== e || (e = 1), a = e, ae(!0), y),
		easing: (e) => (s = e, ae(!0), y),
		delay: (e) => (r = e, ae(!0), y),
		getWebAnimations: N,
		getKeyframes: () => p,
		getFill: X,
		getDirection: Y,
		getDelay: oe,
		getIterations: ee,
		getEasing: $,
		getDuration: _,
		afterAddRead: (e) => (B.push(e), y),
		afterAddWrite: (e) => (G.push(e), y),
		afterClearStyles: (e = []) => {
			for (const o of e) S[o] = "";
			return y;
		},
		afterStyles: (e = {}) => (S = e, y),
		afterRemoveClass: (e) => (h$1 = n$1(h$1, e), y),
		afterAddClass: (e) => (E = n$1(E, e), y),
		beforeAddRead: (e) => (q.push(e), y),
		beforeAddWrite: (e) => (z.push(e), y),
		beforeClearStyles: (e = []) => {
			for (const o of e) C[o] = "";
			return y;
		},
		beforeStyles: (e = {}) => (C = e, y),
		beforeRemoveClass: (e) => (A = n$1(A, e), y),
		beforeAddClass: (e) => (g = n$1(g, e), y),
		onFinish: Q,
		isRunning: () => 0 !== k && !F,
		progressStart: (e = !1, o) => (Z.forEach(((t) => {
			t.progressStart(e, o);
		})), se(), w = e, b || ie(), ae(!1, !0, o), y),
		progressStep: (e) => (Z.forEach(((o) => {
			o.progressStep(e);
		})), ne(e), y),
		progressEnd: (e, o, t) => (w = !1, Z.forEach(((i) => {
			i.progressEnd(e, o, t);
		})), void 0 !== t && (m = t), T = !1, j = !0, 0 === e ? (v = "reverse" === Y() ? "normal" : "reverse", "reverse" === v && (j = !1), L ? (ae(), ne(1 - o)) : (u = (1 - o) * _() * -1, ae(!1, !1))) : 1 === e && (L ? (ae(), ne(o)) : (u = o * _() * -1, ae(!1, !1))), void 0 === e || c || de(), y)
	};
};
// node_modules/@ionic/core/components/p-vBBGetx6.js
var n = (a, i) => {
	/*!
	* (C) Ionic http://ionicframework.com - MIT License
	*/
	a.componentOnReady ? a.componentOnReady().then(((a) => i(a))) : f((() => i(a)));
};
var f = (a) => "function" == typeof __zone_symbol__requestAnimationFrame ? __zone_symbol__requestAnimationFrame(a) : "function" == typeof requestAnimationFrame ? requestAnimationFrame(a) : setTimeout(a);
// node_modules/@ionic/core/components/p-BgjAK-TD.js
/*!
* (C) Ionic http://ionicframework.com - MIT License
*/
var t = "ionViewWillEnter";
var r = "ionViewDidEnter";
var s = "ionViewWillLeave";
var c = "ionViewDidLeave";
var l = "ionViewWillUnload";
var U = (n) => {
	if (n.classList.contains("ion-page")) return n;
	return n.querySelector(":scope > .ion-page, :scope > ion-nav, :scope > ion-tabs") || n;
};
export { s as a, r$1 as c, d$1 as d, e as f, r as i, o as l, c as n, t as o, l as r, n as s, U as t, Yt as u };
