import unlockedMascot from "../assets/mascot-unlocked.webp";

let ReferenceScholar, ReferenceBook, ReferenceBrand, mountReferenceStudy;
const referenceLanding = (() => {
  var sB = Object.create;
  var Mh = Object.defineProperty;
  var nB = Object.getOwnPropertyDescriptor;
  var iB = Object.getOwnPropertyNames;
  var lB = Object.getPrototypeOf,
    uB = Object.prototype.hasOwnProperty;
  var S = (e, t, a) => () => {
    if (a) throw a[0];
    try {
      return (e && (t = e((e = 0))), t);
    } catch (o) {
      throw ((a = [o]), o);
    }
  };
  var co = (e, t) => () => {
      try {
        return (t || e((t = { exports: {} }).exports, t), t.exports);
      } catch (a) {
        throw ((t = 0), a);
      }
    },
    eC = (e, t) => {
      for (var a in t) Mh(e, a, { get: t[a], enumerable: !0 });
    },
    fB = (e, t, a, o) => {
      if ((t && typeof t == "object") || typeof t == "function")
        for (let r of iB(t))
          !uB.call(e, r) &&
            r !== a &&
            Mh(e, r, {
              get: () => t[r],
              enumerable: !(o = nB(t, r)) || o.enumerable,
            });
      return e;
    };
  var j = (e, t, a) => (
    (a = e != null ? sB(lB(e)) : {}),
    fB(
      t || !e || !e.__esModule
        ? Mh(a, "default", { value: e, enumerable: !0 })
        : a,
      e,
    )
  );
  var fC = co((We) => {
    "use strict";
    /**
     * @license React
     * scheduler.production.js
     *
     * Copyright (c) Meta Platforms, Inc. and affiliates.
     *
     * This source code is licensed under the MIT license found in the
     * LICENSE file in the root directory of this source tree.
     */ function Bh(e, t) {
      var a = e.length;
      e.push(t);
      e: for (; 0 < a;) {
        var o = (a - 1) >>> 1,
          r = e[o];
        if (0 < ud(r, t)) ((e[o] = t), (e[a] = r), (a = o));
        else break e;
      }
    }
    function mo(e) {
      return e.length === 0 ? null : e[0];
    }
    function dd(e) {
      if (e.length === 0) return null;
      var t = e[0],
        a = e.pop();
      if (a !== t) {
        e[0] = a;
        e: for (var o = 0, r = e.length, s = r >>> 1; o < s;) {
          var n = 2 * (o + 1) - 1,
            i = e[n],
            l = n + 1,
            u = e[l];
          if (0 > ud(i, a))
            l < r && 0 > ud(u, i)
              ? ((e[o] = u), (e[l] = a), (o = l))
              : ((e[o] = i), (e[n] = a), (o = n));
          else if (l < r && 0 > ud(u, a)) ((e[o] = u), (e[l] = a), (o = l));
          else break e;
        }
      }
      return t;
    }
    function ud(e, t) {
      var a = e.sortIndex - t.sortIndex;
      return a !== 0 ? a : e.id - t.id;
    }
    We.unstable_now = void 0;
    typeof performance == "object" && typeof performance.now == "function"
      ? ((tC = performance),
        (We.unstable_now = function () {
          return tC.now();
        }))
      : ((Dh = Date),
        (aC = Dh.now()),
        (We.unstable_now = function () {
          return Dh.now() - aC;
        }));
    var tC,
      Dh,
      aC,
      Ro = [],
      Lr = [],
      dB = 1,
      Ba = null,
      Nt = 3,
      Ph = !1,
      Dl = !1,
      kl = !1,
      Rh = !1,
      sC = typeof setTimeout == "function" ? setTimeout : null,
      nC = typeof clearTimeout == "function" ? clearTimeout : null,
      oC = typeof setImmediate < "u" ? setImmediate : null;
    function fd(e) {
      for (var t = mo(Lr); t !== null;) {
        if (t.callback === null) dd(Lr);
        else if (t.startTime <= e)
          (dd(Lr), (t.sortIndex = t.expirationTime), Bh(Ro, t));
        else break;
        t = mo(Lr);
      }
    }
    function qh(e) {
      if (((kl = !1), fd(e), !Dl))
        if (mo(Ro) !== null) ((Dl = !0), Vn || ((Vn = !0), On()));
        else {
          var t = mo(Lr);
          t !== null && Oh(qh, t.startTime - e);
        }
    }
    var Vn = !1,
      El = -1,
      iC = 5,
      lC = -1;
    function uC() {
      return Rh ? !0 : !(We.unstable_now() - lC < iC);
    }
    function kh() {
      if (((Rh = !1), Vn)) {
        var e = We.unstable_now();
        lC = e;
        var t = !0;
        try {
          e: {
            ((Dl = !1), kl && ((kl = !1), nC(El), (El = -1)), (Ph = !0));
            var a = Nt;
            try {
              t: {
                for (
                  fd(e), Ba = mo(Ro);
                  Ba !== null && !(Ba.expirationTime > e && uC());
                ) {
                  var o = Ba.callback;
                  if (typeof o == "function") {
                    ((Ba.callback = null), (Nt = Ba.priorityLevel));
                    var r = o(Ba.expirationTime <= e);
                    if (((e = We.unstable_now()), typeof r == "function")) {
                      ((Ba.callback = r), fd(e), (t = !0));
                      break t;
                    }
                    (Ba === mo(Ro) && dd(Ro), fd(e));
                  } else dd(Ro);
                  Ba = mo(Ro);
                }
                if (Ba !== null) t = !0;
                else {
                  var s = mo(Lr);
                  (s !== null && Oh(qh, s.startTime - e), (t = !1));
                }
              }
              break e;
            } finally {
              ((Ba = null), (Nt = a), (Ph = !1));
            }
            t = void 0;
          }
        } finally {
          t ? On() : (Vn = !1);
        }
      }
    }
    var On;
    typeof oC == "function"
      ? (On = function () {
          oC(kh);
        })
      : typeof MessageChannel < "u"
        ? ((Eh = new MessageChannel()),
          (rC = Eh.port2),
          (Eh.port1.onmessage = kh),
          (On = function () {
            rC.postMessage(null);
          }))
        : (On = function () {
            sC(kh, 0);
          });
    var Eh, rC;
    function Oh(e, t) {
      El = sC(function () {
        e(We.unstable_now());
      }, t);
    }
    We.unstable_IdlePriority = 5;
    We.unstable_ImmediatePriority = 1;
    We.unstable_LowPriority = 4;
    We.unstable_NormalPriority = 3;
    We.unstable_Profiling = null;
    We.unstable_UserBlockingPriority = 2;
    We.unstable_cancelCallback = function (e) {
      e.callback = null;
    };
    We.unstable_forceFrameRate = function (e) {
      0 > e || 125 < e
        ? console.error(
            "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
          )
        : (iC = 0 < e ? Math.floor(1e3 / e) : 5);
    };
    We.unstable_getCurrentPriorityLevel = function () {
      return Nt;
    };
    We.unstable_next = function (e) {
      switch (Nt) {
        case 1:
        case 2:
        case 3:
          var t = 3;
          break;
        default:
          t = Nt;
      }
      var a = Nt;
      Nt = t;
      try {
        return e();
      } finally {
        Nt = a;
      }
    };
    We.unstable_requestPaint = function () {
      Rh = !0;
    };
    We.unstable_runWithPriority = function (e, t) {
      switch (e) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          e = 3;
      }
      var a = Nt;
      Nt = e;
      try {
        return t();
      } finally {
        Nt = a;
      }
    };
    We.unstable_scheduleCallback = function (e, t, a) {
      var o = We.unstable_now();
      switch (
        (typeof a == "object" && a !== null
          ? ((a = a.delay), (a = typeof a == "number" && 0 < a ? o + a : o))
          : (a = o),
        e)
      ) {
        case 1:
          var r = -1;
          break;
        case 2:
          r = 250;
          break;
        case 5:
          r = 1073741823;
          break;
        case 4:
          r = 1e4;
          break;
        default:
          r = 5e3;
      }
      return (
        (r = a + r),
        (e = {
          id: dB++,
          callback: t,
          priorityLevel: e,
          startTime: a,
          expirationTime: r,
          sortIndex: -1,
        }),
        a > o
          ? ((e.sortIndex = a),
            Bh(Lr, e),
            mo(Ro) === null &&
              e === mo(Lr) &&
              (kl ? (nC(El), (El = -1)) : (kl = !0), Oh(qh, a - o)))
          : ((e.sortIndex = r),
            Bh(Ro, e),
            Dl || Ph || ((Dl = !0), Vn || ((Vn = !0), On()))),
        e
      );
    };
    We.unstable_shouldYield = uC;
    We.unstable_wrapCallback = function (e) {
      var t = Nt;
      return function () {
        var a = Nt;
        Nt = t;
        try {
          return e.apply(this, arguments);
        } finally {
          Nt = a;
        }
      };
    };
  });
  var cC = co((MU, dC) => {
    "use strict";
    dC.exports = fC();
  });
  var IC = co((re) => {
    "use strict";
    /**
     * @license React
     * react.production.js
     *
     * Copyright (c) Meta Platforms, Inc. and affiliates.
     *
     * This source code is licensed under the MIT license found in the
     * LICENSE file in the root directory of this source tree.
     */ var Nh = Symbol.for("react.transitional.element"),
      cB = Symbol.for("react.portal"),
      mB = Symbol.for("react.fragment"),
      pB = Symbol.for("react.strict_mode"),
      hB = Symbol.for("react.profiler"),
      gB = Symbol.for("react.consumer"),
      xB = Symbol.for("react.context"),
      yB = Symbol.for("react.forward_ref"),
      LB = Symbol.for("react.suspense"),
      SB = Symbol.for("react.memo"),
      xC = Symbol.for("react.lazy"),
      vB = Symbol.for("react.activity"),
      mC = Symbol.iterator;
    function CB(e) {
      return e === null || typeof e != "object"
        ? null
        : ((e = (mC && e[mC]) || e["@@iterator"]),
          typeof e == "function" ? e : null);
    }
    var yC = {
        isMounted: function () {
          return !1;
        },
        enqueueForceUpdate: function () {},
        enqueueReplaceState: function () {},
        enqueueSetState: function () {},
      },
      LC = Object.assign,
      SC = {};
    function Nn(e, t, a) {
      ((this.props = e),
        (this.context = t),
        (this.refs = SC),
        (this.updater = a || yC));
    }
    Nn.prototype.isReactComponent = {};
    Nn.prototype.setState = function (e, t) {
      if (typeof e != "object" && typeof e != "function" && e != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, e, t, "setState");
    };
    Nn.prototype.forceUpdate = function (e) {
      this.updater.enqueueForceUpdate(this, e, "forceUpdate");
    };
    function vC() {}
    vC.prototype = Nn.prototype;
    function Fh(e, t, a) {
      ((this.props = e),
        (this.context = t),
        (this.refs = SC),
        (this.updater = a || yC));
    }
    var zh = (Fh.prototype = new vC());
    zh.constructor = Fh;
    LC(zh, Nn.prototype);
    zh.isPureReactComponent = !0;
    var pC = Array.isArray;
    function Uh() {}
    var He = { H: null, A: null, T: null, S: null },
      CC = Object.prototype.hasOwnProperty;
    function Hh(e, t, a) {
      var o = a.ref;
      return {
        $$typeof: Nh,
        type: e,
        key: t,
        ref: o !== void 0 ? o : null,
        props: a,
      };
    }
    function IB(e, t) {
      return Hh(e.type, t, e.props);
    }
    function Gh(e) {
      return typeof e == "object" && e !== null && e.$$typeof === Nh;
    }
    function bB(e) {
      var t = { "=": "=0", ":": "=2" };
      return (
        "$" +
        e.replace(/[=:]/g, function (a) {
          return t[a];
        })
      );
    }
    var hC = /\/+/g;
    function Vh(e, t) {
      return typeof e == "object" && e !== null && e.key != null
        ? bB("" + e.key)
        : t.toString(36);
    }
    function AB(e) {
      switch (e.status) {
        case "fulfilled":
          return e.value;
        case "rejected":
          throw e.reason;
        default:
          switch (
            (typeof e.status == "string"
              ? e.then(Uh, Uh)
              : ((e.status = "pending"),
                e.then(
                  function (t) {
                    e.status === "pending" &&
                      ((e.status = "fulfilled"), (e.value = t));
                  },
                  function (t) {
                    e.status === "pending" &&
                      ((e.status = "rejected"), (e.reason = t));
                  },
                )),
            e.status)
          ) {
            case "fulfilled":
              return e.value;
            case "rejected":
              throw e.reason;
          }
      }
      throw e;
    }
    function Un(e, t, a, o, r) {
      var s = typeof e;
      (s === "undefined" || s === "boolean") && (e = null);
      var n = !1;
      if (e === null) n = !0;
      else
        switch (s) {
          case "bigint":
          case "string":
          case "number":
            n = !0;
            break;
          case "object":
            switch (e.$$typeof) {
              case Nh:
              case cB:
                n = !0;
                break;
              case xC:
                return ((n = e._init), Un(n(e._payload), t, a, o, r));
            }
        }
      if (n)
        return (
          (r = r(e)),
          (n = o === "" ? "." + Vh(e, 0) : o),
          pC(r)
            ? ((a = ""),
              n != null && (a = n.replace(hC, "$&/") + "/"),
              Un(r, t, a, "", function (u) {
                return u;
              }))
            : r != null &&
              (Gh(r) &&
                (r = IB(
                  r,
                  a +
                    (r.key == null || (e && e.key === r.key)
                      ? ""
                      : ("" + r.key).replace(hC, "$&/") + "/") +
                    n,
                )),
              t.push(r)),
          1
        );
      n = 0;
      var i = o === "" ? "." : o + ":";
      if (pC(e))
        for (var l = 0; l < e.length; l++)
          ((o = e[l]), (s = i + Vh(o, l)), (n += Un(o, t, a, s, r)));
      else if (((l = CB(e)), typeof l == "function"))
        for (e = l.call(e), l = 0; !(o = e.next()).done;)
          ((o = o.value), (s = i + Vh(o, l++)), (n += Un(o, t, a, s, r)));
      else if (s === "object") {
        if (typeof e.then == "function") return Un(AB(e), t, a, o, r);
        throw (
          (t = String(e)),
          Error(
            "Objects are not valid as a React child (found: " +
              (t === "[object Object]"
                ? "object with keys {" + Object.keys(e).join(", ") + "}"
                : t) +
              "). If you meant to render a collection of children, use an array instead.",
          )
        );
      }
      return n;
    }
    function cd(e, t, a) {
      if (e == null) return e;
      var o = [],
        r = 0;
      return (
        Un(e, o, "", "", function (s) {
          return t.call(a, s, r++);
        }),
        o
      );
    }
    function wB(e) {
      if (e._status === -1) {
        var t = e._result;
        ((t = t()),
          t.then(
            function (a) {
              (e._status === 0 || e._status === -1) &&
                ((e._status = 1), (e._result = a));
            },
            function (a) {
              (e._status === 0 || e._status === -1) &&
                ((e._status = 2), (e._result = a));
            },
          ),
          e._status === -1 && ((e._status = 0), (e._result = t)));
      }
      if (e._status === 1) return e._result.default;
      throw e._result;
    }
    var gC =
        typeof reportError == "function"
          ? reportError
          : function (e) {
              if (
                typeof window == "object" &&
                typeof window.ErrorEvent == "function"
              ) {
                var t = new window.ErrorEvent("error", {
                  bubbles: !0,
                  cancelable: !0,
                  message:
                    typeof e == "object" &&
                    e !== null &&
                    typeof e.message == "string"
                      ? String(e.message)
                      : String(e),
                  error: e,
                });
                if (!window.dispatchEvent(t)) return;
              } else if (
                typeof process == "object" &&
                typeof process.emit == "function"
              ) {
                process.emit("uncaughtException", e);
                return;
              }
              console.error(e);
            },
      TB = {
        map: cd,
        forEach: function (e, t, a) {
          cd(
            e,
            function () {
              t.apply(this, arguments);
            },
            a,
          );
        },
        count: function (e) {
          var t = 0;
          return (
            cd(e, function () {
              t++;
            }),
            t
          );
        },
        toArray: function (e) {
          return (
            cd(e, function (t) {
              return t;
            }) || []
          );
        },
        only: function (e) {
          if (!Gh(e))
            throw Error(
              "React.Children.only expected to receive a single React element child.",
            );
          return e;
        },
      };
    re.Activity = vB;
    re.Children = TB;
    re.Component = Nn;
    re.Fragment = mB;
    re.Profiler = hB;
    re.PureComponent = Fh;
    re.StrictMode = pB;
    re.Suspense = LB;
    re.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = He;
    re.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (e) {
        return He.H.useMemoCache(e);
      },
    };
    re.cache = function (e) {
      return function () {
        return e.apply(null, arguments);
      };
    };
    re.cacheSignal = function () {
      return null;
    };
    re.cloneElement = function (e, t, a) {
      if (e == null)
        throw Error(
          "The argument must be a React element, but you passed " + e + ".",
        );
      var o = LC({}, e.props),
        r = e.key;
      if (t != null)
        for (s in (t.key !== void 0 && (r = "" + t.key), t))
          !CC.call(t, s) ||
            s === "key" ||
            s === "__self" ||
            s === "__source" ||
            (s === "ref" && t.ref === void 0) ||
            (o[s] = t[s]);
      var s = arguments.length - 2;
      if (s === 1) o.children = a;
      else if (1 < s) {
        for (var n = Array(s), i = 0; i < s; i++) n[i] = arguments[i + 2];
        o.children = n;
      }
      return Hh(e.type, r, o);
    };
    re.createContext = function (e) {
      return (
        (e = {
          $$typeof: xB,
          _currentValue: e,
          _currentValue2: e,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
        }),
        (e.Provider = e),
        (e.Consumer = { $$typeof: gB, _context: e }),
        e
      );
    };
    re.createElement = function (e, t, a) {
      var o,
        r = {},
        s = null;
      if (t != null)
        for (o in (t.key !== void 0 && (s = "" + t.key), t))
          CC.call(t, o) &&
            o !== "key" &&
            o !== "__self" &&
            o !== "__source" &&
            (r[o] = t[o]);
      var n = arguments.length - 2;
      if (n === 1) r.children = a;
      else if (1 < n) {
        for (var i = Array(n), l = 0; l < n; l++) i[l] = arguments[l + 2];
        r.children = i;
      }
      if (e && e.defaultProps)
        for (o in ((n = e.defaultProps), n)) r[o] === void 0 && (r[o] = n[o]);
      return Hh(e, s, r);
    };
    re.createRef = function () {
      return { current: null };
    };
    re.forwardRef = function (e) {
      return { $$typeof: yB, render: e };
    };
    re.isValidElement = Gh;
    re.lazy = function (e) {
      return { $$typeof: xC, _payload: { _status: -1, _result: e }, _init: wB };
    };
    re.memo = function (e, t) {
      return { $$typeof: SB, type: e, compare: t === void 0 ? null : t };
    };
    re.startTransition = function (e) {
      var t = He.T,
        a = {};
      He.T = a;
      try {
        var o = e(),
          r = He.S;
        (r !== null && r(a, o),
          typeof o == "object" &&
            o !== null &&
            typeof o.then == "function" &&
            o.then(Uh, gC));
      } catch (s) {
        gC(s);
      } finally {
        (t !== null && a.types !== null && (t.types = a.types), (He.T = t));
      }
    };
    re.unstable_useCacheRefresh = function () {
      return He.H.useCacheRefresh();
    };
    re.use = function (e) {
      return He.H.use(e);
    };
    re.useActionState = function (e, t, a) {
      return He.H.useActionState(e, t, a);
    };
    re.useCallback = function (e, t) {
      return He.H.useCallback(e, t);
    };
    re.useContext = function (e) {
      return He.H.useContext(e);
    };
    re.useDebugValue = function () {};
    re.useDeferredValue = function (e, t) {
      return He.H.useDeferredValue(e, t);
    };
    re.useEffect = function (e, t) {
      return He.H.useEffect(e, t);
    };
    re.useEffectEvent = function (e) {
      return He.H.useEffectEvent(e);
    };
    re.useId = function () {
      return He.H.useId();
    };
    re.useImperativeHandle = function (e, t, a) {
      return He.H.useImperativeHandle(e, t, a);
    };
    re.useInsertionEffect = function (e, t) {
      return He.H.useInsertionEffect(e, t);
    };
    re.useLayoutEffect = function (e, t) {
      return He.H.useLayoutEffect(e, t);
    };
    re.useMemo = function (e, t) {
      return He.H.useMemo(e, t);
    };
    re.useOptimistic = function (e, t) {
      return He.H.useOptimistic(e, t);
    };
    re.useReducer = function (e, t, a) {
      return He.H.useReducer(e, t, a);
    };
    re.useRef = function (e) {
      return He.H.useRef(e);
    };
    re.useState = function (e) {
      return He.H.useState(e);
    };
    re.useSyncExternalStore = function (e, t, a) {
      return He.H.useSyncExternalStore(e, t, a);
    };
    re.useTransition = function () {
      return He.H.useTransition();
    };
    re.version = "19.2.6";
  });
  var oe = co((kU, bC) => {
    "use strict";
    bC.exports = IC();
  });
  var wC = co((Gt) => {
    "use strict";
    /**
     * @license React
     * react-dom.production.js
     *
     * Copyright (c) Meta Platforms, Inc. and affiliates.
     *
     * This source code is licensed under the MIT license found in the
     * LICENSE file in the root directory of this source tree.
     */ var MB = oe();
    function AC(e) {
      var t = "https://react.dev/errors/" + e;
      if (1 < arguments.length) {
        t += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var a = 2; a < arguments.length; a++)
          t += "&args[]=" + encodeURIComponent(arguments[a]);
      }
      return (
        "Minified React error #" +
        e +
        "; visit " +
        t +
        " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
      );
    }
    function Sr() {}
    var Ht = {
        d: {
          f: Sr,
          r: function () {
            throw Error(AC(522));
          },
          D: Sr,
          C: Sr,
          L: Sr,
          m: Sr,
          X: Sr,
          S: Sr,
          M: Sr,
        },
        p: 0,
        findDOMNode: null,
      },
      DB = Symbol.for("react.portal");
    function kB(e, t, a) {
      var o =
        3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
      return {
        $$typeof: DB,
        key: o == null ? null : "" + o,
        children: e,
        containerInfo: t,
        implementation: a,
      };
    }
    var Bl = MB.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function md(e, t) {
      if (e === "font") return "";
      if (typeof t == "string") return t === "use-credentials" ? t : "";
    }
    Gt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Ht;
    Gt.createPortal = function (e, t) {
      var a =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!t || (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11))
        throw Error(AC(299));
      return kB(e, t, null, a);
    };
    Gt.flushSync = function (e) {
      var t = Bl.T,
        a = Ht.p;
      try {
        if (((Bl.T = null), (Ht.p = 2), e)) return e();
      } finally {
        ((Bl.T = t), (Ht.p = a), Ht.d.f());
      }
    };
    Gt.preconnect = function (e, t) {
      typeof e == "string" &&
        (t
          ? ((t = t.crossOrigin),
            (t =
              typeof t == "string"
                ? t === "use-credentials"
                  ? t
                  : ""
                : void 0))
          : (t = null),
        Ht.d.C(e, t));
    };
    Gt.prefetchDNS = function (e) {
      typeof e == "string" && Ht.d.D(e);
    };
    Gt.preinit = function (e, t) {
      if (typeof e == "string" && t && typeof t.as == "string") {
        var a = t.as,
          o = md(a, t.crossOrigin),
          r = typeof t.integrity == "string" ? t.integrity : void 0,
          s = typeof t.fetchPriority == "string" ? t.fetchPriority : void 0;
        a === "style"
          ? Ht.d.S(e, typeof t.precedence == "string" ? t.precedence : void 0, {
              crossOrigin: o,
              integrity: r,
              fetchPriority: s,
            })
          : a === "script" &&
            Ht.d.X(e, {
              crossOrigin: o,
              integrity: r,
              fetchPriority: s,
              nonce: typeof t.nonce == "string" ? t.nonce : void 0,
            });
      }
    };
    Gt.preinitModule = function (e, t) {
      if (typeof e == "string")
        if (typeof t == "object" && t !== null) {
          if (t.as == null || t.as === "script") {
            var a = md(t.as, t.crossOrigin);
            Ht.d.M(e, {
              crossOrigin: a,
              integrity: typeof t.integrity == "string" ? t.integrity : void 0,
              nonce: typeof t.nonce == "string" ? t.nonce : void 0,
            });
          }
        } else t == null && Ht.d.M(e);
    };
    Gt.preload = function (e, t) {
      if (
        typeof e == "string" &&
        typeof t == "object" &&
        t !== null &&
        typeof t.as == "string"
      ) {
        var a = t.as,
          o = md(a, t.crossOrigin);
        Ht.d.L(e, a, {
          crossOrigin: o,
          integrity: typeof t.integrity == "string" ? t.integrity : void 0,
          nonce: typeof t.nonce == "string" ? t.nonce : void 0,
          type: typeof t.type == "string" ? t.type : void 0,
          fetchPriority:
            typeof t.fetchPriority == "string" ? t.fetchPriority : void 0,
          referrerPolicy:
            typeof t.referrerPolicy == "string" ? t.referrerPolicy : void 0,
          imageSrcSet:
            typeof t.imageSrcSet == "string" ? t.imageSrcSet : void 0,
          imageSizes: typeof t.imageSizes == "string" ? t.imageSizes : void 0,
          media: typeof t.media == "string" ? t.media : void 0,
        });
      }
    };
    Gt.preloadModule = function (e, t) {
      if (typeof e == "string")
        if (t) {
          var a = md(t.as, t.crossOrigin);
          Ht.d.m(e, {
            as: typeof t.as == "string" && t.as !== "script" ? t.as : void 0,
            crossOrigin: a,
            integrity: typeof t.integrity == "string" ? t.integrity : void 0,
          });
        } else Ht.d.m(e);
    };
    Gt.requestFormReset = function (e) {
      Ht.d.r(e);
    };
    Gt.unstable_batchedUpdates = function (e, t) {
      return e(t);
    };
    Gt.useFormState = function (e, t, a) {
      return Bl.H.useFormState(e, t, a);
    };
    Gt.useFormStatus = function () {
      return Bl.H.useHostTransitionStatus();
    };
    Gt.version = "19.2.6";
  });
  var DC = co((BU, MC) => {
    "use strict";
    function TC() {
      if (!(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      ))
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(TC);
        } catch (e) {
          console.error(e);
        }
    }
    (TC(), (MC.exports = wC()));
  });
  var z1 = co((Uc) => {
    "use strict";
    /**
     * @license React
     * react-dom-client.production.js
     *
     * Copyright (c) Meta Platforms, Inc. and affiliates.
     *
     * This source code is licensed under the MIT license found in the
     * LICENSE file in the root directory of this source tree.
     */ var gt = cC(),
      tI = oe(),
      EB = DC();
    function k(e) {
      var t = "https://react.dev/errors/" + e;
      if (1 < arguments.length) {
        t += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var a = 2; a < arguments.length; a++)
          t += "&args[]=" + encodeURIComponent(arguments[a]);
      }
      return (
        "Minified React error #" +
        e +
        "; visit " +
        t +
        " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
      );
    }
    function aI(e) {
      return !(
        !e ||
        (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
      );
    }
    function yu(e) {
      var t = e,
        a = e;
      if (e.alternate) for (; t.return;) t = t.return;
      else {
        e = t;
        do ((t = e), (t.flags & 4098) !== 0 && (a = t.return), (e = t.return));
        while (e);
      }
      return t.tag === 3 ? a : null;
    }
    function oI(e) {
      if (e.tag === 13) {
        var t = e.memoizedState;
        if (
          (t === null &&
            ((e = e.alternate), e !== null && (t = e.memoizedState)),
          t !== null)
        )
          return t.dehydrated;
      }
      return null;
    }
    function rI(e) {
      if (e.tag === 31) {
        var t = e.memoizedState;
        if (
          (t === null &&
            ((e = e.alternate), e !== null && (t = e.memoizedState)),
          t !== null)
        )
          return t.dehydrated;
      }
      return null;
    }
    function kC(e) {
      if (yu(e) !== e) throw Error(k(188));
    }
    function BB(e) {
      var t = e.alternate;
      if (!t) {
        if (((t = yu(e)), t === null)) throw Error(k(188));
        return t !== e ? null : e;
      }
      for (var a = e, o = t; ;) {
        var r = a.return;
        if (r === null) break;
        var s = r.alternate;
        if (s === null) {
          if (((o = r.return), o !== null)) {
            a = o;
            continue;
          }
          break;
        }
        if (r.child === s.child) {
          for (s = r.child; s;) {
            if (s === a) return (kC(r), e);
            if (s === o) return (kC(r), t);
            s = s.sibling;
          }
          throw Error(k(188));
        }
        if (a.return !== o.return) ((a = r), (o = s));
        else {
          for (var n = !1, i = r.child; i;) {
            if (i === a) {
              ((n = !0), (a = r), (o = s));
              break;
            }
            if (i === o) {
              ((n = !0), (o = r), (a = s));
              break;
            }
            i = i.sibling;
          }
          if (!n) {
            for (i = s.child; i;) {
              if (i === a) {
                ((n = !0), (a = s), (o = r));
                break;
              }
              if (i === o) {
                ((n = !0), (o = s), (a = r));
                break;
              }
              i = i.sibling;
            }
            if (!n) throw Error(k(189));
          }
        }
        if (a.alternate !== o) throw Error(k(190));
      }
      if (a.tag !== 3) throw Error(k(188));
      return a.stateNode.current === a ? e : t;
    }
    function sI(e) {
      var t = e.tag;
      if (t === 5 || t === 26 || t === 27 || t === 6) return e;
      for (e = e.child; e !== null;) {
        if (((t = sI(e)), t !== null)) return t;
        e = e.sibling;
      }
      return null;
    }
    var je = Object.assign,
      PB = Symbol.for("react.element"),
      pd = Symbol.for("react.transitional.element"),
      Fl = Symbol.for("react.portal"),
      jn = Symbol.for("react.fragment"),
      nI = Symbol.for("react.strict_mode"),
      Ig = Symbol.for("react.profiler"),
      iI = Symbol.for("react.consumer"),
      Ho = Symbol.for("react.context"),
      yx = Symbol.for("react.forward_ref"),
      bg = Symbol.for("react.suspense"),
      Ag = Symbol.for("react.suspense_list"),
      Lx = Symbol.for("react.memo"),
      vr = Symbol.for("react.lazy"),
      wg = Symbol.for("react.activity"),
      RB = Symbol.for("react.memo_cache_sentinel"),
      EC = Symbol.iterator;
    function Pl(e) {
      return e === null || typeof e != "object"
        ? null
        : ((e = (EC && e[EC]) || e["@@iterator"]),
          typeof e == "function" ? e : null);
    }
    var qB = Symbol.for("react.client.reference");
    function Tg(e) {
      if (e == null) return null;
      if (typeof e == "function")
        return e.$$typeof === qB ? null : e.displayName || e.name || null;
      if (typeof e == "string") return e;
      switch (e) {
        case jn:
          return "Fragment";
        case Ig:
          return "Profiler";
        case nI:
          return "StrictMode";
        case bg:
          return "Suspense";
        case Ag:
          return "SuspenseList";
        case wg:
          return "Activity";
      }
      if (typeof e == "object")
        switch (e.$$typeof) {
          case Fl:
            return "Portal";
          case Ho:
            return e.displayName || "Context";
          case iI:
            return (e._context.displayName || "Context") + ".Consumer";
          case yx:
            var t = e.render;
            return (
              (e = e.displayName),
              e ||
                ((e = t.displayName || t.name || ""),
                (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
              e
            );
          case Lx:
            return (
              (t = e.displayName || null),
              t !== null ? t : Tg(e.type) || "Memo"
            );
          case vr:
            ((t = e._payload), (e = e._init));
            try {
              return Tg(e(t));
            } catch {}
        }
      return null;
    }
    var zl = Array.isArray,
      te = tI.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      Ie = EB.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      Ts = { pending: !1, data: null, method: null, action: null },
      Mg = [],
      Xn = -1;
    function yo(e) {
      return { current: e };
    }
    function At(e) {
      0 > Xn || ((e.current = Mg[Xn]), (Mg[Xn] = null), Xn--);
    }
    function Ne(e, t) {
      (Xn++, (Mg[Xn] = e.current), (e.current = t));
    }
    var xo = yo(null),
      ru = yo(null),
      Br = yo(null),
      Wd = yo(null);
    function Kd(e, t) {
      switch ((Ne(Br, t), Ne(ru, e), Ne(xo, null), t.nodeType)) {
        case 9:
        case 11:
          e = (e = t.documentElement) && (e = e.namespaceURI) ? U0(e) : 0;
          break;
        default:
          if (((e = t.tagName), (t = t.namespaceURI)))
            ((t = U0(t)), (e = T1(t, e)));
          else
            switch (e) {
              case "svg":
                e = 1;
                break;
              case "math":
                e = 2;
                break;
              default:
                e = 0;
            }
      }
      (At(xo), Ne(xo, e));
    }
    function fi() {
      (At(xo), At(ru), At(Br));
    }
    function Dg(e) {
      e.memoizedState !== null && Ne(Wd, e);
      var t = xo.current,
        a = T1(t, e.type);
      t !== a && (Ne(ru, e), Ne(xo, a));
    }
    function Zd(e) {
      (ru.current === e && (At(xo), At(ru)),
        Wd.current === e && (At(Wd), (hu._currentValue = Ts)));
    }
    var _h, BC;
    function Is(e) {
      if (_h === void 0)
        try {
          throw Error();
        } catch (a) {
          var t = a.stack.trim().match(/\n( *(at )?)/);
          ((_h = (t && t[1]) || ""),
            (BC =
              -1 <
              a.stack.indexOf(`
    at`)
                ? " (<anonymous>)"
                : -1 < a.stack.indexOf("@")
                  ? "@unknown:0:0"
                  : ""));
        }
      return (
        `
` +
        _h +
        e +
        BC
      );
    }
    var jh = !1;
    function Xh(e, t) {
      if (!e || jh) return "";
      jh = !0;
      var a = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      try {
        var o = {
          DetermineComponentFrameRoot: function () {
            try {
              if (t) {
                var c = function () {
                  throw Error();
                };
                if (
                  (Object.defineProperty(c.prototype, "props", {
                    set: function () {
                      throw Error();
                    },
                  }),
                  typeof Reflect == "object" && Reflect.construct)
                ) {
                  try {
                    Reflect.construct(c, []);
                  } catch (m) {
                    var d = m;
                  }
                  Reflect.construct(e, [], c);
                } else {
                  try {
                    c.call();
                  } catch (m) {
                    d = m;
                  }
                  e.call(c.prototype);
                }
              } else {
                try {
                  throw Error();
                } catch (m) {
                  d = m;
                }
                (c = e()) &&
                  typeof c.catch == "function" &&
                  c.catch(function () {});
              }
            } catch (m) {
              if (m && d && typeof m.stack == "string")
                return [m.stack, d.stack];
            }
            return [null, null];
          },
        };
        o.DetermineComponentFrameRoot.displayName =
          "DetermineComponentFrameRoot";
        var r = Object.getOwnPropertyDescriptor(
          o.DetermineComponentFrameRoot,
          "name",
        );
        r &&
          r.configurable &&
          Object.defineProperty(o.DetermineComponentFrameRoot, "name", {
            value: "DetermineComponentFrameRoot",
          });
        var s = o.DetermineComponentFrameRoot(),
          n = s[0],
          i = s[1];
        if (n && i) {
          var l = n.split(`
`),
            u = i.split(`
`);
          for (
            r = o = 0;
            o < l.length && !l[o].includes("DetermineComponentFrameRoot");
          )
            o++;
          for (; r < u.length && !u[r].includes("DetermineComponentFrameRoot");)
            r++;
          if (o === l.length || r === u.length)
            for (
              o = l.length - 1, r = u.length - 1;
              1 <= o && 0 <= r && l[o] !== u[r];
            )
              r--;
          for (; 1 <= o && 0 <= r; o--, r--)
            if (l[o] !== u[r]) {
              if (o !== 1 || r !== 1)
                do
                  if ((o--, r--, 0 > r || l[o] !== u[r])) {
                    var f =
                      `
` + l[o].replace(" at new ", " at ");
                    return (
                      e.displayName &&
                        f.includes("<anonymous>") &&
                        (f = f.replace("<anonymous>", e.displayName)),
                      f
                    );
                  }
                while (1 <= o && 0 <= r);
              break;
            }
        }
      } finally {
        ((jh = !1), (Error.prepareStackTrace = a));
      }
      return (a = e ? e.displayName || e.name : "") ? Is(a) : "";
    }
    function OB(e, t) {
      switch (e.tag) {
        case 26:
        case 27:
        case 5:
          return Is(e.type);
        case 16:
          return Is("Lazy");
        case 13:
          return e.child !== t && t !== null
            ? Is("Suspense Fallback")
            : Is("Suspense");
        case 19:
          return Is("SuspenseList");
        case 0:
        case 15:
          return Xh(e.type, !1);
        case 11:
          return Xh(e.type.render, !1);
        case 1:
          return Xh(e.type, !0);
        case 31:
          return Is("Activity");
        default:
          return "";
      }
    }
    function PC(e) {
      try {
        var t = "",
          a = null;
        do ((t += OB(e, a)), (a = e), (e = e.return));
        while (e);
        return t;
      } catch (o) {
        return (
          `
Error generating stack: ` +
          o.message +
          `
` +
          o.stack
        );
      }
    }
    var kg = Object.prototype.hasOwnProperty,
      Sx = gt.unstable_scheduleCallback,
      Wh = gt.unstable_cancelCallback,
      VB = gt.unstable_shouldYield,
      UB = gt.unstable_requestPaint,
      ga = gt.unstable_now,
      NB = gt.unstable_getCurrentPriorityLevel,
      lI = gt.unstable_ImmediatePriority,
      uI = gt.unstable_UserBlockingPriority,
      Yd = gt.unstable_NormalPriority,
      FB = gt.unstable_LowPriority,
      fI = gt.unstable_IdlePriority,
      zB = gt.log,
      HB = gt.unstable_setDisableYieldValue,
      Lu = null,
      xa = null;
    function Tr(e) {
      if (
        (typeof zB == "function" && HB(e),
        xa && typeof xa.setStrictMode == "function")
      )
        try {
          xa.setStrictMode(Lu, e);
        } catch {}
    }
    var ya = Math.clz32 ? Math.clz32 : jB,
      GB = Math.log,
      _B = Math.LN2;
    function jB(e) {
      return ((e >>>= 0), e === 0 ? 32 : (31 - ((GB(e) / _B) | 0)) | 0);
    }
    var hd = 256,
      gd = 262144,
      xd = 4194304;
    function bs(e) {
      var t = e & 42;
      if (t !== 0) return t;
      switch (e & -e) {
        case 1:
          return 1;
        case 2:
          return 2;
        case 4:
          return 4;
        case 8:
          return 8;
        case 16:
          return 16;
        case 32:
          return 32;
        case 64:
          return 64;
        case 128:
          return 128;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
          return e & 261888;
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return e & 3932160;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return e & 62914560;
        case 67108864:
          return 67108864;
        case 134217728:
          return 134217728;
        case 268435456:
          return 268435456;
        case 536870912:
          return 536870912;
        case 1073741824:
          return 0;
        default:
          return e;
      }
    }
    function Cc(e, t, a) {
      var o = e.pendingLanes;
      if (o === 0) return 0;
      var r = 0,
        s = e.suspendedLanes,
        n = e.pingedLanes;
      e = e.warmLanes;
      var i = o & 134217727;
      return (
        i !== 0
          ? ((o = i & ~s),
            o !== 0
              ? (r = bs(o))
              : ((n &= i),
                n !== 0
                  ? (r = bs(n))
                  : a || ((a = i & ~e), a !== 0 && (r = bs(a)))))
          : ((i = o & ~s),
            i !== 0
              ? (r = bs(i))
              : n !== 0
                ? (r = bs(n))
                : a || ((a = o & ~e), a !== 0 && (r = bs(a)))),
        r === 0
          ? 0
          : t !== 0 &&
              t !== r &&
              (t & s) === 0 &&
              ((s = r & -r),
              (a = t & -t),
              s >= a || (s === 32 && (a & 4194048) !== 0))
            ? t
            : r
      );
    }
    function Su(e, t) {
      return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
    }
    function XB(e, t) {
      switch (e) {
        case 1:
        case 2:
        case 4:
        case 8:
        case 64:
          return t + 250;
        case 16:
        case 32:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return t + 5e3;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return -1;
        case 67108864:
        case 134217728:
        case 268435456:
        case 536870912:
        case 1073741824:
          return -1;
        default:
          return -1;
      }
    }
    function dI() {
      var e = xd;
      return ((xd <<= 1), (xd & 62914560) === 0 && (xd = 4194304), e);
    }
    function Kh(e) {
      for (var t = [], a = 0; 31 > a; a++) t.push(e);
      return t;
    }
    function vu(e, t) {
      ((e.pendingLanes |= t),
        t !== 268435456 &&
          ((e.suspendedLanes = 0), (e.pingedLanes = 0), (e.warmLanes = 0)));
    }
    function WB(e, t, a, o, r, s) {
      var n = e.pendingLanes;
      ((e.pendingLanes = a),
        (e.suspendedLanes = 0),
        (e.pingedLanes = 0),
        (e.warmLanes = 0),
        (e.expiredLanes &= a),
        (e.entangledLanes &= a),
        (e.errorRecoveryDisabledLanes &= a),
        (e.shellSuspendCounter = 0));
      var i = e.entanglements,
        l = e.expirationTimes,
        u = e.hiddenUpdates;
      for (a = n & ~a; 0 < a;) {
        var f = 31 - ya(a),
          c = 1 << f;
        ((i[f] = 0), (l[f] = -1));
        var d = u[f];
        if (d !== null)
          for (u[f] = null, f = 0; f < d.length; f++) {
            var m = d[f];
            m !== null && (m.lane &= -536870913);
          }
        a &= ~c;
      }
      (o !== 0 && cI(e, o, 0),
        s !== 0 &&
          r === 0 &&
          e.tag !== 0 &&
          (e.suspendedLanes |= s & ~(n & ~t)));
    }
    function cI(e, t, a) {
      ((e.pendingLanes |= t), (e.suspendedLanes &= ~t));
      var o = 31 - ya(t);
      ((e.entangledLanes |= t),
        (e.entanglements[o] = e.entanglements[o] | 1073741824 | (a & 261930)));
    }
    function mI(e, t) {
      var a = (e.entangledLanes |= t);
      for (e = e.entanglements; a;) {
        var o = 31 - ya(a),
          r = 1 << o;
        ((r & t) | (e[o] & t) && (e[o] |= t), (a &= ~r));
      }
    }
    function pI(e, t) {
      var a = t & -t;
      return (
        (a = (a & 42) !== 0 ? 1 : vx(a)),
        (a & (e.suspendedLanes | t)) !== 0 ? 0 : a
      );
    }
    function vx(e) {
      switch (e) {
        case 2:
          e = 1;
          break;
        case 8:
          e = 4;
          break;
        case 32:
          e = 16;
          break;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          e = 128;
          break;
        case 268435456:
          e = 134217728;
          break;
        default:
          e = 0;
      }
      return e;
    }
    function Cx(e) {
      return (
        (e &= -e),
        2 < e ? (8 < e ? ((e & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
      );
    }
    function hI() {
      var e = Ie.p;
      return e !== 0 ? e : ((e = window.event), e === void 0 ? 32 : U1(e.type));
    }
    function RC(e, t) {
      var a = Ie.p;
      try {
        return ((Ie.p = e), t());
      } finally {
        Ie.p = a;
      }
    }
    var jr = Math.random().toString(36).slice(2),
      Et = "__reactFiber$" + jr,
      ia = "__reactProps$" + jr,
      vi = "__reactContainer$" + jr,
      Eg = "__reactEvents$" + jr,
      KB = "__reactListeners$" + jr,
      ZB = "__reactHandles$" + jr,
      qC = "__reactResources$" + jr,
      Cu = "__reactMarker$" + jr;
    function Ix(e) {
      (delete e[Et], delete e[ia], delete e[Eg], delete e[KB], delete e[ZB]);
    }
    function Wn(e) {
      var t = e[Et];
      if (t) return t;
      for (var a = e.parentNode; a;) {
        if ((t = a[vi] || a[Et])) {
          if (
            ((a = t.alternate),
            t.child !== null || (a !== null && a.child !== null))
          )
            for (e = G0(e); e !== null;) {
              if ((a = e[Et])) return a;
              e = G0(e);
            }
          return t;
        }
        ((e = a), (a = e.parentNode));
      }
      return null;
    }
    function Ci(e) {
      if ((e = e[Et] || e[vi])) {
        var t = e.tag;
        if (
          t === 5 ||
          t === 6 ||
          t === 13 ||
          t === 31 ||
          t === 26 ||
          t === 27 ||
          t === 3
        )
          return e;
      }
      return null;
    }
    function Hl(e) {
      var t = e.tag;
      if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
      throw Error(k(33));
    }
    function oi(e) {
      var t = e[qC];
      return (
        t ||
          (t = e[qC] =
            { hoistableStyles: new Map(), hoistableScripts: new Map() }),
        t
      );
    }
    function bt(e) {
      e[Cu] = !0;
    }
    var gI = new Set(),
      xI = {};
    function Vs(e, t) {
      (di(e, t), di(e + "Capture", t));
    }
    function di(e, t) {
      for (xI[e] = t, e = 0; e < t.length; e++) gI.add(t[e]);
    }
    var YB = RegExp(
        "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$",
      ),
      OC = {},
      VC = {};
    function QB(e) {
      return kg.call(VC, e)
        ? !0
        : kg.call(OC, e)
          ? !1
          : YB.test(e)
            ? (VC[e] = !0)
            : ((OC[e] = !0), !1);
    }
    function Bd(e, t, a) {
      if (QB(t))
        if (a === null) e.removeAttribute(t);
        else {
          switch (typeof a) {
            case "undefined":
            case "function":
            case "symbol":
              e.removeAttribute(t);
              return;
            case "boolean":
              var o = t.toLowerCase().slice(0, 5);
              if (o !== "data-" && o !== "aria-") {
                e.removeAttribute(t);
                return;
              }
          }
          e.setAttribute(t, "" + a);
        }
    }
    function yd(e, t, a) {
      if (a === null) e.removeAttribute(t);
      else {
        switch (typeof a) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            e.removeAttribute(t);
            return;
        }
        e.setAttribute(t, "" + a);
      }
    }
    function qo(e, t, a, o) {
      if (o === null) e.removeAttribute(a);
      else {
        switch (typeof o) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            e.removeAttribute(a);
            return;
        }
        e.setAttributeNS(t, a, "" + o);
      }
    }
    function Ra(e) {
      switch (typeof e) {
        case "bigint":
        case "boolean":
        case "number":
        case "string":
        case "undefined":
          return e;
        case "object":
          return e;
        default:
          return "";
      }
    }
    function yI(e) {
      var t = e.type;
      return (
        (e = e.nodeName) &&
        e.toLowerCase() === "input" &&
        (t === "checkbox" || t === "radio")
      );
    }
    function JB(e, t, a) {
      var o = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
      if (
        !e.hasOwnProperty(t) &&
        typeof o < "u" &&
        typeof o.get == "function" &&
        typeof o.set == "function"
      ) {
        var r = o.get,
          s = o.set;
        return (
          Object.defineProperty(e, t, {
            configurable: !0,
            get: function () {
              return r.call(this);
            },
            set: function (n) {
              ((a = "" + n), s.call(this, n));
            },
          }),
          Object.defineProperty(e, t, { enumerable: o.enumerable }),
          {
            getValue: function () {
              return a;
            },
            setValue: function (n) {
              a = "" + n;
            },
            stopTracking: function () {
              ((e._valueTracker = null), delete e[t]);
            },
          }
        );
      }
    }
    function Bg(e) {
      if (!e._valueTracker) {
        var t = yI(e) ? "checked" : "value";
        e._valueTracker = JB(e, t, "" + e[t]);
      }
    }
    function LI(e) {
      if (!e) return !1;
      var t = e._valueTracker;
      if (!t) return !0;
      var a = t.getValue(),
        o = "";
      return (
        e && (o = yI(e) ? (e.checked ? "true" : "false") : e.value),
        (e = o),
        e !== a ? (t.setValue(e), !0) : !1
      );
    }
    function Qd(e) {
      if (
        ((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u")
      )
        return null;
      try {
        return e.activeElement || e.body;
      } catch {
        return e.body;
      }
    }
    var $B = /[\n"\\]/g;
    function Va(e) {
      return e.replace($B, function (t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      });
    }
    function Pg(e, t, a, o, r, s, n, i) {
      ((e.name = ""),
        n != null &&
        typeof n != "function" &&
        typeof n != "symbol" &&
        typeof n != "boolean"
          ? (e.type = n)
          : e.removeAttribute("type"),
        t != null
          ? n === "number"
            ? ((t === 0 && e.value === "") || e.value != t) &&
              (e.value = "" + Ra(t))
            : e.value !== "" + Ra(t) && (e.value = "" + Ra(t))
          : (n !== "submit" && n !== "reset") || e.removeAttribute("value"),
        t != null
          ? Rg(e, n, Ra(t))
          : a != null
            ? Rg(e, n, Ra(a))
            : o != null && e.removeAttribute("value"),
        r == null && s != null && (e.defaultChecked = !!s),
        r != null &&
          (e.checked = r && typeof r != "function" && typeof r != "symbol"),
        i != null &&
        typeof i != "function" &&
        typeof i != "symbol" &&
        typeof i != "boolean"
          ? (e.name = "" + Ra(i))
          : e.removeAttribute("name"));
    }
    function SI(e, t, a, o, r, s, n, i) {
      if (
        (s != null &&
          typeof s != "function" &&
          typeof s != "symbol" &&
          typeof s != "boolean" &&
          (e.type = s),
        t != null || a != null)
      ) {
        if (!((s !== "submit" && s !== "reset") || t != null)) {
          Bg(e);
          return;
        }
        ((a = a != null ? "" + Ra(a) : ""),
          (t = t != null ? "" + Ra(t) : a),
          i || t === e.value || (e.value = t),
          (e.defaultValue = t));
      }
      ((o = o ?? r),
        (o = typeof o != "function" && typeof o != "symbol" && !!o),
        (e.checked = i ? e.checked : !!o),
        (e.defaultChecked = !!o),
        n != null &&
          typeof n != "function" &&
          typeof n != "symbol" &&
          typeof n != "boolean" &&
          (e.name = n),
        Bg(e));
    }
    function Rg(e, t, a) {
      (t === "number" && Qd(e.ownerDocument) === e) ||
        e.defaultValue === "" + a ||
        (e.defaultValue = "" + a);
    }
    function ri(e, t, a, o) {
      if (((e = e.options), t)) {
        t = {};
        for (var r = 0; r < a.length; r++) t["$" + a[r]] = !0;
        for (a = 0; a < e.length; a++)
          ((r = t.hasOwnProperty("$" + e[a].value)),
            e[a].selected !== r && (e[a].selected = r),
            r && o && (e[a].defaultSelected = !0));
      } else {
        for (a = "" + Ra(a), t = null, r = 0; r < e.length; r++) {
          if (e[r].value === a) {
            ((e[r].selected = !0), o && (e[r].defaultSelected = !0));
            return;
          }
          t !== null || e[r].disabled || (t = e[r]);
        }
        t !== null && (t.selected = !0);
      }
    }
    function vI(e, t, a) {
      if (
        t != null &&
        ((t = "" + Ra(t)), t !== e.value && (e.value = t), a == null)
      ) {
        e.defaultValue !== t && (e.defaultValue = t);
        return;
      }
      e.defaultValue = a != null ? "" + Ra(a) : "";
    }
    function CI(e, t, a, o) {
      if (t == null) {
        if (o != null) {
          if (a != null) throw Error(k(92));
          if (zl(o)) {
            if (1 < o.length) throw Error(k(93));
            o = o[0];
          }
          a = o;
        }
        (a == null && (a = ""), (t = a));
      }
      ((a = Ra(t)),
        (e.defaultValue = a),
        (o = e.textContent),
        o === a && o !== "" && o !== null && (e.value = o),
        Bg(e));
    }
    function ci(e, t) {
      if (t) {
        var a = e.firstChild;
        if (a && a === e.lastChild && a.nodeType === 3) {
          a.nodeValue = t;
          return;
        }
      }
      e.textContent = t;
    }
    var eP = new Set(
      "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
        " ",
      ),
    );
    function UC(e, t, a) {
      var o = t.indexOf("--") === 0;
      a == null || typeof a == "boolean" || a === ""
        ? o
          ? e.setProperty(t, "")
          : t === "float"
            ? (e.cssFloat = "")
            : (e[t] = "")
        : o
          ? e.setProperty(t, a)
          : typeof a != "number" || a === 0 || eP.has(t)
            ? t === "float"
              ? (e.cssFloat = a)
              : (e[t] = ("" + a).trim())
            : (e[t] = a + "px");
    }
    function II(e, t, a) {
      if (t != null && typeof t != "object") throw Error(k(62));
      if (((e = e.style), a != null)) {
        for (var o in a)
          !a.hasOwnProperty(o) ||
            (t != null && t.hasOwnProperty(o)) ||
            (o.indexOf("--") === 0
              ? e.setProperty(o, "")
              : o === "float"
                ? (e.cssFloat = "")
                : (e[o] = ""));
        for (var r in t)
          ((o = t[r]), t.hasOwnProperty(r) && a[r] !== o && UC(e, r, o));
      } else for (var s in t) t.hasOwnProperty(s) && UC(e, s, t[s]);
    }
    function bx(e) {
      if (e.indexOf("-") === -1) return !1;
      switch (e) {
        case "annotation-xml":
        case "color-profile":
        case "font-face":
        case "font-face-src":
        case "font-face-uri":
        case "font-face-format":
        case "font-face-name":
        case "missing-glyph":
          return !1;
        default:
          return !0;
      }
    }
    var tP = new Map([
        ["acceptCharset", "accept-charset"],
        ["htmlFor", "for"],
        ["httpEquiv", "http-equiv"],
        ["crossOrigin", "crossorigin"],
        ["accentHeight", "accent-height"],
        ["alignmentBaseline", "alignment-baseline"],
        ["arabicForm", "arabic-form"],
        ["baselineShift", "baseline-shift"],
        ["capHeight", "cap-height"],
        ["clipPath", "clip-path"],
        ["clipRule", "clip-rule"],
        ["colorInterpolation", "color-interpolation"],
        ["colorInterpolationFilters", "color-interpolation-filters"],
        ["colorProfile", "color-profile"],
        ["colorRendering", "color-rendering"],
        ["dominantBaseline", "dominant-baseline"],
        ["enableBackground", "enable-background"],
        ["fillOpacity", "fill-opacity"],
        ["fillRule", "fill-rule"],
        ["floodColor", "flood-color"],
        ["floodOpacity", "flood-opacity"],
        ["fontFamily", "font-family"],
        ["fontSize", "font-size"],
        ["fontSizeAdjust", "font-size-adjust"],
        ["fontStretch", "font-stretch"],
        ["fontStyle", "font-style"],
        ["fontVariant", "font-variant"],
        ["fontWeight", "font-weight"],
        ["glyphName", "glyph-name"],
        ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
        ["glyphOrientationVertical", "glyph-orientation-vertical"],
        ["horizAdvX", "horiz-adv-x"],
        ["horizOriginX", "horiz-origin-x"],
        ["imageRendering", "image-rendering"],
        ["letterSpacing", "letter-spacing"],
        ["lightingColor", "lighting-color"],
        ["markerEnd", "marker-end"],
        ["markerMid", "marker-mid"],
        ["markerStart", "marker-start"],
        ["overlinePosition", "overline-position"],
        ["overlineThickness", "overline-thickness"],
        ["paintOrder", "paint-order"],
        ["panose-1", "panose-1"],
        ["pointerEvents", "pointer-events"],
        ["renderingIntent", "rendering-intent"],
        ["shapeRendering", "shape-rendering"],
        ["stopColor", "stop-color"],
        ["stopOpacity", "stop-opacity"],
        ["strikethroughPosition", "strikethrough-position"],
        ["strikethroughThickness", "strikethrough-thickness"],
        ["strokeDasharray", "stroke-dasharray"],
        ["strokeDashoffset", "stroke-dashoffset"],
        ["strokeLinecap", "stroke-linecap"],
        ["strokeLinejoin", "stroke-linejoin"],
        ["strokeMiterlimit", "stroke-miterlimit"],
        ["strokeOpacity", "stroke-opacity"],
        ["strokeWidth", "stroke-width"],
        ["textAnchor", "text-anchor"],
        ["textDecoration", "text-decoration"],
        ["textRendering", "text-rendering"],
        ["transformOrigin", "transform-origin"],
        ["underlinePosition", "underline-position"],
        ["underlineThickness", "underline-thickness"],
        ["unicodeBidi", "unicode-bidi"],
        ["unicodeRange", "unicode-range"],
        ["unitsPerEm", "units-per-em"],
        ["vAlphabetic", "v-alphabetic"],
        ["vHanging", "v-hanging"],
        ["vIdeographic", "v-ideographic"],
        ["vMathematical", "v-mathematical"],
        ["vectorEffect", "vector-effect"],
        ["vertAdvY", "vert-adv-y"],
        ["vertOriginX", "vert-origin-x"],
        ["vertOriginY", "vert-origin-y"],
        ["wordSpacing", "word-spacing"],
        ["writingMode", "writing-mode"],
        ["xmlnsXlink", "xmlns:xlink"],
        ["xHeight", "x-height"],
      ]),
      aP =
        /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function Pd(e) {
      return aP.test("" + e)
        ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
        : e;
    }
    function Go() {}
    var qg = null;
    function Ax(e) {
      return (
        (e = e.target || e.srcElement || window),
        e.correspondingUseElement && (e = e.correspondingUseElement),
        e.nodeType === 3 ? e.parentNode : e
      );
    }
    var Kn = null,
      si = null;
    function NC(e) {
      var t = Ci(e);
      if (t && (e = t.stateNode)) {
        var a = e[ia] || null;
        e: switch (((e = t.stateNode), t.type)) {
          case "input":
            if (
              (Pg(
                e,
                a.value,
                a.defaultValue,
                a.defaultValue,
                a.checked,
                a.defaultChecked,
                a.type,
                a.name,
              ),
              (t = a.name),
              a.type === "radio" && t != null)
            ) {
              for (a = e; a.parentNode;) a = a.parentNode;
              for (
                a = a.querySelectorAll(
                  'input[name="' + Va("" + t) + '"][type="radio"]',
                ),
                  t = 0;
                t < a.length;
                t++
              ) {
                var o = a[t];
                if (o !== e && o.form === e.form) {
                  var r = o[ia] || null;
                  if (!r) throw Error(k(90));
                  Pg(
                    o,
                    r.value,
                    r.defaultValue,
                    r.defaultValue,
                    r.checked,
                    r.defaultChecked,
                    r.type,
                    r.name,
                  );
                }
              }
              for (t = 0; t < a.length; t++)
                ((o = a[t]), o.form === e.form && LI(o));
            }
            break e;
          case "textarea":
            vI(e, a.value, a.defaultValue);
            break e;
          case "select":
            ((t = a.value), t != null && ri(e, !!a.multiple, t, !1));
        }
      }
    }
    var Zh = !1;
    function bI(e, t, a) {
      if (Zh) return e(t, a);
      Zh = !0;
      try {
        var o = e(t);
        return o;
      } finally {
        if (
          ((Zh = !1),
          (Kn !== null || si !== null) &&
            (Rc(), Kn && ((t = Kn), (e = si), (si = Kn = null), NC(t), e)))
        )
          for (t = 0; t < e.length; t++) NC(e[t]);
      }
    }
    function su(e, t) {
      var a = e.stateNode;
      if (a === null) return null;
      var o = a[ia] || null;
      if (o === null) return null;
      a = o[t];
      e: switch (t) {
        case "onClick":
        case "onClickCapture":
        case "onDoubleClick":
        case "onDoubleClickCapture":
        case "onMouseDown":
        case "onMouseDownCapture":
        case "onMouseMove":
        case "onMouseMoveCapture":
        case "onMouseUp":
        case "onMouseUpCapture":
        case "onMouseEnter":
          ((o = !o.disabled) ||
            ((e = e.type),
            (o = !(
              e === "button" ||
              e === "input" ||
              e === "select" ||
              e === "textarea"
            ))),
            (e = !o));
          break e;
        default:
          e = !1;
      }
      if (e) return null;
      if (a && typeof a != "function") throw Error(k(231, t, typeof a));
      return a;
    }
    var Ko = !(
        typeof window > "u" ||
        typeof window.document > "u" ||
        typeof window.document.createElement > "u"
      ),
      Og = !1;
    if (Ko)
      try {
        ((Fn = {}),
          Object.defineProperty(Fn, "passive", {
            get: function () {
              Og = !0;
            },
          }),
          window.addEventListener("test", Fn, Fn),
          window.removeEventListener("test", Fn, Fn));
      } catch {
        Og = !1;
      }
    var Fn,
      Mr = null,
      wx = null,
      Rd = null;
    function AI() {
      if (Rd) return Rd;
      var e,
        t = wx,
        a = t.length,
        o,
        r = "value" in Mr ? Mr.value : Mr.textContent,
        s = r.length;
      for (e = 0; e < a && t[e] === r[e]; e++);
      var n = a - e;
      for (o = 1; o <= n && t[a - o] === r[s - o]; o++);
      return (Rd = r.slice(e, 1 < o ? 1 - o : void 0));
    }
    function qd(e) {
      var t = e.keyCode;
      return (
        "charCode" in e
          ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
          : (e = t),
        e === 10 && (e = 13),
        32 <= e || e === 13 ? e : 0
      );
    }
    function Ld() {
      return !0;
    }
    function FC() {
      return !1;
    }
    function la(e) {
      function t(a, o, r, s, n) {
        ((this._reactName = a),
          (this._targetInst = r),
          (this.type = o),
          (this.nativeEvent = s),
          (this.target = n),
          (this.currentTarget = null));
        for (var i in e)
          e.hasOwnProperty(i) && ((a = e[i]), (this[i] = a ? a(s) : s[i]));
        return (
          (this.isDefaultPrevented = (
            s.defaultPrevented != null
              ? s.defaultPrevented
              : s.returnValue === !1
          )
            ? Ld
            : FC),
          (this.isPropagationStopped = FC),
          this
        );
      }
      return (
        je(t.prototype, {
          preventDefault: function () {
            this.defaultPrevented = !0;
            var a = this.nativeEvent;
            a &&
              (a.preventDefault
                ? a.preventDefault()
                : typeof a.returnValue != "unknown" && (a.returnValue = !1),
              (this.isDefaultPrevented = Ld));
          },
          stopPropagation: function () {
            var a = this.nativeEvent;
            a &&
              (a.stopPropagation
                ? a.stopPropagation()
                : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0),
              (this.isPropagationStopped = Ld));
          },
          persist: function () {},
          isPersistent: Ld,
        }),
        t
      );
    }
    var Us = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function (e) {
          return e.timeStamp || Date.now();
        },
        defaultPrevented: 0,
        isTrusted: 0,
      },
      Ic = la(Us),
      Iu = je({}, Us, { view: 0, detail: 0 }),
      oP = la(Iu),
      Yh,
      Qh,
      Rl,
      bc = je({}, Iu, {
        screenX: 0,
        screenY: 0,
        clientX: 0,
        clientY: 0,
        pageX: 0,
        pageY: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        getModifierState: Tx,
        button: 0,
        buttons: 0,
        relatedTarget: function (e) {
          return e.relatedTarget === void 0
            ? e.fromElement === e.srcElement
              ? e.toElement
              : e.fromElement
            : e.relatedTarget;
        },
        movementX: function (e) {
          return "movementX" in e
            ? e.movementX
            : (e !== Rl &&
                (Rl && e.type === "mousemove"
                  ? ((Yh = e.screenX - Rl.screenX),
                    (Qh = e.screenY - Rl.screenY))
                  : (Qh = Yh = 0),
                (Rl = e)),
              Yh);
        },
        movementY: function (e) {
          return "movementY" in e ? e.movementY : Qh;
        },
      }),
      zC = la(bc),
      rP = je({}, bc, { dataTransfer: 0 }),
      sP = la(rP),
      nP = je({}, Iu, { relatedTarget: 0 }),
      Jh = la(nP),
      iP = je({}, Us, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
      lP = la(iP),
      uP = je({}, Us, {
        clipboardData: function (e) {
          return "clipboardData" in e ? e.clipboardData : window.clipboardData;
        },
      }),
      fP = la(uP),
      dP = je({}, Us, { data: 0 }),
      HC = la(dP),
      cP = {
        Esc: "Escape",
        Spacebar: " ",
        Left: "ArrowLeft",
        Up: "ArrowUp",
        Right: "ArrowRight",
        Down: "ArrowDown",
        Del: "Delete",
        Win: "OS",
        Menu: "ContextMenu",
        Apps: "ContextMenu",
        Scroll: "ScrollLock",
        MozPrintableKey: "Unidentified",
      },
      mP = {
        8: "Backspace",
        9: "Tab",
        12: "Clear",
        13: "Enter",
        16: "Shift",
        17: "Control",
        18: "Alt",
        19: "Pause",
        20: "CapsLock",
        27: "Escape",
        32: " ",
        33: "PageUp",
        34: "PageDown",
        35: "End",
        36: "Home",
        37: "ArrowLeft",
        38: "ArrowUp",
        39: "ArrowRight",
        40: "ArrowDown",
        45: "Insert",
        46: "Delete",
        112: "F1",
        113: "F2",
        114: "F3",
        115: "F4",
        116: "F5",
        117: "F6",
        118: "F7",
        119: "F8",
        120: "F9",
        121: "F10",
        122: "F11",
        123: "F12",
        144: "NumLock",
        145: "ScrollLock",
        224: "Meta",
      },
      pP = {
        Alt: "altKey",
        Control: "ctrlKey",
        Meta: "metaKey",
        Shift: "shiftKey",
      };
    function hP(e) {
      var t = this.nativeEvent;
      return t.getModifierState
        ? t.getModifierState(e)
        : (e = pP[e])
          ? !!t[e]
          : !1;
    }
    function Tx() {
      return hP;
    }
    var gP = je({}, Iu, {
        key: function (e) {
          if (e.key) {
            var t = cP[e.key] || e.key;
            if (t !== "Unidentified") return t;
          }
          return e.type === "keypress"
            ? ((e = qd(e)), e === 13 ? "Enter" : String.fromCharCode(e))
            : e.type === "keydown" || e.type === "keyup"
              ? mP[e.keyCode] || "Unidentified"
              : "";
        },
        code: 0,
        location: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        repeat: 0,
        locale: 0,
        getModifierState: Tx,
        charCode: function (e) {
          return e.type === "keypress" ? qd(e) : 0;
        },
        keyCode: function (e) {
          return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
        },
        which: function (e) {
          return e.type === "keypress"
            ? qd(e)
            : e.type === "keydown" || e.type === "keyup"
              ? e.keyCode
              : 0;
        },
      }),
      xP = la(gP),
      yP = je({}, bc, {
        pointerId: 0,
        width: 0,
        height: 0,
        pressure: 0,
        tangentialPressure: 0,
        tiltX: 0,
        tiltY: 0,
        twist: 0,
        pointerType: 0,
        isPrimary: 0,
      }),
      GC = la(yP),
      LP = je({}, Iu, {
        touches: 0,
        targetTouches: 0,
        changedTouches: 0,
        altKey: 0,
        metaKey: 0,
        ctrlKey: 0,
        shiftKey: 0,
        getModifierState: Tx,
      }),
      SP = la(LP),
      vP = je({}, Us, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
      CP = la(vP),
      IP = je({}, bc, {
        deltaX: function (e) {
          return "deltaX" in e
            ? e.deltaX
            : "wheelDeltaX" in e
              ? -e.wheelDeltaX
              : 0;
        },
        deltaY: function (e) {
          return "deltaY" in e
            ? e.deltaY
            : "wheelDeltaY" in e
              ? -e.wheelDeltaY
              : "wheelDelta" in e
                ? -e.wheelDelta
                : 0;
        },
        deltaZ: 0,
        deltaMode: 0,
      }),
      bP = la(IP),
      AP = je({}, Us, { newState: 0, oldState: 0 }),
      wP = la(AP),
      TP = [9, 13, 27, 32],
      Mx = Ko && "CompositionEvent" in window,
      jl = null;
    Ko && "documentMode" in document && (jl = document.documentMode);
    var MP = Ko && "TextEvent" in window && !jl,
      wI = Ko && (!Mx || (jl && 8 < jl && 11 >= jl)),
      _C = " ",
      jC = !1;
    function TI(e, t) {
      switch (e) {
        case "keyup":
          return TP.indexOf(t.keyCode) !== -1;
        case "keydown":
          return t.keyCode !== 229;
        case "keypress":
        case "mousedown":
        case "focusout":
          return !0;
        default:
          return !1;
      }
    }
    function MI(e) {
      return (
        (e = e.detail),
        typeof e == "object" && "data" in e ? e.data : null
      );
    }
    var Zn = !1;
    function DP(e, t) {
      switch (e) {
        case "compositionend":
          return MI(t);
        case "keypress":
          return t.which !== 32 ? null : ((jC = !0), _C);
        case "textInput":
          return ((e = t.data), e === _C && jC ? null : e);
        default:
          return null;
      }
    }
    function kP(e, t) {
      if (Zn)
        return e === "compositionend" || (!Mx && TI(e, t))
          ? ((e = AI()), (Rd = wx = Mr = null), (Zn = !1), e)
          : null;
      switch (e) {
        case "paste":
          return null;
        case "keypress":
          if (
            !(t.ctrlKey || t.altKey || t.metaKey) ||
            (t.ctrlKey && t.altKey)
          ) {
            if (t.char && 1 < t.char.length) return t.char;
            if (t.which) return String.fromCharCode(t.which);
          }
          return null;
        case "compositionend":
          return wI && t.locale !== "ko" ? null : t.data;
        default:
          return null;
      }
    }
    var EP = {
      color: !0,
      date: !0,
      datetime: !0,
      "datetime-local": !0,
      email: !0,
      month: !0,
      number: !0,
      password: !0,
      range: !0,
      search: !0,
      tel: !0,
      text: !0,
      time: !0,
      url: !0,
      week: !0,
    };
    function XC(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return t === "input" ? !!EP[e.type] : t === "textarea";
    }
    function DI(e, t, a, o) {
      (Kn ? (si ? si.push(o) : (si = [o])) : (Kn = o),
        (t = hc(t, "onChange")),
        0 < t.length &&
          ((a = new Ic("onChange", "change", null, a, o)),
          e.push({ event: a, listeners: t })));
    }
    var Xl = null,
      nu = null;
    function BP(e) {
      b1(e, 0);
    }
    function Ac(e) {
      var t = Hl(e);
      if (LI(t)) return e;
    }
    function WC(e, t) {
      if (e === "change") return t;
    }
    var kI = !1;
    Ko &&
      (Ko
        ? ((vd = "oninput" in document),
          vd ||
            (($h = document.createElement("div")),
            $h.setAttribute("oninput", "return;"),
            (vd = typeof $h.oninput == "function")),
          (Sd = vd))
        : (Sd = !1),
      (kI = Sd && (!document.documentMode || 9 < document.documentMode)));
    var Sd, vd, $h;
    function KC() {
      Xl && (Xl.detachEvent("onpropertychange", EI), (nu = Xl = null));
    }
    function EI(e) {
      if (e.propertyName === "value" && Ac(nu)) {
        var t = [];
        (DI(t, nu, e, Ax(e)), bI(BP, t));
      }
    }
    function PP(e, t, a) {
      e === "focusin"
        ? (KC(), (Xl = t), (nu = a), Xl.attachEvent("onpropertychange", EI))
        : e === "focusout" && KC();
    }
    function RP(e) {
      if (e === "selectionchange" || e === "keyup" || e === "keydown")
        return Ac(nu);
    }
    function qP(e, t) {
      if (e === "click") return Ac(t);
    }
    function OP(e, t) {
      if (e === "input" || e === "change") return Ac(t);
    }
    function VP(e, t) {
      return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
    }
    var Sa = typeof Object.is == "function" ? Object.is : VP;
    function iu(e, t) {
      if (Sa(e, t)) return !0;
      if (
        typeof e != "object" ||
        e === null ||
        typeof t != "object" ||
        t === null
      )
        return !1;
      var a = Object.keys(e),
        o = Object.keys(t);
      if (a.length !== o.length) return !1;
      for (o = 0; o < a.length; o++) {
        var r = a[o];
        if (!kg.call(t, r) || !Sa(e[r], t[r])) return !1;
      }
      return !0;
    }
    function ZC(e) {
      for (; e && e.firstChild;) e = e.firstChild;
      return e;
    }
    function YC(e, t) {
      var a = ZC(e);
      e = 0;
      for (var o; a;) {
        if (a.nodeType === 3) {
          if (((o = e + a.textContent.length), e <= t && o >= t))
            return { node: a, offset: t - e };
          e = o;
        }
        e: {
          for (; a;) {
            if (a.nextSibling) {
              a = a.nextSibling;
              break e;
            }
            a = a.parentNode;
          }
          a = void 0;
        }
        a = ZC(a);
      }
    }
    function BI(e, t) {
      return e && t
        ? e === t
          ? !0
          : e && e.nodeType === 3
            ? !1
            : t && t.nodeType === 3
              ? BI(e, t.parentNode)
              : "contains" in e
                ? e.contains(t)
                : e.compareDocumentPosition
                  ? !!(e.compareDocumentPosition(t) & 16)
                  : !1
        : !1;
    }
    function PI(e) {
      e =
        e != null &&
        e.ownerDocument != null &&
        e.ownerDocument.defaultView != null
          ? e.ownerDocument.defaultView
          : window;
      for (var t = Qd(e.document); t instanceof e.HTMLIFrameElement;) {
        try {
          var a = typeof t.contentWindow.location.href == "string";
        } catch {
          a = !1;
        }
        if (a) e = t.contentWindow;
        else break;
        t = Qd(e.document);
      }
      return t;
    }
    function Dx(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return (
        t &&
        ((t === "input" &&
          (e.type === "text" ||
            e.type === "search" ||
            e.type === "tel" ||
            e.type === "url" ||
            e.type === "password")) ||
          t === "textarea" ||
          e.contentEditable === "true")
      );
    }
    var UP = Ko && "documentMode" in document && 11 >= document.documentMode,
      Yn = null,
      Vg = null,
      Wl = null,
      Ug = !1;
    function QC(e, t, a) {
      var o =
        a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
      Ug ||
        Yn == null ||
        Yn !== Qd(o) ||
        ((o = Yn),
        "selectionStart" in o && Dx(o)
          ? (o = { start: o.selectionStart, end: o.selectionEnd })
          : ((o = (
              (o.ownerDocument && o.ownerDocument.defaultView) ||
              window
            ).getSelection()),
            (o = {
              anchorNode: o.anchorNode,
              anchorOffset: o.anchorOffset,
              focusNode: o.focusNode,
              focusOffset: o.focusOffset,
            })),
        (Wl && iu(Wl, o)) ||
          ((Wl = o),
          (o = hc(Vg, "onSelect")),
          0 < o.length &&
            ((t = new Ic("onSelect", "select", null, t, a)),
            e.push({ event: t, listeners: o }),
            (t.target = Yn))));
    }
    function Cs(e, t) {
      var a = {};
      return (
        (a[e.toLowerCase()] = t.toLowerCase()),
        (a["Webkit" + e] = "webkit" + t),
        (a["Moz" + e] = "moz" + t),
        a
      );
    }
    var Qn = {
        animationend: Cs("Animation", "AnimationEnd"),
        animationiteration: Cs("Animation", "AnimationIteration"),
        animationstart: Cs("Animation", "AnimationStart"),
        transitionrun: Cs("Transition", "TransitionRun"),
        transitionstart: Cs("Transition", "TransitionStart"),
        transitioncancel: Cs("Transition", "TransitionCancel"),
        transitionend: Cs("Transition", "TransitionEnd"),
      },
      eg = {},
      RI = {};
    Ko &&
      ((RI = document.createElement("div").style),
      "AnimationEvent" in window ||
        (delete Qn.animationend.animation,
        delete Qn.animationiteration.animation,
        delete Qn.animationstart.animation),
      "TransitionEvent" in window || delete Qn.transitionend.transition);
    function Ns(e) {
      if (eg[e]) return eg[e];
      if (!Qn[e]) return e;
      var t = Qn[e],
        a;
      for (a in t) if (t.hasOwnProperty(a) && a in RI) return (eg[e] = t[a]);
      return e;
    }
    var qI = Ns("animationend"),
      OI = Ns("animationiteration"),
      VI = Ns("animationstart"),
      NP = Ns("transitionrun"),
      FP = Ns("transitionstart"),
      zP = Ns("transitioncancel"),
      UI = Ns("transitionend"),
      NI = new Map(),
      Ng =
        "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
          " ",
        );
    Ng.push("scrollEnd");
    function to(e, t) {
      (NI.set(e, t), Vs(t, [e]));
    }
    var Jd =
        typeof reportError == "function"
          ? reportError
          : function (e) {
              if (
                typeof window == "object" &&
                typeof window.ErrorEvent == "function"
              ) {
                var t = new window.ErrorEvent("error", {
                  bubbles: !0,
                  cancelable: !0,
                  message:
                    typeof e == "object" &&
                    e !== null &&
                    typeof e.message == "string"
                      ? String(e.message)
                      : String(e),
                  error: e,
                });
                if (!window.dispatchEvent(t)) return;
              } else if (
                typeof process == "object" &&
                typeof process.emit == "function"
              ) {
                process.emit("uncaughtException", e);
                return;
              }
              console.error(e);
            },
      Pa = [],
      Jn = 0,
      kx = 0;
    function wc() {
      for (var e = Jn, t = (kx = Jn = 0); t < e;) {
        var a = Pa[t];
        Pa[t++] = null;
        var o = Pa[t];
        Pa[t++] = null;
        var r = Pa[t];
        Pa[t++] = null;
        var s = Pa[t];
        if (((Pa[t++] = null), o !== null && r !== null)) {
          var n = o.pending;
          (n === null ? (r.next = r) : ((r.next = n.next), (n.next = r)),
            (o.pending = r));
        }
        s !== 0 && FI(a, r, s);
      }
    }
    function Tc(e, t, a, o) {
      ((Pa[Jn++] = e),
        (Pa[Jn++] = t),
        (Pa[Jn++] = a),
        (Pa[Jn++] = o),
        (kx |= o),
        (e.lanes |= o),
        (e = e.alternate),
        e !== null && (e.lanes |= o));
    }
    function Ex(e, t, a, o) {
      return (Tc(e, t, a, o), $d(e));
    }
    function Fs(e, t) {
      return (Tc(e, null, null, t), $d(e));
    }
    function FI(e, t, a) {
      e.lanes |= a;
      var o = e.alternate;
      o !== null && (o.lanes |= a);
      for (var r = !1, s = e.return; s !== null;)
        ((s.childLanes |= a),
          (o = s.alternate),
          o !== null && (o.childLanes |= a),
          s.tag === 22 &&
            ((e = s.stateNode), e === null || e._visibility & 1 || (r = !0)),
          (e = s),
          (s = s.return));
      return e.tag === 3
        ? ((s = e.stateNode),
          r &&
            t !== null &&
            ((r = 31 - ya(a)),
            (e = s.hiddenUpdates),
            (o = e[r]),
            o === null ? (e[r] = [t]) : o.push(t),
            (t.lane = a | 536870912)),
          s)
        : null;
    }
    function $d(e) {
      if (50 < au) throw ((au = 0), (nx = null), Error(k(185)));
      for (var t = e.return; t !== null;) ((e = t), (t = e.return));
      return e.tag === 3 ? e.stateNode : null;
    }
    var $n = {};
    function HP(e, t, a, o) {
      ((this.tag = e),
        (this.key = a),
        (this.sibling =
          this.child =
          this.return =
          this.stateNode =
          this.type =
          this.elementType =
            null),
        (this.index = 0),
        (this.refCleanup = this.ref = null),
        (this.pendingProps = t),
        (this.dependencies =
          this.memoizedState =
          this.updateQueue =
          this.memoizedProps =
            null),
        (this.mode = o),
        (this.subtreeFlags = this.flags = 0),
        (this.deletions = null),
        (this.childLanes = this.lanes = 0),
        (this.alternate = null));
    }
    function pa(e, t, a, o) {
      return new HP(e, t, a, o);
    }
    function Bx(e) {
      return ((e = e.prototype), !(!e || !e.isReactComponent));
    }
    function jo(e, t) {
      var a = e.alternate;
      return (
        a === null
          ? ((a = pa(e.tag, t, e.key, e.mode)),
            (a.elementType = e.elementType),
            (a.type = e.type),
            (a.stateNode = e.stateNode),
            (a.alternate = e),
            (e.alternate = a))
          : ((a.pendingProps = t),
            (a.type = e.type),
            (a.flags = 0),
            (a.subtreeFlags = 0),
            (a.deletions = null)),
        (a.flags = e.flags & 65011712),
        (a.childLanes = e.childLanes),
        (a.lanes = e.lanes),
        (a.child = e.child),
        (a.memoizedProps = e.memoizedProps),
        (a.memoizedState = e.memoizedState),
        (a.updateQueue = e.updateQueue),
        (t = e.dependencies),
        (a.dependencies =
          t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
        (a.sibling = e.sibling),
        (a.index = e.index),
        (a.ref = e.ref),
        (a.refCleanup = e.refCleanup),
        a
      );
    }
    function zI(e, t) {
      e.flags &= 65011714;
      var a = e.alternate;
      return (
        a === null
          ? ((e.childLanes = 0),
            (e.lanes = t),
            (e.child = null),
            (e.subtreeFlags = 0),
            (e.memoizedProps = null),
            (e.memoizedState = null),
            (e.updateQueue = null),
            (e.dependencies = null),
            (e.stateNode = null))
          : ((e.childLanes = a.childLanes),
            (e.lanes = a.lanes),
            (e.child = a.child),
            (e.subtreeFlags = 0),
            (e.deletions = null),
            (e.memoizedProps = a.memoizedProps),
            (e.memoizedState = a.memoizedState),
            (e.updateQueue = a.updateQueue),
            (e.type = a.type),
            (t = a.dependencies),
            (e.dependencies =
              t === null
                ? null
                : { lanes: t.lanes, firstContext: t.firstContext })),
        e
      );
    }
    function Od(e, t, a, o, r, s) {
      var n = 0;
      if (((o = e), typeof e == "function")) Bx(e) && (n = 1);
      else if (typeof e == "string")
        n = jR(e, a, xo.current)
          ? 26
          : e === "html" || e === "head" || e === "body"
            ? 27
            : 5;
      else
        e: switch (e) {
          case wg:
            return (
              (e = pa(31, a, t, r)),
              (e.elementType = wg),
              (e.lanes = s),
              e
            );
          case jn:
            return Ms(a.children, r, s, t);
          case nI:
            ((n = 8), (r |= 24));
            break;
          case Ig:
            return (
              (e = pa(12, a, t, r | 2)),
              (e.elementType = Ig),
              (e.lanes = s),
              e
            );
          case bg:
            return (
              (e = pa(13, a, t, r)),
              (e.elementType = bg),
              (e.lanes = s),
              e
            );
          case Ag:
            return (
              (e = pa(19, a, t, r)),
              (e.elementType = Ag),
              (e.lanes = s),
              e
            );
          default:
            if (typeof e == "object" && e !== null)
              switch (e.$$typeof) {
                case Ho:
                  n = 10;
                  break e;
                case iI:
                  n = 9;
                  break e;
                case yx:
                  n = 11;
                  break e;
                case Lx:
                  n = 14;
                  break e;
                case vr:
                  ((n = 16), (o = null));
                  break e;
              }
            ((n = 29),
              (a = Error(k(130, e === null ? "null" : typeof e, ""))),
              (o = null));
        }
      return (
        (t = pa(n, a, t, r)),
        (t.elementType = e),
        (t.type = o),
        (t.lanes = s),
        t
      );
    }
    function Ms(e, t, a, o) {
      return ((e = pa(7, e, o, t)), (e.lanes = a), e);
    }
    function tg(e, t, a) {
      return ((e = pa(6, e, null, t)), (e.lanes = a), e);
    }
    function HI(e) {
      var t = pa(18, null, null, 0);
      return ((t.stateNode = e), t);
    }
    function ag(e, t, a) {
      return (
        (t = pa(4, e.children !== null ? e.children : [], e.key, t)),
        (t.lanes = a),
        (t.stateNode = {
          containerInfo: e.containerInfo,
          pendingChildren: null,
          implementation: e.implementation,
        }),
        t
      );
    }
    var JC = new WeakMap();
    function Ua(e, t) {
      if (typeof e == "object" && e !== null) {
        var a = JC.get(e);
        return a !== void 0
          ? a
          : ((t = { value: e, source: t, stack: PC(t) }), JC.set(e, t), t);
      }
      return { value: e, source: t, stack: PC(t) };
    }
    var ei = [],
      ti = 0,
      ec = null,
      lu = 0,
      qa = [],
      Oa = 0,
      zr = null,
      po = 1,
      ho = "";
    function Fo(e, t) {
      ((ei[ti++] = lu), (ei[ti++] = ec), (ec = e), (lu = t));
    }
    function GI(e, t, a) {
      ((qa[Oa++] = po), (qa[Oa++] = ho), (qa[Oa++] = zr), (zr = e));
      var o = po;
      e = ho;
      var r = 32 - ya(o) - 1;
      ((o &= ~(1 << r)), (a += 1));
      var s = 32 - ya(t) + r;
      if (30 < s) {
        var n = r - (r % 5);
        ((s = (o & ((1 << n) - 1)).toString(32)),
          (o >>= n),
          (r -= n),
          (po = (1 << (32 - ya(t) + r)) | (a << r) | o),
          (ho = s + e));
      } else ((po = (1 << s) | (a << r) | o), (ho = e));
    }
    function Px(e) {
      e.return !== null && (Fo(e, 1), GI(e, 1, 0));
    }
    function Rx(e) {
      for (; e === ec;)
        ((ec = ei[--ti]), (ei[ti] = null), (lu = ei[--ti]), (ei[ti] = null));
      for (; e === zr;)
        ((zr = qa[--Oa]),
          (qa[Oa] = null),
          (ho = qa[--Oa]),
          (qa[Oa] = null),
          (po = qa[--Oa]),
          (qa[Oa] = null));
    }
    function _I(e, t) {
      ((qa[Oa++] = po),
        (qa[Oa++] = ho),
        (qa[Oa++] = zr),
        (po = t.id),
        (ho = t.overflow),
        (zr = e));
    }
    var Bt = null,
      _e = null,
      Se = !1,
      Pr = null,
      Na = !1,
      Fg = Error(k(519));
    function Hr(e) {
      var t = Error(
        k(
          418,
          1 < arguments.length && arguments[1] !== void 0 && arguments[1]
            ? "text"
            : "HTML",
          "",
        ),
      );
      throw (uu(Ua(t, e)), Fg);
    }
    function $C(e) {
      var t = e.stateNode,
        a = e.type,
        o = e.memoizedProps;
      switch (((t[Et] = e), (t[ia] = o), a)) {
        case "dialog":
          (pe("cancel", t), pe("close", t));
          break;
        case "iframe":
        case "object":
        case "embed":
          pe("load", t);
          break;
        case "video":
        case "audio":
          for (a = 0; a < mu.length; a++) pe(mu[a], t);
          break;
        case "source":
          pe("error", t);
          break;
        case "img":
        case "image":
        case "link":
          (pe("error", t), pe("load", t));
          break;
        case "details":
          pe("toggle", t);
          break;
        case "input":
          (pe("invalid", t),
            SI(
              t,
              o.value,
              o.defaultValue,
              o.checked,
              o.defaultChecked,
              o.type,
              o.name,
              !0,
            ));
          break;
        case "select":
          pe("invalid", t);
          break;
        case "textarea":
          (pe("invalid", t), CI(t, o.value, o.defaultValue, o.children));
      }
      ((a = o.children),
        (typeof a != "string" &&
          typeof a != "number" &&
          typeof a != "bigint") ||
        t.textContent === "" + a ||
        o.suppressHydrationWarning === !0 ||
        w1(t.textContent, a)
          ? (o.popover != null && (pe("beforetoggle", t), pe("toggle", t)),
            o.onScroll != null && pe("scroll", t),
            o.onScrollEnd != null && pe("scrollend", t),
            o.onClick != null && (t.onclick = Go),
            (t = !0))
          : (t = !1),
        t || Hr(e, !0));
    }
    function e0(e) {
      for (Bt = e.return; Bt;)
        switch (Bt.tag) {
          case 5:
          case 31:
          case 13:
            Na = !1;
            return;
          case 27:
          case 3:
            Na = !0;
            return;
          default:
            Bt = Bt.return;
        }
    }
    function zn(e) {
      if (e !== Bt) return !1;
      if (!Se) return (e0(e), (Se = !0), !1);
      var t = e.tag,
        a;
      if (
        ((a = t !== 3 && t !== 27) &&
          ((a = t === 5) &&
            ((a = e.type),
            (a =
              !(a !== "form" && a !== "button") ||
              dx(e.type, e.memoizedProps))),
          (a = !a)),
        a && _e && Hr(e),
        e0(e),
        t === 13)
      ) {
        if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
          throw Error(k(317));
        _e = H0(e);
      } else if (t === 31) {
        if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
          throw Error(k(317));
        _e = H0(e);
      } else
        t === 27
          ? ((t = _e),
            Xr(e.type) ? ((e = hx), (hx = null), (_e = e)) : (_e = t))
          : (_e = Bt ? za(e.stateNode.nextSibling) : null);
      return !0;
    }
    function Bs() {
      ((_e = Bt = null), (Se = !1));
    }
    function og() {
      var e = Pr;
      return (
        e !== null &&
          (sa === null ? (sa = e) : sa.push.apply(sa, e), (Pr = null)),
        e
      );
    }
    function uu(e) {
      Pr === null ? (Pr = [e]) : Pr.push(e);
    }
    var zg = yo(null),
      zs = null,
      _o = null;
    function Ir(e, t, a) {
      (Ne(zg, t._currentValue), (t._currentValue = a));
    }
    function Xo(e) {
      ((e._currentValue = zg.current), At(zg));
    }
    function Hg(e, t, a) {
      for (; e !== null;) {
        var o = e.alternate;
        if (
          ((e.childLanes & t) !== t
            ? ((e.childLanes |= t), o !== null && (o.childLanes |= t))
            : o !== null && (o.childLanes & t) !== t && (o.childLanes |= t),
          e === a)
        )
          break;
        e = e.return;
      }
    }
    function Gg(e, t, a, o) {
      var r = e.child;
      for (r !== null && (r.return = e); r !== null;) {
        var s = r.dependencies;
        if (s !== null) {
          var n = r.child;
          s = s.firstContext;
          e: for (; s !== null;) {
            var i = s;
            s = r;
            for (var l = 0; l < t.length; l++)
              if (i.context === t[l]) {
                ((s.lanes |= a),
                  (i = s.alternate),
                  i !== null && (i.lanes |= a),
                  Hg(s.return, a, e),
                  o || (n = null));
                break e;
              }
            s = i.next;
          }
        } else if (r.tag === 18) {
          if (((n = r.return), n === null)) throw Error(k(341));
          ((n.lanes |= a),
            (s = n.alternate),
            s !== null && (s.lanes |= a),
            Hg(n, a, e),
            (n = null));
        } else n = r.child;
        if (n !== null) n.return = r;
        else
          for (n = r; n !== null;) {
            if (n === e) {
              n = null;
              break;
            }
            if (((r = n.sibling), r !== null)) {
              ((r.return = n.return), (n = r));
              break;
            }
            n = n.return;
          }
        r = n;
      }
    }
    function Ii(e, t, a, o) {
      e = null;
      for (var r = t, s = !1; r !== null;) {
        if (!s) {
          if ((r.flags & 524288) !== 0) s = !0;
          else if ((r.flags & 262144) !== 0) break;
        }
        if (r.tag === 10) {
          var n = r.alternate;
          if (n === null) throw Error(k(387));
          if (((n = n.memoizedProps), n !== null)) {
            var i = r.type;
            Sa(r.pendingProps.value, n.value) ||
              (e !== null ? e.push(i) : (e = [i]));
          }
        } else if (r === Wd.current) {
          if (((n = r.alternate), n === null)) throw Error(k(387));
          n.memoizedState.memoizedState !== r.memoizedState.memoizedState &&
            (e !== null ? e.push(hu) : (e = [hu]));
        }
        r = r.return;
      }
      (e !== null && Gg(t, e, a, o), (t.flags |= 262144));
    }
    function tc(e) {
      for (e = e.firstContext; e !== null;) {
        if (!Sa(e.context._currentValue, e.memoizedValue)) return !0;
        e = e.next;
      }
      return !1;
    }
    function Ps(e) {
      ((zs = e),
        (_o = null),
        (e = e.dependencies),
        e !== null && (e.firstContext = null));
    }
    function Pt(e) {
      return jI(zs, e);
    }
    function Cd(e, t) {
      return (zs === null && Ps(e), jI(e, t));
    }
    function jI(e, t) {
      var a = t._currentValue;
      if (((t = { context: t, memoizedValue: a, next: null }), _o === null)) {
        if (e === null) throw Error(k(308));
        ((_o = t),
          (e.dependencies = { lanes: 0, firstContext: t }),
          (e.flags |= 524288));
      } else _o = _o.next = t;
      return a;
    }
    var GP =
        typeof AbortController < "u"
          ? AbortController
          : function () {
              var e = [],
                t = (this.signal = {
                  aborted: !1,
                  addEventListener: function (a, o) {
                    e.push(o);
                  },
                });
              this.abort = function () {
                ((t.aborted = !0),
                  e.forEach(function (a) {
                    return a();
                  }));
              };
            },
      _P = gt.unstable_scheduleCallback,
      jP = gt.unstable_NormalPriority,
      ft = {
        $$typeof: Ho,
        Consumer: null,
        Provider: null,
        _currentValue: null,
        _currentValue2: null,
        _threadCount: 0,
      };
    function qx() {
      return { controller: new GP(), data: new Map(), refCount: 0 };
    }
    function bu(e) {
      (e.refCount--,
        e.refCount === 0 &&
          _P(jP, function () {
            e.controller.abort();
          }));
    }
    var Kl = null,
      _g = 0,
      mi = 0,
      ni = null;
    function XP(e, t) {
      if (Kl === null) {
        var a = (Kl = []);
        ((_g = 0),
          (mi = ny()),
          (ni = {
            status: "pending",
            value: void 0,
            then: function (o) {
              a.push(o);
            },
          }));
      }
      return (_g++, t.then(t0, t0), t);
    }
    function t0() {
      if (--_g === 0 && Kl !== null) {
        ni !== null && (ni.status = "fulfilled");
        var e = Kl;
        ((Kl = null), (mi = 0), (ni = null));
        for (var t = 0; t < e.length; t++) (0, e[t])();
      }
    }
    function WP(e, t) {
      var a = [],
        o = {
          status: "pending",
          value: null,
          reason: null,
          then: function (r) {
            a.push(r);
          },
        };
      return (
        e.then(
          function () {
            ((o.status = "fulfilled"), (o.value = t));
            for (var r = 0; r < a.length; r++) (0, a[r])(t);
          },
          function (r) {
            for (o.status = "rejected", o.reason = r, r = 0; r < a.length; r++)
              (0, a[r])(void 0);
          },
        ),
        o
      );
    }
    var a0 = te.S;
    te.S = function (e, t) {
      ((s1 = ga()),
        typeof t == "object" &&
          t !== null &&
          typeof t.then == "function" &&
          XP(e, t),
        a0 !== null && a0(e, t));
    };
    var Ds = yo(null);
    function Ox() {
      var e = Ds.current;
      return e !== null ? e : qe.pooledCache;
    }
    function Vd(e, t) {
      t === null ? Ne(Ds, Ds.current) : Ne(Ds, t.pool);
    }
    function XI() {
      var e = Ox();
      return e === null ? null : { parent: ft._currentValue, pool: e };
    }
    var bi = Error(k(460)),
      Vx = Error(k(474)),
      Mc = Error(k(542)),
      ac = { then: function () {} };
    function o0(e) {
      return ((e = e.status), e === "fulfilled" || e === "rejected");
    }
    function WI(e, t, a) {
      switch (
        ((a = e[a]),
        a === void 0 ? e.push(t) : a !== t && (t.then(Go, Go), (t = a)),
        t.status)
      ) {
        case "fulfilled":
          return t.value;
        case "rejected":
          throw ((e = t.reason), s0(e), e);
        default:
          if (typeof t.status == "string") t.then(Go, Go);
          else {
            if (((e = qe), e !== null && 100 < e.shellSuspendCounter))
              throw Error(k(482));
            ((e = t),
              (e.status = "pending"),
              e.then(
                function (o) {
                  if (t.status === "pending") {
                    var r = t;
                    ((r.status = "fulfilled"), (r.value = o));
                  }
                },
                function (o) {
                  if (t.status === "pending") {
                    var r = t;
                    ((r.status = "rejected"), (r.reason = o));
                  }
                },
              ));
          }
          switch (t.status) {
            case "fulfilled":
              return t.value;
            case "rejected":
              throw ((e = t.reason), s0(e), e);
          }
          throw ((ks = t), bi);
      }
    }
    function As(e) {
      try {
        var t = e._init;
        return t(e._payload);
      } catch (a) {
        throw a !== null && typeof a == "object" && typeof a.then == "function"
          ? ((ks = a), bi)
          : a;
      }
    }
    var ks = null;
    function r0() {
      if (ks === null) throw Error(k(459));
      var e = ks;
      return ((ks = null), e);
    }
    function s0(e) {
      if (e === bi || e === Mc) throw Error(k(483));
    }
    var ii = null,
      fu = 0;
    function Id(e) {
      var t = fu;
      return ((fu += 1), ii === null && (ii = []), WI(ii, e, t));
    }
    function ql(e, t) {
      ((t = t.props.ref), (e.ref = t !== void 0 ? t : null));
    }
    function bd(e, t) {
      throw t.$$typeof === PB
        ? Error(k(525))
        : ((e = Object.prototype.toString.call(t)),
          Error(
            k(
              31,
              e === "[object Object]"
                ? "object with keys {" + Object.keys(t).join(", ") + "}"
                : e,
            ),
          ));
    }
    function KI(e) {
      function t(h, p) {
        if (e) {
          var x = h.deletions;
          x === null ? ((h.deletions = [p]), (h.flags |= 16)) : x.push(p);
        }
      }
      function a(h, p) {
        if (!e) return null;
        for (; p !== null;) (t(h, p), (p = p.sibling));
        return null;
      }
      function o(h) {
        for (var p = new Map(); h !== null;)
          (h.key !== null ? p.set(h.key, h) : p.set(h.index, h),
            (h = h.sibling));
        return p;
      }
      function r(h, p) {
        return ((h = jo(h, p)), (h.index = 0), (h.sibling = null), h);
      }
      function s(h, p, x) {
        return (
          (h.index = x),
          e
            ? ((x = h.alternate),
              x !== null
                ? ((x = x.index), x < p ? ((h.flags |= 67108866), p) : x)
                : ((h.flags |= 67108866), p))
            : ((h.flags |= 1048576), p)
        );
      }
      function n(h) {
        return (e && h.alternate === null && (h.flags |= 67108866), h);
      }
      function i(h, p, x, v) {
        return p === null || p.tag !== 6
          ? ((p = tg(x, h.mode, v)), (p.return = h), p)
          : ((p = r(p, x)), (p.return = h), p);
      }
      function l(h, p, x, v) {
        var b = x.type;
        return b === jn
          ? f(h, p, x.props.children, v, x.key)
          : p !== null &&
              (p.elementType === b ||
                (typeof b == "object" &&
                  b !== null &&
                  b.$$typeof === vr &&
                  As(b) === p.type))
            ? ((p = r(p, x.props)), ql(p, x), (p.return = h), p)
            : ((p = Od(x.type, x.key, x.props, null, h.mode, v)),
              ql(p, x),
              (p.return = h),
              p);
      }
      function u(h, p, x, v) {
        return p === null ||
          p.tag !== 4 ||
          p.stateNode.containerInfo !== x.containerInfo ||
          p.stateNode.implementation !== x.implementation
          ? ((p = ag(x, h.mode, v)), (p.return = h), p)
          : ((p = r(p, x.children || [])), (p.return = h), p);
      }
      function f(h, p, x, v, b) {
        return p === null || p.tag !== 7
          ? ((p = Ms(x, h.mode, v, b)), (p.return = h), p)
          : ((p = r(p, x)), (p.return = h), p);
      }
      function c(h, p, x) {
        if (
          (typeof p == "string" && p !== "") ||
          typeof p == "number" ||
          typeof p == "bigint"
        )
          return ((p = tg("" + p, h.mode, x)), (p.return = h), p);
        if (typeof p == "object" && p !== null) {
          switch (p.$$typeof) {
            case pd:
              return (
                (x = Od(p.type, p.key, p.props, null, h.mode, x)),
                ql(x, p),
                (x.return = h),
                x
              );
            case Fl:
              return ((p = ag(p, h.mode, x)), (p.return = h), p);
            case vr:
              return ((p = As(p)), c(h, p, x));
          }
          if (zl(p) || Pl(p))
            return ((p = Ms(p, h.mode, x, null)), (p.return = h), p);
          if (typeof p.then == "function") return c(h, Id(p), x);
          if (p.$$typeof === Ho) return c(h, Cd(h, p), x);
          bd(h, p);
        }
        return null;
      }
      function d(h, p, x, v) {
        var b = p !== null ? p.key : null;
        if (
          (typeof x == "string" && x !== "") ||
          typeof x == "number" ||
          typeof x == "bigint"
        )
          return b !== null ? null : i(h, p, "" + x, v);
        if (typeof x == "object" && x !== null) {
          switch (x.$$typeof) {
            case pd:
              return x.key === b ? l(h, p, x, v) : null;
            case Fl:
              return x.key === b ? u(h, p, x, v) : null;
            case vr:
              return ((x = As(x)), d(h, p, x, v));
          }
          if (zl(x) || Pl(x)) return b !== null ? null : f(h, p, x, v, null);
          if (typeof x.then == "function") return d(h, p, Id(x), v);
          if (x.$$typeof === Ho) return d(h, p, Cd(h, x), v);
          bd(h, x);
        }
        return null;
      }
      function m(h, p, x, v, b) {
        if (
          (typeof v == "string" && v !== "") ||
          typeof v == "number" ||
          typeof v == "bigint"
        )
          return ((h = h.get(x) || null), i(p, h, "" + v, b));
        if (typeof v == "object" && v !== null) {
          switch (v.$$typeof) {
            case pd:
              return (
                (h = h.get(v.key === null ? x : v.key) || null),
                l(p, h, v, b)
              );
            case Fl:
              return (
                (h = h.get(v.key === null ? x : v.key) || null),
                u(p, h, v, b)
              );
            case vr:
              return ((v = As(v)), m(h, p, x, v, b));
          }
          if (zl(v) || Pl(v))
            return ((h = h.get(x) || null), f(p, h, v, b, null));
          if (typeof v.then == "function") return m(h, p, x, Id(v), b);
          if (v.$$typeof === Ho) return m(h, p, x, Cd(p, v), b);
          bd(p, v);
        }
        return null;
      }
      function y(h, p, x, v) {
        for (
          var b = null, T = null, C = p, I = (p = 0), w = null;
          C !== null && I < x.length;
          I++
        ) {
          C.index > I ? ((w = C), (C = null)) : (w = C.sibling);
          var A = d(h, C, x[I], v);
          if (A === null) {
            C === null && (C = w);
            break;
          }
          (e && C && A.alternate === null && t(h, C),
            (p = s(A, p, I)),
            T === null ? (b = A) : (T.sibling = A),
            (T = A),
            (C = w));
        }
        if (I === x.length) return (a(h, C), Se && Fo(h, I), b);
        if (C === null) {
          for (; I < x.length; I++)
            ((C = c(h, x[I], v)),
              C !== null &&
                ((p = s(C, p, I)),
                T === null ? (b = C) : (T.sibling = C),
                (T = C)));
          return (Se && Fo(h, I), b);
        }
        for (C = o(C); I < x.length; I++)
          ((w = m(C, h, I, x[I], v)),
            w !== null &&
              (e &&
                w.alternate !== null &&
                C.delete(w.key === null ? I : w.key),
              (p = s(w, p, I)),
              T === null ? (b = w) : (T.sibling = w),
              (T = w)));
        return (
          e &&
            C.forEach(function (N) {
              return t(h, N);
            }),
          Se && Fo(h, I),
          b
        );
      }
      function g(h, p, x, v) {
        if (x == null) throw Error(k(151));
        for (
          var b = null, T = null, C = p, I = (p = 0), w = null, A = x.next();
          C !== null && !A.done;
          I++, A = x.next()
        ) {
          C.index > I ? ((w = C), (C = null)) : (w = C.sibling);
          var N = d(h, C, A.value, v);
          if (N === null) {
            C === null && (C = w);
            break;
          }
          (e && C && N.alternate === null && t(h, C),
            (p = s(N, p, I)),
            T === null ? (b = N) : (T.sibling = N),
            (T = N),
            (C = w));
        }
        if (A.done) return (a(h, C), Se && Fo(h, I), b);
        if (C === null) {
          for (; !A.done; I++, A = x.next())
            ((A = c(h, A.value, v)),
              A !== null &&
                ((p = s(A, p, I)),
                T === null ? (b = A) : (T.sibling = A),
                (T = A)));
          return (Se && Fo(h, I), b);
        }
        for (C = o(C); !A.done; I++, A = x.next())
          ((A = m(C, h, I, A.value, v)),
            A !== null &&
              (e &&
                A.alternate !== null &&
                C.delete(A.key === null ? I : A.key),
              (p = s(A, p, I)),
              T === null ? (b = A) : (T.sibling = A),
              (T = A)));
        return (
          e &&
            C.forEach(function (B) {
              return t(h, B);
            }),
          Se && Fo(h, I),
          b
        );
      }
      function L(h, p, x, v) {
        if (
          (typeof x == "object" &&
            x !== null &&
            x.type === jn &&
            x.key === null &&
            (x = x.props.children),
          typeof x == "object" && x !== null)
        ) {
          switch (x.$$typeof) {
            case pd:
              e: {
                for (var b = x.key; p !== null;) {
                  if (p.key === b) {
                    if (((b = x.type), b === jn)) {
                      if (p.tag === 7) {
                        (a(h, p.sibling),
                          (v = r(p, x.props.children)),
                          (v.return = h),
                          (h = v));
                        break e;
                      }
                    } else if (
                      p.elementType === b ||
                      (typeof b == "object" &&
                        b !== null &&
                        b.$$typeof === vr &&
                        As(b) === p.type)
                    ) {
                      (a(h, p.sibling),
                        (v = r(p, x.props)),
                        ql(v, x),
                        (v.return = h),
                        (h = v));
                      break e;
                    }
                    a(h, p);
                    break;
                  } else t(h, p);
                  p = p.sibling;
                }
                x.type === jn
                  ? ((v = Ms(x.props.children, h.mode, v, x.key)),
                    (v.return = h),
                    (h = v))
                  : ((v = Od(x.type, x.key, x.props, null, h.mode, v)),
                    ql(v, x),
                    (v.return = h),
                    (h = v));
              }
              return n(h);
            case Fl:
              e: {
                for (b = x.key; p !== null;) {
                  if (p.key === b)
                    if (
                      p.tag === 4 &&
                      p.stateNode.containerInfo === x.containerInfo &&
                      p.stateNode.implementation === x.implementation
                    ) {
                      (a(h, p.sibling),
                        (v = r(p, x.children || [])),
                        (v.return = h),
                        (h = v));
                      break e;
                    } else {
                      a(h, p);
                      break;
                    }
                  else t(h, p);
                  p = p.sibling;
                }
                ((v = ag(x, h.mode, v)), (v.return = h), (h = v));
              }
              return n(h);
            case vr:
              return ((x = As(x)), L(h, p, x, v));
          }
          if (zl(x)) return y(h, p, x, v);
          if (Pl(x)) {
            if (((b = Pl(x)), typeof b != "function")) throw Error(k(150));
            return ((x = b.call(x)), g(h, p, x, v));
          }
          if (typeof x.then == "function") return L(h, p, Id(x), v);
          if (x.$$typeof === Ho) return L(h, p, Cd(h, x), v);
          bd(h, x);
        }
        return (typeof x == "string" && x !== "") ||
          typeof x == "number" ||
          typeof x == "bigint"
          ? ((x = "" + x),
            p !== null && p.tag === 6
              ? (a(h, p.sibling), (v = r(p, x)), (v.return = h), (h = v))
              : (a(h, p), (v = tg(x, h.mode, v)), (v.return = h), (h = v)),
            n(h))
          : a(h, p);
      }
      return function (h, p, x, v) {
        try {
          fu = 0;
          var b = L(h, p, x, v);
          return ((ii = null), b);
        } catch (C) {
          if (C === bi || C === Mc) throw C;
          var T = pa(29, C, null, h.mode);
          return ((T.lanes = v), (T.return = h), T);
        }
      };
    }
    var Rs = KI(!0),
      ZI = KI(!1),
      Cr = !1;
    function Ux(e) {
      e.updateQueue = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: { pending: null, lanes: 0, hiddenCallbacks: null },
        callbacks: null,
      };
    }
    function jg(e, t) {
      ((e = e.updateQueue),
        t.updateQueue === e &&
          (t.updateQueue = {
            baseState: e.baseState,
            firstBaseUpdate: e.firstBaseUpdate,
            lastBaseUpdate: e.lastBaseUpdate,
            shared: e.shared,
            callbacks: null,
          }));
    }
    function Rr(e) {
      return { lane: e, tag: 0, payload: null, callback: null, next: null };
    }
    function qr(e, t, a) {
      var o = e.updateQueue;
      if (o === null) return null;
      if (((o = o.shared), (Ce & 2) !== 0)) {
        var r = o.pending;
        return (
          r === null ? (t.next = t) : ((t.next = r.next), (r.next = t)),
          (o.pending = t),
          (t = $d(e)),
          FI(e, null, a),
          t
        );
      }
      return (Tc(e, o, t, a), $d(e));
    }
    function Zl(e, t, a) {
      if (
        ((t = t.updateQueue),
        t !== null && ((t = t.shared), (a & 4194048) !== 0))
      ) {
        var o = t.lanes;
        ((o &= e.pendingLanes), (a |= o), (t.lanes = a), mI(e, a));
      }
    }
    function rg(e, t) {
      var a = e.updateQueue,
        o = e.alternate;
      if (o !== null && ((o = o.updateQueue), a === o)) {
        var r = null,
          s = null;
        if (((a = a.firstBaseUpdate), a !== null)) {
          do {
            var n = {
              lane: a.lane,
              tag: a.tag,
              payload: a.payload,
              callback: null,
              next: null,
            };
            (s === null ? (r = s = n) : (s = s.next = n), (a = a.next));
          } while (a !== null);
          s === null ? (r = s = t) : (s = s.next = t);
        } else r = s = t;
        ((a = {
          baseState: o.baseState,
          firstBaseUpdate: r,
          lastBaseUpdate: s,
          shared: o.shared,
          callbacks: o.callbacks,
        }),
          (e.updateQueue = a));
        return;
      }
      ((e = a.lastBaseUpdate),
        e === null ? (a.firstBaseUpdate = t) : (e.next = t),
        (a.lastBaseUpdate = t));
    }
    var Xg = !1;
    function Yl() {
      if (Xg) {
        var e = ni;
        if (e !== null) throw e;
      }
    }
    function Ql(e, t, a, o) {
      Xg = !1;
      var r = e.updateQueue;
      Cr = !1;
      var s = r.firstBaseUpdate,
        n = r.lastBaseUpdate,
        i = r.shared.pending;
      if (i !== null) {
        r.shared.pending = null;
        var l = i,
          u = l.next;
        ((l.next = null), n === null ? (s = u) : (n.next = u), (n = l));
        var f = e.alternate;
        f !== null &&
          ((f = f.updateQueue),
          (i = f.lastBaseUpdate),
          i !== n &&
            (i === null ? (f.firstBaseUpdate = u) : (i.next = u),
            (f.lastBaseUpdate = l)));
      }
      if (s !== null) {
        var c = r.baseState;
        ((n = 0), (f = u = l = null), (i = s));
        do {
          var d = i.lane & -536870913,
            m = d !== i.lane;
          if (m ? (ye & d) === d : (o & d) === d) {
            (d !== 0 && d === mi && (Xg = !0),
              f !== null &&
                (f = f.next =
                  {
                    lane: 0,
                    tag: i.tag,
                    payload: i.payload,
                    callback: null,
                    next: null,
                  }));
            e: {
              var y = e,
                g = i;
              d = t;
              var L = a;
              switch (g.tag) {
                case 1:
                  if (((y = g.payload), typeof y == "function")) {
                    c = y.call(L, c, d);
                    break e;
                  }
                  c = y;
                  break e;
                case 3:
                  y.flags = (y.flags & -65537) | 128;
                case 0:
                  if (
                    ((y = g.payload),
                    (d = typeof y == "function" ? y.call(L, c, d) : y),
                    d == null)
                  )
                    break e;
                  c = je({}, c, d);
                  break e;
                case 2:
                  Cr = !0;
              }
            }
            ((d = i.callback),
              d !== null &&
                ((e.flags |= 64),
                m && (e.flags |= 8192),
                (m = r.callbacks),
                m === null ? (r.callbacks = [d]) : m.push(d)));
          } else
            ((m = {
              lane: d,
              tag: i.tag,
              payload: i.payload,
              callback: i.callback,
              next: null,
            }),
              f === null ? ((u = f = m), (l = c)) : (f = f.next = m),
              (n |= d));
          if (((i = i.next), i === null)) {
            if (((i = r.shared.pending), i === null)) break;
            ((m = i),
              (i = m.next),
              (m.next = null),
              (r.lastBaseUpdate = m),
              (r.shared.pending = null));
          }
        } while (!0);
        (f === null && (l = c),
          (r.baseState = l),
          (r.firstBaseUpdate = u),
          (r.lastBaseUpdate = f),
          s === null && (r.shared.lanes = 0),
          (_r |= n),
          (e.lanes = n),
          (e.memoizedState = c));
      }
    }
    function YI(e, t) {
      if (typeof e != "function") throw Error(k(191, e));
      e.call(t);
    }
    function QI(e, t) {
      var a = e.callbacks;
      if (a !== null)
        for (e.callbacks = null, e = 0; e < a.length; e++) YI(a[e], t);
    }
    var pi = yo(null),
      oc = yo(0);
    function n0(e, t) {
      ((e = Jo), Ne(oc, e), Ne(pi, t), (Jo = e | t.baseLanes));
    }
    function Wg() {
      (Ne(oc, Jo), Ne(pi, pi.current));
    }
    function Nx() {
      ((Jo = oc.current), At(pi), At(oc));
    }
    var va = yo(null),
      Fa = null;
    function br(e) {
      var t = e.alternate;
      (Ne(at, at.current & 1),
        Ne(va, e),
        Fa === null &&
          (t === null || pi.current !== null || t.memoizedState !== null) &&
          (Fa = e));
    }
    function Kg(e) {
      (Ne(at, at.current), Ne(va, e), Fa === null && (Fa = e));
    }
    function JI(e) {
      e.tag === 22
        ? (Ne(at, at.current), Ne(va, e), Fa === null && (Fa = e))
        : Ar(e);
    }
    function Ar() {
      (Ne(at, at.current), Ne(va, va.current));
    }
    function ma(e) {
      (At(va), Fa === e && (Fa = null), At(at));
    }
    var at = yo(0);
    function rc(e) {
      for (var t = e; t !== null;) {
        if (t.tag === 13) {
          var a = t.memoizedState;
          if (a !== null && ((a = a.dehydrated), a === null || mx(a) || px(a)))
            return t;
        } else if (
          t.tag === 19 &&
          (t.memoizedProps.revealOrder === "forwards" ||
            t.memoizedProps.revealOrder === "backwards" ||
            t.memoizedProps.revealOrder === "unstable_legacy-backwards" ||
            t.memoizedProps.revealOrder === "together")
        ) {
          if ((t.flags & 128) !== 0) return t;
        } else if (t.child !== null) {
          ((t.child.return = t), (t = t.child));
          continue;
        }
        if (t === e) break;
        for (; t.sibling === null;) {
          if (t.return === null || t.return === e) return null;
          t = t.return;
        }
        ((t.sibling.return = t.return), (t = t.sibling));
      }
      return null;
    }
    var Zo = 0,
      le = null,
      Be = null,
      lt = null,
      sc = !1,
      li = !1,
      qs = !1,
      nc = 0,
      du = 0,
      ui = null,
      KP = 0;
    function $e() {
      throw Error(k(321));
    }
    function Fx(e, t) {
      if (t === null) return !1;
      for (var a = 0; a < t.length && a < e.length; a++)
        if (!Sa(e[a], t[a])) return !1;
      return !0;
    }
    function zx(e, t, a, o, r, s) {
      return (
        (Zo = s),
        (le = t),
        (t.memoizedState = null),
        (t.updateQueue = null),
        (t.lanes = 0),
        (te.H = e === null || e.memoizedState === null ? Db : Jx),
        (qs = !1),
        (s = a(o, r)),
        (qs = !1),
        li && (s = eb(t, a, o, r)),
        $I(e),
        s
      );
    }
    function $I(e) {
      te.H = cu;
      var t = Be !== null && Be.next !== null;
      if (
        ((Zo = 0), (lt = Be = le = null), (sc = !1), (du = 0), (ui = null), t)
      )
        throw Error(k(300));
      e === null ||
        dt ||
        ((e = e.dependencies), e !== null && tc(e) && (dt = !0));
    }
    function eb(e, t, a, o) {
      le = e;
      var r = 0;
      do {
        if ((li && (ui = null), (du = 0), (li = !1), 25 <= r))
          throw Error(k(301));
        if (((r += 1), (lt = Be = null), e.updateQueue != null)) {
          var s = e.updateQueue;
          ((s.lastEffect = null),
            (s.events = null),
            (s.stores = null),
            s.memoCache != null && (s.memoCache.index = 0));
        }
        ((te.H = kb), (s = t(a, o)));
      } while (li);
      return s;
    }
    function ZP() {
      var e = te.H,
        t = e.useState()[0];
      return (
        (t = typeof t.then == "function" ? Au(t) : t),
        (e = e.useState()[0]),
        (Be !== null ? Be.memoizedState : null) !== e && (le.flags |= 1024),
        t
      );
    }
    function Hx() {
      var e = nc !== 0;
      return ((nc = 0), e);
    }
    function Gx(e, t, a) {
      ((t.updateQueue = e.updateQueue), (t.flags &= -2053), (e.lanes &= ~a));
    }
    function _x(e) {
      if (sc) {
        for (e = e.memoizedState; e !== null;) {
          var t = e.queue;
          (t !== null && (t.pending = null), (e = e.next));
        }
        sc = !1;
      }
      ((Zo = 0), (lt = Be = le = null), (li = !1), (du = nc = 0), (ui = null));
    }
    function _t() {
      var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null,
      };
      return (
        lt === null ? (le.memoizedState = lt = e) : (lt = lt.next = e),
        lt
      );
    }
    function ot() {
      if (Be === null) {
        var e = le.alternate;
        e = e !== null ? e.memoizedState : null;
      } else e = Be.next;
      var t = lt === null ? le.memoizedState : lt.next;
      if (t !== null) ((lt = t), (Be = e));
      else {
        if (e === null)
          throw le.alternate === null ? Error(k(467)) : Error(k(310));
        ((Be = e),
          (e = {
            memoizedState: Be.memoizedState,
            baseState: Be.baseState,
            baseQueue: Be.baseQueue,
            queue: Be.queue,
            next: null,
          }),
          lt === null ? (le.memoizedState = lt = e) : (lt = lt.next = e));
      }
      return lt;
    }
    function Dc() {
      return { lastEffect: null, events: null, stores: null, memoCache: null };
    }
    function Au(e) {
      var t = du;
      return (
        (du += 1),
        ui === null && (ui = []),
        (e = WI(ui, e, t)),
        (t = le),
        (lt === null ? t.memoizedState : lt.next) === null &&
          ((t = t.alternate),
          (te.H = t === null || t.memoizedState === null ? Db : Jx)),
        e
      );
    }
    function kc(e) {
      if (e !== null && typeof e == "object") {
        if (typeof e.then == "function") return Au(e);
        if (e.$$typeof === Ho) return Pt(e);
      }
      throw Error(k(438, String(e)));
    }
    function jx(e) {
      var t = null,
        a = le.updateQueue;
      if ((a !== null && (t = a.memoCache), t == null)) {
        var o = le.alternate;
        o !== null &&
          ((o = o.updateQueue),
          o !== null &&
            ((o = o.memoCache),
            o != null &&
              (t = {
                data: o.data.map(function (r) {
                  return r.slice();
                }),
                index: 0,
              })));
      }
      if (
        (t == null && (t = { data: [], index: 0 }),
        a === null && ((a = Dc()), (le.updateQueue = a)),
        (a.memoCache = t),
        (a = t.data[t.index]),
        a === void 0)
      )
        for (a = t.data[t.index] = Array(e), o = 0; o < e; o++) a[o] = RB;
      return (t.index++, a);
    }
    function Yo(e, t) {
      return typeof t == "function" ? t(e) : t;
    }
    function Ud(e) {
      var t = ot();
      return Xx(t, Be, e);
    }
    function Xx(e, t, a) {
      var o = e.queue;
      if (o === null) throw Error(k(311));
      o.lastRenderedReducer = a;
      var r = e.baseQueue,
        s = o.pending;
      if (s !== null) {
        if (r !== null) {
          var n = r.next;
          ((r.next = s.next), (s.next = n));
        }
        ((t.baseQueue = r = s), (o.pending = null));
      }
      if (((s = e.baseState), r === null)) e.memoizedState = s;
      else {
        t = r.next;
        var i = (n = null),
          l = null,
          u = t,
          f = !1;
        do {
          var c = u.lane & -536870913;
          if (c !== u.lane ? (ye & c) === c : (Zo & c) === c) {
            var d = u.revertLane;
            if (d === 0)
              (l !== null &&
                (l = l.next =
                  {
                    lane: 0,
                    revertLane: 0,
                    gesture: null,
                    action: u.action,
                    hasEagerState: u.hasEagerState,
                    eagerState: u.eagerState,
                    next: null,
                  }),
                c === mi && (f = !0));
            else if ((Zo & d) === d) {
              ((u = u.next), d === mi && (f = !0));
              continue;
            } else
              ((c = {
                lane: 0,
                revertLane: u.revertLane,
                gesture: null,
                action: u.action,
                hasEagerState: u.hasEagerState,
                eagerState: u.eagerState,
                next: null,
              }),
                l === null ? ((i = l = c), (n = s)) : (l = l.next = c),
                (le.lanes |= d),
                (_r |= d));
            ((c = u.action),
              qs && a(s, c),
              (s = u.hasEagerState ? u.eagerState : a(s, c)));
          } else
            ((d = {
              lane: c,
              revertLane: u.revertLane,
              gesture: u.gesture,
              action: u.action,
              hasEagerState: u.hasEagerState,
              eagerState: u.eagerState,
              next: null,
            }),
              l === null ? ((i = l = d), (n = s)) : (l = l.next = d),
              (le.lanes |= c),
              (_r |= c));
          u = u.next;
        } while (u !== null && u !== t);
        if (
          (l === null ? (n = s) : (l.next = i),
          !Sa(s, e.memoizedState) && ((dt = !0), f && ((a = ni), a !== null)))
        )
          throw a;
        ((e.memoizedState = s),
          (e.baseState = n),
          (e.baseQueue = l),
          (o.lastRenderedState = s));
      }
      return (r === null && (o.lanes = 0), [e.memoizedState, o.dispatch]);
    }
    function sg(e) {
      var t = ot(),
        a = t.queue;
      if (a === null) throw Error(k(311));
      a.lastRenderedReducer = e;
      var o = a.dispatch,
        r = a.pending,
        s = t.memoizedState;
      if (r !== null) {
        a.pending = null;
        var n = (r = r.next);
        do ((s = e(s, n.action)), (n = n.next));
        while (n !== r);
        (Sa(s, t.memoizedState) || (dt = !0),
          (t.memoizedState = s),
          t.baseQueue === null && (t.baseState = s),
          (a.lastRenderedState = s));
      }
      return [s, o];
    }
    function tb(e, t, a) {
      var o = le,
        r = ot(),
        s = Se;
      if (s) {
        if (a === void 0) throw Error(k(407));
        a = a();
      } else a = t();
      var n = !Sa((Be || r).memoizedState, a);
      if (
        (n && ((r.memoizedState = a), (dt = !0)),
        (r = r.queue),
        Wx(rb.bind(null, o, r, e), [e]),
        r.getSnapshot !== t || n || (lt !== null && lt.memoizedState.tag & 1))
      ) {
        if (
          ((o.flags |= 2048),
          hi(9, { destroy: void 0 }, ob.bind(null, o, r, a, t), null),
          qe === null)
        )
          throw Error(k(349));
        s || (Zo & 127) !== 0 || ab(o, t, a);
      }
      return a;
    }
    function ab(e, t, a) {
      ((e.flags |= 16384),
        (e = { getSnapshot: t, value: a }),
        (t = le.updateQueue),
        t === null
          ? ((t = Dc()), (le.updateQueue = t), (t.stores = [e]))
          : ((a = t.stores), a === null ? (t.stores = [e]) : a.push(e)));
    }
    function ob(e, t, a, o) {
      ((t.value = a), (t.getSnapshot = o), sb(t) && nb(e));
    }
    function rb(e, t, a) {
      return a(function () {
        sb(t) && nb(e);
      });
    }
    function sb(e) {
      var t = e.getSnapshot;
      e = e.value;
      try {
        var a = t();
        return !Sa(e, a);
      } catch {
        return !0;
      }
    }
    function nb(e) {
      var t = Fs(e, 2);
      t !== null && na(t, e, 2);
    }
    function Zg(e) {
      var t = _t();
      if (typeof e == "function") {
        var a = e;
        if (((e = a()), qs)) {
          Tr(!0);
          try {
            a();
          } finally {
            Tr(!1);
          }
        }
      }
      return (
        (t.memoizedState = t.baseState = e),
        (t.queue = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Yo,
          lastRenderedState: e,
        }),
        t
      );
    }
    function ib(e, t, a, o) {
      return ((e.baseState = a), Xx(e, Be, typeof o == "function" ? o : Yo));
    }
    function YP(e, t, a, o, r) {
      if (Bc(e)) throw Error(k(485));
      if (((e = t.action), e !== null)) {
        var s = {
          payload: r,
          action: e,
          next: null,
          isTransition: !0,
          status: "pending",
          value: null,
          reason: null,
          listeners: [],
          then: function (n) {
            s.listeners.push(n);
          },
        };
        (te.T !== null ? a(!0) : (s.isTransition = !1),
          o(s),
          (a = t.pending),
          a === null
            ? ((s.next = t.pending = s), lb(t, s))
            : ((s.next = a.next), (t.pending = a.next = s)));
      }
    }
    function lb(e, t) {
      var a = t.action,
        o = t.payload,
        r = e.state;
      if (t.isTransition) {
        var s = te.T,
          n = {};
        te.T = n;
        try {
          var i = a(r, o),
            l = te.S;
          (l !== null && l(n, i), i0(e, t, i));
        } catch (u) {
          Yg(e, t, u);
        } finally {
          (s !== null && n.types !== null && (s.types = n.types), (te.T = s));
        }
      } else
        try {
          ((s = a(r, o)), i0(e, t, s));
        } catch (u) {
          Yg(e, t, u);
        }
    }
    function i0(e, t, a) {
      a !== null && typeof a == "object" && typeof a.then == "function"
        ? a.then(
            function (o) {
              l0(e, t, o);
            },
            function (o) {
              return Yg(e, t, o);
            },
          )
        : l0(e, t, a);
    }
    function l0(e, t, a) {
      ((t.status = "fulfilled"),
        (t.value = a),
        ub(t),
        (e.state = a),
        (t = e.pending),
        t !== null &&
          ((a = t.next),
          a === t
            ? (e.pending = null)
            : ((a = a.next), (t.next = a), lb(e, a))));
    }
    function Yg(e, t, a) {
      var o = e.pending;
      if (((e.pending = null), o !== null)) {
        o = o.next;
        do ((t.status = "rejected"), (t.reason = a), ub(t), (t = t.next));
        while (t !== o);
      }
      e.action = null;
    }
    function ub(e) {
      e = e.listeners;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
    function fb(e, t) {
      return t;
    }
    function u0(e, t) {
      if (Se) {
        var a = qe.formState;
        if (a !== null) {
          e: {
            var o = le;
            if (Se) {
              if (_e) {
                t: {
                  for (var r = _e, s = Na; r.nodeType !== 8;) {
                    if (!s) {
                      r = null;
                      break t;
                    }
                    if (((r = za(r.nextSibling)), r === null)) {
                      r = null;
                      break t;
                    }
                  }
                  ((s = r.data), (r = s === "F!" || s === "F" ? r : null));
                }
                if (r) {
                  ((_e = za(r.nextSibling)), (o = r.data === "F!"));
                  break e;
                }
              }
              Hr(o);
            }
            o = !1;
          }
          o && (t = a[0]);
        }
      }
      return (
        (a = _t()),
        (a.memoizedState = a.baseState = t),
        (o = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: fb,
          lastRenderedState: t,
        }),
        (a.queue = o),
        (a = wb.bind(null, le, o)),
        (o.dispatch = a),
        (o = Zg(!1)),
        (s = Qx.bind(null, le, !1, o.queue)),
        (o = _t()),
        (r = { state: t, dispatch: null, action: e, pending: null }),
        (o.queue = r),
        (a = YP.bind(null, le, r, s, a)),
        (r.dispatch = a),
        (o.memoizedState = e),
        [t, a, !1]
      );
    }
    function f0(e) {
      var t = ot();
      return db(t, Be, e);
    }
    function db(e, t, a) {
      if (
        ((t = Xx(e, t, fb)[0]),
        (e = Ud(Yo)[0]),
        typeof t == "object" && t !== null && typeof t.then == "function")
      )
        try {
          var o = Au(t);
        } catch (n) {
          throw n === bi ? Mc : n;
        }
      else o = t;
      t = ot();
      var r = t.queue,
        s = r.dispatch;
      return (
        a !== t.memoizedState &&
          ((le.flags |= 2048),
          hi(9, { destroy: void 0 }, QP.bind(null, r, a), null)),
        [o, s, e]
      );
    }
    function QP(e, t) {
      e.action = t;
    }
    function d0(e) {
      var t = ot(),
        a = Be;
      if (a !== null) return db(t, a, e);
      (ot(), (t = t.memoizedState), (a = ot()));
      var o = a.queue.dispatch;
      return ((a.memoizedState = e), [t, o, !1]);
    }
    function hi(e, t, a, o) {
      return (
        (e = { tag: e, create: a, deps: o, inst: t, next: null }),
        (t = le.updateQueue),
        t === null && ((t = Dc()), (le.updateQueue = t)),
        (a = t.lastEffect),
        a === null
          ? (t.lastEffect = e.next = e)
          : ((o = a.next), (a.next = e), (e.next = o), (t.lastEffect = e)),
        e
      );
    }
    function cb() {
      return ot().memoizedState;
    }
    function Nd(e, t, a, o) {
      var r = _t();
      ((le.flags |= e),
        (r.memoizedState = hi(
          1 | t,
          { destroy: void 0 },
          a,
          o === void 0 ? null : o,
        )));
    }
    function Ec(e, t, a, o) {
      var r = ot();
      o = o === void 0 ? null : o;
      var s = r.memoizedState.inst;
      Be !== null && o !== null && Fx(o, Be.memoizedState.deps)
        ? (r.memoizedState = hi(t, s, a, o))
        : ((le.flags |= e), (r.memoizedState = hi(1 | t, s, a, o)));
    }
    function c0(e, t) {
      Nd(8390656, 8, e, t);
    }
    function Wx(e, t) {
      Ec(2048, 8, e, t);
    }
    function JP(e) {
      le.flags |= 4;
      var t = le.updateQueue;
      if (t === null) ((t = Dc()), (le.updateQueue = t), (t.events = [e]));
      else {
        var a = t.events;
        a === null ? (t.events = [e]) : a.push(e);
      }
    }
    function mb(e) {
      var t = ot().memoizedState;
      return (
        JP({ ref: t, nextImpl: e }),
        function () {
          if ((Ce & 2) !== 0) throw Error(k(440));
          return t.impl.apply(void 0, arguments);
        }
      );
    }
    function pb(e, t) {
      return Ec(4, 2, e, t);
    }
    function hb(e, t) {
      return Ec(4, 4, e, t);
    }
    function gb(e, t) {
      if (typeof t == "function") {
        e = e();
        var a = t(e);
        return function () {
          typeof a == "function" ? a() : t(null);
        };
      }
      if (t != null)
        return (
          (e = e()),
          (t.current = e),
          function () {
            t.current = null;
          }
        );
    }
    function xb(e, t, a) {
      ((a = a != null ? a.concat([e]) : null),
        Ec(4, 4, gb.bind(null, t, e), a));
    }
    function Kx() {}
    function yb(e, t) {
      var a = ot();
      t = t === void 0 ? null : t;
      var o = a.memoizedState;
      return t !== null && Fx(t, o[1]) ? o[0] : ((a.memoizedState = [e, t]), e);
    }
    function Lb(e, t) {
      var a = ot();
      t = t === void 0 ? null : t;
      var o = a.memoizedState;
      if (t !== null && Fx(t, o[1])) return o[0];
      if (((o = e()), qs)) {
        Tr(!0);
        try {
          e();
        } finally {
          Tr(!1);
        }
      }
      return ((a.memoizedState = [o, t]), o);
    }
    function Zx(e, t, a) {
      return a === void 0 || ((Zo & 1073741824) !== 0 && (ye & 261930) === 0)
        ? (e.memoizedState = t)
        : ((e.memoizedState = a), (e = i1()), (le.lanes |= e), (_r |= e), a);
    }
    function Sb(e, t, a, o) {
      return Sa(a, t)
        ? a
        : pi.current !== null
          ? ((e = Zx(e, a, o)), Sa(e, t) || (dt = !0), e)
          : (Zo & 42) === 0 || ((Zo & 1073741824) !== 0 && (ye & 261930) === 0)
            ? ((dt = !0), (e.memoizedState = a))
            : ((e = i1()), (le.lanes |= e), (_r |= e), t);
    }
    function vb(e, t, a, o, r) {
      var s = Ie.p;
      Ie.p = s !== 0 && 8 > s ? s : 8;
      var n = te.T,
        i = {};
      ((te.T = i), Qx(e, !1, t, a));
      try {
        var l = r(),
          u = te.S;
        if (
          (u !== null && u(i, l),
          l !== null && typeof l == "object" && typeof l.then == "function")
        ) {
          var f = WP(l, o);
          Jl(e, t, f, La(e));
        } else Jl(e, t, o, La(e));
      } catch (c) {
        Jl(e, t, { then: function () {}, status: "rejected", reason: c }, La());
      } finally {
        ((Ie.p = s),
          n !== null && i.types !== null && (n.types = i.types),
          (te.T = n));
      }
    }
    function $P() {}
    function Qg(e, t, a, o) {
      if (e.tag !== 5) throw Error(k(476));
      var r = Cb(e).queue;
      vb(
        e,
        r,
        t,
        Ts,
        a === null
          ? $P
          : function () {
              return (Ib(e), a(o));
            },
      );
    }
    function Cb(e) {
      var t = e.memoizedState;
      if (t !== null) return t;
      t = {
        memoizedState: Ts,
        baseState: Ts,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Yo,
          lastRenderedState: Ts,
        },
        next: null,
      };
      var a = {};
      return (
        (t.next = {
          memoizedState: a,
          baseState: a,
          baseQueue: null,
          queue: {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: Yo,
            lastRenderedState: a,
          },
          next: null,
        }),
        (e.memoizedState = t),
        (e = e.alternate),
        e !== null && (e.memoizedState = t),
        t
      );
    }
    function Ib(e) {
      var t = Cb(e);
      (t.next === null && (t = e.alternate.memoizedState),
        Jl(e, t.next.queue, {}, La()));
    }
    function Yx() {
      return Pt(hu);
    }
    function bb() {
      return ot().memoizedState;
    }
    function Ab() {
      return ot().memoizedState;
    }
    function eR(e) {
      for (var t = e.return; t !== null;) {
        switch (t.tag) {
          case 24:
          case 3:
            var a = La();
            e = Rr(a);
            var o = qr(t, e, a);
            (o !== null && (na(o, t, a), Zl(o, t, a)),
              (t = { cache: qx() }),
              (e.payload = t));
            return;
        }
        t = t.return;
      }
    }
    function tR(e, t, a) {
      var o = La();
      ((a = {
        lane: o,
        revertLane: 0,
        gesture: null,
        action: a,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
        Bc(e)
          ? Tb(t, a)
          : ((a = Ex(e, t, a, o)), a !== null && (na(a, e, o), Mb(a, t, o))));
    }
    function wb(e, t, a) {
      var o = La();
      Jl(e, t, a, o);
    }
    function Jl(e, t, a, o) {
      var r = {
        lane: o,
        revertLane: 0,
        gesture: null,
        action: a,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      };
      if (Bc(e)) Tb(t, r);
      else {
        var s = e.alternate;
        if (
          e.lanes === 0 &&
          (s === null || s.lanes === 0) &&
          ((s = t.lastRenderedReducer), s !== null)
        )
          try {
            var n = t.lastRenderedState,
              i = s(n, a);
            if (((r.hasEagerState = !0), (r.eagerState = i), Sa(i, n)))
              return (Tc(e, t, r, 0), qe === null && wc(), !1);
          } catch {}
        if (((a = Ex(e, t, r, o)), a !== null))
          return (na(a, e, o), Mb(a, t, o), !0);
      }
      return !1;
    }
    function Qx(e, t, a, o) {
      if (
        ((o = {
          lane: 2,
          revertLane: ny(),
          gesture: null,
          action: o,
          hasEagerState: !1,
          eagerState: null,
          next: null,
        }),
        Bc(e))
      ) {
        if (t) throw Error(k(479));
      } else ((t = Ex(e, a, o, 2)), t !== null && na(t, e, 2));
    }
    function Bc(e) {
      var t = e.alternate;
      return e === le || (t !== null && t === le);
    }
    function Tb(e, t) {
      li = sc = !0;
      var a = e.pending;
      (a === null ? (t.next = t) : ((t.next = a.next), (a.next = t)),
        (e.pending = t));
    }
    function Mb(e, t, a) {
      if ((a & 4194048) !== 0) {
        var o = t.lanes;
        ((o &= e.pendingLanes), (a |= o), (t.lanes = a), mI(e, a));
      }
    }
    var cu = {
      readContext: Pt,
      use: kc,
      useCallback: $e,
      useContext: $e,
      useEffect: $e,
      useImperativeHandle: $e,
      useLayoutEffect: $e,
      useInsertionEffect: $e,
      useMemo: $e,
      useReducer: $e,
      useRef: $e,
      useState: $e,
      useDebugValue: $e,
      useDeferredValue: $e,
      useTransition: $e,
      useSyncExternalStore: $e,
      useId: $e,
      useHostTransitionStatus: $e,
      useFormState: $e,
      useActionState: $e,
      useOptimistic: $e,
      useMemoCache: $e,
      useCacheRefresh: $e,
    };
    cu.useEffectEvent = $e;
    var Db = {
        readContext: Pt,
        use: kc,
        useCallback: function (e, t) {
          return ((_t().memoizedState = [e, t === void 0 ? null : t]), e);
        },
        useContext: Pt,
        useEffect: c0,
        useImperativeHandle: function (e, t, a) {
          ((a = a != null ? a.concat([e]) : null),
            Nd(4194308, 4, gb.bind(null, t, e), a));
        },
        useLayoutEffect: function (e, t) {
          return Nd(4194308, 4, e, t);
        },
        useInsertionEffect: function (e, t) {
          Nd(4, 2, e, t);
        },
        useMemo: function (e, t) {
          var a = _t();
          t = t === void 0 ? null : t;
          var o = e();
          if (qs) {
            Tr(!0);
            try {
              e();
            } finally {
              Tr(!1);
            }
          }
          return ((a.memoizedState = [o, t]), o);
        },
        useReducer: function (e, t, a) {
          var o = _t();
          if (a !== void 0) {
            var r = a(t);
            if (qs) {
              Tr(!0);
              try {
                a(t);
              } finally {
                Tr(!1);
              }
            }
          } else r = t;
          return (
            (o.memoizedState = o.baseState = r),
            (e = {
              pending: null,
              lanes: 0,
              dispatch: null,
              lastRenderedReducer: e,
              lastRenderedState: r,
            }),
            (o.queue = e),
            (e = e.dispatch = tR.bind(null, le, e)),
            [o.memoizedState, e]
          );
        },
        useRef: function (e) {
          var t = _t();
          return ((e = { current: e }), (t.memoizedState = e));
        },
        useState: function (e) {
          e = Zg(e);
          var t = e.queue,
            a = wb.bind(null, le, t);
          return ((t.dispatch = a), [e.memoizedState, a]);
        },
        useDebugValue: Kx,
        useDeferredValue: function (e, t) {
          var a = _t();
          return Zx(a, e, t);
        },
        useTransition: function () {
          var e = Zg(!1);
          return (
            (e = vb.bind(null, le, e.queue, !0, !1)),
            (_t().memoizedState = e),
            [!1, e]
          );
        },
        useSyncExternalStore: function (e, t, a) {
          var o = le,
            r = _t();
          if (Se) {
            if (a === void 0) throw Error(k(407));
            a = a();
          } else {
            if (((a = t()), qe === null)) throw Error(k(349));
            (ye & 127) !== 0 || ab(o, t, a);
          }
          r.memoizedState = a;
          var s = { value: a, getSnapshot: t };
          return (
            (r.queue = s),
            c0(rb.bind(null, o, s, e), [e]),
            (o.flags |= 2048),
            hi(9, { destroy: void 0 }, ob.bind(null, o, s, a, t), null),
            a
          );
        },
        useId: function () {
          var e = _t(),
            t = qe.identifierPrefix;
          if (Se) {
            var a = ho,
              o = po;
            ((a = (o & ~(1 << (32 - ya(o) - 1))).toString(32) + a),
              (t = "_" + t + "R_" + a),
              (a = nc++),
              0 < a && (t += "H" + a.toString(32)),
              (t += "_"));
          } else ((a = KP++), (t = "_" + t + "r_" + a.toString(32) + "_"));
          return (e.memoizedState = t);
        },
        useHostTransitionStatus: Yx,
        useFormState: u0,
        useActionState: u0,
        useOptimistic: function (e) {
          var t = _t();
          t.memoizedState = t.baseState = e;
          var a = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: null,
            lastRenderedState: null,
          };
          return (
            (t.queue = a),
            (t = Qx.bind(null, le, !0, a)),
            (a.dispatch = t),
            [e, t]
          );
        },
        useMemoCache: jx,
        useCacheRefresh: function () {
          return (_t().memoizedState = eR.bind(null, le));
        },
        useEffectEvent: function (e) {
          var t = _t(),
            a = { impl: e };
          return (
            (t.memoizedState = a),
            function () {
              if ((Ce & 2) !== 0) throw Error(k(440));
              return a.impl.apply(void 0, arguments);
            }
          );
        },
      },
      Jx = {
        readContext: Pt,
        use: kc,
        useCallback: yb,
        useContext: Pt,
        useEffect: Wx,
        useImperativeHandle: xb,
        useInsertionEffect: pb,
        useLayoutEffect: hb,
        useMemo: Lb,
        useReducer: Ud,
        useRef: cb,
        useState: function () {
          return Ud(Yo);
        },
        useDebugValue: Kx,
        useDeferredValue: function (e, t) {
          var a = ot();
          return Sb(a, Be.memoizedState, e, t);
        },
        useTransition: function () {
          var e = Ud(Yo)[0],
            t = ot().memoizedState;
          return [typeof e == "boolean" ? e : Au(e), t];
        },
        useSyncExternalStore: tb,
        useId: bb,
        useHostTransitionStatus: Yx,
        useFormState: f0,
        useActionState: f0,
        useOptimistic: function (e, t) {
          var a = ot();
          return ib(a, Be, e, t);
        },
        useMemoCache: jx,
        useCacheRefresh: Ab,
      };
    Jx.useEffectEvent = mb;
    var kb = {
      readContext: Pt,
      use: kc,
      useCallback: yb,
      useContext: Pt,
      useEffect: Wx,
      useImperativeHandle: xb,
      useInsertionEffect: pb,
      useLayoutEffect: hb,
      useMemo: Lb,
      useReducer: sg,
      useRef: cb,
      useState: function () {
        return sg(Yo);
      },
      useDebugValue: Kx,
      useDeferredValue: function (e, t) {
        var a = ot();
        return Be === null ? Zx(a, e, t) : Sb(a, Be.memoizedState, e, t);
      },
      useTransition: function () {
        var e = sg(Yo)[0],
          t = ot().memoizedState;
        return [typeof e == "boolean" ? e : Au(e), t];
      },
      useSyncExternalStore: tb,
      useId: bb,
      useHostTransitionStatus: Yx,
      useFormState: d0,
      useActionState: d0,
      useOptimistic: function (e, t) {
        var a = ot();
        return Be !== null
          ? ib(a, Be, e, t)
          : ((a.baseState = e), [e, a.queue.dispatch]);
      },
      useMemoCache: jx,
      useCacheRefresh: Ab,
    };
    kb.useEffectEvent = mb;
    function ng(e, t, a, o) {
      ((t = e.memoizedState),
        (a = a(o, t)),
        (a = a == null ? t : je({}, t, a)),
        (e.memoizedState = a),
        e.lanes === 0 && (e.updateQueue.baseState = a));
    }
    var Jg = {
      enqueueSetState: function (e, t, a) {
        e = e._reactInternals;
        var o = La(),
          r = Rr(o);
        ((r.payload = t),
          a != null && (r.callback = a),
          (t = qr(e, r, o)),
          t !== null && (na(t, e, o), Zl(t, e, o)));
      },
      enqueueReplaceState: function (e, t, a) {
        e = e._reactInternals;
        var o = La(),
          r = Rr(o);
        ((r.tag = 1),
          (r.payload = t),
          a != null && (r.callback = a),
          (t = qr(e, r, o)),
          t !== null && (na(t, e, o), Zl(t, e, o)));
      },
      enqueueForceUpdate: function (e, t) {
        e = e._reactInternals;
        var a = La(),
          o = Rr(a);
        ((o.tag = 2),
          t != null && (o.callback = t),
          (t = qr(e, o, a)),
          t !== null && (na(t, e, a), Zl(t, e, a)));
      },
    };
    function m0(e, t, a, o, r, s, n) {
      return (
        (e = e.stateNode),
        typeof e.shouldComponentUpdate == "function"
          ? e.shouldComponentUpdate(o, s, n)
          : t.prototype && t.prototype.isPureReactComponent
            ? !iu(a, o) || !iu(r, s)
            : !0
      );
    }
    function p0(e, t, a, o) {
      ((e = t.state),
        typeof t.componentWillReceiveProps == "function" &&
          t.componentWillReceiveProps(a, o),
        typeof t.UNSAFE_componentWillReceiveProps == "function" &&
          t.UNSAFE_componentWillReceiveProps(a, o),
        t.state !== e && Jg.enqueueReplaceState(t, t.state, null));
    }
    function Os(e, t) {
      var a = t;
      if ("ref" in t) {
        a = {};
        for (var o in t) o !== "ref" && (a[o] = t[o]);
      }
      if ((e = e.defaultProps)) {
        a === t && (a = je({}, a));
        for (var r in e) a[r] === void 0 && (a[r] = e[r]);
      }
      return a;
    }
    function Eb(e) {
      Jd(e);
    }
    function Bb(e) {
      console.error(e);
    }
    function Pb(e) {
      Jd(e);
    }
    function ic(e, t) {
      try {
        var a = e.onUncaughtError;
        a(t.value, { componentStack: t.stack });
      } catch (o) {
        setTimeout(function () {
          throw o;
        });
      }
    }
    function h0(e, t, a) {
      try {
        var o = e.onCaughtError;
        o(a.value, {
          componentStack: a.stack,
          errorBoundary: t.tag === 1 ? t.stateNode : null,
        });
      } catch (r) {
        setTimeout(function () {
          throw r;
        });
      }
    }
    function $g(e, t, a) {
      return (
        (a = Rr(a)),
        (a.tag = 3),
        (a.payload = { element: null }),
        (a.callback = function () {
          ic(e, t);
        }),
        a
      );
    }
    function Rb(e) {
      return ((e = Rr(e)), (e.tag = 3), e);
    }
    function qb(e, t, a, o) {
      var r = a.type.getDerivedStateFromError;
      if (typeof r == "function") {
        var s = o.value;
        ((e.payload = function () {
          return r(s);
        }),
          (e.callback = function () {
            h0(t, a, o);
          }));
      }
      var n = a.stateNode;
      n !== null &&
        typeof n.componentDidCatch == "function" &&
        (e.callback = function () {
          (h0(t, a, o),
            typeof r != "function" &&
              (Or === null ? (Or = new Set([this])) : Or.add(this)));
          var i = o.stack;
          this.componentDidCatch(o.value, {
            componentStack: i !== null ? i : "",
          });
        });
    }
    function aR(e, t, a, o, r) {
      if (
        ((a.flags |= 32768),
        o !== null && typeof o == "object" && typeof o.then == "function")
      ) {
        if (
          ((t = a.alternate),
          t !== null && Ii(t, a, r, !0),
          (a = va.current),
          a !== null)
        ) {
          switch (a.tag) {
            case 31:
            case 13:
              return (
                Fa === null
                  ? cc()
                  : a.alternate === null && et === 0 && (et = 3),
                (a.flags &= -257),
                (a.flags |= 65536),
                (a.lanes = r),
                o === ac
                  ? (a.flags |= 16384)
                  : ((t = a.updateQueue),
                    t === null ? (a.updateQueue = new Set([o])) : t.add(o),
                    xg(e, o, r)),
                !1
              );
            case 22:
              return (
                (a.flags |= 65536),
                o === ac
                  ? (a.flags |= 16384)
                  : ((t = a.updateQueue),
                    t === null
                      ? ((t = {
                          transitions: null,
                          markerInstances: null,
                          retryQueue: new Set([o]),
                        }),
                        (a.updateQueue = t))
                      : ((a = t.retryQueue),
                        a === null ? (t.retryQueue = new Set([o])) : a.add(o)),
                    xg(e, o, r)),
                !1
              );
          }
          throw Error(k(435, a.tag));
        }
        return (xg(e, o, r), cc(), !1);
      }
      if (Se)
        return (
          (t = va.current),
          t !== null
            ? ((t.flags & 65536) === 0 && (t.flags |= 256),
              (t.flags |= 65536),
              (t.lanes = r),
              o !== Fg && ((e = Error(k(422), { cause: o })), uu(Ua(e, a))))
            : (o !== Fg && ((t = Error(k(423), { cause: o })), uu(Ua(t, a))),
              (e = e.current.alternate),
              (e.flags |= 65536),
              (r &= -r),
              (e.lanes |= r),
              (o = Ua(o, a)),
              (r = $g(e.stateNode, o, r)),
              rg(e, r),
              et !== 4 && (et = 2)),
          !1
        );
      var s = Error(k(520), { cause: o });
      if (
        ((s = Ua(s, a)),
        tu === null ? (tu = [s]) : tu.push(s),
        et !== 4 && (et = 2),
        t === null)
      )
        return !0;
      ((o = Ua(o, a)), (a = t));
      do {
        switch (a.tag) {
          case 3:
            return (
              (a.flags |= 65536),
              (e = r & -r),
              (a.lanes |= e),
              (e = $g(a.stateNode, o, e)),
              rg(a, e),
              !1
            );
          case 1:
            if (
              ((t = a.type),
              (s = a.stateNode),
              (a.flags & 128) === 0 &&
                (typeof t.getDerivedStateFromError == "function" ||
                  (s !== null &&
                    typeof s.componentDidCatch == "function" &&
                    (Or === null || !Or.has(s)))))
            )
              return (
                (a.flags |= 65536),
                (r &= -r),
                (a.lanes |= r),
                (r = Rb(r)),
                qb(r, e, a, o),
                rg(a, r),
                !1
              );
        }
        a = a.return;
      } while (a !== null);
      return !1;
    }
    var $x = Error(k(461)),
      dt = !1;
    function kt(e, t, a, o) {
      t.child = e === null ? ZI(t, null, a, o) : Rs(t, e.child, a, o);
    }
    function g0(e, t, a, o, r) {
      a = a.render;
      var s = t.ref;
      if ("ref" in o) {
        var n = {};
        for (var i in o) i !== "ref" && (n[i] = o[i]);
      } else n = o;
      return (
        Ps(t),
        (o = zx(e, t, a, n, s, r)),
        (i = Hx()),
        e !== null && !dt
          ? (Gx(e, t, r), Qo(e, t, r))
          : (Se && i && Px(t), (t.flags |= 1), kt(e, t, o, r), t.child)
      );
    }
    function x0(e, t, a, o, r) {
      if (e === null) {
        var s = a.type;
        return typeof s == "function" &&
          !Bx(s) &&
          s.defaultProps === void 0 &&
          a.compare === null
          ? ((t.tag = 15), (t.type = s), Ob(e, t, s, o, r))
          : ((e = Od(a.type, null, o, t, t.mode, r)),
            (e.ref = t.ref),
            (e.return = t),
            (t.child = e));
      }
      if (((s = e.child), !ey(e, r))) {
        var n = s.memoizedProps;
        if (
          ((a = a.compare),
          (a = a !== null ? a : iu),
          a(n, o) && e.ref === t.ref)
        )
          return Qo(e, t, r);
      }
      return (
        (t.flags |= 1),
        (e = jo(s, o)),
        (e.ref = t.ref),
        (e.return = t),
        (t.child = e)
      );
    }
    function Ob(e, t, a, o, r) {
      if (e !== null) {
        var s = e.memoizedProps;
        if (iu(s, o) && e.ref === t.ref)
          if (((dt = !1), (t.pendingProps = o = s), ey(e, r)))
            (e.flags & 131072) !== 0 && (dt = !0);
          else return ((t.lanes = e.lanes), Qo(e, t, r));
      }
      return ex(e, t, a, o, r);
    }
    function Vb(e, t, a, o) {
      var r = o.children,
        s = e !== null ? e.memoizedState : null;
      if (
        (e === null &&
          t.stateNode === null &&
          (t.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null,
          }),
        o.mode === "hidden")
      ) {
        if ((t.flags & 128) !== 0) {
          if (((s = s !== null ? s.baseLanes | a : a), e !== null)) {
            for (o = t.child = e.child, r = 0; o !== null;)
              ((r = r | o.lanes | o.childLanes), (o = o.sibling));
            o = r & ~s;
          } else ((o = 0), (t.child = null));
          return y0(e, t, s, a, o);
        }
        if ((a & 536870912) !== 0)
          ((t.memoizedState = { baseLanes: 0, cachePool: null }),
            e !== null && Vd(t, s !== null ? s.cachePool : null),
            s !== null ? n0(t, s) : Wg(),
            JI(t));
        else
          return (
            (o = t.lanes = 536870912),
            y0(e, t, s !== null ? s.baseLanes | a : a, a, o)
          );
      } else
        s !== null
          ? (Vd(t, s.cachePool), n0(t, s), Ar(t), (t.memoizedState = null))
          : (e !== null && Vd(t, null), Wg(), Ar(t));
      return (kt(e, t, r, a), t.child);
    }
    function Gl(e, t) {
      return (
        (e !== null && e.tag === 22) ||
          t.stateNode !== null ||
          (t.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null,
          }),
        t.sibling
      );
    }
    function y0(e, t, a, o, r) {
      var s = Ox();
      return (
        (s = s === null ? null : { parent: ft._currentValue, pool: s }),
        (t.memoizedState = { baseLanes: a, cachePool: s }),
        e !== null && Vd(t, null),
        Wg(),
        JI(t),
        e !== null && Ii(e, t, o, !0),
        (t.childLanes = r),
        null
      );
    }
    function Fd(e, t) {
      return (
        (t = lc({ mode: t.mode, children: t.children }, e.mode)),
        (t.ref = e.ref),
        (e.child = t),
        (t.return = e),
        t
      );
    }
    function L0(e, t, a) {
      return (
        Rs(t, e.child, null, a),
        (e = Fd(t, t.pendingProps)),
        (e.flags |= 2),
        ma(t),
        (t.memoizedState = null),
        e
      );
    }
    function oR(e, t, a) {
      var o = t.pendingProps,
        r = (t.flags & 128) !== 0;
      if (((t.flags &= -129), e === null)) {
        if (Se) {
          if (o.mode === "hidden")
            return ((e = Fd(t, o)), (t.lanes = 536870912), Gl(null, e));
          if (
            (Kg(t),
            (e = _e)
              ? ((e = D1(e, Na)),
                (e = e !== null && e.data === "&" ? e : null),
                e !== null &&
                  ((t.memoizedState = {
                    dehydrated: e,
                    treeContext: zr !== null ? { id: po, overflow: ho } : null,
                    retryLane: 536870912,
                    hydrationErrors: null,
                  }),
                  (a = HI(e)),
                  (a.return = t),
                  (t.child = a),
                  (Bt = t),
                  (_e = null)))
              : (e = null),
            e === null)
          )
            throw Hr(t);
          return ((t.lanes = 536870912), null);
        }
        return Fd(t, o);
      }
      var s = e.memoizedState;
      if (s !== null) {
        var n = s.dehydrated;
        if ((Kg(t), r))
          if (t.flags & 256) ((t.flags &= -257), (t = L0(e, t, a)));
          else if (t.memoizedState !== null)
            ((t.child = e.child), (t.flags |= 128), (t = null));
          else throw Error(k(558));
        else if (
          (dt || Ii(e, t, a, !1), (r = (a & e.childLanes) !== 0), dt || r)
        ) {
          if (
            ((o = qe),
            o !== null && ((n = pI(o, a)), n !== 0 && n !== s.retryLane))
          )
            throw ((s.retryLane = n), Fs(e, n), na(o, e, n), $x);
          (cc(), (t = L0(e, t, a)));
        } else
          ((e = s.treeContext),
            (_e = za(n.nextSibling)),
            (Bt = t),
            (Se = !0),
            (Pr = null),
            (Na = !1),
            e !== null && _I(t, e),
            (t = Fd(t, o)),
            (t.flags |= 4096));
        return t;
      }
      return (
        (e = jo(e.child, { mode: o.mode, children: o.children })),
        (e.ref = t.ref),
        (t.child = e),
        (e.return = t),
        e
      );
    }
    function zd(e, t) {
      var a = t.ref;
      if (a === null) e !== null && e.ref !== null && (t.flags |= 4194816);
      else {
        if (typeof a != "function" && typeof a != "object") throw Error(k(284));
        (e === null || e.ref !== a) && (t.flags |= 4194816);
      }
    }
    function ex(e, t, a, o, r) {
      return (
        Ps(t),
        (a = zx(e, t, a, o, void 0, r)),
        (o = Hx()),
        e !== null && !dt
          ? (Gx(e, t, r), Qo(e, t, r))
          : (Se && o && Px(t), (t.flags |= 1), kt(e, t, a, r), t.child)
      );
    }
    function S0(e, t, a, o, r, s) {
      return (
        Ps(t),
        (t.updateQueue = null),
        (a = eb(t, o, a, r)),
        $I(e),
        (o = Hx()),
        e !== null && !dt
          ? (Gx(e, t, s), Qo(e, t, s))
          : (Se && o && Px(t), (t.flags |= 1), kt(e, t, a, s), t.child)
      );
    }
    function v0(e, t, a, o, r) {
      if ((Ps(t), t.stateNode === null)) {
        var s = $n,
          n = a.contextType;
        (typeof n == "object" && n !== null && (s = Pt(n)),
          (s = new a(o, s)),
          (t.memoizedState =
            s.state !== null && s.state !== void 0 ? s.state : null),
          (s.updater = Jg),
          (t.stateNode = s),
          (s._reactInternals = t),
          (s = t.stateNode),
          (s.props = o),
          (s.state = t.memoizedState),
          (s.refs = {}),
          Ux(t),
          (n = a.contextType),
          (s.context = typeof n == "object" && n !== null ? Pt(n) : $n),
          (s.state = t.memoizedState),
          (n = a.getDerivedStateFromProps),
          typeof n == "function" &&
            (ng(t, a, n, o), (s.state = t.memoizedState)),
          typeof a.getDerivedStateFromProps == "function" ||
            typeof s.getSnapshotBeforeUpdate == "function" ||
            (typeof s.UNSAFE_componentWillMount != "function" &&
              typeof s.componentWillMount != "function") ||
            ((n = s.state),
            typeof s.componentWillMount == "function" && s.componentWillMount(),
            typeof s.UNSAFE_componentWillMount == "function" &&
              s.UNSAFE_componentWillMount(),
            n !== s.state && Jg.enqueueReplaceState(s, s.state, null),
            Ql(t, o, s, r),
            Yl(),
            (s.state = t.memoizedState)),
          typeof s.componentDidMount == "function" && (t.flags |= 4194308),
          (o = !0));
      } else if (e === null) {
        s = t.stateNode;
        var i = t.memoizedProps,
          l = Os(a, i);
        s.props = l;
        var u = s.context,
          f = a.contextType;
        ((n = $n), typeof f == "object" && f !== null && (n = Pt(f)));
        var c = a.getDerivedStateFromProps;
        ((f =
          typeof c == "function" ||
          typeof s.getSnapshotBeforeUpdate == "function"),
          (i = t.pendingProps !== i),
          f ||
            (typeof s.UNSAFE_componentWillReceiveProps != "function" &&
              typeof s.componentWillReceiveProps != "function") ||
            ((i || u !== n) && p0(t, s, o, n)),
          (Cr = !1));
        var d = t.memoizedState;
        ((s.state = d),
          Ql(t, o, s, r),
          Yl(),
          (u = t.memoizedState),
          i || d !== u || Cr
            ? (typeof c == "function" &&
                (ng(t, a, c, o), (u = t.memoizedState)),
              (l = Cr || m0(t, a, l, o, d, u, n))
                ? (f ||
                    (typeof s.UNSAFE_componentWillMount != "function" &&
                      typeof s.componentWillMount != "function") ||
                    (typeof s.componentWillMount == "function" &&
                      s.componentWillMount(),
                    typeof s.UNSAFE_componentWillMount == "function" &&
                      s.UNSAFE_componentWillMount()),
                  typeof s.componentDidMount == "function" &&
                    (t.flags |= 4194308))
                : (typeof s.componentDidMount == "function" &&
                    (t.flags |= 4194308),
                  (t.memoizedProps = o),
                  (t.memoizedState = u)),
              (s.props = o),
              (s.state = u),
              (s.context = n),
              (o = l))
            : (typeof s.componentDidMount == "function" && (t.flags |= 4194308),
              (o = !1)));
      } else {
        ((s = t.stateNode),
          jg(e, t),
          (n = t.memoizedProps),
          (f = Os(a, n)),
          (s.props = f),
          (c = t.pendingProps),
          (d = s.context),
          (u = a.contextType),
          (l = $n),
          typeof u == "object" && u !== null && (l = Pt(u)),
          (i = a.getDerivedStateFromProps),
          (u =
            typeof i == "function" ||
            typeof s.getSnapshotBeforeUpdate == "function") ||
            (typeof s.UNSAFE_componentWillReceiveProps != "function" &&
              typeof s.componentWillReceiveProps != "function") ||
            ((n !== c || d !== l) && p0(t, s, o, l)),
          (Cr = !1),
          (d = t.memoizedState),
          (s.state = d),
          Ql(t, o, s, r),
          Yl());
        var m = t.memoizedState;
        n !== c ||
        d !== m ||
        Cr ||
        (e !== null && e.dependencies !== null && tc(e.dependencies))
          ? (typeof i == "function" && (ng(t, a, i, o), (m = t.memoizedState)),
            (f =
              Cr ||
              m0(t, a, f, o, d, m, l) ||
              (e !== null && e.dependencies !== null && tc(e.dependencies)))
              ? (u ||
                  (typeof s.UNSAFE_componentWillUpdate != "function" &&
                    typeof s.componentWillUpdate != "function") ||
                  (typeof s.componentWillUpdate == "function" &&
                    s.componentWillUpdate(o, m, l),
                  typeof s.UNSAFE_componentWillUpdate == "function" &&
                    s.UNSAFE_componentWillUpdate(o, m, l)),
                typeof s.componentDidUpdate == "function" && (t.flags |= 4),
                typeof s.getSnapshotBeforeUpdate == "function" &&
                  (t.flags |= 1024))
              : (typeof s.componentDidUpdate != "function" ||
                  (n === e.memoizedProps && d === e.memoizedState) ||
                  (t.flags |= 4),
                typeof s.getSnapshotBeforeUpdate != "function" ||
                  (n === e.memoizedProps && d === e.memoizedState) ||
                  (t.flags |= 1024),
                (t.memoizedProps = o),
                (t.memoizedState = m)),
            (s.props = o),
            (s.state = m),
            (s.context = l),
            (o = f))
          : (typeof s.componentDidUpdate != "function" ||
              (n === e.memoizedProps && d === e.memoizedState) ||
              (t.flags |= 4),
            typeof s.getSnapshotBeforeUpdate != "function" ||
              (n === e.memoizedProps && d === e.memoizedState) ||
              (t.flags |= 1024),
            (o = !1));
      }
      return (
        (s = o),
        zd(e, t),
        (o = (t.flags & 128) !== 0),
        s || o
          ? ((s = t.stateNode),
            (a =
              o && typeof a.getDerivedStateFromError != "function"
                ? null
                : s.render()),
            (t.flags |= 1),
            e !== null && o
              ? ((t.child = Rs(t, e.child, null, r)),
                (t.child = Rs(t, null, a, r)))
              : kt(e, t, a, r),
            (t.memoizedState = s.state),
            (e = t.child))
          : (e = Qo(e, t, r)),
        e
      );
    }
    function C0(e, t, a, o) {
      return (Bs(), (t.flags |= 256), kt(e, t, a, o), t.child);
    }
    var ig = {
      dehydrated: null,
      treeContext: null,
      retryLane: 0,
      hydrationErrors: null,
    };
    function lg(e) {
      return { baseLanes: e, cachePool: XI() };
    }
    function ug(e, t, a) {
      return ((e = e !== null ? e.childLanes & ~a : 0), t && (e |= ha), e);
    }
    function Ub(e, t, a) {
      var o = t.pendingProps,
        r = !1,
        s = (t.flags & 128) !== 0,
        n;
      if (
        ((n = s) ||
          (n =
            e !== null && e.memoizedState === null
              ? !1
              : (at.current & 2) !== 0),
        n && ((r = !0), (t.flags &= -129)),
        (n = (t.flags & 32) !== 0),
        (t.flags &= -33),
        e === null)
      ) {
        if (Se) {
          if (
            (r ? br(t) : Ar(t),
            (e = _e)
              ? ((e = D1(e, Na)),
                (e = e !== null && e.data !== "&" ? e : null),
                e !== null &&
                  ((t.memoizedState = {
                    dehydrated: e,
                    treeContext: zr !== null ? { id: po, overflow: ho } : null,
                    retryLane: 536870912,
                    hydrationErrors: null,
                  }),
                  (a = HI(e)),
                  (a.return = t),
                  (t.child = a),
                  (Bt = t),
                  (_e = null)))
              : (e = null),
            e === null)
          )
            throw Hr(t);
          return (px(e) ? (t.lanes = 32) : (t.lanes = 536870912), null);
        }
        var i = o.children;
        return (
          (o = o.fallback),
          r
            ? (Ar(t),
              (r = t.mode),
              (i = lc({ mode: "hidden", children: i }, r)),
              (o = Ms(o, r, a, null)),
              (i.return = t),
              (o.return = t),
              (i.sibling = o),
              (t.child = i),
              (o = t.child),
              (o.memoizedState = lg(a)),
              (o.childLanes = ug(e, n, a)),
              (t.memoizedState = ig),
              Gl(null, o))
            : (br(t), tx(t, i))
        );
      }
      var l = e.memoizedState;
      if (l !== null && ((i = l.dehydrated), i !== null)) {
        if (s)
          t.flags & 256
            ? (br(t), (t.flags &= -257), (t = fg(e, t, a)))
            : t.memoizedState !== null
              ? (Ar(t), (t.child = e.child), (t.flags |= 128), (t = null))
              : (Ar(t),
                (i = o.fallback),
                (r = t.mode),
                (o = lc({ mode: "visible", children: o.children }, r)),
                (i = Ms(i, r, a, null)),
                (i.flags |= 2),
                (o.return = t),
                (i.return = t),
                (o.sibling = i),
                (t.child = o),
                Rs(t, e.child, null, a),
                (o = t.child),
                (o.memoizedState = lg(a)),
                (o.childLanes = ug(e, n, a)),
                (t.memoizedState = ig),
                (t = Gl(null, o)));
        else if ((br(t), px(i))) {
          if (((n = i.nextSibling && i.nextSibling.dataset), n)) var u = n.dgst;
          ((n = u),
            (o = Error(k(419))),
            (o.stack = ""),
            (o.digest = n),
            uu({ value: o, source: null, stack: null }),
            (t = fg(e, t, a)));
        } else if (
          (dt || Ii(e, t, a, !1), (n = (a & e.childLanes) !== 0), dt || n)
        ) {
          if (
            ((n = qe),
            n !== null && ((o = pI(n, a)), o !== 0 && o !== l.retryLane))
          )
            throw ((l.retryLane = o), Fs(e, o), na(n, e, o), $x);
          (mx(i) || cc(), (t = fg(e, t, a)));
        } else
          mx(i)
            ? ((t.flags |= 192), (t.child = e.child), (t = null))
            : ((e = l.treeContext),
              (_e = za(i.nextSibling)),
              (Bt = t),
              (Se = !0),
              (Pr = null),
              (Na = !1),
              e !== null && _I(t, e),
              (t = tx(t, o.children)),
              (t.flags |= 4096));
        return t;
      }
      return r
        ? (Ar(t),
          (i = o.fallback),
          (r = t.mode),
          (l = e.child),
          (u = l.sibling),
          (o = jo(l, { mode: "hidden", children: o.children })),
          (o.subtreeFlags = l.subtreeFlags & 65011712),
          u !== null
            ? (i = jo(u, i))
            : ((i = Ms(i, r, a, null)), (i.flags |= 2)),
          (i.return = t),
          (o.return = t),
          (o.sibling = i),
          (t.child = o),
          Gl(null, o),
          (o = t.child),
          (i = e.child.memoizedState),
          i === null
            ? (i = lg(a))
            : ((r = i.cachePool),
              r !== null
                ? ((l = ft._currentValue),
                  (r = r.parent !== l ? { parent: l, pool: l } : r))
                : (r = XI()),
              (i = { baseLanes: i.baseLanes | a, cachePool: r })),
          (o.memoizedState = i),
          (o.childLanes = ug(e, n, a)),
          (t.memoizedState = ig),
          Gl(e.child, o))
        : (br(t),
          (a = e.child),
          (e = a.sibling),
          (a = jo(a, { mode: "visible", children: o.children })),
          (a.return = t),
          (a.sibling = null),
          e !== null &&
            ((n = t.deletions),
            n === null ? ((t.deletions = [e]), (t.flags |= 16)) : n.push(e)),
          (t.child = a),
          (t.memoizedState = null),
          a);
    }
    function tx(e, t) {
      return (
        (t = lc({ mode: "visible", children: t }, e.mode)),
        (t.return = e),
        (e.child = t)
      );
    }
    function lc(e, t) {
      return ((e = pa(22, e, null, t)), (e.lanes = 0), e);
    }
    function fg(e, t, a) {
      return (
        Rs(t, e.child, null, a),
        (e = tx(t, t.pendingProps.children)),
        (e.flags |= 2),
        (t.memoizedState = null),
        e
      );
    }
    function I0(e, t, a) {
      e.lanes |= t;
      var o = e.alternate;
      (o !== null && (o.lanes |= t), Hg(e.return, t, a));
    }
    function dg(e, t, a, o, r, s) {
      var n = e.memoizedState;
      n === null
        ? (e.memoizedState = {
            isBackwards: t,
            rendering: null,
            renderingStartTime: 0,
            last: o,
            tail: a,
            tailMode: r,
            treeForkCount: s,
          })
        : ((n.isBackwards = t),
          (n.rendering = null),
          (n.renderingStartTime = 0),
          (n.last = o),
          (n.tail = a),
          (n.tailMode = r),
          (n.treeForkCount = s));
    }
    function Nb(e, t, a) {
      var o = t.pendingProps,
        r = o.revealOrder,
        s = o.tail;
      o = o.children;
      var n = at.current,
        i = (n & 2) !== 0;
      if (
        (i ? ((n = (n & 1) | 2), (t.flags |= 128)) : (n &= 1),
        Ne(at, n),
        kt(e, t, o, a),
        (o = Se ? lu : 0),
        !i && e !== null && (e.flags & 128) !== 0)
      )
        e: for (e = t.child; e !== null;) {
          if (e.tag === 13) e.memoizedState !== null && I0(e, a, t);
          else if (e.tag === 19) I0(e, a, t);
          else if (e.child !== null) {
            ((e.child.return = e), (e = e.child));
            continue;
          }
          if (e === t) break e;
          for (; e.sibling === null;) {
            if (e.return === null || e.return === t) break e;
            e = e.return;
          }
          ((e.sibling.return = e.return), (e = e.sibling));
        }
      switch (r) {
        case "forwards":
          for (a = t.child, r = null; a !== null;)
            ((e = a.alternate),
              e !== null && rc(e) === null && (r = a),
              (a = a.sibling));
          ((a = r),
            a === null
              ? ((r = t.child), (t.child = null))
              : ((r = a.sibling), (a.sibling = null)),
            dg(t, !1, r, a, s, o));
          break;
        case "backwards":
        case "unstable_legacy-backwards":
          for (a = null, r = t.child, t.child = null; r !== null;) {
            if (((e = r.alternate), e !== null && rc(e) === null)) {
              t.child = r;
              break;
            }
            ((e = r.sibling), (r.sibling = a), (a = r), (r = e));
          }
          dg(t, !0, a, null, s, o);
          break;
        case "together":
          dg(t, !1, null, null, void 0, o);
          break;
        default:
          t.memoizedState = null;
      }
      return t.child;
    }
    function Qo(e, t, a) {
      if (
        (e !== null && (t.dependencies = e.dependencies),
        (_r |= t.lanes),
        (a & t.childLanes) === 0)
      )
        if (e !== null) {
          if ((Ii(e, t, a, !1), (a & t.childLanes) === 0)) return null;
        } else return null;
      if (e !== null && t.child !== e.child) throw Error(k(153));
      if (t.child !== null) {
        for (
          e = t.child, a = jo(e, e.pendingProps), t.child = a, a.return = t;
          e.sibling !== null;
        )
          ((e = e.sibling),
            (a = a.sibling = jo(e, e.pendingProps)),
            (a.return = t));
        a.sibling = null;
      }
      return t.child;
    }
    function ey(e, t) {
      return (e.lanes & t) !== 0
        ? !0
        : ((e = e.dependencies), !!(e !== null && tc(e)));
    }
    function rR(e, t, a) {
      switch (t.tag) {
        case 3:
          (Kd(t, t.stateNode.containerInfo),
            Ir(t, ft, e.memoizedState.cache),
            Bs());
          break;
        case 27:
        case 5:
          Dg(t);
          break;
        case 4:
          Kd(t, t.stateNode.containerInfo);
          break;
        case 10:
          Ir(t, t.type, t.memoizedProps.value);
          break;
        case 31:
          if (t.memoizedState !== null) return ((t.flags |= 128), Kg(t), null);
          break;
        case 13:
          var o = t.memoizedState;
          if (o !== null)
            return o.dehydrated !== null
              ? (br(t), (t.flags |= 128), null)
              : (a & t.child.childLanes) !== 0
                ? Ub(e, t, a)
                : (br(t), (e = Qo(e, t, a)), e !== null ? e.sibling : null);
          br(t);
          break;
        case 19:
          var r = (e.flags & 128) !== 0;
          if (
            ((o = (a & t.childLanes) !== 0),
            o || (Ii(e, t, a, !1), (o = (a & t.childLanes) !== 0)),
            r)
          ) {
            if (o) return Nb(e, t, a);
            t.flags |= 128;
          }
          if (
            ((r = t.memoizedState),
            r !== null &&
              ((r.rendering = null), (r.tail = null), (r.lastEffect = null)),
            Ne(at, at.current),
            o)
          )
            break;
          return null;
        case 22:
          return ((t.lanes = 0), Vb(e, t, a, t.pendingProps));
        case 24:
          Ir(t, ft, e.memoizedState.cache);
      }
      return Qo(e, t, a);
    }
    function Fb(e, t, a) {
      if (e !== null)
        if (e.memoizedProps !== t.pendingProps) dt = !0;
        else {
          if (!ey(e, a) && (t.flags & 128) === 0)
            return ((dt = !1), rR(e, t, a));
          dt = (e.flags & 131072) !== 0;
        }
      else ((dt = !1), Se && (t.flags & 1048576) !== 0 && GI(t, lu, t.index));
      switch (((t.lanes = 0), t.tag)) {
        case 16:
          e: {
            var o = t.pendingProps;
            if (((e = As(t.elementType)), (t.type = e), typeof e == "function"))
              Bx(e)
                ? ((o = Os(e, o)), (t.tag = 1), (t = v0(null, t, e, o, a)))
                : ((t.tag = 0), (t = ex(null, t, e, o, a)));
            else {
              if (e != null) {
                var r = e.$$typeof;
                if (r === yx) {
                  ((t.tag = 11), (t = g0(null, t, e, o, a)));
                  break e;
                } else if (r === Lx) {
                  ((t.tag = 14), (t = x0(null, t, e, o, a)));
                  break e;
                }
              }
              throw ((t = Tg(e) || e), Error(k(306, t, "")));
            }
          }
          return t;
        case 0:
          return ex(e, t, t.type, t.pendingProps, a);
        case 1:
          return ((o = t.type), (r = Os(o, t.pendingProps)), v0(e, t, o, r, a));
        case 3:
          e: {
            if ((Kd(t, t.stateNode.containerInfo), e === null))
              throw Error(k(387));
            o = t.pendingProps;
            var s = t.memoizedState;
            ((r = s.element), jg(e, t), Ql(t, o, null, a));
            var n = t.memoizedState;
            if (
              ((o = n.cache),
              Ir(t, ft, o),
              o !== s.cache && Gg(t, [ft], a, !0),
              Yl(),
              (o = n.element),
              s.isDehydrated)
            )
              if (
                ((s = { element: o, isDehydrated: !1, cache: n.cache }),
                (t.updateQueue.baseState = s),
                (t.memoizedState = s),
                t.flags & 256)
              ) {
                t = C0(e, t, o, a);
                break e;
              } else if (o !== r) {
                ((r = Ua(Error(k(424)), t)), uu(r), (t = C0(e, t, o, a)));
                break e;
              } else
                for (
                  e = t.stateNode.containerInfo,
                    e.nodeType === 9
                      ? (e = e.body)
                      : (e = e.nodeName === "HTML" ? e.ownerDocument.body : e),
                    _e = za(e.firstChild),
                    Bt = t,
                    Se = !0,
                    Pr = null,
                    Na = !0,
                    a = ZI(t, null, o, a),
                    t.child = a;
                  a;
                )
                  ((a.flags = (a.flags & -3) | 4096), (a = a.sibling));
            else {
              if ((Bs(), o === r)) {
                t = Qo(e, t, a);
                break e;
              }
              kt(e, t, o, a);
            }
            t = t.child;
          }
          return t;
        case 26:
          return (
            zd(e, t),
            e === null
              ? (a = j0(t.type, null, t.pendingProps, null))
                ? (t.memoizedState = a)
                : Se ||
                  ((a = t.type),
                  (e = t.pendingProps),
                  (o = gc(Br.current).createElement(a)),
                  (o[Et] = t),
                  (o[ia] = e),
                  Rt(o, a, e),
                  bt(o),
                  (t.stateNode = o))
              : (t.memoizedState = j0(
                  t.type,
                  e.memoizedProps,
                  t.pendingProps,
                  e.memoizedState,
                )),
            null
          );
        case 27:
          return (
            Dg(t),
            e === null &&
              Se &&
              ((o = t.stateNode = k1(t.type, t.pendingProps, Br.current)),
              (Bt = t),
              (Na = !0),
              (r = _e),
              Xr(t.type) ? ((hx = r), (_e = za(o.firstChild))) : (_e = r)),
            kt(e, t, t.pendingProps.children, a),
            zd(e, t),
            e === null && (t.flags |= 4194304),
            t.child
          );
        case 5:
          return (
            e === null &&
              Se &&
              ((r = o = _e) &&
                ((o = BR(o, t.type, t.pendingProps, Na)),
                o !== null
                  ? ((t.stateNode = o),
                    (Bt = t),
                    (_e = za(o.firstChild)),
                    (Na = !1),
                    (r = !0))
                  : (r = !1)),
              r || Hr(t)),
            Dg(t),
            (r = t.type),
            (s = t.pendingProps),
            (n = e !== null ? e.memoizedProps : null),
            (o = s.children),
            dx(r, s) ? (o = null) : n !== null && dx(r, n) && (t.flags |= 32),
            t.memoizedState !== null &&
              ((r = zx(e, t, ZP, null, null, a)), (hu._currentValue = r)),
            zd(e, t),
            kt(e, t, o, a),
            t.child
          );
        case 6:
          return (
            e === null &&
              Se &&
              ((e = a = _e) &&
                ((a = PR(a, t.pendingProps, Na)),
                a !== null
                  ? ((t.stateNode = a), (Bt = t), (_e = null), (e = !0))
                  : (e = !1)),
              e || Hr(t)),
            null
          );
        case 13:
          return Ub(e, t, a);
        case 4:
          return (
            Kd(t, t.stateNode.containerInfo),
            (o = t.pendingProps),
            e === null ? (t.child = Rs(t, null, o, a)) : kt(e, t, o, a),
            t.child
          );
        case 11:
          return g0(e, t, t.type, t.pendingProps, a);
        case 7:
          return (kt(e, t, t.pendingProps, a), t.child);
        case 8:
          return (kt(e, t, t.pendingProps.children, a), t.child);
        case 12:
          return (kt(e, t, t.pendingProps.children, a), t.child);
        case 10:
          return (
            (o = t.pendingProps),
            Ir(t, t.type, o.value),
            kt(e, t, o.children, a),
            t.child
          );
        case 9:
          return (
            (r = t.type._context),
            (o = t.pendingProps.children),
            Ps(t),
            (r = Pt(r)),
            (o = o(r)),
            (t.flags |= 1),
            kt(e, t, o, a),
            t.child
          );
        case 14:
          return x0(e, t, t.type, t.pendingProps, a);
        case 15:
          return Ob(e, t, t.type, t.pendingProps, a);
        case 19:
          return Nb(e, t, a);
        case 31:
          return oR(e, t, a);
        case 22:
          return Vb(e, t, a, t.pendingProps);
        case 24:
          return (
            Ps(t),
            (o = Pt(ft)),
            e === null
              ? ((r = Ox()),
                r === null &&
                  ((r = qe),
                  (s = qx()),
                  (r.pooledCache = s),
                  s.refCount++,
                  s !== null && (r.pooledCacheLanes |= a),
                  (r = s)),
                (t.memoizedState = { parent: o, cache: r }),
                Ux(t),
                Ir(t, ft, r))
              : ((e.lanes & a) !== 0 && (jg(e, t), Ql(t, null, null, a), Yl()),
                (r = e.memoizedState),
                (s = t.memoizedState),
                r.parent !== o
                  ? ((r = { parent: o, cache: o }),
                    (t.memoizedState = r),
                    t.lanes === 0 &&
                      (t.memoizedState = t.updateQueue.baseState = r),
                    Ir(t, ft, o))
                  : ((o = s.cache),
                    Ir(t, ft, o),
                    o !== r.cache && Gg(t, [ft], a, !0))),
            kt(e, t, t.pendingProps.children, a),
            t.child
          );
        case 29:
          throw t.pendingProps;
      }
      throw Error(k(156, t.tag));
    }
    function Oo(e) {
      e.flags |= 4;
    }
    function cg(e, t, a, o, r) {
      if (((t = (e.mode & 32) !== 0) && (t = !1), t)) {
        if (((e.flags |= 16777216), (r & 335544128) === r))
          if (e.stateNode.complete) e.flags |= 8192;
          else if (f1()) e.flags |= 8192;
          else throw ((ks = ac), Vx);
      } else e.flags &= -16777217;
    }
    function b0(e, t) {
      if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
        e.flags &= -16777217;
      else if (((e.flags |= 16777216), !P1(t)))
        if (f1()) e.flags |= 8192;
        else throw ((ks = ac), Vx);
    }
    function Ad(e, t) {
      (t !== null && (e.flags |= 4),
        e.flags & 16384 &&
          ((t = e.tag !== 22 ? dI() : 536870912), (e.lanes |= t), (gi |= t)));
    }
    function Ol(e, t) {
      if (!Se)
        switch (e.tailMode) {
          case "hidden":
            t = e.tail;
            for (var a = null; t !== null;)
              (t.alternate !== null && (a = t), (t = t.sibling));
            a === null ? (e.tail = null) : (a.sibling = null);
            break;
          case "collapsed":
            a = e.tail;
            for (var o = null; a !== null;)
              (a.alternate !== null && (o = a), (a = a.sibling));
            o === null
              ? t || e.tail === null
                ? (e.tail = null)
                : (e.tail.sibling = null)
              : (o.sibling = null);
        }
    }
    function Ge(e) {
      var t = e.alternate !== null && e.alternate.child === e.child,
        a = 0,
        o = 0;
      if (t)
        for (var r = e.child; r !== null;)
          ((a |= r.lanes | r.childLanes),
            (o |= r.subtreeFlags & 65011712),
            (o |= r.flags & 65011712),
            (r.return = e),
            (r = r.sibling));
      else
        for (r = e.child; r !== null;)
          ((a |= r.lanes | r.childLanes),
            (o |= r.subtreeFlags),
            (o |= r.flags),
            (r.return = e),
            (r = r.sibling));
      return ((e.subtreeFlags |= o), (e.childLanes = a), t);
    }
    function sR(e, t, a) {
      var o = t.pendingProps;
      switch ((Rx(t), t.tag)) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
          return (Ge(t), null);
        case 1:
          return (Ge(t), null);
        case 3:
          return (
            (a = t.stateNode),
            (o = null),
            e !== null && (o = e.memoizedState.cache),
            t.memoizedState.cache !== o && (t.flags |= 2048),
            Xo(ft),
            fi(),
            a.pendingContext &&
              ((a.context = a.pendingContext), (a.pendingContext = null)),
            (e === null || e.child === null) &&
              (zn(t)
                ? Oo(t)
                : e === null ||
                  (e.memoizedState.isDehydrated && (t.flags & 256) === 0) ||
                  ((t.flags |= 1024), og())),
            Ge(t),
            null
          );
        case 26:
          var r = t.type,
            s = t.memoizedState;
          return (
            e === null
              ? (Oo(t),
                s !== null ? (Ge(t), b0(t, s)) : (Ge(t), cg(t, r, null, o, a)))
              : s
                ? s !== e.memoizedState
                  ? (Oo(t), Ge(t), b0(t, s))
                  : (Ge(t), (t.flags &= -16777217))
                : ((e = e.memoizedProps),
                  e !== o && Oo(t),
                  Ge(t),
                  cg(t, r, e, o, a)),
            null
          );
        case 27:
          if (
            (Zd(t),
            (a = Br.current),
            (r = t.type),
            e !== null && t.stateNode != null)
          )
            e.memoizedProps !== o && Oo(t);
          else {
            if (!o) {
              if (t.stateNode === null) throw Error(k(166));
              return (Ge(t), null);
            }
            ((e = xo.current),
              zn(t) ? $C(t, e) : ((e = k1(r, o, a)), (t.stateNode = e), Oo(t)));
          }
          return (Ge(t), null);
        case 5:
          if ((Zd(t), (r = t.type), e !== null && t.stateNode != null))
            e.memoizedProps !== o && Oo(t);
          else {
            if (!o) {
              if (t.stateNode === null) throw Error(k(166));
              return (Ge(t), null);
            }
            if (((s = xo.current), zn(t))) $C(t, s);
            else {
              var n = gc(Br.current);
              switch (s) {
                case 1:
                  s = n.createElementNS("http://www.w3.org/2000/svg", r);
                  break;
                case 2:
                  s = n.createElementNS(
                    "http://www.w3.org/1998/Math/MathML",
                    r,
                  );
                  break;
                default:
                  switch (r) {
                    case "svg":
                      s = n.createElementNS("http://www.w3.org/2000/svg", r);
                      break;
                    case "math":
                      s = n.createElementNS(
                        "http://www.w3.org/1998/Math/MathML",
                        r,
                      );
                      break;
                    case "script":
                      ((s = n.createElement("div")),
                        (s.innerHTML = "<script><\/script>"),
                        (s = s.removeChild(s.firstChild)));
                      break;
                    case "select":
                      ((s =
                        typeof o.is == "string"
                          ? n.createElement("select", { is: o.is })
                          : n.createElement("select")),
                        o.multiple
                          ? (s.multiple = !0)
                          : o.size && (s.size = o.size));
                      break;
                    default:
                      s =
                        typeof o.is == "string"
                          ? n.createElement(r, { is: o.is })
                          : n.createElement(r);
                  }
              }
              ((s[Et] = t), (s[ia] = o));
              e: for (n = t.child; n !== null;) {
                if (n.tag === 5 || n.tag === 6) s.appendChild(n.stateNode);
                else if (n.tag !== 4 && n.tag !== 27 && n.child !== null) {
                  ((n.child.return = n), (n = n.child));
                  continue;
                }
                if (n === t) break e;
                for (; n.sibling === null;) {
                  if (n.return === null || n.return === t) break e;
                  n = n.return;
                }
                ((n.sibling.return = n.return), (n = n.sibling));
              }
              t.stateNode = s;
              e: switch ((Rt(s, r, o), r)) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  o = !!o.autoFocus;
                  break e;
                case "img":
                  o = !0;
                  break e;
                default:
                  o = !1;
              }
              o && Oo(t);
            }
          }
          return (
            Ge(t),
            cg(
              t,
              t.type,
              e === null ? null : e.memoizedProps,
              t.pendingProps,
              a,
            ),
            null
          );
        case 6:
          if (e && t.stateNode != null) e.memoizedProps !== o && Oo(t);
          else {
            if (typeof o != "string" && t.stateNode === null)
              throw Error(k(166));
            if (((e = Br.current), zn(t))) {
              if (
                ((e = t.stateNode),
                (a = t.memoizedProps),
                (o = null),
                (r = Bt),
                r !== null)
              )
                switch (r.tag) {
                  case 27:
                  case 5:
                    o = r.memoizedProps;
                }
              ((e[Et] = t),
                (e = !!(
                  e.nodeValue === a ||
                  (o !== null && o.suppressHydrationWarning === !0) ||
                  w1(e.nodeValue, a)
                )),
                e || Hr(t, !0));
            } else
              ((e = gc(e).createTextNode(o)), (e[Et] = t), (t.stateNode = e));
          }
          return (Ge(t), null);
        case 31:
          if (((a = t.memoizedState), e === null || e.memoizedState !== null)) {
            if (((o = zn(t)), a !== null)) {
              if (e === null) {
                if (!o) throw Error(k(318));
                if (
                  ((e = t.memoizedState),
                  (e = e !== null ? e.dehydrated : null),
                  !e)
                )
                  throw Error(k(557));
                e[Et] = t;
              } else
                (Bs(),
                  (t.flags & 128) === 0 && (t.memoizedState = null),
                  (t.flags |= 4));
              (Ge(t), (e = !1));
            } else
              ((a = og()),
                e !== null &&
                  e.memoizedState !== null &&
                  (e.memoizedState.hydrationErrors = a),
                (e = !0));
            if (!e) return t.flags & 256 ? (ma(t), t) : (ma(t), null);
            if ((t.flags & 128) !== 0) throw Error(k(558));
          }
          return (Ge(t), null);
        case 13:
          if (
            ((o = t.memoizedState),
            e === null ||
              (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
          ) {
            if (((r = zn(t)), o !== null && o.dehydrated !== null)) {
              if (e === null) {
                if (!r) throw Error(k(318));
                if (
                  ((r = t.memoizedState),
                  (r = r !== null ? r.dehydrated : null),
                  !r)
                )
                  throw Error(k(317));
                r[Et] = t;
              } else
                (Bs(),
                  (t.flags & 128) === 0 && (t.memoizedState = null),
                  (t.flags |= 4));
              (Ge(t), (r = !1));
            } else
              ((r = og()),
                e !== null &&
                  e.memoizedState !== null &&
                  (e.memoizedState.hydrationErrors = r),
                (r = !0));
            if (!r) return t.flags & 256 ? (ma(t), t) : (ma(t), null);
          }
          return (
            ma(t),
            (t.flags & 128) !== 0
              ? ((t.lanes = a), t)
              : ((a = o !== null),
                (e = e !== null && e.memoizedState !== null),
                a &&
                  ((o = t.child),
                  (r = null),
                  o.alternate !== null &&
                    o.alternate.memoizedState !== null &&
                    o.alternate.memoizedState.cachePool !== null &&
                    (r = o.alternate.memoizedState.cachePool.pool),
                  (s = null),
                  o.memoizedState !== null &&
                    o.memoizedState.cachePool !== null &&
                    (s = o.memoizedState.cachePool.pool),
                  s !== r && (o.flags |= 2048)),
                a !== e && a && (t.child.flags |= 8192),
                Ad(t, t.updateQueue),
                Ge(t),
                null)
          );
        case 4:
          return (
            fi(),
            e === null && iy(t.stateNode.containerInfo),
            Ge(t),
            null
          );
        case 10:
          return (Xo(t.type), Ge(t), null);
        case 19:
          if ((At(at), (o = t.memoizedState), o === null)) return (Ge(t), null);
          if (((r = (t.flags & 128) !== 0), (s = o.rendering), s === null))
            if (r) Ol(o, !1);
            else {
              if (et !== 0 || (e !== null && (e.flags & 128) !== 0))
                for (e = t.child; e !== null;) {
                  if (((s = rc(e)), s !== null)) {
                    for (
                      t.flags |= 128,
                        Ol(o, !1),
                        e = s.updateQueue,
                        t.updateQueue = e,
                        Ad(t, e),
                        t.subtreeFlags = 0,
                        e = a,
                        a = t.child;
                      a !== null;
                    )
                      (zI(a, e), (a = a.sibling));
                    return (
                      Ne(at, (at.current & 1) | 2),
                      Se && Fo(t, o.treeForkCount),
                      t.child
                    );
                  }
                  e = e.sibling;
                }
              o.tail !== null &&
                ga() > fc &&
                ((t.flags |= 128), (r = !0), Ol(o, !1), (t.lanes = 4194304));
            }
          else {
            if (!r)
              if (((e = rc(s)), e !== null)) {
                if (
                  ((t.flags |= 128),
                  (r = !0),
                  (e = e.updateQueue),
                  (t.updateQueue = e),
                  Ad(t, e),
                  Ol(o, !0),
                  o.tail === null &&
                    o.tailMode === "hidden" &&
                    !s.alternate &&
                    !Se)
                )
                  return (Ge(t), null);
              } else
                2 * ga() - o.renderingStartTime > fc &&
                  a !== 536870912 &&
                  ((t.flags |= 128), (r = !0), Ol(o, !1), (t.lanes = 4194304));
            o.isBackwards
              ? ((s.sibling = t.child), (t.child = s))
              : ((e = o.last),
                e !== null ? (e.sibling = s) : (t.child = s),
                (o.last = s));
          }
          return o.tail !== null
            ? ((e = o.tail),
              (o.rendering = e),
              (o.tail = e.sibling),
              (o.renderingStartTime = ga()),
              (e.sibling = null),
              (a = at.current),
              Ne(at, r ? (a & 1) | 2 : a & 1),
              Se && Fo(t, o.treeForkCount),
              e)
            : (Ge(t), null);
        case 22:
        case 23:
          return (
            ma(t),
            Nx(),
            (o = t.memoizedState !== null),
            e !== null
              ? (e.memoizedState !== null) !== o && (t.flags |= 8192)
              : o && (t.flags |= 8192),
            o
              ? (a & 536870912) !== 0 &&
                (t.flags & 128) === 0 &&
                (Ge(t), t.subtreeFlags & 6 && (t.flags |= 8192))
              : Ge(t),
            (a = t.updateQueue),
            a !== null && Ad(t, a.retryQueue),
            (a = null),
            e !== null &&
              e.memoizedState !== null &&
              e.memoizedState.cachePool !== null &&
              (a = e.memoizedState.cachePool.pool),
            (o = null),
            t.memoizedState !== null &&
              t.memoizedState.cachePool !== null &&
              (o = t.memoizedState.cachePool.pool),
            o !== a && (t.flags |= 2048),
            e !== null && At(Ds),
            null
          );
        case 24:
          return (
            (a = null),
            e !== null && (a = e.memoizedState.cache),
            t.memoizedState.cache !== a && (t.flags |= 2048),
            Xo(ft),
            Ge(t),
            null
          );
        case 25:
          return null;
        case 30:
          return null;
      }
      throw Error(k(156, t.tag));
    }
    function nR(e, t) {
      switch ((Rx(t), t.tag)) {
        case 1:
          return (
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 3:
          return (
            Xo(ft),
            fi(),
            (e = t.flags),
            (e & 65536) !== 0 && (e & 128) === 0
              ? ((t.flags = (e & -65537) | 128), t)
              : null
          );
        case 26:
        case 27:
        case 5:
          return (Zd(t), null);
        case 31:
          if (t.memoizedState !== null) {
            if ((ma(t), t.alternate === null)) throw Error(k(340));
            Bs();
          }
          return (
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 13:
          if (
            (ma(t), (e = t.memoizedState), e !== null && e.dehydrated !== null)
          ) {
            if (t.alternate === null) throw Error(k(340));
            Bs();
          }
          return (
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 19:
          return (At(at), null);
        case 4:
          return (fi(), null);
        case 10:
          return (Xo(t.type), null);
        case 22:
        case 23:
          return (
            ma(t),
            Nx(),
            e !== null && At(Ds),
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 24:
          return (Xo(ft), null);
        case 25:
          return null;
        default:
          return null;
      }
    }
    function zb(e, t) {
      switch ((Rx(t), t.tag)) {
        case 3:
          (Xo(ft), fi());
          break;
        case 26:
        case 27:
        case 5:
          Zd(t);
          break;
        case 4:
          fi();
          break;
        case 31:
          t.memoizedState !== null && ma(t);
          break;
        case 13:
          ma(t);
          break;
        case 19:
          At(at);
          break;
        case 10:
          Xo(t.type);
          break;
        case 22:
        case 23:
          (ma(t), Nx(), e !== null && At(Ds));
          break;
        case 24:
          Xo(ft);
      }
    }
    function wu(e, t) {
      try {
        var a = t.updateQueue,
          o = a !== null ? a.lastEffect : null;
        if (o !== null) {
          var r = o.next;
          a = r;
          do {
            if ((a.tag & e) === e) {
              o = void 0;
              var s = a.create,
                n = a.inst;
              ((o = s()), (n.destroy = o));
            }
            a = a.next;
          } while (a !== r);
        }
      } catch (i) {
        De(t, t.return, i);
      }
    }
    function Gr(e, t, a) {
      try {
        var o = t.updateQueue,
          r = o !== null ? o.lastEffect : null;
        if (r !== null) {
          var s = r.next;
          o = s;
          do {
            if ((o.tag & e) === e) {
              var n = o.inst,
                i = n.destroy;
              if (i !== void 0) {
                ((n.destroy = void 0), (r = t));
                var l = a,
                  u = i;
                try {
                  u();
                } catch (f) {
                  De(r, l, f);
                }
              }
            }
            o = o.next;
          } while (o !== s);
        }
      } catch (f) {
        De(t, t.return, f);
      }
    }
    function Hb(e) {
      var t = e.updateQueue;
      if (t !== null) {
        var a = e.stateNode;
        try {
          QI(t, a);
        } catch (o) {
          De(e, e.return, o);
        }
      }
    }
    function Gb(e, t, a) {
      ((a.props = Os(e.type, e.memoizedProps)), (a.state = e.memoizedState));
      try {
        a.componentWillUnmount();
      } catch (o) {
        De(e, t, o);
      }
    }
    function $l(e, t) {
      try {
        var a = e.ref;
        if (a !== null) {
          switch (e.tag) {
            case 26:
            case 27:
            case 5:
              var o = e.stateNode;
              break;
            case 30:
              o = e.stateNode;
              break;
            default:
              o = e.stateNode;
          }
          typeof a == "function" ? (e.refCleanup = a(o)) : (a.current = o);
        }
      } catch (r) {
        De(e, t, r);
      }
    }
    function go(e, t) {
      var a = e.ref,
        o = e.refCleanup;
      if (a !== null)
        if (typeof o == "function")
          try {
            o();
          } catch (r) {
            De(e, t, r);
          } finally {
            ((e.refCleanup = null),
              (e = e.alternate),
              e != null && (e.refCleanup = null));
          }
        else if (typeof a == "function")
          try {
            a(null);
          } catch (r) {
            De(e, t, r);
          }
        else a.current = null;
    }
    function _b(e) {
      var t = e.type,
        a = e.memoizedProps,
        o = e.stateNode;
      try {
        e: switch (t) {
          case "button":
          case "input":
          case "select":
          case "textarea":
            a.autoFocus && o.focus();
            break e;
          case "img":
            a.src ? (o.src = a.src) : a.srcSet && (o.srcset = a.srcSet);
        }
      } catch (r) {
        De(e, e.return, r);
      }
    }
    function mg(e, t, a) {
      try {
        var o = e.stateNode;
        (wR(o, e.type, a, t), (o[ia] = t));
      } catch (r) {
        De(e, e.return, r);
      }
    }
    function jb(e) {
      return (
        e.tag === 5 ||
        e.tag === 3 ||
        e.tag === 26 ||
        (e.tag === 27 && Xr(e.type)) ||
        e.tag === 4
      );
    }
    function pg(e) {
      e: for (;;) {
        for (; e.sibling === null;) {
          if (e.return === null || jb(e.return)) return null;
          e = e.return;
        }
        for (
          e.sibling.return = e.return, e = e.sibling;
          e.tag !== 5 && e.tag !== 6 && e.tag !== 18;
        ) {
          if (
            (e.tag === 27 && Xr(e.type)) ||
            e.flags & 2 ||
            e.child === null ||
            e.tag === 4
          )
            continue e;
          ((e.child.return = e), (e = e.child));
        }
        if (!(e.flags & 2)) return e.stateNode;
      }
    }
    function ax(e, t, a) {
      var o = e.tag;
      if (o === 5 || o === 6)
        ((e = e.stateNode),
          t
            ? (a.nodeType === 9
                ? a.body
                : a.nodeName === "HTML"
                  ? a.ownerDocument.body
                  : a
              ).insertBefore(e, t)
            : ((t =
                a.nodeType === 9
                  ? a.body
                  : a.nodeName === "HTML"
                    ? a.ownerDocument.body
                    : a),
              t.appendChild(e),
              (a = a._reactRootContainer),
              a != null || t.onclick !== null || (t.onclick = Go)));
      else if (
        o !== 4 &&
        (o === 27 && Xr(e.type) && ((a = e.stateNode), (t = null)),
        (e = e.child),
        e !== null)
      )
        for (ax(e, t, a), e = e.sibling; e !== null;)
          (ax(e, t, a), (e = e.sibling));
    }
    function uc(e, t, a) {
      var o = e.tag;
      if (o === 5 || o === 6)
        ((e = e.stateNode), t ? a.insertBefore(e, t) : a.appendChild(e));
      else if (
        o !== 4 &&
        (o === 27 && Xr(e.type) && (a = e.stateNode), (e = e.child), e !== null)
      )
        for (uc(e, t, a), e = e.sibling; e !== null;)
          (uc(e, t, a), (e = e.sibling));
    }
    function Xb(e) {
      var t = e.stateNode,
        a = e.memoizedProps;
      try {
        for (var o = e.type, r = t.attributes; r.length;)
          t.removeAttributeNode(r[0]);
        (Rt(t, o, a), (t[Et] = e), (t[ia] = a));
      } catch (s) {
        De(e, e.return, s);
      }
    }
    var zo = !1,
      ut = !1,
      hg = !1,
      A0 = typeof WeakSet == "function" ? WeakSet : Set,
      It = null;
    function iR(e, t) {
      if (((e = e.containerInfo), (ux = Sc), (e = PI(e)), Dx(e))) {
        if ("selectionStart" in e)
          var a = { start: e.selectionStart, end: e.selectionEnd };
        else
          e: {
            a = ((a = e.ownerDocument) && a.defaultView) || window;
            var o = a.getSelection && a.getSelection();
            if (o && o.rangeCount !== 0) {
              a = o.anchorNode;
              var r = o.anchorOffset,
                s = o.focusNode;
              o = o.focusOffset;
              try {
                (a.nodeType, s.nodeType);
              } catch {
                a = null;
                break e;
              }
              var n = 0,
                i = -1,
                l = -1,
                u = 0,
                f = 0,
                c = e,
                d = null;
              t: for (;;) {
                for (
                  var m;
                  c !== a || (r !== 0 && c.nodeType !== 3) || (i = n + r),
                    c !== s || (o !== 0 && c.nodeType !== 3) || (l = n + o),
                    c.nodeType === 3 && (n += c.nodeValue.length),
                    (m = c.firstChild) !== null;
                )
                  ((d = c), (c = m));
                for (;;) {
                  if (c === e) break t;
                  if (
                    (d === a && ++u === r && (i = n),
                    d === s && ++f === o && (l = n),
                    (m = c.nextSibling) !== null)
                  )
                    break;
                  ((c = d), (d = c.parentNode));
                }
                c = m;
              }
              a = i === -1 || l === -1 ? null : { start: i, end: l };
            } else a = null;
          }
        a = a || { start: 0, end: 0 };
      } else a = null;
      for (
        fx = { focusedElem: e, selectionRange: a }, Sc = !1, It = t;
        It !== null;
      )
        if (
          ((t = It), (e = t.child), (t.subtreeFlags & 1028) !== 0 && e !== null)
        )
          ((e.return = t), (It = e));
        else
          for (; It !== null;) {
            switch (((t = It), (s = t.alternate), (e = t.flags), t.tag)) {
              case 0:
                if (
                  (e & 4) !== 0 &&
                  ((e = t.updateQueue),
                  (e = e !== null ? e.events : null),
                  e !== null)
                )
                  for (a = 0; a < e.length; a++)
                    ((r = e[a]), (r.ref.impl = r.nextImpl));
                break;
              case 11:
              case 15:
                break;
              case 1:
                if ((e & 1024) !== 0 && s !== null) {
                  ((e = void 0),
                    (a = t),
                    (r = s.memoizedProps),
                    (s = s.memoizedState),
                    (o = a.stateNode));
                  try {
                    var y = Os(a.type, r);
                    ((e = o.getSnapshotBeforeUpdate(y, s)),
                      (o.__reactInternalSnapshotBeforeUpdate = e));
                  } catch (g) {
                    De(a, a.return, g);
                  }
                }
                break;
              case 3:
                if ((e & 1024) !== 0) {
                  if (
                    ((e = t.stateNode.containerInfo), (a = e.nodeType), a === 9)
                  )
                    cx(e);
                  else if (a === 1)
                    switch (e.nodeName) {
                      case "HEAD":
                      case "HTML":
                      case "BODY":
                        cx(e);
                        break;
                      default:
                        e.textContent = "";
                    }
                }
                break;
              case 5:
              case 26:
              case 27:
              case 6:
              case 4:
              case 17:
                break;
              default:
                if ((e & 1024) !== 0) throw Error(k(163));
            }
            if (((e = t.sibling), e !== null)) {
              ((e.return = t.return), (It = e));
              break;
            }
            It = t.return;
          }
    }
    function Wb(e, t, a) {
      var o = a.flags;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          (Uo(e, a), o & 4 && wu(5, a));
          break;
        case 1:
          if ((Uo(e, a), o & 4))
            if (((e = a.stateNode), t === null))
              try {
                e.componentDidMount();
              } catch (n) {
                De(a, a.return, n);
              }
            else {
              var r = Os(a.type, t.memoizedProps);
              t = t.memoizedState;
              try {
                e.componentDidUpdate(
                  r,
                  t,
                  e.__reactInternalSnapshotBeforeUpdate,
                );
              } catch (n) {
                De(a, a.return, n);
              }
            }
          (o & 64 && Hb(a), o & 512 && $l(a, a.return));
          break;
        case 3:
          if ((Uo(e, a), o & 64 && ((e = a.updateQueue), e !== null))) {
            if (((t = null), a.child !== null))
              switch (a.child.tag) {
                case 27:
                case 5:
                  t = a.child.stateNode;
                  break;
                case 1:
                  t = a.child.stateNode;
              }
            try {
              QI(e, t);
            } catch (n) {
              De(a, a.return, n);
            }
          }
          break;
        case 27:
          t === null && o & 4 && Xb(a);
        case 26:
        case 5:
          (Uo(e, a), t === null && o & 4 && _b(a), o & 512 && $l(a, a.return));
          break;
        case 12:
          Uo(e, a);
          break;
        case 31:
          (Uo(e, a), o & 4 && Yb(e, a));
          break;
        case 13:
          (Uo(e, a),
            o & 4 && Qb(e, a),
            o & 64 &&
              ((e = a.memoizedState),
              e !== null &&
                ((e = e.dehydrated),
                e !== null && ((a = gR.bind(null, a)), RR(e, a)))));
          break;
        case 22:
          if (((o = a.memoizedState !== null || zo), !o)) {
            ((t = (t !== null && t.memoizedState !== null) || ut), (r = zo));
            var s = ut;
            ((zo = o),
              (ut = t) && !s
                ? No(e, a, (a.subtreeFlags & 8772) !== 0)
                : Uo(e, a),
              (zo = r),
              (ut = s));
          }
          break;
        case 30:
          break;
        default:
          Uo(e, a);
      }
    }
    function Kb(e) {
      var t = e.alternate;
      (t !== null && ((e.alternate = null), Kb(t)),
        (e.child = null),
        (e.deletions = null),
        (e.sibling = null),
        e.tag === 5 && ((t = e.stateNode), t !== null && Ix(t)),
        (e.stateNode = null),
        (e.return = null),
        (e.dependencies = null),
        (e.memoizedProps = null),
        (e.memoizedState = null),
        (e.pendingProps = null),
        (e.stateNode = null),
        (e.updateQueue = null));
    }
    var Ke = null,
      ra = !1;
    function Vo(e, t, a) {
      for (a = a.child; a !== null;) (Zb(e, t, a), (a = a.sibling));
    }
    function Zb(e, t, a) {
      if (xa && typeof xa.onCommitFiberUnmount == "function")
        try {
          xa.onCommitFiberUnmount(Lu, a);
        } catch {}
      switch (a.tag) {
        case 26:
          (ut || go(a, t),
            Vo(e, t, a),
            a.memoizedState
              ? a.memoizedState.count--
              : a.stateNode &&
                ((a = a.stateNode), a.parentNode.removeChild(a)));
          break;
        case 27:
          ut || go(a, t);
          var o = Ke,
            r = ra;
          (Xr(a.type) && ((Ke = a.stateNode), (ra = !1)),
            Vo(e, t, a),
            ou(a.stateNode),
            (Ke = o),
            (ra = r));
          break;
        case 5:
          ut || go(a, t);
        case 6:
          if (
            ((o = Ke),
            (r = ra),
            (Ke = null),
            Vo(e, t, a),
            (Ke = o),
            (ra = r),
            Ke !== null)
          )
            if (ra)
              try {
                (Ke.nodeType === 9
                  ? Ke.body
                  : Ke.nodeName === "HTML"
                    ? Ke.ownerDocument.body
                    : Ke
                ).removeChild(a.stateNode);
              } catch (s) {
                De(a, t, s);
              }
            else
              try {
                Ke.removeChild(a.stateNode);
              } catch (s) {
                De(a, t, s);
              }
          break;
        case 18:
          Ke !== null &&
            (ra
              ? ((e = Ke),
                F0(
                  e.nodeType === 9
                    ? e.body
                    : e.nodeName === "HTML"
                      ? e.ownerDocument.body
                      : e,
                  a.stateNode,
                ),
                Si(e))
              : F0(Ke, a.stateNode));
          break;
        case 4:
          ((o = Ke),
            (r = ra),
            (Ke = a.stateNode.containerInfo),
            (ra = !0),
            Vo(e, t, a),
            (Ke = o),
            (ra = r));
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          (Gr(2, a, t), ut || Gr(4, a, t), Vo(e, t, a));
          break;
        case 1:
          (ut ||
            (go(a, t),
            (o = a.stateNode),
            typeof o.componentWillUnmount == "function" && Gb(a, t, o)),
            Vo(e, t, a));
          break;
        case 21:
          Vo(e, t, a);
          break;
        case 22:
          ((ut = (o = ut) || a.memoizedState !== null), Vo(e, t, a), (ut = o));
          break;
        default:
          Vo(e, t, a);
      }
    }
    function Yb(e, t) {
      if (
        t.memoizedState === null &&
        ((e = t.alternate), e !== null && ((e = e.memoizedState), e !== null))
      ) {
        e = e.dehydrated;
        try {
          Si(e);
        } catch (a) {
          De(t, t.return, a);
        }
      }
    }
    function Qb(e, t) {
      if (
        t.memoizedState === null &&
        ((e = t.alternate),
        e !== null &&
          ((e = e.memoizedState),
          e !== null && ((e = e.dehydrated), e !== null)))
      )
        try {
          Si(e);
        } catch (a) {
          De(t, t.return, a);
        }
    }
    function lR(e) {
      switch (e.tag) {
        case 31:
        case 13:
        case 19:
          var t = e.stateNode;
          return (t === null && (t = e.stateNode = new A0()), t);
        case 22:
          return (
            (e = e.stateNode),
            (t = e._retryCache),
            t === null && (t = e._retryCache = new A0()),
            t
          );
        default:
          throw Error(k(435, e.tag));
      }
    }
    function wd(e, t) {
      var a = lR(e);
      t.forEach(function (o) {
        if (!a.has(o)) {
          a.add(o);
          var r = xR.bind(null, e, o);
          o.then(r, r);
        }
      });
    }
    function aa(e, t) {
      var a = t.deletions;
      if (a !== null)
        for (var o = 0; o < a.length; o++) {
          var r = a[o],
            s = e,
            n = t,
            i = n;
          e: for (; i !== null;) {
            switch (i.tag) {
              case 27:
                if (Xr(i.type)) {
                  ((Ke = i.stateNode), (ra = !1));
                  break e;
                }
                break;
              case 5:
                ((Ke = i.stateNode), (ra = !1));
                break e;
              case 3:
              case 4:
                ((Ke = i.stateNode.containerInfo), (ra = !0));
                break e;
            }
            i = i.return;
          }
          if (Ke === null) throw Error(k(160));
          (Zb(s, n, r),
            (Ke = null),
            (ra = !1),
            (s = r.alternate),
            s !== null && (s.return = null),
            (r.return = null));
        }
      if (t.subtreeFlags & 13886)
        for (t = t.child; t !== null;) (Jb(t, e), (t = t.sibling));
    }
    var eo = null;
    function Jb(e, t) {
      var a = e.alternate,
        o = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          (aa(t, e),
            oa(e),
            o & 4 && (Gr(3, e, e.return), wu(3, e), Gr(5, e, e.return)));
          break;
        case 1:
          (aa(t, e),
            oa(e),
            o & 512 && (ut || a === null || go(a, a.return)),
            o & 64 &&
              zo &&
              ((e = e.updateQueue),
              e !== null &&
                ((o = e.callbacks),
                o !== null &&
                  ((a = e.shared.hiddenCallbacks),
                  (e.shared.hiddenCallbacks = a === null ? o : a.concat(o))))));
          break;
        case 26:
          var r = eo;
          if (
            (aa(t, e),
            oa(e),
            o & 512 && (ut || a === null || go(a, a.return)),
            o & 4)
          ) {
            var s = a !== null ? a.memoizedState : null;
            if (((o = e.memoizedState), a === null))
              if (o === null)
                if (e.stateNode === null) {
                  e: {
                    ((o = e.type),
                      (a = e.memoizedProps),
                      (r = r.ownerDocument || r));
                    t: switch (o) {
                      case "title":
                        ((s = r.getElementsByTagName("title")[0]),
                          (!s ||
                            s[Cu] ||
                            s[Et] ||
                            s.namespaceURI === "http://www.w3.org/2000/svg" ||
                            s.hasAttribute("itemprop")) &&
                            ((s = r.createElement(o)),
                            r.head.insertBefore(
                              s,
                              r.querySelector("head > title"),
                            )),
                          Rt(s, o, a),
                          (s[Et] = e),
                          bt(s),
                          (o = s));
                        break e;
                      case "link":
                        var n = W0("link", "href", r).get(o + (a.href || ""));
                        if (n) {
                          for (var i = 0; i < n.length; i++)
                            if (
                              ((s = n[i]),
                              s.getAttribute("href") ===
                                (a.href == null || a.href === ""
                                  ? null
                                  : a.href) &&
                                s.getAttribute("rel") ===
                                  (a.rel == null ? null : a.rel) &&
                                s.getAttribute("title") ===
                                  (a.title == null ? null : a.title) &&
                                s.getAttribute("crossorigin") ===
                                  (a.crossOrigin == null
                                    ? null
                                    : a.crossOrigin))
                            ) {
                              n.splice(i, 1);
                              break t;
                            }
                        }
                        ((s = r.createElement(o)),
                          Rt(s, o, a),
                          r.head.appendChild(s));
                        break;
                      case "meta":
                        if (
                          (n = W0("meta", "content", r).get(
                            o + (a.content || ""),
                          ))
                        ) {
                          for (i = 0; i < n.length; i++)
                            if (
                              ((s = n[i]),
                              s.getAttribute("content") ===
                                (a.content == null ? null : "" + a.content) &&
                                s.getAttribute("name") ===
                                  (a.name == null ? null : a.name) &&
                                s.getAttribute("property") ===
                                  (a.property == null ? null : a.property) &&
                                s.getAttribute("http-equiv") ===
                                  (a.httpEquiv == null ? null : a.httpEquiv) &&
                                s.getAttribute("charset") ===
                                  (a.charSet == null ? null : a.charSet))
                            ) {
                              n.splice(i, 1);
                              break t;
                            }
                        }
                        ((s = r.createElement(o)),
                          Rt(s, o, a),
                          r.head.appendChild(s));
                        break;
                      default:
                        throw Error(k(468, o));
                    }
                    ((s[Et] = e), bt(s), (o = s));
                  }
                  e.stateNode = o;
                } else K0(r, e.type, e.stateNode);
              else e.stateNode = X0(r, o, e.memoizedProps);
            else
              s !== o
                ? (s === null
                    ? a.stateNode !== null &&
                      ((a = a.stateNode), a.parentNode.removeChild(a))
                    : s.count--,
                  o === null
                    ? K0(r, e.type, e.stateNode)
                    : X0(r, o, e.memoizedProps))
                : o === null &&
                  e.stateNode !== null &&
                  mg(e, e.memoizedProps, a.memoizedProps);
          }
          break;
        case 27:
          (aa(t, e),
            oa(e),
            o & 512 && (ut || a === null || go(a, a.return)),
            a !== null && o & 4 && mg(e, e.memoizedProps, a.memoizedProps));
          break;
        case 5:
          if (
            (aa(t, e),
            oa(e),
            o & 512 && (ut || a === null || go(a, a.return)),
            e.flags & 32)
          ) {
            r = e.stateNode;
            try {
              ci(r, "");
            } catch (y) {
              De(e, e.return, y);
            }
          }
          (o & 4 &&
            e.stateNode != null &&
            ((r = e.memoizedProps), mg(e, r, a !== null ? a.memoizedProps : r)),
            o & 1024 && (hg = !0));
          break;
        case 6:
          if ((aa(t, e), oa(e), o & 4)) {
            if (e.stateNode === null) throw Error(k(162));
            ((o = e.memoizedProps), (a = e.stateNode));
            try {
              a.nodeValue = o;
            } catch (y) {
              De(e, e.return, y);
            }
          }
          break;
        case 3:
          if (
            ((_d = null),
            (r = eo),
            (eo = xc(t.containerInfo)),
            aa(t, e),
            (eo = r),
            oa(e),
            o & 4 && a !== null && a.memoizedState.isDehydrated)
          )
            try {
              Si(t.containerInfo);
            } catch (y) {
              De(e, e.return, y);
            }
          hg && ((hg = !1), $b(e));
          break;
        case 4:
          ((o = eo),
            (eo = xc(e.stateNode.containerInfo)),
            aa(t, e),
            oa(e),
            (eo = o));
          break;
        case 12:
          (aa(t, e), oa(e));
          break;
        case 31:
          (aa(t, e),
            oa(e),
            o & 4 &&
              ((o = e.updateQueue),
              o !== null && ((e.updateQueue = null), wd(e, o))));
          break;
        case 13:
          (aa(t, e),
            oa(e),
            e.child.flags & 8192 &&
              (e.memoizedState !== null) !=
                (a !== null && a.memoizedState !== null) &&
              (Pc = ga()),
            o & 4 &&
              ((o = e.updateQueue),
              o !== null && ((e.updateQueue = null), wd(e, o))));
          break;
        case 22:
          r = e.memoizedState !== null;
          var l = a !== null && a.memoizedState !== null,
            u = zo,
            f = ut;
          if (
            ((zo = u || r),
            (ut = f || l),
            aa(t, e),
            (ut = f),
            (zo = u),
            oa(e),
            o & 8192)
          )
            e: for (
              t = e.stateNode,
                t._visibility = r ? t._visibility & -2 : t._visibility | 1,
                r && (a === null || l || zo || ut || ws(e)),
                a = null,
                t = e;
              ;
            ) {
              if (t.tag === 5 || t.tag === 26) {
                if (a === null) {
                  l = a = t;
                  try {
                    if (((s = l.stateNode), r))
                      ((n = s.style),
                        typeof n.setProperty == "function"
                          ? n.setProperty("display", "none", "important")
                          : (n.display = "none"));
                    else {
                      i = l.stateNode;
                      var c = l.memoizedProps.style,
                        d =
                          c != null && c.hasOwnProperty("display")
                            ? c.display
                            : null;
                      i.style.display =
                        d == null || typeof d == "boolean"
                          ? ""
                          : ("" + d).trim();
                    }
                  } catch (y) {
                    De(l, l.return, y);
                  }
                }
              } else if (t.tag === 6) {
                if (a === null) {
                  l = t;
                  try {
                    l.stateNode.nodeValue = r ? "" : l.memoizedProps;
                  } catch (y) {
                    De(l, l.return, y);
                  }
                }
              } else if (t.tag === 18) {
                if (a === null) {
                  l = t;
                  try {
                    var m = l.stateNode;
                    r ? z0(m, !0) : z0(l.stateNode, !1);
                  } catch (y) {
                    De(l, l.return, y);
                  }
                }
              } else if (
                ((t.tag !== 22 && t.tag !== 23) ||
                  t.memoizedState === null ||
                  t === e) &&
                t.child !== null
              ) {
                ((t.child.return = t), (t = t.child));
                continue;
              }
              if (t === e) break e;
              for (; t.sibling === null;) {
                if (t.return === null || t.return === e) break e;
                (a === t && (a = null), (t = t.return));
              }
              (a === t && (a = null),
                (t.sibling.return = t.return),
                (t = t.sibling));
            }
          o & 4 &&
            ((o = e.updateQueue),
            o !== null &&
              ((a = o.retryQueue),
              a !== null && ((o.retryQueue = null), wd(e, a))));
          break;
        case 19:
          (aa(t, e),
            oa(e),
            o & 4 &&
              ((o = e.updateQueue),
              o !== null && ((e.updateQueue = null), wd(e, o))));
          break;
        case 30:
          break;
        case 21:
          break;
        default:
          (aa(t, e), oa(e));
      }
    }
    function oa(e) {
      var t = e.flags;
      if (t & 2) {
        try {
          for (var a, o = e.return; o !== null;) {
            if (jb(o)) {
              a = o;
              break;
            }
            o = o.return;
          }
          if (a == null) throw Error(k(160));
          switch (a.tag) {
            case 27:
              var r = a.stateNode,
                s = pg(e);
              uc(e, s, r);
              break;
            case 5:
              var n = a.stateNode;
              a.flags & 32 && (ci(n, ""), (a.flags &= -33));
              var i = pg(e);
              uc(e, i, n);
              break;
            case 3:
            case 4:
              var l = a.stateNode.containerInfo,
                u = pg(e);
              ax(e, u, l);
              break;
            default:
              throw Error(k(161));
          }
        } catch (f) {
          De(e, e.return, f);
        }
        e.flags &= -3;
      }
      t & 4096 && (e.flags &= -4097);
    }
    function $b(e) {
      if (e.subtreeFlags & 1024)
        for (e = e.child; e !== null;) {
          var t = e;
          ($b(t),
            t.tag === 5 && t.flags & 1024 && t.stateNode.reset(),
            (e = e.sibling));
        }
    }
    function Uo(e, t) {
      if (t.subtreeFlags & 8772)
        for (t = t.child; t !== null;) (Wb(e, t.alternate, t), (t = t.sibling));
    }
    function ws(e) {
      for (e = e.child; e !== null;) {
        var t = e;
        switch (t.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            (Gr(4, t, t.return), ws(t));
            break;
          case 1:
            go(t, t.return);
            var a = t.stateNode;
            (typeof a.componentWillUnmount == "function" && Gb(t, t.return, a),
              ws(t));
            break;
          case 27:
            ou(t.stateNode);
          case 26:
          case 5:
            (go(t, t.return), ws(t));
            break;
          case 22:
            t.memoizedState === null && ws(t);
            break;
          case 30:
            ws(t);
            break;
          default:
            ws(t);
        }
        e = e.sibling;
      }
    }
    function No(e, t, a) {
      for (a = a && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null;) {
        var o = t.alternate,
          r = e,
          s = t,
          n = s.flags;
        switch (s.tag) {
          case 0:
          case 11:
          case 15:
            (No(r, s, a), wu(4, s));
            break;
          case 1:
            if (
              (No(r, s, a),
              (o = s),
              (r = o.stateNode),
              typeof r.componentDidMount == "function")
            )
              try {
                r.componentDidMount();
              } catch (u) {
                De(o, o.return, u);
              }
            if (((o = s), (r = o.updateQueue), r !== null)) {
              var i = o.stateNode;
              try {
                var l = r.shared.hiddenCallbacks;
                if (l !== null)
                  for (
                    r.shared.hiddenCallbacks = null, r = 0;
                    r < l.length;
                    r++
                  )
                    YI(l[r], i);
              } catch (u) {
                De(o, o.return, u);
              }
            }
            (a && n & 64 && Hb(s), $l(s, s.return));
            break;
          case 27:
            Xb(s);
          case 26:
          case 5:
            (No(r, s, a), a && o === null && n & 4 && _b(s), $l(s, s.return));
            break;
          case 12:
            No(r, s, a);
            break;
          case 31:
            (No(r, s, a), a && n & 4 && Yb(r, s));
            break;
          case 13:
            (No(r, s, a), a && n & 4 && Qb(r, s));
            break;
          case 22:
            (s.memoizedState === null && No(r, s, a), $l(s, s.return));
            break;
          case 30:
            break;
          default:
            No(r, s, a);
        }
        t = t.sibling;
      }
    }
    function ty(e, t) {
      var a = null;
      (e !== null &&
        e.memoizedState !== null &&
        e.memoizedState.cachePool !== null &&
        (a = e.memoizedState.cachePool.pool),
        (e = null),
        t.memoizedState !== null &&
          t.memoizedState.cachePool !== null &&
          (e = t.memoizedState.cachePool.pool),
        e !== a && (e != null && e.refCount++, a != null && bu(a)));
    }
    function ay(e, t) {
      ((e = null),
        t.alternate !== null && (e = t.alternate.memoizedState.cache),
        (t = t.memoizedState.cache),
        t !== e && (t.refCount++, e != null && bu(e)));
    }
    function $a(e, t, a, o) {
      if (t.subtreeFlags & 10256)
        for (t = t.child; t !== null;) (e1(e, t, a, o), (t = t.sibling));
    }
    function e1(e, t, a, o) {
      var r = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          ($a(e, t, a, o), r & 2048 && wu(9, t));
          break;
        case 1:
          $a(e, t, a, o);
          break;
        case 3:
          ($a(e, t, a, o),
            r & 2048 &&
              ((e = null),
              t.alternate !== null && (e = t.alternate.memoizedState.cache),
              (t = t.memoizedState.cache),
              t !== e && (t.refCount++, e != null && bu(e))));
          break;
        case 12:
          if (r & 2048) {
            ($a(e, t, a, o), (e = t.stateNode));
            try {
              var s = t.memoizedProps,
                n = s.id,
                i = s.onPostCommit;
              typeof i == "function" &&
                i(
                  n,
                  t.alternate === null ? "mount" : "update",
                  e.passiveEffectDuration,
                  -0,
                );
            } catch (l) {
              De(t, t.return, l);
            }
          } else $a(e, t, a, o);
          break;
        case 31:
          $a(e, t, a, o);
          break;
        case 13:
          $a(e, t, a, o);
          break;
        case 23:
          break;
        case 22:
          ((s = t.stateNode),
            (n = t.alternate),
            t.memoizedState !== null
              ? s._visibility & 2
                ? $a(e, t, a, o)
                : eu(e, t)
              : s._visibility & 2
                ? $a(e, t, a, o)
                : ((s._visibility |= 2),
                  Gn(e, t, a, o, (t.subtreeFlags & 10256) !== 0 || !1)),
            r & 2048 && ty(n, t));
          break;
        case 24:
          ($a(e, t, a, o), r & 2048 && ay(t.alternate, t));
          break;
        default:
          $a(e, t, a, o);
      }
    }
    function Gn(e, t, a, o, r) {
      for (
        r = r && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child;
        t !== null;
      ) {
        var s = e,
          n = t,
          i = a,
          l = o,
          u = n.flags;
        switch (n.tag) {
          case 0:
          case 11:
          case 15:
            (Gn(s, n, i, l, r), wu(8, n));
            break;
          case 23:
            break;
          case 22:
            var f = n.stateNode;
            (n.memoizedState !== null
              ? f._visibility & 2
                ? Gn(s, n, i, l, r)
                : eu(s, n)
              : ((f._visibility |= 2), Gn(s, n, i, l, r)),
              r && u & 2048 && ty(n.alternate, n));
            break;
          case 24:
            (Gn(s, n, i, l, r), r && u & 2048 && ay(n.alternate, n));
            break;
          default:
            Gn(s, n, i, l, r);
        }
        t = t.sibling;
      }
    }
    function eu(e, t) {
      if (t.subtreeFlags & 10256)
        for (t = t.child; t !== null;) {
          var a = e,
            o = t,
            r = o.flags;
          switch (o.tag) {
            case 22:
              (eu(a, o), r & 2048 && ty(o.alternate, o));
              break;
            case 24:
              (eu(a, o), r & 2048 && ay(o.alternate, o));
              break;
            default:
              eu(a, o);
          }
          t = t.sibling;
        }
    }
    var _l = 8192;
    function Hn(e, t, a) {
      if (e.subtreeFlags & _l)
        for (e = e.child; e !== null;) (t1(e, t, a), (e = e.sibling));
    }
    function t1(e, t, a) {
      switch (e.tag) {
        case 26:
          (Hn(e, t, a),
            e.flags & _l &&
              e.memoizedState !== null &&
              XR(a, eo, e.memoizedState, e.memoizedProps));
          break;
        case 5:
          Hn(e, t, a);
          break;
        case 3:
        case 4:
          var o = eo;
          ((eo = xc(e.stateNode.containerInfo)), Hn(e, t, a), (eo = o));
          break;
        case 22:
          e.memoizedState === null &&
            ((o = e.alternate),
            o !== null && o.memoizedState !== null
              ? ((o = _l), (_l = 16777216), Hn(e, t, a), (_l = o))
              : Hn(e, t, a));
          break;
        default:
          Hn(e, t, a);
      }
    }
    function a1(e) {
      var t = e.alternate;
      if (t !== null && ((e = t.child), e !== null)) {
        t.child = null;
        do ((t = e.sibling), (e.sibling = null), (e = t));
        while (e !== null);
      }
    }
    function Vl(e) {
      var t = e.deletions;
      if ((e.flags & 16) !== 0) {
        if (t !== null)
          for (var a = 0; a < t.length; a++) {
            var o = t[a];
            ((It = o), r1(o, e));
          }
        a1(e);
      }
      if (e.subtreeFlags & 10256)
        for (e = e.child; e !== null;) (o1(e), (e = e.sibling));
    }
    function o1(e) {
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          (Vl(e), e.flags & 2048 && Gr(9, e, e.return));
          break;
        case 3:
          Vl(e);
          break;
        case 12:
          Vl(e);
          break;
        case 22:
          var t = e.stateNode;
          e.memoizedState !== null &&
          t._visibility & 2 &&
          (e.return === null || e.return.tag !== 13)
            ? ((t._visibility &= -3), Hd(e))
            : Vl(e);
          break;
        default:
          Vl(e);
      }
    }
    function Hd(e) {
      var t = e.deletions;
      if ((e.flags & 16) !== 0) {
        if (t !== null)
          for (var a = 0; a < t.length; a++) {
            var o = t[a];
            ((It = o), r1(o, e));
          }
        a1(e);
      }
      for (e = e.child; e !== null;) {
        switch (((t = e), t.tag)) {
          case 0:
          case 11:
          case 15:
            (Gr(8, t, t.return), Hd(t));
            break;
          case 22:
            ((a = t.stateNode),
              a._visibility & 2 && ((a._visibility &= -3), Hd(t)));
            break;
          default:
            Hd(t);
        }
        e = e.sibling;
      }
    }
    function r1(e, t) {
      for (; It !== null;) {
        var a = It;
        switch (a.tag) {
          case 0:
          case 11:
          case 15:
            Gr(8, a, t);
            break;
          case 23:
          case 22:
            if (
              a.memoizedState !== null &&
              a.memoizedState.cachePool !== null
            ) {
              var o = a.memoizedState.cachePool.pool;
              o != null && o.refCount++;
            }
            break;
          case 24:
            bu(a.memoizedState.cache);
        }
        if (((o = a.child), o !== null)) ((o.return = a), (It = o));
        else
          e: for (a = e; It !== null;) {
            o = It;
            var r = o.sibling,
              s = o.return;
            if ((Kb(o), o === a)) {
              It = null;
              break e;
            }
            if (r !== null) {
              ((r.return = s), (It = r));
              break e;
            }
            It = s;
          }
      }
    }
    var uR = {
        getCacheForType: function (e) {
          var t = Pt(ft),
            a = t.data.get(e);
          return (a === void 0 && ((a = e()), t.data.set(e, a)), a);
        },
        cacheSignal: function () {
          return Pt(ft).controller.signal;
        },
      },
      fR = typeof WeakMap == "function" ? WeakMap : Map,
      Ce = 0,
      qe = null,
      he = null,
      ye = 0,
      Me = 0,
      ca = null,
      Dr = !1,
      Ai = !1,
      oy = !1,
      Jo = 0,
      et = 0,
      _r = 0,
      Es = 0,
      ry = 0,
      ha = 0,
      gi = 0,
      tu = null,
      sa = null,
      ox = !1,
      Pc = 0,
      s1 = 0,
      fc = 1 / 0,
      dc = null,
      Or = null,
      ht = 0,
      Vr = null,
      xi = null,
      Wo = 0,
      rx = 0,
      sx = null,
      n1 = null,
      au = 0,
      nx = null;
    function La() {
      return (Ce & 2) !== 0 && ye !== 0
        ? ye & -ye
        : te.T !== null
          ? ny()
          : hI();
    }
    function i1() {
      if (ha === 0)
        if ((ye & 536870912) === 0 || Se) {
          var e = gd;
          ((gd <<= 1), (gd & 3932160) === 0 && (gd = 262144), (ha = e));
        } else ha = 536870912;
      return ((e = va.current), e !== null && (e.flags |= 32), ha);
    }
    function na(e, t, a) {
      (((e === qe && (Me === 2 || Me === 9)) ||
        e.cancelPendingCommit !== null) &&
        (yi(e, 0), kr(e, ye, ha, !1)),
        vu(e, a),
        ((Ce & 2) === 0 || e !== qe) &&
          (e === qe &&
            ((Ce & 2) === 0 && (Es |= a), et === 4 && kr(e, ye, ha, !1)),
          Lo(e)));
    }
    function l1(e, t, a) {
      if ((Ce & 6) !== 0) throw Error(k(327));
      var o = (!a && (t & 127) === 0 && (t & e.expiredLanes) === 0) || Su(e, t),
        r = o ? mR(e, t) : gg(e, t, !0),
        s = o;
      do {
        if (r === 0) {
          Ai && !o && kr(e, t, 0, !1);
          break;
        } else {
          if (((a = e.current.alternate), s && !dR(a))) {
            ((r = gg(e, t, !1)), (s = !1));
            continue;
          }
          if (r === 2) {
            if (((s = t), e.errorRecoveryDisabledLanes & s)) var n = 0;
            else
              ((n = e.pendingLanes & -536870913),
                (n = n !== 0 ? n : n & 536870912 ? 536870912 : 0));
            if (n !== 0) {
              t = n;
              e: {
                var i = e;
                r = tu;
                var l = i.current.memoizedState.isDehydrated;
                if (
                  (l && (yi(i, n).flags |= 256), (n = gg(i, n, !1)), n !== 2)
                ) {
                  if (oy && !l) {
                    ((i.errorRecoveryDisabledLanes |= s), (Es |= s), (r = 4));
                    break e;
                  }
                  ((s = sa),
                    (sa = r),
                    s !== null &&
                      (sa === null ? (sa = s) : sa.push.apply(sa, s)));
                }
                r = n;
              }
              if (((s = !1), r !== 2)) continue;
            }
          }
          if (r === 1) {
            (yi(e, 0), kr(e, t, 0, !0));
            break;
          }
          e: {
            switch (((o = e), (s = r), s)) {
              case 0:
              case 1:
                throw Error(k(345));
              case 4:
                if ((t & 4194048) !== t) break;
              case 6:
                kr(o, t, ha, !Dr);
                break e;
              case 2:
                sa = null;
                break;
              case 3:
              case 5:
                break;
              default:
                throw Error(k(329));
            }
            if ((t & 62914560) === t && ((r = Pc + 300 - ga()), 10 < r)) {
              if ((kr(o, t, ha, !Dr), Cc(o, 0, !0) !== 0)) break e;
              ((Wo = t),
                (o.timeoutHandle = M1(
                  w0.bind(
                    null,
                    o,
                    a,
                    sa,
                    dc,
                    ox,
                    t,
                    ha,
                    Es,
                    gi,
                    Dr,
                    s,
                    "Throttled",
                    -0,
                    0,
                  ),
                  r,
                )));
              break e;
            }
            w0(o, a, sa, dc, ox, t, ha, Es, gi, Dr, s, null, -0, 0);
          }
        }
        break;
      } while (!0);
      Lo(e);
    }
    function w0(e, t, a, o, r, s, n, i, l, u, f, c, d, m) {
      if (
        ((e.timeoutHandle = -1),
        (c = t.subtreeFlags),
        c & 8192 || (c & 16785408) === 16785408)
      ) {
        ((c = {
          stylesheets: null,
          count: 0,
          imgCount: 0,
          imgBytes: 0,
          suspenseyImages: [],
          waitingForImages: !0,
          waitingForViewTransition: !1,
          unsuspend: Go,
        }),
          t1(t, s, c));
        var y =
          (s & 62914560) === s
            ? Pc - ga()
            : (s & 4194048) === s
              ? s1 - ga()
              : 0;
        if (((y = WR(c, y)), y !== null)) {
          ((Wo = s),
            (e.cancelPendingCommit = y(
              M0.bind(null, e, t, s, a, o, r, n, i, l, f, c, null, d, m),
            )),
            kr(e, s, n, !u));
          return;
        }
      }
      M0(e, t, s, a, o, r, n, i, l);
    }
    function dR(e) {
      for (var t = e; ;) {
        var a = t.tag;
        if (
          (a === 0 || a === 11 || a === 15) &&
          t.flags & 16384 &&
          ((a = t.updateQueue), a !== null && ((a = a.stores), a !== null))
        )
          for (var o = 0; o < a.length; o++) {
            var r = a[o],
              s = r.getSnapshot;
            r = r.value;
            try {
              if (!Sa(s(), r)) return !1;
            } catch {
              return !1;
            }
          }
        if (((a = t.child), t.subtreeFlags & 16384 && a !== null))
          ((a.return = t), (t = a));
        else {
          if (t === e) break;
          for (; t.sibling === null;) {
            if (t.return === null || t.return === e) return !0;
            t = t.return;
          }
          ((t.sibling.return = t.return), (t = t.sibling));
        }
      }
      return !0;
    }
    function kr(e, t, a, o) {
      ((t &= ~ry),
        (t &= ~Es),
        (e.suspendedLanes |= t),
        (e.pingedLanes &= ~t),
        o && (e.warmLanes |= t),
        (o = e.expirationTimes));
      for (var r = t; 0 < r;) {
        var s = 31 - ya(r),
          n = 1 << s;
        ((o[s] = -1), (r &= ~n));
      }
      a !== 0 && cI(e, a, t);
    }
    function Rc() {
      return (Ce & 6) === 0 ? (Tu(0, !1), !1) : !0;
    }
    function sy() {
      if (he !== null) {
        if (Me === 0) var e = he.return;
        else
          ((e = he), (_o = zs = null), _x(e), (ii = null), (fu = 0), (e = he));
        for (; e !== null;) (zb(e.alternate, e), (e = e.return));
        he = null;
      }
    }
    function yi(e, t) {
      var a = e.timeoutHandle;
      (a !== -1 && ((e.timeoutHandle = -1), DR(a)),
        (a = e.cancelPendingCommit),
        a !== null && ((e.cancelPendingCommit = null), a()),
        (Wo = 0),
        sy(),
        (qe = e),
        (he = a = jo(e.current, null)),
        (ye = t),
        (Me = 0),
        (ca = null),
        (Dr = !1),
        (Ai = Su(e, t)),
        (oy = !1),
        (gi = ha = ry = Es = _r = et = 0),
        (sa = tu = null),
        (ox = !1),
        (t & 8) !== 0 && (t |= t & 32));
      var o = e.entangledLanes;
      if (o !== 0)
        for (e = e.entanglements, o &= t; 0 < o;) {
          var r = 31 - ya(o),
            s = 1 << r;
          ((t |= e[r]), (o &= ~s));
        }
      return ((Jo = t), wc(), a);
    }
    function u1(e, t) {
      ((le = null),
        (te.H = cu),
        t === bi || t === Mc
          ? ((t = r0()), (Me = 3))
          : t === Vx
            ? ((t = r0()), (Me = 4))
            : (Me =
                t === $x
                  ? 8
                  : t !== null &&
                      typeof t == "object" &&
                      typeof t.then == "function"
                    ? 6
                    : 1),
        (ca = t),
        he === null && ((et = 1), ic(e, Ua(t, e.current))));
    }
    function f1() {
      var e = va.current;
      return e === null
        ? !0
        : (ye & 4194048) === ye
          ? Fa === null
          : (ye & 62914560) === ye || (ye & 536870912) !== 0
            ? e === Fa
            : !1;
    }
    function d1() {
      var e = te.H;
      return ((te.H = cu), e === null ? cu : e);
    }
    function c1() {
      var e = te.A;
      return ((te.A = uR), e);
    }
    function cc() {
      ((et = 4),
        Dr || ((ye & 4194048) !== ye && va.current !== null) || (Ai = !0),
        ((_r & 134217727) === 0 && (Es & 134217727) === 0) ||
          qe === null ||
          kr(qe, ye, ha, !1));
    }
    function gg(e, t, a) {
      var o = Ce;
      Ce |= 2;
      var r = d1(),
        s = c1();
      ((qe !== e || ye !== t) && ((dc = null), yi(e, t)), (t = !1));
      var n = et;
      e: do
        try {
          if (Me !== 0 && he !== null) {
            var i = he,
              l = ca;
            switch (Me) {
              case 8:
                (sy(), (n = 6));
                break e;
              case 3:
              case 2:
              case 9:
              case 6:
                va.current === null && (t = !0);
                var u = Me;
                if (((Me = 0), (ca = null), ai(e, i, l, u), a && Ai)) {
                  n = 0;
                  break e;
                }
                break;
              default:
                ((u = Me), (Me = 0), (ca = null), ai(e, i, l, u));
            }
          }
          (cR(), (n = et));
          break;
        } catch (f) {
          u1(e, f);
        }
      while (!0);
      return (
        t && e.shellSuspendCounter++,
        (_o = zs = null),
        (Ce = o),
        (te.H = r),
        (te.A = s),
        he === null && ((qe = null), (ye = 0), wc()),
        n
      );
    }
    function cR() {
      for (; he !== null;) m1(he);
    }
    function mR(e, t) {
      var a = Ce;
      Ce |= 2;
      var o = d1(),
        r = c1();
      qe !== e || ye !== t
        ? ((dc = null), (fc = ga() + 500), yi(e, t))
        : (Ai = Su(e, t));
      e: do
        try {
          if (Me !== 0 && he !== null) {
            t = he;
            var s = ca;
            t: switch (Me) {
              case 1:
                ((Me = 0), (ca = null), ai(e, t, s, 1));
                break;
              case 2:
              case 9:
                if (o0(s)) {
                  ((Me = 0), (ca = null), T0(t));
                  break;
                }
                ((t = function () {
                  ((Me !== 2 && Me !== 9) || qe !== e || (Me = 7), Lo(e));
                }),
                  s.then(t, t));
                break e;
              case 3:
                Me = 7;
                break e;
              case 4:
                Me = 5;
                break e;
              case 7:
                o0(s)
                  ? ((Me = 0), (ca = null), T0(t))
                  : ((Me = 0), (ca = null), ai(e, t, s, 7));
                break;
              case 5:
                var n = null;
                switch (he.tag) {
                  case 26:
                    n = he.memoizedState;
                  case 5:
                  case 27:
                    var i = he;
                    if (n ? P1(n) : i.stateNode.complete) {
                      ((Me = 0), (ca = null));
                      var l = i.sibling;
                      if (l !== null) he = l;
                      else {
                        var u = i.return;
                        u !== null ? ((he = u), qc(u)) : (he = null);
                      }
                      break t;
                    }
                }
                ((Me = 0), (ca = null), ai(e, t, s, 5));
                break;
              case 6:
                ((Me = 0), (ca = null), ai(e, t, s, 6));
                break;
              case 8:
                (sy(), (et = 6));
                break e;
              default:
                throw Error(k(462));
            }
          }
          pR();
          break;
        } catch (f) {
          u1(e, f);
        }
      while (!0);
      return (
        (_o = zs = null),
        (te.H = o),
        (te.A = r),
        (Ce = a),
        he !== null ? 0 : ((qe = null), (ye = 0), wc(), et)
      );
    }
    function pR() {
      for (; he !== null && !VB();) m1(he);
    }
    function m1(e) {
      var t = Fb(e.alternate, e, Jo);
      ((e.memoizedProps = e.pendingProps), t === null ? qc(e) : (he = t));
    }
    function T0(e) {
      var t = e,
        a = t.alternate;
      switch (t.tag) {
        case 15:
        case 0:
          t = S0(a, t, t.pendingProps, t.type, void 0, ye);
          break;
        case 11:
          t = S0(a, t, t.pendingProps, t.type.render, t.ref, ye);
          break;
        case 5:
          _x(t);
        default:
          (zb(a, t), (t = he = zI(t, Jo)), (t = Fb(a, t, Jo)));
      }
      ((e.memoizedProps = e.pendingProps), t === null ? qc(e) : (he = t));
    }
    function ai(e, t, a, o) {
      ((_o = zs = null), _x(t), (ii = null), (fu = 0));
      var r = t.return;
      try {
        if (aR(e, r, t, a, ye)) {
          ((et = 1), ic(e, Ua(a, e.current)), (he = null));
          return;
        }
      } catch (s) {
        if (r !== null) throw ((he = r), s);
        ((et = 1), ic(e, Ua(a, e.current)), (he = null));
        return;
      }
      t.flags & 32768
        ? (Se || o === 1
            ? (e = !0)
            : Ai || (ye & 536870912) !== 0
              ? (e = !1)
              : ((Dr = e = !0),
                (o === 2 || o === 9 || o === 3 || o === 6) &&
                  ((o = va.current),
                  o !== null && o.tag === 13 && (o.flags |= 16384))),
          p1(t, e))
        : qc(t);
    }
    function qc(e) {
      var t = e;
      do {
        if ((t.flags & 32768) !== 0) {
          p1(t, Dr);
          return;
        }
        e = t.return;
        var a = sR(t.alternate, t, Jo);
        if (a !== null) {
          he = a;
          return;
        }
        if (((t = t.sibling), t !== null)) {
          he = t;
          return;
        }
        he = t = e;
      } while (t !== null);
      et === 0 && (et = 5);
    }
    function p1(e, t) {
      do {
        var a = nR(e.alternate, e);
        if (a !== null) {
          ((a.flags &= 32767), (he = a));
          return;
        }
        if (
          ((a = e.return),
          a !== null &&
            ((a.flags |= 32768), (a.subtreeFlags = 0), (a.deletions = null)),
          !t && ((e = e.sibling), e !== null))
        ) {
          he = e;
          return;
        }
        he = e = a;
      } while (e !== null);
      ((et = 6), (he = null));
    }
    function M0(e, t, a, o, r, s, n, i, l) {
      e.cancelPendingCommit = null;
      do Oc();
      while (ht !== 0);
      if ((Ce & 6) !== 0) throw Error(k(327));
      if (t !== null) {
        if (t === e.current) throw Error(k(177));
        if (
          ((s = t.lanes | t.childLanes),
          (s |= kx),
          WB(e, a, s, n, i, l),
          e === qe && ((he = qe = null), (ye = 0)),
          (xi = t),
          (Vr = e),
          (Wo = a),
          (rx = s),
          (sx = r),
          (n1 = o),
          (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0
            ? ((e.callbackNode = null),
              (e.callbackPriority = 0),
              yR(Yd, function () {
                return (L1(), null);
              }))
            : ((e.callbackNode = null), (e.callbackPriority = 0)),
          (o = (t.flags & 13878) !== 0),
          (t.subtreeFlags & 13878) !== 0 || o)
        ) {
          ((o = te.T),
            (te.T = null),
            (r = Ie.p),
            (Ie.p = 2),
            (n = Ce),
            (Ce |= 4));
          try {
            iR(e, t, a);
          } finally {
            ((Ce = n), (Ie.p = r), (te.T = o));
          }
        }
        ((ht = 1), h1(), g1(), x1());
      }
    }
    function h1() {
      if (ht === 1) {
        ht = 0;
        var e = Vr,
          t = xi,
          a = (t.flags & 13878) !== 0;
        if ((t.subtreeFlags & 13878) !== 0 || a) {
          ((a = te.T), (te.T = null));
          var o = Ie.p;
          Ie.p = 2;
          var r = Ce;
          Ce |= 4;
          try {
            Jb(t, e);
            var s = fx,
              n = PI(e.containerInfo),
              i = s.focusedElem,
              l = s.selectionRange;
            if (
              n !== i &&
              i &&
              i.ownerDocument &&
              BI(i.ownerDocument.documentElement, i)
            ) {
              if (l !== null && Dx(i)) {
                var u = l.start,
                  f = l.end;
                if ((f === void 0 && (f = u), "selectionStart" in i))
                  ((i.selectionStart = u),
                    (i.selectionEnd = Math.min(f, i.value.length)));
                else {
                  var c = i.ownerDocument || document,
                    d = (c && c.defaultView) || window;
                  if (d.getSelection) {
                    var m = d.getSelection(),
                      y = i.textContent.length,
                      g = Math.min(l.start, y),
                      L = l.end === void 0 ? g : Math.min(l.end, y);
                    !m.extend && g > L && ((n = L), (L = g), (g = n));
                    var h = YC(i, g),
                      p = YC(i, L);
                    if (
                      h &&
                      p &&
                      (m.rangeCount !== 1 ||
                        m.anchorNode !== h.node ||
                        m.anchorOffset !== h.offset ||
                        m.focusNode !== p.node ||
                        m.focusOffset !== p.offset)
                    ) {
                      var x = c.createRange();
                      (x.setStart(h.node, h.offset),
                        m.removeAllRanges(),
                        g > L
                          ? (m.addRange(x), m.extend(p.node, p.offset))
                          : (x.setEnd(p.node, p.offset), m.addRange(x)));
                    }
                  }
                }
              }
              for (c = [], m = i; (m = m.parentNode);)
                m.nodeType === 1 &&
                  c.push({ element: m, left: m.scrollLeft, top: m.scrollTop });
              for (
                typeof i.focus == "function" && i.focus(), i = 0;
                i < c.length;
                i++
              ) {
                var v = c[i];
                ((v.element.scrollLeft = v.left),
                  (v.element.scrollTop = v.top));
              }
            }
            ((Sc = !!ux), (fx = ux = null));
          } finally {
            ((Ce = r), (Ie.p = o), (te.T = a));
          }
        }
        ((e.current = t), (ht = 2));
      }
    }
    function g1() {
      if (ht === 2) {
        ht = 0;
        var e = Vr,
          t = xi,
          a = (t.flags & 8772) !== 0;
        if ((t.subtreeFlags & 8772) !== 0 || a) {
          ((a = te.T), (te.T = null));
          var o = Ie.p;
          Ie.p = 2;
          var r = Ce;
          Ce |= 4;
          try {
            Wb(e, t.alternate, t);
          } finally {
            ((Ce = r), (Ie.p = o), (te.T = a));
          }
        }
        ht = 3;
      }
    }
    function x1() {
      if (ht === 4 || ht === 3) {
        ((ht = 0), UB());
        var e = Vr,
          t = xi,
          a = Wo,
          o = n1;
        (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0
          ? (ht = 5)
          : ((ht = 0), (xi = Vr = null), y1(e, e.pendingLanes));
        var r = e.pendingLanes;
        if (
          (r === 0 && (Or = null),
          Cx(a),
          (t = t.stateNode),
          xa && typeof xa.onCommitFiberRoot == "function")
        )
          try {
            xa.onCommitFiberRoot(
              Lu,
              t,
              void 0,
              (t.current.flags & 128) === 128,
            );
          } catch {}
        if (o !== null) {
          ((t = te.T), (r = Ie.p), (Ie.p = 2), (te.T = null));
          try {
            for (var s = e.onRecoverableError, n = 0; n < o.length; n++) {
              var i = o[n];
              s(i.value, { componentStack: i.stack });
            }
          } finally {
            ((te.T = t), (Ie.p = r));
          }
        }
        ((Wo & 3) !== 0 && Oc(),
          Lo(e),
          (r = e.pendingLanes),
          (a & 261930) !== 0 && (r & 42) !== 0
            ? e === nx
              ? au++
              : ((au = 0), (nx = e))
            : (au = 0),
          Tu(0, !1));
      }
    }
    function y1(e, t) {
      (e.pooledCacheLanes &= t) === 0 &&
        ((t = e.pooledCache), t != null && ((e.pooledCache = null), bu(t)));
    }
    function Oc() {
      return (h1(), g1(), x1(), L1());
    }
    function L1() {
      if (ht !== 5) return !1;
      var e = Vr,
        t = rx;
      rx = 0;
      var a = Cx(Wo),
        o = te.T,
        r = Ie.p;
      try {
        ((Ie.p = 32 > a ? 32 : a), (te.T = null), (a = sx), (sx = null));
        var s = Vr,
          n = Wo;
        if (((ht = 0), (xi = Vr = null), (Wo = 0), (Ce & 6) !== 0))
          throw Error(k(331));
        var i = Ce;
        if (
          ((Ce |= 4),
          o1(s.current),
          e1(s, s.current, n, a),
          (Ce = i),
          Tu(0, !1),
          xa && typeof xa.onPostCommitFiberRoot == "function")
        )
          try {
            xa.onPostCommitFiberRoot(Lu, s);
          } catch {}
        return !0;
      } finally {
        ((Ie.p = r), (te.T = o), y1(e, t));
      }
    }
    function D0(e, t, a) {
      ((t = Ua(a, t)),
        (t = $g(e.stateNode, t, 2)),
        (e = qr(e, t, 2)),
        e !== null && (vu(e, 2), Lo(e)));
    }
    function De(e, t, a) {
      if (e.tag === 3) D0(e, e, a);
      else
        for (; t !== null;) {
          if (t.tag === 3) {
            D0(t, e, a);
            break;
          } else if (t.tag === 1) {
            var o = t.stateNode;
            if (
              typeof t.type.getDerivedStateFromError == "function" ||
              (typeof o.componentDidCatch == "function" &&
                (Or === null || !Or.has(o)))
            ) {
              ((e = Ua(a, e)),
                (a = Rb(2)),
                (o = qr(t, a, 2)),
                o !== null && (qb(a, o, t, e), vu(o, 2), Lo(o)));
              break;
            }
          }
          t = t.return;
        }
    }
    function xg(e, t, a) {
      var o = e.pingCache;
      if (o === null) {
        o = e.pingCache = new fR();
        var r = new Set();
        o.set(t, r);
      } else ((r = o.get(t)), r === void 0 && ((r = new Set()), o.set(t, r)));
      r.has(a) ||
        ((oy = !0), r.add(a), (e = hR.bind(null, e, t, a)), t.then(e, e));
    }
    function hR(e, t, a) {
      var o = e.pingCache;
      (o !== null && o.delete(t),
        (e.pingedLanes |= e.suspendedLanes & a),
        (e.warmLanes &= ~a),
        qe === e &&
          (ye & a) === a &&
          (et === 4 || (et === 3 && (ye & 62914560) === ye && 300 > ga() - Pc)
            ? (Ce & 2) === 0 && yi(e, 0)
            : (ry |= a),
          gi === ye && (gi = 0)),
        Lo(e));
    }
    function S1(e, t) {
      (t === 0 && (t = dI()), (e = Fs(e, t)), e !== null && (vu(e, t), Lo(e)));
    }
    function gR(e) {
      var t = e.memoizedState,
        a = 0;
      (t !== null && (a = t.retryLane), S1(e, a));
    }
    function xR(e, t) {
      var a = 0;
      switch (e.tag) {
        case 31:
        case 13:
          var o = e.stateNode,
            r = e.memoizedState;
          r !== null && (a = r.retryLane);
          break;
        case 19:
          o = e.stateNode;
          break;
        case 22:
          o = e.stateNode._retryCache;
          break;
        default:
          throw Error(k(314));
      }
      (o !== null && o.delete(t), S1(e, a));
    }
    function yR(e, t) {
      return Sx(e, t);
    }
    var mc = null,
      _n = null,
      ix = !1,
      pc = !1,
      yg = !1,
      Er = 0;
    function Lo(e) {
      (e !== _n &&
        e.next === null &&
        (_n === null ? (mc = _n = e) : (_n = _n.next = e)),
        (pc = !0),
        ix || ((ix = !0), SR()));
    }
    function Tu(e, t) {
      if (!yg && pc) {
        yg = !0;
        do
          for (var a = !1, o = mc; o !== null;) {
            if (!t)
              if (e !== 0) {
                var r = o.pendingLanes;
                if (r === 0) var s = 0;
                else {
                  var n = o.suspendedLanes,
                    i = o.pingedLanes;
                  ((s = (1 << (31 - ya(42 | e) + 1)) - 1),
                    (s &= r & ~(n & ~i)),
                    (s = s & 201326741 ? (s & 201326741) | 1 : s ? s | 2 : 0));
                }
                s !== 0 && ((a = !0), k0(o, s));
              } else
                ((s = ye),
                  (s = Cc(
                    o,
                    o === qe ? s : 0,
                    o.cancelPendingCommit !== null || o.timeoutHandle !== -1,
                  )),
                  (s & 3) === 0 || Su(o, s) || ((a = !0), k0(o, s)));
            o = o.next;
          }
        while (a);
        yg = !1;
      }
    }
    function LR() {
      v1();
    }
    function v1() {
      pc = ix = !1;
      var e = 0;
      Er !== 0 && MR() && (e = Er);
      for (var t = ga(), a = null, o = mc; o !== null;) {
        var r = o.next,
          s = C1(o, t);
        (s === 0
          ? ((o.next = null),
            a === null ? (mc = r) : (a.next = r),
            r === null && (_n = a))
          : ((a = o), (e !== 0 || (s & 3) !== 0) && (pc = !0)),
          (o = r));
      }
      ((ht !== 0 && ht !== 5) || Tu(e, !1), Er !== 0 && (Er = 0));
    }
    function C1(e, t) {
      for (
        var a = e.suspendedLanes,
          o = e.pingedLanes,
          r = e.expirationTimes,
          s = e.pendingLanes & -62914561;
        0 < s;
      ) {
        var n = 31 - ya(s),
          i = 1 << n,
          l = r[n];
        (l === -1
          ? ((i & a) === 0 || (i & o) !== 0) && (r[n] = XB(i, t))
          : l <= t && (e.expiredLanes |= i),
          (s &= ~i));
      }
      if (
        ((t = qe),
        (a = ye),
        (a = Cc(
          e,
          e === t ? a : 0,
          e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
        )),
        (o = e.callbackNode),
        a === 0 ||
          (e === t && (Me === 2 || Me === 9)) ||
          e.cancelPendingCommit !== null)
      )
        return (
          o !== null && o !== null && Wh(o),
          (e.callbackNode = null),
          (e.callbackPriority = 0)
        );
      if ((a & 3) === 0 || Su(e, a)) {
        if (((t = a & -a), t === e.callbackPriority)) return t;
        switch ((o !== null && Wh(o), Cx(a))) {
          case 2:
          case 8:
            a = uI;
            break;
          case 32:
            a = Yd;
            break;
          case 268435456:
            a = fI;
            break;
          default:
            a = Yd;
        }
        return (
          (o = I1.bind(null, e)),
          (a = Sx(a, o)),
          (e.callbackPriority = t),
          (e.callbackNode = a),
          t
        );
      }
      return (
        o !== null && o !== null && Wh(o),
        (e.callbackPriority = 2),
        (e.callbackNode = null),
        2
      );
    }
    function I1(e, t) {
      if (ht !== 0 && ht !== 5)
        return ((e.callbackNode = null), (e.callbackPriority = 0), null);
      var a = e.callbackNode;
      if (Oc() && e.callbackNode !== a) return null;
      var o = ye;
      return (
        (o = Cc(
          e,
          e === qe ? o : 0,
          e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
        )),
        o === 0
          ? null
          : (l1(e, o, t),
            C1(e, ga()),
            e.callbackNode != null && e.callbackNode === a
              ? I1.bind(null, e)
              : null)
      );
    }
    function k0(e, t) {
      if (Oc()) return null;
      l1(e, t, !0);
    }
    function SR() {
      kR(function () {
        (Ce & 6) !== 0 ? Sx(lI, LR) : v1();
      });
    }
    function ny() {
      if (Er === 0) {
        var e = mi;
        (e === 0 && ((e = hd), (hd <<= 1), (hd & 261888) === 0 && (hd = 256)),
          (Er = e));
      }
      return Er;
    }
    function E0(e) {
      return e == null || typeof e == "symbol" || typeof e == "boolean"
        ? null
        : typeof e == "function"
          ? e
          : Pd("" + e);
    }
    function B0(e, t) {
      var a = t.ownerDocument.createElement("input");
      return (
        (a.name = t.name),
        (a.value = t.value),
        e.id && a.setAttribute("form", e.id),
        t.parentNode.insertBefore(a, t),
        (e = new FormData(e)),
        a.parentNode.removeChild(a),
        e
      );
    }
    function vR(e, t, a, o, r) {
      if (t === "submit" && a && a.stateNode === r) {
        var s = E0((r[ia] || null).action),
          n = o.submitter;
        n &&
          ((t = (t = n[ia] || null)
            ? E0(t.formAction)
            : n.getAttribute("formAction")),
          t !== null && ((s = t), (n = null)));
        var i = new Ic("action", "action", null, o, r);
        e.push({
          event: i,
          listeners: [
            {
              instance: null,
              listener: function () {
                if (o.defaultPrevented) {
                  if (Er !== 0) {
                    var l = n ? B0(r, n) : new FormData(r);
                    Qg(
                      a,
                      { pending: !0, data: l, method: r.method, action: s },
                      null,
                      l,
                    );
                  }
                } else
                  typeof s == "function" &&
                    (i.preventDefault(),
                    (l = n ? B0(r, n) : new FormData(r)),
                    Qg(
                      a,
                      { pending: !0, data: l, method: r.method, action: s },
                      s,
                      l,
                    ));
              },
              currentTarget: r,
            },
          ],
        });
      }
    }
    for (Td = 0; Td < Ng.length; Td++)
      ((Md = Ng[Td]),
        (P0 = Md.toLowerCase()),
        (R0 = Md[0].toUpperCase() + Md.slice(1)),
        to(P0, "on" + R0));
    var Md, P0, R0, Td;
    to(qI, "onAnimationEnd");
    to(OI, "onAnimationIteration");
    to(VI, "onAnimationStart");
    to("dblclick", "onDoubleClick");
    to("focusin", "onFocus");
    to("focusout", "onBlur");
    to(NP, "onTransitionRun");
    to(FP, "onTransitionStart");
    to(zP, "onTransitionCancel");
    to(UI, "onTransitionEnd");
    di("onMouseEnter", ["mouseout", "mouseover"]);
    di("onMouseLeave", ["mouseout", "mouseover"]);
    di("onPointerEnter", ["pointerout", "pointerover"]);
    di("onPointerLeave", ["pointerout", "pointerover"]);
    Vs(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " ",
      ),
    );
    Vs(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " ",
      ),
    );
    Vs("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
    Vs(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" "),
    );
    Vs(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" "),
    );
    Vs(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
    );
    var mu =
        "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
          " ",
        ),
      CR = new Set(
        "beforetoggle cancel close invalid load scroll scrollend toggle"
          .split(" ")
          .concat(mu),
      );
    function b1(e, t) {
      t = (t & 4) !== 0;
      for (var a = 0; a < e.length; a++) {
        var o = e[a],
          r = o.event;
        o = o.listeners;
        e: {
          var s = void 0;
          if (t)
            for (var n = o.length - 1; 0 <= n; n--) {
              var i = o[n],
                l = i.instance,
                u = i.currentTarget;
              if (((i = i.listener), l !== s && r.isPropagationStopped()))
                break e;
              ((s = i), (r.currentTarget = u));
              try {
                s(r);
              } catch (f) {
                Jd(f);
              }
              ((r.currentTarget = null), (s = l));
            }
          else
            for (n = 0; n < o.length; n++) {
              if (
                ((i = o[n]),
                (l = i.instance),
                (u = i.currentTarget),
                (i = i.listener),
                l !== s && r.isPropagationStopped())
              )
                break e;
              ((s = i), (r.currentTarget = u));
              try {
                s(r);
              } catch (f) {
                Jd(f);
              }
              ((r.currentTarget = null), (s = l));
            }
        }
      }
    }
    function pe(e, t) {
      var a = t[Eg];
      a === void 0 && (a = t[Eg] = new Set());
      var o = e + "__bubble";
      a.has(o) || (A1(t, e, 2, !1), a.add(o));
    }
    function Lg(e, t, a) {
      var o = 0;
      (t && (o |= 4), A1(a, e, o, t));
    }
    var Dd = "_reactListening" + Math.random().toString(36).slice(2);
    function iy(e) {
      if (!e[Dd]) {
        ((e[Dd] = !0),
          gI.forEach(function (a) {
            a !== "selectionchange" &&
              (CR.has(a) || Lg(a, !1, e), Lg(a, !0, e));
          }));
        var t = e.nodeType === 9 ? e : e.ownerDocument;
        t === null || t[Dd] || ((t[Dd] = !0), Lg("selectionchange", !1, t));
      }
    }
    function A1(e, t, a, o) {
      switch (U1(t)) {
        case 2:
          var r = YR;
          break;
        case 8:
          r = QR;
          break;
        default:
          r = dy;
      }
      ((a = r.bind(null, t, a, e)),
        (r = void 0),
        !Og ||
          (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
          (r = !0),
        o
          ? r !== void 0
            ? e.addEventListener(t, a, { capture: !0, passive: r })
            : e.addEventListener(t, a, !0)
          : r !== void 0
            ? e.addEventListener(t, a, { passive: r })
            : e.addEventListener(t, a, !1));
    }
    function Sg(e, t, a, o, r) {
      var s = o;
      if ((t & 1) === 0 && (t & 2) === 0 && o !== null)
        e: for (;;) {
          if (o === null) return;
          var n = o.tag;
          if (n === 3 || n === 4) {
            var i = o.stateNode.containerInfo;
            if (i === r) break;
            if (n === 4)
              for (n = o.return; n !== null;) {
                var l = n.tag;
                if ((l === 3 || l === 4) && n.stateNode.containerInfo === r)
                  return;
                n = n.return;
              }
            for (; i !== null;) {
              if (((n = Wn(i)), n === null)) return;
              if (((l = n.tag), l === 5 || l === 6 || l === 26 || l === 27)) {
                o = s = n;
                continue e;
              }
              i = i.parentNode;
            }
          }
          o = o.return;
        }
      bI(function () {
        var u = s,
          f = Ax(a),
          c = [];
        e: {
          var d = NI.get(e);
          if (d !== void 0) {
            var m = Ic,
              y = e;
            switch (e) {
              case "keypress":
                if (qd(a) === 0) break e;
              case "keydown":
              case "keyup":
                m = xP;
                break;
              case "focusin":
                ((y = "focus"), (m = Jh));
                break;
              case "focusout":
                ((y = "blur"), (m = Jh));
                break;
              case "beforeblur":
              case "afterblur":
                m = Jh;
                break;
              case "click":
                if (a.button === 2) break e;
              case "auxclick":
              case "dblclick":
              case "mousedown":
              case "mousemove":
              case "mouseup":
              case "mouseout":
              case "mouseover":
              case "contextmenu":
                m = zC;
                break;
              case "drag":
              case "dragend":
              case "dragenter":
              case "dragexit":
              case "dragleave":
              case "dragover":
              case "dragstart":
              case "drop":
                m = sP;
                break;
              case "touchcancel":
              case "touchend":
              case "touchmove":
              case "touchstart":
                m = SP;
                break;
              case qI:
              case OI:
              case VI:
                m = lP;
                break;
              case UI:
                m = CP;
                break;
              case "scroll":
              case "scrollend":
                m = oP;
                break;
              case "wheel":
                m = bP;
                break;
              case "copy":
              case "cut":
              case "paste":
                m = fP;
                break;
              case "gotpointercapture":
              case "lostpointercapture":
              case "pointercancel":
              case "pointerdown":
              case "pointermove":
              case "pointerout":
              case "pointerover":
              case "pointerup":
                m = GC;
                break;
              case "toggle":
              case "beforetoggle":
                m = wP;
            }
            var g = (t & 4) !== 0,
              L = !g && (e === "scroll" || e === "scrollend"),
              h = g ? (d !== null ? d + "Capture" : null) : d;
            g = [];
            for (var p = u, x; p !== null;) {
              var v = p;
              if (
                ((x = v.stateNode),
                (v = v.tag),
                (v !== 5 && v !== 26 && v !== 27) ||
                  x === null ||
                  h === null ||
                  ((v = su(p, h)), v != null && g.push(pu(p, v, x))),
                L)
              )
                break;
              p = p.return;
            }
            0 < g.length &&
              ((d = new m(d, y, null, a, f)),
              c.push({ event: d, listeners: g }));
          }
        }
        if ((t & 7) === 0) {
          e: {
            if (
              ((d = e === "mouseover" || e === "pointerover"),
              (m = e === "mouseout" || e === "pointerout"),
              d &&
                a !== qg &&
                (y = a.relatedTarget || a.fromElement) &&
                (Wn(y) || y[vi]))
            )
              break e;
            if (
              (m || d) &&
              ((d =
                f.window === f
                  ? f
                  : (d = f.ownerDocument)
                    ? d.defaultView || d.parentWindow
                    : window),
              m
                ? ((y = a.relatedTarget || a.toElement),
                  (m = u),
                  (y = y ? Wn(y) : null),
                  y !== null &&
                    ((L = yu(y)),
                    (g = y.tag),
                    y !== L || (g !== 5 && g !== 27 && g !== 6)) &&
                    (y = null))
                : ((m = null), (y = u)),
              m !== y)
            ) {
              if (
                ((g = zC),
                (v = "onMouseLeave"),
                (h = "onMouseEnter"),
                (p = "mouse"),
                (e === "pointerout" || e === "pointerover") &&
                  ((g = GC),
                  (v = "onPointerLeave"),
                  (h = "onPointerEnter"),
                  (p = "pointer")),
                (L = m == null ? d : Hl(m)),
                (x = y == null ? d : Hl(y)),
                (d = new g(v, p + "leave", m, a, f)),
                (d.target = L),
                (d.relatedTarget = x),
                (v = null),
                Wn(f) === u &&
                  ((g = new g(h, p + "enter", y, a, f)),
                  (g.target = x),
                  (g.relatedTarget = L),
                  (v = g)),
                (L = v),
                m && y)
              )
                t: {
                  for (g = IR, h = m, p = y, x = 0, v = h; v; v = g(v)) x++;
                  v = 0;
                  for (var b = p; b; b = g(b)) v++;
                  for (; 0 < x - v;) ((h = g(h)), x--);
                  for (; 0 < v - x;) ((p = g(p)), v--);
                  for (; x--;) {
                    if (h === p || (p !== null && h === p.alternate)) {
                      g = h;
                      break t;
                    }
                    ((h = g(h)), (p = g(p)));
                  }
                  g = null;
                }
              else g = null;
              (m !== null && q0(c, d, m, g, !1),
                y !== null && L !== null && q0(c, L, y, g, !0));
            }
          }
          e: {
            if (
              ((d = u ? Hl(u) : window),
              (m = d.nodeName && d.nodeName.toLowerCase()),
              m === "select" || (m === "input" && d.type === "file"))
            )
              var T = WC;
            else if (XC(d))
              if (kI) T = OP;
              else {
                T = RP;
                var C = PP;
              }
            else
              ((m = d.nodeName),
                !m ||
                m.toLowerCase() !== "input" ||
                (d.type !== "checkbox" && d.type !== "radio")
                  ? u && bx(u.elementType) && (T = WC)
                  : (T = qP));
            if (T && (T = T(e, u))) {
              DI(c, T, a, f);
              break e;
            }
            (C && C(e, d, u),
              e === "focusout" &&
                u &&
                d.type === "number" &&
                u.memoizedProps.value != null &&
                Rg(d, "number", d.value));
          }
          switch (((C = u ? Hl(u) : window), e)) {
            case "focusin":
              (XC(C) || C.contentEditable === "true") &&
                ((Yn = C), (Vg = u), (Wl = null));
              break;
            case "focusout":
              Wl = Vg = Yn = null;
              break;
            case "mousedown":
              Ug = !0;
              break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
              ((Ug = !1), QC(c, a, f));
              break;
            case "selectionchange":
              if (UP) break;
            case "keydown":
            case "keyup":
              QC(c, a, f);
          }
          var I;
          if (Mx)
            e: {
              switch (e) {
                case "compositionstart":
                  var w = "onCompositionStart";
                  break e;
                case "compositionend":
                  w = "onCompositionEnd";
                  break e;
                case "compositionupdate":
                  w = "onCompositionUpdate";
                  break e;
              }
              w = void 0;
            }
          else
            Zn
              ? TI(e, a) && (w = "onCompositionEnd")
              : e === "keydown" &&
                a.keyCode === 229 &&
                (w = "onCompositionStart");
          (w &&
            (wI &&
              a.locale !== "ko" &&
              (Zn || w !== "onCompositionStart"
                ? w === "onCompositionEnd" && Zn && (I = AI())
                : ((Mr = f),
                  (wx = "value" in Mr ? Mr.value : Mr.textContent),
                  (Zn = !0))),
            (C = hc(u, w)),
            0 < C.length &&
              ((w = new HC(w, e, null, a, f)),
              c.push({ event: w, listeners: C }),
              I ? (w.data = I) : ((I = MI(a)), I !== null && (w.data = I)))),
            (I = MP ? DP(e, a) : kP(e, a)) &&
              ((w = hc(u, "onBeforeInput")),
              0 < w.length &&
                ((C = new HC("onBeforeInput", "beforeinput", null, a, f)),
                c.push({ event: C, listeners: w }),
                (C.data = I))),
            vR(c, e, u, a, f));
        }
        b1(c, t);
      });
    }
    function pu(e, t, a) {
      return { instance: e, listener: t, currentTarget: a };
    }
    function hc(e, t) {
      for (var a = t + "Capture", o = []; e !== null;) {
        var r = e,
          s = r.stateNode;
        if (
          ((r = r.tag),
          (r !== 5 && r !== 26 && r !== 27) ||
            s === null ||
            ((r = su(e, a)),
            r != null && o.unshift(pu(e, r, s)),
            (r = su(e, t)),
            r != null && o.push(pu(e, r, s))),
          e.tag === 3)
        )
          return o;
        e = e.return;
      }
      return [];
    }
    function IR(e) {
      if (e === null) return null;
      do e = e.return;
      while (e && e.tag !== 5 && e.tag !== 27);
      return e || null;
    }
    function q0(e, t, a, o, r) {
      for (var s = t._reactName, n = []; a !== null && a !== o;) {
        var i = a,
          l = i.alternate,
          u = i.stateNode;
        if (((i = i.tag), l !== null && l === o)) break;
        ((i !== 5 && i !== 26 && i !== 27) ||
          u === null ||
          ((l = u),
          r
            ? ((u = su(a, s)), u != null && n.unshift(pu(a, u, l)))
            : r || ((u = su(a, s)), u != null && n.push(pu(a, u, l)))),
          (a = a.return));
      }
      n.length !== 0 && e.push({ event: t, listeners: n });
    }
    var bR = /\r\n?/g,
      AR = /\u0000|\uFFFD/g;
    function O0(e) {
      return (typeof e == "string" ? e : "" + e)
        .replace(
          bR,
          `
`,
        )
        .replace(AR, "");
    }
    function w1(e, t) {
      return ((t = O0(t)), O0(e) === t);
    }
    function Ee(e, t, a, o, r, s) {
      switch (a) {
        case "children":
          typeof o == "string"
            ? t === "body" || (t === "textarea" && o === "") || ci(e, o)
            : (typeof o == "number" || typeof o == "bigint") &&
              t !== "body" &&
              ci(e, "" + o);
          break;
        case "className":
          yd(e, "class", o);
          break;
        case "tabIndex":
          yd(e, "tabindex", o);
          break;
        case "dir":
        case "role":
        case "viewBox":
        case "width":
        case "height":
          yd(e, a, o);
          break;
        case "style":
          II(e, o, s);
          break;
        case "data":
          if (t !== "object") {
            yd(e, "data", o);
            break;
          }
        case "src":
        case "href":
          if (o === "" && (t !== "a" || a !== "href")) {
            e.removeAttribute(a);
            break;
          }
          if (
            o == null ||
            typeof o == "function" ||
            typeof o == "symbol" ||
            typeof o == "boolean"
          ) {
            e.removeAttribute(a);
            break;
          }
          ((o = Pd("" + o)), e.setAttribute(a, o));
          break;
        case "action":
        case "formAction":
          if (typeof o == "function") {
            e.setAttribute(
              a,
              "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')",
            );
            break;
          } else
            typeof s == "function" &&
              (a === "formAction"
                ? (t !== "input" && Ee(e, t, "name", r.name, r, null),
                  Ee(e, t, "formEncType", r.formEncType, r, null),
                  Ee(e, t, "formMethod", r.formMethod, r, null),
                  Ee(e, t, "formTarget", r.formTarget, r, null))
                : (Ee(e, t, "encType", r.encType, r, null),
                  Ee(e, t, "method", r.method, r, null),
                  Ee(e, t, "target", r.target, r, null)));
          if (o == null || typeof o == "symbol" || typeof o == "boolean") {
            e.removeAttribute(a);
            break;
          }
          ((o = Pd("" + o)), e.setAttribute(a, o));
          break;
        case "onClick":
          o != null && (e.onclick = Go);
          break;
        case "onScroll":
          o != null && pe("scroll", e);
          break;
        case "onScrollEnd":
          o != null && pe("scrollend", e);
          break;
        case "dangerouslySetInnerHTML":
          if (o != null) {
            if (typeof o != "object" || !("__html" in o)) throw Error(k(61));
            if (((a = o.__html), a != null)) {
              if (r.children != null) throw Error(k(60));
              e.innerHTML = a;
            }
          }
          break;
        case "multiple":
          e.multiple = o && typeof o != "function" && typeof o != "symbol";
          break;
        case "muted":
          e.muted = o && typeof o != "function" && typeof o != "symbol";
          break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "defaultValue":
        case "defaultChecked":
        case "innerHTML":
        case "ref":
          break;
        case "autoFocus":
          break;
        case "xlinkHref":
          if (
            o == null ||
            typeof o == "function" ||
            typeof o == "boolean" ||
            typeof o == "symbol"
          ) {
            e.removeAttribute("xlink:href");
            break;
          }
          ((a = Pd("" + o)),
            e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", a));
          break;
        case "contentEditable":
        case "spellCheck":
        case "draggable":
        case "value":
        case "autoReverse":
        case "externalResourcesRequired":
        case "focusable":
        case "preserveAlpha":
          o != null && typeof o != "function" && typeof o != "symbol"
            ? e.setAttribute(a, "" + o)
            : e.removeAttribute(a);
          break;
        case "inert":
        case "allowFullScreen":
        case "async":
        case "autoPlay":
        case "controls":
        case "default":
        case "defer":
        case "disabled":
        case "disablePictureInPicture":
        case "disableRemotePlayback":
        case "formNoValidate":
        case "hidden":
        case "loop":
        case "noModule":
        case "noValidate":
        case "open":
        case "playsInline":
        case "readOnly":
        case "required":
        case "reversed":
        case "scoped":
        case "seamless":
        case "itemScope":
          o && typeof o != "function" && typeof o != "symbol"
            ? e.setAttribute(a, "")
            : e.removeAttribute(a);
          break;
        case "capture":
        case "download":
          o === !0
            ? e.setAttribute(a, "")
            : o !== !1 &&
                o != null &&
                typeof o != "function" &&
                typeof o != "symbol"
              ? e.setAttribute(a, o)
              : e.removeAttribute(a);
          break;
        case "cols":
        case "rows":
        case "size":
        case "span":
          o != null &&
          typeof o != "function" &&
          typeof o != "symbol" &&
          !isNaN(o) &&
          1 <= o
            ? e.setAttribute(a, o)
            : e.removeAttribute(a);
          break;
        case "rowSpan":
        case "start":
          o == null ||
          typeof o == "function" ||
          typeof o == "symbol" ||
          isNaN(o)
            ? e.removeAttribute(a)
            : e.setAttribute(a, o);
          break;
        case "popover":
          (pe("beforetoggle", e), pe("toggle", e), Bd(e, "popover", o));
          break;
        case "xlinkActuate":
          qo(e, "http://www.w3.org/1999/xlink", "xlink:actuate", o);
          break;
        case "xlinkArcrole":
          qo(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", o);
          break;
        case "xlinkRole":
          qo(e, "http://www.w3.org/1999/xlink", "xlink:role", o);
          break;
        case "xlinkShow":
          qo(e, "http://www.w3.org/1999/xlink", "xlink:show", o);
          break;
        case "xlinkTitle":
          qo(e, "http://www.w3.org/1999/xlink", "xlink:title", o);
          break;
        case "xlinkType":
          qo(e, "http://www.w3.org/1999/xlink", "xlink:type", o);
          break;
        case "xmlBase":
          qo(e, "http://www.w3.org/XML/1998/namespace", "xml:base", o);
          break;
        case "xmlLang":
          qo(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", o);
          break;
        case "xmlSpace":
          qo(e, "http://www.w3.org/XML/1998/namespace", "xml:space", o);
          break;
        case "is":
          Bd(e, "is", o);
          break;
        case "innerText":
        case "textContent":
          break;
        default:
          (!(2 < a.length) ||
            (a[0] !== "o" && a[0] !== "O") ||
            (a[1] !== "n" && a[1] !== "N")) &&
            ((a = tP.get(a) || a), Bd(e, a, o));
      }
    }
    function lx(e, t, a, o, r, s) {
      switch (a) {
        case "style":
          II(e, o, s);
          break;
        case "dangerouslySetInnerHTML":
          if (o != null) {
            if (typeof o != "object" || !("__html" in o)) throw Error(k(61));
            if (((a = o.__html), a != null)) {
              if (r.children != null) throw Error(k(60));
              e.innerHTML = a;
            }
          }
          break;
        case "children":
          typeof o == "string"
            ? ci(e, o)
            : (typeof o == "number" || typeof o == "bigint") && ci(e, "" + o);
          break;
        case "onScroll":
          o != null && pe("scroll", e);
          break;
        case "onScrollEnd":
          o != null && pe("scrollend", e);
          break;
        case "onClick":
          o != null && (e.onclick = Go);
          break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "innerHTML":
        case "ref":
          break;
        case "innerText":
        case "textContent":
          break;
        default:
          if (!xI.hasOwnProperty(a))
            e: {
              if (
                a[0] === "o" &&
                a[1] === "n" &&
                ((r = a.endsWith("Capture")),
                (t = a.slice(2, r ? a.length - 7 : void 0)),
                (s = e[ia] || null),
                (s = s != null ? s[a] : null),
                typeof s == "function" && e.removeEventListener(t, s, r),
                typeof o == "function")
              ) {
                (typeof s != "function" &&
                  s !== null &&
                  (a in e
                    ? (e[a] = null)
                    : e.hasAttribute(a) && e.removeAttribute(a)),
                  e.addEventListener(t, o, r));
                break e;
              }
              a in e
                ? (e[a] = o)
                : o === !0
                  ? e.setAttribute(a, "")
                  : Bd(e, a, o);
            }
      }
    }
    function Rt(e, t, a) {
      switch (t) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
          break;
        case "img":
          (pe("error", e), pe("load", e));
          var o = !1,
            r = !1,
            s;
          for (s in a)
            if (a.hasOwnProperty(s)) {
              var n = a[s];
              if (n != null)
                switch (s) {
                  case "src":
                    o = !0;
                    break;
                  case "srcSet":
                    r = !0;
                    break;
                  case "children":
                  case "dangerouslySetInnerHTML":
                    throw Error(k(137, t));
                  default:
                    Ee(e, t, s, n, a, null);
                }
            }
          (r && Ee(e, t, "srcSet", a.srcSet, a, null),
            o && Ee(e, t, "src", a.src, a, null));
          return;
        case "input":
          pe("invalid", e);
          var i = (s = n = r = null),
            l = null,
            u = null;
          for (o in a)
            if (a.hasOwnProperty(o)) {
              var f = a[o];
              if (f != null)
                switch (o) {
                  case "name":
                    r = f;
                    break;
                  case "type":
                    n = f;
                    break;
                  case "checked":
                    l = f;
                    break;
                  case "defaultChecked":
                    u = f;
                    break;
                  case "value":
                    s = f;
                    break;
                  case "defaultValue":
                    i = f;
                    break;
                  case "children":
                  case "dangerouslySetInnerHTML":
                    if (f != null) throw Error(k(137, t));
                    break;
                  default:
                    Ee(e, t, o, f, a, null);
                }
            }
          SI(e, s, i, l, u, n, r, !1);
          return;
        case "select":
          (pe("invalid", e), (o = n = s = null));
          for (r in a)
            if (a.hasOwnProperty(r) && ((i = a[r]), i != null))
              switch (r) {
                case "value":
                  s = i;
                  break;
                case "defaultValue":
                  n = i;
                  break;
                case "multiple":
                  o = i;
                default:
                  Ee(e, t, r, i, a, null);
              }
          ((t = s),
            (a = n),
            (e.multiple = !!o),
            t != null ? ri(e, !!o, t, !1) : a != null && ri(e, !!o, a, !0));
          return;
        case "textarea":
          (pe("invalid", e), (s = r = o = null));
          for (n in a)
            if (a.hasOwnProperty(n) && ((i = a[n]), i != null))
              switch (n) {
                case "value":
                  o = i;
                  break;
                case "defaultValue":
                  r = i;
                  break;
                case "children":
                  s = i;
                  break;
                case "dangerouslySetInnerHTML":
                  if (i != null) throw Error(k(91));
                  break;
                default:
                  Ee(e, t, n, i, a, null);
              }
          CI(e, o, r, s);
          return;
        case "option":
          for (l in a)
            a.hasOwnProperty(l) &&
              ((o = a[l]), o != null) &&
              (l === "selected"
                ? (e.selected =
                    o && typeof o != "function" && typeof o != "symbol")
                : Ee(e, t, l, o, a, null));
          return;
        case "dialog":
          (pe("beforetoggle", e),
            pe("toggle", e),
            pe("cancel", e),
            pe("close", e));
          break;
        case "iframe":
        case "object":
          pe("load", e);
          break;
        case "video":
        case "audio":
          for (o = 0; o < mu.length; o++) pe(mu[o], e);
          break;
        case "image":
          (pe("error", e), pe("load", e));
          break;
        case "details":
          pe("toggle", e);
          break;
        case "embed":
        case "source":
        case "link":
          (pe("error", e), pe("load", e));
        case "area":
        case "base":
        case "br":
        case "col":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "track":
        case "wbr":
        case "menuitem":
          for (u in a)
            if (a.hasOwnProperty(u) && ((o = a[u]), o != null))
              switch (u) {
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(k(137, t));
                default:
                  Ee(e, t, u, o, a, null);
              }
          return;
        default:
          if (bx(t)) {
            for (f in a)
              a.hasOwnProperty(f) &&
                ((o = a[f]), o !== void 0 && lx(e, t, f, o, a, void 0));
            return;
          }
      }
      for (i in a)
        a.hasOwnProperty(i) &&
          ((o = a[i]), o != null && Ee(e, t, i, o, a, null));
    }
    function wR(e, t, a, o) {
      switch (t) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
          break;
        case "input":
          var r = null,
            s = null,
            n = null,
            i = null,
            l = null,
            u = null,
            f = null;
          for (m in a) {
            var c = a[m];
            if (a.hasOwnProperty(m) && c != null)
              switch (m) {
                case "checked":
                  break;
                case "value":
                  break;
                case "defaultValue":
                  l = c;
                default:
                  o.hasOwnProperty(m) || Ee(e, t, m, null, o, c);
              }
          }
          for (var d in o) {
            var m = o[d];
            if (((c = a[d]), o.hasOwnProperty(d) && (m != null || c != null)))
              switch (d) {
                case "type":
                  s = m;
                  break;
                case "name":
                  r = m;
                  break;
                case "checked":
                  u = m;
                  break;
                case "defaultChecked":
                  f = m;
                  break;
                case "value":
                  n = m;
                  break;
                case "defaultValue":
                  i = m;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (m != null) throw Error(k(137, t));
                  break;
                default:
                  m !== c && Ee(e, t, d, m, o, c);
              }
          }
          Pg(e, n, i, l, u, f, s, r);
          return;
        case "select":
          m = n = i = d = null;
          for (s in a)
            if (((l = a[s]), a.hasOwnProperty(s) && l != null))
              switch (s) {
                case "value":
                  break;
                case "multiple":
                  m = l;
                default:
                  o.hasOwnProperty(s) || Ee(e, t, s, null, o, l);
              }
          for (r in o)
            if (
              ((s = o[r]),
              (l = a[r]),
              o.hasOwnProperty(r) && (s != null || l != null))
            )
              switch (r) {
                case "value":
                  d = s;
                  break;
                case "defaultValue":
                  i = s;
                  break;
                case "multiple":
                  n = s;
                default:
                  s !== l && Ee(e, t, r, s, o, l);
              }
          ((t = i),
            (a = n),
            (o = m),
            d != null
              ? ri(e, !!a, d, !1)
              : !!o != !!a &&
                (t != null ? ri(e, !!a, t, !0) : ri(e, !!a, a ? [] : "", !1)));
          return;
        case "textarea":
          m = d = null;
          for (i in a)
            if (
              ((r = a[i]),
              a.hasOwnProperty(i) && r != null && !o.hasOwnProperty(i))
            )
              switch (i) {
                case "value":
                  break;
                case "children":
                  break;
                default:
                  Ee(e, t, i, null, o, r);
              }
          for (n in o)
            if (
              ((r = o[n]),
              (s = a[n]),
              o.hasOwnProperty(n) && (r != null || s != null))
            )
              switch (n) {
                case "value":
                  d = r;
                  break;
                case "defaultValue":
                  m = r;
                  break;
                case "children":
                  break;
                case "dangerouslySetInnerHTML":
                  if (r != null) throw Error(k(91));
                  break;
                default:
                  r !== s && Ee(e, t, n, r, o, s);
              }
          vI(e, d, m);
          return;
        case "option":
          for (var y in a)
            ((d = a[y]),
              a.hasOwnProperty(y) &&
                d != null &&
                !o.hasOwnProperty(y) &&
                (y === "selected"
                  ? (e.selected = !1)
                  : Ee(e, t, y, null, o, d)));
          for (l in o)
            ((d = o[l]),
              (m = a[l]),
              o.hasOwnProperty(l) &&
                d !== m &&
                (d != null || m != null) &&
                (l === "selected"
                  ? (e.selected =
                      d && typeof d != "function" && typeof d != "symbol")
                  : Ee(e, t, l, d, o, m)));
          return;
        case "img":
        case "link":
        case "area":
        case "base":
        case "br":
        case "col":
        case "embed":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "source":
        case "track":
        case "wbr":
        case "menuitem":
          for (var g in a)
            ((d = a[g]),
              a.hasOwnProperty(g) &&
                d != null &&
                !o.hasOwnProperty(g) &&
                Ee(e, t, g, null, o, d));
          for (u in o)
            if (
              ((d = o[u]),
              (m = a[u]),
              o.hasOwnProperty(u) && d !== m && (d != null || m != null))
            )
              switch (u) {
                case "children":
                case "dangerouslySetInnerHTML":
                  if (d != null) throw Error(k(137, t));
                  break;
                default:
                  Ee(e, t, u, d, o, m);
              }
          return;
        default:
          if (bx(t)) {
            for (var L in a)
              ((d = a[L]),
                a.hasOwnProperty(L) &&
                  d !== void 0 &&
                  !o.hasOwnProperty(L) &&
                  lx(e, t, L, void 0, o, d));
            for (f in o)
              ((d = o[f]),
                (m = a[f]),
                !o.hasOwnProperty(f) ||
                  d === m ||
                  (d === void 0 && m === void 0) ||
                  lx(e, t, f, d, o, m));
            return;
          }
      }
      for (var h in a)
        ((d = a[h]),
          a.hasOwnProperty(h) &&
            d != null &&
            !o.hasOwnProperty(h) &&
            Ee(e, t, h, null, o, d));
      for (c in o)
        ((d = o[c]),
          (m = a[c]),
          !o.hasOwnProperty(c) ||
            d === m ||
            (d == null && m == null) ||
            Ee(e, t, c, d, o, m));
    }
    function V0(e) {
      switch (e) {
        case "css":
        case "script":
        case "font":
        case "img":
        case "image":
        case "input":
        case "link":
          return !0;
        default:
          return !1;
      }
    }
    function TR() {
      if (typeof performance.getEntriesByType == "function") {
        for (
          var e = 0, t = 0, a = performance.getEntriesByType("resource"), o = 0;
          o < a.length;
          o++
        ) {
          var r = a[o],
            s = r.transferSize,
            n = r.initiatorType,
            i = r.duration;
          if (s && i && V0(n)) {
            for (n = 0, i = r.responseEnd, o += 1; o < a.length; o++) {
              var l = a[o],
                u = l.startTime;
              if (u > i) break;
              var f = l.transferSize,
                c = l.initiatorType;
              f &&
                V0(c) &&
                ((l = l.responseEnd),
                (n += f * (l < i ? 1 : (i - u) / (l - u))));
            }
            if ((--o, (t += (8 * (s + n)) / (r.duration / 1e3)), e++, 10 < e))
              break;
          }
        }
        if (0 < e) return t / e / 1e6;
      }
      return navigator.connection &&
        ((e = navigator.connection.downlink), typeof e == "number")
        ? e
        : 5;
    }
    var ux = null,
      fx = null;
    function gc(e) {
      return e.nodeType === 9 ? e : e.ownerDocument;
    }
    function U0(e) {
      switch (e) {
        case "http://www.w3.org/2000/svg":
          return 1;
        case "http://www.w3.org/1998/Math/MathML":
          return 2;
        default:
          return 0;
      }
    }
    function T1(e, t) {
      if (e === 0)
        switch (t) {
          case "svg":
            return 1;
          case "math":
            return 2;
          default:
            return 0;
        }
      return e === 1 && t === "foreignObject" ? 0 : e;
    }
    function dx(e, t) {
      return (
        e === "textarea" ||
        e === "noscript" ||
        typeof t.children == "string" ||
        typeof t.children == "number" ||
        typeof t.children == "bigint" ||
        (typeof t.dangerouslySetInnerHTML == "object" &&
          t.dangerouslySetInnerHTML !== null &&
          t.dangerouslySetInnerHTML.__html != null)
      );
    }
    var vg = null;
    function MR() {
      var e = window.event;
      return e && e.type === "popstate"
        ? e === vg
          ? !1
          : ((vg = e), !0)
        : ((vg = null), !1);
    }
    var M1 = typeof setTimeout == "function" ? setTimeout : void 0,
      DR = typeof clearTimeout == "function" ? clearTimeout : void 0,
      N0 = typeof Promise == "function" ? Promise : void 0,
      kR =
        typeof queueMicrotask == "function"
          ? queueMicrotask
          : typeof N0 < "u"
            ? function (e) {
                return N0.resolve(null).then(e).catch(ER);
              }
            : M1;
    function ER(e) {
      setTimeout(function () {
        throw e;
      });
    }
    function Xr(e) {
      return e === "head";
    }
    function F0(e, t) {
      var a = t,
        o = 0;
      do {
        var r = a.nextSibling;
        if ((e.removeChild(a), r && r.nodeType === 8))
          if (((a = r.data), a === "/$" || a === "/&")) {
            if (o === 0) {
              (e.removeChild(r), Si(t));
              return;
            }
            o--;
          } else if (
            a === "$" ||
            a === "$?" ||
            a === "$~" ||
            a === "$!" ||
            a === "&"
          )
            o++;
          else if (a === "html") ou(e.ownerDocument.documentElement);
          else if (a === "head") {
            ((a = e.ownerDocument.head), ou(a));
            for (var s = a.firstChild; s;) {
              var n = s.nextSibling,
                i = s.nodeName;
              (s[Cu] ||
                i === "SCRIPT" ||
                i === "STYLE" ||
                (i === "LINK" && s.rel.toLowerCase() === "stylesheet") ||
                a.removeChild(s),
                (s = n));
            }
          } else a === "body" && ou(e.ownerDocument.body);
        a = r;
      } while (a);
      Si(t);
    }
    function z0(e, t) {
      var a = e;
      e = 0;
      do {
        var o = a.nextSibling;
        if (
          (a.nodeType === 1
            ? t
              ? ((a._stashedDisplay = a.style.display),
                (a.style.display = "none"))
              : ((a.style.display = a._stashedDisplay || ""),
                a.getAttribute("style") === "" && a.removeAttribute("style"))
            : a.nodeType === 3 &&
              (t
                ? ((a._stashedText = a.nodeValue), (a.nodeValue = ""))
                : (a.nodeValue = a._stashedText || "")),
          o && o.nodeType === 8)
        )
          if (((a = o.data), a === "/$")) {
            if (e === 0) break;
            e--;
          } else (a !== "$" && a !== "$?" && a !== "$~" && a !== "$!") || e++;
        a = o;
      } while (a);
    }
    function cx(e) {
      var t = e.firstChild;
      for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
        var a = t;
        switch (((t = t.nextSibling), a.nodeName)) {
          case "HTML":
          case "HEAD":
          case "BODY":
            (cx(a), Ix(a));
            continue;
          case "SCRIPT":
          case "STYLE":
            continue;
          case "LINK":
            if (a.rel.toLowerCase() === "stylesheet") continue;
        }
        e.removeChild(a);
      }
    }
    function BR(e, t, a, o) {
      for (; e.nodeType === 1;) {
        var r = a;
        if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
          if (!o && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
        } else if (o) {
          if (!e[Cu])
            switch (t) {
              case "meta":
                if (!e.hasAttribute("itemprop")) break;
                return e;
              case "link":
                if (
                  ((s = e.getAttribute("rel")),
                  s === "stylesheet" && e.hasAttribute("data-precedence"))
                )
                  break;
                if (
                  s !== r.rel ||
                  e.getAttribute("href") !==
                    (r.href == null || r.href === "" ? null : r.href) ||
                  e.getAttribute("crossorigin") !==
                    (r.crossOrigin == null ? null : r.crossOrigin) ||
                  e.getAttribute("title") !== (r.title == null ? null : r.title)
                )
                  break;
                return e;
              case "style":
                if (e.hasAttribute("data-precedence")) break;
                return e;
              case "script":
                if (
                  ((s = e.getAttribute("src")),
                  (s !== (r.src == null ? null : r.src) ||
                    e.getAttribute("type") !==
                      (r.type == null ? null : r.type) ||
                    e.getAttribute("crossorigin") !==
                      (r.crossOrigin == null ? null : r.crossOrigin)) &&
                    s &&
                    e.hasAttribute("async") &&
                    !e.hasAttribute("itemprop"))
                )
                  break;
                return e;
              default:
                return e;
            }
        } else if (t === "input" && e.type === "hidden") {
          var s = r.name == null ? null : "" + r.name;
          if (r.type === "hidden" && e.getAttribute("name") === s) return e;
        } else return e;
        if (((e = za(e.nextSibling)), e === null)) break;
      }
      return null;
    }
    function PR(e, t, a) {
      if (t === "") return null;
      for (; e.nodeType !== 3;)
        if (
          ((e.nodeType !== 1 ||
            e.nodeName !== "INPUT" ||
            e.type !== "hidden") &&
            !a) ||
          ((e = za(e.nextSibling)), e === null)
        )
          return null;
      return e;
    }
    function D1(e, t) {
      for (; e.nodeType !== 8;)
        if (
          ((e.nodeType !== 1 ||
            e.nodeName !== "INPUT" ||
            e.type !== "hidden") &&
            !t) ||
          ((e = za(e.nextSibling)), e === null)
        )
          return null;
      return e;
    }
    function mx(e) {
      return e.data === "$?" || e.data === "$~";
    }
    function px(e) {
      return (
        e.data === "$!" ||
        (e.data === "$?" && e.ownerDocument.readyState !== "loading")
      );
    }
    function RR(e, t) {
      var a = e.ownerDocument;
      if (e.data === "$~") e._reactRetry = t;
      else if (e.data !== "$?" || a.readyState !== "loading") t();
      else {
        var o = function () {
          (t(), a.removeEventListener("DOMContentLoaded", o));
        };
        (a.addEventListener("DOMContentLoaded", o), (e._reactRetry = o));
      }
    }
    function za(e) {
      for (; e != null; e = e.nextSibling) {
        var t = e.nodeType;
        if (t === 1 || t === 3) break;
        if (t === 8) {
          if (
            ((t = e.data),
            t === "$" ||
              t === "$!" ||
              t === "$?" ||
              t === "$~" ||
              t === "&" ||
              t === "F!" ||
              t === "F")
          )
            break;
          if (t === "/$" || t === "/&") return null;
        }
      }
      return e;
    }
    var hx = null;
    function H0(e) {
      e = e.nextSibling;
      for (var t = 0; e;) {
        if (e.nodeType === 8) {
          var a = e.data;
          if (a === "/$" || a === "/&") {
            if (t === 0) return za(e.nextSibling);
            t--;
          } else
            (a !== "$" &&
              a !== "$!" &&
              a !== "$?" &&
              a !== "$~" &&
              a !== "&") ||
              t++;
        }
        e = e.nextSibling;
      }
      return null;
    }
    function G0(e) {
      e = e.previousSibling;
      for (var t = 0; e;) {
        if (e.nodeType === 8) {
          var a = e.data;
          if (
            a === "$" ||
            a === "$!" ||
            a === "$?" ||
            a === "$~" ||
            a === "&"
          ) {
            if (t === 0) return e;
            t--;
          } else (a !== "/$" && a !== "/&") || t++;
        }
        e = e.previousSibling;
      }
      return null;
    }
    function k1(e, t, a) {
      switch (((t = gc(a)), e)) {
        case "html":
          if (((e = t.documentElement), !e)) throw Error(k(452));
          return e;
        case "head":
          if (((e = t.head), !e)) throw Error(k(453));
          return e;
        case "body":
          if (((e = t.body), !e)) throw Error(k(454));
          return e;
        default:
          throw Error(k(451));
      }
    }
    function ou(e) {
      for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
      Ix(e);
    }
    var Ha = new Map(),
      _0 = new Set();
    function xc(e) {
      return typeof e.getRootNode == "function"
        ? e.getRootNode()
        : e.nodeType === 9
          ? e
          : e.ownerDocument;
    }
    var $o = Ie.d;
    Ie.d = { f: qR, r: OR, D: VR, C: UR, L: NR, m: FR, X: HR, S: zR, M: GR };
    function qR() {
      var e = $o.f(),
        t = Rc();
      return e || t;
    }
    function OR(e) {
      var t = Ci(e);
      t !== null && t.tag === 5 && t.type === "form" ? Ib(t) : $o.r(e);
    }
    var wi = typeof document > "u" ? null : document;
    function E1(e, t, a) {
      var o = wi;
      if (o && typeof t == "string" && t) {
        var r = Va(t);
        ((r = 'link[rel="' + e + '"][href="' + r + '"]'),
          typeof a == "string" && (r += '[crossorigin="' + a + '"]'),
          _0.has(r) ||
            (_0.add(r),
            (e = { rel: e, crossOrigin: a, href: t }),
            o.querySelector(r) === null &&
              ((t = o.createElement("link")),
              Rt(t, "link", e),
              bt(t),
              o.head.appendChild(t))));
      }
    }
    function VR(e) {
      ($o.D(e), E1("dns-prefetch", e, null));
    }
    function UR(e, t) {
      ($o.C(e, t), E1("preconnect", e, t));
    }
    function NR(e, t, a) {
      $o.L(e, t, a);
      var o = wi;
      if (o && e && t) {
        var r = 'link[rel="preload"][as="' + Va(t) + '"]';
        t === "image" && a && a.imageSrcSet
          ? ((r += '[imagesrcset="' + Va(a.imageSrcSet) + '"]'),
            typeof a.imageSizes == "string" &&
              (r += '[imagesizes="' + Va(a.imageSizes) + '"]'))
          : (r += '[href="' + Va(e) + '"]');
        var s = r;
        switch (t) {
          case "style":
            s = Li(e);
            break;
          case "script":
            s = Ti(e);
        }
        Ha.has(s) ||
          ((e = je(
            {
              rel: "preload",
              href: t === "image" && a && a.imageSrcSet ? void 0 : e,
              as: t,
            },
            a,
          )),
          Ha.set(s, e),
          o.querySelector(r) !== null ||
            (t === "style" && o.querySelector(Mu(s))) ||
            (t === "script" && o.querySelector(Du(s))) ||
            ((t = o.createElement("link")),
            Rt(t, "link", e),
            bt(t),
            o.head.appendChild(t)));
      }
    }
    function FR(e, t) {
      $o.m(e, t);
      var a = wi;
      if (a && e) {
        var o = t && typeof t.as == "string" ? t.as : "script",
          r =
            'link[rel="modulepreload"][as="' +
            Va(o) +
            '"][href="' +
            Va(e) +
            '"]',
          s = r;
        switch (o) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            s = Ti(e);
        }
        if (
          !Ha.has(s) &&
          ((e = je({ rel: "modulepreload", href: e }, t)),
          Ha.set(s, e),
          a.querySelector(r) === null)
        ) {
          switch (o) {
            case "audioworklet":
            case "paintworklet":
            case "serviceworker":
            case "sharedworker":
            case "worker":
            case "script":
              if (a.querySelector(Du(s))) return;
          }
          ((o = a.createElement("link")),
            Rt(o, "link", e),
            bt(o),
            a.head.appendChild(o));
        }
      }
    }
    function zR(e, t, a) {
      $o.S(e, t, a);
      var o = wi;
      if (o && e) {
        var r = oi(o).hoistableStyles,
          s = Li(e);
        t = t || "default";
        var n = r.get(s);
        if (!n) {
          var i = { loading: 0, preload: null };
          if ((n = o.querySelector(Mu(s)))) i.loading = 5;
          else {
            ((e = je({ rel: "stylesheet", href: e, "data-precedence": t }, a)),
              (a = Ha.get(s)) && ly(e, a));
            var l = (n = o.createElement("link"));
            (bt(l),
              Rt(l, "link", e),
              (l._p = new Promise(function (u, f) {
                ((l.onload = u), (l.onerror = f));
              })),
              l.addEventListener("load", function () {
                i.loading |= 1;
              }),
              l.addEventListener("error", function () {
                i.loading |= 2;
              }),
              (i.loading |= 4),
              Gd(n, t, o));
          }
          ((n = { type: "stylesheet", instance: n, count: 1, state: i }),
            r.set(s, n));
        }
      }
    }
    function HR(e, t) {
      $o.X(e, t);
      var a = wi;
      if (a && e) {
        var o = oi(a).hoistableScripts,
          r = Ti(e),
          s = o.get(r);
        s ||
          ((s = a.querySelector(Du(r))),
          s ||
            ((e = je({ src: e, async: !0 }, t)),
            (t = Ha.get(r)) && uy(e, t),
            (s = a.createElement("script")),
            bt(s),
            Rt(s, "link", e),
            a.head.appendChild(s)),
          (s = { type: "script", instance: s, count: 1, state: null }),
          o.set(r, s));
      }
    }
    function GR(e, t) {
      $o.M(e, t);
      var a = wi;
      if (a && e) {
        var o = oi(a).hoistableScripts,
          r = Ti(e),
          s = o.get(r);
        s ||
          ((s = a.querySelector(Du(r))),
          s ||
            ((e = je({ src: e, async: !0, type: "module" }, t)),
            (t = Ha.get(r)) && uy(e, t),
            (s = a.createElement("script")),
            bt(s),
            Rt(s, "link", e),
            a.head.appendChild(s)),
          (s = { type: "script", instance: s, count: 1, state: null }),
          o.set(r, s));
      }
    }
    function j0(e, t, a, o) {
      var r = (r = Br.current) ? xc(r) : null;
      if (!r) throw Error(k(446));
      switch (e) {
        case "meta":
        case "title":
          return null;
        case "style":
          return typeof a.precedence == "string" && typeof a.href == "string"
            ? ((t = Li(a.href)),
              (a = oi(r).hoistableStyles),
              (o = a.get(t)),
              o ||
                ((o = { type: "style", instance: null, count: 0, state: null }),
                a.set(t, o)),
              o)
            : { type: "void", instance: null, count: 0, state: null };
        case "link":
          if (
            a.rel === "stylesheet" &&
            typeof a.href == "string" &&
            typeof a.precedence == "string"
          ) {
            e = Li(a.href);
            var s = oi(r).hoistableStyles,
              n = s.get(e);
            if (
              (n ||
                ((r = r.ownerDocument || r),
                (n = {
                  type: "stylesheet",
                  instance: null,
                  count: 0,
                  state: { loading: 0, preload: null },
                }),
                s.set(e, n),
                (s = r.querySelector(Mu(e))) &&
                  !s._p &&
                  ((n.instance = s), (n.state.loading = 5)),
                Ha.has(e) ||
                  ((a = {
                    rel: "preload",
                    as: "style",
                    href: a.href,
                    crossOrigin: a.crossOrigin,
                    integrity: a.integrity,
                    media: a.media,
                    hrefLang: a.hrefLang,
                    referrerPolicy: a.referrerPolicy,
                  }),
                  Ha.set(e, a),
                  s || _R(r, e, a, n.state))),
              t && o === null)
            )
              throw Error(k(528, ""));
            return n;
          }
          if (t && o !== null) throw Error(k(529, ""));
          return null;
        case "script":
          return (
            (t = a.async),
            (a = a.src),
            typeof a == "string" &&
            t &&
            typeof t != "function" &&
            typeof t != "symbol"
              ? ((t = Ti(a)),
                (a = oi(r).hoistableScripts),
                (o = a.get(t)),
                o ||
                  ((o = {
                    type: "script",
                    instance: null,
                    count: 0,
                    state: null,
                  }),
                  a.set(t, o)),
                o)
              : { type: "void", instance: null, count: 0, state: null }
          );
        default:
          throw Error(k(444, e));
      }
    }
    function Li(e) {
      return 'href="' + Va(e) + '"';
    }
    function Mu(e) {
      return 'link[rel="stylesheet"][' + e + "]";
    }
    function B1(e) {
      return je({}, e, { "data-precedence": e.precedence, precedence: null });
    }
    function _R(e, t, a, o) {
      e.querySelector('link[rel="preload"][as="style"][' + t + "]")
        ? (o.loading = 1)
        : ((t = e.createElement("link")),
          (o.preload = t),
          t.addEventListener("load", function () {
            return (o.loading |= 1);
          }),
          t.addEventListener("error", function () {
            return (o.loading |= 2);
          }),
          Rt(t, "link", a),
          bt(t),
          e.head.appendChild(t));
    }
    function Ti(e) {
      return '[src="' + Va(e) + '"]';
    }
    function Du(e) {
      return "script[async]" + e;
    }
    function X0(e, t, a) {
      if ((t.count++, t.instance === null))
        switch (t.type) {
          case "style":
            var o = e.querySelector('style[data-href~="' + Va(a.href) + '"]');
            if (o) return ((t.instance = o), bt(o), o);
            var r = je({}, a, {
              "data-href": a.href,
              "data-precedence": a.precedence,
              href: null,
              precedence: null,
            });
            return (
              (o = (e.ownerDocument || e).createElement("style")),
              bt(o),
              Rt(o, "style", r),
              Gd(o, a.precedence, e),
              (t.instance = o)
            );
          case "stylesheet":
            r = Li(a.href);
            var s = e.querySelector(Mu(r));
            if (s) return ((t.state.loading |= 4), (t.instance = s), bt(s), s);
            ((o = B1(a)),
              (r = Ha.get(r)) && ly(o, r),
              (s = (e.ownerDocument || e).createElement("link")),
              bt(s));
            var n = s;
            return (
              (n._p = new Promise(function (i, l) {
                ((n.onload = i), (n.onerror = l));
              })),
              Rt(s, "link", o),
              (t.state.loading |= 4),
              Gd(s, a.precedence, e),
              (t.instance = s)
            );
          case "script":
            return (
              (s = Ti(a.src)),
              (r = e.querySelector(Du(s)))
                ? ((t.instance = r), bt(r), r)
                : ((o = a),
                  (r = Ha.get(s)) && ((o = je({}, a)), uy(o, r)),
                  (e = e.ownerDocument || e),
                  (r = e.createElement("script")),
                  bt(r),
                  Rt(r, "link", o),
                  e.head.appendChild(r),
                  (t.instance = r))
            );
          case "void":
            return null;
          default:
            throw Error(k(443, t.type));
        }
      else
        t.type === "stylesheet" &&
          (t.state.loading & 4) === 0 &&
          ((o = t.instance), (t.state.loading |= 4), Gd(o, a.precedence, e));
      return t.instance;
    }
    function Gd(e, t, a) {
      for (
        var o = a.querySelectorAll(
            'link[rel="stylesheet"][data-precedence],style[data-precedence]',
          ),
          r = o.length ? o[o.length - 1] : null,
          s = r,
          n = 0;
        n < o.length;
        n++
      ) {
        var i = o[n];
        if (i.dataset.precedence === t) s = i;
        else if (s !== r) break;
      }
      s
        ? s.parentNode.insertBefore(e, s.nextSibling)
        : ((t = a.nodeType === 9 ? a.head : a),
          t.insertBefore(e, t.firstChild));
    }
    function ly(e, t) {
      (e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
        e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
        e.title == null && (e.title = t.title));
    }
    function uy(e, t) {
      (e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
        e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
        e.integrity == null && (e.integrity = t.integrity));
    }
    var _d = null;
    function W0(e, t, a) {
      if (_d === null) {
        var o = new Map(),
          r = (_d = new Map());
        r.set(a, o);
      } else ((r = _d), (o = r.get(a)), o || ((o = new Map()), r.set(a, o)));
      if (o.has(e)) return o;
      for (
        o.set(e, null), a = a.getElementsByTagName(e), r = 0;
        r < a.length;
        r++
      ) {
        var s = a[r];
        if (
          !(
            s[Cu] ||
            s[Et] ||
            (e === "link" && s.getAttribute("rel") === "stylesheet")
          ) &&
          s.namespaceURI !== "http://www.w3.org/2000/svg"
        ) {
          var n = s.getAttribute(t) || "";
          n = e + n;
          var i = o.get(n);
          i ? i.push(s) : o.set(n, [s]);
        }
      }
      return o;
    }
    function K0(e, t, a) {
      ((e = e.ownerDocument || e),
        e.head.insertBefore(
          a,
          t === "title" ? e.querySelector("head > title") : null,
        ));
    }
    function jR(e, t, a) {
      if (a === 1 || t.itemProp != null) return !1;
      switch (e) {
        case "meta":
        case "title":
          return !0;
        case "style":
          if (
            typeof t.precedence != "string" ||
            typeof t.href != "string" ||
            t.href === ""
          )
            break;
          return !0;
        case "link":
          if (
            typeof t.rel != "string" ||
            typeof t.href != "string" ||
            t.href === "" ||
            t.onLoad ||
            t.onError
          )
            break;
          return t.rel === "stylesheet"
            ? ((e = t.disabled), typeof t.precedence == "string" && e == null)
            : !0;
        case "script":
          if (
            t.async &&
            typeof t.async != "function" &&
            typeof t.async != "symbol" &&
            !t.onLoad &&
            !t.onError &&
            t.src &&
            typeof t.src == "string"
          )
            return !0;
      }
      return !1;
    }
    function P1(e) {
      return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
    }
    function XR(e, t, a, o) {
      if (
        a.type === "stylesheet" &&
        (typeof o.media != "string" || matchMedia(o.media).matches !== !1) &&
        (a.state.loading & 4) === 0
      ) {
        if (a.instance === null) {
          var r = Li(o.href),
            s = t.querySelector(Mu(r));
          if (s) {
            ((t = s._p),
              t !== null &&
                typeof t == "object" &&
                typeof t.then == "function" &&
                (e.count++, (e = yc.bind(e)), t.then(e, e)),
              (a.state.loading |= 4),
              (a.instance = s),
              bt(s));
            return;
          }
          ((s = t.ownerDocument || t),
            (o = B1(o)),
            (r = Ha.get(r)) && ly(o, r),
            (s = s.createElement("link")),
            bt(s));
          var n = s;
          ((n._p = new Promise(function (i, l) {
            ((n.onload = i), (n.onerror = l));
          })),
            Rt(s, "link", o),
            (a.instance = s));
        }
        (e.stylesheets === null && (e.stylesheets = new Map()),
          e.stylesheets.set(a, t),
          (t = a.state.preload) &&
            (a.state.loading & 3) === 0 &&
            (e.count++,
            (a = yc.bind(e)),
            t.addEventListener("load", a),
            t.addEventListener("error", a)));
      }
    }
    var Cg = 0;
    function WR(e, t) {
      return (
        e.stylesheets && e.count === 0 && jd(e, e.stylesheets),
        0 < e.count || 0 < e.imgCount
          ? function (a) {
              var o = setTimeout(function () {
                if ((e.stylesheets && jd(e, e.stylesheets), e.unsuspend)) {
                  var s = e.unsuspend;
                  ((e.unsuspend = null), s());
                }
              }, 6e4 + t);
              0 < e.imgBytes && Cg === 0 && (Cg = 62500 * TR());
              var r = setTimeout(
                function () {
                  if (
                    ((e.waitingForImages = !1),
                    e.count === 0 &&
                      (e.stylesheets && jd(e, e.stylesheets), e.unsuspend))
                  ) {
                    var s = e.unsuspend;
                    ((e.unsuspend = null), s());
                  }
                },
                (e.imgBytes > Cg ? 50 : 800) + t,
              );
              return (
                (e.unsuspend = a),
                function () {
                  ((e.unsuspend = null), clearTimeout(o), clearTimeout(r));
                }
              );
            }
          : null
      );
    }
    function yc() {
      if (
        (this.count--,
        this.count === 0 && (this.imgCount === 0 || !this.waitingForImages))
      ) {
        if (this.stylesheets) jd(this, this.stylesheets);
        else if (this.unsuspend) {
          var e = this.unsuspend;
          ((this.unsuspend = null), e());
        }
      }
    }
    var Lc = null;
    function jd(e, t) {
      ((e.stylesheets = null),
        e.unsuspend !== null &&
          (e.count++,
          (Lc = new Map()),
          t.forEach(KR, e),
          (Lc = null),
          yc.call(e)));
    }
    function KR(e, t) {
      if (!(t.state.loading & 4)) {
        var a = Lc.get(e);
        if (a) var o = a.get(null);
        else {
          ((a = new Map()), Lc.set(e, a));
          for (
            var r = e.querySelectorAll(
                "link[data-precedence],style[data-precedence]",
              ),
              s = 0;
            s < r.length;
            s++
          ) {
            var n = r[s];
            (n.nodeName === "LINK" || n.getAttribute("media") !== "not all") &&
              (a.set(n.dataset.precedence, n), (o = n));
          }
          o && a.set(null, o);
        }
        ((r = t.instance),
          (n = r.getAttribute("data-precedence")),
          (s = a.get(n) || o),
          s === o && a.set(null, r),
          a.set(n, r),
          this.count++,
          (o = yc.bind(this)),
          r.addEventListener("load", o),
          r.addEventListener("error", o),
          s
            ? s.parentNode.insertBefore(r, s.nextSibling)
            : ((e = e.nodeType === 9 ? e.head : e),
              e.insertBefore(r, e.firstChild)),
          (t.state.loading |= 4));
      }
    }
    var hu = {
      $$typeof: Ho,
      Provider: null,
      Consumer: null,
      _currentValue: Ts,
      _currentValue2: Ts,
      _threadCount: 0,
    };
    function ZR(e, t, a, o, r, s, n, i, l) {
      ((this.tag = 1),
        (this.containerInfo = e),
        (this.pingCache = this.current = this.pendingChildren = null),
        (this.timeoutHandle = -1),
        (this.callbackNode =
          this.next =
          this.pendingContext =
          this.context =
          this.cancelPendingCommit =
            null),
        (this.callbackPriority = 0),
        (this.expirationTimes = Kh(-1)),
        (this.entangledLanes =
          this.shellSuspendCounter =
          this.errorRecoveryDisabledLanes =
          this.expiredLanes =
          this.warmLanes =
          this.pingedLanes =
          this.suspendedLanes =
          this.pendingLanes =
            0),
        (this.entanglements = Kh(0)),
        (this.hiddenUpdates = Kh(null)),
        (this.identifierPrefix = o),
        (this.onUncaughtError = r),
        (this.onCaughtError = s),
        (this.onRecoverableError = n),
        (this.pooledCache = null),
        (this.pooledCacheLanes = 0),
        (this.formState = l),
        (this.incompleteTransitions = new Map()));
    }
    function R1(e, t, a, o, r, s, n, i, l, u, f, c) {
      return (
        (e = new ZR(e, t, a, n, l, u, f, c, i)),
        (t = 1),
        s === !0 && (t |= 24),
        (s = pa(3, null, null, t)),
        (e.current = s),
        (s.stateNode = e),
        (t = qx()),
        t.refCount++,
        (e.pooledCache = t),
        t.refCount++,
        (s.memoizedState = { element: o, isDehydrated: a, cache: t }),
        Ux(s),
        e
      );
    }
    function q1(e) {
      return e ? ((e = $n), e) : $n;
    }
    function O1(e, t, a, o, r, s) {
      ((r = q1(r)),
        o.context === null ? (o.context = r) : (o.pendingContext = r),
        (o = Rr(t)),
        (o.payload = { element: a }),
        (s = s === void 0 ? null : s),
        s !== null && (o.callback = s),
        (a = qr(e, o, t)),
        a !== null && (na(a, e, t), Zl(a, e, t)));
    }
    function Z0(e, t) {
      if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
        var a = e.retryLane;
        e.retryLane = a !== 0 && a < t ? a : t;
      }
    }
    function fy(e, t) {
      (Z0(e, t), (e = e.alternate) && Z0(e, t));
    }
    function V1(e) {
      if (e.tag === 13 || e.tag === 31) {
        var t = Fs(e, 67108864);
        (t !== null && na(t, e, 67108864), fy(e, 67108864));
      }
    }
    function Y0(e) {
      if (e.tag === 13 || e.tag === 31) {
        var t = La();
        t = vx(t);
        var a = Fs(e, t);
        (a !== null && na(a, e, t), fy(e, t));
      }
    }
    var Sc = !0;
    function YR(e, t, a, o) {
      var r = te.T;
      te.T = null;
      var s = Ie.p;
      try {
        ((Ie.p = 2), dy(e, t, a, o));
      } finally {
        ((Ie.p = s), (te.T = r));
      }
    }
    function QR(e, t, a, o) {
      var r = te.T;
      te.T = null;
      var s = Ie.p;
      try {
        ((Ie.p = 8), dy(e, t, a, o));
      } finally {
        ((Ie.p = s), (te.T = r));
      }
    }
    function dy(e, t, a, o) {
      if (Sc) {
        var r = gx(o);
        if (r === null) (Sg(e, t, o, vc, a), Q0(e, o));
        else if ($R(r, e, t, a, o)) o.stopPropagation();
        else if ((Q0(e, o), t & 4 && -1 < JR.indexOf(e))) {
          for (; r !== null;) {
            var s = Ci(r);
            if (s !== null)
              switch (s.tag) {
                case 3:
                  if (
                    ((s = s.stateNode), s.current.memoizedState.isDehydrated)
                  ) {
                    var n = bs(s.pendingLanes);
                    if (n !== 0) {
                      var i = s;
                      for (i.pendingLanes |= 2, i.entangledLanes |= 2; n;) {
                        var l = 1 << (31 - ya(n));
                        ((i.entanglements[1] |= l), (n &= ~l));
                      }
                      (Lo(s), (Ce & 6) === 0 && ((fc = ga() + 500), Tu(0, !1)));
                    }
                  }
                  break;
                case 31:
                case 13:
                  ((i = Fs(s, 2)), i !== null && na(i, s, 2), Rc(), fy(s, 2));
              }
            if (((s = gx(o)), s === null && Sg(e, t, o, vc, a), s === r)) break;
            r = s;
          }
          r !== null && o.stopPropagation();
        } else Sg(e, t, o, null, a);
      }
    }
    function gx(e) {
      return ((e = Ax(e)), cy(e));
    }
    var vc = null;
    function cy(e) {
      if (((vc = null), (e = Wn(e)), e !== null)) {
        var t = yu(e);
        if (t === null) e = null;
        else {
          var a = t.tag;
          if (a === 13) {
            if (((e = oI(t)), e !== null)) return e;
            e = null;
          } else if (a === 31) {
            if (((e = rI(t)), e !== null)) return e;
            e = null;
          } else if (a === 3) {
            if (t.stateNode.current.memoizedState.isDehydrated)
              return t.tag === 3 ? t.stateNode.containerInfo : null;
            e = null;
          } else t !== e && (e = null);
        }
      }
      return ((vc = e), null);
    }
    function U1(e) {
      switch (e) {
        case "beforetoggle":
        case "cancel":
        case "click":
        case "close":
        case "contextmenu":
        case "copy":
        case "cut":
        case "auxclick":
        case "dblclick":
        case "dragend":
        case "dragstart":
        case "drop":
        case "focusin":
        case "focusout":
        case "input":
        case "invalid":
        case "keydown":
        case "keypress":
        case "keyup":
        case "mousedown":
        case "mouseup":
        case "paste":
        case "pause":
        case "play":
        case "pointercancel":
        case "pointerdown":
        case "pointerup":
        case "ratechange":
        case "reset":
        case "resize":
        case "seeked":
        case "submit":
        case "toggle":
        case "touchcancel":
        case "touchend":
        case "touchstart":
        case "volumechange":
        case "change":
        case "selectionchange":
        case "textInput":
        case "compositionstart":
        case "compositionend":
        case "compositionupdate":
        case "beforeblur":
        case "afterblur":
        case "beforeinput":
        case "blur":
        case "fullscreenchange":
        case "focus":
        case "hashchange":
        case "popstate":
        case "select":
        case "selectstart":
          return 2;
        case "drag":
        case "dragenter":
        case "dragexit":
        case "dragleave":
        case "dragover":
        case "mousemove":
        case "mouseout":
        case "mouseover":
        case "pointermove":
        case "pointerout":
        case "pointerover":
        case "scroll":
        case "touchmove":
        case "wheel":
        case "mouseenter":
        case "mouseleave":
        case "pointerenter":
        case "pointerleave":
          return 8;
        case "message":
          switch (NB()) {
            case lI:
              return 2;
            case uI:
              return 8;
            case Yd:
            case FB:
              return 32;
            case fI:
              return 268435456;
            default:
              return 32;
          }
        default:
          return 32;
      }
    }
    var xx = !1,
      Ur = null,
      Nr = null,
      Fr = null,
      gu = new Map(),
      xu = new Map(),
      wr = [],
      JR =
        "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
          " ",
        );
    function Q0(e, t) {
      switch (e) {
        case "focusin":
        case "focusout":
          Ur = null;
          break;
        case "dragenter":
        case "dragleave":
          Nr = null;
          break;
        case "mouseover":
        case "mouseout":
          Fr = null;
          break;
        case "pointerover":
        case "pointerout":
          gu.delete(t.pointerId);
          break;
        case "gotpointercapture":
        case "lostpointercapture":
          xu.delete(t.pointerId);
      }
    }
    function Ul(e, t, a, o, r, s) {
      return e === null || e.nativeEvent !== s
        ? ((e = {
            blockedOn: t,
            domEventName: a,
            eventSystemFlags: o,
            nativeEvent: s,
            targetContainers: [r],
          }),
          t !== null && ((t = Ci(t)), t !== null && V1(t)),
          e)
        : ((e.eventSystemFlags |= o),
          (t = e.targetContainers),
          r !== null && t.indexOf(r) === -1 && t.push(r),
          e);
    }
    function $R(e, t, a, o, r) {
      switch (t) {
        case "focusin":
          return ((Ur = Ul(Ur, e, t, a, o, r)), !0);
        case "dragenter":
          return ((Nr = Ul(Nr, e, t, a, o, r)), !0);
        case "mouseover":
          return ((Fr = Ul(Fr, e, t, a, o, r)), !0);
        case "pointerover":
          var s = r.pointerId;
          return (gu.set(s, Ul(gu.get(s) || null, e, t, a, o, r)), !0);
        case "gotpointercapture":
          return (
            (s = r.pointerId),
            xu.set(s, Ul(xu.get(s) || null, e, t, a, o, r)),
            !0
          );
      }
      return !1;
    }
    function N1(e) {
      var t = Wn(e.target);
      if (t !== null) {
        var a = yu(t);
        if (a !== null) {
          if (((t = a.tag), t === 13)) {
            if (((t = oI(a)), t !== null)) {
              ((e.blockedOn = t),
                RC(e.priority, function () {
                  Y0(a);
                }));
              return;
            }
          } else if (t === 31) {
            if (((t = rI(a)), t !== null)) {
              ((e.blockedOn = t),
                RC(e.priority, function () {
                  Y0(a);
                }));
              return;
            }
          } else if (
            t === 3 &&
            a.stateNode.current.memoizedState.isDehydrated
          ) {
            e.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
            return;
          }
        }
      }
      e.blockedOn = null;
    }
    function Xd(e) {
      if (e.blockedOn !== null) return !1;
      for (var t = e.targetContainers; 0 < t.length;) {
        var a = gx(e.nativeEvent);
        if (a === null) {
          a = e.nativeEvent;
          var o = new a.constructor(a.type, a);
          ((qg = o), a.target.dispatchEvent(o), (qg = null));
        } else return ((t = Ci(a)), t !== null && V1(t), (e.blockedOn = a), !1);
        t.shift();
      }
      return !0;
    }
    function J0(e, t, a) {
      Xd(e) && a.delete(t);
    }
    function eq() {
      ((xx = !1),
        Ur !== null && Xd(Ur) && (Ur = null),
        Nr !== null && Xd(Nr) && (Nr = null),
        Fr !== null && Xd(Fr) && (Fr = null),
        gu.forEach(J0),
        xu.forEach(J0));
    }
    function kd(e, t) {
      e.blockedOn === t &&
        ((e.blockedOn = null),
        xx ||
          ((xx = !0),
          gt.unstable_scheduleCallback(gt.unstable_NormalPriority, eq)));
    }
    var Ed = null;
    function $0(e) {
      Ed !== e &&
        ((Ed = e),
        gt.unstable_scheduleCallback(gt.unstable_NormalPriority, function () {
          Ed === e && (Ed = null);
          for (var t = 0; t < e.length; t += 3) {
            var a = e[t],
              o = e[t + 1],
              r = e[t + 2];
            if (typeof o != "function") {
              if (cy(o || a) === null) continue;
              break;
            }
            var s = Ci(a);
            s !== null &&
              (e.splice(t, 3),
              (t -= 3),
              Qg(
                s,
                { pending: !0, data: r, method: a.method, action: o },
                o,
                r,
              ));
          }
        }));
    }
    function Si(e) {
      function t(l) {
        return kd(l, e);
      }
      (Ur !== null && kd(Ur, e),
        Nr !== null && kd(Nr, e),
        Fr !== null && kd(Fr, e),
        gu.forEach(t),
        xu.forEach(t));
      for (var a = 0; a < wr.length; a++) {
        var o = wr[a];
        o.blockedOn === e && (o.blockedOn = null);
      }
      for (; 0 < wr.length && ((a = wr[0]), a.blockedOn === null);)
        (N1(a), a.blockedOn === null && wr.shift());
      if (((a = (e.ownerDocument || e).$$reactFormReplay), a != null))
        for (o = 0; o < a.length; o += 3) {
          var r = a[o],
            s = a[o + 1],
            n = r[ia] || null;
          if (typeof s == "function") n || $0(a);
          else if (n) {
            var i = null;
            if (s && s.hasAttribute("formAction")) {
              if (((r = s), (n = s[ia] || null))) i = n.formAction;
              else if (cy(r) !== null) continue;
            } else i = n.action;
            (typeof i == "function"
              ? (a[o + 1] = i)
              : (a.splice(o, 3), (o -= 3)),
              $0(a));
          }
        }
    }
    function F1() {
      function e(s) {
        s.canIntercept &&
          s.info === "react-transition" &&
          s.intercept({
            handler: function () {
              return new Promise(function (n) {
                return (r = n);
              });
            },
            focusReset: "manual",
            scroll: "manual",
          });
      }
      function t() {
        (r !== null && (r(), (r = null)), o || setTimeout(a, 20));
      }
      function a() {
        if (!o && !navigation.transition) {
          var s = navigation.currentEntry;
          s &&
            s.url != null &&
            navigation.navigate(s.url, {
              state: s.getState(),
              info: "react-transition",
              history: "replace",
            });
        }
      }
      if (typeof navigation == "object") {
        var o = !1,
          r = null;
        return (
          navigation.addEventListener("navigate", e),
          navigation.addEventListener("navigatesuccess", t),
          navigation.addEventListener("navigateerror", t),
          setTimeout(a, 100),
          function () {
            ((o = !0),
              navigation.removeEventListener("navigate", e),
              navigation.removeEventListener("navigatesuccess", t),
              navigation.removeEventListener("navigateerror", t),
              r !== null && (r(), (r = null)));
          }
        );
      }
    }
    function my(e) {
      this._internalRoot = e;
    }
    Vc.prototype.render = my.prototype.render = function (e) {
      var t = this._internalRoot;
      if (t === null) throw Error(k(409));
      var a = t.current,
        o = La();
      O1(a, o, e, t, null, null);
    };
    Vc.prototype.unmount = my.prototype.unmount = function () {
      var e = this._internalRoot;
      if (e !== null) {
        this._internalRoot = null;
        var t = e.containerInfo;
        (O1(e.current, 2, null, e, null, null), Rc(), (t[vi] = null));
      }
    };
    function Vc(e) {
      this._internalRoot = e;
    }
    Vc.prototype.unstable_scheduleHydration = function (e) {
      if (e) {
        var t = hI();
        e = { blockedOn: null, target: e, priority: t };
        for (var a = 0; a < wr.length && t !== 0 && t < wr[a].priority; a++);
        (wr.splice(a, 0, e), a === 0 && N1(e));
      }
    };
    var eI = tI.version;
    if (eI !== "19.2.6") throw Error(k(527, eI, "19.2.6"));
    Ie.findDOMNode = function (e) {
      var t = e._reactInternals;
      if (t === void 0)
        throw typeof e.render == "function"
          ? Error(k(188))
          : ((e = Object.keys(e).join(",")), Error(k(268, e)));
      return (
        (e = BB(t)),
        (e = e !== null ? sI(e) : null),
        (e = e === null ? null : e.stateNode),
        e
      );
    };
    var tq = {
      bundleType: 0,
      version: "19.2.6",
      rendererPackageName: "react-dom",
      currentDispatcherRef: te,
      reconcilerVersion: "19.2.6",
    };
    if (
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" &&
      ((Nl = __REACT_DEVTOOLS_GLOBAL_HOOK__),
      !Nl.isDisabled && Nl.supportsFiber)
    )
      try {
        ((Lu = Nl.inject(tq)), (xa = Nl));
      } catch {}
    var Nl;
    Uc.createRoot = function (e, t) {
      if (!aI(e)) throw Error(k(299));
      var a = !1,
        o = "",
        r = Eb,
        s = Bb,
        n = Pb;
      return (
        t != null &&
          (t.unstable_strictMode === !0 && (a = !0),
          t.identifierPrefix !== void 0 && (o = t.identifierPrefix),
          t.onUncaughtError !== void 0 && (r = t.onUncaughtError),
          t.onCaughtError !== void 0 && (s = t.onCaughtError),
          t.onRecoverableError !== void 0 && (n = t.onRecoverableError)),
        (t = R1(e, 1, !1, null, null, a, o, null, r, s, n, F1)),
        (e[vi] = t.current),
        iy(e),
        new my(t)
      );
    };
    Uc.hydrateRoot = function (e, t, a) {
      if (!aI(e)) throw Error(k(299));
      var o = !1,
        r = "",
        s = Eb,
        n = Bb,
        i = Pb,
        l = null;
      return (
        a != null &&
          (a.unstable_strictMode === !0 && (o = !0),
          a.identifierPrefix !== void 0 && (r = a.identifierPrefix),
          a.onUncaughtError !== void 0 && (s = a.onUncaughtError),
          a.onCaughtError !== void 0 && (n = a.onCaughtError),
          a.onRecoverableError !== void 0 && (i = a.onRecoverableError),
          a.formState !== void 0 && (l = a.formState)),
        (t = R1(e, 1, !0, t, a ?? null, o, r, l, s, n, i, F1)),
        (t.context = q1(null)),
        (a = t.current),
        (o = La()),
        (o = vx(o)),
        (r = Rr(o)),
        (r.callback = null),
        qr(a, r, o),
        (a = o),
        (t.current.lanes = a),
        vu(t, a),
        Lo(t),
        (e[vi] = t.current),
        iy(e),
        new Vc(t)
      );
    };
    Uc.version = "19.2.6";
  });
  var _1 = co((RU, G1) => {
    "use strict";
    function H1() {
      if (!(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      ))
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(H1);
        } catch (e) {
          console.error(e);
        }
    }
    (H1(), (G1.exports = z1()));
  });
  var X1 = co((Nc) => {
    "use strict";
    /**
     * @license React
     * react-jsx-runtime.production.js
     *
     * Copyright (c) Meta Platforms, Inc. and affiliates.
     *
     * This source code is licensed under the MIT license found in the
     * LICENSE file in the root directory of this source tree.
     */ var aq = Symbol.for("react.transitional.element"),
      oq = Symbol.for("react.fragment");
    function j1(e, t, a) {
      var o = null;
      if (
        (a !== void 0 && (o = "" + a),
        t.key !== void 0 && (o = "" + t.key),
        "key" in t)
      ) {
        a = {};
        for (var r in t) r !== "key" && (a[r] = t[r]);
      } else a = t;
      return (
        (t = a.ref),
        {
          $$typeof: aq,
          type: e,
          key: o,
          ref: t !== void 0 ? t : null,
          props: a,
        }
      );
    }
    Nc.Fragment = oq;
    Nc.jsx = j1;
    Nc.jsxs = j1;
  });
  var Pe = co((OU, W1) => {
    "use strict";
    W1.exports = X1();
  });
  var K1,
    Mi,
    Fc = S(() => {
      "use client";
      ((K1 = j(oe(), 1)), (Mi = (0, K1.createContext)({})));
    });
  var Q1,
    Wr,
    ku = S(() => {
      "use client";
      ((Q1 = j(oe(), 1)), (Wr = (0, Q1.createContext)(null)));
    });
  function J1(e, t) {
    let a = 0;
    for (let o = 0; o < e.length; o++) {
      let r = e[o][t];
      r !== null && r > a && (a = r);
    }
    return a;
  }
  var Hc,
    $1 = S(() => {
      Hc = class {
        constructor(t) {
          this.stop = () => {
            for (let o of this.animations) o.stop();
          };
          let a = new Set();
          for (let o of t) o && a.add(o.grouped || o);
          this.animations = [...a];
        }
        get finished() {
          return Promise.all(this.animations.map((t) => t.finished));
        }
        getAll(t) {
          return this.animations[0][t];
        }
        attachTimeline(t) {
          let a = this.animations.map((o) => o.attachTimeline(t));
          return () => {
            a.forEach((o, r) => {
              (o && o(), this.animations[r].stop());
            });
          };
        }
        get time() {
          return this.getAll("time");
        }
        set time(t) {
          for (let a of this.animations) a.time = t;
        }
        get speed() {
          return this.getAll("speed");
        }
        set speed(t) {
          for (let a of this.animations) a.speed = t;
        }
        get state() {
          return this.getAll("state");
        }
        get startTime() {
          return this.getAll("startTime");
        }
        get duration() {
          return J1(this.animations, "duration");
        }
        get iterationDuration() {
          return J1(this.animations, "iterationDuration");
        }
        play() {
          for (let t of this.animations) t.play();
        }
        pause() {
          for (let t of this.animations) t.pause();
        }
        cancel() {
          for (let t of this.animations) t.cancel();
        }
        complete() {
          for (let t of this.animations) t.complete();
        }
      };
    });
  var Di,
    eA = S(() => {
      $1();
      Di = class extends Hc {
        then(t, a) {
          return this.finished.finally(t).then(() => {});
        }
      };
    });
  function Eu(e, t) {
    e.indexOf(t) === -1 && e.push(t);
  }
  function _a(e, t) {
    let a = e.indexOf(t);
    a > -1 && e.splice(a, 1);
  }
  var py = S(() => {});
  var xt,
    tA = S(() => {
      xt = (e, t, a) => (a > t ? t : a < e ? e : a);
    });
  function aA(e, t) {
    return t
      ? `${e}. For more information and steps for solving, visit https://motion.dev/troubleshooting/${t}`
      : e;
  }
  var oA = S(() => {});
  var mt,
    rA = S(() => {
      mt = {};
    });
  var Hs,
    sA = S(() => {
      Hs = (e) => /^-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?$/iu.test(e);
    });
  var Gs,
    nA = S(() => {
      Gs = (e) => typeof e == "object" && e !== null;
    });
  var _s,
    iA = S(() => {
      _s = (e) => /^0[^.\s]+$/u.test(e);
    });
  function hy(e) {
    let t;
    return () => (t === void 0 && (t = e()), t);
  }
  var lA = S(() => {});
  var Oe,
    Gc = S(() => {
      Oe = (e) => e;
    });
  var So,
    uA = S(() => {
      So = (...e) => e.reduce((t, a) => (o) => a(t(o)));
    });
  var ja,
    fA = S(() => {
      ja = (e, t, a) => {
        let o = t - e;
        return o ? (a - e) / o : 1;
      };
    });
  var Ca,
    dA = S(() => {
      py();
      Ca = class {
        constructor() {
          this.subscriptions = [];
        }
        add(t) {
          return (Eu(this.subscriptions, t), () => this.remove(t));
        }
        remove(t) {
          _a(this.subscriptions, t);
        }
        notify(t, a, o) {
          let r = this.subscriptions.length;
          if (r)
            if (r === 1) this.subscriptions[0](t, a, o);
            else
              for (let s = 0; s < r; s++) {
                let n = this.subscriptions[s];
                n && n(t, a, o);
              }
        }
        getSize() {
          return this.subscriptions.length;
        }
        clear() {
          this.subscriptions.length = 0;
        }
      };
    });
  var Fe,
    jt,
    cA = S(() => {
      ((Fe = (e) => e * 1e3), (jt = (e) => e / 1e3));
    });
  var Bu,
    mA = S(() => {
      Bu = (e, t) => (t ? e * (1e3 / t) : 0);
    });
  function gy(e, t, a) {
    e || pA.has(t) || (console.warn(aA(t, a)), pA.add(t));
  }
  var pA,
    hA = S(() => {
      oA();
      pA = new Set();
    });
  var gA,
    xA = S(() => {
      gA = (e, t, a) => {
        let o = t - e;
        return ((((a - e) % o) + o) % o) + e;
      };
    });
  function Kr(e, t, a, o) {
    return e === t && a === o
      ? Oe
      : (r) => {
          let s = 0,
            n = 1,
            i = r;
          for (let l = 0; ; l++) {
            (i >= s && i <= n) || (i = (s + n) / 2);
            let u = xy(i, e, a) - r;
            if (u * u < 1e-28 || l === 40) break;
            (u > 0 ? (n = i) : (s = i),
              (i -= (u * 1e-7) / (xy(i + 1e-7, e, a) - r - u)));
          }
          return xy(i, t, o);
        };
  }
  var xy,
    _c = S(() => {
      Gc();
      xy = (e, t, a) => e * (3 * (1 - e) * ((1 - e) * t + e * a) + e * e);
    });
  var jc,
    yy = S(() => {
      jc = (e) => (t) => (t <= 0.5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2);
    });
  var js,
    Xc = S(() => {
      js = (e) => (t) => 1 - e(1 - t);
    });
  var Ly,
    Pu,
    yA,
    Sy = S(() => {
      _c();
      yy();
      Xc();
      ((Ly = Kr(0.33, 1.53, 0.69, 0.99)), (Pu = js(Ly)), (yA = jc(Pu)));
    });
  var LA,
    SA = S(() => {
      Sy();
      LA = (e) =>
        e >= 1
          ? 1
          : (e *= 2) < 1
            ? 0.5 * Pu(e)
            : 0.5 * (2 - Math.pow(2, -10 * (e - 1)));
    });
  var Ru,
    qu,
    vy,
    Cy = S(() => {
      yy();
      Xc();
      ((Ru = (e) => 1 - Math.sin(Math.acos(e))), (qu = js(Ru)), (vy = jc(Ru)));
    });
  var Iy,
    by,
    ki,
    Ay = S(() => {
      _c();
      ((Iy = Kr(0.42, 0, 1, 1)),
        (by = Kr(0, 0, 0.58, 1)),
        (ki = Kr(0.42, 0, 0.58, 1)));
    });
  var er,
    wy = S(() => {
      er = (e) => Array.isArray(e) && typeof e[0] != "number";
    });
  function Ou(e, t) {
    return er(e) ? e[gA(0, e.length, t)] : e;
  }
  var vA = S(() => {
    xA();
    wy();
  });
  var Xs,
    Ty = S(() => {
      Xs = (e) => Array.isArray(e) && typeof e[0] == "number";
    });
  var rq,
    sq,
    tr,
    CA = S(() => {
      Gc();
      SA();
      Sy();
      Cy();
      _c();
      Ay();
      Ty();
      ((rq = {
        linear: Oe,
        easeIn: Iy,
        easeInOut: ki,
        easeOut: by,
        circIn: Ru,
        circInOut: vy,
        circOut: qu,
        backIn: Pu,
        backInOut: yA,
        backOut: Ly,
        anticipate: LA,
      }),
        (sq = (e) => typeof e == "string"),
        (tr = (e) => {
          if (Xs(e)) {
            typeof process < "u";
            let [t, a, o, r] = e;
            return Kr(t, a, o, r);
          } else if (sq(e)) return (typeof process < "u", rq[e]);
          return e;
        }));
    });
  var J = S(() => {
    py();
    tA();
    rA();
    sA();
    nA();
    iA();
    lA();
    Gc();
    uA();
    fA();
    dA();
    cA();
    mA();
    hA();
    Cy();
    Ay();
    Xc();
    vA();
    Ty();
    wy();
    CA();
  });
  var Ae,
    vo = S(() => {
      Ae = { delta: 0, timestamp: 0, isProcessing: !1 };
    });
  function nq() {
    Wc = void 0;
  }
  var Wc,
    ue,
    Ia = S(() => {
      J();
      vo();
      ue = {
        now: () => (
          Wc === void 0 &&
            ue.set(
              Ae.isProcessing || mt.useManualTiming
                ? Ae.timestamp
                : performance.now(),
            ),
          Wc
        ),
        set: (e) => {
          ((Wc = e), queueMicrotask(nq));
        },
      };
    });
  function lq(e, t, a) {
    let o = Math.max(t - iq, 0);
    return Bu(a - e(o), t - o);
  }
  function IA(e, t, a = 0) {
    return t <= 0
      ? a
      : e.velocity
        ? e.velocity(t)
        : lq((o) => e.next(o).value, t, e.next(t).value);
  }
  var iq,
    bA = S(() => {
      J();
      iq = 5;
    });
  var Ws,
    Kc = S(() => {
      Ws = (e) => e.startsWith("--");
    });
  function Ks(e, t, a) {
    Ws(t) ? e.style.setProperty(t, a) : (e.style[t] = a);
  }
  var AA,
    wA,
    Zc = S(() => {
      Kc();
      ((AA = (e, t, a) => e.animate(t, a)),
        (wA = (e, t, a) => new Animation(new KeyframeEffect(e, t, a))));
    });
  function Ei(e, { repeat: t, repeatType: a = "loop" }, o, r = 1) {
    let s,
      n,
      i = 0;
    for (let f = 0; f < e.length; f++) {
      let c = e[f];
      c !== null && (i++ || (s = c), (n = c));
    }
    let u = r < 0 || (t && a !== "loop" && t % 2 === 1) ? 0 : i - 1;
    return !u || o === void 0 ? (u ? n : s) : o;
  }
  var My = S(() => {});
  var Zs,
    Yc = S(() => {
      Zs = (e, t, a = 10) => {
        let o = "",
          r = Math.max(Math.round(t / a), 2);
        for (let s = 0; s < r; s++)
          o += Math.round(e(s / (r - 1)) * 1e4) / 1e4 + ", ";
        return `linear(${o.substring(0, o.length - 2)})`;
      };
    });
  function Zr(e, t = 50, a = 2e4, o) {
    let r = 0,
      s = e.next(r);
    for (o?.push(s.value); !s.done && r < a;)
      ((r += t), (s = e.next(r)), o?.push(s.value));
    return r >= a ? 1 / 0 : r;
  }
  var Vu = S(() => {});
  function Ys(e, t = 100, a) {
    let { keyframes: o, velocity: r } = e,
      s = o && o[o.length - 1] - o[0],
      n = a({ ...e, velocity: r && s ? (r * t) / s : r, keyframes: [0, t] }),
      i = Math.min(Zr(n), 2e4);
    return {
      type: "keyframes",
      ease: (l) => n.next(i * l).value / t,
      duration: jt(i),
    };
  }
  var Qc = S(() => {
    J();
    Vu();
  });
  function PA(e, t) {
    if (!(e > 1)) return 1;
    let a = Math.sqrt(e * e - 1),
      o = e - a,
      r = e + a,
      s = 2 * a * Math.exp(-t) * (1 + t);
    return (
      RA(
        (n) => r * Math.exp(-o * n) - o * Math.exp(-r * n) - s,
        (n) => Math.exp(-r * n) - Math.exp(-o * n),
        t,
      ) / t
    );
  }
  function By(e, t) {
    return e * Math.sqrt(1 - t * t);
  }
  function RA(e, t, a) {
    let o = a;
    for (let r = 1; r < yq; r++) o = o - e(o) / t(o);
    return o;
  }
  function Lq({ duration: e = fq, bounce: t = EA }) {
    let a,
      o,
      r = BA(t);
    ((e = xt(gq, xq, jt(e))),
      r < 1
        ? ((a = (u) => {
            let f = u * r,
              c = f * e,
              d = By(u, r),
              m = Math.exp(-c);
            return ky - (f / d) * m;
          }),
          (o = (u) => {
            let c = u * r * e,
              d = r * r * u * u * e,
              m = Math.exp(-c),
              y = By(u * u, r);
            return ((-a(u) + ky > 0 ? -1 : 1) * -d * m) / y;
          }))
        : ((a = (u) => {
            let f = Math.exp(-u * e),
              c = u * e + 1;
            return -ky + f * c;
          }),
          (o = (u) => {
            let f = Math.exp(-u * e),
              c = -u * (e * e);
            return f * c;
          })));
    let s = 5 / e,
      n = RA(a, o, s),
      i = n * PA(r, n * e),
      l = i * i;
    return { stiffness: l, damping: r * 2 * Math.sqrt(l), duration: Fe(e) };
  }
  function Ey(e, t) {
    if (Py(e, t)) return e;
  }
  function Jc(e) {
    let t = Ey(e.stiffness),
      a = Ey(e.damping, !0),
      o = Ey(e.mass),
      r = {
        ...e,
        stiffness: t ?? TA,
        damping: a ?? MA,
        mass: o ?? uq,
        isResolvedFromDuration: !1,
        isTimeDefined:
          (t ?? a ?? o) === void 0 &&
          (e.duration !== void 0 || e.bounce !== void 0),
      };
    if (r.isTimeDefined) {
      if (e.visualDuration) {
        let s = BA(e.bounce || 0),
          n =
            ((2 * Math.PI) / (e.visualDuration * 1.2)) *
            PA(s, (2 * Math.PI) / 1.2);
        ((r.stiffness = n * n), (r.damping = 2 * s * Math.sqrt(r.stiffness)));
      } else (Object.assign(r, Lq(r)), (r.isResolvedFromDuration = !0));
      (!Py(r.stiffness) || !Py(r.damping, !0)) &&
        ((r.stiffness = TA), (r.damping = MA));
    }
    return r;
  }
  function kA(e = dq, t = EA) {
    let a =
        typeof e != "object"
          ? { visualDuration: e, keyframes: [0, 1], bounce: t }
          : e,
      o = a.keyframes[0],
      r = a.keyframes[a.keyframes.length - 1],
      s = { done: !1, value: o },
      {
        stiffness: n,
        damping: i,
        mass: l,
        duration: u,
        isResolvedFromDuration: f,
        isTimeDefined: c,
      } = Jc(a),
      d = (C) => (f ? 0 : -jt(C)),
      m = i / (2 * Math.sqrt(n * l)),
      y = jt(Math.sqrt(n / l)),
      g = m * y,
      L = {
        target: r,
        delta: r - o,
        velocity: d(a.velocity) || 0,
        restSpeed: 0,
        restDelta: 0,
      },
      h = () => {
        let C = Math.abs(L.delta) < 5;
        ((L.restSpeed = a.restSpeed || (C ? cq : mq)),
          (L.restDelta = a.restDelta || (C ? pq : hq)));
      };
    h();
    let p, x, v;
    if (m < 1) {
      let C = By(y, m),
        I = { A: 0, sinC: 0, cosC: 0, t: -1, env: 0, sin: 0, cos: 0 };
      v = () => {
        ((I.A = (L.velocity + g * L.delta) / C),
          (I.sinC = g * I.A + L.delta * C),
          (I.cosC = g * L.delta - I.A * C));
      };
      let w = (A) => {
        A !== I.t &&
          ((I.t = A),
          (I.env = Math.exp(-g * A)),
          (I.sin = Math.sin(C * A)),
          (I.cos = Math.cos(C * A)));
      };
      ((p = (A) => (w(A), L.target - I.env * (I.A * I.sin + L.delta * I.cos))),
        (x = (A) => (w(A), I.env * (I.sinC * I.sin + I.cosC * I.cos))));
    } else if (m === 1) {
      let C = { C: 0 };
      ((v = () => {
        C.C = L.velocity + y * L.delta;
      }),
        (p = (I) => L.target - Math.exp(-y * I) * (L.delta + C.C * I)),
        (x = (I) => Math.exp(-y * I) * (y * C.C * I - L.velocity)));
    } else {
      let C = y * Math.sqrt(m * m - 1),
        I = g - C,
        w = g + C,
        A = C < 1 || c ? 1 / 0 : 300 / C,
        N = (R, X) => Math.exp(X > A ? (g - R) * A - g * X : -R * X),
        B = { S: 0, F: 0 };
      ((v = () => {
        let R = (L.velocity + g * L.delta) / C;
        ((B.S = (L.delta + R) / 2), (B.F = (L.delta - R) / 2));
      }),
        (p = (R) => L.target - B.S * N(I, R) - B.F * N(w, R)),
        (x = (R) => I * B.S * N(I, R) + w * B.F * N(w, R)));
    }
    v();
    let b = (f && u) || null,
      T = {
        calculatedDuration: b,
        retarget: (C, I) => {
          ((L.target = C[C.length - 1]),
            (L.delta = L.target - C[0]),
            (L.velocity = d(I)),
            (a.restSpeed && a.restDelta) || h(),
            (T.calculatedDuration = b),
            (s.done = !1),
            v());
        },
        velocity: (C) => Fe(x(C)),
        next: (C) => {
          let I = p(C);
          if (f) s.done = C >= u;
          else {
            let w = Fe(x(C));
            s.done =
              Math.abs(w) <= L.restSpeed &&
              Math.abs(L.target - I) <= L.restDelta;
          }
          return ((s.value = s.done ? L.target : I), s);
        },
        toString: () => {
          let C = Math.min(Zr(T), 2e4),
            I = Zs((w) => T.next(C * w).value, C, 30);
          return C + "ms " + I;
        },
      };
    return T;
  }
  var TA,
    MA,
    uq,
    fq,
    EA,
    dq,
    cq,
    mq,
    pq,
    hq,
    gq,
    xq,
    DA,
    BA,
    yq,
    ky,
    Py,
    Xt,
    Yr = S(() => {
      J();
      Yc();
      Vu();
      Qc();
      ((TA = 100),
        (MA = 10),
        (uq = 1),
        (fq = 800),
        (EA = 0.3),
        (dq = 0.3),
        (cq = 0.01),
        (mq = 2),
        (pq = 0.005),
        (hq = 0.5),
        (gq = 0.01),
        (xq = 10),
        (DA = 0.05),
        (BA = (e) => (e < 0 ? 1 / Math.max(1 + e, DA) : Math.max(1 - e, DA))));
      yq = 12;
      ky = 0.001;
      Py = (e, t) => (t ? e >= 0 : e > 0) && e < 1 / 0;
      Xt = Object.assign(kA, {
        applyToOptions: (e) => {
          let t = Ys(e, 100, kA);
          return (
            (e.ease = t.ease),
            (e.duration = Fe(t.duration)),
            (e.type = "keyframes"),
            e
          );
        },
      });
    });
  function Qs({
    keyframes: e,
    velocity: t = 0,
    power: a = 0.8,
    timeConstant: o = 325,
    bounceDamping: r = 10,
    bounceStiffness: s = 500,
    modifyTarget: n,
    min: i,
    max: l,
    restDelta: u = 0.5,
    restSpeed: f,
  }) {
    let c = e[0],
      d = { done: !1, value: c },
      m = (C) => C < i || C > l,
      y = (C) =>
        i === void 0
          ? l
          : l === void 0 || Math.abs(i - C) < Math.abs(l - C)
            ? i
            : l,
      g = a * t,
      L = c + g,
      h = n ? n(L) : L;
    h !== L && (g = h - c);
    let p = (C) => -g * Math.exp(-C / o),
      x = (C) => {
        let I = p(C);
        ((d.done = Math.abs(I) <= u), (d.value = d.done ? h : C ? h + I : c));
      },
      v,
      b,
      T = (C) => {
        m(d.value) &&
          ((v = C),
          (b = Xt({
            keyframes: [d.value, y(d.value)],
            velocity: (-p(C) / o) * 1e3,
            damping: r,
            stiffness: s,
            restDelta: u,
            restSpeed: f,
          })));
      };
    return (
      T(0),
      {
        calculatedDuration: null,
        next: (C) => {
          let I = !1;
          return (
            !b && v === void 0 && ((I = !0), x(C), T(C)),
            v !== void 0 && C >= v ? b.next(C - v) : (!I && x(C), d)
          );
        },
      }
    );
  }
  var Ry = S(() => {
    Yr();
  });
  var $c,
    qA = S(() => {
      $c = [
        "setup",
        "read",
        "resolveKeyframes",
        "preUpdate",
        "update",
        "preRender",
        "render",
        "postRender",
      ];
    });
  function OA(e) {
    let t = new Set(),
      a = new Set(),
      o = !1,
      r = !1,
      s,
      n = new Set(),
      i;
    function l(f) {
      n.has(f) && (a.add(f), e());
      try {
        (s = f)(i);
      } catch (c) {
        queueMicrotask(() => {
          throw c;
        });
      }
    }
    let u = {
      schedule: (f, c = !1, d = !1) => {
        let m = d && o,
          y = m ? t : a;
        return (c && n.add(f), m && f !== s && y.delete(f), y.add(f), f);
      },
      cancel: (f) => {
        (a.delete(f), n.delete(f));
      },
      process: (f) => {
        if (((i = f), o)) {
          r = !0;
          return;
        }
        o = !0;
        let c = t;
        ((t = a),
          (a = c),
          t.forEach(l),
          t.clear(),
          (s = void 0),
          (o = !1),
          r && ((r = !1), u.process(f)));
      },
    };
    return u;
  }
  var VA = S(() => {});
  function em(e, t, a = { delta: 0, timestamp: 0, isProcessing: !1 }) {
    let o = !1,
      r = !0,
      s = () => (o = !0),
      n = {},
      i = {};
    for (let x of $c) {
      let v = (n[x] = OA(s));
      i[x] = (b, T = !1, C = !1) => (o || h(), v.schedule(b, T, C));
    }
    let {
        setup: l,
        read: u,
        resolveKeyframes: f,
        preUpdate: c,
        update: d,
        preRender: m,
        render: y,
        postRender: g,
      } = n,
      L = () => {
        let x = mt.useManualTiming,
          v = x ? a.timestamp : performance.now();
        ((o = !1),
          x ||
            (a.delta = r
              ? 1e3 / 60
              : Math.max(Math.min(v - a.timestamp, Sq), 1)),
          (a.timestamp = v),
          (a.isProcessing = !0),
          l.process(a),
          u.process(a),
          f.process(a),
          c.process(a),
          d.process(a),
          m.process(a),
          y.process(a),
          g.process(a),
          (a.isProcessing = !1),
          o && t && ((r = !1), e(L)));
      },
      h = () => {
        ((o = !0), (r = !0), a.isProcessing || e(L));
      };
    return {
      schedule: i,
      cancel: (x) => {
        for (let v = 0; v < $c.length; v++) n[$c[v]].cancel(x);
      },
      state: a,
      steps: n,
    };
  }
  var Sq,
    qy = S(() => {
      J();
      qA();
      VA();
      Sq = 40;
    });
  var Oy,
    Z,
    Ye,
    Uu,
    yt = S(() => {
      J();
      qy();
      vo();
      ((Oy = em(
        typeof requestAnimationFrame < "u" ? requestAnimationFrame : Oe,
        !0,
        Ae,
      )),
        (Z = Oy.schedule),
        (Ye = Oy.cancel),
        (Uu = Oy.steps));
    });
  var UA,
    NA = S(() => {
      Ia();
      vo();
      yt();
      UA = (e) => {
        let t = ({ timestamp: a }) => e(a);
        return {
          start: (a = !0) => Z.update(t, a),
          stop: () => Ye(t),
          now: () => (Ae.isProcessing ? Ae.timestamp : ue.now()),
        };
      };
    });
  var Co,
    Nu = S(() => {
      Co = (e) => Math.round(e * 1e5) / 1e5;
    });
  function tm(e) {
    return typeof e != "string" ? !1 : e.split("/*")[0].includes("var(--");
  }
  var FA,
    zA,
    vq,
    Qr,
    Cq,
    Bi = S(() => {
      ((FA = (e) => (t) => typeof t == "string" && t.startsWith(e)),
        (zA = FA("--")),
        (vq = FA("var(--")),
        (Qr = (e) => (vq(e) ? Cq.test(e.split("/*")[0].trim()) : !1)),
        (Cq =
          /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu));
    });
  var Vy,
    am,
    ar,
    Fu,
    Js = S(() => {
      J();
      ((Vy = (e) => typeof e == "number"),
        (am = { test: Vy, parse: parseFloat, transform: (e) => e }),
        (ar = { test: Vy, parse: parseFloat, transform: (e) => xt(0, 1, e) }),
        (Fu = {
          test: Vy,
          parse: parseFloat,
          transform: (e) => e,
          default: 1,
        }));
    });
  var om,
    Uy = S(() => {
      om = /-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/giu;
    });
  var HA,
    GA = S(() => {
      HA =
        /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))$/iu;
    });
  var Pi,
    rm,
    sm = S(() => {
      Uy();
      GA();
      ((Pi = (e, t) => (a) =>
        !!(
          (typeof a == "string" && HA.test(a) && a.startsWith(e)) ||
          (t && a != null && Object.prototype.hasOwnProperty.call(a, t))
        )),
        (rm = (e, t, a) => (o) => {
          if (typeof o != "string") return o;
          let [r, s, n, i] = o.match(om);
          return {
            [e]: parseFloat(r),
            [t]: parseFloat(s),
            [a]: parseFloat(n),
            alpha: i !== void 0 ? parseFloat(i) : 1,
          };
        }));
    });
  var Ny,
    Fy,
    Jr,
    nm = S(() => {
      J();
      Js();
      Nu();
      sm();
      ((Ny = {
        test: (e) => typeof e == "number",
        parse: parseFloat,
        transform: (e) => Math.round(xt(0, 255, e)),
      }),
        (Fy = ({ red: e, green: t, blue: a, alpha: o = 1 }) =>
          "rgba(" +
          Ny.transform(e) +
          ", " +
          Ny.transform(t) +
          ", " +
          Ny.transform(a) +
          ", " +
          Co(ar.transform(o)) +
          ")"),
        (Jr = {
          test: Pi("rgb", "red"),
          parse: rm("red", "green", "blue"),
          transform: Fy,
        }));
    });
  function Iq(e) {
    let t = e.length > 5 ? 2 : 1,
      a = im(e, 3, t);
    return {
      red: parseInt(im(e, 0, t), 16),
      green: parseInt(im(e, 1, t), 16),
      blue: parseInt(im(e, 2, t), 16),
      alpha: a ? parseInt(a, 16) / 255 : 1,
    };
  }
  var im,
    zu,
    zy = S(() => {
      nm();
      sm();
      im = (e, t, a) => {
        let o = e.substring(1 + t * a, 1 + (t + 1) * a);
        return a > 1 ? o : o + o;
      };
      zu = { test: Pi("#"), parse: Iq, transform: Fy };
    });
  var Hu,
    ao,
    Wt,
    G,
    _A,
    jA,
    Hy,
    oo = S(() => {
      ((Hu = (e) => ({
        test: (t) =>
          typeof t == "string" && t.endsWith(e) && t.split(" ").length === 1,
        parse: parseFloat,
        transform: (t) => `${t}${e}`,
      })),
        (ao = Hu("deg")),
        (Wt = Hu("%")),
        (G = Hu("px")),
        (_A = Hu("vh")),
        (jA = Hu("vw")),
        (Hy = {
          ...Wt,
          parse: (e) => Wt.parse(e) / 100,
          transform: (e) => Wt.transform(e * 100),
        }));
    });
  var $r,
    Gy = S(() => {
      Js();
      oo();
      Nu();
      sm();
      $r = {
        test: Pi("hsl", "hue"),
        parse: rm("hue", "saturation", "lightness"),
        transform: ({ hue: e, saturation: t, lightness: a, alpha: o = 1 }) =>
          "hsla(" +
          Math.round(e) +
          ", " +
          Wt.transform(Co(t)) +
          ", " +
          Wt.transform(Co(a)) +
          ", " +
          Co(ar.transform(o)) +
          ")",
      };
    });
  var ro,
    _y = S(() => {
      zy();
      Gy();
      nm();
      ro = {
        test: (e) => Jr.test(e) || zu.test(e) || $r.test(e),
        parse: (e) =>
          Jr.test(e) ? Jr.parse(e) : $r.test(e) ? $r.parse(e) : zu.parse(e),
        transform: (e) =>
          typeof e == "string"
            ? e
            : e.hasOwnProperty("red")
              ? Jr.transform(e)
              : $r.transform(e),
        getAnimatableNone: (e) => {
          let t = ro.parse(e);
          return ((t.alpha = 0), ro.transform(t));
        },
      };
    });
  function wq(e) {
    return isNaN(e) && typeof e == "string" && jy(e);
  }
  function jy(e) {
    let t = e.toString();
    return bq.test(t) || Aq.test(t);
  }
  function es(e) {
    let t = e.toString(),
      a = [],
      o = { color: [], number: [], var: [] },
      r = [],
      s = 0,
      i = t
        .replace(
          Dq,
          (l) => (
            ro.test(l)
              ? (o.color.push(s), r.push(KA), a.push(ro.parse(l)))
              : l.startsWith(Mq)
                ? (o.var.push(s), r.push(Tq), a.push(l))
                : (o.number.push(s), r.push(WA), a.push(parseFloat(l))),
            ++s,
            XA
          ),
        )
        .split(XA);
    return { values: a, split: i, indexes: o, types: r };
  }
  function kq(e) {
    return es(e).values;
  }
  function Ri({ split: e, types: t }) {
    let a = e.length;
    return (o) => {
      let r = "";
      for (let s = 0; s < a; s++)
        if (((r += e[s]), o[s] !== void 0)) {
          let n = t[s];
          n === WA
            ? (r += Co(o[s]))
            : n === KA
              ? (r += ro.transform(o[s]))
              : (r += o[s]);
        }
      return r;
    };
  }
  function Eq(e) {
    return Ri(es(e));
  }
  function Pq(e) {
    let t = es(e);
    return Ri(t)(t.values.map((o, r) => Bq(o, t.split[r])));
  }
  var bq,
    Aq,
    WA,
    KA,
    Tq,
    Mq,
    XA,
    Dq,
    Bq,
    Ft,
    Io = S(() => {
      _y();
      Nu();
      ((bq = /-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/),
        (Aq =
          /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))/i));
      ((WA = "number"),
        (KA = "color"),
        (Tq = "var"),
        (Mq = "var("),
        (XA = "${}"),
        (Dq =
          /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?(?![a-z]*\()/giu));
      Bq = (e, t) =>
        typeof e == "number"
          ? t?.trim().endsWith("/")
            ? e
            : 0
          : ro.test(e)
            ? ro.getAnimatableNone(e)
            : e;
      Ft = {
        test: wq,
        parse: kq,
        createTransformer: Eq,
        getAnimatableNone: Pq,
      };
    });
  function Xy(e, t, a) {
    return (
      a < 0 && (a += 1),
      a > 1 && (a -= 1),
      a < 1 / 6
        ? e + (t - e) * 6 * a
        : a < 1 / 2
          ? t
          : a < 2 / 3
            ? e + (t - e) * (2 / 3 - a) * 6
            : e
    );
  }
  function ZA({ hue: e, saturation: t, lightness: a, alpha: o }) {
    ((e /= 360), (t /= 100), (a /= 100));
    let r = 0,
      s = 0,
      n = 0;
    if (!t) r = s = n = a;
    else {
      let i = a < 0.5 ? a * (1 + t) : a + t - a * t,
        l = 2 * a - i;
      ((r = Xy(l, i, e + 1 / 3)), (s = Xy(l, i, e)), (n = Xy(l, i, e - 1 / 3)));
    }
    return {
      red: Math.round(r * 255),
      green: Math.round(s * 255),
      blue: Math.round(n * 255),
      alpha: o,
    };
  }
  var YA = S(() => {});
  function qi(e, t) {
    return (a) => (a > 0 ? t : e);
  }
  var Wy = S(() => {});
  var de,
    Ky,
    ua = S(() => {
      ((de = (e, t, a) => e + (t - e) * a),
        (Ky = (e, t) => (a) => de(e, t, a)));
    });
  function QA(e) {
    let t = qq(e);
    if (!t) return !1;
    let a = t.parse(e);
    return (t === $r && (a = ZA(a)), a);
  }
  var Zy,
    Rq,
    qq,
    Yy,
    JA = S(() => {
      zy();
      Gy();
      YA();
      nm();
      Wy();
      ua();
      ((Zy = (e, t, a) => {
        let o = e * e,
          r = a * (t * t - o) + o;
        return r < 0 ? 0 : Math.sqrt(r);
      }),
        (Rq = [zu, Jr, $r]),
        (qq = (e) => Rq.find((t) => t.test(e))));
      Yy = (e, t) => {
        let a = QA(e),
          o = QA(t);
        if (!a || !o) return qi(e, t);
        let r = { ...a };
        return (s) => (
          (r.red = Zy(a.red, o.red, s)),
          (r.green = Zy(a.green, o.green, s)),
          (r.blue = Zy(a.blue, o.blue, s)),
          (r.alpha = de(a.alpha, o.alpha, s)),
          Jr.transform(r)
        );
      };
    });
  function $A(e, t) {
    return lm.has(e) ? (a) => (a <= 0 ? e : t) : (a) => (a >= 1 ? t : e);
  }
  var lm,
    ew = S(() => {
      lm = new Set(["none", "hidden"]);
    });
  function um(e) {
    return typeof e == "number"
      ? Ky
      : typeof e == "string"
        ? Qr(e)
          ? qi
          : ro.test(e)
            ? Yy
            : Uq
        : Array.isArray(e)
          ? tw
          : typeof e == "object"
            ? ro.test(e)
              ? Yy
              : Oq
            : qi;
  }
  function tw(e, t) {
    let a = [...e],
      o = a.length,
      r = e.map((s, n) => um(s)(s, t[n]));
    return (s) => {
      for (let n = 0; n < o; n++) a[n] = r[n](s);
      return a;
    };
  }
  function Oq(e, t) {
    let a = { ...e, ...t },
      o = {};
    for (let r in a)
      e[r] !== void 0 && t[r] !== void 0 && (o[r] = um(e[r])(e[r], t[r]));
    return (r) => {
      for (let s in o) a[s] = o[s](r);
      return a;
    };
  }
  function Vq(e, t) {
    let a = [],
      o = { color: 0, var: 0, number: 0 };
    for (let r = 0; r < t.values.length; r++) {
      let s = t.types[r],
        n = e.indexes[s][o[s]],
        i = e.values[n] ?? 0;
      ((a[r] = i), o[s]++);
    }
    return a;
  }
  var Uq,
    aw = S(() => {
      J();
      Bi();
      _y();
      Io();
      JA();
      Wy();
      ua();
      ew();
      Uq = (e, t) => {
        let a = es(e),
          o = es(t);
        return a.indexes.var.length === o.indexes.var.length &&
          a.indexes.color.length === o.indexes.color.length &&
          a.indexes.number.length >= o.indexes.number.length
          ? (lm.has(e) && !o.values.length) || (lm.has(t) && !a.values.length)
            ? $A(e, t)
            : So(tw(Vq(a, o), o.values), Ri(o))
          : qi(e, t);
      };
    });
  function Nq(e, t) {
    let a = ow.exec(e);
    if (!a) return;
    let o = ow.exec(t);
    if (!o || a[2] !== o[2]) return;
    let r = a[2],
      s = parseFloat(a[1]),
      n = parseFloat(o[1]);
    return (i) => Co(de(s, n, i)) + r;
  }
  function Oi(e, t, a) {
    if (typeof e == "number" && typeof t == "number" && typeof a == "number")
      return de(e, t, a);
    if (typeof e == "string" && typeof t == "string") {
      let r = Nq(e, t);
      if (r) return r;
    }
    return um(e)(e, t);
  }
  var ow,
    fm = S(() => {
      Nu();
      aw();
      ua();
      ow = /^(-?(?:\d+(?:\.\d*)?|\.\d+))([a-z%]*)$/iu;
    });
  function Fq(e, t, a) {
    let o = [],
      r = mt.mix || Oi,
      s = e.length - 1;
    for (let n = 0; n < s; n++) {
      let i = a?.(e[n], e[n + 1]) || r(e[n], e[n + 1]);
      if (t) {
        let l = Array.isArray(t) ? t[n] || Oe : t;
        i = So(l, i);
      }
      o.push(i);
    }
    return o;
  }
  function dm(e, t, { clamp: a = !0, ease: o, mixer: r } = {}) {
    let s = e.length;
    if (s === 1) return () => t[0];
    if (s === 2 && t[0] === t[1]) return () => t[1];
    let n = e[0] === e[1];
    e[0] > e[s - 1] && ((e = [...e].reverse()), (t = [...t].reverse()));
    let i = Fq(t, o, r),
      l = i.length,
      u = (f) => {
        if (n && f < e[0]) return t[0];
        let c = 0;
        if (l > 1) for (; c < e.length - 2 && !(f < e[c + 1]); c++);
        let d = ja(e[c], e[c + 1], f);
        return i[c](d);
      };
    return a ? (f) => u(xt(e[0], e[s - 1], f)) : u;
  }
  var Qy = S(() => {
    J();
    fm();
  });
  function $s(e) {
    let t = [0],
      a = e.length - 1;
    for (let o = 1; o <= a; o++) t.push(o / a);
    return t;
  }
  var cm = S(() => {});
  function rw(e, t) {
    return e.map((a) => a * t);
  }
  var sw = S(() => {});
  function zq(e, t) {
    return e.map(() => t || ki).splice(0, e.length - 1);
  }
  function Xa(e) {
    return Hq(e, Oi, dm);
  }
  function Hq(
    {
      duration: e = 300,
      keyframes: t,
      times: a,
      ease: o = "easeInOut",
      mixer: r,
    },
    s,
    n,
  ) {
    let i = typeof t[0] == "number" ? void 0 : r,
      l = er(o) ? o.map(tr) : tr(o) || ki,
      u = { done: !1, value: t[0] },
      f = n ? -1 : 0;
    if (n && !i) {
      for (let y = 1; y < t.length; y++)
        if (t[y] !== t[y - 1]) {
          if (f >= 0) {
            f = -2;
            break;
          }
          f = y - 1;
        }
    }
    let c = a && a.length === t.length ? a : $s(t);
    if (f >= 0 || !n) {
      let y = c[f] * e,
        g = c[f + 1] * e,
        L = t[f],
        h = t[f + 1],
        p = Array.isArray(l) ? l[f] : l,
        x = (mt.mix || s)(L, h),
        v = t.length - 2;
      return {
        calculatedDuration: e,
        next: (b) => (
          (u.value =
            f && b < y
              ? x(0)
              : f < v && (b >= g || !e)
                ? typeof h == "number"
                  ? h
                  : x(1)
                : x(p(b >= g || !e ? 1 : b <= y ? 0 : (b - y) / (g - y)))),
          (u.done = b >= e),
          u
        ),
      };
    }
    let d = rw(c, e),
      m = n(d, t, { ease: Array.isArray(l) ? l : zq(t, l), mixer: i });
    return {
      calculatedDuration: e,
      next: (y) => ((u.value = m(y)), (u.done = y >= e), u),
    };
  }
  var mm = S(() => {
    J();
    Qy();
    fm();
    cm();
    sw();
  });
  function pm(e, t) {
    let { type: a } = e;
    typeof a == "string" &&
      (e.type = a === "tween" || a === "keyframes" ? t : Gq[a]);
  }
  var Gq,
    Jy = S(() => {
      Ry();
      Yr();
      Gq = { decay: Qs, inertia: Qs, spring: Xt };
    });
  function en(e, t) {
    let { options: a } = e;
    pm(a, Xa);
    let {
        type: o,
        repeat: r = 0,
        repeatDelay: s = 0,
        repeatType: n,
        velocity: i = 0,
      } = a,
      { keyframes: l } = a,
      u = o || Xa;
    if (t && u === Xa && n !== "mirror") {
      (nw(e, a.duration ?? 300, r, s),
        (e.generator = void 0),
        (e.mixKeyframes = void 0));
      return;
    }
    if (((e.mixKeyframes = void 0), u !== Xa && typeof l[0] != "number")) {
      let c = a.mixer?.(l[0], l[1]) || Oi(l[0], l[1]);
      ((e.mixKeyframes = (d) => c(d / 100)), (l = [0, 100]));
    }
    let f = u(l === a.keyframes ? a : { ...a, keyframes: l });
    (n === "mirror" &&
      (e.mirroredGenerator = u({
        ...a,
        keyframes: [...l].reverse(),
        velocity: -i,
      })),
      f.calculatedDuration === null && (f.calculatedDuration = Zr(f)),
      nw(e, f.calculatedDuration, r, s),
      (e.generator = f));
  }
  function nw(e, t, a, o) {
    ((e.calculatedDuration = t),
      (e.resolvedDuration = t + o),
      (e.totalDuration = e.resolvedDuration * (a + 1) - o));
  }
  function $y(e, t, a) {
    let {
        generator: o,
        totalDuration: r,
        mixKeyframes: s,
        mirroredGenerator: n,
        resolvedDuration: i,
      } = e,
      { keyframes: l, repeat: u, repeatType: f, repeatDelay: c } = e.options;
    if (a) {
      let g = e.delayState || (e.delayState = { done: !1, value: void 0 });
      return ((g.value = l[0]), g);
    }
    let d = t,
      m = o;
    if (u) {
      let g = Math.min(t, r) / i,
        L = Math.floor(g),
        h = g % 1;
      (!h && g >= 1 && (h = 1),
        h === 1 && L--,
        (L = Math.min(L, u + 1)),
        L % 2 &&
          (f === "reverse"
            ? ((h = 1 - h), c && (h -= c / i))
            : f === "mirror" && (m = n)),
        (d = xt(0, 1, h) * i));
    }
    let y = m.next(d);
    return (s && (y.value = s(y.value)), y);
  }
  var eL = S(() => {
    J();
    fm();
    mm();
    Vu();
    Jy();
  });
  var _q,
    hm,
    tL = S(() => {
      J();
      ((_q = 40), (hm = (e, t) => (t - e > _q && !mt.useManualTiming ? t : e)));
    });
  function iw(e, t) {
    return {
      kind: e,
      animation: t,
      timestamp: ue.now(),
      frameTimestamp: Ae.timestamp,
      frameIsProcessing: Ae.isProcessing,
    };
  }
  function lw(e, t, a) {
    let o = globalThis.__MOTION_INSPECT__;
    if (o)
      try {
        o({ ...iw("animation-start", e), options: a ? { ...t, ...a } : t });
      } catch {}
  }
  function uw(e, t) {
    let a = globalThis.__MOTION_INSPECT__;
    if (a)
      try {
        a({ ...iw("layout-animation-start", e), node: t });
      } catch {}
  }
  var aL = S(() => {
    vo();
    Ia();
  });
  var tn,
    oL = S(() => {
      tn = class {
        constructor() {
          this.isResolved = !1;
        }
        get finished() {
          return (
            this._finished ||
            (this._finished = this.isResolved
              ? Promise.resolve()
              : new Promise((t) => {
                  this._resolve = t;
                }))
          );
        }
        updateFinished() {
          ((this._finished = this._resolve = void 0), (this.isResolved = !1));
        }
        notifyFinished() {
          ((this.isResolved = !0), this._resolve?.());
        }
        then(t, a) {
          return this.finished.then(t, a);
        }
      };
    });
  var bo,
    gm,
    Vi = S(() => {
      ((bo = new WeakMap()), (gm = {}));
    });
  var Gu,
    dL,
    Wu,
    jq,
    on,
    so,
    ym,
    cw,
    mw,
    Lm,
    rn,
    _u,
    Sm,
    vm,
    an,
    ju,
    xm,
    sL,
    Xu,
    rL,
    Xq,
    nL,
    pw,
    Cm,
    fw,
    hw,
    iL,
    gw,
    dw,
    bm,
    Im,
    lL,
    uL,
    Wq,
    fL,
    Kq,
    Ku,
    xw,
    Ui,
    yw,
    cL,
    Zu = S(() => {
      Vi();
      yt();
      vo();
      ((Gu = new Set()),
        (dL = 0),
        (Wu = (e, t) => {
          (t ? Gu.add(e) : Gu.delete(e), (dL = Gu.size));
        }),
        (jq = 6),
        (on = new Map()),
        (so = new Map()),
        (ym = (e) => e.size >= jq),
        (cw = () => ym(so) || ym(on)),
        (mw = (e) => (ym(so) && so.has(e)) || (ym(on) && on.has(e))),
        (Lm = new Set()),
        (rn = 1e3 / 60),
        (_u = rn),
        (Sm = 0),
        (vm = 0),
        (an = 0),
        (ju = 0),
        (xm = 0),
        (sL = 0),
        (Xu = 0),
        (Xq = () => (ju = performance.now())),
        (nL = 4),
        (pw = () => {
          let e = performance.now();
          if (!an || e - ju > 500) return (Xu = 0);
          ((sL += Math.max(e - Xu - nL - 1, 0)), (Xu = e), setTimeout(pw, nL));
        }),
        (Cm = { computer: 2e3, touch: 100, max: 500 }),
        (hw = () =>
          typeof matchMedia < "u" &&
          (fw || (fw = matchMedia("(pointer:coarse)"))).matches),
        (iL = (e) => Math.max(so.size, on.size) > e),
        (gw = () => iL(hw() ? Cm.touch : Cm.computer)),
        (dw = (e) =>
          _u > rn * e &&
          Sm >
            (iL(Cm.max) && hw()
              ? iL(Cm.max * 2)
                ? 1 / 0
                : rn
              : Math.max(rn, vm) / 4)),
        (bm = !1),
        (Im = 0),
        (lL = 0),
        (uL = 30),
        (Wq = (e) => e.schedule(!0)),
        (fL = (e) => {
          ((bm = e),
            (Im = 12),
            (lL = 0),
            e ? (Lm.forEach(Wq), Lm.clear()) : Gu.forEach(xw));
        }),
        (Kq = () => {
          let { timestamp: e } = Ae;
          if (
            (an &&
              e - an < 500 &&
              ((_u += (Math.min(e - an, 100) - _u) * 0.1),
              (Sm += (Math.max(sL - xm, 0) - Sm) * 0.1),
              (vm += (xm - vm) * 0.1),
              (rn = Math.max(4, Math.min(rn, _u)))),
            (an = e),
            (sL = 0),
            (xm = (ju = performance.now()) - e),
            !rL &&
              typeof MessageChannel < "u" &&
              typeof requestAnimationFrame < "u")
          ) {
            let t = new MessageChannel();
            ((rL = t.port2),
              (t.port1.onmessage = () => {
                ((xm += performance.now() - ju), requestAnimationFrame(Xq));
              }));
          }
          (Xu || ((Xu = ju), setTimeout(pw, nL)),
            rL?.postMessage(0),
            !(Im && --Im) &&
              (bm
                ? dw(1.1)
                  ? (lL = 0)
                  : ++lL >= uL && ((uL *= 2), fL(!1))
                : dw(1.25)
                  ? fL(!0)
                  : Gu.forEach(xw)));
        }),
        (Ku = (e) => !!(gm.mark = cL) && cw() && !bm && gw() && !!Lm.add(e)),
        (xw = (e) => e.isScrolling || (Ku(e) && e.demote(!0))),
        (Ui = (e) => Lm.delete(e)),
        (yw = () => {
          ((on = so),
            (so = new Map()),
            on.forEach(
              (e, t) => e?.animation?.state === "running" && so.set(t, e),
            ),
            cw() && gw()
              ? Kq()
              : (fL(!0),
                (bm = !1),
                (Im = an = Sm = vm = 0),
                (_u = rn = 1e3 / 60),
                (uL = 30)),
            on.size ? Z.postRender(yw) : (an = 0));
        }),
        (cL = (e, t) => {
          if (so.has(e)) {
            t && so.set(e, t);
            return;
          }
          (so.size || Z.postRender(yw), so.set(e, t));
        }));
    });
  function Sw(e) {
    hL(e.parent, ue.now());
    let t = (e.group = e.composition.join(e));
    t.isJS || t.schedule(!1);
  }
  function mL(e) {
    let { parent: t, group: a } = e;
    (e.isDone || t.numDone++,
      (e.isDone = !0),
      e.notifyFinished(),
      e.onDone(),
      e.pooled && Ui(e),
      e.plan.transition.onComplete?.(),
      a && !a.isFinishing && a.release(e),
      (e.native || a) && Mw(t));
  }
  function pL(e) {
    let { options: t } = e;
    return Ei(t.keyframes, t, t.finalKeyframe, e.parent.playbackSpeed);
  }
  function Zq(e) {
    e.isStopped ||
      (e.parent.state === "idle" || e.options.onStop?.(),
      (e.isStopped = !0),
      e.resolver?.cancel(),
      Dw(e),
      Jq(e.parent, e));
  }
  function Yq(e, t) {
    return (
      e.holdTime ?? Math.round((t - e.startTime) * e.playbackSpeed * 1e4) / 1e4
    );
  }
  function Tm(e, t) {
    for (let a of e.tracks) a.isStopped || a.options[t]?.();
  }
  function Cw(e, t, [a, o]) {
    let { name: r, keyframes: s, times: n, delay: i } = e.options,
      l = (vw = { [r]: s });
    (n && (l.offset = n), o && (l.easing = o));
    let u = AA(t, l, { ...a, delay: i });
    return (Ao((e.native = u), e), u);
  }
  function Qu(e, t) {
    if (e.isCancelled) return t.cancel();
    e.startTime !== null &&
      (e.state === "paused"
        ? (t.pause(), (t.currentTime = e.holdTime ?? 0))
        : ((t.startTime = hL(e, ue.now())),
          e.holdTime === null || (t.currentTime = e.holdTime)));
  }
  function hL(e, t) {
    return (
      e.startTime === e.pendingStartTime && (e.startTime = hm(e.startTime, t)),
      (e.pendingStartTime = void 0),
      e.startTime
    );
  }
  function ts(e, t, a) {
    for (let o of e.tracks) {
      let { native: r } = o;
      r && !o.isStopped && (a || !o.isScrolling) && t(r, o);
    }
  }
  function Iw(e, t) {
    let a = ue.now(),
      { state: o, playbackSpeed: r } = e.parent,
      s = t(a);
    return (
      e.value.setWithVelocity(o === "running" && r ? t(a - 10) : s, s, 10),
      s
    );
  }
  function Aw(e, { calculatedDuration: t, options: a }, o, r = ww(e)) {
    return r ? (o * (t + (a.delay || 0))) / r : o;
  }
  function ww(e) {
    return e.unfollow && Fe(e.iterationDuration);
  }
  function Tw(e, t) {
    let a = t.native,
      o = t.options.pseudoElement;
    ((t.native = void 0), Ao(a, t, !1), no?.[3] === a && (no = void 0));
    let r = (Am.get(a) || 1) - 1,
      s = r > 0;
    if (
      (s && Am.set(a, r),
      s &&
        a.effect.setKeyframes(
          a.effect.getKeyframes().map(({ [t.name]: n, ...i }) => i),
        ),
      !t.isDone && e.startTime !== null)
    ) {
      let n = Iw(t, (i) => bw(t, i));
      o || Ew(t, n);
    }
    o || s || a.cancel();
  }
  function Mw(e) {
    e.numDone < e.tracks.length - e.numOut ||
      (e.startTime !== null &&
        ((e.currentTime = e.playbackSpeed < 0 ? 0 : e.totalDuration),
        Fi(e, "finished")),
      e.isInterrupted || e.notifyFinished());
  }
  function gL(e) {
    let { driver: t = UA, startTime: a } = e.options;
    (e.driver ||
      (e.driver = t((r) => {
        (e.tick(r), e.isOffloaded && e.driver?.stop());
      })),
      Tm(e, "onPlay"));
    let o = e.driver.now();
    (e.state === "finished"
      ? (e.updateFinished(),
        (e.startTime = o + (e.playbackSpeed < 0 ? e.calculatedDuration : 0)))
      : e.holdTime !== null
        ? (e.startTime = o - e.holdTime / (e.playbackSpeed || 1))
        : e.startTime || (e.startTime = a ?? (e.pendingStartTime = o)),
      (e.holdTime = null),
      (e.state = "running"),
      e.driver.start());
  }
  function xL(e) {
    ((e.state = "paused"),
      e.updateTime(ue.now()),
      (e.holdTime = e.currentTime));
  }
  function zi(e, t, a) {
    for (let o of e.tracks) {
      let { group: r } = o;
      !o.composition ||
        !o.isReady ||
        o.isStopped ||
        o.isDone ||
        o.scrollTimeline ||
        (a ? Sw(o) : r && !r.isJS && r.schedule(!1, t));
    }
  }
  function Dw(e) {
    let { value: t } = e;
    t.animation === e && (t.animation = void 0);
  }
  function yL(e) {
    e.tracks.forEach(Dw);
  }
  function LL(e) {
    for (let t of e.tracks) t.group?.release(t);
  }
  function Fi(e, t = "idle") {
    ((e.state = t),
      e.driver?.stop(),
      (e.driver = void 0),
      (e.startTime = e.holdTime = null));
  }
  function kw(e, t) {
    if ((t.pooled && Ui(t), t.native)) Tw(e, t);
    else if (t.isAccelerated()) t.sync();
    else {
      let a = ue.now();
      t.isReady &&
        !t.isDone &&
        e.startTime !== null &&
        t.value.updatedAt !== a &&
        ((t.value.updatedAt = a), t.update(bw(t, a)));
    }
  }
  function Jq(e, t) {
    (kw(e, t),
      t.group?.release(t),
      t.isReady || e.numPending--,
      t.isDone && ((t.isDone = !1), e.numDone--),
      (e.isInterrupted = !0),
      e.numOut++,
      e.numOut === e.tracks.length && Fi(e));
  }
  function $q() {
    let e = this.tracks;
    if ((Ao(this), !e[0].options.pseudoElement)) {
      for (let t of e) {
        let a = pL(t);
        (t.update(a), Ew(t, a));
      }
      this.cancel();
    }
    e.forEach((t) => t.isStopped || mL(t));
  }
  function Ao(e, t, a = !0) {
    let o = e.tracks || [];
    for (let r of t ? [t] : o) r.pooled && Wu(r, !!t && a);
    ((o = t ? o.filter((r) => r !== t).concat(a ? t : []) : []),
      (e.tracks = o.length ? o : void 0),
      (e.onfinish = o.length ? $q : null));
  }
  var Yu,
    wm,
    Ni,
    no,
    vw,
    Qq,
    Am,
    bw,
    Ew,
    Mm = S(() => {
      J();
      Ia();
      Zc();
      My();
      Ry();
      NA();
      eL();
      tL();
      aL();
      oL();
      Zu();
      Yu = class extends tn {
        constructor(t, a, o, r, s) {
          (super(),
            (this.parent = t),
            (this.options = a),
            (this.value = o),
            (this.plan = r),
            (this.onDone = s),
            (this.name = a.name),
            (this.calculatedDuration =
              this.resolvedDuration =
              this.totalDuration =
                0),
            (this.stop = () => Zq(this)));
        }
        update(t) {
          (this.value.set(t), this.plan.transition.onUpdate?.(t));
        }
        init() {
          ((this.resolver = void 0),
            !this.isStopped &&
              ((this.isReady = !0),
              this.composition &&
                (this.canAccelerate = this.composition.canAccelerate(
                  this.options,
                )),
              en(this, this.canAccelerate),
              this.parent.onTrackReady(this),
              this.composition && this.parent.state === "running" && Sw(this)));
        }
        at(t) {
          return (
            (this.scrollTimeline && this.group?.scrollTime(this)) ??
            Aw(this.parent, this, Yq(this.parent, t))
          );
        }
        sampleAt(t, a) {
          return this.sampleTime(this.at(t), a);
        }
        sampleTime(t, a, o) {
          this.generator || en(this);
          let { options: r, totalDuration: s } = this;
          return (
            (t -= r.delay || 0),
            !o && t >= s && r.type !== Qs
              ? Ei(r.keyframes, r, a ? void 0 : r.finalKeyframe)
              : $y(this, Math.max(t, 0), t < 0).value
          );
        }
        isAccelerated() {
          let { group: t } = this;
          return (
            t &&
            !t.isJS &&
            this.canAccelerate &&
            !this.isDone &&
            t.tracks.has(this)
          );
        }
        demote() {
          let { parent: t } = this;
          this.native &&
            (Tw(t, this),
            this.generator || en(this),
            t.state === "running" && t.driver?.start());
        }
        schedule() {
          let { parent: t, pooled: a } = this;
          if (!(
            this.native ||
            this.isDone ||
            this.isStopped ||
            t.isStopped ||
            t.isCancelled ||
            t.unfollow ||
            !a
          ))
            try {
              let o = Cw(this, ...a);
              ((o.playbackRate = t.playbackSpeed), Qu(t, o));
            } catch {}
        }
        sync() {
          Iw(this, (t) => this.sampleAt(t, !0));
        }
        get grouped() {
          return this.parent;
        }
        liveValue() {
          return (this.native && !this.isDone) || this.isAccelerated()
            ? this.sampleAt(ue.now())
            : void 0;
        }
        get state() {
          return this.isDone
            ? "finished"
            : this.isStopped
              ? "idle"
              : this.parent.state;
        }
        get startTime() {
          return this.parent.startTime;
        }
        get speed() {
          return this.parent.playbackSpeed;
        }
        set speed(t) {
          this.parent.speed = t;
        }
        complete() {
          this.isDone ||
            (this.update(
              this.options.type === Qs ? this.sampleAt(ue.now()) : pL(this),
            ),
            mL(this));
        }
      };
      ((wm = {}),
        (Ni = class extends tn {
          constructor(t) {
            (super(),
              (this.state = "idle"),
              (this.playbackSpeed = 1),
              (this.tracks = []),
              (this.startTime = this.holdTime = null),
              (this.calculatedDuration =
                this.totalDuration =
                this.currentTime =
                this.numPending =
                this.numDone =
                this.numOut =
                  0),
              (this.options = { driver: t }),
              (this.stop = () => this.stopAnimation()));
          }
          updateTime(t) {
            this.currentTime =
              this.holdTime ??
              Math.round(t - this.startTime) * this.playbackSpeed;
          }
          add(t, a, o, r) {
            let s = new Yu(this, t, a, o, r);
            return (this.tracks.push(s), this.numPending++, s);
          }
          onTrackReady(t, a = t) {
            (lw(a, t.options), this.numPending--, this.js?.start());
            let { calculatedDuration: o, totalDuration: r, options: s } = t;
            o > this.calculatedDuration && (this.calculatedDuration = o);
            let n = r + (s.delay || 0);
            n > this.totalDuration && (this.totalDuration = n);
          }
          start() {
            (gL(this),
              this.options.autoplay === !1 ? xL(this) : zi(this, !1, !0),
              ts(this, (t) => Qu(this, t)));
          }
          pool(t, a, o) {
            if (
              t.name === "transform" &&
              !o[0].pseudoElement &&
              ((t.pooled = [a, o]), Ku(t))
            )
              return t.init();
            t.resolver = void 0;
            let r = Qq(t, o),
              s;
            r && no?.[0] === this && no[1] === a && no[2] === r
              ? ((no[4][t.name] = t.options.keyframes),
                (s = no[3]),
                Am.set(s, (Am.get(s) || 1) + 1),
                s.effect.setKeyframes(no[4]),
                Ao((t.native = s), t))
              : ((s = Cw(t, a, o)),
                r &&
                  s.effect.setKeyframes &&
                  (no || queueMicrotask(() => (no = void 0)),
                  (no = [this, a, r, s, vw])));
            let { duration: n, iterations: i } = o[0];
            ((t.calculatedDuration = t.resolvedDuration = n),
              (t.totalDuration = n * i),
              (t.isReady = !0),
              this.onTrackReady(t),
              Qu(this, s));
          }
          get js() {
            return this.isOffloaded ? this.driver : void 0;
          }
          tick(t) {
            if (this.startTime === null) return;
            hL(this, t);
            let {
              playbackSpeed: a,
              holdTime: o,
              totalDuration: r,
              tracks: s,
            } = this;
            (a &&
              (this.startTime = Math.min(
                this.startTime,
                a > 0 ? t : t - r / a,
              )),
              this.updateTime(t));
            let n = this.currentTime,
              i = a >= 0,
              l = o === null,
              u = this.state === "finished" && l,
              f = this.state === "running" && l,
              c = ww(this),
              d = this.numPending,
              m = 0,
              y = !1;
            for (let g = 0; g < s.length; g++) {
              let L = s[g];
              if (L.isDone || L.isStopped || !L.isReady) continue;
              let { options: h } = L,
                p = h.delay || 0,
                x = L.totalDuration,
                v = Aw(this, L, n, c) - (i ? p : -p),
                b = i ? v < 0 : v > x,
                T = u ? x : Math.max(v, 0);
              if (
                (y || ((y = !0), (this.currentTime = T)),
                L.native || (!u && !this.isCancelling && L.isAccelerated()))
              ) {
                (d++, m++);
                continue;
              }
              if (
                b &&
                !u &&
                L.value.get?.() === h.keyframes[0] &&
                !L.plan.transition.onUpdate &&
                !L.value.passiveEffect
              ) {
                d++;
                continue;
              }
              L.generator || en(L);
              let C = $y(L, T, b),
                { value: I } = C,
                w =
                  !b &&
                  (i
                    ? L.calculatedDuration < 1 / 0
                      ? T >= x
                      : C.done
                    : T <= 0),
                A = u || (f && w);
              (A && h.type !== Qs && (I = pL(L)), L.update(I), A ? mL(L) : d++);
            }
            (this.numOut &&
              ((this.tracks = s.filter((g) => !g.isStopped)),
              (this.numOut = 0)),
              (this.isOffloaded = d > 0 && d === m),
              !d && (f || u) && this.finish());
          }
          finish() {
            (Fi(this, "finished"), Mw(this));
          }
          stopAnimation() {
            for (let t of this.tracks) t.isStopped || kw(this, t);
            ((this.isStopped = !0),
              yL(this),
              this.state !== "idle" && (Fi(this), Tm(this, "onStop")),
              LL(this));
          }
        }));
      ((Qq = (
        { name: e, plan: t, options: { delay: a, times: o, keyframes: r } },
        [s, n],
      ) =>
        (e !== "transform" && e !== "opacity") || s.pseudoElement || n || o
          ? ""
          : [
              s.duration,
              s.easing,
              s.iterations,
              s.direction,
              a,
              r.length,
              t.base.allowFlatten,
            ] + ""),
        (Am = new WeakMap()));
      bw = (e, t) => e.sampleTime(e.at(t), !1, !0);
      Ew = (e, t) => {
        let a = e.value.owner.current;
        a && Ks(a, e.name, t);
      };
    });
  var Bw,
    Pw = S(() => {
      Bw = {};
    });
  function Dm(e, t) {
    let a = hy(e);
    return () => Bw[t] ?? a();
  }
  var SL = S(() => {
    J();
    Pw();
  });
  var Rw,
    qw = S(() => {
      SL();
      Rw = Dm(() => window.ScrollTimeline !== void 0, "scrollTimeline");
    });
  function or(e) {
    return e.includes("scale") ? 1 : 0;
  }
  function km(e, t) {
    if (!e || e === "none") return or(t);
    let a = e.match(/^matrix(3d)?\(([-\d.e\s,]+)\)$/u);
    if (!a) return or(t);
    let o = (a[1] ? tO : eO)[t],
      r = a[2].split(",").map((s) => parseFloat(s));
    return typeof o == "function" ? o(r) : r[o];
  }
  function Nw(e) {
    IL = !0;
    try {
      e();
    } finally {
      ((IL = !1), (bL = AL = void 0));
    }
  }
  var sn,
    vL,
    eO,
    CL,
    Ow,
    Vw,
    Uw,
    tO,
    IL,
    bL,
    AL,
    Em,
    Hi = S(() => {
      ((sn = (e) => (e * 180) / Math.PI),
        (vL = (e) => {
          let t = sn(Math.atan2(e[1], e[0]));
          return CL(t);
        }),
        (eO = {
          x: 4,
          y: 5,
          translateX: 4,
          translateY: 5,
          scaleX: 0,
          scaleY: 3,
          scaleZ: () => 1,
          scale: (e) => (Math.abs(e[0]) + Math.abs(e[3])) / 2,
          rotate: vL,
          rotateZ: vL,
          skewX: (e) => sn(Math.atan(e[1])),
          skewY: (e) => sn(Math.atan(e[2])),
          skew: (e) => (Math.abs(e[1]) + Math.abs(e[2])) / 2,
        }),
        (CL = (e) => ((e = e % 360), e < 0 && (e += 360), e)),
        (Ow = vL),
        (Vw = (e) => Math.hypot(e[0], e[1])),
        (Uw = (e) => Math.hypot(e[4], e[5])),
        (tO = {
          x: 12,
          y: 13,
          z: 14,
          translateX: 12,
          translateY: 13,
          translateZ: 14,
          scaleX: Vw,
          scaleY: Uw,
          scaleZ: (e) => Math.hypot(e[8], e[9], e[10]),
          scale: (e) => (Vw(e) + Uw(e)) / 2,
          rotateX: (e) => CL(sn(Math.atan2(e[6], e[5]))),
          rotateY: (e) => CL(sn(Math.atan2(-e[2], e[0]))),
          rotateZ: Ow,
          rotate: Ow,
          skewX: (e) => sn(Math.atan(e[4])),
          skewY: (e) => sn(Math.atan(e[1])),
          skew: (e) => (Math.abs(e[1]) + Math.abs(e[4])) / 2,
        }));
      IL = !1;
      Em = (e, t) => (
        (!IL || e !== bL) &&
          ((bL = e), (AL = getComputedStyle(e).transform || "none")),
        km(AL, t)
      );
    });
  function oO(e) {
    let [t, a] = e.slice(0, -1).split("(");
    if (t === "drop-shadow") return e;
    let [o] = a.match(om) || [];
    if (!o) return e;
    let r = a.replace(o, ""),
      s = aO.has(t) ? 1 : 0;
    return (o !== a && (s *= 100), t + "(" + s + r + ")");
  }
  var aO,
    rO,
    Fw,
    zw = S(() => {
      Io();
      Uy();
      aO = new Set(["brightness", "contrast", "saturate", "opacity"]);
      ((rO = /\b([a-z-]*)\(.*?\)/gu),
        (Fw = Object.assign({}, Ft, {
          getAnimatableNone: (e) => {
            let t = e.match(rO);
            return t ? t.map(oO).join(" ") : e;
          },
        })));
    });
  var Hw,
    Gw = S(() => {
      Io();
      Hw = Object.assign({}, Ft, {
        getAnimatableNone: (e) => {
          let t = Ft.parse(e);
          return Ft.createTransformer(e)(
            t.map((o) =>
              typeof o == "number"
                ? 0
                : typeof o == "object"
                  ? { ...o, alpha: 1 }
                  : o,
            ),
          );
        },
      });
    });
  function Gi(e, t) {
    return (
      (e === _w && t === jw) ||
        ((wL = (
          e === "filter" || e === "WebkitFilter"
            ? Fw
            : e === "mask" || e === "WebkitMask"
              ? Hw
              : Ft
        ).getAnimatableNone(t)),
        (_w = e),
        (jw = t)),
      wL
    );
  }
  var _w,
    jw,
    wL,
    Bm = S(() => {
      Io();
      zw();
      Gw();
    });
  function Pm(e) {
    for (let t = 1; t < e.length; t++) e[t] ?? (e[t] = e[t - 1]);
  }
  var TL = S(() => {});
  var Kt,
    ze,
    Zt = S(() => {
      ((Kt = [
        "transformPerspective",
        "x",
        "y",
        "z",
        "translateX",
        "translateY",
        "translateZ",
        "scale",
        "scaleX",
        "scaleY",
        "scaleZ",
        "rotate",
        "rotateX",
        "rotateY",
        "rotateZ",
        "skew",
        "skewX",
        "skewY",
      ]),
        (ze = new Set([...Kt, "pathRotation"])));
    });
  function Zw(e) {
    let t = [];
    return (
      nO.forEach((a) => {
        let o = e.getValue(a);
        if (o !== void 0) {
          let r = o.get(),
            s = or(a);
          if (r === s) return;
          (t.push([a, r]), o.set(s));
        }
      }),
      t
    );
  }
  function Xw(e, t, a, o, r, s) {
    let n = parseFloat(e);
    if (!isNaN(n)) return n;
    let { min: i, max: l } = t()[a],
      u = l - i;
    return s === "border-box" ? u : u - parseFloat(o) - parseFloat(r);
  }
  var ML,
    sO,
    nO,
    Yw,
    Ww,
    Kw,
    Rm,
    DL = S(() => {
      Hi();
      Zt();
      Js();
      oo();
      ((ML = (e) => e === am || e === G),
        (sO = new Set(["x", "y", "z"])),
        (nO = Kt.filter((e) => !sO.has(e))));
      Yw = new Set(["bottom", "right"]);
      ((Ww = ({ transform: e }) => km(e, "x")),
        (Kw = ({ transform: e }) => km(e, "y")),
        (Rm = {
          width: (
            {
              width: e,
              paddingLeft: t = "0",
              paddingRight: a = "0",
              boxSizing: o,
            },
            r,
          ) => Xw(e, r, "x", t, a, o),
          height: (
            {
              height: e,
              paddingTop: t = "0",
              paddingBottom: a = "0",
              boxSizing: o,
            },
            r,
          ) => Xw(e, r, "y", t, a, o),
          top: ({ top: e }) => parseFloat(e),
          left: ({ left: e }) => parseFloat(e),
          bottom: ({ top: e }, t) => {
            let { y: a } = t();
            return parseFloat(e) + (a.max - a.min);
          },
          right: ({ left: e }, t) => {
            let { x: a } = t();
            return parseFloat(e) + (a.max - a.min);
          },
          x: Ww,
          y: Kw,
          translateX: Ww,
          translateY: Kw,
        }));
    });
  function Qw() {
    if (EL) {
      let e = [],
        t = new Set(),
        a = new Set();
      nn.forEach((r) => {
        r.needsMeasurement &&
          (e.push(r), t.add(r.element), Yw.has(r.name) && a.add(r.element));
      });
      let o = new Map();
      (a.forEach((r) => {
        let s = Zw(r);
        s.length && (o.set(r, s), r.render());
      }),
        e.forEach((r) => r.measureInitialState()),
        t.forEach((r) => {
          r.render();
          let s = o.get(r);
          s &&
            s.forEach(([n, i]) => {
              r.getValue(n)?.set(i);
            });
        }),
        e.forEach((r) => r.measureEndState()),
        e.forEach((r) => {
          r.suspendedScrollY !== void 0 &&
            window.scrollTo(0, r.suspendedScrollY);
        }));
    }
    ((EL = !1), (kL = !1), nn.forEach((e) => e.complete(BL)), nn.clear());
  }
  function Jw() {
    Nw(() =>
      nn.forEach((e) => {
        (e.readKeyframes(), e.needsMeasurement && (EL = !0));
      }),
    );
  }
  function ji() {
    ((BL = !0), Jw(), Qw(), (BL = !1));
  }
  function iO(e, t, a) {
    if (typeof e == "string") {
      if (Hs(e) || _s(e)) return parseFloat(e);
      if (!Ft.test(e) && Ft.test(a)) return Gi(t, a);
    }
    return e ?? void 0;
  }
  function lO(e, t, a, o) {
    (e.setCurrent(t), o && a?.latestValues && (a.latestValues[o] = t));
  }
  var nn,
    kL,
    EL,
    BL,
    _i,
    Ju = S(() => {
      J();
      Hi();
      Io();
      Bm();
      TL();
      DL();
      yt();
      ((nn = new Set()), (kL = !1), (EL = !1), (BL = !1));
      _i = class {
        constructor(t, a, o, r, s, n = !1) {
          ((this.state = "pending"),
            (this.needsMeasurement = !1),
            (this.unresolvedKeyframes = [...t]),
            (this.onComplete = a),
            (this.name = o),
            (this.motionValue = r),
            (this.element = s),
            (this.isAsync = n));
        }
        scheduleResolve() {
          ((this.state = "scheduled"),
            this.isAsync
              ? (nn.add(this),
                kL || ((kL = !0), Z.read(Jw), Z.resolveKeyframes(Qw)))
              : (this.readKeyframes(), this.complete()));
        }
        readKeyframes() {
          let {
            unresolvedKeyframes: t,
            name: a,
            element: o,
            motionValue: r,
          } = this;
          if (t[0] === null) {
            let s = r?.get(),
              n = t[t.length - 1];
            if (s !== void 0) t[0] = s;
            else if (o && a) {
              let i = iO(o.readValue(a, n), a, n);
              i !== void 0 && (t[0] = i);
            }
            if ((t[0] === void 0 && (t[0] = n), r && s === void 0)) {
              let i = t[0];
              t.some((l) => l !== null && l !== i) ? lO(r, i, o, a) : r.set(i);
            }
          }
          Pm(t);
        }
        measureInitialState() {}
        measureEndState() {}
        complete(t = !1) {
          ((this.state = "complete"),
            this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, t),
            nn.delete(this));
        }
        cancel() {
          this.state === "scheduled" &&
            (nn.delete(this), (this.state = "pending"));
        }
        resume() {
          this.state === "pending" && this.scheduleResolve();
        }
      };
    });
  function uO(e, t) {
    e.numPending && ji();
    let a = t.timeline && Rw(),
      o = !1;
    for (let r of e.tracks) {
      let { options: s } = r;
      if (r.isStopped) continue;
      a && r.schedule();
      let { native: n } = r;
      (r.plan.base.allowFlatten &&
        (n
          ? n.effect?.updateTiming({ easing: "linear" })
          : ((s.type = "keyframes"),
            (s.ease = "linear"),
            (s.duration = r.plan.base.duration),
            r.isReady && en(r))),
        n &&
          a &&
          (Ao(n),
          (r.isScrolling = !0),
          (n.timeline = t.timeline),
          t.onAttach?.(n)),
        r.composition &&
          (a && r.canAccelerate ? (r.scrollTimeline = t) : r.observe(),
          r.group?.schedule(!0)),
        !r.isScrolling && !r.scrollTimeline && (o = !0));
    }
    return (o && e.follow(t), () => e.unfollow?.());
  }
  var PL,
    $w = S(() => {
      qw();
      Ju();
      Mm();
      eL();
      PL = () => {
        wm.attach = uO;
      };
    });
  var as,
    qm = S(() => {
      as = (e, t) => (t && typeof e == "number" ? t.transform(e) : e);
    });
  var RL,
    eT = S(() => {
      RL = {
        test: (e) => typeof e == "number",
        parse: parseFloat,
        transform: Math.round,
      };
    });
  var Om,
    qL = S(() => {
      Js();
      oo();
      Om = {
        rotate: ao,
        pathRotation: ao,
        rotateX: ao,
        rotateY: ao,
        rotateZ: ao,
        scale: Fu,
        scaleX: Fu,
        scaleY: Fu,
        scaleZ: Fu,
        skew: ao,
        skewX: ao,
        skewY: ao,
        distance: G,
        translateX: G,
        translateY: G,
        translateZ: G,
        x: G,
        y: G,
        z: G,
        perspective: G,
        transformPerspective: G,
        opacity: ar,
        originX: Hy,
        originY: Hy,
        originZ: G,
      };
    });
  var wo,
    $u = S(() => {
      eT();
      Js();
      oo();
      qL();
      wo = Object.assign(
        {
          borderWidth: G,
          borderTopWidth: G,
          borderRightWidth: G,
          borderBottomWidth: G,
          borderLeftWidth: G,
          borderRadius: G,
          borderTopLeftRadius: G,
          borderTopRightRadius: G,
          borderBottomRightRadius: G,
          borderBottomLeftRadius: G,
          width: G,
          maxWidth: G,
          height: G,
          maxHeight: G,
          top: G,
          right: G,
          bottom: G,
          left: G,
          inset: G,
          insetBlock: G,
          insetBlockStart: G,
          insetBlockEnd: G,
          insetInline: G,
          insetInlineStart: G,
          insetInlineEnd: G,
          padding: G,
          paddingTop: G,
          paddingRight: G,
          paddingBottom: G,
          paddingLeft: G,
          paddingBlock: G,
          paddingBlockStart: G,
          paddingBlockEnd: G,
          paddingInline: G,
          paddingInlineStart: G,
          paddingInlineEnd: G,
          margin: G,
          marginTop: G,
          marginRight: G,
          marginBottom: G,
          marginLeft: G,
          marginBlock: G,
          marginBlockStart: G,
          marginBlockEnd: G,
          marginInline: G,
          marginInlineStart: G,
          marginInlineEnd: G,
          fontSize: G,
          backgroundPositionX: G,
          backgroundPositionY: G,
        },
        Om,
        { zIndex: RL, fillOpacity: ar, strokeOpacity: ar, numOctaves: RL },
      );
    });
  function Um(e, t, a, o = Kt) {
    let r = "";
    for (let n = 0; n < o.length; n++) {
      let i = o[n],
        l = e[i];
      if (l === void 0) continue;
      let u = a && (t[i] = as(l, wo[i]));
      OL(i, l) || (r += (r && " ") + Vm(i, l, u || void 0));
    }
    let s = e.pathRotation;
    return (
      s && (r += (r && " ") + Vm("rotate", s)),
      a ? a(t, r) : r || "none"
    );
  }
  var fO,
    tT,
    Vm,
    OL,
    VL = S(() => {
      qm();
      $u();
      qL();
      Zt();
      ((fO = {
        x: "translateX",
        y: "translateY",
        z: "translateZ",
        transformPerspective: "perspective",
      }),
        (tT = {}),
        (Vm = (e, t, a = as(t, Om[e])) =>
          (tT[e] || (tT[e] = (fO[e] || e) + "(")) + a + ")"),
        (OL = (e, t) =>
          (typeof t == "number" ? t : parseFloat(t)) ===
          (e.startsWith("scale") ? 1 : 0)));
    });
  var rr,
    Nm = S(() => {
      rr = ([e, t, a, o]) => `cubic-bezier(${e}, ${t}, ${a}, ${o})`;
    });
  var ef,
    UL = S(() => {
      Nm();
      ef = {
        linear: "linear",
        ease: "ease",
        easeIn: "ease-in",
        easeOut: "ease-out",
        easeInOut: "ease-in-out",
        circIn: rr([0, 0.65, 0.55, 1]),
        circOut: rr([0.55, 0, 1, 0.45]),
        backIn: rr([0.31, 0.01, 0.66, -0.59]),
        backOut: rr([0.33, 1.53, 0.69, 0.99]),
      };
    });
  var To,
    Xi = S(() => {
      To = new Set(["opacity", "clipPath", "filter", "transform"]);
    });
  var dO,
    aT,
    oT = S(() => {
      ((dO = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/),
        (aT = (e) => e.some((t) => typeof t == "string" && dO.test(t))));
    });
  var rT,
    sT = S(() => {
      rT = ({ mixer: e, keyframes: t }) =>
        e && typeof t[0] != "number" && t.some((a, o) => o && e(t[o - 1], a));
    });
  function FL(e, t) {
    let { onUpdate: a, transformTemplate: o } = e.motionValue.owner.getProps();
    return !a && !e.hasOnUpdate && (!t || !o) && e.type !== "inertia" && !rT(e);
  }
  function nT(e) {
    let {
        motionValue: t,
        name: a,
        repeatDelay: o,
        repeatType: r,
        damping: s,
        keyframes: n,
      } = e,
      i = !!(a && To.has(a));
    if (!i && !(a && cO.has(a))) return !1;
    let l = t?.owner?.current;
    return !(l instanceof HTMLElement) && !(l instanceof SVGElement)
      ? !1
      : NL() &&
          (i || aT(n)) &&
          !o &&
          r !== "mirror" &&
          s !== 0 &&
          FL(e, a === "transform");
  }
  var cO,
    NL,
    zL = S(() => {
      J();
      Xi();
      oT();
      sT();
      ((cO = new Set([
        "color",
        "backgroundColor",
        "outlineColor",
        "fill",
        "stroke",
        "borderColor",
        "borderTopColor",
        "borderRightColor",
        "borderBottomColor",
        "borderLeftColor",
      ])),
        (NL = () =>
          !mt.useManualTiming &&
          Object.hasOwnProperty.call(Element.prototype, "animate")));
    });
  var Wi,
    Fm = S(() => {
      SL();
      Wi = Dm(() => {
        try {
          document
            .createElement("div")
            .animate({ opacity: 0 }, { easing: "linear(0, 1)" });
        } catch {
          return !1;
        }
        return !0;
      }, "linearEasing");
    });
  function yO(e) {
    let t = fT(e);
    return (
      (ln(t, "transform") || "none") === "none" &&
      !ln(t, "pathRotation") &&
      !t.projection?.isProjecting() &&
      FL(e, !0)
    );
  }
  function LO(e, t) {
    let {
        startTime: a,
        calculatedDuration: o,
        resolvedDuration: r,
        totalDuration: s,
        options: n,
      } = e,
      { speed: i } = e,
      {
        keyframes: l,
        repeat: u,
        repeatType: f,
        repeatDelay: c,
        type: d,
        delay: m,
      } = n,
      y = xt(2, WL, Math.ceil(o / 10)),
      { ease: g, times: L } = n,
      h = L || $s(l),
      p;
    if (
      !(r < 1 / 0) ||
      !i ||
      f === "mirror" ||
      (t && u) ||
      h.length !== l.length ||
      h[0] ||
      h[h.length - 1] !== 1 ||
      h.some((w, A) => A && w <= h[A - 1])
    )
      return;
    if (d === Xa)
      (g ?? (g = "easeInOut"),
        (p = h.slice(1).map((w, A) => gO(er(g) ? g[A] || "linear" : g, y))));
    else {
      let w = parseFloat(l[0]),
        A = parseFloat(l[1]) - w;
      if (!(Math.abs(A) > 0)) return;
      ((h = [0, 1]),
        (p = [
          Zs(
            (N) => (parseFloat(e.sampleTime(m + N * o, !0)) - w) / A,
            y + 1,
            1,
          ),
        ]));
    }
    let x = l,
      v = a + m / i,
      b = u ? r : s,
      T = u + 1,
      C = f === "reverse",
      I = () => {
        (h.unshift(0), (x = [x[0], ...x]), p.unshift("linear"));
      };
    if (t) {
      if (m) {
        let w = s / (m + s);
        ((h = h.map((A) => 1 - w + A * w)), I());
      }
      ((v = b = 0), (T = i = 1));
    } else if (u && c) {
      let w = o / r,
        A = C ? (1 - w) / 2 : 0;
      ((h = [...h.map((N) => A + N * w), 1]),
        (x = [...x, x[x.length - 1]]),
        p.push("linear"),
        C && (I(), (v -= (A * r) / i)),
        (T -= 1 - w - A));
    }
    return [v, b, T, u && C ? "alternate" : "normal", i, h, x, p];
  }
  function CO(e) {
    let t = fT(e.options),
      a = dT(t.current) || IO(t);
    return (a.tracks.add(e), a);
  }
  function IO(e) {
    let t = e.current,
      a = new Set(),
      o = {},
      r = [],
      s = [],
      n = new Set(),
      i = new Map(),
      l,
      u = () => Ve(!0),
      f = (F) => {
        (clearTimeout(l), F === void 0 || (l = setTimeout(u, F)));
      },
      c,
      d,
      m,
      y = 0,
      g = 0,
      L = !1,
      h = !1,
      p,
      x = !1,
      v = !1,
      b = !1,
      T = !1,
      C = !1,
      I = -1 / 0,
      w = (F) => {
        for (let P of a) if (P.name === F) return !0;
      },
      A = () => {
        let F = {},
          P;
        for (let q of Kt) {
          let H = ln(e, q);
          H !== void 0 && (P = F[q] = H);
        }
        (n.forEach((q) => {
          let H = ln(e, q);
          H !== void 0 && Ks(t, q, H);
        }),
          P !== void 0 && Ks(t, "transform", Um(F, {})));
      },
      N = (F = !0) => {
        (F && A(),
          clearTimeout(l),
          p?.(),
          (c = void 0),
          d &&
            ((d.onfinish = d.oncancel = null),
            d.cancel(),
            (d = m = void 0),
            (Le.isScrolling = !1),
            Wu(Le, !1)));
      },
      B = (F) => {
        let P = {};
        ((o = {}), (s = []));
        for (let q of a) {
          let { name: H } = q;
          ((P[H] = q),
            ze.has(H) ||
              (s.push(H), n.add(H), io(q) && (o[H] = q.sampleAt(F))));
        }
        return (
          (r = Kt.filter((q) => {
            let H = P[q];
            if (H && !io(H)) return !0;
            let we = (o[q] = H ? H.sampleAt(F) : ln(e, q));
            return we !== void 0 && !OL(q, we);
          })),
          P
        );
      },
      R = () => {
        let F = r.length ? { transform: [] } : {};
        for (let P of s) F[P] = [];
        return F;
      },
      X = (F, P) => {
        let q = wA(t, F, P);
        return ((q.oncancel = () => d === q && rt()), d || Wu(Le, !0), (d = q));
      },
      ee = (F, P) => {
        let q = {},
          H,
          we = !1,
          Q = [],
          Ze = r.concat(s),
          st = {};
        for (let ae of Ze) {
          let Y = F[ae];
          if (!Y || io(Y)) continue;
          let Te = LO(Y, P);
          if (!Te) return;
          q[ae] = Te;
          let { curve: Ue } = Y.options;
          Ue && !(st[Ue]?.[1] >= Te[1]) && (st[Ue] = Te);
        }
        for (let ae in q) {
          let Y = q[ae],
            Te = st[F[ae].options.curve];
          if ((Te && ((Y[1] = Te[1]), (Y[7] = Te[7])), H)) {
            if (Y[2] !== H[2] || Y[3] !== H[3] || Y[4] !== H[4]) return;
            we || (we = Math.abs(Y[0] - H[0]) > 1 || Math.abs(Y[1] - H[1]) > 1);
          }
          H || (H = Y);
        }
        if (!H) return null;
        let { 0: be, 1: me, 2: Re, 3: Qe, 4: nt } = H,
          ta = Object.values(q);
        if (we) {
          if (Re !== 1 || !(nt > 0)) return;
          ((be = Math.min(...ta.map((Y) => Y[0]))),
            (me = Math.max(...ta.map(([Y, Te]) => (Y - be) * nt + Te))));
          let ae = be;
          for (let [Y, Te] of [...ta].sort((Ue, Dt) => Ue[0] - Dt[0])) {
            if (Y > ae + 1) return;
            ae = Math.max(ae, Y + Te / nt);
          }
          for (let Y of ta) {
            let Te = (Y[0] - be) * nt;
            Y[5] = Y[5].map((Ue) => (Te + Ue * Y[1]) / me);
          }
        }
        for (let ae of ta) for (let Y of ae[5]) Q.includes(Y) || Q.push(Y);
        if ((Q.sort(uT), ta.every((ae) => ae[5].length === Q.length))) {
          let ae = [],
            Y = R(),
            Te = !0;
          for (let Ue = 0; Ue < Q.length; Ue++) {
            let Dt = {},
              da;
            for (let Ea of Ze) {
              let Ja = q[Ea],
                Po = Ja ? Ja[6][Ue] : o[Ea];
              (Ja &&
                Po !== Ja[6][Ue + 1] &&
                (da && da !== Ja[7][Ue] && (Te = !1), (da = Ja[7][Ue])),
                Y[Ea] ? Y[Ea].push(Po) : (Dt[Ea] = Po));
            }
            (Y.transform?.push(jL(Dt)),
              Ue < Q.length - 1 && ae.push(da || "linear"));
          }
          if (Te) return [be, me, Re, Qe, nt, Q, Y, ae];
        }
        let Vt = Re === 1 && !P,
          Ct = (ae) => be + (ae * me) / nt,
          Ut = (ae, Y) => {
            let Te = ae.length - 1,
              Ue = ae.indexOf(Y);
            return Ue >= 0 || Y > ae[Te]
              ? Ue >= 0
                ? Ue
                : Te
              : ae.findIndex((Dt) => Dt > Y) - 1;
          },
          it = (ae, Y) => Y >= 0 && Y < ae.length - 1 && ae[Y] !== ae[Y + 1],
          Je = Q.slice(1).map((ae, Y) => {
            let Te = "linear",
              Ue,
              Dt = !0;
            for (let da in q) {
              let { 5: Ea, 6: Ja, 7: Po } = q[da],
                qn = Ut(Ea, Q[Y]);
              if (!it(Ja, qn)) continue;
              let Th = Po[qn];
              ((((Ea[qn] !== Q[Y] || Ea[qn + 1] !== ae) &&
                (P || Th !== "linear")) ||
                (Ue && Ue !== Th)) &&
                (Dt = !1),
                (Te = Ue = Th));
            }
            if (Dt) return Te;
          }),
          tt = 0;
        if (
          (Je.forEach((ae, Y) => ae === void 0 && (tt += Q[Y + 1] - Q[Y])),
          tt && !Vt)
        )
          return;
        let yr = Math.max((2 * iT * nt) / me, (2 * tt) / WL),
          Ml = [],
          fo = [],
          ld = R(),
          $v = (ae, Y, Te) => {
            let Ue = {};
            for (let Dt of Ze) {
              let da = o[Dt];
              if (q[Dt]) {
                let { 5: Ea, 6: Ja } = q[Dt],
                  Po = Ut(Ea, Q[Y]);
                if (
                  ((da = Ja[Math.max(Po, 0)]),
                  it(Ja, Po) && (Te || Ea[Po] !== ae))
                ) {
                  let qn = da;
                  if (((da = F[Dt].sampleAt(Ct(ae))), typeof da != typeof qn))
                    return !0;
                }
              }
              ld[Dt] ? ld[Dt].push(da) : (Ue[Dt] = da);
            }
            (ld.transform?.push(jL(Ue)), Ml.push(ae));
          };
        for (let ae = 0; ae < Q.length; ae++) {
          if ($v(Q[ae], ae)) return;
          if (ae < Je.length) {
            let Y = Je[ae];
            if (Y === void 0) {
              for (let Te = Q[ae] + yr; Te < Q[ae + 1] - yr / 2; Te += yr)
                if ((fo.push("linear"), $v(Te, ae, !0))) return;
            }
            fo.push(Y || "linear");
          }
        }
        return ((x = we), [be, me, Re, Qe, nt, Ml, ld, fo]);
      },
      xe = (F, P) => {
        let q = [P, r + "", s + ""];
        for (let Q of r.concat(s)) {
          let Ze = F[Q];
          if (Ze && !io(Ze)) {
            let {
              delay: st,
              velocity: be,
              times: me,
              keyframes: Re,
            } = Ze.options;
            q.push(
              Ze.plan,
              Ze.startTime,
              Ze.speed,
              st,
              be,
              me + "",
              Re.length,
              ...Re,
            );
          } else q.push(o[Q]);
        }
        let H;
        if (Ki && SO(Ki[0], q)) [, H, x] = Ki;
        else {
          if (((H = ee(F)), !H)) return H;
          (Ki || Z.postRender(() => (Ki = void 0)), (Ki = [q, H, x]));
        }
        let we = [...H];
        return ((we[6] = { ...H[6] }), we);
      },
      E = (F, P) => {
        let q = 1 / 0,
          H = [],
          we = [];
        for (let me of a) {
          if (me.speed < 0) return;
          io(me) || (we.push(me), (q = Math.min(q, _L(me))));
        }
        if (!(q < 1 / 0)) return;
        let Q = q - P,
          Ze = Math.max(iT, Q / WL);
        for (let me = P; me < q; me += Ze) H.push(me);
        H.push(q);
        for (let me of we) {
          let {
              startTime: Re,
              speed: Qe,
              resolvedDuration: nt,
              options: ta,
            } = me,
            { delay: Vt, repeat: Ct, repeatType: Ut } = ta;
          if (!Ct || Ut !== "loop") continue;
          let it = Re + Vt / Qe,
            Je = nt / Qe;
          for (let tt = it + Je * Math.ceil((P - it) / Je); tt < q; tt += Je)
            tt > P && H.push(tt, tt + 0.01);
        }
        H.sort(uT);
        let st = (me, Re) => {
            let Qe = F[me];
            return Qe && !io(Qe) ? Qe.sampleAt(Re) : o[me];
          },
          be = R();
        for (let me of H) {
          let Re = {};
          for (let Qe of r) Re[Qe] = st(Qe, me);
          be.transform?.push(jL(Re));
          for (let Qe of s) be[Qe].push(st(Qe, me));
        }
        return [P, Q, 1, "normal", 1, H.map((me) => (me - P) / Q), be];
      },
      V = (F) => {
        ((b = !1), i.clear());
        for (let Ct of a) i.set(Ct, [Ct.at(F), Ct.speed, io(Ct)]);
        let P = B(F);
        x = !1;
        let q = xe(P, F);
        if ((q === void 0 && (q = E(P, F)), N(!1), q === null))
          return (A(), !0);
        if (!q) return;
        let [H, we, Q, Ze, st, be, me, Re] = q,
          Qe = 0;
        if (Q === 1 && st > 0) {
          let Ct = Object.values(me),
            Ut = (tt) => Ct.map((yr) => yr[tt]) + "",
            it = 0,
            Je = be.length - 1;
          for (; it < Je && Ut(it + 1) === Ut(it);) it++;
          for (; Je > it && Ut(Je - 1) === Ut(Je);) Je--;
          if (it < Je) {
            let tt = be[it],
              yr = be[Je] - tt;
            ((H += (tt * we) / st),
              (Qe = (1 - be[Je]) * we),
              (we *= yr),
              (be = be.slice(it, Je + 1).map((fo) => (fo - tt) / yr)));
            for (let fo in me) me[fo] = me[fo].slice(it, Je + 1);
            Re && (Re = Re.slice(it, Je));
            let Ml = Math.floor((H - XL) / XL) * XL - F;
            if (Ml > 0) return (a.forEach((fo) => fo.sync()), f((c = Ml)), !0);
          }
        }
        let nt = null,
          ta = !1;
        for (let Ct in me) {
          let Ut = me[Ct];
          Ut.some((it) => it !== Ut[0])
            ? ((nt || (nt = {}))[Ct] = Ut)
            : (ta = !0);
        }
        (ta && A(),
          nt &&
            be.length > 2 &&
            ((nt.offset = be),
            Re?.some((Ct) => Ct !== "linear") && (nt.easing = Re)),
          (y = H - F),
          (g = we * Q + Qe));
        let Vt = X(nt, {
          duration: we,
          iterations: Q,
          direction: Ze,
          endDelay: Qe,
          easing: be.length > 2 ? "linear" : Re?.[0] || "linear",
          fill: "both",
        });
        return (
          st !== 1 && (Vt.playbackRate = st),
          (Vt.startTime = ue.now() + y),
          Q < 1 / 0 && (Vt.onfinish = u),
          !0
        );
      },
      K = (F) => {
        i.clear();
        let P = ee(B(ue.now()), !0);
        if ((N(!1), !P)) return P === null ? A() : rt(!0);
        let q = P[6];
        ((q.offset = P[5]), (q.easing = P[7]));
        let H = X(q, { duration: 1e3, fill: "both" });
        ((H.timeline = F.timeline),
          F.onAttach ? F.onAttach(H) : H.play(),
          (m = H),
          (Le.isScrolling = !0),
          Ui(Le));
      },
      fe = () =>
        a.size
          ? !1
          : ((T = !0),
            Ui(Le),
            dT(t) === Le && bo.delete(t),
            Le.isJS || N(),
            !0),
      ie = () => {
        let F = ue.now();
        if (
          (Le.isJS ||
            ((Le.isFinishing = !0),
            a.forEach((Q) => {
              if (Q.state !== "running" || Q.scrollTimeline) return;
              let { speed: Ze } = Q;
              (Ze > 0 ? _L(Q) <= F + 1 : Ze < 0 && Q.at(F) <= 1) &&
                (Q.complete(),
                (o[Q.name] = ln(e, Q.name)),
                i.has(Q) || (L = !0));
            }),
            (Le.isFinishing = !1)),
          (h = !1),
          T || (a.forEach((Q) => GL(Q) && a.delete(Q)), fe()))
        )
          return;
        let P = !1;
        for (let Q of a) {
          let { scrollTimeline: Ze } = Q;
          if (!Q.canAccelerate || (P !== !1 && Ze !== P)) return rt(!0);
          P = Ze;
        }
        if (!P && Ku(Le)) return rt(!0);
        Le.isJS && ((Le.isJS = !1), (L = !0));
        let q = L,
          H = C,
          we = v && d;
        if (((L = C = v = !1), P)) return K(P);
        if (
          (b || (b = !!we),
          !we && (q || b || !KL.retime?.(a, i, d, c, y, g, f, F, H)))
        ) {
          if (H) {
            if (F - I < pO) return rt();
            I = F;
          }
          if (!V(F)) return rt(!0);
        } else if (c !== void 0 && !H) return;
        (ve(F), a.forEach((Q) => io(Q) && Q.sync()));
      },
      ve = (F) => {
        if ((p?.(), !d || !x)) return;
        let P = 1 / 0,
          q = 0;
        for (let H of a) {
          if (io(H) || H.speed <= 0) continue;
          let we = _L(H);
          (we > F + 1 && (P = Math.min(P, we)), (q = Math.max(q, we)));
        }
        P < q - 1 &&
          (p = mO(P, F, () => {
            let H = h;
            (Ve(!1), (v = !H));
          }));
      },
      Ve = (F, P) => {
        T ||
          ((v = !1),
          L || (L = F),
          C || (C = !!P),
          h || ((h = !0), Ae.isProcessing ? Z.render(ie, !1, !0) : vO(ie)));
      },
      rt = (F) => {
        if (!(Le.isJS || T))
          return (
            a.forEach((P) => {
              (P.isAccelerated() && P.sync(), F || (P.canAccelerate = !1));
            }),
            (Le.isJS = !0),
            i.clear(),
            N(),
            a.forEach((P) => GL(P) || P.parent.js?.start()),
            a.forEach((P) => P.scrollTimeline && P.observe()),
            !0
          );
      },
      Le = {
        tracks: a,
        isJS: !1,
        isFinishing: !1,
        schedule: Ve,
        demote: rt,
        scrollTime(F) {
          let P = !Le.isJS && m?.effect?.getComputedTiming().progress;
          return typeof P == "number" ? P * F.iterationDuration * 1e3 : void 0;
        },
        release(F) {
          (GL(F) && a.delete(F), fe() || Ve(!0));
        },
        check() {
          if (!Le.isJS) {
            for (let F in o) if (ln(e, F) !== o[F] && !w(F)) return Ve(!0, !0);
          }
        },
      };
    return (bo.set(t, Le), Le);
  }
  var KL,
    WL,
    HL,
    mO,
    iT,
    pO,
    lT,
    hO,
    gO,
    uT,
    fT,
    dT,
    GL,
    io,
    _L,
    ln,
    jL,
    xO,
    Zi,
    Ki,
    SO,
    tf,
    XL,
    vO,
    Yi = S(() => {
      J();
      yt();
      vo();
      Ia();
      VL();
      Zt();
      mm();
      cm();
      Nm();
      UL();
      zL();
      Zc();
      Xi();
      Yc();
      Fm();
      Zu();
      Vi();
      ((KL = {}),
        (WL = 50),
        (HL = new Map()),
        (mO = (e, t, a) => {
          e = Math.ceil(e);
          let o = HL.get(e);
          if (!o) {
            let r = (o = new Set());
            (HL.set(e, o),
              setTimeout(() => {
                (HL.delete(e), r.forEach((s) => s()));
              }, e - t));
          }
          return (o.add(a), () => o.delete(a));
        }),
        (iT = 16),
        (pO = 100),
        (lT = new WeakMap()),
        (hO = (e, t) => {
          let a = lT.get(e);
          return (a?.[0] !== t && lT.set(e, (a = [t, Zs(e, t + 1, 1)])), a[1]);
        }),
        (gO = (e, t) => {
          if (Xs(e)) return rr(e);
          let a = typeof e == "string" && ef[e];
          return a && a[0] !== "c" ? a : hO(tr(e), t);
        }),
        (uT = (e, t) => e - t),
        (fT = (e) => e.motionValue.owner),
        (dT = (e) => bo.get(e)),
        (GL = ({ state: e }) => e === "idle" || e === "finished"),
        (io = (e) =>
          !e.scrollTimeline && (e.parent.holdTime !== null || !e.speed)),
        (_L = (e) =>
          e.startTime + ((e.options.delay || 0) + e.totalDuration) / e.speed),
        (ln = (e, t) => {
          let a = e.getValue(t);
          return a ? a.get() : e.latestValues?.[t];
        }),
        (jL = (e) => {
          let t = "";
          for (let a in e) t += Vm(a, e[a]) + " ";
          return t || "none";
        }),
        (xO = { canAccelerate: yO, join: CO }),
        (Zi = (e, t, a) =>
          ((e !== "pathRotation" && ze.has(e)) ||
            (a && e !== "transform" && To.has(e))) &&
          t.owner?.current instanceof HTMLElement &&
          NL() &&
          Wi()
            ? xO
            : void 0));
      ((SO = (e, t) => e.length === t.length && e.every((a, o) => a === t[o])),
        (XL = 100),
        (vO = (e) => {
          (tf ||
            queueMicrotask(() => {
              let t = tf;
              ((tf = void 0), t.forEach((a) => a()));
            }),
            (tf || (tf = [])).push(e));
        }));
    });
  var cT,
    mT = S(() => {
      Yi();
      cT = (e, t, a, o, r, s, n, i, l) => {
        let u,
          f = 0,
          c;
        for (let m of e) {
          c = m;
          let y = t.get(m);
          if (!y) return !1;
          let [g, L, h] = y,
            p = m.at(i),
            x = io(m);
          if (h) {
            if (x && (p === g || !a)) continue;
            return !1;
          }
          let v = (p - g) / L,
            b = x ? 0 : m.speed / L;
          if (u === void 0) ((u = v), (f = b));
          else if (Math.abs(v - u) > 1 || b !== f) return !1;
        }
        if (o !== void 0) {
          if (u === void 0 || (l && f)) return !1;
          if ((n(), f < 0)) n(c.at(i) / -c.speed + 16);
          else if (f) {
            let m = (o - u) / f;
            if (m < 1) return !1;
            n(m);
          }
          return !0;
        }
        if (u === void 0 || !a) return !0;
        let d = u - r;
        return (d < 0 && (l || r <= 0)) || d >= s
          ? !1
          : (f
              ? a.updatePlaybackRate &&
                a.playState === "running" &&
                Math.abs(Number(a.currentTime) - d) < 20
                ? a.playbackRate !== f && a.updatePlaybackRate(f)
                : (a.playbackRate !== f && (a.playbackRate = f),
                  (a.startTime = i - d / f))
              : ((a.startTime = null), (a.currentTime = d)),
            !0);
      };
    });
  function xT(e) {
    for (let t of e.tracks)
      t.isDone && ((t.isDone = !1), e.numDone--, t.updateFinished());
  }
  function pT(e, t, a) {
    (xT(e), e.state === "finished" && e.updateFinished(), (e.currentTime = t));
    let { driver: o, playbackSpeed: r } = e;
    (o
      ? (e.startTime === null || e.holdTime !== null || !r
          ? (e.holdTime = t)
          : (e.startTime = o.now() - t / r),
        o.start(!1))
      : ((e.startTime = 0), (e.state = "paused"), (e.holdTime = t), e.tick(t)),
      ts(e, (s, n) => {
        (Ao(s, n), (s.currentTime = t), e.holdTime === null && s.play());
      }),
      a && zi(e, !0));
  }
  var bO,
    AO,
    hT,
    gT,
    un,
    zm = S(() => {
      J();
      Ia();
      Ju();
      Mm();
      mT();
      Yi();
      ((bO = {
        get duration() {
          return (this.numPending && ji(), jt(this.calculatedDuration));
        },
        get iterationDuration() {
          this.numPending && ji();
          let e = 0;
          for (let { calculatedDuration: t, options: a } of this.tracks)
            e = Math.max(e, t + (a.delay || 0));
          return jt(e);
        },
        play() {
          this.isStopped ||
            (this.state === "finished" && xT(this),
            (this.isCancelled = !1),
            gL(this),
            ts(this, (e, t) => {
              (Ao(e, t), e.play());
            }),
            zi(this, !1, !0));
        },
        pause() {
          (xL(this), ts(this, (e) => Qu(this, e)), zi(this));
        },
        complete() {
          (this.state !== "running" && this.play(),
            (this.state = "finished"),
            (this.holdTime = null),
            this.js?.start(),
            ts(this, (e) => e.finish()));
        },
        cancel() {
          ((this.isCancelling = this.isCancelled = !0),
            (this.holdTime = null),
            (this.startTime = 0),
            this.tick(0),
            Fi(this),
            Tm(this, "onCancel"),
            yL(this),
            (this.isCancelling = !1),
            ts(
              this,
              (e) => {
                (Ao(e), e.cancel());
              },
              !0,
            ),
            LL(this));
        },
        get time() {
          return (
            this.isOffloaded && this.tick(ue.now()),
            jt(this.currentTime)
          );
        },
        set time(e) {
          pT(this, Fe(e), !0);
        },
        get speed() {
          return this.playbackSpeed;
        },
        set speed(e) {
          let t = this.playbackSpeed !== e && this.driver;
          (t && this.updateTime(ue.now()),
            (this.playbackSpeed = e),
            t && pT(this, this.currentTime),
            ts(this, (a) => (a.playbackRate = e)),
            zi(this));
        },
        attachTimeline(e) {
          return wm.attach(this, e);
        },
        follow(e) {
          this.unfollow ||
            (this.unfollow = (this.driver?.stop(), e.observe(this)));
        },
      }),
        (AO = {
          observe() {
            let e = this.scrollTimeline;
            ((this.scrollTimeline = void 0),
              (this.canAccelerate = !1),
              e && this.parent.follow(e));
          },
          get duration() {
            return (this.isReady || ji(), jt(this.calculatedDuration));
          },
          get iterationDuration() {
            return this.duration + jt(this.options.delay || 0);
          },
          get time() {
            return this.parent.time;
          },
          set time(e) {
            this.parent.time = e;
          },
          play() {
            this.parent.play();
          },
          pause() {
            this.parent.pause();
          },
          cancel() {
            this.parent.cancel();
          },
          attachTimeline(e) {
            return this.parent.attachTimeline(e);
          },
        }),
        (hT = (e, t) => {
          let a = Object.getOwnPropertyDescriptors(t);
          for (let o in a) a[o].enumerable = !1;
          Object.defineProperties(e, a);
        }),
        (un = () => {
          gT ||
            ((gT = !0),
            hT(Ni.prototype, bO),
            hT(Yu.prototype, AO),
            (KL.retime = cT));
        }));
    });
  function ZL(e, t) {
    if (e)
      return typeof e == "function"
        ? Wi()
          ? Zs(e, t)
          : "ease-out"
        : Xs(e)
          ? rr(e)
          : Array.isArray(e)
            ? e.map((a) => ZL(a, t) || ef.easeOut)
            : ef[e];
  }
  var yT = S(() => {
    J();
    Fm();
    Yc();
    Nm();
    UL();
  });
  function fn(e) {
    return typeof e == "function" && "applyToOptions" in e;
  }
  var Hm = S(() => {});
  function Gm(e, t, a, o = 0, r = 1, s) {
    let n = typeof a == "function";
    if (!n && !o) return 0;
    let i = (s || YL(e)).indexOf(t),
      l = e.size;
    return n ? a(i, l) : r === 1 ? i * o : (l - 1 - i) * o;
  }
  var YL,
    QL = S(() => {
      YL = (e) => Array.from(e).sort((t, a) => t.sortNodePosition(a));
    });
  function wt(e, t) {
    return new _m(e, t);
  }
  var LT,
    ST,
    Qi,
    _m,
    dn = S(() => {
      J();
      Ia();
      yt();
      ((LT = 30),
        (ST = (e) => !isNaN(parseFloat(e))),
        (Qi = { current: void 0 }),
        (_m = class {
          constructor(t, a = {}) {
            ((this.canTrackVelocity = null),
              (this.hasAnimated = !1),
              this.setCurrent(t),
              (this.owner = a.owner));
          }
          setCurrent(t) {
            ((this.current = t),
              (this.updatedAt = ue.now()),
              this.canTrackVelocity === null &&
                t !== void 0 &&
                (this.canTrackVelocity = ST(this.current)));
          }
          setPrevFrameValue(t = this.current) {
            ((this.prevFrameValue = t), (this.prevUpdatedAt = this.updatedAt));
          }
          onChange(t) {
            return this.on("change", t);
          }
          on(t, a) {
            var o;
            return t === "change"
              ? (this.addChangeSubscriber(a),
                () => this.removeChangeSubscriber(a))
              : (
                  (o = this.events || (this.events = {}))[t] ||
                  (o[t] = new Ca())
                ).add(a);
          }
          addChangeSubscriber(t) {
            var a;
            if (!this.events?.change && !this.changeSubscriber)
              this.changeSubscriber = t;
            else {
              let r =
                (a = this.events || (this.events = {})).change ||
                (a.change = new Ca());
              (this.changeSubscriber &&
                (r.add(this.changeSubscriber),
                (this.changeSubscriber = void 0)),
                r.add(t));
            }
          }
          removeChangeSubscriber(t) {
            (this.changeSubscriber === t
              ? (this.changeSubscriber = void 0)
              : this.events?.change?.remove(t),
              this.stopIfUnobserved());
          }
          stopIfUnobserved() {
            Z.read(() => {
              !this.changeSubscriber &&
                !this.events?.change?.getSize() &&
                this.stop();
            });
          }
          clearListeners() {
            this.changeSubscriber = void 0;
            for (let t in this.events) this.events[t].clear();
          }
          attach(t, a) {
            ((this.passiveEffect = t), (this.stopPassiveEffect = a));
          }
          set(t) {
            this.passiveEffect
              ? this.passiveEffect(
                  t,
                  this.boundUpdateAndNotify ||
                    (this.boundUpdateAndNotify = (a) =>
                      this.updateAndNotify(a)),
                )
              : this.updateAndNotify(t);
          }
          setWithVelocity(t, a, o) {
            (this.set(a),
              (this.prev = void 0),
              (this.prevFrameValue = t),
              (this.prevUpdatedAt = this.updatedAt - o));
          }
          jump(t, a = !0) {
            (a && ((this.updatedAt = ue.now()), this.stop()),
              this.updateAndNotify(t),
              (this.prev = t),
              (this.prevUpdatedAt = this.prevFrameValue = void 0),
              this.stopPassiveEffect?.());
          }
          dirty() {
            let { current: t, changeSubscriber: a } = this;
            a ? a(t) : this.events?.change?.notify(t);
          }
          addDependent(t) {
            (this.dependents || (this.dependents = new Set())).add(t);
          }
          removeDependent(t) {
            this.dependents?.delete(t);
          }
          updateAndNotify(t) {
            let a = ue.now(),
              o = (this.prev = this.current);
            if (
              (this.updatedAt !== a &&
                ((this.prevFrameValue = o),
                (this.prevUpdatedAt = this.updatedAt)),
              (this.current = t),
              (this.updatedAt = a),
              this.canTrackVelocity === null &&
                t !== void 0 &&
                (this.canTrackVelocity = ST(t)),
              t !== o && (this.dirty(), this.dependents))
            )
              for (let r of this.dependents) r.dirty();
          }
          get() {
            Qi.current?.push(this);
            let t = this.animation?.liveValue?.();
            return t === void 0 ? this.current : t;
          }
          getCurrent() {
            return this.current;
          }
          getPrevious() {
            return this.prev;
          }
          getVelocity() {
            let t = ue.now();
            if (
              !this.canTrackVelocity ||
              this.prevFrameValue === void 0 ||
              t - this.updatedAt > LT
            )
              return 0;
            let a = Math.min(this.updatedAt - this.prevUpdatedAt, LT),
              { current: o, prevFrameValue: r } = this;
            return Bu(
              typeof o == "number" && typeof r == "number"
                ? o - r
                : parseFloat(o) - parseFloat(r),
              a,
            );
          }
          start(t) {
            return new Promise((a) => this.run(t, a));
          }
          run(t, a) {
            (this.stop(), (this.hasAnimated = !0));
            let o = !1,
              r;
            ((r = t(() => {
              ((o = !0),
                this.events?.animationComplete?.notify(),
                this.animation === r && (this.animation = void 0),
                a?.());
            })),
              o || (this.animation = r),
              this.events?.animationStart?.notify());
          }
          stop() {
            (this.animation &&
              (this.animation.stop(), this.events?.animationCancel?.notify()),
              (this.animation = void 0));
          }
          isAnimating() {
            return !!this.animation;
          }
          destroy() {
            (this.dependents?.clear(),
              this.events?.destroy?.notify(),
              this.clearListeners(),
              this.stop(),
              this.stopPassiveEffect?.());
          }
        }));
    });
  var JL,
    vT = S(() => {
      Io();
      JL = (e, t) =>
        t === "zIndex"
          ? !1
          : !!(
              typeof e == "number" ||
              Array.isArray(e) ||
              (typeof e == "string" &&
                (Ft.test(e) || e === "0") &&
                !e.startsWith("url("))
            );
    });
  function wO(e) {
    let t = e[0];
    if (e.length === 1) return !0;
    for (let a = 0; a < e.length; a++) if (e[a] !== t) return !0;
  }
  function CT(e, t, a, o) {
    let r = e[0];
    if (r === null) return !1;
    if (t === "display" || t === "visibility") return !0;
    let s = e[e.length - 1],
      n = JL(r, t),
      i = JL(s, t);
    return !n || !i ? !1 : wO(e) || ((a === "spring" || fn(a)) && o);
  }
  var IT = S(() => {
    Hm();
    vT();
  });
  var TO,
    MO,
    DO,
    kO,
    bT,
    AT = S(() => {
      Zt();
      ((TO = { type: "spring", stiffness: 500, damping: 25, restSpeed: 10 }),
        (MO = (e) => ({
          type: "spring",
          stiffness: 550,
          damping: e === 0 ? 2 * Math.sqrt(550) : 30,
          restSpeed: 10,
        })),
        (DO = { type: "keyframes", duration: 0.8 }),
        (kO = { type: "keyframes", ease: [0.25, 0.1, 0.35, 1], duration: 0.3 }),
        (bT = (e, { keyframes: t }) =>
          t.length > 2
            ? DO
            : ze.has(e)
              ? e.startsWith("scale")
                ? MO(t[1])
                : TO
              : kO));
    });
  function cn(e, t) {
    if (e?.inherit && t) {
      let { inherit: a, ...o } = e;
      return { ...t, ...o };
    }
    return e;
  }
  var jm = S(() => {});
  function Ji(e, t) {
    let a = e?.[t] ?? e?.default ?? e;
    return a !== e ? cn(a, e) : a;
  }
  var Xm = S(() => {
    jm();
  });
  function wT(e) {
    for (let t in e) if (!EO.has(t)) return !0;
    return !1;
  }
  var EO,
    TT = S(() => {
      EO = new Set([
        "when",
        "delay",
        "delayChildren",
        "staggerChildren",
        "staggerDirection",
        "repeat",
        "repeatType",
        "repeatDelay",
        "from",
        "elapsed",
        "out",
        "mixer",
      ]);
    });
  function $L(e) {
    ((e.duration = 0), (e.type = "keyframes"));
  }
  var MT = S(() => {});
  function DT(e) {
    (e.autoplay ?? (e.autoplay = !0),
      e.delay ?? (e.delay = 0),
      e.type ?? (e.type = "keyframes"),
      e.repeat ?? (e.repeat = 0),
      e.repeatDelay ?? (e.repeatDelay = 0),
      e.repeatType ?? (e.repeatType = "loop"));
  }
  var kT = S(() => {});
  function BO(e, t) {
    if (e === t) return !0;
    let a = 0;
    for (let o in e) {
      if (o !== "delay" && o !== "times" && !PO(e[o], t[o])) return !1;
      a++;
    }
    for (let o in t) a--;
    return a === 0;
  }
  function RO(e, t, a, o) {
    let r = {
      ease: "easeOut",
      ...t,
      name: e,
      element: o,
      hasOnUpdate: !!t.onUpdate,
    };
    ((r.onUpdate = r.onComplete = r.velocity = void 0),
      wT(t) || Object.assign(r, bT(e, { keyframes: a })),
      r.duration && (r.duration = Fe(r.duration)),
      r.repeatDelay && (r.repeatDelay = Fe(r.repeatDelay)));
    let s = r.type === !1 || (r.duration === 0 && !r.repeatDelay),
      n = !!(
        mt.instantAnimations ||
        mt.skipAnimations ||
        o?.shouldSkipAnimations ||
        t.skipAnimations
      );
    return (
      (s || n) && $L(r),
      (r.allowFlatten = !t.type && !t.ease),
      DT(r),
      {
        transition: t,
        base: r,
        isInstant: s,
        isSkipped: n,
        isLong: a.length > 2,
        target: a[1],
      }
    );
  }
  function qO(e) {
    if (!("ease" in e)) {
      let { ease: t } = e.base;
      e.ease = er(t) ? t : tr(t);
    }
    return e.ease;
  }
  function OO(e, t, a, o, r) {
    let s = e.plans || (e.plans = {}),
      n = s[t];
    return (
      (!n ||
        !BO(n.transition, a) ||
        n.isLong !== o.length > 2 ||
        (n.target !== o[1] && (n.target === 0 || o[1] === 0)) ||
        n.base.element?.shouldSkipAnimations !== r?.shouldSkipAnimations) &&
        (n = s[t] = RO(t, a, o, r)),
      n
    );
  }
  function ET(e, t) {
    let { type: a, repeat: o = 0, repeatType: r, pseudoElement: s } = e,
      { duration: n = 300 } = e;
    if (fn(a)) Wi() && ({ duration: n, ease: t } = a.applyToOptions({ ...e }));
    else if (a !== Xa) return !1;
    let i = ZL(
        t === "anticipate" || t === "backInOut" || t === "circInOut"
          ? tr(t)
          : t,
        n,
      ),
      l = Array.isArray(i);
    return [
      {
        duration: n,
        easing: l ? "linear" : i,
        fill: "both",
        iterations: o + 1,
        direction: r === "reverse" ? "alternate" : "normal",
        pseudoElement: s,
      },
      l ? i : void 0,
    ];
  }
  function VO(e, t) {
    let a = [...e];
    if (a[0] === null) {
      let o = t.get();
      ((a[0] = o ?? a[a.length - 1]), o === void 0 && t.set(a[0]));
    }
    return (Pm(a), a);
  }
  function UO(e, t) {
    let { keyframes: a } = e,
      o = Math.abs(parseFloat(a[1]) - parseFloat(a[0])) || 100,
      r =
        [
          e.stiffness,
          e.damping,
          e.mass,
          e.duration,
          e.bounce,
          e.visualDuration,
          e.restDelta,
          e.restSpeed,
        ] + "",
      s = r + o;
    if (!t[s]) {
      let n = Ys(e, o, Xt);
      t[s] = { ease: n.ease, duration: Fe(n.duration), type: Xa, curve: r };
    }
    Object.assign(e, t[s]);
  }
  function NO(e, t, a, o, r) {
    let { options: s } = e,
      n = (l, u) => {
        let { name: f, type: c, velocity: d, delay: m } = s,
          y = CT(l, f, c, d);
        if (
          (y ||
            ((mt.instantAnimations || !m) && e.update(Ei(l, s, u)),
            (l[0] = l[l.length - 1]),
            $L(s),
            (s.repeat = 0)),
          (s.finalKeyframe = u),
          (s.keyframes = l),
          r && y && UO(s, r),
          y && !e.composition && nT(s))
        ) {
          pm(s, Xa);
          let { plan: g } = e,
            L =
              s.type === Xa
                ? (g.waapi ?? (g.waapi = ET(s, g.base.ease)))
                : ET(s, g.base.ease);
          if (e.isStopped || t.isStopped) return;
          if (L)
            try {
              return t.pool(e, a.owner.current, L);
            } catch {}
        }
        e.init();
      },
      i = o && (o.KeyframeResolver || _i);
    if (i) {
      let l = new i(s.keyframes, n, s.name, a, o);
      ((e.resolver = l), l.scheduleResolve());
    } else n(VO(s.keyframes, a));
  }
  var PO,
    Mo,
    $i = S(() => {
      J();
      Mm();
      My();
      Ju();
      TL();
      IT();
      AT();
      Xm();
      TT();
      MT();
      kT();
      zL();
      Fm();
      Hm();
      Jy();
      yT();
      mm();
      Yr();
      Qc();
      yt();
      PO = (e, t) =>
        e === t ||
        (Array.isArray(e) &&
          Array.isArray(t) &&
          e.length === t.length &&
          e.every((a, o) => a === t[o]));
      Mo =
        (e, t, a, o, r = {}, s, n, i, l) =>
        (u) => {
          let f = e || {},
            c = Ji(r, t) || {},
            d = Array.isArray(o) ? o : [null, o],
            m = OO(f, t, c, d, n),
            { base: y } = m,
            g = m.isSkipped
              ? 0
              : -((r.elapsed || 0) - Fe(c.delay || r.delay || 0));
          if (
            (y.from !== void 0 && (d[0] = y.from),
            (m.isSkipped || (m.isInstant && !g)) && !l && a.get() !== void 0)
          ) {
            let w = Ei(d, c);
            if (w !== void 0) {
              Z.update(() => {
                (a.set(w), c.onUpdate?.(w), u(), c.onComplete?.());
              });
              return;
            }
          }
          let L = "velocity" in c ? c.velocity : a.getVelocity(),
            h = s?.(t, a, i),
            p = f.animation || (f.animation = new Ni(y.driver)),
            x = p.options;
          (y.autoplay === !1 && (x.autoplay = !1),
            x.startTime ?? (x.startTime = y.startTime));
          let v = l || y.isSync ? void 0 : n,
            b = {
              ...y,
              element: v,
              ease: h ? y.ease : qO(m),
              keyframes: d,
              times: c.times,
              delay: g,
              velocity: L,
              motionValue: a,
            },
            { type: T } = b,
            C =
              h &&
              (T === "spring" || T === Xt) &&
              !L &&
              (f.springs || (f.springs = {})),
            I = p.add(b, a, m, u);
          return ((I.composition = h), NO(I, p, a, v, C), e || p.start(), I);
        };
    });
  function zO(e) {
    let t = FO.exec(e);
    if (!t) return [,];
    let [, a, o, r] = t;
    return [`--${a ?? o}`, r];
  }
  function af(e, t, a = 1) {
    let [o, r] = zO(e);
    if (!o) return;
    let s = window.getComputedStyle(t).getPropertyValue(o);
    if (s) {
      let n = s.trim();
      return Hs(n) ? parseFloat(n) : n;
    }
    return Qr(r) ? af(r, t, a + 1) : r;
  }
  var FO,
    eS = S(() => {
      J();
      Bi();
      FO = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
    });
  var BT,
    PT = S(() => {
      $i();
      Yi();
      BT = (e, t, a, o, r, s) => Mo(void 0, e, t, a, o, Zi, r, !1, s);
    });
  var el,
    Wm = S(() => {
      Zt();
      el = new Set([
        "width",
        "height",
        "top",
        "left",
        "right",
        "bottom",
        ...Kt,
      ]);
    });
  function HO(e) {
    let t = [{}, {}];
    return (
      e?.values.forEach((a, o) => {
        ((t[0][o] = a.get()), (t[1][o] = a.getVelocity()));
      }),
      t
    );
  }
  function of(e, t, a, o) {
    let r = (s) =>
      typeof s == "function" ? s(a !== void 0 ? a : e.custom, ...HO(o)) : s;
    return (
      (t = r(t)),
      typeof t == "string" && (t = e.variants && e.variants[t]),
      r(t)
    );
  }
  var tS = S(() => {});
  function ba(e, t, a) {
    return of(e.getProps(), t, a, e);
  }
  var Km,
    tl = S(() => {
      tS();
      Km = (e, t) => (t === "exit" ? e.presenceContext?.custom : void 0);
    });
  var RT,
    qT = S(() => {
      RT = (e) => Array.isArray(e);
    });
  function GO(e, t, a) {
    e.hasValue(t) ? e.getValue(t).set(a) : e.addValue(t, wt(a));
  }
  function _O(e) {
    return RT(e) ? e[e.length - 1] || 0 : e;
  }
  function Zm(e, t) {
    let a = ba(e, t),
      { transitionEnd: o = {}, transition: r = {}, ...s } = a || {};
    s = { ...s, ...o };
    for (let n in s) {
      let i = _O(s[n]);
      GO(e, n, i);
    }
  }
  var aS = S(() => {
    dn();
    tl();
    qT();
  });
  var ce,
    Wa = S(() => {
      ce = (e) => !!(e && e.getVelocity);
    });
  function OT(e) {
    return !!(ce(e) && e.add);
  }
  var VT = S(() => {
    Wa();
  });
  function rf(e, t) {
    let a = e.getValue("willChange");
    if (OT(a)) return a.add(t);
    if (!a && mt.WillChange) {
      let o = new mt.WillChange("auto");
      (e.addValue("willChange", o), o.add(t));
    }
  }
  var oS = S(() => {
    J();
    VT();
  });
  var sf,
    rS = S(() => {
      sf = "data-framer-appear-id";
    });
  function Ym(e) {
    return e.props[sf];
  }
  var sS = S(() => {
    rS();
  });
  function XO({ protectedKeys: e, needsAnimating: t }, a) {
    let o = a in e && !t[a];
    return ((t[a] = !1), o);
  }
  function Qm(e, t, { delay: a = 0, transitionOverride: o, type: r } = {}) {
    let { transition: s, transitionEnd: n, ...i } = t,
      l = e.getDefaultTransition();
    s = s ? cn(s, l) : l;
    let u = s?.reduceMotion,
      f = s?.skipAnimations;
    o && (s = o);
    let c = [],
      d = {},
      m = {},
      y = r && e.animationState?.getState()[r],
      g = s?.path;
    g &&
      (g.animateValues
        ? g.animateValues(
            (L) => e.getValue(L, e.latestValues[L] ?? 0),
            i,
            s,
            a,
            c,
          )
        : g.animateVisualElement?.(e, i, s, a, c));
    for (let L in i) {
      let h = e.getValue(L, e.latestValues[L] ?? null),
        p = i[L];
      if (p === void 0 || (y && XO(y, L))) continue;
      let x = { delay: a, ...Ji(y?.out[L] || s, L) };
      f && (x.skipAnimations = !0);
      let v = h.get();
      if (
        v !== void 0 &&
        !h.isAnimating() &&
        !Array.isArray(p) &&
        p === v &&
        !x.velocity
      ) {
        Z.update(() => h.set(p));
        continue;
      }
      let b = !1;
      if (jO && window.MotionHandoffAnimation) {
        let I = Ym(e);
        if (I) {
          let w = window.MotionHandoffAnimation(I, L, Z);
          w !== null && ((x.startTime = w), (b = !0));
        }
      }
      rf(e, L);
      let T = u ?? e.shouldReduceMotion;
      h.run(
        Mo(b ? m : d, L, h, p, T && el.has(L) ? { type: !1 } : x, Zi, e, !1, b),
      );
      let C = h.animation;
      C && c.push(C);
    }
    if ((d.animation?.start(), m.animation?.start(), n)) {
      let L = () => Z.update(() => Zm(e, n));
      c.length ? Promise.all(c).then(L) : L();
    }
    return c;
  }
  var jO,
    nS = S(() => {
      Xm();
      jm();
      Wm();
      aS();
      oS();
      sS();
      $i();
      Yi();
      yt();
      jO = typeof window < "u";
    });
  function Jm(e, t, a = {}) {
    let o = ba(e, t, Km(e, a.type)),
      r =
        a.transitionOverride ||
        (o?.transition ?? (e.getDefaultTransition() || {})),
      s = () => Promise.all(o ? Qm(e, o, a) : []),
      n = (l = 0) => {
        let { variantChildren: u } = e,
          { delayChildren: f = 0, staggerChildren: c, staggerDirection: d } = r,
          m = [],
          y = u && (typeof f == "function" || c) && YL(u);
        return (
          u?.forEach((g) => {
            (g.notify("AnimationStart", t),
              m.push(
                Jm(g, t, {
                  ...a,
                  delay:
                    l +
                    (typeof f == "function" ? 0 : f) +
                    Gm(u, g, f, c, d, y || void 0),
                }).then(() => g.notify("AnimationComplete", t)),
              ));
          }),
          Promise.all(m)
        );
      },
      { when: i } = r;
    return i
      ? i === "beforeChildren"
        ? s().then(() => n())
        : n().then(s)
      : Promise.all([s(), n(a.delay)]);
  }
  var UT = S(() => {
    tl();
    QL();
    nS();
  });
  function iS(e, t, a = {}) {
    return (
      e.notify("AnimationStart", t),
      (Array.isArray(t)
        ? Promise.all(t.map((r) => Jm(e, r, a)))
        : typeof t == "string"
          ? Jm(e, t, a)
          : Promise.all(Qm(e, ba(e, t, a.custom), a))
      ).then(() => {
        e.notify("AnimationComplete", t);
      })
    );
  }
  var NT = S(() => {
    tl();
    nS();
    UT();
  });
  var FT,
    zT = S(() => {
      FT = { test: (e) => e === "auto", parse: (e) => e };
    });
  var HT,
    GT = S(() => {
      HT = (e) => (t) => t.test(e);
    });
  var WO,
    lS,
    _T = S(() => {
      zT();
      Js();
      oo();
      GT();
      ((WO = [am, G, Wt, ao, jA, _A, FT]), (lS = (e) => WO.find(HT(e))));
    });
  function jT(e) {
    return typeof e == "number"
      ? e === 0
      : e !== null
        ? e === "none" || e === "0" || _s(e)
        : !0;
  }
  var XT = S(() => {
    J();
  });
  function WT(e, t, a) {
    let o = 0,
      r;
    for (; o < e.length && !r;) {
      let s = e[o];
      (typeof s == "string" && !KO.has(s) && jy(s) && (r = e[o]), o++);
    }
    if (r && a) for (let s of t) e[s] !== r && (e[s] = Gi(a, r));
  }
  var KO,
    KT = S(() => {
      Io();
      Bm();
      KO = new Set(["auto", "none", "0"]);
    });
  var al,
    uS = S(() => {
      Wm();
      _T();
      eS();
      Bi();
      Ju();
      XT();
      KT();
      DL();
      al = class extends _i {
        constructor(t, a, o, r, s) {
          super(t, a, o, r, s, !0);
        }
        scheduleResolve() {
          if (
            this.canReadNow() &&
            (this.readKeyframes(), !this.needsMeasurement)
          )
            return this.complete();
          super.scheduleResolve();
        }
        canReadNow() {
          let { unresolvedKeyframes: t, element: a, motionValue: o } = this,
            r = t[0] ?? o?.get();
          if (!a?.current || r === void 0) return !1;
          for (let s = 0; s < t.length; s++) if (tm(s ? t[s] : r)) return !1;
          return !0;
        }
        readKeyframes() {
          let { unresolvedKeyframes: t, element: a, name: o } = this;
          if (!a?.current) return;
          super.readKeyframes();
          for (let f = 0; f < t.length; f++) {
            let c = t[f];
            if (typeof c == "string" && ((c = c.trim()), Qr(c))) {
              let d = af(c, a.current);
              (d !== void 0 && (t[f] = d),
                f === t.length - 1 && (this.finalKeyframe = c));
            }
          }
          if ((this.resolveNoneKeyframes(), !el.has(o) || t.length !== 2))
            return;
          let [r, s] = t;
          if (typeof r == "number" && typeof s == "number") return;
          let n = lS(r),
            i = lS(s),
            l = tm(r),
            u = tm(s);
          if (l !== u && Rm[o]) {
            this.needsMeasurement = !0;
            return;
          }
          if (n !== i)
            if (ML(n) && ML(i))
              for (let f = 0; f < t.length; f++) {
                let c = t[f];
                typeof c == "string" && (t[f] = parseFloat(c));
              }
            else Rm[o] && (this.needsMeasurement = !0);
        }
        resolveNoneKeyframes() {
          let { unresolvedKeyframes: t, name: a } = this,
            o = [];
          for (let r = 0; r < t.length; r++)
            (t[r] === null || jT(t[r])) && o.push(r);
          o.length && WT(t, o, a);
        }
        measure() {
          let { element: t, name: a } = this;
          return Rm[a](window.getComputedStyle(t.current), () =>
            t.measureViewportBox(),
          );
        }
        measureInitialState() {
          let { element: t, unresolvedKeyframes: a, name: o } = this;
          if (!t?.current) return;
          (o === "height" && (this.suspendedScrollY = window.pageYOffset),
            (this.measuredOrigin = this.measure()),
            (a[0] = this.measuredOrigin));
          let r = a[a.length - 1];
          r !== void 0 && this.motionValue?.jump(r, !1);
        }
        measureEndState() {
          let { element: t, unresolvedKeyframes: a } = this;
          if (!t?.current) return;
          this.motionValue?.jump(this.measuredOrigin, !1);
          let o = a.length - 1,
            r = a[o];
          ((a[o] = this.measure()),
            r !== null &&
              this.finalKeyframe === void 0 &&
              (this.finalKeyframe = r),
            this.resolveNoneKeyframes());
        }
      };
    });
  function fS(e, t) {
    let a = e[e.length - 1];
    for (let o = 1; o <= t; o++) {
      let r = ja(0, t, o);
      e.push(de(a, 1, r));
    }
  }
  var ZT = S(() => {
    J();
    ua();
  });
  function cS(e) {
    ($m(e), dS.unshift(e));
  }
  function $m(e) {
    _a(dS, e);
  }
  function mS(e) {
    return dS.find((t) => t.test(e));
  }
  function ep(e, t, a = {}, o, r) {
    un();
    let s = [],
      { velocity: n, path: i } = a,
      l = r || {},
      u = a.reduceMotion ?? o?.shouldReduceMotion;
    i?.animateValues && o && ((t = { ...t }), i.animateValues(e, t, a, 0, s));
    let f = !1,
      c = o?.current instanceof HTMLElement;
    if (c) for (let m in t) f || (f = ze.has(m));
    for (let m in t) {
      if (m === "transition" || m === "transitionEnd") continue;
      let y = t[m];
      if (y === void 0) continue;
      let g = e(m),
        L = g.get();
      if (
        L !== void 0 &&
        !g.isAnimating() &&
        !Array.isArray(y) &&
        y === L &&
        !n
      ) {
        Z.update(() => g.set(y));
        continue;
      }
      (g.run(Mo(l, m, g, y, u && el.has(m) ? { type: !1 } : a, Zi, o, f)),
        g.animation && s.push(g.animation),
        c &&
          !(
            ze.has(m) ||
            To.has(m) ||
            m.startsWith("origin") ||
            m.startsWith("transition")
          ) &&
          cL(o.current, g));
    }
    r || l.animation?.start();
    let { transitionEnd: d } = t;
    if (d) {
      let m = () =>
        Z.update(() => {
          for (let y in d) e(y).set(d[y]);
        });
      s.length ? Promise.all(s).then(m) : m();
    }
    return s;
  }
  function YT(e, t, a, o, r) {
    return ep(
      (s) => {
        let n = e.getValue(s);
        if (!n) {
          let i = t[s],
            l = ZO(i) ?? e.readValue(s, i);
          n = e.getValue(s, l);
        }
        return n;
      },
      t,
      a,
      o,
      r,
    );
  }
  function ZO(e) {
    let t = Array.isArray(e) ? e[0] : void 0;
    return t === null ? void 0 : t;
  }
  var dS,
    pS,
    hS = S(() => {
      J();
      Wm();
      Zt();
      Zu();
      Yi();
      Xi();
      zm();
      $i();
      yt();
      dS = [];
      pS = (e, t, a, o, r, s) => YT(e.node(t), a, o, r, s);
    });
  var os,
    nf = S(() => {
      os = new WeakMap();
    });
  function sr(e) {
    return Gs(e) && "offsetHeight" in e && !("ownerSVGElement" in e);
  }
  var tp = S(() => {
    J();
  });
  function nr(e) {
    return Gs(e) && "ownerSVGElement" in e;
  }
  var lf = S(() => {
    J();
  });
  function mn(e) {
    return (Yt.current?.add(e), e);
  }
  var Yt,
    pn,
    ir = S(() => {
      Yt = {};
      pn = (e) => (Yt.current ? Yt.current.bind(e) : e);
    });
  function uf(e, t, a) {
    if (e == null) return [];
    if (e instanceof EventTarget) return [e];
    if (typeof e == "string") {
      let o = t ? t.current : Yt.current?.root || document,
        r = a?.[e] ?? o.querySelectorAll(e);
      return r ? Array.from(r) : [];
    }
    return Array.from(e).filter((o) => o != null);
  }
  var gS = S(() => {
    ir();
  });
  var QT,
    hn,
    JT,
    Xe,
    ol = S(() => {
      ((QT = () => ({ translate: 0, scale: 1, origin: 0, originPoint: 0 })),
        (hn = () => ({ x: QT(), y: QT() })),
        (JT = () => ({ min: 0, max: 0 })),
        (Xe = () => ({ x: JT(), y: JT() })));
    });
  function QO(e) {
    let t = $T.get(e);
    if (!t) {
      let a = {
        nodes: [],
        flush: () => {
          let { nodes: o } = a;
          a.nodes = [];
          for (let r = 0; r < o.length; r++) o[r].flush();
          a.nodes.length && e(a.flush);
        },
      };
      $T.set(e, (t = a));
    }
    return t;
  }
  var YO,
    $T,
    rl,
    xS = S(() => {
      yt();
      vo();
      ol();
      dn();
      ((YO = {}), ($T = new Map()));
      rl = class {
        constructor(t = Z.render, a) {
          ((this.step = t),
            (this.isSync = a),
            (this.current = null),
            (this.latestValues = {}),
            (this.values = new Map()),
            (this.bindings = {}),
            (this.pending = []),
            (this.numPending = 0),
            (this.batch = QO(t)));
        }
        set(t, a, o) {
          this.unbind(t);
          let { latestValues: r, isSync: s, onChange: n } = this,
            i = { render: o, value: a, onChange: void 0 };
          if (((this.bindings[t] = i), a)) {
            this.values.set(t, a);
            let l = a.get();
            (l !== void 0 &&
              ((r[t] = l), o && !this.isSilent && this.schedule(o)),
              a.addChangeSubscriber(
                (i.onChange = (u) => {
                  s && Ae.isProcessing
                    ? o?.(u)
                    : ((r[t] = u), n?.call(this, t), o && this.schedule(o));
                }),
              ));
          } else o && this.schedule(o);
          return () => {
            this.bindings[t] === i && (this.unbind(t), this.values.delete(t));
          };
        }
        unbind(t) {
          let a = this.bindings[t];
          if (!a) return;
          let { render: o } = a;
          if ((this.stop(a), o))
            if (o.shared) this.schedule(o);
            else {
              let { pending: r } = this;
              for (let s = 0; s < this.numPending; s++)
                r[s] === o && (r[s] = r[--this.numPending]);
            }
          this.bindings[t] = void 0;
        }
        stop({ value: t, onChange: a, stop: o }) {
          (a && t.removeChangeSubscriber(a), o?.());
        }
        bindValue(t, a) {
          this.bind ? this.bind(this.current, this, t, a) : this.set(t, a);
        }
        addValue(t, a) {
          if (a === this.values.get(t)) return;
          if (this.current) return this.bindValue(t, a);
          (this.unbind(t), this.values.set(t, a));
          let o = a.get();
          o !== void 0 && (this.latestValues[t] = o);
        }
        removeValue(t) {
          (this.unbind(t), this.values.delete(t), delete this.latestValues[t]);
        }
        getValue(t, a) {
          let o = this.values.get(t);
          return (
            !o &&
              a !== void 0 &&
              ((o = wt(a ?? this.getDefaultValue?.(t), { owner: this })),
              this.addValue(t, o)),
            o
          );
        }
        readValue(t, a) {
          return (
            this.latestValues[t] ??
            (this.current && this.read?.(this.current, t, a))
          );
        }
        queue(t) {
          let { pending: a, numPending: o } = this;
          for (let r = 0; r < o; r++) if (a[r] === t) return;
          a[this.numPending++] = t;
        }
        requestFlush() {
          if (this.isScheduled) return;
          this.isScheduled = !0;
          let { batch: t } = this;
          (t.nodes.length || this.step(t.flush, !1, !0), t.nodes.push(this));
        }
        schedule(t) {
          (this.requestFlush(), this.queue(t));
        }
        flush() {
          ((this.isScheduled = !1),
            this.isAllPending && ((this.isAllPending = !1), this.queueAll()));
          let { pending: t, numPending: a } = this;
          this.numPending = 0;
          for (let o = 0; o < a; o++) t[o]();
        }
        queueAll(t) {
          let { bindings: a, latestValues: o } = this;
          for (let r in a) {
            let s = a[r]?.render;
            s && o[r] !== void 0 && (!t || t(r)) && this.queue(s);
          }
        }
        render() {
          this.current && ((this.isAllPending = !0), this.flush());
        }
        measureViewportBox() {
          return Xe();
        }
        getProps() {
          return YO;
        }
      };
    });
  function sl(e, { step: t, sync: a, nodes: o, ...r } = {}) {
    let s = new WeakMap(),
      n = (u) => {
        let f = o?.get(u);
        return f?.bind === e ? f : s.get(u);
      },
      i = (u) => {
        let f = n(u);
        return (
          f ||
            ((f = new rl(t, a)),
            (f.current = u),
            (f.bind = e),
            (f.read = r.read),
            (o && !o.has(u) ? o : s).set(u, f)),
          f
        );
      };
    return Object.assign(
      (u, f) => {
        let c = i(u),
          d = [];
        for (let m in f) d.push(e(u, c, m, f[m]));
        return () => {
          for (let m of d) m();
        };
      },
      r,
      {
        get: (u, f) => n(u)?.getValue(f),
        flush: (u) => n(u)?.flush(),
        state: n,
        node: i,
      },
    );
  }
  var ap = S(() => {
    xS();
  });
  var ff,
    JO,
    op,
    $O,
    nl,
    rs,
    eV,
    rp,
    yS,
    df,
    sp,
    ss = S(() => {
      Vi();
      Kc();
      Xi();
      Hi();
      VL();
      nf();
      Zt();
      tp();
      lf();
      $u();
      oo();
      qm();
      ap();
      Zc();
      ((ff = (e, t, a) => {
        let o = e.shared || (e.shared = {});
        return o[t] || (o[t] = Object.assign(a(), { shared: !0 }));
      }),
        (JO = /^(c[xy]|r[xy]?)$/),
        (op = (e, t) =>
          as(e.latestValues[t], wo[t] || (JO.test(t) ? G : void 0))),
        ($O = {}),
        (nl = (e, t, a) => {
          let o = ff(t, "transform", () => {
              let n = [],
                i = (d) => t.values?.get(d)?.isAnimating(),
                l = t.scheduleRender ? void 0 : n,
                { style: u } = e,
                f = e.ownerSVGElement !== void 0 && e.tagName !== "svg",
                c = () => {
                  bo.get(e)?.check();
                  let { latestValues: d } = t;
                  if (d.transform) return;
                  let { transformTemplate: m } = t.getProps(),
                    y = Um(d, m ? {} : $O, m, l),
                    g =
                      y === "none" &&
                      u.transform &&
                      u.transform !== "none" &&
                      n.some(i);
                  ((u.transform = g ? "translateX(0px)" : y),
                    g && t.schedule?.(c),
                    f &&
                      (u.transformOrigin || (u.transformOrigin = "50% 50%"),
                      u.transformBox ||
                        (u.transformBox =
                          d.transformBox ||
                          t.getProps().style?.transformBox ||
                          "fill-box")));
                };
              return Object.assign(c, { keys: n });
            }),
            { keys: r } = o,
            s = a ? Kt.indexOf(a) : -1;
          if (s >= 0 && !r.includes(a)) {
            let n = r.length;
            for (; n && Kt.indexOf(r[n - 1]) > s;) n--;
            r.splice(n, 0, a);
          }
          return o;
        }),
        (rs = (e, t, a) =>
          ze.has(a)
            ? nl(e, t, a)
            : a.startsWith("origin")
              ? ff(t, "origin", () => () => {
                  e.style.transformOrigin = `${op(t, "originX") ?? "50%"} ${op(t, "originY") ?? "50%"} ${op(t, "originZ") ?? 0}`;
                })
              : eV(e, t, a)),
        (eV = (e, t, a) => {
          let o = To.has(a);
          return () => {
            if (!o) {
              let r = t.values?.get(a);
              r?.isAnimating() && gm.mark?.(e, r);
            }
            Ks(e, a, op(t, a));
          };
        }),
        (rp = (e, t, a, o) => t.set(a, o, rs(e, t, a))),
        (yS = (e) => sr(e) || nr(e)),
        (df = (e, t) => {
          if (ze.has(t)) return Em(e, t);
          let a = getComputedStyle(e),
            o = Ws(t) ? a.getPropertyValue(t) : a[t];
          return (typeof o == "string" && o.trim()) || 0;
        }),
        (sp = sl(rp, { nodes: os })));
    });
  function cf(e) {
    return e.replace(/([A-Z])/g, (t) => `-${t.toLowerCase()}`);
  }
  var LS = S(() => {});
  var np,
    SS = S(() => {
      np = [
        "transform",
        "opacity",
        "clipPath",
        "filter",
        "offsetDistance",
        "offsetPath",
        "offsetRotate",
        "offsetAnchor",
      ];
    });
  function tV(e, t) {
    if (!(t in e)) return !1;
    let a =
      Object.getOwnPropertyDescriptor(Object.getPrototypeOf(e), t) ||
      Object.getOwnPropertyDescriptor(e, t);
    return a && typeof a.set == "function";
  }
  var vS,
    eM = S(() => {
      LS();
      $u();
      qm();
      vS = (e, { latestValues: t }, a, o = a) => {
        let r = tV(e, o);
        !r && (o.startsWith("data") || o.startsWith("aria")) && (o = cf(o));
        let s = wo[a] || wo[o];
        return r
          ? () => {
              e[o] = as(t[a], wo[a]);
            }
          : () => {
              let n = as(t[a], s);
              n == null ? e.removeAttribute(o) : e.setAttribute(o, String(n));
            };
      };
    });
  function tM(e) {
    return e.replace(/^attr([A-Z])/, (t, a) => a.toLowerCase());
  }
  var aV,
    CS,
    IS,
    ip,
    bS,
    lp = S(() => {
      Kc();
      LS();
      nf();
      SS();
      Zt();
      $u();
      eM();
      ss();
      ap();
      ((aV = (e) => ze.has(e) || e.startsWith("origin") || Ws(e)),
        (CS = (e, t, a) => {
          let { latestValues: o } = t;
          return a.startsWith("path") && !ze.has(a)
            ? a === "pathOffset"
              ? () => {
                  (e.setAttribute("pathLength", "1"),
                    e.setAttribute("stroke-dashoffset", `${-o.pathOffset}`));
                }
              : ff(t, "dash", () => () => {
                  let { pathLength: r = 1, pathSpacing: s } = o;
                  (e.setAttribute("pathLength", "1"),
                    e.setAttribute(
                      "stroke-dasharray",
                      `${r} ${s ?? 1 - Number(r)}`,
                    ));
                })
            : a.startsWith("attr")
              ? vS(e, t, a, tM(a))
              : a === "d"
                ? () => {
                    let r = o.d?.replace(/path\(|["')]/g, "");
                    r === void 0 ? e.removeAttribute(a) : e.setAttribute(a, r);
                  }
                : (aV(a) ||
                    (a in e.style && !(a === "offset" && e.tagName === "stop"))
                    ? rs
                    : vS)(e, t, a);
        }),
        (IS = (e, t, a, o) => t.set(a, o, CS(e, t, a))),
        (ip = (e, t) =>
          ze.has(t)
            ? wo[t]?.default || 0
            : Ws(t) || np.includes(t)
              ? df(e, t) || e.getAttribute(cf(t)) || 0
              : ((t = tM(t)),
                e.getAttribute(cf(t)) ?? e.getAttribute(t) ?? void 0)),
        (bS = sl(IS, { nodes: os })));
    });
  function up({ top: e, left: t, right: a, bottom: o }) {
    return { x: { min: t, max: a }, y: { min: e, max: o } };
  }
  function aM({ x: e, y: t }) {
    return { top: t.min, right: e.max, bottom: t.max, left: e.min };
  }
  function oM(e, t) {
    if (!t) return e;
    let a = t({ x: e.left, y: e.top }),
      o = t({ x: e.right, y: e.bottom });
    return { top: a.y, left: a.x, bottom: o.y, right: o.x };
  }
  var AS = S(() => {});
  function il(e, t) {
    return up(oM(e.getBoundingClientRect(), t));
  }
  var fp = S(() => {
    AS();
  });
  function sV() {
    return il(this.current);
  }
  function rM(e) {
    let t = rV[nr(e) ? 1 : 0],
      a = os.get(e) || t.node(e);
    return (
      a.KeyframeResolver ||
        ((a.KeyframeResolver = al),
        (a.measureViewportBox = sV),
        a.read || (a.read = t.read)),
      a
    );
  }
  function wS(e, t, a, o = rM(e), r) {
    return (Yt.current?.track(e), ep((s) => o.getValue(s, null), t, a, o, r));
  }
  var oV,
    rV,
    sM = S(() => {
      ss();
      lp();
      fp();
      nf();
      lf();
      ir();
      uS();
      hS();
      ((oV = () => (
        Object.assign(sp, { test: yS, read: df }),
        Object.assign(bS, { test: nr, read: ip }),
        [sp, bS]
      )),
        (rV = oV()));
    });
  var TS,
    nM = S(() => {
      J();
      ap();
      TS = sl(
        (e, t, a, o) =>
          t.set(a, o, (r = o.get()) => {
            e[a] = r;
          }),
        {
          test: (e) => Gs(e),
          read: (e, t) => {
            let a = e[t];
            return typeof a == "string" || typeof a == "number" ? a : void 0;
          },
          sync: !0,
        },
      );
    });
  var nV,
    Do,
    dp = S(() => {
      qy();
      ((nV = em(queueMicrotask, !1)), (Do = nV.schedule));
    });
  function iM() {
    let e = ue.now();
    ((Ae.delta = xt(0, 1e3 / 60, e - Ae.timestamp)),
      (Ae.timestamp = e),
      (Ae.isProcessing = !0),
      Uu.update.process(Ae),
      Uu.preRender.process(Ae),
      Uu.render.process(Ae),
      (Ae.isProcessing = !1));
  }
  var lM = S(() => {
    J();
    yt();
    vo();
    Ia();
  });
  var lr,
    MS = S(() => {
      lr = {};
    });
  var mf,
    uM = S(() => {
      mf = { value: null, addProjectionMetrics: null, countProjection: void 0 };
    });
  function fM(e, t) {
    let a = ue.now();
    e = pn(e);
    let o = ({ timestamp: r }) => {
      let s = r - a;
      s >= t && (Ye(o), e(s - t));
    };
    return (Z.setup(o, !0), mn(() => Ye(o)));
  }
  var dM = S(() => {
    Ia();
    ir();
    yt();
  });
  function cM(e) {
    return (
      e &&
      typeof e == "object" &&
      Object.prototype.hasOwnProperty.call(e, "current")
    );
  }
  var mM = S(() => {});
  function pM(e) {
    return nr(e) && e.tagName === "svg";
  }
  var hM = S(() => {
    lf();
  });
  function gn(e) {
    return ce(e) ? e.get() : e;
  }
  var DS = S(() => {
    Wa();
  });
  var pf,
    kS = S(() => {
      pf = [
        "borderTopLeftRadius",
        "borderTopRightRadius",
        "borderBottomRightRadius",
        "borderBottomLeftRadius",
      ];
    });
  var ns,
    ES = S(() => {
      ns = (e) => (typeof e == "number" ? e : parseFloat(e));
    });
  function BS(e) {
    return e === void 0 || e === 1;
  }
  function hf({ scale: e, scaleX: t, scaleY: a }) {
    return !BS(e) || !BS(t) || !BS(a);
  }
  function ko(e) {
    return hf(e) || cp(e) || PS(e);
  }
  function PS(e) {
    return (
      e.z ||
      e.rotate ||
      e.rotateX ||
      e.rotateY ||
      e.rotateZ ||
      e.skewX ||
      e.skewY
    );
  }
  function cp(e) {
    return gM(e.x) || gM(e.y);
  }
  function gM(e) {
    return e && e !== "0%";
  }
  var is,
    gf = S(() => {
      is = ["rotate", "rotateX", "rotateY", "rotateZ", "skewX", "skewY"];
    });
  function LM(e, t, a, o, r, s) {
    r
      ? ((e.opacity = de(0, a.opacity ?? 1, iV(o))),
        (e.opacityExit = de(t.opacity ?? 1, 0, lV(o))))
      : s && (e.opacity = de(t.opacity ?? 1, a.opacity ?? 1, o));
    for (let n = 0; n < pf.length; n++) {
      let i = pf[n],
        l = yM(t, i),
        u = yM(a, i);
      if (l === void 0 && u === void 0) continue;
      (l || (l = 0),
        u || (u = 0),
        l === 0 || u === 0 || xM(l) === xM(u)
          ? ((e[i] = Math.max(de(ns(l), ns(u), o), 0)),
            (Wt.test(u) || Wt.test(l)) && (e[i] += "%"))
          : (e[i] = u));
    }
    for (let n = 0; n < is.length; n++) {
      let i = is[n];
      (t[i] || a[i]) && (e[i] = de(t[i] || 0, a[i] || 0, o));
    }
  }
  function yM(e, t) {
    return e[t] !== void 0 ? e[t] : e.borderRadius;
  }
  function SM(e, t, a) {
    return (o) => (o < e ? 0 : o > t ? 1 : a(ja(e, t, o)));
  }
  var xM,
    iV,
    lV,
    vM = S(() => {
      ua();
      oo();
      J();
      kS();
      ES();
      gf();
      xM = (e) => typeof e == "number" || G.test(e);
      ((iV = SM(0, 0.5, qu)), (lV = SM(0.5, 0.95, Oe)));
    });
  var CM,
    IM,
    bM = S(() => {
      J();
      Yr();
      ((CM = (e, t, { x: a, y: o }) => {
        let r = e * e + t * t;
        return r < 1 ? 0 : (-1e3 * (a * e + o * t)) / r;
      }),
        (IM = (e, t = 300) => {
          let a = xt(0.25, 2, t / 300),
            { stiffness: o, damping: r } = Jc({
              ...e,
              duration: e.duration && Fe(e.duration),
            });
          return { ...e, stiffness: o, damping: r * Math.sqrt(a), mass: a };
        }));
    });
  function mp(e, t) {
    ((e.min = t.min), (e.max = t.max));
  }
  function Ka(e, t) {
    (mp(e.x, t.x), mp(e.y, t.y));
  }
  function RS(e, t) {
    ((e.translate = t.translate),
      (e.scale = t.scale),
      (e.originPoint = t.originPoint),
      (e.origin = t.origin));
  }
  var AM = S(() => {});
  function xf(e, t, a) {
    let o = e - a,
      r = t * o;
    return a + r;
  }
  function wM(e, t, a, o, r) {
    return (r !== void 0 && (e = xf(e, r, o)), xf(e, a, o) + t);
  }
  function qS(e, t = 0, a = 1, o, r) {
    ((e.min = wM(e.min, t, a, o, r)), (e.max = wM(e.max, t, a, o, r)));
  }
  function OS(e, { x: t, y: a }) {
    (qS(e.x, t.translate, t.scale, t.originPoint),
      qS(e.y, a.translate, a.scale, a.originPoint));
  }
  function EM(e, t, a, o = !1) {
    let r = a.length;
    if (!r) return;
    t.x = t.y = 1;
    let s, n;
    for (let i = 0; i < r; i++)
      ((s = a[i]),
        (n = s.projectionDelta),
        s.options.visualElement?.props.style?.display !== "contents" &&
          (o === !0 &&
            s.options.layoutScroll &&
            s.scroll &&
            s !== s.root &&
            (Aa(e.x, -s.scroll.offset.x), Aa(e.y, -s.scroll.offset.y)),
          n && ((t.x *= n.x.scale), (t.y *= n.y.scale), OS(e, n)),
          o &&
            (o.path?.[i] || o) !== s &&
            ko(s.latestValues) &&
            yf(e, s.latestValues, s.layout?.layoutBox)));
    (t.x < MM && t.x > TM && (t.x = 1), t.y < MM && t.y > TM && (t.y = 1));
  }
  function Aa(e, t) {
    ((e.min += t), (e.max += t));
  }
  function DM(e, t, a, o, r = 0.5) {
    let s = de(e.min, e.max, r);
    qS(e, t, a, s, o);
  }
  function kM(e, t) {
    return typeof e == "string" ? (parseFloat(e) / 100) * (t.max - t.min) : e;
  }
  function yf(e, t, a) {
    let o = a ?? e;
    (DM(e.x, kM(t.x, o.x), t.scaleX, t.scale, t.originX),
      DM(e.y, kM(t.y, o.y), t.scaleY, t.scale, t.originY));
  }
  var TM,
    MM,
    pp = S(() => {
      ua();
      gf();
      ((TM = 0.999999999999), (MM = 1.0000000000001));
    });
  function pt(e) {
    return e.max - e.min;
  }
  function VM(e, t, a) {
    return Math.abs(e - t) <= a;
  }
  function BM(e, t, a, o = 0.5) {
    ((e.origin = o),
      (e.originPoint = de(t.min, t.max, e.origin)),
      (e.scale = pt(a) / pt(t)),
      (e.translate = de(a.min, a.max, e.origin) - e.originPoint),
      ((e.scale >= uV && e.scale <= fV) || isNaN(e.scale)) && (e.scale = 1),
      ((e.translate >= dV && e.translate <= cV) || isNaN(e.translate)) &&
        (e.translate = 0));
  }
  function Lf(e, t, a, o) {
    (BM(e.x, t.x, a.x, o?.originX), BM(e.y, t.y, a.y, o?.originY));
  }
  function PM(e, t, a, o = 0) {
    let r = o ? de(a.min, a.max, o) : a.min;
    ((e.min = r + t.min), (e.max = e.min + pt(t)));
  }
  function UM(e, t, a, o) {
    (PM(e.x, t.x, a.x, o?.x), PM(e.y, t.y, a.y, o?.y));
  }
  function RM(e, t, a, o = 0) {
    let r = o ? de(a.min, a.max, o) : a.min;
    ((e.min = t.min - r), (e.max = e.min + pt(t)));
  }
  function Sf(e, t, a, o) {
    (RM(e.x, t.x, a.x, o?.x), RM(e.y, t.y, a.y, o?.y));
  }
  var qM,
    uV,
    fV,
    OM,
    dV,
    cV,
    vf = S(() => {
      ua();
      ((qM = 1e-4),
        (uV = 1 - qM),
        (fV = 1 + qM),
        (OM = 0.01),
        (dV = 0 - OM),
        (cV = 0 + OM));
    });
  function NM(e, t, a, o, r) {
    return (
      (e -= t),
      (e = xf(e, 1 / a, o)),
      r !== void 0 && (e = xf(e, 1 / r, o)),
      e
    );
  }
  function mV(e, t = 0, a = 1, o = 0.5, r, s = e, n = e) {
    if (
      (Wt.test(t) &&
        ((t = parseFloat(t)), (t = de(n.min, n.max, t / 100) - n.min)),
      typeof t != "number")
    )
      return;
    let i = de(s.min, s.max, o);
    (e === s && (i -= t),
      (e.min = NM(e.min, t, a, i, r)),
      (e.max = NM(e.max, t, a, i, r)));
  }
  function FM(e, t, [a, o, r], s, n) {
    mV(e, t[a], t[o], t[r], t.scale, s, n);
  }
  function VS(e, t, a, o) {
    (FM(e.x, t, pV, a?.x, o?.x), FM(e.y, t, hV, a?.y, o?.y));
  }
  var pV,
    hV,
    zM = S(() => {
      ua();
      oo();
      pp();
      ((pV = ["x", "scaleX", "originX"]), (hV = ["y", "scaleY", "originY"]));
    });
  function GM(e, t) {
    ((e.min = t(e.min)), (e.max = t(e.max)));
  }
  function gp(e) {
    (hp ?? (hp = HM("applewebkit/") && !HM("chrome/") ? Math.round : Oe),
      GM(e.x, hp),
      GM(e.y, hp));
  }
  var HM,
    hp,
    US = S(() => {
      J();
      HM = (e) =>
        typeof navigator < "u" &&
        navigator.userAgent &&
        navigator.userAgent.toLowerCase().includes(e);
    });
  function _M(e) {
    return e.translate === 0 && e.scale === 1;
  }
  function xp(e) {
    return _M(e.x) && _M(e.y);
  }
  function jM(e, t) {
    return e.min === t.min && e.max === t.max;
  }
  function WM(e, t) {
    return jM(e.x, t.x) && jM(e.y, t.y);
  }
  function XM(e, t) {
    return (
      Math.round(e.min) === Math.round(t.min) &&
      Math.round(e.max) === Math.round(t.max)
    );
  }
  function NS(e, t) {
    return XM(e.x, t.x) && XM(e.y, t.y);
  }
  function FS(e) {
    return pt(e.x) / pt(e.y);
  }
  function zS(e, t) {
    return (
      e.translate === t.translate &&
      e.scale === t.scale &&
      e.originPoint === t.originPoint
    );
  }
  var KM = S(() => {
    vf();
  });
  var yp,
    ZM = S(() => {
      J();
      yp = class {
        constructor() {
          this.members = [];
        }
        add(t) {
          Eu(this.members, t);
          for (let a = this.members.length - 1; a >= 0; a--) {
            let o = this.members[a];
            if (o === t || o === this.lead || o === this.prevLead) continue;
            let r = o.instance;
            (!r || r.isConnected === !1) &&
              !o.snapshot &&
              (_a(this.members, o), o.unmount());
          }
          t.scheduleRender();
        }
        remove(t) {
          if (
            (_a(this.members, t),
            t === this.prevLead && (this.prevLead = void 0),
            t === this.lead)
          ) {
            let a = this.members[this.members.length - 1];
            a && this.promote(a);
          }
        }
        relegate(t) {
          for (let a = this.members.indexOf(t) - 1; a >= 0; a--) {
            let o = this.members[a];
            if (o.isPresent !== !1 && o.instance?.isConnected !== !1)
              return (this.promote(o), !0);
          }
          return !1;
        }
        promote(t, a) {
          let o = this.lead;
          if (t !== o && ((this.prevLead = o), (this.lead = t), t.show(), o)) {
            (o.updateSnapshot(), t.scheduleRender());
            let { layoutDependency: r } = o.options,
              { layoutDependency: s } = t.options;
            ((r === void 0 || r !== s) &&
              ((t.resumeFrom = o),
              a && (o.preserveOpacity = !0),
              o.snapshot &&
                ((t.snapshot = o.snapshot),
                (t.snapshot.latestValues =
                  o.animationValues || o.latestValues)),
              t.root?.isUpdating && (t.isLayoutDirty = !0)),
              t.options.crossfade === !1 && o.hide());
          }
        }
        exitAnimationComplete() {
          this.members.forEach((t) => {
            (t.options.onExitComplete?.(),
              t.resumingFrom?.options.onExitComplete?.());
          });
        }
        scheduleRender() {
          this.members.forEach((t) => t.instance && t.scheduleRender(!1));
        }
        removeLeadSnapshot() {
          this.lead?.snapshot && (this.lead.snapshot = void 0);
        }
      };
    });
  function YM(e, t) {
    return t.max === t.min ? 0 : (e / (t.max - t.min)) * 100;
  }
  var ll,
    QM = S(() => {
      oo();
      ll = {
        correct: (e, t) => {
          if (!t.target) return e;
          if (typeof e == "string")
            if (G.test(e)) e = parseFloat(e);
            else return e;
          let a = YM(e, t.target.x),
            o = YM(e, t.target.y);
          return `${a}% ${o}%`;
        },
      };
    });
  var JM,
    HS,
    $M,
    eD,
    tD = S(() => {
      Io();
      ua();
      eD = {
        correct: (e, { treeScale: t, projectionDelta: a }) => {
          if (e !== JM) {
            let u = es(e);
            ((JM = e), (HS = u.values), ($M = Ri(u)));
          }
          if (HS.length > 5) return e;
          let o = HS.slice(),
            r = $M,
            s = typeof o[0] != "number" ? 1 : 0,
            n = a.x.scale * t.x,
            i = a.y.scale * t.y;
          ((o[0 + s] /= n), (o[1 + s] /= i));
          let l = de(n, i, 0.5);
          return (
            typeof o[2 + s] == "number" && (o[2 + s] /= l),
            typeof o[3 + s] == "number" && (o[3 + s] /= l),
            r(o)
          );
        },
      };
    });
  var aD,
    oD = S(() => {
      kS();
      QM();
      tD();
      aD = {
        borderRadius: Object.assign({}, ll, { applyTo: pf.slice() }),
        borderTopLeftRadius: ll,
        borderTopRightRadius: ll,
        borderBottomLeftRadius: ll,
        borderBottomRightRadius: ll,
        boxShadow: eD,
      };
    });
  function rD(e, t, a) {
    let o = "",
      r = e.x.translate / t.x,
      s = e.y.translate / t.y,
      n = a?.z || 0;
    n
      ? (o = `translate3d(${r}px, ${s}px, ${n}px) `)
      : (r || s) && (o = `translate(${r}px, ${s}px) `);
    let i = "";
    if (a) {
      let { transformPerspective: l } = a;
      l && (o = `perspective(${l}px) ${o}`);
      for (let u = 0; u < is.length; u++) {
        let f = is[u],
          c = a[f];
        (c && (i += `${f}(${c}deg) `),
          !u && a.pathRotation && (i += `rotate(${a.pathRotation}deg) `));
      }
    }
    if (i) {
      ((t.x !== 1 || t.y !== 1) && (o += `scale(${1 / t.x}, ${1 / t.y}) `),
        (o += i));
      let l = e.x.scale * t.x,
        u = e.y.scale * t.y;
      (l !== 1 || u !== 1) && (o += `scale(${l}, ${u})`);
    } else
      e.x.scale !== 1 || e.y.scale !== 1
        ? (o += `scale(${e.x.scale}, ${e.y.scale})`)
        : !o && (t.x !== 1 || t.y !== 1) && (o = "scale(1, 1)");
    return o || "none";
  }
  var sD = S(() => {
    gf();
  });
  function Za(e) {
    return [e("x"), e("y")];
  }
  var GS = S(() => {});
  var nD,
    iD = S(() => {
      nD = (e, t) => e.depth - t.depth;
    });
  var Lp,
    lD = S(() => {
      iD();
      Lp = class {
        constructor() {
          this.children = new Set();
        }
        add(t) {
          (this.children.add(t), (this.sorted = void 0));
        }
        remove(t) {
          this.children.delete(t) && (this.sorted = void 0);
        }
        forEach(t) {
          let { children: a } = this,
            o = this.sorted || (this.sorted = [...a].sort(nD));
          for (let r = 0; r < o.length; r++) {
            let s = o[r];
            (o === this.sorted || a.has(s)) && t(s);
          }
        }
      };
    });
  var xn,
    _S = S(() => {
      xn = { hasAnimatedSinceResize: !0, hasEverUpdated: !1 };
    });
  function xD(e) {
    if (((e.hasCheckedOptimisedAppear = !0), e.root === e)) return;
    let { visualElement: t } = e.options;
    if (!t) return;
    let a = Ym(t);
    if (window.MotionHasOptimisedAnimation(a, "transform")) {
      let { layout: r, layoutId: s } = e.options;
      window.MotionCancelOptimisedAnimation(a, "transform", Z, !(r || s));
    }
    let { parent: o } = e;
    o && !o.hasCheckedOptimisedAppear && xD(o);
  }
  function yD(e) {
    if (e)
      return e.options.allowProjection !== !1 && !e.projection?.isMeasureOnly
        ? e.projection
        : yD(e.parent);
  }
  function Ip({
    attachResizeListener: e,
    defaultParent: t,
    measureScroll: a,
    checkIsScrollRoot: o,
    resetTransform: r,
  }) {
    return (
      Object.assign(lr, { ...aD, ...lr }),
      class {
        static create(n, i, l) {
          let u = n.projection;
          if (u && !u.isMeasureOnly) return;
          let {
              layoutId: f,
              layout: c,
              drag: d,
              dragConstraints: m,
              layoutScroll: y,
              layoutRoot: g,
              layoutAnchor: L,
              layoutCrossfade: h,
            } = i,
            p = (n.projection = new this(
              n.latestValues,
              i["data-framer-portal-id"] ? void 0 : yD(n.parent),
            ));
          (p.setOptions({
            layoutId: f,
            layout: c,
            alwaysMeasureLayout: !!d || (m && cM(m)),
            visualElement: n,
            animationType: typeof c == "string" ? c : "both",
            initialPromotionConfig: l,
            crossfade: h,
            layoutScroll: y,
            layoutRoot: g,
            layoutAnchor: L,
          }),
            u?.isMeasureOnly && u.upgrade?.([p]),
            n.current && !p.instance && p.mount(n.current));
          let x = p.getStack()?.lead;
          x &&
            !p.root.isUpdateBlocked() &&
            (x.willUpdate(), x.scheduleCheckAfterUnmount());
        }
        constructor(n = {}, i = t?.()) {
          ((this.id = vV++),
            (this.animationId = 0),
            (this.animationCommitId = 0),
            (this.children = new Set()),
            (this.options = {}),
            (this.isTreeAnimating = !1),
            (this.isAnimationBlocked = !1),
            (this.isLayoutDirty = !1),
            (this.isProjectionDirty = !1),
            (this.isSharedProjectionDirty = !1),
            (this.isTransformDirty = !1),
            (this.updateManuallyBlocked = !1),
            (this.updateBlockedByResize = !1),
            (this.isUpdating = !1),
            (this.isSVG = !1),
            (this.needsReset = !1),
            (this.shouldResetTransform = !1),
            (this.hasCheckedOptimisedAppear = !1),
            (this.treeScale = { x: 1, y: 1 }),
            (this.eventHandlers = new Map()),
            (this.hasTreeAnimated = !1),
            (this.updateScheduled = !1),
            (this.scheduleUpdate = () => this.update()),
            (this.projectionUpdateScheduled = !1),
            (this.checkUpdateFailed = () => {
              this.isUpdating &&
                ((this.isUpdating = !1), this.clearAllSnapshots());
            }),
            (this.updateProjection = () => {
              if (
                ((this.projectionUpdateScheduled = !1),
                this.nodes.forEach(bV),
                this.nodes.forEach(PV),
                this.nodes.forEach(RV),
                this.nodes.forEach(AV),
                (jS = dL),
                this.nodes.forEach(LV),
                Sp.length)
              ) {
                let { x: l, y: u } = this.scroll?.offset || { x: 0, y: 0 },
                  { innerWidth: f, innerHeight: c } = window,
                  d = Sp.filter((m) => (m.hasLayer = SV(m, l, u, f, c)));
                (jS + d.length > xV() && d.forEach((m) => (m.hasLayer = !1)),
                  (Sp.length = 0));
              }
              mf.countProjection?.();
            }),
            (this.resolvedRelativeTargetAt = 0),
            (this.hasProjected = !1),
            (this.written = {}),
            (this.isVisible = !0),
            (this.animationProgress = 0),
            (this.sharedNodes = new Map()),
            (this.stacksChanged = 0),
            (this.latestValues = n),
            (this.root = i ? i.root || i : this),
            (this.path = i ? [...i.path, i] : []),
            (this.parent = i),
            (this.depth = i ? i.depth + 1 : 0));
          for (let l = 0; l < this.path.length; l++)
            this.path[l].shouldResetTransform = !0;
          this.root === this && (this.nodes = new Lp());
        }
        addEventListener(n, i) {
          return (
            this.eventHandlers.has(n) || this.eventHandlers.set(n, new Ca()),
            this.eventHandlers.get(n).add(i)
          );
        }
        notifyListeners(n, ...i) {
          this.eventHandlers.get(n)?.notify(...i);
        }
        hasListeners(n) {
          return this.eventHandlers.has(n);
        }
        mount(n) {
          if (this.instance) return;
          ((this.isSVG = nr(n) && !pM(n)),
            (this.instance = n),
            (this.written = {}));
          let { layoutId: i, layout: l, visualElement: u } = this.options;
          if (
            (u && !u.current && u.mount(n),
            this.inTree ? this.root.nodes.add(this) : vp(this),
            this.parent?.children.add(this),
            this.root.hasTreeAnimated && (l || i) && (this.isLayoutDirty = !0),
            e)
          ) {
            let f,
              c = 0,
              d = () => (this.root.updateBlockedByResize = !1);
            (Z.read(() => {
              c = window.innerWidth;
            }),
              e(n, () => {
                let m = window.innerWidth;
                m !== c &&
                  ((c = m),
                  (this.root.updateBlockedByResize = !0),
                  f?.(),
                  (f = fM(d, 250)),
                  xn.hasAnimatedSinceResize &&
                    ((xn.hasAnimatedSinceResize = !1), this.nodes.forEach(pD)));
              }));
          }
          (i && this.root.registerSharedNode(i, this),
            this.addLayoutListener());
        }
        addLayoutListener() {
          let {
            layoutId: n,
            layout: i,
            visualElement: l,
            animate: u,
          } = this.options;
          !this.instance ||
            this.hasLayoutListener ||
            u === !1 ||
            !l ||
            !(n || i) ||
            ((this.hasLayoutListener = !0),
            this.addEventListener(
              "didUpdate",
              ({
                delta: f,
                hasLayoutChanged: c,
                hasRelativeLayoutChanged: d,
                layout: m,
              }) => {
                if (this.isAnimationBlocked) {
                  ((this.target = void 0), (this.relativeTarget = void 0));
                  return;
                }
                let y =
                    this.options.transition || l.getDefaultTransition() || GV,
                  { onLayoutAnimationStart: g, onLayoutAnimationComplete: L } =
                    l.getProps(),
                  h = !this.targetLayout || !NS(this.targetLayout, m),
                  p = !c && d;
                if (
                  this.options.layoutRoot ||
                  this.resumeFrom ||
                  p ||
                  (c && (h || !this.currentAnimation))
                ) {
                  this.resumeFrom &&
                    ((this.resumingFrom = this.resumeFrom),
                    (this.resumingFrom.resumingFrom = void 0));
                  let x = { ...Ji(y, "layout"), onPlay: g, onComplete: L };
                  ((l.shouldReduceMotion || this.options.layoutRoot) &&
                    ((x.delay = 0), (x.type = !1)),
                    this.startAnimation(x),
                    this.setAnimationOrigin(f, p, x.path));
                } else
                  (c || pD(this),
                    this.isLead() && this.options.onExitComplete?.());
                this.targetLayout = m;
              },
            ));
        }
        unmount() {
          (this.options.layoutId && this.willUpdate(!0, !0),
            this.root.nodes.remove(this),
            this.getStack()?.remove(this),
            this.parent?.children.delete(this),
            (this.instance = void 0),
            this.eventHandlers.clear(),
            (this.hasLayoutListener = !1),
            Ye(this.updateProjection));
        }
        blockUpdate() {
          this.updateManuallyBlocked = !0;
        }
        unblockUpdate() {
          this.updateManuallyBlocked = !1;
        }
        isUpdateBlocked() {
          return this.updateManuallyBlocked || this.updateBlockedByResize;
        }
        startUpdate(n) {
          this.isUpdateBlocked() ||
            ((this.isUpdating = !0),
            (this.pageBoxes = new Map()),
            this.nodes?.forEach(qV),
            this.animationId++,
            n || this.nodes?.forEach(DV));
        }
        getTransformTemplate() {
          let { visualElement: n } = this.options;
          return n?.getProps().transformTemplate;
        }
        willUpdate(n = !0, i) {
          if (
            ((this.root.hasTreeAnimated = !0),
            vp(this, !0),
            this.root.isUpdateBlocked())
          ) {
            this.options.onExitComplete?.();
            return;
          }
          if (
            (window.MotionCancelOptimisedAnimation &&
              !this.hasCheckedOptimisedAppear &&
              xD(this),
            !this.root.isUpdating && this.root.startUpdate(i),
            i && (this.root.pageBoxes = void 0),
            this.isLayoutDirty)
          )
            return;
          (Cp(this), (this.isLayoutDirty = !0));
          for (let c = 0; c < this.path.length; c++) {
            let d = this.path[c];
            (LD(d),
              d.options.layoutRoot && d.willUpdate(!1),
              d.isAnimationBlocked &&
                (d.dragSnapshot || (d.dragSnapshot = d.measure()),
                (this.dragAncestor = d)));
          }
          let { layoutId: l, layout: u } = this.options;
          if (l === void 0 && !u) return;
          let f = this.getTransformTemplate();
          ((this.prevTransformTemplateValue = f
            ? f(this.latestValues, "")
            : void 0),
            this.updateSnapshot(),
            n && this.notifyListeners("willUpdate"));
        }
        update() {
          if (
            ((this.updateScheduled = !1),
            (this.pageBoxes = void 0),
            this.isUpdateBlocked())
          ) {
            let i = this.updateBlockedByResize;
            (this.unblockUpdate(),
              (this.updateBlockedByResize = !1),
              this.clearAllSnapshots(),
              i && this.nodes.forEach(TV),
              this.nodes.forEach(cD));
            return;
          }
          if (this.animationId <= this.animationCommitId) {
            this.nodes.forEach(mD);
            return;
          }
          ((this.animationCommitId = this.animationId),
            this.isUpdating
              ? ((this.isUpdating = !1),
                this.nodes.forEach(kV),
                this.nodes.forEach(EV),
                this.nodes.forEach(BV),
                (this.pageBoxes = new Map()),
                this.nodes.forEach(CV),
                (this.pageBoxes = void 0),
                this.nodes.forEach(IV))
              : this.nodes.forEach(mD),
            this.clearAllSnapshots(),
            iM());
        }
        didUpdate() {
          this.updateScheduled ||
            ((this.updateScheduled = !0), Do.read(this.scheduleUpdate));
        }
        clearAllSnapshots() {
          ((this.pageBoxes = void 0),
            this.nodes.forEach(wV),
            this.sharedNodes.forEach((n, i) =>
              n.members.length
                ? n.removeLeadSnapshot()
                : this.sharedNodes.delete(i) && this.stacksChanged++,
            ));
        }
        scheduleUpdateProjection() {
          this.projectionUpdateScheduled ||
            ((this.projectionUpdateScheduled = !0),
            Z.preRender(this.updateProjection, !1, !0));
        }
        scheduleCheckAfterUnmount() {
          Z.postRender(() => {
            this.isLayoutDirty
              ? this.root.didUpdate()
              : this.root.checkUpdateFailed();
          });
        }
        updateSnapshot() {
          if (this.snapshot || !this.instance) return;
          let n = this.measure(),
            { x: i, y: l } = n.measuredBox;
          if (((this.snapshot = pt(i) || pt(l) ? n : void 0), this.snapshot)) {
            let { visualElement: u } = this.options,
              f = this.currentAnimation?.state === "running",
              c = f && this.animationEdges;
            f &&
              this.relativeTarget &&
              (this.snapshot.relativeVelocity =
                this.relativeVelocity?.slice() || []);
            let d = this.motionValue,
              m =
                (c &&
                  (d.current - d.prevFrameValue) /
                    (d.updatedAt - d.prevUpdatedAt)) ||
                0,
              y = [0, 1, 2, 3, 4, 5].map(
                (g) =>
                  (g < 4
                    ? c && (this.edgeValues ? this.edgeVelocity(g) : -c[g] * m)
                    : u?.getValue(g < 5 ? "x" : "y")?.getVelocity()) || 0,
              );
            y.some(Boolean) && (this.snapshot.velocity = y);
          }
        }
        updateLayout() {
          if (
            !this.instance ||
            (this.updateScroll(),
            !(this.options.alwaysMeasureLayout && this.isLead()) &&
              !this.isLayoutDirty)
          )
            return;
          if (this.resumeFrom && !this.resumeFrom.instance)
            for (let l = 0; l < this.path.length; l++)
              this.path[l].updateScroll();
          let n = this.layout;
          ((this.layout = this.measure(!1)),
            this.layoutCorrected || (this.layoutCorrected = Xe()),
            (this.isLayoutDirty = !1),
            (this.projectionDelta = void 0),
            this.notifyListeners("measure", this.layout.layoutBox));
          let { visualElement: i } = this.options;
          i?.notify("LayoutMeasure", this.layout.layoutBox, n?.layoutBox);
        }
        updateScroll(n = "measure") {
          let { scroll: i, instance: l } = this,
            { animationId: u } = this.root;
          if (
            this.options.layoutScroll &&
            l &&
            !(i && i.animationId === u && i.phase === n)
          ) {
            let f = o(l);
            this.scroll = {
              animationId: u,
              phase: n,
              isRoot: f,
              offset: a(l),
              wasRoot: i ? i.isRoot : f,
            };
          }
        }
        resetTransform() {
          if (!r) return;
          let n =
            this.isLayoutDirty ||
            this.shouldResetTransform ||
            this.options.alwaysMeasureLayout;
          n && Cp(this);
          let i = this.projectionDelta && !xp(this.projectionDelta),
            l = this.getTransformTemplate(),
            u = l ? l(this.latestValues, "") : void 0,
            f = u !== this.prevTransformTemplateValue;
          n &&
            this.instance &&
            (i || ko(this.latestValues) || f) &&
            (r(this.instance, u),
            (this.shouldResetTransform = !1),
            this.scheduleRender());
        }
        measure(n = !0) {
          let i = this.measurePageBox(),
            l = this.removeElementScroll(i);
          return (
            n && (l = this.removeTransform(l)),
            gp(l),
            {
              animationId: this.root.animationId,
              measuredBox: i,
              layoutBox: l,
              latestValues: {},
              source: this.id,
            }
          );
        }
        measurePageBox() {
          let { visualElement: n } = this.options;
          if (!n) return Xe();
          let i = n.measureViewportBox();
          if (!(this.scroll?.wasRoot || this.path.some(_V))) {
            let { scroll: u } = this.root;
            u && (Aa(i.x, u.offset.x), Aa(i.y, u.offset.y));
          }
          return i;
        }
        removeElementScroll(n) {
          let i = Xe();
          if ((Ka(i, n), this.scroll?.wasRoot)) return i;
          for (let l = 0; l < this.path.length; l++) {
            let u = this.path[l],
              { scroll: f, options: c } = u;
            u !== this.root &&
              f &&
              c.layoutScroll &&
              (f.wasRoot && Ka(i, n), Aa(i.x, f.offset.x), Aa(i.y, f.offset.y));
          }
          return i;
        }
        applyTransform(n, i = !1, l, u, f = 0) {
          let c = l || Xe();
          Ka(c, n);
          for (let d = f; d < this.path.length; d++) {
            let m = this.path[d];
            (!i &&
              m.options.layoutScroll &&
              m.scroll &&
              m !== m.root &&
              (Aa(c.x, -m.scroll.offset.x), Aa(c.y, -m.scroll.offset.y)),
              ko(m.latestValues) && yf(c, m.latestValues, m.layout?.layoutBox));
          }
          return (
            !u &&
              ko(this.latestValues) &&
              yf(c, this.latestValues, this.layout?.layoutBox),
            c
          );
        }
        removeTransform(n) {
          let i = Xe();
          Ka(i, n);
          for (let l = 0; l < this.path.length; l++) {
            let u = this.path[l];
            if (!ko(u.latestValues)) continue;
            let f;
            if (u.instance) {
              hf(u.latestValues) && u.updateSnapshot();
              let { pageBoxes: c } = this.root;
              ((f = c?.get(u)),
                f || ((f = Xe()), Ka(f, u.measurePageBox()), c?.set(u, f)));
            }
            VS(i, u.latestValues, u.snapshot?.layoutBox, f);
          }
          return (ko(this.latestValues) && VS(i, this.latestValues), i);
        }
        setTargetDelta(n) {
          ((this.targetDelta = n),
            this.root.scheduleUpdateProjection(),
            (this.isProjectionDirty = !0));
        }
        setOptions(n) {
          ((this.options = { ...this.options, ...n }),
            this.addLayoutListener(),
            vp(this));
        }
        clearMeasurements() {
          ((this.scroll = void 0),
            (this.layout = void 0),
            (this.snapshot = void 0),
            (this.prevTransformTemplateValue = void 0),
            (this.targetDelta = void 0),
            (this.target = void 0),
            (this.isLayoutDirty = !1));
        }
        forceRelativeParentToResolveTarget() {
          let { relativeParent: n } = this;
          n &&
            n.resolvedRelativeTargetAt !== Ae.timestamp &&
            n.resolveTargetDelta(!0);
        }
        resolveTargetDelta(n = !1) {
          let i = this.getLead();
          (this.isProjectionDirty ||
            (this.isProjectionDirty = i.isProjectionDirty),
            this.isTransformDirty ||
              (this.isTransformDirty = i.isTransformDirty),
            this.isSharedProjectionDirty ||
              (this.isSharedProjectionDirty = i.isSharedProjectionDirty));
          let l = !!this.resumingFrom || this !== i;
          if (!(
            n ||
            (l && this.isSharedProjectionDirty) ||
            this.isProjectionDirty ||
            this.parent?.isProjectionDirty ||
            this.attemptToResolveRelativeTarget ||
            this.root.updateBlockedByResize
          ))
            return;
          let { layout: f, layoutId: c } = this.options;
          if (!this.layout || !(f || c)) return;
          this.resolvedRelativeTargetAt = Ae.timestamp;
          let d = this.getClosestProjectingParent();
          (!this.targetDelta &&
            !this.relativeTarget &&
            (this.options.layoutAnchor !== !1 && d?.layout
              ? this.createRelativeTarget(
                  d,
                  this.layout.layoutBox,
                  d.layout.layoutBox,
                )
              : this.removeRelativeTarget()),
            !(!this.relativeTarget && !this.targetDelta) &&
              (this.target ||
                ((this.target = Xe()), (this.targetWithTransforms = Xe())),
              this.relativeTarget &&
              this.relativeTargetOrigin &&
              this.relativeParent?.target
                ? (this.forceRelativeParentToResolveTarget(),
                  UM(
                    this.target,
                    this.relativeTarget,
                    this.relativeParent.target,
                    this.options.layoutAnchor || void 0,
                  ))
                : this.targetDelta
                  ? (this.resumingFrom
                      ? this.applyTransform(
                          this.layout.layoutBox,
                          !1,
                          this.target,
                          !0,
                        )
                      : Ka(this.target, this.layout.layoutBox),
                    OS(this.target, this.targetDelta))
                  : Ka(this.target, this.layout.layoutBox),
              this.attemptToResolveRelativeTarget &&
                ((this.attemptToResolveRelativeTarget = !1),
                this.options.layoutAnchor !== !1 &&
                d &&
                (!d.resumingFrom == !this.resumingFrom ||
                  (d.options.layoutRoot && !d.resumingFrom)) &&
                !d.options.layoutScroll &&
                d.target &&
                this.animationProgress !== 1
                  ? this.createRelativeTarget(d, this.target, d.target)
                  : (this.relativeParent = this.relativeTarget = void 0)),
              mf.countProjection?.(1)));
        }
        getClosestProjectingParent() {
          if (!(
            !this.parent ||
            hf(this.parent.latestValues) ||
            cp(this.parent.latestValues)
          ))
            return this.parent.isProjecting()
              ? this.parent
              : this.parent.getClosestProjectingParent();
        }
        isProjecting() {
          return !!(
            (this.relativeTarget ||
              this.targetDelta ||
              this.options.layoutRoot) &&
            this.layout
          );
        }
        createRelativeTarget(n, i, l) {
          ((this.relativeParent = n),
            this.forceRelativeParentToResolveTarget(),
            (this.relativeTarget = Xe()),
            (this.relativeTargetOrigin = Xe()),
            Sf(
              this.relativeTargetOrigin,
              i,
              l,
              this.options.layoutAnchor || void 0,
            ),
            Ka(this.relativeTarget, this.relativeTargetOrigin));
        }
        removeRelativeTarget() {
          this.relativeParent = this.relativeTarget = void 0;
        }
        prepareFlush(n) {
          (n.isProjectionPending &&
            ((n.isProjectionPending = !1), n.isAllPending || n.queueAll(NV)),
            (n.numPending || n.isAllPending) && (this.written = {}));
        }
        calcProjection() {
          let n = this.getLead(),
            i = !!this.resumingFrom || this !== n;
          if (!(
            this.isProjectionDirty ||
            this.parent?.isProjectionDirty ||
            (i && (this.isSharedProjectionDirty || this.isTransformDirty)) ||
            this.resolvedRelativeTargetAt === Ae.timestamp
          ))
            return;
          let { layout: l, layoutId: u } = this.options;
          if (
            ((this.isTreeAnimating = !!(
              this.parent?.isTreeAnimating ||
              this.currentAnimation ||
              this.pendingAnimation
            )),
            this.isTreeAnimating ||
              (this.targetDelta = this.relativeTarget = void 0),
            !this.layout || !(l || u))
          )
            return;
          Ka(this.layoutCorrected, this.layout.layoutBox);
          let f = this.treeScale.x,
            c = this.treeScale.y;
          (EM(
            this.layoutCorrected,
            this.treeScale,
            this.path,
            i &&
              (n.relativeTarget && !n.relativeParent.resumingFrom
                ? n.relativeParent
                : !0),
          ),
            n.layout &&
              !n.target &&
              (this.treeScale.x !== 1 || this.treeScale.y !== 1) &&
              ((n.target = n.layout.layoutBox),
              (n.targetWithTransforms = Xe())));
          let { target: d } = n;
          if (!d) {
            this.prevProjectionDelta &&
              (this.createProjectionDeltas(), this.scheduleRender());
            return;
          }
          (!this.projectionDelta || !this.prevProjectionDelta
            ? this.createProjectionDeltas()
            : (RS(this.prevProjectionDelta.x, this.projectionDelta.x),
              RS(this.prevProjectionDelta.y, this.projectionDelta.y)),
            Lf(
              this.projectionDelta,
              this.layoutCorrected,
              d,
              this.latestValues,
            ),
            (this.treeScale.x !== f ||
              this.treeScale.y !== c ||
              !zS(this.projectionDelta.x, this.prevProjectionDelta.x) ||
              !zS(this.projectionDelta.y, this.prevProjectionDelta.y)) &&
              ((this.hasProjected = !0),
              this.scheduleRender(),
              this.notifyListeners("projectionUpdate", d)),
            mf.countProjection?.(2));
        }
        hide() {
          this.isVisible = !1;
        }
        show() {
          this.isVisible = !0;
        }
        scheduleRender(n = !0) {
          let i = this.options.visualElement;
          (i?.current && ((i.isProjectionPending = !0), i.requestFlush()),
            n && this.getStack()?.scheduleRender(),
            this.resumingFrom &&
              !this.resumingFrom.instance &&
              (this.resumingFrom = void 0));
        }
        createProjectionDeltas() {
          ((this.prevProjectionDelta = hn()),
            (this.projectionDelta = hn()),
            (this.projectionDeltaWithTransform = hn()));
        }
        setAnimationOrigin(n, i = !1, l) {
          let u = this.snapshot,
            f = u ? u.latestValues : {},
            c = { ...this.latestValues },
            d = hn();
          (this.relativeParent?.options.layoutRoot ||
            (this.relativeTarget = this.relativeTargetOrigin = void 0),
            (this.attemptToResolveRelativeTarget = !i));
          let m = Xe(),
            y = u?.source !== this.layout?.source,
            g = this.getStack(),
            L = !g || g.members.length <= 1,
            h = y && !L && this.options.crossfade !== !1 && !this.path.some(HV);
          this.animationProgress = 0;
          let p,
            x = l?.interpolateProjection(n),
            v = this.layout?.layoutBox,
            b =
              v &&
              [v.x.min, v.x.max, v.y.min, v.y.max].map((I, w) => {
                let {
                  translate: A,
                  scale: N,
                  originPoint: B,
                } = n[w < 2 ? "x" : "y"];
                return (I - B) * (N - 1) + A;
              });
          (b?.every(isFinite) || (b = void 0),
            (this.animationEdges = b),
            (this.edgeValues =
              this.startVelocity =
              this.impulse =
              this.relativeVelocity =
              this.relativeStart =
                void 0));
          let T = u?.velocity,
            C = u?.relativeVelocity || T;
          if (
            (C?.slice(0, 4).some(Boolean) &&
              this.getClosestProjectingParent() &&
              (this.relativeStart = C),
            T && b)
          ) {
            let I = T.slice(0, 4).map((w, A) => w + (y ? T[4 + (A >> 1)] : 0));
            I.some(Boolean) &&
              (this.startVelocity = x
                ? CM(n.x.translate, n.y.translate, {
                    x: (I[0] + I[1]) / 2,
                    y: (I[2] + I[3]) / 2,
                  })
                : I);
          }
          ((this.mixTargetDelta = (I) => {
            let w = I / 1e3,
              A = x?.(w),
              N = this.edgeValues;
            for (let B = 0; B < 2; B++) {
              let R = B ? "y" : "x";
              N
                ? OV(
                    d[R],
                    n[R],
                    this.layout.layoutBox[R],
                    N[B * 2],
                    N[B * 2 + 1],
                  )
                : VV(d[R], n[R], w);
            }
            if (
              (A && ((d.x.translate = A.x), (d.y.translate = A.y)),
              this.setTargetDelta(d),
              this.relativeTarget &&
                this.relativeTargetOrigin &&
                this.layout &&
                this.relativeParent?.layout)
            ) {
              Sf(
                m,
                this.layout.layoutBox,
                this.relativeParent.layout.layoutBox,
                this.options.layoutAnchor || void 0,
              );
              let B = this.relativeTargetOrigin,
                R = m;
              if ((UV(this.relativeTarget, B, R, w), this.isSpringLayout)) {
                let X = this.relativeTarget,
                  ee = this.impulse || 0,
                  xe = this.relativeStart,
                  E = ue.now(),
                  V = (E - this.relativeTime) / 1e3;
                this.relativeTime = E;
                let K =
                  this.relativeVelocity ||
                  (this.relativeVelocity = [0, 0, 0, 0]);
                for (let fe = 0; fe < 4; fe++) {
                  let ie = fe < 2 ? "x" : "y",
                    ve = fe & 1 ? "max" : "min";
                  (xe && (X[ie][ve] += xe[fe] * ee),
                    p && V > 0 && (K[fe] = (X[ie][ve] - p[ie][ve]) / V));
                }
              }
              (p && WM(this.relativeTarget, p) && (this.isProjectionDirty = !1),
                p || (p = Xe()),
                Ka(p, this.relativeTarget));
            }
            (y &&
              ((this.animationValues = c),
              LM(c, f, this.latestValues, w, h, L)),
              A?.rotate !== void 0 &&
                (this.animationValues || (this.animationValues = c),
                (this.animationValues.pathRotation = A.rotate)),
              this.animationValues && this.scheduleRender(),
              (this.animationProgress = w));
          }),
            this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0));
        }
        startAnimation(n) {
          this.notifyListeners("animationStart");
          let i = (this.isSpringLayout = n.type === "spring"),
            { transition: l } = this.options;
          (this.currentAnimation?.stop(),
            this.resumingFrom?.currentAnimation?.stop(),
            this.resumingFrom && (this.resumingFrom.edgeValues = void 0),
            this.pendingAnimation && Ye(this.pendingAnimation),
            (this.pendingAnimation = Z.update(() => {
              ((xn.hasAnimatedSinceResize = !0),
                this.motionValue || (this.motionValue = wt(0)),
                this.motionValue.jump(0, !1));
              let u = this.startVelocity;
              this.startVelocity = void 0;
              let f = n,
                c = 0;
              if (i) {
                if (n.mass === "auto") {
                  let m = this.layout?.layoutBox;
                  f = IM(n, m && Math.sqrt(pt(m.x) * pt(m.y)));
                }
                let d = this.relativeStart;
                if ((u || d) && !n.repeat)
                  if (typeof u == "number") c = u;
                  else {
                    let m = u && this.animationEdges;
                    f = {
                      ...f,
                      type: (y) => {
                        let g = [y.velocity, ...(u || [])].map((v, b) =>
                            Xt({
                              ...y,
                              keyframes: b ? [m[b - 1], 0] : y.keyframes,
                              velocity: v,
                            }),
                          ),
                          L = g.length;
                        d &&
                          g.push(
                            Xt({
                              ...y,
                              keyframes: [0, 0],
                              velocity: 1e3,
                              restDelta: 0.5,
                              restSpeed: 5,
                            }),
                          );
                        let h = 0,
                          p = [],
                          x = {
                            calculatedDuration: null,
                            next: (v) => {
                              h = v;
                              let b = g[0].next(v),
                                T = b.done;
                              for (let C = 1; C < g.length; C++) {
                                let { value: I, done: w } = g[C].next(v);
                                (C < L
                                  ? (p[C - 1] = I)
                                  : (this.impulse = I / 1e3),
                                  (T = T && w));
                              }
                              return (
                                m && (this.edgeValues = p),
                                (b.done = T),
                                b
                              );
                            },
                          };
                        return (
                          (x.calculatedDuration = Zr(x)),
                          x.next(0),
                          (this.edgeVelocity = (v) => g[v + 1].velocity(h)),
                          x
                        );
                      },
                    };
                  }
              }
              (this.motionValue.run(
                Mo(FV(l), "", this.motionValue, [0, 1e3], {
                  ...f,
                  velocity: c,
                  isSync: !0,
                  onUpdate: (d) => {
                    (this.mixTargetDelta(d), n.onUpdate && n.onUpdate(d));
                  },
                  onComplete: () => {
                    (n.onComplete && n.onComplete(), this.completeAnimation());
                  },
                }),
              ),
                (this.currentAnimation = this.motionValue.animation),
                uw(this.currentAnimation, this),
                this.resumingFrom &&
                  (this.resumingFrom.currentAnimation = this.currentAnimation),
                (this.pendingAnimation = void 0));
            })));
        }
        completeAnimation() {
          (this.resumingFrom &&
            ((this.resumingFrom.currentAnimation = void 0),
            (this.resumingFrom.preserveOpacity = void 0)),
            this.getStack()?.exitAnimationComplete(),
            (this.resumingFrom =
              this.currentAnimation =
              this.animationValues =
              this.edgeValues =
              this.edgeVelocity =
              this.impulse =
                void 0),
            this.notifyListeners("animationComplete"));
        }
        finishAnimation() {
          (this.currentAnimation &&
            ((this.edgeValues = this.impulse = void 0),
            this.mixTargetDelta?.(gV),
            this.currentAnimation.stop()),
            this.completeAnimation());
        }
        applyTransformsToTarget() {
          let n = this.getLead(),
            { targetWithTransforms: i, layout: l, latestValues: u } = n,
            { target: f } = n;
          if (!(!i || !f || !l)) {
            if (
              this !== n &&
              this.layout &&
              SD(this.options.animationType, this.layout.layoutBox, l.layoutBox)
            ) {
              let { layoutBox: c } = this.layout,
                d = f;
              ((f = this.target || Xe()), gD(f.x, d.x, c.x), gD(f.y, d.y, c.y));
            }
            (Ka(i, f),
              yf(i, u),
              Lf(
                this.projectionDeltaWithTransform,
                this.layoutCorrected,
                i,
                u,
              ));
          }
        }
        registerSharedNode(n, i) {
          (this.sharedNodes.has(n) ||
            (this.sharedNodes.set(n, new yp()), this.stacksChanged++),
            this.sharedNodes.get(n).add(i));
          let u = i.options.initialPromotionConfig;
          i.promote({
            transition: u?.transition,
            preserveFollowOpacity: u?.shouldPreserveFollowOpacity
              ? u.shouldPreserveFollowOpacity(i)
              : void 0,
          });
        }
        isLead() {
          let n = this.getStack();
          return n ? n.lead === this : !0;
        }
        getLead() {
          return this.getStack()?.lead || this;
        }
        getPrevLead() {
          return this.getStack()?.prevLead;
        }
        getStack() {
          let { layoutId: n } = this.options;
          if (!n) return;
          let { root: i } = this,
            l = i.stacksChanged + ":" + n;
          return (
            this.stackFor !== l &&
              ((this.stack = i.sharedNodes.get(n)), (this.stackFor = l)),
            this.stack
          );
        }
        promote({
          needsReset: n,
          transition: i,
          preserveFollowOpacity: l,
        } = {}) {
          (this.getStack()?.promote(this, l),
            n && ((this.projectionDelta = void 0), (this.needsReset = !0)),
            i && this.setOptions({ transition: i }));
        }
        relegate() {
          return this.getStack()?.relegate(this) || !1;
        }
        resetSkewAndRotation() {
          let { visualElement: n } = this.options;
          if (!n) return;
          let { latestValues: i } = n;
          if (!PS(i)) return;
          let l = {};
          (["z", "skew", "skewZ", ...is].forEach((u) => {
            i[u] &&
              ((l[u] = i[u]),
              n.setStaticValue(u, 0),
              this.animationValues && (this.animationValues[u] = 0));
          }),
            n.render());
          for (let u in l)
            (n.setStaticValue(u, l[u]),
              this.animationValues && (this.animationValues[u] = l[u]));
          n.scheduleRender();
        }
        applyProjectionStyles(n, i) {
          if (!this.instance || this.isSVG) return;
          let { written: l } = this,
            u = (p, x) => {
              l[p] !== x && (n[p] = l[p] = x);
            },
            f = this.getLead(),
            c = (p) => {
              (p || this.wroteLayer) &&
                !i?.willChange &&
                !this.latestValues.willChange &&
                ((this.wroteLayer = p), u("willChange", p ? "transform" : ""));
            };
          if (!this.isVisible && f !== this) {
            (u("visibility", "hidden"), c());
            return;
          }
          let d = this.getTransformTemplate();
          if (this.needsReset) {
            ((this.needsReset = !1),
              u("visibility", ""),
              u("opacity", ""),
              u("pointerEvents", gn(i?.pointerEvents) || ""),
              (n.transform = d ? d(this.latestValues, "") : "none"),
              c());
            return;
          }
          if (!this.projectionDelta || !this.layout || !f.target) {
            ((this.options.layoutId || this.needsShow) &&
              ((this.needsShow = !1),
              u("visibility", ""),
              u(
                "opacity",
                this.latestValues.opacity !== void 0
                  ? this.latestValues.opacity
                  : 1,
              ),
              u("pointerEvents", gn(i?.pointerEvents) || "")),
              this.hasProjected &&
                !ko(this.latestValues) &&
                ((n.transform = d ? d({}, "") : "none"),
                (this.hasProjected = !1)),
              c());
            return;
          }
          u("visibility", "");
          let m = f.animationValues || f.latestValues,
            y =
              f !== this || hf(this.latestValues) || cp(this.latestValues)
                ? (this.applyTransformsToTarget(),
                  this.projectionDeltaWithTransform)
                : this.projectionDelta,
            g = rD(y, this.treeScale, m);
          (c(g !== "none" && this.hasLayer),
            d && (g = d(m, g)),
            (n.transform = g));
          let { x: L, y: h } = this.projectionDelta;
          (u("transformOrigin", `${L.origin * 100}% ${h.origin * 100}% 0`),
            u(
              "opacity",
              f.animationValues
                ? f === this
                  ? (m.opacity ?? this.latestValues.opacity ?? 1)
                  : this.preserveOpacity
                    ? this.latestValues.opacity
                    : m.opacityExit
                : f === this
                  ? m.opacity !== void 0
                    ? m.opacity
                    : ""
                  : m.opacityExit !== void 0
                    ? m.opacityExit
                    : 0,
            ));
          for (let p in lr) {
            if (m[p] === void 0) continue;
            let { correct: x, applyTo: v, isCSSVariable: b } = lr[p],
              T = g === "none" ? m[p] : x(m[p], f);
            if (v) {
              let C = v.length;
              for (let I = 0; I < C; I++) n[v[I]] = T;
            } else b ? n.setProperty(p, T) : (n[p] = T);
          }
          this.options.layoutId &&
            u(
              "pointerEvents",
              f === this ? gn(i?.pointerEvents) || "" : "none",
            );
        }
        clearSnapshot() {
          this.resumeFrom =
            this.snapshot =
            this.dragSnapshot =
            this.dragAncestor =
              void 0;
        }
        resetTree() {
          (this.root.nodes.forEach((n) => n.currentAnimation?.stop()),
            this.root.nodes.forEach(cD),
            this.root.sharedNodes.clear(),
            this.root.stacksChanged++);
        }
      }
    );
  }
  function vp(e, t) {
    let { options: a } = e;
    !e.inTree &&
      (t ||
        a.layout ||
        a.layoutId ||
        a.alwaysMeasureLayout ||
        !e.parent ||
        a.visualElement?.getProps().onBeforeLayoutMeasure) &&
      ((e.inTree = !0),
      e.parent && vp(e.parent, !0),
      e.instance &&
        (e.root.nodes.add(e),
        t && e.root.isUpdating && e.resetSkewAndRotation()));
  }
  function CV(e) {
    (e.updateLayout(), MV(e));
  }
  function IV(e) {
    let t = e.resumeFrom?.snapshot || e.snapshot;
    if (e.isLead() && e.layout && t && e.hasListeners("didUpdate")) {
      let { layoutBox: a, measuredBox: o } = e.layout,
        { animationType: r } = e.options,
        s = t.source !== e.layout.source,
        n = (m, y) => {
          if (r === "size")
            Za((g) => {
              let L = pt(m[g]);
              ((m[g].min = y[g].min), (m[g].max = m[g].min + L));
            });
          else if (r === "x" || r === "y") {
            let g = r === "x" ? "y" : "x";
            mp(m[g], y[g]);
          } else
            SD(r, t.layoutBox, a) &&
              Za((g) => {
                let L = pt(y[g]);
                ((m[g].max = m[g].min + L),
                  e.relativeTarget &&
                    !e.currentAnimation &&
                    ((e.isProjectionDirty = !0),
                    (e.relativeTarget[g].max = e.relativeTarget[g].min + L)));
              });
        },
        i = s ? t.measuredBox : t.layoutBox;
      n(i, a);
      let l = hn();
      Lf(l, a, t.layoutBox);
      let u = hn();
      Lf(u, s ? e.applyTransform(o, !0) : a, i);
      let f = !xp(l),
        c = !1,
        d = e.getClosestProjectingParent();
      if (
        (!s || (d?.options.layoutRoot && e.resumeFrom?.path.includes(d))) &&
        d &&
        !d.resumeFrom
      ) {
        let { snapshot: m, layout: y } = d;
        if (m && y) {
          let g = e.options.layoutAnchor || void 0,
            L = Xe();
          Sf(
            L,
            s
              ? e.resumeFrom.applyTransform(
                  t.layoutBox,
                  !0,
                  void 0,
                  !0,
                  d.depth + 1,
                )
              : t.layoutBox,
            m.layoutBox,
            g,
          );
          let h = Xe();
          (Sf(h, a, y.layoutBox, g),
            s && n(L, h),
            NS(L, h) || (c = !0),
            d.options.layoutRoot &&
              ((e.relativeTarget = h),
              (e.relativeTargetOrigin = L),
              (e.relativeParent = d)));
        }
      }
      e.notifyListeners("didUpdate", {
        layout: a,
        snapshot: t,
        delta: u,
        layoutDelta: l,
        hasLayoutChanged: f,
        hasRelativeLayoutChanged: c,
      });
    } else e.isLead() && e.options.onExitComplete?.();
    e.options.transition = void 0;
  }
  function bV(e) {
    (mf.countProjection?.(0),
      e.parent &&
        (e.isProjecting() || (e.isProjectionDirty = e.parent.isProjectionDirty),
        e.isSharedProjectionDirty ||
          (e.isSharedProjectionDirty = !!(
            e.isProjectionDirty ||
            e.parent.isProjectionDirty ||
            e.parent.isSharedProjectionDirty
          )),
        e.isTransformDirty ||
          (e.isTransformDirty = e.parent.isTransformDirty)));
  }
  function AV(e) {
    e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = !1;
  }
  function wV(e) {
    e.clearSnapshot();
  }
  function cD(e) {
    e.clearMeasurements();
  }
  function TV(e) {
    ((e.isLayoutDirty = !0), e.updateLayout());
  }
  function mD(e) {
    e.isLayoutDirty = !1;
  }
  function MV(e) {
    let { snapshot: t, dragAncestor: a } = e,
      o = a?.isAnimationBlocked && a.layout;
    if (!t || !o || e.resumeFrom || e.isAnimationBlocked) return;
    let r = a.dragSnapshot;
    Za((s) => Aa(t.layoutBox[s], o.layoutBox[s].min - r.layoutBox[s].min));
  }
  function LD(e) {
    ((e.shouldResetTransform = !0),
      Cp(e),
      (typeof e.latestValues.x == "string" ||
        typeof e.latestValues.y == "string") &&
        (e.isLayoutDirty = !0),
      e.updateScroll("snapshot"));
  }
  function DV(e) {
    e.isAnimationBlocked &&
      e.layout &&
      (e.path.forEach(LD), Cp(e), (e.dragSnapshot = e.measure()));
  }
  function kV(e) {
    e.isAnimationBlocked &&
      e.layout &&
      !e.isLayoutDirty &&
      ((e.snapshot = e.dragSnapshot || e.layout), (e.isLayoutDirty = !0));
  }
  function EV(e) {
    e.relativeTarget &&
      e.relativeParent?.isLayoutDirty &&
      (e.currentAnimation
        ? (e.isLayoutDirty = !0)
        : ((e.targetDelta = void 0), e.removeRelativeTarget()));
  }
  function BV(e) {
    let { visualElement: t } = e.options;
    (t?.getProps().onBeforeLayoutMeasure && t.notify("BeforeLayoutMeasure"),
      e.resetTransform());
  }
  function pD(e) {
    (e.finishAnimation(),
      (e.targetDelta = e.relativeTarget = e.target = void 0),
      (e.isProjectionDirty = !0));
  }
  function PV(e) {
    e.resolveTargetDelta();
  }
  function RV(e) {
    e.calcProjection();
  }
  function qV(e) {
    e.resetSkewAndRotation();
  }
  function OV(e, t, a, o, r) {
    let s = a.max - a.min,
      n = s ? Math.max(0, (s + r - o) / s) : 1,
      i = (e.originPoint = t.originPoint);
    ((e.origin = t.origin),
      (e.scale = n),
      (e.translate = a.min + o - (i + (a.min - i) * n)));
  }
  function VV(e, t, a) {
    ((e.translate = de(t.translate, 0, a)),
      (e.scale = de(t.scale, 1, a)),
      (e.origin = t.origin),
      (e.originPoint = t.originPoint));
  }
  function hD(e, t, a, o) {
    ((e.min = de(t.min, a.min, o)), (e.max = de(t.max, a.max, o)));
  }
  function UV(e, t, a, o) {
    (hD(e.x, t.x, a.x, o), hD(e.y, t.y, a.y, o));
  }
  function FV(e) {
    ul || ((ul = new Map()), Z.update(zV, !1, !0));
    let t = ul.get(e);
    return (t || ul.set(e, (t = {})), t);
  }
  function zV() {
    let e = ul;
    ((ul = void 0), e.forEach((t) => t.animation?.start()));
  }
  function HV(e) {
    return e.animationValues?.opacityExit !== void 0;
  }
  function gD(e, t, a) {
    e.max = pt(a) + (e.min = t.min);
  }
  function SD(e, t, a) {
    return (
      e === "position" || (e === "preserve-aspect" && !VM(FS(t), FS(a), 0.2))
    );
  }
  function _V(e) {
    return e !== e.root && e.scroll?.wasRoot;
  }
  var gV,
    xV,
    jS,
    Sp,
    yV,
    uD,
    LV,
    fD,
    dD,
    SV,
    vV,
    Cp,
    NV,
    ul,
    GV,
    XS = S(() => {
      J();
      $i();
      Yr();
      Vu();
      aL();
      sS();
      Xm();
      lM();
      dp();
      Ia();
      Zt();
      MS();
      uM();
      dM();
      mM();
      lf();
      hM();
      ua();
      dn();
      DS();
      vM();
      bM();
      Zu();
      AM();
      pp();
      vf();
      zM();
      US();
      ol();
      KM();
      ZM();
      oD();
      sD();
      GS();
      lD();
      gf();
      _S();
      Vi();
      yt();
      vo();
      ((gV = 1e3),
        (xV = () =>
          window.matchMedia?.("(pointer: coarse)").matches ? 100 : 300),
        (jS = 0),
        (Sp = []),
        (yV = (e) => {
          let { projectionDelta: t, treeScale: a } = e;
          if (t.x.scale * a.x !== 1 || t.y.scale * a.y !== 1) {
            let o = e.animationValues || e.latestValues;
            for (let r in lr) if (o[r] !== void 0) return !0;
          }
        }),
        (uD = (e) => yV(e) || mw(e.instance)),
        (LV = (e) => {
          let { projectionDelta: t, treeScale: a } = e;
          (e.relativeTarget || e.targetDelta) && e.layout && t
            ? e.hasLayer
              ? uD(e)
                ? (e.hasLayer = !1)
                : jS++
              : e.hasLayer === void 0 &&
                (!xp(t) || a.x !== 1 || a.y !== 1) &&
                (uD(e) ? (e.hasLayer = !1) : Sp.push(e))
            : (e.hasLayer = void 0);
        }),
        (fD = (e) =>
          !!(
            e.scroll?.wasRoot ||
            e.options.layoutScroll ||
            ko(e.latestValues)
          )),
        (dD = (e, t, a, o) =>
          Math.max(e.max, t.max) > a - o && Math.min(e.min, t.min) < a + o * 2),
        (SV = (e, t, a, o, r) =>
          !e.target ||
          fD(e) ||
          e.path.some((s, n) => !!n && fD(s)) ||
          (dD(e.target.x, e.layout.layoutBox.x, t, o) &&
            dD(e.target.y, e.layout.layoutBox.y, a, r))),
        (vV = 0),
        (Cp = (e) =>
          e.instance &&
          bo.get(e.instance)?.demote() &&
          e.resetSkewAndRotation()));
      NV = (e) =>
        ze.has(e) ||
        !!lr[e] ||
        /^(transform|origin|opacity|visibility|pointerEvents)/.test(e);
      GV = { duration: 0.45, ease: [0.4, 0, 0.1, 1] };
    });
  function wa(e, t, a, o = { passive: !0 }) {
    return (e.addEventListener(t, a, o), () => e.removeEventListener(t, a, o));
  }
  var fl = S(() => {});
  function bp(e, t, a) {
    let o = il(e, a),
      { scroll: r } = t;
    return (r && (Aa(o.x, r.offset.x), Aa(o.y, r.offset.y)), o);
  }
  var Ap,
    wp = S(() => {
      pp();
      fp();
      Ap = () => ({
        x:
          document.documentElement.scrollLeft || document.body?.scrollLeft || 0,
        y: document.documentElement.scrollTop || document.body?.scrollTop || 0,
      });
    });
  var vD,
    CD = S(() => {
      fl();
      wp();
      XS();
      vD = Ip({
        attachResizeListener: (e, t) => wa(e, "resize", t),
        measureScroll: () => {
          let e = Ap(),
            { body: t } = document,
            a = t && getComputedStyle(t);
          if (a?.position === "fixed") {
            let { left: o, top: r } = t.getBoundingClientRect();
            (e.x || (e.x = Math.max(0, parseFloat(a.marginLeft) - o)),
              e.y || (e.y = Math.max(0, parseFloat(a.marginTop) - r)));
          }
          return e;
        },
        checkIsScrollRoot: () => !0,
      });
    });
  var yn,
    WS = S(() => {
      yn = { current: void 0 };
    });
  var KS,
    ID = S(() => {
      XS();
      CD();
      WS();
      KS = Ip({
        measureScroll: (e) => ({ x: e.scrollLeft, y: e.scrollTop }),
        defaultParent: () => {
          if (!yn.current) {
            let e = new vD({});
            (e.mount(window),
              e.setOptions({ layoutScroll: !0 }),
              (yn.current = e));
          }
          return yn.current;
        },
        resetTransform: (e, t) => {
          e.style.transform = t !== void 0 ? t : "none";
        },
        checkIsScrollRoot: (e) =>
          window.getComputedStyle(e).position === "fixed",
      });
    });
  var ls,
    Ln,
    Tp = S(() => {
      ((ls = { current: null }), (Ln = { current: !1 }));
    });
  function Cf() {
    if (((Ln.current = !0), !!jV))
      if (window.matchMedia) {
        let e = window.matchMedia("(prefers-reduced-motion)"),
          t = () => (ls.current = e.matches);
        (e.addEventListener("change", t), t());
      } else ls.current = !1;
  }
  var jV,
    ZS = S(() => {
      Tp();
      jV = typeof window < "u";
    });
  function YS(e, t, a) {
    let o = { measure: new Ca(), didUpdate: new Ca() },
      r,
      s = [],
      n = {
        instance: t,
        root: If,
        path: [If],
        options: {},
        isMeasureOnly: !0,
        setOptions: (l) => {
          ((n.options = { ...n.options, ...l }), r?.setOptions(l));
        },
        isProjecting: Oe,
        applyProjectionStyles: Oe,
        prepareFlush: Oe,
        removeElementScroll: (l) => l,
        mount: (l) => {
          n.instance = l;
        },
        updateLayout: () => {
          let { instance: l } = n;
          if (!l) return;
          let { style: u } = l,
            { transform: f } = u,
            { transformTemplate: c } = e.getProps();
          u.transform = c ? c({}, "") : "none";
          let d = bp(l, If, e.getTransformPagePoint());
          ((u.transform = f),
            gp(d),
            (n.layout = { layoutBox: d }),
            o.measure.notify());
        },
        addEventListener: (l, u) =>
          r ? r.addEventListener(l, u) : o[l]?.add(u) || Oe,
        upgrade: ([l, u]) => {
          (a?.delete(n),
            (r = l),
            l.setOptions(n.options),
            n.isAnimationBlocked && (l.isAnimationBlocked = !0),
            (s = ["measure", "didUpdate"].map((f) =>
              l.addEventListener(f, (...c) => o[f].notify(...c)),
            )),
            u && s.push(u));
        },
        unmount: () => {
          n.instance = void 0;
        },
      },
      i = () => {
        (a?.delete(n),
          s.forEach((l) => l()),
          n.unmount(),
          e.projection === n && (e.projection = void 0));
      };
    return ((e.projection = n), a?.add(n), [n, i]);
  }
  var If,
    bD = S(() => {
      J();
      US();
      wp();
      If = {
        updateScroll: () => {
          If.scroll || (If.scroll = { offset: Ap() });
        },
      };
    });
  var bf,
    AD,
    Mp,
    wD = S(() => {
      Ia();
      bA();
      tL();
      oL();
      yt();
      ((bf = new Set()),
        (AD = ({ timestamp: e }) => {
          bf.forEach((t) => t.tick(e));
        }),
        (Mp = class extends tn {
          constructor(t) {
            (super(),
              (this.state = "idle"),
              (this.startTime = 0),
              (this.currentTime = 0),
              (this.started = !1),
              (this.hasNextTarget = !1),
              (this.nextTarget = 0),
              (this.stop = () => {
                this.state !== "idle" &&
                  (this.teardown(), this.options.onStop?.());
              }),
              (this.options = t),
              (this.factory = t.type),
              (this.generator = this.factory(t)));
            let { driver: a } = t;
            (a && (this.driver = a((o) => this.tick(o))),
              (this.startTime = this.now()),
              (this.state = "running"),
              this.driver
                ? this.driver.start()
                : (bf.size || Z.update(AD, !0), bf.add(this)));
          }
          setTarget(t, a) {
            ((this.nextTarget = t),
              (this.nextVelocity = a),
              (this.hasNextTarget = !0));
          }
          retarget(t, a) {
            let { options: o, generator: r } = this;
            ((o.keyframes = t),
              (o.velocity = a),
              (this.startTime = this.now()),
              (this.currentTime = 0),
              r.retarget
                ? r.retarget(t, a)
                : (this.generator = this.factory(o)));
          }
          tick(t) {
            let { options: a, hasNextTarget: o } = this,
              { delay: r = 0, onUpdate: s, onPlay: n } = a;
            this.started || (this.startTime = hm(this.startTime, t));
            let i = Math.round(t - this.startTime) - r,
              l = (this.currentTime = Math.max(0, i)),
              u = this.generator.next(l),
              f = i < 0 ? a.keyframes[0] : u.value;
            if (o) {
              this.hasNextTarget = !1;
              let { keyframes: c } = a;
              ((c[0] = f),
                (c[1] = this.nextTarget),
                this.retarget(
                  c,
                  this.nextVelocity ?? this.getGeneratorVelocity(),
                ));
            }
            ((o || !this.started) && ((this.started = !0), n?.()),
              this.state === "running" &&
                (s?.(f),
                u.done &&
                  i >= 0 &&
                  !o &&
                  !this.hasNextTarget &&
                  this.state === "running" &&
                  (this.notifyFinished(),
                  this.teardown(),
                  (this.state = "finished"),
                  a.onComplete?.())));
          }
          getGeneratorVelocity() {
            return IA(this.generator, this.currentTime, this.options.velocity);
          }
          now() {
            return this.driver ? this.driver.now() : ue.now();
          }
          teardown() {
            ((this.state = "idle"),
              this.driver
                ? this.driver.stop()
                : (bf.delete(this), bf.size || Ye(AD)));
          }
        }));
    });
  var lo,
    Af = S(() => {
      lo = (e) =>
        e.pointerType === "mouse"
          ? typeof e.button != "number" || e.button <= 0
          : e.isPrimary !== !1;
    });
  function dl(e) {
    return { point: { x: e.pageX, y: e.pageY } };
  }
  var QS,
    Dp = S(() => {
      Af();
      QS = (e) => (t) => lo(t) && e(t, dl(t));
    });
  function ur(e, t, a, o) {
    return wa(e, t, QS(a), o);
  }
  var kp = S(() => {
    fl();
    Dp();
  });
  function Ep(e, t) {
    return t ? { point: t(e.point) } : e;
  }
  function MD(e, t) {
    return { x: e.x - t.x, y: e.y - t.y };
  }
  function $S({ point: e }, t) {
    return {
      point: e,
      delta: MD(e, DD(t)),
      offset: MD(e, XV(t)),
      velocity: WV(t, 0.1),
    };
  }
  function XV(e) {
    return e[0];
  }
  function DD(e) {
    return e[e.length - 1];
  }
  function WV(e, t) {
    if (e.length < 2) return { x: 0, y: 0 };
    let a = e.length - 1,
      o,
      r = DD(e);
    for (; a >= 0 && ((o = e[a]), !(r.timestamp - o.timestamp > Fe(t)));) a--;
    o === e[0] &&
      e.length > 2 &&
      r.timestamp - o.timestamp > Fe(t) * 2 &&
      (o = e[1]);
    let s = jt(r.timestamp - o.timestamp);
    if (s === 0) return { x: 0, y: 0 };
    let n = { x: (r.x - o.x) / s, y: (r.y - o.y) / s };
    return (n.x === 1 / 0 && (n.x = 0), n.y === 1 / 0 && (n.y = 0), n);
  }
  var TD,
    Sn,
    JS,
    ev = S(() => {
      fl();
      kp();
      Dp();
      yt();
      Ia();
      Af();
      J();
      ((TD = new Set(["auto", "scroll"])),
        (Sn = class {
          constructor(
            t,
            a,
            {
              transformPagePoint: o,
              contextWindow: r,
              dragSnapToOrigin: s = !1,
              distanceThreshold: n = 3,
              element: i,
              immediate: l,
            } = {},
          ) {
            if (
              ((this.handlers = {}),
              (this.scrollPositions = new Map()),
              (this.isOtherPointer = ({ pointerId: L }) =>
                this.pointerId != null && L != null && L !== this.pointerId),
              (this.updatePoint = () => {
                if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
                ((this.hasPendingMove = !1),
                  this.lastRawMoveEventInfo &&
                    (this.lastMoveEventInfo = Ep(
                      this.lastRawMoveEventInfo,
                      this.transformPagePoint,
                    )));
                let L = $S(this.lastMoveEventInfo, this.history),
                  h = !!this.startEvent,
                  { point: p, offset: x } = L;
                if (
                  !h &&
                  !(Math.sqrt(x.x ** 2 + x.y ** 2) >= this.distanceThreshold)
                )
                  return;
                this.history.push({ ...p, timestamp: ue.now() });
                let { onStart: v, onMove: b } = this.handlers;
                (h ||
                  (v?.(this.lastMoveEvent, L),
                  (this.startEvent = this.lastMoveEvent)),
                  b?.(this.lastMoveEvent, L));
              }),
              (this.handlePointerMove = (L, h, p) => {
                this.isOtherPointer(L) ||
                  (p && L.preventDefault(),
                  this.handleScroll(window),
                  (this.lastMoveEvent = L),
                  (this.lastRawMoveEventInfo = h),
                  (this.lastMoveEventInfo = Ep(h, this.transformPagePoint)),
                  (this.hasPendingMove = !0),
                  Z.update(this.updatePoint, !0));
              }),
              (this.handlePointerUp = (L, h) => {
                if (this.isOtherPointer(L)) return;
                (this.hasPendingMove && this.updatePoint(), this.end());
                let {
                  onEnd: p,
                  onSessionEnd: x,
                  resumeAnimation: v,
                } = this.handlers;
                if (
                  ((this.dragSnapToOrigin || !this.startEvent) && v?.(),
                  !(this.lastMoveEvent && this.lastMoveEventInfo))
                )
                  return;
                let b = $S(
                  L.type === "pointercancel"
                    ? this.lastMoveEventInfo
                    : Ep(h, this.transformPagePoint),
                  this.history,
                );
                (this.startEvent && p?.(L, b), x?.(L, b));
              }),
              !lo(t))
            )
              return;
            ((this.pointerId = t.pointerId),
              (this.dragSnapToOrigin = s),
              (this.handlers = a),
              (this.transformPagePoint = o),
              (this.distanceThreshold = l ? 0 : n));
            let u = r || window,
              f = dl(t),
              c = Ep(f, this.transformPagePoint),
              { point: d } = c;
            this.history = [{ ...d, timestamp: ue.now() }];
            let { onSessionStart: m } = a;
            if ((m && m(t, $S(c, this.history)), i)) {
              let L = i.parentElement;
              for (; L;) {
                let h = getComputedStyle(L);
                ((TD.has(h.overflowX) || TD.has(h.overflowY)) &&
                  this.scrollPositions.set(L, JS(L)),
                  (L = L.parentElement));
              }
              (this.scrollPositions.set(window, JS(window)),
                (this.removeScrollListeners = So(
                  wa(window, "scroll", (h) => this.handleScroll(h.target), {
                    capture: !0,
                  }),
                  wa(window, "scroll", () => this.handleScroll(window), {}),
                )));
            }
            let y = t.pointerType === "mouse" && this.scrollPositions.size > 1,
              g = { passive: !y, capture: !0 };
            ((this.removeListeners = So(
              ur(
                u,
                "pointermove",
                (L, h) => this.handlePointerMove(L, h, y),
                g,
              ),
              ur(u, "pointerup", this.handlePointerUp, g),
              ur(u, "pointercancel", this.handlePointerUp, g),
            )),
              l && (this.handlePointerMove(t, f), this.updatePoint()));
          }
          handleScroll(t) {
            let a = this.scrollPositions.get(t);
            if (!a) return;
            let o = t === window,
              r = JS(t),
              s = { x: r.x - a.x, y: r.y - a.y };
            (s.x === 0 && s.y === 0) ||
              (o
                ? this.lastMoveEventInfo &&
                  ((this.lastMoveEventInfo.point.x += s.x),
                  (this.lastMoveEventInfo.point.y += s.y))
                : ((this.history[0].x -= s.x), (this.history[0].y -= s.y)),
              this.scrollPositions.set(t, r),
              Z.update(this.updatePoint, !0));
          }
          updateHandlers(t) {
            this.handlers = t;
          }
          end() {
            (this.removeListeners?.(),
              this.removeScrollListeners?.(),
              this.scrollPositions.clear(),
              Ye(this.updatePoint));
          }
        }),
        (JS = (e) =>
          e === window
            ? { x: window.scrollX, y: window.scrollY }
            : { x: e.scrollLeft, y: e.scrollTop }));
    });
  function kD(e) {
    return KV.has(e.tagName) || e.isContentEditable === !0;
  }
  var KV,
    ED = S(() => {
      KV = new Set(["INPUT", "SELECT", "TEXTAREA"]);
    });
  var BD,
    PD = S(() => {
      BD = new WeakMap();
    });
  function cl() {
    return Ya.x || Ya.y;
  }
  var Ya,
    Bp = S(() => {
      Ya = { x: !1, y: !1 };
    });
  function RD(e) {
    return e === "x" || e === "y"
      ? Ya[e]
        ? null
        : ((Ya[e] = !0),
          () => {
            Ya[e] = !1;
          })
      : Ya.x || Ya.y
        ? null
        : ((Ya.x = Ya.y = !0),
          () => {
            Ya.x = Ya.y = !1;
          });
  }
  var qD = S(() => {
    Bp();
  });
  function ND(e, { min: t, max: a }, o) {
    return (
      t !== void 0 && e < t
        ? (e = o ? de(t, e, o.min) : Math.max(e, t))
        : a !== void 0 && e > a && (e = o ? de(a, e, o.max) : Math.min(e, a)),
      e
    );
  }
  function tv(e, t) {
    let a = {};
    return (e !== void 0 && (a.min = e), t !== void 0 && (a.max = t), a);
  }
  function OD(e, t) {
    let a = t.min - e.min,
      o = t.max - e.max;
    return (
      t.max - t.min < e.max - e.min && ([a, o] = [o, a]),
      { min: a, max: o }
    );
  }
  function FD(e, t) {
    return { x: OD(e.x, t.x), y: OD(e.y, t.y) };
  }
  function zD(e, t) {
    let a = 0.5,
      o = pt(e),
      r = pt(t);
    return (
      r > o
        ? (a = ja(t.min, t.max - o, e.min))
        : o > r && (a = ja(e.min, e.max - r, t.min)),
      xt(0, 1, a)
    );
  }
  function HD(e = Pp) {
    return (
      e === !1 ? (e = 0) : e === !0 && (e = Pp),
      { x: VD(e, "left", "right"), y: VD(e, "top", "bottom") }
    );
  }
  function VD(e, t, a) {
    return { min: UD(e, t), max: UD(e, a) };
  }
  function UD(e, t) {
    return typeof e == "number" ? e : e[t] || 0;
  }
  var Pp,
    GD = S(() => {
      vf();
      ua();
      J();
      Pp = 0.35;
    });
  function av(e) {
    let t = "";
    for (let a of e.path) {
      ((a.scroll = void 0), a.updateScroll());
      let { scroll: o } = a;
      a !== e.root && o && (t += o.offset.x + "," + o.offset.y + ",");
    }
    return t;
  }
  function Rp(e) {
    return !!e && typeof e == "object" && ("current" in e || "nodeType" in e);
  }
  function ZV(e, t, a) {
    if (typeof ResizeObserver > "u") return Oe;
    let o = new Set([e, t]),
      r = new ResizeObserver((s) =>
        s.forEach(({ target: n }) => o.delete(n) || a()),
      );
    return (o.forEach((s) => r.observe(s)), mn(() => r.disconnect()));
  }
  function ml(e, t, a) {
    return (t === !0 || t === e) && (a === null || a === e);
  }
  var qp,
    _D,
    YV,
    jD = S(() => {
      J();
      eS();
      Bi();
      fl();
      kp();
      yt();
      AS();
      vf();
      ol();
      GS();
      wp();
      ir();
      ua();
      oo();
      oS();
      ev();
      ED();
      PD();
      qD();
      GD();
      qp = class {
        constructor(t, a, o = () => t.getProps()) {
          ((this.releaseAxis = a),
            (this.isDragging = !1),
            (this.currentDirection = null),
            (this.originPoint = { x: 0, y: 0 }),
            (this.constraints = !1),
            (this.elastic = Xe()),
            (this.press = (r) => {
              let s = this.visualElement.current,
                { drag: n, dragListener: i = !0 } = this.getProps(),
                l = r.target,
                u = l !== s && kD(l);
              n && i && !u && this.start(r);
            }),
            (this.visualElement = t),
            (this.readProps = o));
        }
        start(t, a = {}) {
          if (this.visualElement.presenceContext?.isPresent === !1) return;
          let o = (u) => {
              (a.snapToCursor && this.snapToCursor(u), this.stopAnimation());
            },
            r = (u, f) => {
              let {
                drag: c,
                dragConstraints: d,
                dragPropagation: m,
                onDragStart: y,
              } = this.getProps();
              if (
                c &&
                !m &&
                (this.openDragLock?.(),
                (this.openDragLock = RD(c)),
                !this.openDragLock)
              )
                return;
              ((this.latestPointerEvent = u),
                (this.latestPanInfo = f),
                (this.isDragging = !0),
                (this.currentDirection = null));
              let { projection: g } = this.visualElement;
              (g?.isMeasureOnly && (av(g), g.updateLayout()),
                this.resolveConstraints(),
                g && ((g.isAnimationBlocked = !0), (g.target = void 0)),
                Za((L) => {
                  let h = this.getAxisMotionValue(L).get() || 0;
                  if (
                    (Qr(h) && (h = af(h, this.visualElement.current) || 0),
                    G.test(h))
                  )
                    h = parseFloat(h);
                  else if (Wt.test(h)) {
                    let p = g?.layout?.layoutBox[L];
                    p && (h = pt(p) * (parseFloat(h) / 100));
                  }
                  this.originPoint[L] = h;
                }),
                (this.point = typeof d == "function" && d(this)),
                y && Z.update(() => y(u, f), !1, !0),
                rf(this.visualElement, "transform"),
                this.visualElement.animationState?.setActive("whileDrag", !0));
            },
            s = (u, f) => {
              ((this.latestPointerEvent = u), (this.latestPanInfo = f));
              let {
                dragPropagation: c,
                dragDirectionLock: d,
                onDirectionLock: m,
                onDrag: y,
              } = this.getProps();
              if (!c && !this.openDragLock) return;
              let { offset: g } = f;
              if (d && this.currentDirection === null) {
                if (
                  ((this.currentDirection = YV(g)),
                  this.currentDirection === null)
                )
                  return;
                m && m(this.currentDirection);
              }
              (this.updateAxis("x", g),
                this.updateAxis("y", g),
                this.point && this.point.move(),
                this.visualElement.render(),
                y && Z.update(() => y(u, f), !1, !0));
            },
            n = (u, f) => {
              (this.stop(u, f),
                (this.latestPointerEvent = this.latestPanInfo = null));
            },
            i = () => {
              let { dragSnapToOrigin: u } = this.getProps();
              (u || this.constraints || this.point) &&
                this.startAnimation({ x: 0, y: 0 });
            },
            { dragSnapToOrigin: l } = this.getProps();
          (this.panSession && this.stop(),
            (this.panSession = new Sn(
              t,
              {
                onSessionStart: o,
                onStart: r,
                onMove: s,
                onSessionEnd: n,
                resumeAnimation: i,
              },
              {
                ...a,
                transformPagePoint: this.visualElement.getTransformPagePoint(),
                dragSnapToOrigin: l,
                contextWindow:
                  this.visualElement.current?.ownerDocument.defaultView,
                element: this.visualElement.current,
              },
            )));
        }
        stop(t, a, o) {
          let r = t || this.latestPointerEvent,
            s = a || this.latestPanInfo,
            n = this.isDragging;
          if ((this.cancel(), !n || !s || !r)) return;
          let { velocity: i } = s;
          this.startAnimation(i, o);
          let { onDragEnd: l } = this.getProps();
          l && Z.postRender(() => l(r, s));
        }
        cancel() {
          this.isDragging = !1;
          let { projection: t, animationState: a } = this.visualElement;
          (t && (t.isAnimationBlocked = !1),
            this.endPanSession(),
            !this.getProps().dragPropagation &&
              this.openDragLock &&
              (this.openDragLock(), (this.openDragLock = null)),
            a?.setActive("whileDrag", !1));
        }
        endPanSession() {
          (this.panSession?.end(), (this.panSession = void 0));
        }
        updateAxis(t, a) {
          let { drag: o } = this.readProps();
          if (!a || !ml(t, o, this.currentDirection)) return;
          let r = this.getAxisMotionValue(t),
            s = this.originPoint[t] + a[t],
            n = this.constraints && this.constraints[t];
          (n && (s = ND(s, n, this.elastic[t])),
            this.point ? (this.point[t] = s) : r.set(s));
        }
        resolveConstraints() {
          let { dragConstraints: t, dragElastic: a } = this.getProps();
          if (Rp(t))
            (!this.constraints ||
              this.scroll !== av(this.visualElement.projection)) &&
              (this.constraints = this.resolveRefConstraints());
          else if (t && typeof t == "object") {
            let { top: o, left: r, bottom: s, right: n } = t;
            this.constraints = { x: tv(r, n), y: tv(o, s) };
          } else this.constraints = !1;
          this.elastic = HD(a);
        }
        resolveRefConstraints() {
          let { dragConstraints: t, onMeasureDragConstraints: a } =
            this.getProps();
          if (!Rp(t)) return !1;
          let o = _D(t),
            { projection: r } = this.visualElement;
          if (!r || !r.layout) return !1;
          this.scroll = av(r);
          let s = bp(o, r.root, this.visualElement.getTransformPagePoint()),
            n = FD(r.layout.layoutBox, r.removeElementScroll(s));
          if (a) {
            let i = a(aM(n));
            i && (n = up(i));
          }
          return n;
        }
        startAnimation(t, a) {
          let {
              drag: o,
              dragMomentum: r,
              dragElastic: s,
              dragTransition: n,
              dragSnapToOrigin: i,
              onDragTransitionEnd: l,
            } = this.getProps(),
            u = {
              bounceStiffness: s ? 200 : 1e6,
              bounceDamping: s ? 40 : 1e7,
              timeConstant: 750,
              restDelta: 1,
              restSpeed: 10,
              ...n,
            },
            f = (m) =>
              r && !(this.point && i) && ml(m, a || o, this.currentDirection)
                ? t[m]
                : 0;
          if (this.point && !i)
            return this.point.release({ x: f("x"), y: f("y") }, u).then(l);
          let c = this.constraints || {},
            d = Za((m) => {
              if (!ml(m, a || o, this.currentDirection)) return;
              let y = c[m] || {};
              (i === !0 || i === m) && (y = { min: 0, max: 0 });
              let g = { type: "inertia", velocity: f(m), ...u, ...y },
                L = this.getAxisMotionValue(m);
              return (
                rf(this.visualElement, m),
                this.releaseAxis(m, L, g, this.visualElement)
              );
            });
          return Promise.all(d).then(l);
        }
        stopAnimation() {
          Za((t) => this.getAxisMotionValue(t).stop());
        }
        getAxisMotionValue(t) {
          let a = `_drag${t.toUpperCase()}`,
            r = this.readProps()[a];
          return (
            r ||
            this.visualElement.getValue(
              t,
              this.visualElement.latestValues[t] ?? 0,
            )
          );
        }
        snapToCursor({ clientX: t, clientY: a }) {
          let { drag: o } = this.getProps(),
            r = { x: t, y: a },
            s = this.visualElement.getTransformPagePoint()?.(r) || r,
            n = this.visualElement.measureViewportBox();
          Za((i) => {
            if (!ml(i, o, this.currentDirection)) return;
            let l = this.getAxisMotionValue(i),
              { min: u, max: f } = n[i];
            l.set((l.get() || 0) + s[i] - de(u, f, 0.5));
          });
        }
        scalePositionWithinConstraints() {
          if (!this.visualElement.current) return;
          let { drag: t, dragConstraints: a } = this.getProps(),
            { projection: o } = this.visualElement;
          if (!Rp(a) || !o || !this.constraints) return;
          this.stopAnimation();
          let r = this.constraints,
            s = { x: 0, y: 0 };
          Za((i) => {
            let l = this.getAxisMotionValue(i).get();
            s[i] = zD({ min: l, max: l }, r[i]);
          });
          let { transformTemplate: n } = this.visualElement.getProps();
          ((this.visualElement.current.style.transform = n
            ? n({}, "")
            : "none"),
            o.root?.updateScroll(),
            o.updateLayout(),
            (this.constraints = !1),
            this.resolveConstraints(),
            Za((i) => {
              let l = this.getAxisMotionValue(i);
              if (!ml(i, t, null) || !l.get()) return;
              let { min: u, max: f } = this.constraints[i];
              l.set(de(u, f, s[i]));
            }),
            this.visualElement.render());
        }
        addListeners() {
          if (!this.visualElement.current) return;
          BD.set(this.visualElement, this);
          let t = this.visualElement.current,
            a = ur(t, "pointerdown", this.press),
            o,
            r = () => {
              let { dragConstraints: u } = this.getProps(),
                f = Rp(u) && _D(u);
              f &&
                ((this.constraints = this.resolveRefConstraints()),
                o ||
                  (o = ZV(t, f, () => this.scalePositionWithinConstraints())));
            },
            { projection: s } = this.visualElement,
            n = s.addEventListener("measure", r);
          (s.layout || (s.root?.updateScroll(), s.updateLayout()), Z.read(r));
          let i = wa(window, "resize", () =>
              this.scalePositionWithinConstraints(),
            ),
            l = s.addEventListener(
              "didUpdate",
              ({ delta: u, hasLayoutChanged: f }) => {
                this.isDragging &&
                  f &&
                  (Za((c) => {
                    if (!ml(c, this.getProps().drag, this.currentDirection))
                      return;
                    let d = this.getAxisMotionValue(c);
                    ((this.originPoint[c] += u[c].translate),
                      d.set(d.get() + u[c].translate));
                  }),
                  this.visualElement.render());
              },
            );
          return () => {
            (i(), a(), n(), l(), o?.());
          };
        }
        getProps() {
          let t = this.readProps(),
            { dragElastic: a = Pp, dragMomentum: o = !0 } = t;
          return { ...t, dragElastic: a, dragMomentum: o };
        }
      };
      _D = (e) => ("current" in e ? e.current : e);
      YV = (e, t = 10) =>
        Math.abs(e.y) > t ? "y" : Math.abs(e.x) > t ? "x" : null;
    });
  var QV,
    wf,
    XD = S(() => {
      PT();
      jD();
      ((QV = (e, t, a, o) => t.start(BT(e, t, 0, a, o, !1))),
        (wf = class extends qp {
          constructor(t, a) {
            super(t, QV, a);
          }
        }));
    });
  function Op(e, t) {
    let a = uf(e),
      o = new AbortController(),
      r = { passive: !0, ...t, signal: o.signal },
      s = mn(() => o.abort());
    return [a, r, s];
  }
  var ov = S(() => {
    gS();
    ir();
  });
  function JV(e) {
    return !(e.pointerType === "touch" || cl());
  }
  function rv(e, t, a = {}) {
    t = pn(t);
    let [o, r, s] = Op(e, a);
    return (
      o.forEach((n) => {
        let i = !1,
          l = !1,
          u,
          f = () => {
            n.removeEventListener("pointerleave", y);
          },
          c = (L) => {
            (u && (u(L), (u = void 0)), f());
          },
          d = (L) => {
            ((i = !1),
              window.removeEventListener("pointerup", d),
              window.removeEventListener("pointercancel", d),
              l && ((l = !1), c(L)));
          },
          m = () => {
            ((i = !0),
              window.addEventListener("pointerup", d, r),
              window.addEventListener("pointercancel", d, r));
          },
          y = (L) => {
            if (L.pointerType !== "touch") {
              if (i) {
                l = !0;
                return;
              }
              c(L);
            }
          },
          g = (L) => {
            if (!JV(L)) return;
            l = !1;
            let h = t(n, L);
            typeof h == "function" &&
              ((u = h), n.addEventListener("pointerleave", y, r));
          };
        (n.addEventListener("pointerenter", g, r),
          n.addEventListener("pointerdown", m, r));
      }),
      s
    );
  }
  var WD = S(() => {
    ir();
    Bp();
    ov();
  });
  var sv,
    KD = S(() => {
      sv = (e, t) => (t ? (e === t ? !0 : sv(e, t.parentElement)) : !1);
    });
  function ZD(e) {
    return $V.has(e.tagName) || e.isContentEditable === !0;
  }
  var $V,
    YD = S(() => {
      $V = new Set(["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A"]);
    });
  var Tf,
    nv = S(() => {
      Tf = new WeakSet();
    });
  function QD(e) {
    return (t) => {
      t.key === "Enter" && e(t);
    };
  }
  function iv(e, t) {
    e.dispatchEvent(
      new PointerEvent("pointer" + t, { isPrimary: !0, bubbles: !0 }),
    );
  }
  var JD,
    $D = S(() => {
      nv();
      JD = (e, t) => {
        let a = !1,
          o = QD(() => {
            a || Tf.has(e) || ((a = !0), iv(e, "down"));
          }),
          r = QD(() => {
            a && ((a = !1), iv(e, "up"));
          });
        (e.addEventListener("keydown", o, t),
          e.addEventListener("keyup", r, t),
          e.addEventListener(
            "blur",
            () => {
              (e.removeEventListener("keydown", o),
                e.removeEventListener("keyup", r),
                a && iv(e, "cancel"));
            },
            { ...t, once: !0 },
          ));
      };
    });
  function e3(e) {
    return lo(e) && !cl();
  }
  function lv(e, t, a = {}) {
    t = pn(t);
    let [o, r, s] = Op(e, a),
      n = new WeakMap(),
      i = (l) => {
        let u = l.currentTarget;
        if (!e3(l) || ek.has(l)) return;
        a.stopPropagation && ek.add(l);
        let { count: f = 1, countTimeout: c = 0.3, hold: d = 0, repeat: m } = a,
          y = ue.now(),
          g = Fe(d),
          L = Fe(c),
          h = n.get(u);
        h?.expire(tk(h.event, l, t3))
          ? (h = void 0)
          : h && (Ye(h.expire), n.delete(u));
        let p = h ? h.count + 1 : 1,
          x = p >= f,
          v = x && (d || m),
          b = !d,
          T = 0,
          C;
        if ((Tf.add(u), h)) C = h.handlers;
        else {
          let V = t(u, l);
          C = typeof V == "function" ? { onComplete: V } : V || {};
        }
        x && b && C.onActive?.();
        let I = Fe(m),
          w = g || I,
          A = y + w,
          N = !0,
          B = () => {
            if (r.signal.aborted) return Ye(B);
            let V = Math.min(1 - (A - ue.now()) / w, 1);
            (N && V < 1 && (V = 0),
              (N = !1),
              C.onHold?.(V),
              !(V < 1) &&
                (b ? C.onRepeat?.(++T) : ((b = !0), C.onActive?.()),
                m ? ((N = !0), (A += w = I)) : Ye(B)));
          },
          R = { ...r, capture: !0 },
          X = (V, K) => {
            if (lo(V))
              if (
                (window.removeEventListener("pointerup", ee, R),
                window.removeEventListener("pointercancel", xe, R),
                window.removeEventListener("pointermove", E, R),
                u.removeEventListener("contextmenu", ak),
                Ye(B),
                Tf.delete(u),
                cl() && (K = !1),
                K && !x)
              ) {
                let fe = ue.now(),
                  ie = (ve) => {
                    let Ve = r.signal.aborted;
                    if (Ve || ve === !0 || ue.now() - fe > L)
                      return (
                        Ye(ie),
                        n.delete(u),
                        Ve || C.onComplete?.(V, { success: !1 }),
                        !0
                      );
                  };
                (n.set(u, { count: p, event: l, handlers: C, expire: ie }),
                  Z.update(ie, !0));
              } else C.onComplete?.(V, { success: K && b });
          },
          ee = (V) => {
            X(
              V,
              u === window ||
                u === document ||
                a.useGlobalTarget ||
                sv(u, V.target),
            );
          },
          xe = (V) => {
            X(V, !1);
          },
          E = (V) => {
            lo(V) && (((m || !b) && tk(l, V, a3)) || (f > 1 && cl())) && xe(V);
          };
        (window.addEventListener("pointerup", ee, R),
          window.addEventListener("pointercancel", xe, R),
          (v || f > 1) && window.addEventListener("pointermove", E, R),
          v &&
            (Z.update(B, !0),
            u.addEventListener("contextmenu", ak, { ...r, passive: !1 })));
      };
    return (
      o.forEach((l) => {
        ((a.useGlobalTarget ? window : l).addEventListener("pointerdown", i, r),
          sr(l) &&
            (l.addEventListener("focus", () => JD(l, r), r),
            !ZD(l) && !l.hasAttribute("tabindex") && (l.tabIndex = 0)));
      }),
      s
    );
  }
  var ek,
    t3,
    a3,
    tk,
    ak,
    ok = S(() => {
      J();
      yt();
      Ia();
      ir();
      tp();
      Bp();
      KD();
      Af();
      ov();
      YD();
      $D();
      nv();
      ((ek = new WeakSet()),
        (t3 = 100),
        (a3 = 8),
        (tk = (e, t, a) =>
          Math.hypot(e.clientX - t.clientX, e.clientY - t.clientY) > a),
        (ak = (e) => e.preventDefault()));
    });
  function uv(...e) {
    let t = !Array.isArray(e[0]),
      a = t ? 0 : -1,
      o = e[0 + a],
      r = e[1 + a],
      s = e[2 + a],
      n = e[3 + a],
      i = dm(r, s, n);
    return t ? i(o) : i;
  }
  var rk = S(() => {
    Qy();
  });
  function nk(e, t, a) {
    let o = e.get(),
      r = null,
      s,
      n =
        typeof o == "string"
          ? o.replace(/[\d.-]+(?:e[-+]?\d+)?/gi, "")
          : void 0,
      i = (f) => s(n ? f + n : f),
      l = () => e.events?.animationStart?.notify(),
      u = () => {
        (r && (r.stop(), (r = null)), (e.animation = void 0));
      };
    if (
      (e.attach((f, c) => {
        s = c;
        let d = ns(f);
        if (r?.state === "running") {
          r.setTarget(d, a.velocity);
          return;
        }
        let m = ns(e.get()),
          y = r ? r.getGeneratorVelocity() : e.getVelocity();
        if ((u(), m === d)) return;
        let g = {
            keyframes: [m, d],
            velocity: y,
            restDelta: 0.001,
            restSpeed: 0.01,
            ...a,
            onUpdate: i,
          },
          L = (r = new Mp({ ...g, onPlay: l }));
        ((e.animation = L),
          L.then(() => {
            r === L &&
              ((r = null),
              (e.animation = void 0),
              e.events?.animationComplete?.notify());
          }));
      }, u),
      ce(t))
    ) {
      let f = a.skipInitialAnimation === !0,
        c = (g) => {
          f ? ((f = !1), e.jump(sk(g, n), !1)) : e.set(sk(g, n));
        },
        d = t.on("change", c),
        m = t.get();
      ns(m) - ns(e.get()) && c(m);
      let y = e.on("destroy", d);
      return () => {
        (d(), y(), u());
      };
    }
    return u;
  }
  function sk(e, t) {
    return t ? e + t : e;
  }
  var ik = S(() => {
    wD();
    ES();
    Wa();
  });
  function fv(e, t, a) {
    return nk(e, t, { ...a, type: Xt });
  }
  var lk = S(() => {
    Yr();
    ik();
  });
  function dv(e) {
    Mf = e;
  }
  function Df() {
    return Mf;
  }
  var Mf,
    cv = S(() => {
      Mf = {};
    });
  function fr(e) {
    return e !== null && typeof e == "object" && typeof e.start == "function";
  }
  var Vp = S(() => {});
  function dr(e) {
    return typeof e == "string" || Array.isArray(e);
  }
  var Up = S(() => {});
  var vn,
    Np,
    Fp = S(() => {
      ((vn = [
        "animate",
        "whileInView",
        "whileFocus",
        "whileHover",
        "whileTap",
        "whileDrag",
        "whilePinch",
        "exit",
      ]),
        (Np = ["initial"].concat(vn)));
    });
  function us(e) {
    if (fr(e.animate)) return !0;
    for (let t = 0; t < Np.length; t++) if (dr(e[Np[t]])) return !0;
    return !1;
  }
  function kf(e) {
    return !!(us(e) || e.variants);
  }
  var mv = S(() => {
    Vp();
    Up();
    Fp();
  });
  function uk(e, t, a) {
    for (let o in t) {
      let r = t[o],
        s = a[o];
      if (ce(r)) e.addValue(o, r);
      else if (ce(s)) e.addValue(o, wt(r, { owner: e }));
      else if (s !== r)
        if (e.hasValue(o)) {
          let n = e.getValue(o);
          n.liveStyle === !0 ? n.jump(r) : n.hasAnimated || n.set(r);
        } else {
          let n = e.getStaticValue(o);
          e.addValue(o, wt(n !== void 0 ? n : r, { owner: e }));
        }
    }
    for (let o in a) t[o] === void 0 && e.removeValue(o);
    return t;
  }
  var fk = S(() => {
    dn();
    Wa();
  });
  var dk,
    zp,
    ck = S(() => {
      J();
      xS();
      Xi();
      Vi();
      dp();
      ol();
      Io();
      Bm();
      Wa();
      cv();
      nf();
      mv();
      Zt();
      fk();
      ZS();
      Tp();
      yt();
      ((dk = [
        "AnimationStart",
        "AnimationComplete",
        "Update",
        "BeforeLayoutMeasure",
        "LayoutMeasure",
        "LayoutAnimationStart",
        "LayoutAnimationComplete",
      ]),
        (zp = class extends rl {
          scrapeMotionValuesFromProps(t, a, o) {
            return {};
          }
          constructor(
            {
              parent: t,
              props: a,
              presenceContext: o,
              reducedMotionConfig: r,
              skipAnimations: s,
              blockInitialAnimation: n,
              visualState: i,
            },
            l = {},
          ) {
            (super(),
              (this.children = new Set()),
              (this.shouldReduceMotion = null),
              (this.shouldSkipAnimations = !1),
              (this.features = {}),
              (this.prevMotionValues = {}),
              (this.events = {}),
              (this.propEventSubscriptions = {}),
              (this.scheduleRender = () => {
                this.current && (this.requestFlush(), (this.isAllPending = !0));
              }),
              (this.notifyUpdate = () =>
                this.notify("Update", this.latestValues)),
              (this.renderNow = () => this.render()));
            let { latestValues: u, motionValues: f } = i;
            ((this.latestValues = u),
              (this.baseTarget = { ...u }),
              (this.initialValues = a.initial ? { ...u } : {}),
              (this.parent = t),
              (this.props = a),
              (this.presenceContext = o),
              (this.depth = t ? t.depth + 1 : 0),
              (this.reducedMotionConfig = r),
              (this.skipAnimationsConfig = s),
              (this.options = l),
              (this.blockInitialAnimation = !!n),
              (this.isControllingVariants = us(a)),
              (this.isVariantNode = kf(a)),
              this.isVariantNode && (this.variantChildren = new Set()),
              (this.manuallyAnimateOnMount = !!(t && t.current)));
            let c = this.scrapeMotionValuesFromProps(a, {}, this);
            for (let d in c) {
              let m = c[d];
              d !== "willChange" &&
                u[d] !== void 0 &&
                ce(m) &&
                (f && m.get() !== f[d] ? (u[d] = m.get()) : m.set(u[d]));
            }
          }
          mount(t) {
            let a = this.presenceContext;
            if (
              this.hasBeenMounted &&
              a?.isPresent !== !1 &&
              !a?.keepValuesOnRemount
            )
              for (let r in this.initialValues)
                (this.values.get(r)?.jump(this.initialValues[r]),
                  (this.latestValues[r] = this.initialValues[r]));
            if (
              ((this.current = t),
              os.set(t, this),
              this.projection?.instance || this.projection?.mount(t),
              this.isVariantNode && !this.isControllingVariants)
            ) {
              let r = this;
              do r = r.props.inherit !== !1 && r.parent;
              while (r && !r.isVariantNode);
              if (r) {
                let { variantChildren: s } = r;
                (s.add(this),
                  (this.removeFromVariantTree = () => s.delete(this)));
              }
            }
            (this.values.forEach((r, s) => this.bindValue(s, r)),
              this.hasBeenMounted && this.scheduleRender());
            let { reducedMotionConfig: o } = this;
            ((this.shouldReduceMotion =
              o !== "never" &&
              (o === "always" || (Ln.current || Cf(), ls.current))),
              (this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1),
              this.parent?.addChild(this),
              this.update(this.props, this.presenceContext),
              (this.hasBeenMounted = !0));
          }
          unmount() {
            (this.projection?.unmount(), Ye(this.notifyUpdate));
            for (let t in this.bindings) {
              let a = this.bindings[t];
              a && this.stop(a);
            }
            ((this.bindings = {}),
              (this.shared = void 0),
              (this.numPending = 0),
              (this.isAllPending = !1),
              this.removeFromVariantTree?.(),
              this.parent?.removeChild(this));
            for (let t in this.events) this.events[t].clear();
            for (let t in this.features) {
              let a = this.features[t];
              a && (a.unmount(), (a.isMounted = !1));
            }
            this.current = null;
          }
          addChild(t) {
            (this.children.add(t),
              (
                this.enteringChildren || (this.enteringChildren = new Set())
              ).add(t));
          }
          removeChild(t) {
            (this.children.delete(t), this.enteringChildren?.delete(t));
          }
          bindValue(t, a) {
            let o = a?.accelerate;
            if (o?.bind && To.has(t) && this.current instanceof HTMLElement) {
              (this.unbind(t), this.values.set(t, a));
              let r = a.get();
              (r !== void 0 && (this.latestValues[t] = r),
                (this.bindings[t] = { stop: o.bind(this.current, t, o) }));
              return;
            }
            if (
              ((this.isSilent = !0),
              super.bindValue(t, a),
              (this.isSilent = !1),
              a && typeof window < "u" && window.MotionCheckAppearSync)
            ) {
              let r = this.bindings[t];
              if (r) {
                let { stop: s } = r,
                  n = window.MotionCheckAppearSync(this, t, a);
                r.stop = () => {
                  (s?.(), n?.());
                };
              }
            }
          }
          hasValue(t) {
            return this.values.has(t);
          }
          getStaticValue(t) {
            return this.latestValues[t];
          }
          setStaticValue(t, a) {
            this.latestValues[t] = a;
          }
          queueAll(t) {
            if (!t)
              for (let a in this.latestValues)
                this.bindings[a] || this.bindValue(a);
            super.queueAll(t);
          }
          onChange(t) {
            (this.props.onUpdate && Z.preRender(this.notifyUpdate),
              this.projection &&
                ze.has(t) &&
                (this.projection.isTransformDirty = !0));
          }
          sortNodePosition(t) {
            return !this.current ||
              !t.current ||
              !this.sortInstanceNodePosition ||
              this.type !== t.type
              ? 0
              : this.sortInstanceNodePosition(this.current, t.current);
          }
          updateFeatures() {
            let t = "animation";
            for (t in Mf) {
              let a = Mf[t];
              if (!a) continue;
              let { isEnabled: o, Feature: r } = a;
              if (
                (!this.features[t] &&
                  r &&
                  o(this.props) &&
                  (this.features[t] = new r(this)),
                this.features[t])
              ) {
                let s = this.features[t];
                s.isMounted ? s.update() : (s.mount(), (s.isMounted = !0));
              }
            }
          }
          measureViewportBox() {
            return this.current
              ? this.measureInstanceViewportBox(this.current, this.props)
              : Xe();
          }
          update(t, a) {
            let { transformTemplate: o, onUpdate: r } = this.props;
            ((t.transformTemplate || o) &&
              this.current &&
              (this.requestFlush(), this.queueAll()),
              ((t.transformTemplate && !o) || (t.onUpdate && !r)) &&
                bo.get(this.current)?.demote(),
              (this.prevProps = this.props),
              (this.props = t),
              (this.prevPresenceContext = this.presenceContext),
              (this.presenceContext = a));
            for (let s = 0; s < dk.length; s++) {
              let n = dk[s],
                i = t["on" + n];
              (this.propEventSubscriptions[n]?.(),
                (this.propEventSubscriptions[n] = i ? this.on(n, i) : void 0));
            }
            ((this.prevMotionValues = uk(
              this,
              this.scrapeMotionValuesFromProps(t, this.prevProps || {}, this),
              this.prevMotionValues,
            )),
              this.handleChildMotionValue?.());
          }
          getProps() {
            return this.props;
          }
          getVariant(t) {
            return this.props.variants?.[t];
          }
          getDefaultTransition() {
            return this.props.transition;
          }
          getTransformPagePoint() {
            return this.props.transformPagePoint;
          }
          getValue(t, a) {
            return this.props.values?.[t] || super.getValue(t, a);
          }
          readValue(t, a) {
            let o =
              this.latestValues[t] !== void 0 || !this.current
                ? this.latestValues[t]
                : (this.getBaseTargetFromProps(this.props, t) ??
                  this.readValueFromInstance(this.current, t, this.options));
            return (
              o != null &&
                (typeof o == "string" && (Hs(o) || _s(o))
                  ? (o = parseFloat(o))
                  : typeof o != "number" &&
                    !Ft.test(o) &&
                    Ft.test(a) &&
                    (o = Gi(t, a)),
                this.setBaseTarget(t, ce(o) ? o.get() : o)),
              ce(o) ? o.get() : o
            );
          }
          setBaseTarget(t, a) {
            this.baseTarget[t] = a;
          }
          on(t, a) {
            return (this.events[t] || (this.events[t] = new Ca())).add(a);
          }
          notify(t, ...a) {
            this.events[t]?.notify(...a);
          }
          scheduleRenderMicrotask() {
            Do.render(this.renderNow);
          }
        }));
    });
  var pl,
    pv = S(() => {
      Wa();
      uS();
      ss();
      ck();
      pl = class extends zp {
        constructor(t, a) {
          (super(t, a), (this.KeyframeResolver = al));
        }
        sortInstanceNodePosition(t, a) {
          return t.compareDocumentPosition(a) & 2 ? 1 : -1;
        }
        getBaseTargetFromProps(t, a) {
          let o = t.style;
          return o ? o[a] : void 0;
        }
        queueAll(t) {
          (super.queueAll(t),
            this.props.transformTemplate && this.queue(nl(this.current, this)));
        }
        flush() {
          (this.projection?.prepareFlush(this),
            super.flush(),
            this.current &&
              this.projection?.applyProjectionStyles(
                this.current.style,
                this.props.style,
              ));
        }
        handleChildMotionValue() {
          this.childSubscription &&
            (this.childSubscription(), delete this.childSubscription);
          let { children: t } = this.props;
          ce(t) &&
            (this.childSubscription = t.on("change", (a) => {
              this.current && (this.current.textContent = `${a}`);
            }));
        }
      };
    });
  var Lt,
    mk = S(() => {
      Lt = class {
        constructor(t) {
          ((this.isMounted = !1), (this.node = t));
        }
        update() {}
      };
    });
  function Ef(e, { layout: t, layoutId: a }) {
    return (
      ze.has(e) ||
      e.startsWith("origin") ||
      ((t || a !== void 0) && (!!lr[e] || e === "opacity"))
    );
  }
  var hv = S(() => {
    Zt();
    MS();
  });
  function Cn(e, t, a) {
    let o = e.style,
      r = t?.style,
      s = {};
    if (!o) return s;
    for (let n in o)
      (ce(o[n]) ||
        (r && ce(r[n])) ||
        Ef(n, e) ||
        a?.getValue(n)?.liveStyle !== void 0) &&
        (s[n] = o[n]);
    return s;
  }
  var Hp = S(() => {
    Wa();
    hv();
  });
  function o3(e) {
    return window.getComputedStyle(e);
  }
  var Bf,
    pk = S(() => {
      Bi();
      Zt();
      Hi();
      fp();
      pv();
      ss();
      Hp();
      Bf = class extends pl {
        constructor(t, a) {
          (super(t, a), (this.type = "html"), (this.bind = rp));
        }
        mount(t) {
          super.mount(t);
        }
        readValueFromInstance(t, a) {
          if (ze.has(a))
            return this.projection?.isProjecting ? or(a) : Em(t, a);
          {
            let o = o3(t),
              r = (zA(a) ? o.getPropertyValue(a) : o[a]) || 0;
            return typeof r == "string" ? r.trim() : r;
          }
        }
        measureInstanceViewportBox(t, { transformPagePoint: a }) {
          return il(t, a);
        }
        scrapeMotionValuesFromProps(t, a, o) {
          return Cn(t, a, o);
        }
      };
    });
  function Pf(e, t, a) {
    let o = Cn(e, t, a);
    for (let r in e)
      if (r !== "children" && (ce(e[r]) || ce(t[r]))) {
        let s =
          Kt.indexOf(r) !== -1
            ? "attr" + r.charAt(0).toUpperCase() + r.substring(1)
            : r;
        o[s] = e[r];
      }
    return o;
  }
  var gv = S(() => {
    Wa();
    Zt();
    Hp();
  });
  var Rf,
    hk = S(() => {
      Zt();
      ol();
      lp();
      pv();
      Hi();
      gv();
      Rf = class extends pl {
        constructor(t, a) {
          (super(t, a),
            (this.type = "svg"),
            (this.measureInstanceViewportBox = Xe),
            (this.bind = IS));
        }
        getBaseTargetFromProps(t, a) {
          return ze.has(a)
            ? (super.getBaseTargetFromProps(t, a) ?? or(a))
            : t[a];
        }
        getDefaultValue(t) {
          return ze.has(t) ? (this.latestValues[t] ?? or(t)) : void 0;
        }
        readValueFromInstance(t, a) {
          return ip(t, a);
        }
        scrapeMotionValuesFromProps(t, a, o) {
          return Pf(t, a, o);
        }
      };
    });
  function xv(e, t) {
    if (!Array.isArray(t)) return !1;
    let a = t.length;
    if (a !== e.length) return !1;
    for (let o = 0; o < a; o++) if (t[o] !== e[o]) return !1;
    return !0;
  }
  var gk = S(() => {});
  function Lv(e) {
    let t = (i) =>
        Promise.all(i.map(({ animation: l, options: u }) => iS(e, l, u))),
      a = yk(),
      o = !0,
      r = !1;
    function s(i) {
      let { props: l, parent: u, manuallyAnimateOnMount: f } = e,
        { initial: c } = l,
        d = o || r,
        m = [],
        y = (b = c) =>
          (typeof b != "boolean" &&
            ba(e, Array.isArray(b) ? b[0] : b, e.presenceContext?.custom)) ||
          void 0,
        g,
        L = {},
        h = 1 / 0,
        p = e;
      do p = p.props.inherit !== !1 && p.parent;
      while (p && !p.isControllingVariants);
      let x = d && xk(y(c ?? (p && p.props.initial))?.transition);
      if (
        (r3.forEach((b, T) => {
          let C = a[b],
            I = l[b],
            w = p && p.props[b],
            A = I !== void 0 ? I : dr(w) || w === !1 ? w : void 0,
            N = dr(A),
            B = b === i ? C.isActive : null,
            R = N && I === void 0 && !(d && f);
          if (
            ((C.protectedKeys = L),
            (!C.isActive && B === null) ||
              (!A && !C.prevProp) ||
              fr(A) ||
              typeof A == "boolean")
          )
            return;
          if ((B === !1 && (h = T), b === "exit" && C.isActive && B !== !0)) {
            L = { ...L, ...C.prevResolvedValues };
            return;
          }
          let X = Lk(C.prevProp, A),
            ee = X || (N && ((B && !R) || T > h)),
            xe = !1,
            E = Array.isArray(A) ? A : [A],
            V = {},
            K;
          if (B !== !1)
            for (let ie of E) {
              let {
                transition: ve,
                transitionEnd: Ve,
                ...rt
              } = ba(e, ie, Km(e, b)) || {};
              (Object.assign(V, rt, Ve), (K = xk(ve) || K));
            }
          let { prevResolvedValues: fe } = C;
          C.protectedKeys = { ...L };
          for (let ie in { ...fe, ...V }) {
            if (ie in L) continue;
            let ve = V[ie],
              Ve = fe[ie],
              rt =
                Array.isArray(ve) && Array.isArray(Ve)
                  ? !xv(ve, Ve) || X
                  : ve !== Ve,
              Le;
            if (rt && ve == null)
              (g || (g = new Map()), g.has(ie) || g.set(ie, C.prevOut));
            else if (rt || (ve !== void 0 && g?.has(ie))) {
              ((ee = !0),
                (Le = g?.get(ie) || x),
                g?.delete(ie) && (xe = !0),
                (C.needsAnimating[ie] = !0));
              let F = e.getValue(ie);
              F && (F.liveStyle = !1);
            } else C.protectedKeys[ie] = !0;
            C.out[ie] = Le;
          }
          if (
            ((C.prevProp = A),
            (C.prevResolvedValues = V),
            (C.prevOut = K),
            C.isActive && (L = { ...L, ...V }),
            ee && (!(R && X) || xe))
          )
            for (let ie of E) {
              let ve = { type: b };
              if (typeof ie == "string" && d && f && u?.enteringChildren) {
                let Ve = ba(u, ie)?.transition?.delayChildren;
                ve.delay = Gm(u.enteringChildren, e, Ve);
              }
              m.push({ animation: ie, options: ve });
            }
        }),
        g?.size)
      ) {
        let b = {},
          T = y(),
          C = T?.transition;
        (g.forEach((I, w) => {
          I && (C = { ...(C || e.getDefaultTransition()), [w]: I });
          let A = e.getValue(w);
          A && (A.liveStyle = !0);
          let N = T && !Array.isArray(c) ? T[w] : void 0,
            B = e.getBaseTargetFromProps(l, w);
          b[w] =
            (N !== void 0
              ? N
              : B !== void 0 && !ce(B)
                ? B
                : e.initialValues[w] === void 0
                  ? e.baseTarget[w]
                  : void 0) ?? null;
        }),
          C && (b.transition = C),
          m.push({ animation: b }));
      }
      let v =
        (d && e.blockInitialAnimation) ||
        (o && !f && (l.initial === !1 || l.initial === l.animate));
      return ((o = r = !1), !v && m.length ? t(m) : Promise.resolve());
    }
    function n(i, l) {
      if (a[i].isActive === l) return Promise.resolve();
      (e.variantChildren?.forEach((f) => f.animationState?.setActive(i, l)),
        (a[i].isActive = l));
      let u = s(i);
      for (let f in a) a[f].protectedKeys = yv;
      return u;
    }
    return {
      animateVisualElement: iS,
      setTarget: Zm,
      animateChanges: s,
      setActive: n,
      setAnimateFunction: (i) => {
        t = i(e);
      },
      getState: () => a,
      reset: () => {
        ((a = yk()), (r = !0));
      },
    };
  }
  function Lk(e, t) {
    return typeof t == "string" ? t !== e : Array.isArray(t) ? !xv(t, e) : !1;
  }
  function yk() {
    let e = {};
    for (let t of vn)
      e[t] = {
        isActive: t === "animate",
        protectedKeys: yv,
        needsAnimating: {},
        prevResolvedValues: yv,
        out: {},
      };
    return e;
  }
  var r3,
    yv,
    xk,
    Sk = S(() => {
      NT();
      QL();
      Wa();
      Vp();
      Up();
      tl();
      aS();
      gk();
      Fp();
      ((r3 = [...vn].reverse()),
        (yv = {}),
        (xk = (e) => (e?.out === !0 ? e : e?.out)));
    });
  function qf(e, t, a) {
    un();
    let o = ce(e) ? e : wt(e);
    return (o.run(Mo(void 0, "", o, t, a)), o.animation);
  }
  var vk = S(() => {
    $i();
    dn();
    Wa();
    zm();
  });
  function Of(e, t, a, o) {
    let r = {},
      s = {
        style: Object.create(s3),
        attrs: r,
        tagName: o,
        ownerSVGElement: o && null,
        setAttribute: (i, l) => (r[i.replace(/^stroke-d/, "strokeD")] = l),
        removeAttribute: (i) => delete r[i],
      },
      n = { latestValues: t, getProps: () => a };
    for (let i in t) {
      let l = e(s, n, i);
      l.shared || l();
    }
    a.transformTemplate && nl(s, n);
    for (let i in n.shared) n.shared[i]();
    return s;
  }
  var s3,
    Ck = S(() => {
      ss();
      s3 = {
        setProperty(e, t) {
          this[e] = t;
        },
      };
    });
  var Sv,
    Ik = S(() => {
      ss();
      lp();
      SS();
      Sv = (e, t, a) =>
        (e.tagName === "svg" ? a !== "viewBox" : np.includes(a))
          ? rs(e, t, a)
          : CS(e, t, a);
    });
  var se = S(() => {
    eA();
    jm();
    rS();
    Yr();
    Qc();
    Hm();
    cm();
    ZT();
    hS();
    $w();
    zm();
    sM();
    nM();
    ss();
    dp();
    bD();
    XD();
    WD();
    ev();
    ok();
    Af();
    ir();
    tp();
    ua();
    gS();
    rk();
    dn();
    lk();
    Wa();
    mk();
    pk();
    hk();
    cv();
    Sk();
    Vp();
    mv();
    hv();
    Up();
    tl();
    tS();
    Fp();
    ZS();
    vk();
    fl();
    kp();
    Dp();
    DS();
    ID();
    WS();
    _S();
    Ck();
    Ik();
    Hp();
    gv();
    yt();
    Tp();
  });
  function jp(e = !0) {
    let t = (0, ds.useContext)(Wr);
    if (t === null) return [!0, null];
    let { isPresent: a, onExitComplete: o, register: r } = t,
      s = (0, ds.useId)();
    (0, ds.useEffect)(() => {
      if (e) return r(s);
    }, [e]);
    let n = (0, ds.useCallback)(() => e && o && o(s), [s, o, e]);
    return !a && o ? [!1, n] : [!0];
  }
  var ds,
    Iv = S(() => {
      "use client";
      ds = j(oe(), 1);
      ku();
    });
  var t2,
    Ll,
    Yp = S(() => {
      "use client";
      ((t2 = j(oe(), 1)), (Ll = (0, t2.createContext)({})));
    });
  function l2() {
    return typeof window > "u"
      ? $p
      : (i2("addEventListener"),
        () => {
          (i2("removeEventListener"), $p());
        });
  }
  var Sl,
    S3,
    $p,
    n2,
    i2,
    kv = S(() => {
      se();
      ((S3 = (e) => {
        Sl = lo(e) ? e : void 0;
      }),
        ($p = () => {
          Sl = void 0;
        }),
        (n2 = { pointerdown: S3, pointerup: $p, pointercancel: $p }),
        (i2 = (e) => {
          for (let t in n2) window[e](t, n2[t], !0);
        }));
    });
  var vl,
    Ev = S(() => {
      se();
      J();
      kv();
      vl = class extends Lt {
        constructor(t) {
          (super(t),
            (this.removeGroupControls = Oe),
            (this.removeListeners = Oe),
            (this.controls = new wf(t)));
        }
        mount() {
          let { dragControls: t } = this.node.getProps();
          (t && (this.removeGroupControls = t.subscribe(this.controls)),
            (this.removeListeners = this.controls.addListeners() || Oe));
          let { current: a } = this.node;
          Sl && a?.contains(Sl.target) && this.controls.press(Sl);
        }
        update() {
          let { dragControls: t, drag: a } = this.node.getProps(),
            { dragControls: o, drag: r } = this.node.prevProps || {};
          (t !== o &&
            (this.removeGroupControls(),
            t && (this.removeGroupControls = t.subscribe(this.controls))),
            r && !a && this.controls.stop(void 0, void 0, r));
        }
        unmount() {
          (this.removeGroupControls(),
            this.removeListeners(),
            this.controls.isDragging || this.controls.endPanSession());
        }
      };
    });
  var Bv,
    eh,
    u2 = S(() => {
      se();
      ((Bv = (e) => (t, a) => {
        e && Z.update(() => e(t, a), !1, !0);
      }),
        (eh = class extends Lt {
          onPointerDown(t) {
            this.session = new Sn(t, this.createPanHandlers(), {
              transformPagePoint: this.node.getTransformPagePoint(),
              contextWindow: this.node.current?.ownerDocument.defaultView,
            });
          }
          createPanHandlers() {
            let {
              onPanSessionStart: t,
              onPanStart: a,
              onPan: o,
              onPanEnd: r,
            } = this.node.getProps();
            return {
              onSessionStart: Bv(t),
              onStart: Bv(a),
              onMove: Bv(o),
              onEnd: (s, n) => {
                (delete this.session, r && Z.postRender(() => r(s, n)));
              },
            };
          }
          mount() {
            this.removePointerDownListener = ur(
              this.node.current,
              "pointerdown",
              (t) => this.onPointerDown(t),
            );
          }
          update() {
            this.session?.updateHandlers(this.createPanHandlers());
          }
          unmount() {
            (this.removePointerDownListener(), this.session?.end());
          }
        }));
    });
  var f2,
    d2 = S(() => {
      Ev();
      u2();
      f2 = { pan: { Feature: eh }, drag: { Feature: vl } };
    });
  var w3,
    qv,
    Rv,
    h2,
    g2,
    T3,
    nh,
    x2 = S(() => {
      "use client";
      w3 = j(Pe(), 1);
      se();
      ((qv = j(oe(), 1)),
        (Rv = !1),
        (h2 = ({ layout: e, layoutDependency: t, layoutAnchor: a }) => ({
          layout: e,
          layoutDependency: t,
          layoutAnchor: a,
          animationType: typeof e == "string" ? e : "both",
        })),
        (g2 = (e, t) => {
          let { snapshot: a } = e,
            o = e.getStack();
          o?.remove(e);
          let r = o?.lead;
          if (
            (o?.prevLead === e &&
              r.resumeFrom === e &&
              (r.resumeFrom = r.currentAnimation = e.resumingFrom = void 0),
            (e.options.layoutId = t),
            !t)
          ) {
            e.needsShow = !0;
            return;
          }
          return (
            e.root.registerSharedNode(t, e),
            () => {
              let { resumeFrom: s } = e;
              s?.isPresent !== !1 &&
                e.getStack().members.includes(s) &&
                (s.hide(), (e.resumeFrom = void 0), (e.snapshot = a));
            }
          );
        }),
        (T3 = ({ projection: e }) => (e?.isMeasureOnly ? void 0 : e)),
        (nh = class extends qv.Component {
          componentDidMount() {
            this.attach();
          }
          attach() {
            let {
                visualElement: t,
                layoutGroup: a,
                switchLayoutGroup: o,
                layoutId: r,
              } = this.props,
              s = T3(t);
            ((xn.hasEverUpdated = !0),
              s &&
                s !== this.node &&
                ((this.node = s),
                a.group?.add(s),
                r && o?.register?.(s),
                Rv && s.root.didUpdate(),
                s.options.layoutId !== r && g2(s, r)?.(),
                s.addEventListener("animationComplete", () =>
                  this.safeToRemove(),
                ),
                s.setOptions({
                  ...h2(this.props),
                  onExitComplete: () => this.safeToRemove(),
                })));
          }
          getSnapshotBeforeUpdate(t) {
            let {
              layoutDependency: a,
              layoutId: o,
              drag: r,
              isPresent: s,
            } = this.props;
            this.attach();
            let n = this.node;
            return (
              n &&
                ((n.isPresent = s),
                (this.takeOver =
                  t.layoutId !== o ? (n.willUpdate(), g2(n, o)) : void 0),
                n.setOptions(h2(this.props)),
                (Rv = !0),
                r ||
                t.layoutDependency !== a ||
                a === void 0 ||
                t.isPresent !== s
                  ? n.willUpdate()
                  : this.safeToRemove(),
                t.isPresent !== s &&
                  (s
                    ? n.promote()
                    : n.relegate() ||
                      Z.postRender(() => {
                        n.getStack()?.members.length || this.safeToRemove();
                      }))),
              null
            );
          }
          componentDidUpdate() {
            let t = this.node;
            t &&
              (this.takeOver?.(),
              t.root.didUpdate(),
              Do.postRender(() => {
                !t.currentAnimation && t.isLead() && this.safeToRemove();
              }));
          }
          componentWillUnmount() {
            let { layoutGroup: t, switchLayoutGroup: a } = this.props,
              o = this.node;
            ((Rv = !0),
              o &&
                (o.scheduleCheckAfterUnmount(),
                t.group?.remove(o),
                a?.deregister?.(o),
                (this.node = void 0)));
          }
          safeToRemove() {
            this.props.safeToRemove?.();
          }
          render() {
            return null;
          }
        }));
    });
  var y2 = {};
  eC(y2, { dragMeasure: () => D3 });
  var M3,
    D3,
    L2 = S(() => {
      se();
      Ev();
      d2();
      ((M3 = {
        create(e, t) {
          !e.projection &&
            (t.drag || t.dragControls) &&
            YS(e, e.current || void 0);
        },
      }),
        (D3 = Object.assign({}, f2, {
          drag: { Feature: vl, ProjectionNode: M3 },
        })));
    });
  var H2 = {};
  eC(H2, { layout: () => j3 });
  var j3,
    G2 = S(() => {
      se();
      x2();
      j3 = { layout: { ProjectionNode: KS, Lifecycle: nh } };
    });
  var oB = j(_1());
  var Ot = j(oe());
  var Vf = j(Pe(), 1),
    Ma = j(oe(), 1);
  Fc();
  var Z1 = j(oe(), 1);
  function ct(e) {
    let t = (0, Z1.useRef)(null);
    return (t.current === null && (t.current = e()), t.current);
  }
  var zc = j(oe(), 1);
  var Y1 = typeof window < "u";
  var Ga = Y1 ? zc.useLayoutEffect : zc.useEffect;
  var Cv = j(Pe(), 1),
    qk = j(oe(), 1),
    mr = j(oe(), 1);
  ku();
  se();
  var bk = !1;
  function n3(e) {
    return !!this[e];
  }
  function fs() {
    if (bk) return Df();
    let e = {
        animation: ["variants", ...vn],
        exit: ["exit"],
        drag: ["drag", "dragControls"],
        focus: ["whileFocus"],
        hover: ["whileHover", "onHoverStart", "onHoverEnd"],
        tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
        pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
        inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
        layout: ["layout", "layoutId"],
      },
      t = {};
    for (let a in e) {
      let o = e[a];
      t[a] = { isEnabled: (r) => o.some(n3, r) };
    }
    return (dv(t), (bk = !0), t);
  }
  function hl(e) {
    let t = fs();
    for (let a in e) t[a] = { ...t[a], ...e[a] };
  }
  se();
  var i3 = 0,
    Gp = class extends Lt {
      constructor() {
        (super(...arguments), (this.id = i3++));
      }
      update() {
        let { presenceContext: t, animationState: a } = this.node;
        if (!t || !a) return;
        this.stop || (this.stop = t.register?.(this.id, this.node));
        let { isPresent: o, onExitComplete: r } = t;
        if (o === !this.exit) return;
        if (o) {
          if (this.exit === !0) {
            let { initial: n } = this.node.getProps();
            if (n && !Array.isArray(n)) {
              let {
                transition: i,
                transitionEnd: l,
                ...u
              } = ba(this.node, n) || {};
              for (let f in u) this.node.getValue(f)?.jump(u[f]);
            }
            ((this.node.blockInitialAnimation = !1),
              a.reset(),
              a.animateChanges());
          } else a.setActive("exit", !1);
          this.exit = void 0;
          return;
        }
        let s = (this.exit = a.setActive("exit", !0));
        r &&
          s.then(() => {
            this.exit === s && ((this.exit = !0), r(this.id));
          });
      }
      mount() {
        this.update();
      }
      unmount() {
        (this.stop?.(), (this.stop = void 0));
      }
    };
  var Ak = !1,
    wk = () => {
      Ak || ((Ak = !0), hl({ exit: { Feature: Gp } }));
    };
  var Bk = j(Pe(), 1);
  se();
  var _p = j(oe(), 1),
    cr = j(oe(), 1);
  var Tk = j(oe(), 1),
    Ta = (0, Tk.createContext)({
      transformPagePoint: (e) => e,
      isStatic: !1,
      reducedMotion: "never",
    });
  var Dk = j(oe(), 1);
  function Mk(e, t) {
    if (typeof e == "function") return e(t);
    e != null && (e.current = t);
  }
  function l3(...e) {
    return (t) => {
      let a = !1,
        o = e.map((r) => {
          let s = Mk(r, t);
          return (!a && typeof s == "function" && (a = !0), s);
        });
      if (a)
        return () => {
          for (let r = 0; r < o.length; r++) {
            let s = o[r];
            typeof s == "function" ? s() : Mk(e[r], null);
          }
        };
    };
  }
  function kk(...e) {
    return Dk.useCallback(l3(...e), e);
  }
  var Ek = (e) => {
      let { width: t, height: a } = e?.getBoundingClientRect() || {};
      return [t / e?.offsetWidth || 1, a / e?.offsetHeight || 1];
    },
    Pk = (e) => {
      let { left: t, top: a } = e.getBoundingClientRect(),
        o = e;
      for (; (o = o.parentElement || o.parentNode?.host);) {
        let { scrollLeft: n, scrollTop: i } = o;
        if (n || i) {
          let [l, u] = Ek(o);
          ((t += n * l), (a += i * u));
        }
        if (getComputedStyle(o).position === "fixed") break;
      }
      let [r, s] = Ek(e.offsetParent);
      return [t / r, a / s];
    },
    vv = class extends _p.Component {
      getSnapshotBeforeUpdate(t) {
        let a = this.props.getElement();
        if (
          sr(a) &&
          t.isPresent &&
          !this.props.isPresent &&
          this.props.pop !== !1
        ) {
          let o = a.offsetParent,
            r = (sr(o) && o.offsetWidth) || 0,
            s = (sr(o) && o.offsetHeight) || 0,
            n = getComputedStyle(a),
            i = this.props.sizeRef.current;
          ((i.height = parseFloat(n.height)),
            (i.width = parseFloat(n.width)),
            (i.top = a.offsetTop),
            (i.left = a.offsetLeft),
            (i.right = r - i.width - i.left),
            (i.bottom = s - i.height - i.top),
            (i.direction = n.direction),
            (i.point = Pk(a)));
        }
        return null;
      }
      componentDidUpdate() {}
      render() {
        return this.props.children;
      }
    };
  function Rk({
    children: e,
    isPresent: t,
    anchorX: a,
    anchorY: o,
    root: r,
    pop: s,
    popNode: n,
  }) {
    let i = (0, cr.useId)(),
      l = (0, cr.useRef)(null),
      u = (0, cr.useRef)({
        width: 0,
        height: 0,
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        direction: "ltr",
      }),
      { nonce: f } = (0, cr.useContext)(Ta),
      c = s !== !1 ? (e.props?.ref ?? e?.ref) : void 0,
      d = kk(l, c),
      m = () => l.current || n?.current?.current,
      y = (g) => {
        let {
            width: L,
            height: h,
            top: p,
            left: x,
            right: v,
            bottom: b,
            direction: T,
          } = u.current,
          C = T === "rtl",
          I =
            a === "left"
              ? C
                ? `right:${v}`
                : `left:${x}`
              : C
                ? `left:${x}`
                : `right:${v}`,
          w = o === "bottom" ? `bottom:${b}` : `top:${p}`;
        g?.insertRule(
          `[data-motion-pop-id="${i}"]{position:absolute!important;width:${L}px!important;height:${h}px!important;${I}px!important;${w}px!important}`,
        );
      };
    return (
      (0, cr.useInsertionEffect)(() => {
        let { width: g, height: L } = u.current,
          h = m();
        if (t || !h) return;
        let p = h.hasAttribute("inert"),
          x = () => {
            p || h.removeAttribute("inert");
          };
        if ((h.setAttribute("inert", ""), s === !1 || !g || !L)) return x;
        h.dataset.motionPopId = i;
        let v = h.ownerDocument,
          b = v.createElement("style");
        f && (b.nonce = f);
        let T = r ?? v.head;
        (T.appendChild(b), y(b.sheet));
        let C = 0,
          I = 0;
        return (
          Do.setup(() => {
            let [w, A] = Pk(h);
            ((C = u.current.point[0] - w), (I = u.current.point[1] - A));
          }),
          Do.read(() => {
            let { sheet: w } = b;
            if (!w || (!C && !I)) return;
            let A = u.current;
            ((A.left += C),
              (A.right -= C),
              (A.top += I),
              (A.bottom -= I),
              w.deleteRule(0),
              y(w));
          }),
          () => {
            (x(),
              h.removeAttribute("data-motion-pop-id"),
              T.contains(b) && T.removeChild(b));
          }
        );
      }, [t]),
      (0, Bk.jsx)(vv, {
        isPresent: t,
        getElement: m,
        sizeRef: u,
        pop: s,
        children: s === !1 ? e : _p.cloneElement(e, { ref: d }),
      })
    );
  }
  var Ok = ({
    children: e,
    initial: t,
    isPresent: a,
    onExitComplete: o,
    custom: r,
    presenceAffectsLayout: s,
    mode: n,
    anchorX: i,
    anchorY: l,
    root: u,
  }) => {
    wk();
    let f = ct(u3),
      c = (0, mr.useId)(),
      d = (0, mr.useRef)(),
      m = (0, mr.useRef)(a),
      y = (0, mr.useRef)(o);
    Ga(() => {
      ((m.current = a), (y.current = o));
    });
    let g = !0,
      L = (0, mr.useMemo)(
        () => (
          (g = !1),
          {
            id: c,
            initial: t,
            isPresent: a,
            custom: r,
            onExitComplete: (h) => {
              f.set(h, !0);
              for (let p of f.values()) if (!p) return;
              o && o();
            },
            register: (h, p) => (
              f.set(h, !1),
              p && p.parent?.presenceContext?.id !== c && (d.current = p),
              () => {
                (f.delete(h), !m.current && !f.size && y.current?.());
              }
            ),
          }
        ),
        [a, f, o],
      );
    return (
      s && g && (L = { ...L }),
      (0, mr.useMemo)(() => {
        f.forEach((h, p) => f.set(p, !1));
      }, [a]),
      qk.useEffect(() => {
        !a && !f.size && o && o();
      }, [a]),
      (e = (0, Cv.jsx)(Rk, {
        pop: n === "popLayout",
        isPresent: a,
        anchorX: i,
        anchorY: l,
        root: u,
        popNode: d,
        children: e,
      })),
      (0, Cv.jsx)(Wr.Provider, { value: L, children: e })
    );
  };
  function u3() {
    return new Map();
  }
  Iv();
  var Xp = j(oe(), 1),
    gl = (e) => e.key || "";
  function bv(e) {
    let t = [];
    return (
      Xp.Children.forEach(e, (a) => {
        (0, Xp.isValidElement)(a) && t.push(a);
      }),
      t
    );
  }
  var Qt = ({
    children: e,
    custom: t,
    initial: a = !0,
    onExitComplete: o,
    presenceAffectsLayout: r = !0,
    mode: s = "sync",
    propagate: n = !1,
    anchorX: i = "left",
    anchorY: l = "top",
    root: u,
  }) => {
    let [f, c] = jp(n),
      d = (0, Ma.useMemo)(() => bv(e), [e]),
      m = n && !f ? [] : d.map(gl),
      y = (0, Ma.useRef)(!0),
      g = ct(() => new Map()),
      L = (0, Ma.useRef)(new Set()),
      [h, p] = (0, Ma.useState)(d),
      [x, v] = (0, Ma.useState)(d);
    Ga(() => {
      n && !f && !x.length && c?.();
    }, [f, n, x.length, c]);
    let b = (0, Ma.useRef)();
    ((0, Ma.useEffect)(
      () => () => {
        let I = b.current;
        ((b.current = void 0), I?.());
      },
      [x],
    ),
      Ga(() => {
        y.current = !1;
        for (let I = 0; I < x.length; I++) {
          let w = gl(x[I]);
          m.includes(w)
            ? (g.delete(w), L.current.delete(w))
            : g.get(w) !== !0 && g.set(w, !1);
        }
      }, [x, m.length, m.join("-")]));
    let T = [];
    if (d !== h) {
      let I = [...d],
        w = 0;
      for (let A of x) {
        let N = m.indexOf(gl(A));
        N === -1 ? (I.splice(w++, 0, A), T.push(A)) : (w = N + T.length + 1);
      }
      return (
        T.every((A) => g.get(gl(A))) ? (I = d) : s === "wait" && (I = T),
        v(bv(I)),
        p(d),
        null
      );
    }
    let { forceRender: C } = (0, Ma.useContext)(Mi);
    return (0, Vf.jsx)(Vf.Fragment, {
      children: x.map((I) => {
        let w = gl(I),
          A = n && !f ? !1 : d === x || m.includes(w),
          N = () => {
            if (L.current.has(w)) return;
            if (g.has(w)) (L.current.add(w), g.set(w, !0));
            else return;
            let B = !0;
            (g.forEach((R) => {
              R || (B = !1);
            }),
              B && (C?.(), p([]), n && c?.(), (b.current = o)));
          };
        return (0, Vf.jsx)(
          Ok,
          {
            isPresent: A,
            initial: !y.current || a ? void 0 : !1,
            custom: t,
            presenceAffectsLayout: r,
            mode: s,
            root: u,
            onExitComplete: A ? void 0 : N,
            anchorX: i,
            anchorY: l,
            children: I,
          },
          w,
        );
      }),
    });
  };
  var Vk = j(oe(), 1),
    Uk = (0, Vk.createContext)({ strict: !1 });
  var Nk = j(Pe(), 1),
    Wp = j(oe(), 1);
  se();
  function Av({ children: e, ...t }) {
    let a = (0, Wp.useContext)(Ta);
    ((t = { ...a, ...t }),
      (t.transition = cn(t.transition, a.transition)),
      (t.isStatic = ct(() => t.isStatic)));
    let o = (0, Wp.useMemo)(
      () => t,
      [
        JSON.stringify(t.transition),
        t.transformPagePoint,
        t.reducedMotion,
        t.skipAnimations,
        t.isValidProp,
      ],
    );
    return (0, Nk.jsx)(Ta.Provider, { value: o, children: e });
  }
  var Qp = j(Pe(), 1);
  se();
  var Da = j(oe(), 1);
  Fc();
  var Fk = j(oe(), 1),
    Eo = (0, Fk.createContext)({});
  var Kp = j(oe(), 1);
  se();
  function zk(e, t) {
    if (us(e)) {
      let { initial: a, animate: o } = e;
      return {
        initial: a === !1 || dr(a) ? a : void 0,
        animate: dr(o) ? o : void 0,
      };
    }
    return e.inherit !== !1 ? t : {};
  }
  function Gk(e) {
    let { initial: t, animate: a } = zk(e, (0, Kp.useContext)(Eo));
    return (0, Kp.useMemo)(() => ({ initial: t, animate: a }), [Hk(t), Hk(a)]);
  }
  function Hk(e) {
    return Array.isArray(e) ? e.join(" ") : e;
  }
  se();
  var yl = j(oe(), 1);
  se();
  var _k = j(oe(), 1);
  function wv(e, t, a) {
    for (let o in t) !ce(t[o]) && !Ef(o, a) && (e[o] = t[o]);
  }
  function f3(e, t) {
    return (0, _k.useMemo)(() => ({ ...Of(rs, t, e).style }), [t]);
  }
  function d3(e, t) {
    let a = e.style || {},
      o = {};
    return (wv(o, a, e), Object.assign(o, f3(e, t)), o);
  }
  function jk(e, t) {
    let a = {},
      o = d3(e, t);
    return (
      e.drag &&
        e.dragListener !== !1 &&
        ((a.draggable = !1),
        (o.userSelect = o.WebkitUserSelect = o.WebkitTouchCallout = "none"),
        (o.touchAction =
          e.drag === !0 ? "none" : `pan-${e.drag === "x" ? "y" : "x"}`)),
      e.tabIndex === void 0 &&
        (e.onTap || e.onTapStart || e.whileTap) &&
        (a.tabIndex = 0),
      (a.style = o),
      a
    );
  }
  se();
  var Xk = j(oe(), 1);
  function Wk(e, t, a, o) {
    let r = (0, Xk.useMemo)(() => {
      let { attrs: s, style: n } = Of(Sv, t, e, o);
      return { ...s, style: { ...n } };
    }, [t]);
    if (e.style) {
      let s = {};
      return (wv(s, e.style, e), { ...r, style: { ...s, ...r.style } });
    }
    return r;
  }
  se();
  var c3 = new Set([
    "animate",
    "exit",
    "variants",
    "initial",
    "style",
    "values",
    "transition",
    "transformTemplate",
    "custom",
    "inherit",
    "onBeforeLayoutMeasure",
    "onAnimationStart",
    "onAnimationComplete",
    "onUpdate",
    "onDragStart",
    "onDrag",
    "onDragEnd",
    "onMeasureDragConstraints",
    "onDirectionLock",
    "onDragTransitionEnd",
    "_dragX",
    "_dragY",
    "onHoverStart",
    "onHoverEnd",
    "onViewportEnter",
    "onViewportLeave",
    "globalTapTarget",
    "tap",
    "propagate",
    "ignoreStrict",
    "viewport",
    "pinch",
  ]);
  function Uf(e) {
    return (
      e.startsWith("while") ||
      (e.startsWith("drag") && e !== "draggable") ||
      e.startsWith("layout") ||
      e.startsWith("onTap") ||
      e.startsWith("onPan") ||
      e.startsWith("onLayout") ||
      c3.has(e)
    );
  }
  function m3(e, t) {
    return e.startsWith("on") ? !Uf(e) : (t?.(e) ?? !Uf(e));
  }
  function Kk(e, t, a, o) {
    let r = {};
    for (let s in e)
      if (!(s === "values" && typeof e.values == "object") && !ce(e[s])) {
        if (s === "fx") {
          e.fx && (r.fx = "");
          continue;
        }
        (m3(s, o) ||
          (a === !0 && Uf(s)) ||
          (!t && !Uf(s)) ||
          (e.draggable && s.startsWith("onDrag"))) &&
          (r[s] = e[s]);
      }
    return r;
  }
  var Zk = [
    "animate",
    "circle",
    "defs",
    "desc",
    "ellipse",
    "g",
    "image",
    "line",
    "filter",
    "marker",
    "mask",
    "metadata",
    "path",
    "pattern",
    "polygon",
    "polyline",
    "rect",
    "stop",
    "switch",
    "symbol",
    "svg",
    "text",
    "tspan",
    "use",
    "view",
  ];
  function xl(e) {
    return typeof e != "string" || e.includes("-")
      ? !1
      : !!(Zk.indexOf(e) > -1 || /[A-Z]/u.test(e));
  }
  function Yk(e, t, a, { latestValues: o }, r, s = !1, n, i) {
    let u = ((n ?? xl(e)) ? Wk : jk)(t, o, r, e),
      f = Kk(t, typeof e == "string", s, i),
      { children: c } = t,
      d = (0, yl.useMemo)(() => (ce(c) ? c.get() : c), [c]);
    return (0, yl.createElement)(
      e,
      e !== yl.Fragment ? { ...f, ...u, ref: a, children: d } : { children: d },
    );
  }
  se();
  se();
  var Tv = j(oe(), 1);
  ku();
  function p3({ scrapeMotionValuesFromProps: e }, t, a, o) {
    let r = {};
    return { latestValues: h3(t, a, o, e, r), motionValues: r };
  }
  function h3(e, t, a, o, r) {
    let s = {},
      n = o(e, {});
    for (let m in n) s[m] = r[m] = gn(n[m]);
    let { initial: i, animate: l } = e,
      u = us(e),
      f = kf(e);
    t &&
      f &&
      !u &&
      e.inherit !== !1 &&
      (i === void 0 && (i = t.initial), l === void 0 && (l = t.animate));
    let c = a ? a.initial === !1 : !1;
    c = c || i === !1;
    let d = c ? l : i;
    if (d && typeof d != "boolean" && !fr(d)) {
      let m = Array.isArray(d) ? d : [d];
      for (let y = 0; y < m.length; y++) {
        let g = of(e, m[y]);
        if (g) {
          let { transitionEnd: L, transition: h, ...p } = g;
          for (let x in p) {
            let v = p[x];
            if (Array.isArray(v)) {
              let b = c ? v.length - 1 : 0;
              v = v[b];
            }
            v !== null &&
              (s[x] =
                x === "opacity" && v === 0 && !c && !n.opacity ? 0.001 : v);
          }
          for (let x in L) s[x] = L[x];
        }
      }
    }
    return s;
  }
  var Zp = (e) => (t, a) => {
    let o = (0, Tv.useContext)(Eo),
      r = (0, Tv.useContext)(Wr),
      s = () => p3(e, t, o, r);
    return a ? s() : ct(s);
  };
  var Qk = Zp({ scrapeMotionValuesFromProps: Cn });
  se();
  var Jk = Zp({ scrapeMotionValuesFromProps: Pf });
  function Mv(e, t, a = (o, r) => o === r) {
    if (e === t) return !0;
    let o = e?.constructor;
    if (!t || o !== t.constructor || (o !== Object && o !== Array)) return !1;
    let r = 0;
    for (let s in t) if ((r++, !a(e[s], t[s]))) return !1;
    for (let s in e) r--;
    return !r;
  }
  var $k = Symbol.for("motionComponentSymbol");
  var In = j(oe(), 1);
  function e2(e, t, a) {
    let o = (0, In.useRef)(a);
    (0, In.useInsertionEffect)(() => {
      o.current = a;
    });
    let r = (0, In.useRef)(null);
    return (0, In.useCallback)(
      (s) => {
        (s && e.onMount?.(s), t && (s ? t.mount(s) : t.unmount()));
        let n = o.current;
        if (typeof n == "function")
          if (s) {
            let i = n(s);
            typeof i == "function" && (r.current = i);
          } else r.current ? (r.current(), (r.current = null)) : n(s);
        else n && (n.current = s);
      },
      [t],
    );
  }
  se();
  var fa = j(oe(), 1);
  ku();
  Yp();
  function a2(e, t, a, o, r, s) {
    let { visualElement: n, project: i } = (0, fa.useContext)(Eo),
      l = (0, fa.useContext)(Uk),
      u = (0, fa.useContext)(Wr),
      f = (0, fa.useContext)(Ta),
      c = f.reducedMotion,
      d = f.skipAnimations,
      m = (0, fa.useRef)(null),
      y = (0, fa.useRef)(!1);
    ((o = o || l.renderer),
      !m.current &&
        o &&
        ((m.current = o(e, {
          visualState: t,
          parent: n,
          props: a,
          presenceContext: u,
          blockInitialAnimation: u ? u.initial === !1 : !1,
          reducedMotionConfig: c,
          skipAnimations: d,
          isSVG: s,
        })),
        y.current && m.current && (m.current.manuallyAnimateOnMount = !0)));
    let g = m.current,
      L = (0, fa.useContext)(Ll);
    (g &&
      r &&
      (g.type === "html" || g.type === "svg") &&
      (i?.(), r.create(g, a, L)),
      (0, fa.useInsertionEffect)(() => {
        g && g.props !== a && g.update(a, u);
      }));
    let h = a[sf],
      p = (0, fa.useRef)(
        !!h &&
          typeof window < "u" &&
          !window.MotionHandoffIsComplete?.(h) &&
          window.MotionHasOptimisedAnimation?.(h),
      );
    return (
      Ga(() => {
        !y.current ||
          !g ||
          (g.animationState?.animateChanges(), (g.enteringChildren = void 0));
      }, []),
      Ga(() => {
        ((y.current = !0),
          g &&
            ((window.MotionIsMounted = !0),
            g.updateFeatures(),
            g.scheduleRenderMicrotask(),
            p.current && g.animationState?.animateChanges()));
      }),
      (0, fa.useEffect)(() => {
        g &&
          (p.current || g.animationState?.animateChanges(),
          p.current &&
            (queueMicrotask(() => {
              window.MotionHandoffMarkAsComplete?.(h);
            }),
            (p.current = !1)),
          (g.enteringChildren = void 0));
      }),
      g
    );
  }
  function Dv(e, { forwardMotionProps: t = !1, type: a } = {}, o, r, s) {
    o && hl(o);
    let n = a ? a === "svg" : xl(e),
      i = n ? Jk : Qk;
    function l(c, d) {
      let m,
        y = y3(c);
      ct(() => !!yn.current?.sharedNodes.get(y)?.lead && c.initial) &&
        (c = { ...c, initial: !1 });
      let g = { ...(0, Da.useContext)(Ta), ...c, layoutId: y },
        { isStatic: L, isValidProp: h } = g,
        p = Gk(c),
        x = i(c, L);
      if ((L && g3(c), !L && typeof window < "u")) {
        let v = s?.(g, p),
          b = (0, Da.useRef)(void 0),
          T = L3(g);
        ((p.visualElement = a2(e, x, g, r, T.ProjectionNode, n)),
          (T.isEnabled || p.visualElement?.projection?.options.layoutId) &&
            (m = b.current || (b.current = v || T.MeasureLayout)));
      }
      return (0, Qp.jsxs)(Eo.Provider, {
        value: p,
        children: [
          m && p.visualElement
            ? (0, Qp.jsx)(m, { visualElement: p.visualElement, ...g })
            : null,
          Yk(e, c, e2(x, p.visualElement, d), x, L, t, n, h),
        ],
      });
    }
    l.displayName = `motion.${typeof e == "string" ? e : `create(${e.displayName ?? e.name ?? ""})`}`;
    let u = (0, Da.forwardRef)(l),
      f = typeof e == "string" ? (0, Da.memo)(u, x3) : u;
    return ((f[$k] = e), f);
  }
  function g3(e) {
    let [, t] = (0, Da.useReducer)((a) => a + 1, 0);
    (0, Da.useEffect)(() => {
      let a = [],
        o = () => queueMicrotask(t),
        r = (s = {}) => {
          for (let n in s) {
            let i = s[n];
            ce(i) && a.push(i.on("change", o));
          }
        };
      return (r(e), r(e.style), () => a.forEach((s) => s()));
    });
  }
  var x3 = (e, t) =>
    !t.layout && t.layoutId === void 0 && !t.drag && Mv(e, t, Mv);
  function y3({ layoutId: e }) {
    let t = (0, Da.useContext)(Mi).id;
    return t && e !== void 0 ? t + "-" + e : e;
  }
  function L3(e) {
    let { drag: t, layout: a } = fs();
    return { ...t, ...a, isEnabled: t?.isEnabled(e) || a?.isEnabled(e) };
  }
  function o2(e, t, a) {
    if (typeof Proxy > "u") return Dv;
    let o = new Map(),
      r = (n, i) => Dv(n, i, e, t, a),
      s = r;
    return new Proxy(s, {
      get: (n, i) =>
        i === "create" ? r : (o.has(i) || o.set(i, r(i)), o.get(i)),
    });
  }
  se();
  var r2 = j(oe(), 1);
  var s2 = (e, t) =>
    (t.isSVG ?? xl(e))
      ? new Rf(t)
      : new Bf(t, { allowProjection: e !== r2.Fragment });
  se();
  var Jp = class extends Lt {
    constructor(t) {
      (super(t), t.animationState || (t.animationState = Lv(t)));
    }
    updateAnimationControlsSubscription() {
      let { animate: t } = this.node.getProps();
      fr(t) && (this.unmountControls = t.subscribe(this.node));
    }
    mount() {
      this.updateAnimationControlsSubscription();
    }
    update() {
      this.node.getProps().animate !== this.node.prevProps?.animate &&
        this.updateAnimationControlsSubscription();
    }
    unmount() {
      (this.node.animationState.reset(), this.unmountControls?.());
    }
  };
  se();
  function th(e, t, a, o, r) {
    let { props: s } = e,
      n = "while" + a;
    !r &&
      e.animationState &&
      s[n] &&
      e.animationState.setActive(n, o === "Start");
    let i = s["on" + a + o];
    i && Z.postRender(() => i(t, dl(t)));
  }
  var ah = class extends Lt {
    mount() {
      let { current: t } = this.node;
      t &&
        (this.unmount = rv(
          t,
          (a, o) => (
            th(this.node, o, "Hover", "Start"),
            (r) => th(this.node, r, "Hover", "End")
          ),
        ));
    }
    unmount() {}
  };
  se();
  J();
  var oh = class extends Lt {
    onFocus() {
      let t = !1;
      try {
        t = this.node.current.matches(":focus-visible");
      } catch {
        t = !0;
      }
      !t ||
        !this.node.animationState ||
        (this.node.animationState.setActive("whileFocus", !0),
        (this.isActive = !0));
    }
    onBlur() {
      !this.isActive ||
        !this.node.animationState ||
        (this.node.animationState.setActive("whileFocus", !1),
        (this.isActive = !1));
    }
    mount() {
      this.unmount = So(
        wa(this.node.current, "focus", () => this.onFocus()),
        wa(this.node.current, "blur", () => this.onBlur()),
      );
    }
    unmount() {}
  };
  se();
  function Pv(e, t, a, o) {
    (e.current instanceof HTMLButtonElement && e.current.disabled) ||
      th(e, t, "Tap", a, o);
  }
  var rh = class extends Lt {
    constructor() {
      (super(...arguments), (this.options = {}));
    }
    mount() {
      let { current: t } = this.node;
      t &&
        (this.update(),
        (this.unmount = lv(
          t,
          (a, o) => (
            Pv(this.node, o, "Start"),
            {
              onComplete: (r, { success: s }) =>
                Pv(this.node, r, s ? "" : "Cancel"),
              onRepeat: () => Pv(this.node, o, "", !0),
            }
          ),
          this.options,
        )));
    }
    update() {
      let { options: t, node: a } = this,
        { globalTapTarget: o, propagate: r, tap: s } = a.props;
      for (let n in t) delete t[n];
      Object.assign(t, s, {
        useGlobalTarget: o,
        stopPropagation: r?.tap === !1,
      });
    }
    unmount() {}
  };
  se();
  var c2 = new WeakMap();
  function v3({ root: e, ...t }) {
    let a = e || document,
      o = c2.get(a);
    o || c2.set(a, (o = {}));
    let r = JSON.stringify(t);
    if (!o[r]) {
      let s = new WeakMap();
      o[r] = {
        handlers: s,
        observer: new IntersectionObserver(
          (n) => {
            for (let i = 0; i < n.length; i++) {
              let l = n[i],
                u = s.get(l.target);
              typeof u == "function" ? u(l) : u?.forEach((f) => f(l));
            }
          },
          { root: e, ...t },
        ),
      };
    }
    return o[r];
  }
  function C3({ observer: e, handlers: t }, a, o) {
    let r = t.get(a);
    (r
      ? (e.unobserve(a),
        typeof r == "function" ? t.set(a, new Set([r, o])) : r.add(o))
      : t.set(a, o),
      e.observe(a));
  }
  function I3({ observer: e, handlers: t }, a, o) {
    let r = t.get(a);
    if (r) {
      if (typeof r == "function") {
        if (r !== o) return;
      } else if (!r.delete(o) || r.size) return;
      (t.delete(a), e.unobserve(a));
    }
  }
  function m2(e, t, a) {
    let o = v3(t);
    return (C3(o, e, a), () => I3(o, e, a));
  }
  var b3 = { some: 0, all: 1 },
    sh = class extends Lt {
      startObserver() {
        this.stopObserver?.();
        let { viewport: t = {} } = this.node.getProps(),
          { root: a, margin: o, amount: r = "some", once: s } = t;
        if (s && this.hasEnteredView) return;
        let n = {
            root: a ? a.current : void 0,
            rootMargin: o,
            threshold: typeof r == "number" ? r : b3[r],
          },
          i = (l) => {
            let { isIntersecting: u } = l;
            if (
              !this.isInView == !u ||
              ((this.isInView = u), s && !u && this.hasEnteredView)
            )
              return;
            (u && ((this.hasEnteredView = !0), s && this.stopObserver?.()),
              this.node.animationState?.setActive("whileInView", u));
            let { onViewportEnter: f, onViewportLeave: c } =
              this.node.getProps();
            (u ? f : c)?.(l);
          };
        this.stopObserver = m2(this.node.current, n, i);
      }
      mount() {
        this.startObserver();
      }
      update() {
        if (typeof IntersectionObserver > "u") return;
        let { props: t, prevProps: a } = this.node;
        ["amount", "margin", "root"].some(A3(t, a)) && this.startObserver();
      }
      unmount() {
        (this.stopObserver?.(),
          (this.hasEnteredView = !1),
          (this.isInView = !1));
      }
    };
  function A3({ viewport: e = {} }, { viewport: t = {} } = {}) {
    return (a) => e[a] !== t[a];
  }
  var p2 = {
    inView: { Feature: sh },
    tap: { Feature: rh },
    focus: { Feature: oh },
    hover: { Feature: ah },
  };
  se();
  se();
  se();
  var Cl = j(oe(), 1);
  function bn(e) {
    let t = ct(() => wt(e)),
      { isStatic: a } = (0, Cl.useContext)(Ta);
    if (a) {
      let [, o] = (0, Cl.useState)(e);
      (0, Cl.useEffect)(() => t.on("change", o), []);
    }
    return t;
  }
  function ih(e, t) {
    let a = bn(t()),
      o = () => a.set(t());
    return (
      o(),
      Ga(() => {
        let r = () => Z.preRender(o, !1, !0),
          s = e.map((n) => n.on("change", r));
        return (
          o(),
          () => {
            (s.forEach((n) => n()), Ye(o));
          }
        );
      }),
      a
    );
  }
  se();
  var uh = j(oe(), 1);
  se();
  function lh(e) {
    ((Qi.current = []), e());
    let t = ih(Qi.current, e);
    return ((Qi.current = void 0), t);
  }
  function S2(e, t, a) {
    let { isStatic: o } = (0, uh.useContext)(Ta),
      r = () => (ce(e) ? e.get() : e);
    if (o) return lh(r);
    let s = bn(r());
    return (
      (0, uh.useInsertionEffect)(() => a(s, e, t), [s, JSON.stringify(t)]),
      s
    );
  }
  se();
  function fh(e, t = {}) {
    return S2(e, t, fv);
  }
  se();
  function Nf(e, t, a, o) {
    if (typeof e == "function") return lh(e);
    if (a !== void 0 && !Array.isArray(a) && typeof t != "function")
      return k3(e, t, a, o);
    let n = typeof t == "function" ? t : uv(t, a, o),
      i = Array.isArray(e) ? v2(e, n) : v2([e], ([u]) => n(u)),
      l = Array.isArray(e) ? void 0 : e.accelerate;
    if (
      l &&
      !l.isTransformed &&
      typeof t != "function" &&
      Array.isArray(a) &&
      o?.clamp !== !1 &&
      !o?.mixer
    ) {
      let u = o?.ease;
      i.accelerate = {
        ...l,
        times: [0, ...t, 1],
        keyframes: [a[0], ...a, a[a.length - 1]],
        isTransformed: !0,
        ...(u ? { ease: Array.isArray(u) ? [u[0], ...u] : u } : {}),
      };
    }
    return i;
  }
  function v2(e, t) {
    let a = ct(() => []);
    return ih(e, () => {
      a.length = 0;
      let o = e.length;
      for (let r = 0; r < o; r++) a[r] = e[r].get();
      return t(a);
    });
  }
  function k3(e, t, a, o) {
    let r = ct(() => Object.keys(a)),
      s = ct(() => ({}));
    for (let n of r) s[n] = Nf(e, t, a[n], o);
    return s;
  }
  se();
  var C2 = j(oe(), 1);
  function St() {
    !Ln.current && Cf();
    let [e] = (0, C2.useState)(ls.current);
    return e;
  }
  J();
  se();
  se();
  J();
  se();
  se();
  J();
  se();
  function Ff(e) {
    return typeof e == "object" && !Array.isArray(e);
  }
  function dh(e, t, a, o) {
    return e == null
      ? []
      : typeof e == "string" && Ff(t)
        ? uf(e, a, o)
        : e instanceof NodeList
          ? Array.from(e)
          : Array.isArray(e)
            ? e.filter((r) => r != null)
            : [e];
  }
  function I2(e, t, a) {
    return e * (t + 1) + a * t;
  }
  function Ov(e, t) {
    if (t.has(e)) return t.get(e);
    let [, a, o] = e.match(/^(.+?)([+-][\d.]+)$/) || [];
    return t.has(a) ? Math.max(0, t.get(a) + parseFloat(o)) : void 0;
  }
  function b2(e, t, a, o) {
    return typeof t == "number"
      ? t
      : t.startsWith("-") || t.startsWith("+")
        ? Math.max(0, e + parseFloat(t))
        : t === "<"
          ? a
          : t.startsWith("<")
            ? Math.max(0, a + parseFloat(t.slice(1)))
            : (Ov(t, o) ?? e);
  }
  se();
  J();
  function E3(e, t, a) {
    for (let o = 0; o < e.length; o++) {
      let r = e[o];
      r.at > t && r.at < a && (_a(e, r), o--);
    }
  }
  function w2(e, t, a, o, r, s) {
    let n = A2.get(e);
    if (n === void 0) {
      n = -1 / 0;
      for (let { at: i } of e) i > n && (n = i);
    }
    n > r && E3(e, r, s);
    for (let i = 0; i < t.length; i++) {
      let l = de(r, s, o[i]);
      (l > n && (n = l), e.push({ value: t[i], at: l, easing: Ou(a, i) }));
    }
    A2.set(e, n);
  }
  var A2 = new WeakMap();
  function T2(e, t, a = 0) {
    let o = t + 1 + t * a;
    for (let r = 0; r < e.length; r++) e[r] = e[r] / o;
  }
  function M2(e, t) {
    return e.at === t.at
      ? e.value === null
        ? 1
        : t.value === null
          ? -1
          : 0
      : e.at - t.at;
  }
  var B3 = "easeInOut",
    P3 = 20;
  function E2(e, { defaultTransition: t = {}, ...a } = {}, o, r, s) {
    let n = t.duration || 0.3,
      i = new Map(),
      l = new Map(),
      u = {},
      f = new Map(),
      c = 0,
      d = 0,
      m = 0,
      y = (h, p) => {
        let x = p,
          v = (b) => (typeof b == "number" ? p + b : b2(d, b, c, f));
        for (let b = 0; b < h.length; b++) {
          let T = h[b];
          if (typeof T == "string") {
            f.set(T, d);
            continue;
          } else if (!Array.isArray(T)) {
            let B = T.at === void 0 ? d : v(T.at);
            "sequence" in T
              ? ((c = d = B),
                (d = y(T.sequence, B)),
                (c = B),
                (x = Math.max(x, d)))
              : f.set(T.name, B);
            continue;
          }
          let [C, I, w = {}] = T;
          w.at !== void 0 && (d = v(w.at));
          let A = 0,
            N = (B, R, X, ee = 0, xe = 0) => {
              let E = R3(B),
                {
                  delay: V = 0,
                  times: K = $s(E),
                  type: fe = t.type || "keyframes",
                  repeat: ie,
                  repeatType: ve,
                  repeatDelay: Ve = 0,
                  ...rt
                } = R,
                { ease: Le = t.ease || "easeOut", duration: F } = R;
              X.mixer || (X.mixer = R.mixer);
              let P = typeof V == "function" ? V(ee, xe) : V,
                q = E.length,
                H = fn(fe) ? fe : r?.[fe || "keyframes"];
              if (q <= 2 && H) {
                let st = 100;
                if (q === 2 && V3(E)) {
                  let Re = E[1] - E[0];
                  st = Math.abs(Re);
                }
                let be = { ...t, ...rt };
                F !== void 0 && (be.duration = Fe(F));
                let me = Ys(be, st, H);
                ((Le = me.ease), (F = me.duration));
              }
              F ?? (F = n);
              let we = d + P;
              K.length === 1 && K[0] === 0 && (K[1] = 1);
              let Q = K.length - E.length;
              if (
                (Q > 0 && fS(K, Q),
                E.length === 1 && E.unshift(null),
                ie && typeof process < "u",
                ie && ie < P3)
              ) {
                let st = F > 0 ? Ve / F : 0;
                F = I2(F, ie, Ve);
                let be = [...E],
                  me = [...K];
                Le = Array.isArray(Le) ? [...Le] : [Le];
                let Re = [...Le],
                  Qe = ve === "reverse" || ve === "mirror",
                  nt = be,
                  ta = Re;
                Qe &&
                  ((nt = [...be].reverse()),
                  ve === "reverse" &&
                    (ta = [...Re]
                      .reverse()
                      .map((Vt) => (typeof Vt == "function" ? js(Vt) : Vt))));
                for (let Vt = 0; Vt < ie; Vt++) {
                  let Ct = Qe && Vt % 2 === 0,
                    Ut = Ct ? nt : be,
                    it = Ct ? ta : Re,
                    Je = (Vt + 1) * (1 + st);
                  (st > 0 &&
                    (E.push(E[E.length - 1]), K.push(Je), Le.push("linear")),
                    E.push(...Ut));
                  for (let tt = 0; tt < Ut.length; tt++)
                    (K.push(me[tt] + Je),
                      Le.push(tt === 0 ? "linear" : Ou(it, tt - 1)));
                }
                T2(K, ie, st);
              }
              let Ze = we + F;
              (w2(X, E, Le, K, we, Ze),
                (A = Math.max(P + F, A)),
                (m = Math.max(Ze, m)));
            };
          if (ce(C)) {
            let B = D2(C, l);
            N(I, w, k2("default", B));
          } else {
            let B = dh(C, I, o, u),
              R = B.length;
            for (let X = 0; X < R; X++) {
              ((I = I), (w = w));
              let ee = B[X],
                xe = D2(ee, l);
              for (let E in I) N(I[E], q3(w, E), k2(E, xe), X, R);
            }
          }
          ((c = d), (d += A), (x = Math.max(x, d)));
        }
        return x;
      };
    (y(e, 0), s && ((s.duration = m), (s.labels = f)));
    let { type: g, ...L } = t;
    return (
      l.forEach((h, p) => {
        for (let x in h) {
          let v = h[x];
          v.sort(M2);
          let b = [],
            T = [],
            C = [];
          for (let w = 0; w < v.length; w++) {
            let { at: A, value: N, easing: B } = v[w];
            (b.push(N), T.push(ja(0, m, A)), C.push(B || "easeOut"));
          }
          (T[0] !== 0 && (T.unshift(0), b.unshift(b[0]), C.unshift(B3)),
            T[T.length - 1] !== 1 && (T.push(1), b.push(null)),
            i.has(p) || i.set(p, { keyframes: {}, transition: {} }));
          let I = i.get(p);
          ((I.keyframes[x] = b),
            (I.transition[x] = {
              ...L,
              duration: m,
              ease: C,
              times: T,
              mixer: v.mixer || t.mixer,
              ...a,
            }));
        }
      }),
      i
    );
  }
  function D2(e, t) {
    return (!t.has(e) && t.set(e, {}), t.get(e));
  }
  function k2(e, t) {
    return (t[e] || (t[e] = []), t[e]);
  }
  function R3(e) {
    return Array.isArray(e) ? e : [e];
  }
  function q3(e, t) {
    return e && e[t] ? { ...e, ...e[t] } : { ...e };
  }
  var O3 = (e) => typeof e == "number",
    V3 = (e) => e.every(O3);
  se();
  function U3(e, t) {
    return ce(e) || typeof e == "number" || (typeof e == "string" && !Ff(t));
  }
  function ch(e, t, a, o, r) {
    let s = [];
    if (U3(e, t))
      s.push(qf(e, (Ff(t) && t.default) || t, a && (a.default || a)));
    else {
      if (e == null) return s;
      let n = dh(e, t, o),
        i = n.length,
        l = r || {};
      for (let u = 0; u < i; u++) {
        let f = n[u],
          c =
            typeof a?.delay == "function" ? { ...a, delay: a.delay(u, i) } : a;
        f instanceof Element
          ? s.push(...wS(f, t, c, void 0, l))
          : s.push(...pS(mS(f) ?? TS, f, t, c, void 0, l));
      }
      r || l.animation?.start();
    }
    return s;
  }
  function B2(e, t, a, o) {
    let r = [],
      s = e.map((u) => {
        if (Array.isArray(u) && typeof u[0] == "function") {
          let f = u[0],
            c = wt(0);
          return (
            c.on("change", f),
            u.length === 1
              ? [c, [0, 1]]
              : u.length === 2
                ? [c, [0, 1], u[1]]
                : [c, u[1], u[2]]
          );
        }
        return u;
      }),
      n = E2(s, t, a, { spring: Xt }, o),
      i = t?.reduceMotion ?? t?.defaultTransition?.reduceMotion,
      l = {};
    return (
      n.forEach(({ keyframes: u, transition: f }, c) => {
        r.push(...ch(c, u, { ...f, reduceMotion: i }, void 0, l));
      }),
      l.animation?.start(),
      r
    );
  }
  var P2 = 0;
  function Il(
    { repeat: e = 0, repeatDelay: t = 0, repeatType: a = "loop", delay: o = 0 },
    r,
    s,
    n,
  ) {
    let i = r + t,
      l = n === void 0;
    if (l) {
      let u = Math.max(0, s - o);
      ((n = i && u > 0 ? Math.min(e, Math.ceil(u / i - 1e-9) - 1) : 0),
        (s = Math.min(u - n * i, r)));
    }
    return (a !== "loop" && n % 2 && (s = r - s), [n, l ? s : o + n * i + s]);
  }
  function N3(e, t) {
    let a = [...e],
      o = typeof a[0] == "function" ? Math.max(1, a.length - 1) : 2;
    return ((a[o] = { ...a[o], at: t }), a);
  }
  var R2 = (e, t) => (t === void 0 ? e : { name: e, at: t });
  function q2(e) {
    (e.pause(), (e.time = 0), e.stop());
  }
  var zf = class e {
    constructor(t = [], a = {}, o) {
      ((this.options = a),
        (this.entries = []),
        (this.repeatIndex = 0),
        (this.prevTime = 0),
        (this.markers = []),
        (this.labels = new Map()),
        (this.totalDuration = 0),
        (this.isDirty = !1),
        (this.isDone = !1),
        (this.isRebuilding = !1),
        (this.playbackSpeed = 1),
        (this.motionScope = Yt.current),
        (this.isKilled = !1),
        (this.isWrapped = !1),
        (this.stop = () => {
          (this.flush(), this.group?.stop());
        }),
        un(),
        (this.isPaused = a.autoplay === !1),
        this.newFinished(),
        t.forEach((r) => this.add(r)),
        o
          ? ((this.isDirty = !1),
            (this.isWrapped = !0),
            (this.group = new Di(o)),
            this.watch())
          : (this.invalidate(), this.flush()));
    }
    add(t, a) {
      return (t instanceof e && t.adopt(this), this.push({ item: t, at: a }));
    }
    call(t, a) {
      return this.push({
        item: t,
        at: a,
        marker: { name: "_m" + P2++, time: 0, callback: t },
      });
    }
    addPause(t, a) {
      return this.push({
        item: a || {},
        at: t,
        marker: { name: "_m" + P2++, time: 0, callback: a, pause: !0 },
      });
    }
    move(t, a) {
      return (
        this.entries.forEach((o) => {
          o.item === t && (o.at = a);
        }),
        this.invalidate()
      );
    }
    remove(t) {
      return (
        t instanceof e && (t.parent = void 0),
        (this.entries = this.entries.filter((a) => a.item !== t)),
        this.invalidate()
      );
    }
    clear() {
      return ((this.entries = []), this.invalidate());
    }
    getLabelTime(t) {
      return (this.flush(), this.labels.get(t));
    }
    seek(t) {
      return ((this.time = this.resolve(t)), this);
    }
    playTo(t) {
      let a = this.resolve(t),
        o = this.iterationDuration,
        r = this.time,
        [s] = Il(this.options, o, r),
        n = Il(this.options, o, a, s)[1],
        i = Math.abs(this.speed);
      return (
        (this.speed = n < r ? -i : i),
        (this.stopAt = a),
        this.clock || this.invalidate(),
        this.play(),
        this
      );
    }
    reverse() {
      return ((this.speed = -this.speed), this.play(), this);
    }
    get progress() {
      return this.duration ? this.time / this.duration : 0;
    }
    set progress(t) {
      this.time = t * this.duration;
    }
    get time() {
      return this.active()?.time ?? 0;
    }
    set time(t) {
      (this.flush(),
        (this.prevTime = t),
        this.group && (this.group.time = t),
        (this.repeatIndex = this.currentRepeat()));
    }
    get speed() {
      return this.playbackSpeed;
    }
    set speed(t) {
      ((this.playbackSpeed = t), this.group && (this.group.speed = t));
    }
    get duration() {
      return (
        this.flush(),
        this.isWrapped ? this.group.duration : this.totalDuration
      );
    }
    get iterationDuration() {
      return (
        this.flush(),
        this.isWrapped ? this.group.iterationDuration : this.totalDuration
      );
    }
    get state() {
      return this.active()?.state ?? "idle";
    }
    get startTime() {
      return this.active()?.startTime ?? null;
    }
    play() {
      (this.flush(),
        (this.isPaused = !1),
        this.group?.play(),
        this.isDone && (this.newFinished(), this.watch()));
    }
    pause() {
      (this.flush(), (this.isPaused = !0), this.group?.pause());
    }
    cancel() {
      (this.flush(), this.group?.cancel());
    }
    complete() {
      (this.flush(), this.group?.complete());
    }
    attachTimeline(t) {
      return (
        PL(),
        this.flush(),
        (this.scrollTimeline = t),
        (this.detachScroll = this.group?.attachTimeline(t)),
        () => {
          ((this.scrollTimeline = void 0), this.detachScroll?.());
        }
      );
    }
    then(t, a) {
      return this.finished.then(t, a);
    }
    active() {
      return (
        this.flush(),
        this.group?.animations.length ? this.group : void 0
      );
    }
    push(t) {
      return (this.entries.push(t), this.invalidate());
    }
    invalidate() {
      return (
        this.parent
          ? this.parent.invalidate()
          : this.isDirty ||
            ((this.isDirty = !0), queueMicrotask(() => this.flush())),
        this
      );
    }
    flush() {
      this.isDirty && !this.parent && !this.isKilled && this.build();
    }
    adopt(t) {
      (this.group && (q2(this.group), (this.group = void 0)),
        (this.isDirty = !1),
        (this.parent = t));
    }
    build() {
      let t = this.isWrapped
        ? this.group.iterationDuration
        : this.totalDuration;
      ((this.isDirty = !1), (this.isWrapped = !1));
      let a = this.group,
        o = 0;
      a &&
        ((this.isRebuilding = !0),
        this.scrollTimeline
          ? (this.detachScroll?.(), a.cancel())
          : ((o = a.animations.length ? a.time : 0), q2(a)),
        (this.isRebuilding = !1));
      let {
          defaultTransition: r,
          onComplete: s,
          onUpdate: n,
          onRepeat: i,
          onReverseComplete: l,
          autoplay: u,
          scope: f,
          ...c
        } = this.options,
        d = {};
      (f?.reduceMotion !== void 0 && (d.reduceMotion = f.reduceMotion),
        f?.skipAnimations !== void 0 && (d.skipAnimations = f.skipAnimations),
        Object.assign(d, c));
      let m = new Map(),
        y = {},
        g = Yt.current;
      Yt.current = this.motionScope;
      let L;
      try {
        L = B2(this.toSequence(m), { defaultTransition: r, ...d }, f, y);
      } finally {
        Yt.current = g;
      }
      let h = y.labels,
        p = d.duration ?? y.duration,
        x = y.duration ? p / y.duration : 1;
      if (
        (h.forEach((A, N) => h.set(N, A * x)),
        (this.markers = []),
        m.forEach((A, N) => {
          ((A.time = h.get(N)),
            h.delete(N),
            (p = Math.max(p, A.time)),
            this.markers.push(A));
        }),
        this.markers.sort((A, N) => A.time - N.time),
        (this.labels = h),
        (this.totalDuration = p),
        (this.clock = this.clockAnimation = void 0),
        this.markers.length || this.stopAt !== void 0 || n || i)
      ) {
        let A = (this.clock = wt(0));
        (A.on("change", (N) => A === this.clock && this.onClock(N)),
          L.unshift(
            (this.clockAnimation = qf(A, [0, p], {
              ...d,
              duration: p,
              ease: "linear",
            })),
          ));
      }
      let v = (this.group = new Di(L)),
        { delay: b = 0, repeat: T = 0, repeatDelay: C = 0 } = this.options,
        [I, w] = Il(this.options, t, o);
      (o > b && (o = Il(this.options, p, Math.min(w, p), I)[1]),
        this.isDone && o < b + (T + 1) * (p + C) - C && this.newFinished(),
        this.scrollTimeline
          ? (this.detachScroll = v.attachTimeline(this.scrollTimeline))
          : ((v.speed = this.playbackSpeed),
            this.isPaused && v.pause(),
            o && (v.time = o)),
        (this.repeatIndex = this.currentRepeat()),
        (this.prevTime = o || -1),
        this.watch());
    }
    toSequence(t) {
      return this.entries.map(({ item: a, at: o, marker: r }) =>
        r
          ? (t.set(r.name, r), R2(r.name, o))
          : a instanceof e
            ? { sequence: a.toSequence(t), at: o }
            : typeof a == "string"
              ? R2(a, o)
              : o === void 0
                ? a
                : Array.isArray(a)
                  ? N3(a, o)
                  : { ...a, at: o },
      );
    }
    resolve(t) {
      return (
        this.flush(),
        typeof t == "number" ? t : (Ov(t, this.labels) ?? this.time)
      );
    }
    currentRepeat() {
      return Il(
        this.options,
        this.totalDuration,
        this.clockAnimation?.time ?? 0,
      )[0];
    }
    onClock(t) {
      let a = this.prevTime;
      if (((this.prevTime = t), this.isRebuilding)) return;
      let { onUpdate: o, onRepeat: r, repeatType: s = "loop" } = this.options;
      o?.(t);
      let n = this.currentRepeat(),
        i = n > this.repeatIndex ? 1 : -1;
      for (; n !== this.repeatIndex;) {
        let l = this.speed > 0 == (s === "loop" || !(this.repeatIndex % 2)),
          u = l ? this.totalDuration : 0;
        if (this.cross(a, u)) return;
        ((this.repeatIndex += i),
          r?.(),
          (a = s === "loop" ? (l ? -1 : 1 / 0) : u));
      }
      this.cross(a, t);
    }
    cross(t, a) {
      if (t === a) return;
      let o = a > t,
        r = (n) => (o ? n > t && n <= a : n < t && n >= a);
      this.stopAt !== void 0 && r(this.stopAt) && (a = this.stopAt);
      let s = o ? this.markers : [...this.markers].reverse();
      for (let n of s)
        if (r(n.time) && (n.callback?.(o ? 1 : -1), n.pause))
          return this.pauseAt(n.time);
      if (this.stopAt !== void 0 && r(this.stopAt))
        return (this.pauseAt(this.stopAt), (this.stopAt = void 0), !0);
    }
    pauseAt(t) {
      return (
        this.pause(),
        (this.time = Il(
          this.options,
          this.totalDuration,
          t,
          this.repeatIndex,
        )[1]),
        !0
      );
    }
    watch() {
      let t = this.group;
      t.finished.then(() => {
        if (t !== this.group || this.isDone) return;
        this.isDone = !0;
        let { onComplete: a, onReverseComplete: o } = this.options,
          r = (this.speed < 0 && o) || a,
          s = this.resolveFinished;
        (r?.(), s());
      });
    }
    newFinished() {
      ((this.isDone = !1),
        (this.finished = new Promise((o) => {
          this.resolveFinished = o;
        })));
      let { scope: t } = this.options,
        a = this.motionScope?.add(() => {
          ((this.isKilled = !0), this.stop());
        });
      (t?.animations.push(this),
        this.finished.then(() => {
          (a?.(), t && _a(t.animations, this));
        }));
    }
  };
  function F3(e) {
    return Array.isArray(e) && e.some((t) => Array.isArray(t) || t?.sequence);
  }
  function O2(e = {}) {
    let { scope: t, reduceMotion: a, skipAnimations: o } = e;
    function r(s, n, i) {
      let l = Yt.current?.transition,
        u = {};
      (a !== void 0 && (u.reduceMotion = a),
        o !== void 0 && (u.skipAnimations = o));
      let f;
      if (F3(s)) {
        let c = { ...u, ...n, scope: t };
        (l && (c.defaultTransition = { ...l, ...c.defaultTransition }),
          (c.reduceMotion =
            n?.reduceMotion ?? c.defaultTransition?.reduceMotion ?? a),
          (f = new zf(s, c)));
      } else {
        let { onComplete: c, ...d } = i || {},
          m = { ...u, ...l, ...d },
          { onUpdate: y } = d,
          g =
            typeof s == "number" ||
            (typeof s == "string" && (typeof n == "string" || Array.isArray(n)))
              ? [
                  y || (() => {}),
                  Array.isArray(n) ? n : [s, n],
                  { ...m, onUpdate: void 0 },
                ]
              : [s, n, m];
        f = new zf([g], { ...u, onComplete: c, scope: t }, ch(s, n, m, t));
      }
      return f;
    }
    return r;
  }
  var Vv = Object.assign(O2(), { addEffect: cS, removeEffect: $m });
  var mh = class {
      constructor() {
        this.componentControls = new Set();
      }
      subscribe(t) {
        return (
          this.componentControls.add(t),
          () => this.componentControls.delete(t)
        );
      }
      start(t, a) {
        this.componentControls.forEach((o) => {
          o.start(t.nativeEvent || t, a);
        });
      }
      cancel() {
        this.componentControls.forEach((t) => {
          t.cancel();
        });
      }
      stop() {
        this.componentControls.forEach((t) => {
          t.stop();
        });
      }
    },
    z3 = () => new mh();
  function Uv() {
    return ct(z3);
  }
  var V2 = j(Pe(), 1);
  se();
  var Hf = j(oe(), 1);
  Iv();
  Fc();
  Yp();
  var hh = new WeakMap(),
    ph = () => Df().layout?.Lifecycle?.prototype,
    Nv = class extends Hf.Component {
      componentDidMount() {
        (hh.set(this.props.visualElement, this), this.attach(), this.release());
      }
      attach() {
        ph()?.attach.call(this);
      }
      getSnapshotBeforeUpdate(t) {
        return ph()?.getSnapshotBeforeUpdate.call(this, t) || null;
      }
      componentDidUpdate() {
        (ph()?.componentDidUpdate.call(this), this.release());
      }
      release() {
        this.node ||
          this.props.isPresent ||
          queueMicrotask(() => this.safeToRemove());
      }
      componentWillUnmount() {
        (hh.delete(this.props.visualElement),
          ph()?.componentWillUnmount.call(this));
      }
      safeToRemove() {
        this.props.safeToRemove?.();
      }
      render() {
        return null;
      }
    };
  function gh(e) {
    let [t, a] = jp(),
      o = (0, Hf.useContext)(Mi);
    return (0, V2.jsx)(Nv, {
      ...e,
      layoutGroup: o,
      switchLayoutGroup: (0, Hf.useContext)(Ll),
      isPresent: t,
      safeToRemove: a,
    });
  }
  J();
  var Fv = j(oe(), 1);
  Yp();
  var U2 = new WeakMap(),
    xh = new Set();
  function zv(e, t, a) {
    let { projection: o } = e || {};
    if (!e || (o && !o.isMeasureOnly)) return;
    zv(e.parent, t, a);
    let { current: r } = e;
    ((e.current = a ? null : r),
      t.create(e, e.props, U2.get(e)?.promotion),
      (e.current = r),
      e.projection !== o && (a ? a.push(e) : N2(e)));
  }
  var N2 = (e) => {
      (e.current && e.projection.mount(e.current), hh.get(e)?.attach());
    },
    yh = (e, t) => {
      let { visualElement: a } = e.context,
        { layout: o, drag: r } = fs(),
        s = o?.ProjectionNode || r?.ProjectionNode;
      (a && U2.set(a, e), s && zv(a, s, t));
    },
    F2 = (e) => {
      let t = fs(),
        a = [];
      for (let o of xh) yh(o, a);
      a.forEach(N2);
      for (let { context: o } of xh) {
        let r = o.visualElement;
        r.current &&
          e.some((s) => t[s]?.isEnabled(r.props)) &&
          r.updateFeatures();
      }
    },
    H3 = () => {
      let e = { mount: () => (xh.add(e), yh(e), () => xh.delete(e)) };
      return e;
    },
    G3 = 5e3,
    _3 = (e, t) => {
      let a = e[t];
      if (a.promise) return a.promise;
      let o = a.whileLoading?.();
      return (
        (a.promise = a.load().then(
          (r) => {
            (hl(r), (a.isLoaded = !0));
          },
          (r) => {
            throw (
              (a.promise = void 0),
              (a.failedAt = Date.now()),
              gy(!1, `${t} failed to load. A page reload may be needed: ${r}`),
              r
            );
          },
        )),
        a.promise.then(() => F2(a.keys), Oe).finally(o),
        a.promise
      );
    };
  function z2(e, t, a) {
    let o = ct(H3),
      r = (0, Fv.useContext)(Eo);
    ((o.promotion = (0, Fv.useContext)(Ll)),
      t.visualElement || (t.visualElement = o.context?.visualElement),
      (o.context = t),
      t.project || (t.project = () => yh(o)),
      Ga(o.mount, []));
    let s = fs();
    for (let i in a) {
      let l = a[i],
        u = s[l.keys[0]];
      if (u.Feature || u.ProjectionNode) {
        l.isLoaded || ((l.isLoaded = !0), queueMicrotask(() => F2(l.keys)));
        continue;
      }
      l.promise ||
        l.failedAt > Date.now() - G3 ||
        !l.keys.some((f) => s[f]?.isEnabled(e)) ||
        _3(a, i).catch(Oe);
    }
    let n = s.layout?.ProjectionNode || s.drag?.ProjectionNode;
    return (r.project ? r.project() : n && zv(r.visualElement, n), yh(o), gh);
  }
  kv();
  var _2 = {
    layout: {
      keys: ["layout"],
      load: () =>
        Promise.resolve()
          .then(() => (G2(), H2))
          .then((e) => e.layout),
    },
    drag: {
      keys: ["drag", "pan"],
      whileLoading: l2,
      load: () =>
        Promise.resolve()
          .then(() => (L2(), y2))
          .then((e) => e.dragMeasure),
    },
  };
  var ge = o2(
    Object.assign(
      { animation: { Feature: Jp }, layout: { MeasureLayout: gh } },
      p2,
    ),
    s2,
    (e, t) => z2(e, t, _2),
  );
  var Lh = j(oe(), 1);
  var j2 = (e) =>
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(e)
      ? e
      : (e.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g) ?? [])
          .join("-")
          .toLowerCase();
  function X2(e, t, a = []) {
    if (t == null)
      throw new Error("[lucide]: iconNode is required when icon name is used");
    return {
      name: j2(e),
      size: 24,
      node: t,
      ...(a.length > 0 ? { aliases: a } : {}),
    };
  }
  var W2 = (e) => {
    let t = "",
      a = !1;
    for (let o of e) {
      if (o === "-" || o === "_" || o <= " ") {
        a = t.length > 0;
        continue;
      }
      (t.length === 0 ? (t += o.toLowerCase()) : (t += a ? o.toUpperCase() : o),
        (a = !1));
    }
    return t;
  };
  var K2 = (e) => {
    let t = W2(e);
    return t.charAt(0).toUpperCase() + t.slice(1);
  };
  var _f = j(oe(), 1);
  var Gf = (...e) => {
    let t = new Set();
    for (let a of e)
      if (typeof a == "string") for (let o of a.split(/\s+/)) o && t.add(o);
    return [...t].join(" ");
  };
  var An = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": 2,
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
  };
  function Hv(e) {
    return e != null;
  }
  function Z2(e, t = {}) {
    let a = t.attributeNames ?? {},
      o = (d) => a[d] ?? d,
      r = e.size ?? e.width ?? An.width,
      s = e.size ?? e.height ?? An.height,
      n =
        e.aliases
          ?.filter((d) => typeof d == "string" && d.trim() !== "")
          .map((d) => `lucide-${d}`) ?? [],
      i = [...(e.name ? [`lucide-${e.name}`] : []), ...n],
      l = t.className?.split(" ").filter(Boolean) ?? [],
      u = t.includeDefaultClasses === !1 ? Gf(...l) : Gf("lucide", ...i, ...l),
      f = t.strokeWidth ?? An["stroke-width"];
    if (t.absoluteStrokeWidth) {
      let d =
        (Number(f) * Number(e.size ?? e.width ?? An.width)) /
        Number(t.size ?? t.width ?? An.width);
      Number.isFinite(d) && (f = d);
    }
    return [
      "svg",
      {
        ...Object.entries(An).reduce((d, [m, y]) => ((d[o(m)] = y), d), {}),
        ...("color" in t && t.color && { [o("stroke")]: t.color }),
        ...("size" in t &&
          Hv(t.size) && { [o("width")]: t.size, [o("height")]: t.size }),
        ...("width" in t && Hv(t.width) && { [o("width")]: t.width }),
        ...("height" in t && Hv(t.height) && { [o("height")]: t.height }),
        [o("stroke-width")]: f,
        ...(u && { [o("class")]: u }),
        [o("viewBox")]: `0 0 ${r} ${s}`,
        ...(t.hasA11yProp === !1 ? { [o("aria-hidden")]: "true" } : {}),
        ...("attributes" in t && t.attributes),
      },
      e.node.map((d) => {
        let [m, y, g] = d,
          L = t.nonScalingStroke
            ? { [o("vector-effect")]: "non-scaling-stroke", ...y }
            : y;
        return g ? [m, L, g] : [m, L];
      }),
    ];
  }
  function Y2(e, t = {}) {
    return Z2(e, {
      ...t,
      attributeNames: {
        ...t.attributeNames,
        class: "className",
        "stroke-width": "strokeWidth",
        "stroke-linecap": "strokeLinecap",
        "stroke-linejoin": "strokeLinejoin",
        "vector-effect": "vectorEffect",
      },
    });
  }
  var Q2 = (e) => {
    if (e == null || typeof e != "object") return !1;
    for (let t in e)
      if (
        Object.prototype.hasOwnProperty.call(e, t) &&
        (t.startsWith("aria-") || t === "role" || t === "title") &&
        e[t] != null
      )
        return !0;
    return !1;
  };
  var bl = j(oe(), 1),
    W3 = (0, bl.createContext)({});
  var J2 = () => (0, bl.useContext)(W3);
  /**
   * @license lucide-react v1.96.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */ var $2 = (0, _f.forwardRef)(
    (
      {
        color: e,
        size: t,
        width: a,
        height: o,
        strokeWidth: r,
        absoluteStrokeWidth: s,
        nonScalingStroke: n,
        className: i = "",
        children: l,
        iconNode: u = [],
        icon: f = { node: u, aliases: [], size: 24 },
        ...c
      },
      d,
    ) => {
      let {
          size: m = 24,
          strokeWidth: y = 2,
          absoluteStrokeWidth: g = !1,
          nonScalingStroke: L = !1,
          color: h = "currentColor",
          className: p = "",
        } = J2() ?? {},
        x = Q2(c),
        [v, b, T = []] = Y2(f, {
          color: e ?? h,
          width: a ?? t ?? m,
          height: o ?? t ?? m,
          strokeWidth: r ?? y,
          absoluteStrokeWidth: s ?? g,
          nonScalingStroke: n ?? L,
          className: Gf(p, i),
          hasA11yProp: x,
          attributes: c,
        });
      return (0, _f.createElement)(v, { ref: d, ...b }, [
        ...T.map(([C, I]) => (0, _f.createElement)(C, I)),
        ...(Array.isArray(l) ? l : [l]),
      ]);
    },
  );
  function W(e, t = [], a = []) {
    let o = typeof e == "string" ? X2(e, t, a) : e,
      r = (0, Lh.forwardRef)(({ className: s, ...n }, i) =>
        (0, Lh.createElement)($2, { ref: i, icon: o, className: s, ...n }),
      );
    return (o.name && (r.displayName = K2(o.name)), r);
  }
  var eE = {
    name: "arrow-down",
    size: 24,
    node: [
      ["path", { d: "M12 5v14", key: "s699le" }],
      ["path", { d: "m19 12-7 7-7-7", key: "1idqje" }],
    ],
  };
  eE.node;
  var jf = W(eE);
  var tE = {
    name: "arrow-left",
    size: 24,
    node: [
      ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
      ["path", { d: "M19 12H5", key: "x3x0zl" }],
    ],
  };
  tE.node;
  var wn = W(tE);
  var aE = {
    name: "arrow-right",
    size: 24,
    node: [
      ["path", { d: "M5 12h14", key: "1ays0h" }],
      ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }],
    ],
  };
  aE.node;
  var Tn = W(aE);
  var oE = {
    name: "arrow-up-right",
    size: 24,
    node: [
      ["path", { d: "M7 7h10v10", key: "1tivn9" }],
      ["path", { d: "M7 17 17 7", key: "1vkiza" }],
    ],
  };
  oE.node;
  var Xf = W(oE);
  var rE = {
    name: "arrow-up",
    size: 24,
    node: [
      ["path", { d: "m5 12 7-7 7 7", key: "hav0vg" }],
      ["path", { d: "M12 19V5", key: "x0mq9r" }],
    ],
  };
  rE.node;
  var Wf = W(rE);
  var sE = {
    name: "book-open",
    size: 24,
    node: [
      ["path", { d: "M12 5v16", key: "1f6ucr" }],
      [
        "path",
        {
          d: "M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z",
          key: "1hjely",
        },
      ],
    ],
  };
  sE.node;
  var Kf = W(sE);
  var nE = {
    name: "bookmark",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z",
          key: "oz39mx",
        },
      ],
    ],
  };
  nE.node;
  var Mn = W(nE);
  var iE = {
    name: "check",
    size: 24,
    node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]],
  };
  iE.node;
  var cs = W(iE);
  var lE = {
    name: "chevron-down",
    size: 24,
    node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]],
  };
  lE.node;
  var ms = W(lE);
  var uE = {
    name: "chevron-left",
    size: 24,
    node: [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]],
  };
  uE.node;
  var Dn = W(uE);
  var fE = {
    name: "chevron-right",
    size: 24,
    node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]],
  };
  fE.node;
  var qt = W(fE);
  var dE = {
    name: "chevron-up",
    size: 24,
    node: [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]],
  };
  dE.node;
  var Zf = W(dE);
  var cE = {
    name: "copy",
    size: 24,
    node: [
      [
        "rect",
        {
          width: "14",
          height: "14",
          x: "8",
          y: "8",
          rx: "2",
          ry: "2",
          key: "17jyea",
        },
      ],
      [
        "path",
        {
          d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",
          key: "zix9uf",
        },
      ],
    ],
  };
  cE.node;
  var Yf = W(cE);
  var mE = {
    name: "download",
    size: 24,
    node: [
      ["path", { d: "M12 15V3", key: "m9g1x1" }],
      [
        "path",
        { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" },
      ],
      ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }],
    ],
  };
  mE.node;
  var Qf = W(mE);
  var pE = {
    name: "eye-off",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49",
          key: "sschsj",
        },
      ],
      ["path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242", key: "151rxh" }],
      [
        "path",
        {
          d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
          key: "13bj9a",
        },
      ],
      ["path", { d: "m2 2 20 20", key: "1ooewy" }],
    ],
  };
  pE.node;
  var Al = W(pE);
  var hE = {
    name: "eye",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
          key: "1nclc0",
        },
      ],
      ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }],
    ],
  };
  hE.node;
  var Jf = W(hE);
  var gE = {
    name: "flask-conical",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2",
          key: "18mbvz",
        },
      ],
      ["path", { d: "M6.453 15h11.094", key: "3shlmq" }],
      ["path", { d: "M8.5 2h7", key: "csnxdl" }],
    ],
  };
  gE.node;
  var ps = W(gE);
  var xE = {
    name: "layout-grid",
    size: 24,
    node: [
      [
        "rect",
        { width: "7", height: "7", x: "3", y: "3", rx: "1", key: "1g98yp" },
      ],
      [
        "rect",
        { width: "7", height: "7", x: "14", y: "3", rx: "1", key: "6d4xhi" },
      ],
      [
        "rect",
        { width: "7", height: "7", x: "14", y: "14", rx: "1", key: "nxv5o0" },
      ],
      [
        "rect",
        { width: "7", height: "7", x: "3", y: "14", rx: "1", key: "1bb6yr" },
      ],
    ],
  };
  xE.node;
  var $f = W(xE);
  var yE = {
    name: "loader-circle",
    size: 24,
    node: [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]],
    aliases: ["loader-2"],
  };
  yE.node;
  var hs = W(yE);
  var LE = {
    name: "list",
    size: 24,
    node: [
      ["path", { d: "M3 5h.01", key: "18ugdj" }],
      ["path", { d: "M3 12h.01", key: "nlz23k" }],
      ["path", { d: "M3 19h.01", key: "noohij" }],
      ["path", { d: "M8 5h13", key: "1pao27" }],
      ["path", { d: "M8 12h13", key: "1za7za" }],
      ["path", { d: "M8 19h13", key: "m83p4d" }],
    ],
  };
  LE.node;
  var kn = W(LE);
  var SE = {
    name: "lock-keyhole-open",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "16", r: "1", key: "1au0dj" }],
      [
        "rect",
        { width: "18", height: "12", x: "3", y: "10", rx: "2", key: "l0tzu3" },
      ],
      ["path", { d: "M7 10V7a5 5 0 0 1 9.33-2.5", key: "car5b7" }],
    ],
    aliases: ["unlock-keyhole"],
  };
  SE.node;
  var pr = W(SE);
  var vE = {
    name: "lock-keyhole",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "16", r: "1", key: "1au0dj" }],
      [
        "rect",
        { x: "3", y: "10", width: "18", height: "12", rx: "2", key: "6s8ecr" },
      ],
      ["path", { d: "M7 10V7a5 5 0 0 1 10 0v3", key: "1pqi11" }],
    ],
  };
  vE.node;
  var gs = W(vE);
  var CE = {
    name: "menu",
    size: 24,
    node: [
      ["path", { d: "M4 5h16", key: "1tepv9" }],
      ["path", { d: "M4 12h16", key: "1lakjw" }],
      ["path", { d: "M4 19h16", key: "1djgab" }],
    ],
  };
  CE.node;
  var ed = W(CE);
  var IE = {
    name: "moon",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",
          key: "kfwtm",
        },
      ],
    ],
  };
  IE.node;
  var td = W(IE);
  var bE = {
    name: "pencil",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
          key: "1a8usu",
        },
      ],
      ["path", { d: "m15 5 4 4", key: "1mk7zo" }],
    ],
  };
  bE.node;
  var En = W(bE);
  var AE = {
    name: "plus",
    size: 24,
    node: [
      ["path", { d: "M5 12h14", key: "1ays0h" }],
      ["path", { d: "M12 5v14", key: "s699le" }],
    ],
  };
  AE.node;
  var ad = W(AE);
  var wE = {
    name: "rotate-ccw-clock",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",
          key: "1357e3",
        },
      ],
      ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
      ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }],
    ],
    aliases: ["history"],
  };
  wE.node;
  var xs = W(wE);
  var TE = {
    name: "share-2",
    size: 24,
    node: [
      ["circle", { cx: "18", cy: "5", r: "3", key: "gq8acd" }],
      ["circle", { cx: "6", cy: "12", r: "3", key: "w7nqdw" }],
      ["circle", { cx: "18", cy: "19", r: "3", key: "1xt0gg" }],
      [
        "line",
        { x1: "8.59", x2: "15.42", y1: "13.51", y2: "17.49", key: "47mynk" },
      ],
      [
        "line",
        { x1: "15.41", x2: "8.59", y1: "6.51", y2: "10.49", key: "1n3mei" },
      ],
    ],
  };
  TE.node;
  var Bn = W(TE);
  var ME = {
    name: "sun",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "4", key: "4exip2" }],
      ["path", { d: "M12 2v2", key: "tus03m" }],
      ["path", { d: "M12 20v2", key: "1lh1kg" }],
      ["path", { d: "m4.93 4.93 1.41 1.41", key: "149t6j" }],
      ["path", { d: "m17.66 17.66 1.41 1.41", key: "ptbguv" }],
      ["path", { d: "M2 12h2", key: "1t8f8n" }],
      ["path", { d: "M20 12h2", key: "1q8mjw" }],
      ["path", { d: "m6.34 17.66-1.41 1.41", key: "1m8zz5" }],
      ["path", { d: "m19.07 4.93-1.41 1.41", key: "1shlcs" }],
    ],
  };
  ME.node;
  var od = W(ME);
  var DE = {
    name: "x",
    size: 24,
    node: [
      ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
      ["path", { d: "m6 6 12 12", key: "d8bk6v" }],
    ],
  };
  DE.node;
  var hr = W(DE);
  var $t = j(oe());
  var wl = ["100L", "200L", "300L", "400L"],
    Pn = {
      IRM: "Information Resources Management",
      ACC: "Accounting",
      BUS: "Business Administration",
      CSC: "Computer Science",
      ECO: "Economics",
      MAC: "Mass Communication",
    },
    ys = 1e3,
    Ls = (e) => `\u20A6${e.toLocaleString("en-US")}`,
    K3 = {
      IRM: [
        ["management", "projects", "information"],
        ["computing", "data", "communication"],
        ["research", "markets", "accounting"],
        ["statistics", "projects", "data"],
      ],
      ACC: [
        ["accounting", "economics", "management"],
        ["statistics", "data", "computing"],
        ["projects", "markets", "accounting"],
        ["research", "statistics", "management"],
      ],
      BUS: [
        ["management", "economics", "communication"],
        ["markets", "accounting", "statistics"],
        ["projects", "information", "data"],
        ["research", "markets", "management"],
      ],
      CSC: [
        ["computing", "programming", "statistics"],
        ["data", "information", "programming"],
        ["projects", "data", "communication"],
        ["research", "projects", "statistics"],
      ],
      ECO: [
        ["economics", "statistics", "accounting"],
        ["markets", "management", "data"],
        ["statistics", "research", "economics"],
        ["projects", "research", "markets"],
      ],
      MAC: [
        ["communication", "writing", "computing"],
        ["markets", "information", "writing"],
        ["statistics", "research", "communication"],
        ["projects", "markets", "research"],
      ],
    };

  function rd(catalogue, dept, level) {
    return catalogue.filter(c => c.dept === dept && c.level === level);
  }
  function sd(catalogue, slug) { return catalogue.find(c => c.slug === slug); }
  function questionParts(question) {
    if (question?.parts?.some(part => part.answerShared)) return undefined;
    return question?.parts || (question?.second
      ? [{ ...question, label: "a" }, { ...question.second, label: "b" }]
      : undefined);
  }
  function Tt(course, number = 1, part = 0) {
    const parts = questionParts(course.questions[number - 1]);
    const index = part === true ? 1 : Number(part) || 0;
    return `${course.slug}/${number}${parts?.[index]?.label || ""}`;
  }
  function Mt(catalogue, id) {
    if (!id) return;
    const [slug, part] = id.split("/");
    const match = /^(\d+)([a-z]*)$/i.exec(part || "");
    if (!match) return;
    const course = sd(catalogue, slug);
    const number = Number(match[1]);
    const question = course?.questions[number - 1];
    if (!question) return;
    const parts = questionParts(question);
    const index = match[2] && parts ? parts.findIndex(p => p.label === match[2].toLowerCase()) : 0;
    if (index === undefined || index < 0) return;
    const canonical = Tt(course, number, index);
    const next = parts && index + 1 < parts.length ? Tt(course, number, index + 1)
      : number < course.questions.length ? Tt(course, number + 1) : undefined;
    return { ...(parts?.[index] || question), course, number, label: canonical.split("/")[1],
      id: canonical, isFree: number === 1 && index === 0, next };
  }
  var Bo = j(oe());
  var U = j(Pe()),
    kE = "M0-25C3-8 5-4 21 0 5 3 4 6 0 25-3 7-5 4-21 0-5-3-3-7 0-25Z";
  function EE() {
    let e = St(),
      t = fh(0, { stiffness: 155, damping: 21 }),
      a = fh(0, { stiffness: 155, damping: 21 });
    function o(r) {
      if (e || r.pointerType !== "mouse") return;
      let s = r.currentTarget.getBoundingClientRect();
      (t.set(-18 + (22 * (r.clientX - s.left)) / s.width),
        a.set(-24 + (30 * (r.clientY - s.top)) / s.height));
    }
    return (0, U.jsx)("div", {
      className: "student-scene",
      "aria-hidden": "true",
      onPointerMove: o,
      onPointerLeave: () => {
        (t.set(0), a.set(0));
      },
      children: (0, U.jsxs)("svg", {
        viewBox: "50 112 1154 1055",
        fill: "var(--ink)",
        children: [
          (0, U.jsxs)(ge.g, {
            style: { x: t, y: a },
            children: [
              (0, U.jsx)("ellipse", {
                className: "blink",
                cx: "638",
                cy: "453",
                rx: "15.8",
                ry: "25.5",
              }),
              (0, U.jsx)("ellipse", {
                className: "blink",
                cx: "770",
                cy: "441",
                rx: "13.6",
                ry: "24.5",
              }),
            ],
          }),
          (0, U.jsxs)("g", {
            fill: "var(--blue)",
            stroke: "var(--blue)",
            strokeWidth: "4.5",
            strokeLinejoin: "round",
            children: [
              (0, U.jsx)("g", {
                transform: "translate(978 320) rotate(5) scale(1.06)",
                children: (0, U.jsx)("path", { className: "twinkle", d: kE }),
              }),
              (0, U.jsx)("g", {
                transform: "translate(1030 397) rotate(-2) scale(.94)",
                children: (0, U.jsx)("path", {
                  className: "twinkle late",
                  d: kE,
                }),
              }),
            ],
          }),
        ],
      }),
    });
  }
  function BE() {
    return (0, U.jsx)("div", {
      className: "desk-scene",
      "aria-hidden": "true",
      children: (0, U.jsxs)("svg", {
        viewBox: "15 42 1230 1140",
        fill: "none",
        stroke: "var(--ink)",
        strokeWidth: "6",
        strokeLinecap: "round",
        children: [
          (0, U.jsx)("g", {
            className: "lamp-glow",
            children: (0, U.jsx)("path", {
              d: "M465 368l-52 36m108-1-32 60m92-33 6 58",
            }),
          }),
          (0, U.jsxs)("g", {
            className: "steam",
            strokeWidth: "4.5",
            children: [
              (0, U.jsx)("path", { d: "M1073 872q12-14-2-30t9-42" }),
              (0, U.jsx)("path", { d: "M1095 866q13-19 1-38t3-38q5-12-5-24" }),
              (0, U.jsx)("path", { d: "M1120 871q8-12 0-26t4-27q5-9 0-16" }),
            ],
          }),
        ],
      }),
    });
  }
  function Gv() {
    return (0, U.jsxs)("svg", {
      viewBox: "0 0 25 32",
      fill: "currentColor",
      width: "25",
      height: "32",
      "aria-hidden": "true",
      children: [
        (0, U.jsx)("path", {
          fill: "none",
          stroke: "currentColor",
          strokeWidth: "1.05",
          strokeLinecap: "round",
          d: "M9.6 5.6C2.5 18 12 27 22 29.8",
        }),
        (0, U.jsx)("path", {
          d: "M8.5 8.8Q7 3.9 13.1.8q.1 5.6-4.6 8M6.9 14C2 12.7 2.5 7.7 2.2 6.6q4.6 2.1 4.7 7.4M7 15Q7 9.8 12.4 8q-.5 5-5.4 7m1.6 5q-6.4 0-8-6.2Q7 14.2 8.6 20m.1-.1q-1.3-4.1 4-7.2.9 4.6-4 7.2m3.9 4.9Q6 26.4 3 20.7q7-1.4 9.6 4.1m0-.6q-2.5-5.8 2-9.2 1.4 5.2-2 9.2m5.1 4q-5.8 4.1-10.3-.9 5.3-2.4 10.3.9m.3-.6q-4.5-4.3-.7-9 3.5 3.9.7 9",
        }),
      ],
    });
  }
  function PE() {
    return (0, U.jsxs)("svg", {
      className: "ink-line",
      viewBox: "0 0 382 27",
      preserveAspectRatio: "none",
      fill: "none",
      "aria-hidden": "true",
      children: [
        (0, U.jsx)("path", {
          pathLength: 1,
          d: "M3 21Q72 4 200 3.8C273 3 367 9.5 378 15.4",
          stroke: "currentColor",
          strokeLinecap: "round",
          strokeWidth: "4",
        }),
        (0, U.jsx)("path", {
          pathLength: 1,
          d: "M7 21C110 4 247 4 339 12.5",
          stroke: "currentColor",
          strokeLinecap: "round",
          strokeWidth: "2.6",
        }),
      ],
    });
  }
  function RE() {
    return (0, U.jsxs)("svg", {
      className: "paper-plane",
      viewBox: "0 0 246 126",
      fill: "none",
      stroke: "currentColor",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      children: [
        (0, U.jsx)("path", {
          className: "plane-trail",
          strokeWidth: "1.9",
          strokeDasharray: "5.2 7",
          d: "M3 106c42 15 105-2 96-30-5-19-37-14-37 3 0 29 61 36 107-24",
        }),
        (0, U.jsxs)("g", {
          className: "plane-body",
          strokeWidth: "2.5",
          children: [
            (0, U.jsx)("path", {
              d: "m154 35 82-27-33 64-20-23-6 12-2-19Z",
              fill: "var(--paper)",
            }),
            (0, U.jsx)("path", {
              d: "M175 42q25-13 61-34l-52 41-7 12Z",
              fill: "currentColor",
            }),
            (0, U.jsx)("path", {
              d: "m199 38 8 3m-11.5-.4 9 5m-13-1.4 16 10m-18.3-6.8 15.8 12m-12.8-6.5 13 10",
              strokeWidth: "1.35",
            }),
          ],
        }),
      ],
    });
  }
  function qE() {
    return (0, U.jsxs)("svg", {
      className: "margin-star",
      viewBox: "0 0 132 112",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "3.5",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      children: [
        (0, U.jsx)("path", {
          className: "star-outline",
          pathLength: 1,
          d: "M49 44Q57 28 69 9q4-6 5 1l5 28 30 6q5 2-1 5L82 62q0 13 .9 31-2 6-5-1L59 70 29 81q-8 3-4-4l17-24Q31 44 19 33q-3-4 2-3l33 7",
        }),
        (0, U.jsx)("path", {
          d: "m95 18 9-12m1 20q9-4 16-7m-99 78-3 8M12 89l-9 5",
          strokeWidth: "2.8",
        }),
      ],
    });
  }
  function OE() {
    return (0, U.jsx)("svg", {
      className: "note-arrow",
      viewBox: "0 0 93 66",
      stroke: "currentColor",
      strokeWidth: "2.5",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      fill: "none",
      "aria-hidden": "true",
      children: (0, U.jsx)("path", {
        pathLength: "1",
        d: "M88 3C84 44 54 61 5 47m12-13L4 47q6 7 17 13",
      }),
    });
  }
  function gr({ pose: e = "book", className: t = "" }) {
    let a = e === "mail",
      o = e === "think";
    return (0, U.jsxs)("svg", {
      className: `scholar ${t}`,
      viewBox: "0 0 162 182",
      "aria-hidden": "true",
      fill: "#fffefa",
      stroke: "#19191a",
      strokeWidth: "2.2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      children: [
        (0, U.jsx)("path", {
          d: "m56 146 3.8 19.6c-12 1.7-11.4 9.4-.6 9.1l10-.8-.9-24.2m35.6-3.7-3 20.3c12 2.1 10 8.7-.3 8.3l-10.3-.7 1.1-24",
        }),
        (0, U.jsx)("path", {
          d: "M80.1 28C50.3 25.1 33.6 76.5 33 105c-.7 29.4 20.5 53 47.7 51.8 28 .7 50.2-21.3 47-54.5-3.1-32.3-18.7-72.9-47.6-74.3Z",
        }),
        (0, U.jsx)("path", {
          d: "m43 128 5 5m-7-11 5.6 7m4.4 8 4 3",
          fill: "none",
          strokeWidth: "1",
        }),
        (0, U.jsxs)("g", {
          className: "scholar-cap",
          children: [
            (0, U.jsx)("path", {
              d: "M49 42 54 20h51l4.7 20Q95 41 80.5 52 64 42 49 42Z",
              fill: "#304be5",
            }),
            (0, U.jsx)("path", {
              d: "M37 22 79 7.6q1.8-.6 3 .2l42 11.5q4 1 .8 2L81 36q-1.3.5-2.5 0L37 24q-3-1 0-2Z",
              fill: "#3b55ec",
            }),
            (0, U.jsx)("ellipse", {
              cx: "81",
              cy: "21.5",
              rx: "3.7",
              ry: "1.6",
              fill: "#1b32a3",
            }),
            (0, U.jsx)("path", {
              d: "m84.6 21.5 23.8 4 2.7 19M111 45c-3.6 2-2 2.7-1.3 3.7l-1.5 8 5.6.1-1.6-8q2.2-2.7-1.2-3.8Z",
              fill: "#304be5",
            }),
          ],
        }),
        (0, U.jsxs)("g", {
          transform: o ? "rotate(-8 80 76)" : void 0,
          children: [
            (0, U.jsx)("path", {
              d: "M30.5 73q8 .4 16.3 3.6m27-.5c3.8-3.3 8.4-3 12.4-.1m27.6.3c8.2-1.6 13.7-3.9 16.7-2.9",
              fill: "none",
            }),
            (0, U.jsx)("circle", { cx: "60.6", cy: "77.5", r: "13.8" }),
            (0, U.jsx)("circle", { cx: "99.7", cy: "77.6", r: "13.8" }),
            (0, U.jsxs)("g", {
              fill: "#151519",
              stroke: "none",
              transform: o ? "translate(3 -5)" : "",
              children: [
                (0, U.jsx)("ellipse", {
                  className: "blink",
                  cx: "63.5",
                  cy: "79.6",
                  rx: "3",
                  ry: "4.4",
                }),
                (0, U.jsx)("ellipse", {
                  className: "blink",
                  cx: "96.7",
                  cy: "79.9",
                  rx: "3",
                  ry: "4.4",
                }),
              ],
            }),
            (0, U.jsx)("path", {
              d: o ? "M77 92q4-3 7 0" : "M75.4 89q4.8 6.9 9.4 0",
              strokeWidth: "2.5",
              fill: "none",
            }),
          ],
        }),
        o
          ? (0, U.jsxs)("g", {
              children: [
                (0, U.jsx)("path", {
                  d: "M34 102c-.8 28.1 34.7 22 49 7 6-5 5.7-9 .3-8.6 4-6-2.6-7.4-6.8-1.4-3.6-4.2-11.1-.4-8.4 5q-14.5 5-20-6M126 94q15.6 26.8 0 36l-3.3-4",
                }),
                (0, U.jsx)("path", {
                  d: "M125 49q2-12 13-8 10 4 0 13-3 3-2 6m.8 6 .4.4",
                  stroke: "#3750d9",
                  strokeWidth: "3.6",
                  fill: "none",
                }),
              ],
            })
          : (0, U.jsxs)(U.Fragment, {
              children: [
                a
                  ? (0, U.jsxs)("g", {
                      children: [
                        (0, U.jsx)("rect", {
                          x: "34.5",
                          y: "100",
                          width: "91",
                          height: "44",
                          rx: "5.5",
                          fill: "#354fea",
                        }),
                        (0, U.jsx)("path", {
                          d: "M37 141l32-25 22 1 31 24",
                          fill: "none",
                        }),
                        (0, U.jsx)("path", {
                          d: "m38 102 39 24q3.6 2 6.4-.1L122 102",
                          fill: "#5374fc",
                        }),
                        (0, U.jsx)("circle", { cx: "80", cy: "124", r: "7" }),
                      ],
                    })
                  : (0, U.jsxs)("g", {
                      children: [
                        (0, U.jsx)("path", {
                          d: "m33 100 46 10 47-11-5.2 36L80 148l-44-13Z",
                          fill: "#304bdf",
                        }),
                        (0, U.jsx)("path", {
                          d: "M79.6 110C70 97 52 93 39.5 97.7l-6.5 2.1L76 113h7l43-14-16-2.3Q95 95 79.6 110Z",
                        }),
                        (0, U.jsx)("path", {
                          d: "M43 99q18.8-2 36 13.4 15-14.2 35.7-13.4m-38 13.7 1 33m4-33 1 33m4-35.5 3.8 39 3-4.5 3 2-4-38",
                          fill: "#6382ff",
                          strokeWidth: "1.55",
                        }),
                      ],
                    }),
                (0, U.jsx)("path", {
                  d: "M33 108c-11.7 10-10.1 22.3 4 21q9.7 0 7.8-7.5t-11-5.4Z",
                }),
                e === "hello"
                  ? (0, U.jsxs)("g", {
                      className: "wave",
                      children: [
                        (0, U.jsx)("path", {
                          d: "M124 131q22-8 21-28c5-7 6.2-14 1-14.6 1-7-6-8-8.2-1-5-5-8-1.3-6.8 6-5-2-8 1-3 8l3 3q1 7-6 11",
                        }),
                        (0, U.jsx)("path", {
                          fill: "none",
                          d: "m148 79 3-4m.5 11 5-2",
                        }),
                      ],
                    })
                  : (0, U.jsx)("path", {
                      d: "M126 107c12 10 11 22-4 21-13.6-.2-10.7-14 3.3-13.2Z",
                    }),
              ],
            }),
        (0, U.jsx)("path", {
          stroke: "none",
          fill: "#324bdf",
          d: "M24 42q0 10 9 11-8 1-9 10-1-8-9-10 8-1 9-11Zm-9 23q0 5 5 6-4.5 1-5 6-.4-5-5-6 4-1 5-6Z",
        }),
      ],
    });
  }
  function Sh({ index: e }) {
    return (0, U.jsxs)("svg", {
      className: "book-cover",
      width: "44",
      height: "56",
      viewBox: "0 0 44 56",
      fill: "none",
      "aria-hidden": "true",
      children: [
        (0, U.jsx)("rect", {
          x: "2",
          y: "1",
          width: "40",
          height: "53",
          rx: "3",
          fill: ["#48514f", "#304ae1", "#ab9479"][e % 3],
        }),
        (0, U.jsx)("path", {
          d: "M5 53V2M7.5 51V2",
          stroke: "#fff",
          opacity: ".54",
          strokeWidth: ".5",
        }),
        (0, U.jsx)("g", {
          stroke: "#f9f8ef",
          opacity: ".82",
          strokeWidth: ".6",
          children: Array.from({ length: 9 }, (t, a) =>
            e === 1
              ? (0, U.jsx)(
                  "path",
                  { d: `M10 ${15 + a * 2.5}l13-7 14 7-14 7Z` },
                  a,
                )
              : e === 2
                ? (0, U.jsx)(
                    "ellipse",
                    {
                      cx: 17 + a * 1.45,
                      cy: 31 - a * 1.8,
                      ry: "15",
                      rx: "9",
                      transform: `rotate(-28 ${17 + a * 1.45} ${31 - a * 1.8})`,
                    },
                    a,
                  )
                : (0, U.jsx)(
                    "path",
                    {
                      d: `M${9 + a * 1.55} 48V22a${14 - a * 1.55} ${14 - a * 1.55} 0 0 1 ${28 - a * 3.1} 0v26`,
                    },
                    a,
                  ),
          ),
        }),
        (0, U.jsx)("path", {
          d: "M42 49.5H6c-4 0-4 4 0 4h36",
          fill: "#f9f7ef",
          stroke: "#19191945",
        }),
      ],
    });
  }
  var $ = j(Pe()),
    zt = { type: "spring", stiffness: 380, damping: 34, mass: 0.84 },
    vt = { type: "spring", stiffness: 235, damping: 28, mass: 0.94 },
    Jt = { duration: 0.18, ease: [0.22, 0.61, 0.36, 1] };
  function Rn({ onClick: e }) {
    return (0, $.jsxs)("button", {
      type: "button",
      onClick: e,
      className: "brand",
      "aria-label": "LCU Prep home",
      children: [
        (0, $.jsxs)("svg", {
          viewBox: "0 0 46 40",
          "aria-hidden": "true",
          width: "46",
          height: "40",
          fill: "none",
          children: [
            (0, $.jsxs)("g", {
              className: "brand-hat",
              fill: "var(--blue)",
              children: [
                (0, $.jsx)("path", {
                  d: "M1.37 10.2a.95.95 0 0 1 .06-1.78L21.8.92a3.46 3.46 0 0 1 2.4 0l20.37 7.5a.95.95 0 0 1 .06 1.78L23 18.35Z",
                }),
                (0, $.jsx)("path", {
                  d: "m9.2 12.3 13.8 5 13.8-5V21Q23 16 9.2 21Z",
                }),
                (0, $.jsx)("path", {
                  d: "M41 10.2v7.2",
                  stroke: "var(--blue)",
                  strokeWidth: "1.8",
                  strokeLinecap: "round",
                }),
                (0, $.jsx)("path", {
                  d: "M41 16q-1.6.2-1.7 4.1-.1.8 1.7.8 1.8 0 1.7-.8-.1-3.9-1.7-4.1Z",
                }),
              ],
            }),
            (0, $.jsxs)("g", {
              stroke: "currentColor",
              strokeWidth: "3.15",
              strokeLinecap: "round",
              children: [
                (0, $.jsx)("path", {
                  d: "M2.5 25.4 5.8 27m13.8.1q3.4-3.5 6.8 0m13.8-.1 3.3-1.6",
                }),
                (0, $.jsx)("circle", { cx: "12.4", cy: "29.5", r: "7.65" }),
                (0, $.jsx)("circle", { cx: "33.6", cy: "29.5", r: "7.65" }),
              ],
            }),
          ],
        }),
        (0, $.jsx)("span", { children: "LCU Prep" }),
      ],
    });
  }
  function ke({
    variant: e = "blue",
    busy: t,
    className: a = "",
    children: o,
    arrow: r = !1,
    ...s
  }) {
    return (0, $.jsxs)("button", {
      type: "button",
      ...s,
      disabled: t || s.disabled,
      "aria-busy": t || void 0,
      className: `btn btn-${e} ${a}`,
      children: [
        (0, $.jsxs)("span", {
          className: "btn-content",
          style: { opacity: t ? 0 : 1 },
          children: [
            o,
            r &&
              (0, $.jsx)(Tn, {
                className: "next-arrow",
                size: 19,
                strokeWidth: 1.9,
              }),
          ],
        }),
        t &&
          (0, $.jsx)(hs, {
            className: "spinner",
            "aria-hidden": "true",
            size: 21,
          }),
      ],
    });
  }
  function Ss({ label: e, options: t, value: a, onChange: o, render: r }) {
    let s = (0, Bo.useId)();
    return (0, $.jsx)("div", {
      className: "segments",
      role: "group",
      "aria-label": e,
      children: t.map((n) =>
        (0, $.jsxs)(
          "button",
          {
            type: "button",
            "aria-pressed": a === n,
            onClick: () => o(n),
            children: [
              n === a &&
                (0, $.jsx)(ge.span, {
                  "aria-hidden": "true",
                  className: "selected-pill",
                  layoutId: s,
                  transition: zt,
                }),
              (0, $.jsx)("span", { children: r ? r(n) : n }),
            ],
          },
          n,
        ),
      ),
    });
  }

  function vh({ text }) {
    const paragraphs = String(text || "").replace(/\r\n/g, "\n").split(/\n\s*(?=#{1,3}\s)|\n\s*\n/);
    return (0, $.jsx)("div", {
      className: "answer-copy",
      children: paragraphs.filter(Boolean).map((paragraph, i) => {
        const lines = paragraph.trim().split("\n");
        if (/^#{1,3}\s/.test(lines[0])) {
          const heading = lines.shift().replace(/^#{1,3}\s*/, "");
          return (0, $.jsxs)("section", {
            children: [(0, $.jsx)("h3", { children: heading }), (0, $.jsx)("p", { children: lines.join("\n") })]
          }, i);
        }
        return (0, $.jsx)("p", { style: { whiteSpace: "pre-wrap" }, children: paragraph.trim() }, i);
      })
    });
  }
  function nd({ course: e, user: t, active: a, onClick: o }) {
    let r = new Set(
      t.read
        .filter((s) => s.startsWith(e.slug + "/"))
        .map((s) => parseInt(s.split("/")[1], 10)),
    ).size;
    return (0, $.jsxs)("button", {
      type: "button",
      className: "course-row",
      onClick: o,
      children: [
        (0, $.jsx)(Sh, { index: e.spine }),
        (0, $.jsxs)("span", {
          className: "course-copy",
          children: [
            (0, $.jsxs)("span", {
              className: "book-meta",
              children: [
                e.code,
                " \xB7",
                " ",
                a
                  ? "Reading now"
                  : t.unlocked.includes(e.slug)
                    ? `${r} of ${e.questions.length} reviewed`
                    : "Preview",
              ],
            }),
            (0, $.jsx)("strong", { children: e.title }),
          ],
        }),
        (0, $.jsx)(qt, { size: 17 }),
      ],
    });
  }
  function Tl({ open: e, ...t }) {
    return (0, $.jsx)(Qt, { children: e && (0, $.jsx)(Z3, { ...t }) });
  }
  function Z3({
    title: e,
    onClose: t,
    children: a,
    footer: o,
    eyebrow: r,
    className: s = "",
    back: n,
  }) {
    let i = (0, Bo.useRef)(null),
      l = (0, Bo.useRef)(null),
      u = (0, Bo.useId)(),
      f = Uv(),
      c = St(),
      d =
        typeof window < "u" && window.matchMedia("(max-width: 700px)").matches,
      m = c ? { duration: 0 } : Jt;
    return (
      (0, Bo.useLayoutEffect)(() => {
        let y = i.current,
          g = document.body.style.overflow;
        return (
          (document.body.style.overflow = "hidden"),
          y.showModal(),
          () => {
            (y.close(), (document.body.style.overflow = g));
          }
        );
      }, []),
      (0, Bo.useLayoutEffect)(() => {
        // A fast payment callback can reopen a sheet while its exit animates.
        const dialog = i.current;
        if (dialog && !dialog.open) dialog.showModal();
      }, [e]),
      (0, Bo.useEffect)(() => {
        (l.current && (l.current.scrollTop = 0),
          i.current
            ?.querySelector(".sheet-heading")
            ?.focus({ preventScroll: !0 }));
      }, [e]),
      (0, $.jsx)(ge.dialog, {
        ref: i,
        "aria-labelledby": u,
        className: `dialog-layer ${s}`,
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: {
          opacity: 0,
          transition: d && !c ? { duration: 0.19, ease: "easeIn" } : m,
        },
        transition: m,
        onCancel: (y) => {
          (y.preventDefault(), t());
        },
        onClick: (y) => {
          y.currentTarget === y.target && t();
        },
        children: (0, $.jsxs)(ge.div, {
          className: "sheet",
          layout: "position",
          initial: { y: c ? 0 : d ? "100%" : 21, scale: d || c ? 1 : 0.976 },
          animate: { y: 0, scale: 1 },
          exit: {
            y: c ? 0 : d ? "72%" : 16,
            transition: { duration: c ? 0 : 0.18, ease: "easeIn" },
          },
          transition: d
            ? { type: "spring", stiffness: 342, damping: 36, mass: 0.95 }
            : vt,
          drag: c || !d ? !1 : "y",
          dragListener: !1,
          dragControls: f,
          dragConstraints: { top: 0, bottom: 0 },
          dragElastic: { top: 0, bottom: 0.54 },
          onDragEnd: (y, g) => {
            (g.offset.y > 95 || g.velocity.y > 520) && t();
          },
          children: [
            (0, $.jsx)("div", {
              className: "sheet-grip",
              onPointerDown: (y) => !c && f.start(y),
              "aria-hidden": "true",
              children: (0, $.jsx)("i", {}),
            }),
            (0, $.jsxs)("div", {
              className: "sheet-head",
              children: [
                n,
                (0, $.jsxs)("div", {
                  children: [
                    r && (0, $.jsx)("p", { className: "eyebrow", children: r }),
                    (0, $.jsx)("h2", {
                      id: u,
                      tabIndex: -1,
                      className: "sheet-heading",
                      children: e,
                    }),
                  ],
                }),
                (0, $.jsx)("button", {
                  type: "button",
                  "aria-label": "Close",
                  className: "icon-btn tone",
                  onClick: t,
                  children: (0, $.jsx)(hr, { size: 19 }),
                }),
              ],
            }),
            (0, $.jsx)("div", {
              className: "sheet-scroll",
              ref: l,
              children: (0, $.jsx)(
                ge.div,
                {
                  initial: c ? !1 : { opacity: 0.45, y: 7 },
                  animate: { opacity: 1, y: 0 },
                  transition: zt,
                  children: a,
                },
                e,
              ),
            }),
            o && (0, $.jsx)("div", { className: "sheet-actions", children: o }),
          ],
        }),
      })
    );
  }
  function _v() {
    return (0, $.jsx)("img", {
      className: "unlock-mascot",
      src: unlockedMascot,
      alt: "",
      width: 120,
      height: 130,
    });
  }
  var ne = j(Pe());
  function VE({ step: e }) {
    return (0, ne.jsx)("svg", {
      viewBox: "0 0 154 122",
      className: "step-art",
      "aria-hidden": "true",
      fill: "#fffefb",
      stroke: "#171820",
      strokeWidth: "2.2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      children:
        e === 0
          ? (0, ne.jsxs)(ne.Fragment, {
              children: [
                (0, ne.jsx)("path", {
                  d: "M11 105.5Q69 104 143 106M25 111l30-1m55 1 10-.7",
                  strokeWidth: "1.4",
                }),
                (0, ne.jsxs)("g", {
                  transform: "rotate(-2 42 62)",
                  children: [
                    (0, ne.jsx)("path", {
                      d: "M34 23h19q3 .4 3 3v79H31V26q0-3 3-3Z",
                    }),
                    (0, ne.jsx)("path", {
                      d: "M32 35h23m-23 4h23M32 95h23m-23 4h23",
                      strokeWidth: "1.5",
                    }),
                    (0, ne.jsx)("path", {
                      d: "M39 59h9m-9 5h9m-9 5h5",
                      strokeWidth: "2",
                    }),
                  ],
                }),
                (0, ne.jsx)("rect", {
                  x: "57",
                  y: "12",
                  width: "25",
                  height: "93",
                  rx: "2.8",
                  fill: "var(--blue)",
                }),
                (0, ne.jsx)("path", {
                  d: "m58 24 22 .4m-22 3h23m-24 66h24m-23 3.4h23",
                  strokeWidth: "1.6",
                }),
                (0, ne.jsx)("path", { d: "M65 39h8v27h-8Z" }),
                (0, ne.jsxs)("g", {
                  transform: "rotate(-16 113 89)",
                  children: [
                    (0, ne.jsx)("path", {
                      d: "M100 35h17q2 0 2 3v65H98V38q0-3 2-3Z",
                    }),
                    (0, ne.jsx)("path", {
                      d: "M99 45h19v9H99Zm0 38h19v9H99Z",
                      fill: "var(--blue)",
                    }),
                    (0, ne.jsx)("path", { d: "M104 41h6" }),
                  ],
                }),
                (0, ne.jsx)("path", {
                  d: "m94 22 6-11m5 18 11-7",
                  stroke: "var(--blue)",
                }),
                (0, ne.jsx)("path", {
                  d: "m27 103-8 5m14-4-8 4m16-3-7 4m72-5-5 4",
                  strokeWidth: ".9",
                }),
              ],
            })
          : e === 1
            ? (0, ne.jsxs)(ne.Fragment, {
                children: [
                  (0, ne.jsxs)("g", {
                    transform: "rotate(-9 75 60)",
                    children: [
                      (0, ne.jsx)("rect", {
                        x: "43",
                        y: "18",
                        width: "67",
                        height: "90",
                        rx: "3",
                        fill: "var(--blue)",
                      }),
                      (0, ne.jsx)("rect", {
                        x: "36",
                        y: "13",
                        width: "68",
                        height: "88",
                        rx: "3",
                      }),
                      (0, ne.jsx)("path", { d: "M47 27q21-1 34 0m-34 9h15" }),
                      (0, ne.jsx)("path", {
                        d: "M47 49h44m-44 8 38-.2M47 65h31m-31 8h40m-40 8 26-.5m-26 8h22",
                        strokeWidth: "1.7",
                      }),
                      (0, ne.jsx)("path", {
                        d: "m46 53 28 1m-27 22 18 .1",
                        stroke: "var(--blue)",
                        strokeWidth: "3",
                      }),
                    ],
                  }),
                  (0, ne.jsxs)("g", {
                    transform: "rotate(32 107 65)",
                    children: [
                      (0, ne.jsx)("path", {
                        d: "M100 27q1-4 4-4h7q4 1 4 4v62l-7.5 14L100 89Z",
                        fill: "var(--blue)",
                      }),
                      (0, ne.jsx)("path", {
                        d: "m100 89 7.5 14 7.5-14-8-3-7 3M101 32h14v6h-14Z",
                      }),
                      (0, ne.jsx)("path", { d: "m108 40-1 46m-2 11 4 .3" }),
                    ],
                  }),
                  (0, ne.jsx)("path", {
                    d: "m15 46-9-5m11-6-6-10m112 54 8-1m-11 9 6 6",
                    stroke: "var(--blue)",
                  }),
                ],
              })
            : (0, ne.jsxs)(ne.Fragment, {
                children: [
                  (0, ne.jsxs)("g", {
                    transform: "rotate(-13 72 68)",
                    children: [
                      (0, ne.jsx)("rect", {
                        x: "24",
                        y: "27",
                        width: "84",
                        height: "61",
                        rx: "5",
                        fill: "var(--blue)",
                      }),
                      (0, ne.jsx)("rect", {
                        x: "32",
                        y: "34",
                        width: "85",
                        height: "62",
                        rx: "5",
                      }),
                    ],
                  }),
                  (0, ne.jsxs)("g", {
                    transform: "rotate(6 85 72)",
                    children: [
                      (0, ne.jsx)("rect", {
                        x: "39",
                        y: "40",
                        width: "85",
                        height: "63",
                        rx: "5",
                      }),
                      (0, ne.jsx)("path", {
                        d: "M94 40h15v29l-7-5-8 6Z",
                        fill: "var(--blue)",
                      }),
                      (0, ne.jsx)("path", {
                        d: "M51 56h30m-30 8h21m-21 16h54M51 88h38",
                        strokeWidth: "1.8",
                      }),
                    ],
                  }),
                  (0, ne.jsx)("path", {
                    d: "M11 49q-4 17 6 28m-10-2 11 5 2-11M82 9q26-3 40 18l.1-11M122 27l-12-1",
                    fill: "none",
                    stroke: "var(--blue)",
                    strokeWidth: "2.6",
                  }),
                ],
              }),
    });
  }
  var D = j(Pe()),
    UE = [
      ["how", "How it works"],
      ["pricing", "Pricing"],
      ["faq", "FAQs"],
    ],
    Y3 = [
      [
        "Find your courses",
        "Choose your department and level to see the courses for your semester.",
      ],
      [
        "Read the answers",
        "Work through solved tutorial questions for your courses. The first answer is free.",
      ],
      [
        "Revise from memory",
        "Save tricky questions, hide the answers and see what you can recall.",
      ],
    ],
    Q3 = [
      [
        "Can I see an answer before I pay?",
        "Yes. The first answer in every course is free. Open a course to read the full answer, then decide whether you want the remaining answers.",
      ],
      [
        "Will these questions appear in my exam?",
        "We can’t predict the exam. The tutorial questions give you a focused way to practise the ideas in your course. Use them alongside your lectures, notes and recommended reading.",
      ],
      [
        "Which courses can I study?",
        "Choose your department and level when you set up your profile to see the courses for your semester. You can change them later from your profile.",
      ],
      [
        "Can I unlock several courses together?",
        "Yes. Open a course and use the checkout options to add other courses when available. The total is shown before payment.",
      ],
      [
        "How do I revise my saved questions?",
        "Tap the bookmark while reading, then open Saved questions and choose Revise. The answer stays hidden until you’re ready to check it.",
      ],
      [
        "How do I get back to my progress?",
        "Sign in to see your unlocked courses, saved questions and last reading position across devices.",
      ],
    ];
  function jv({ children: e, delay: t = 0, className: a = "" }) {
    let o = St();
    return (0, D.jsx)(ge.div, {
      className: a,
      initial: o ? !1 : { opacity: 0.97, y: 19 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: !0, margin: "0px 0px -4% 0px" },
      transition: { ...vt, delay: t },
      children: e,
    });
  }
  function J3() {
    let [e, t] = (0, $t.useState)(-1),
      a = St();
    return (0, D.jsxs)("section", {
      id: "faq",
      tabIndex: -1,
      className: "faq section",
      "aria-labelledby": "faq-title",
      children: [
        (0, D.jsxs)("div", {
          className: "faq-intro",
          children: [
            (0, D.jsx)("h2", {
              id: "faq-title",
              children: "Frequently asked questions.",
            }),
            (0, D.jsx)(gr, { pose: "think" }),
          ],
        }),
        (0, D.jsx)("div", {
          className: "questions",
          children: Q3.map(([o, r], s) =>
            (0, D.jsxs)(
              "div",
              {
                className: "faq-item",
                children: [
                  (0, D.jsx)("h3", {
                    children: (0, D.jsxs)("button", {
                      type: "button",
                      "aria-expanded": e === s,
                      "aria-controls": `faq-a${s}`,
                      onClick: () => t((n) => (n === s ? -1 : s)),
                      children: [o, (0, D.jsx)(ad, { size: 20 })],
                    }),
                  }),
                  (0, D.jsx)(ge.div, {
                    initial: !1,
                    id: `faq-a${s}`,
                    animate: {
                      height: e === s ? "auto" : 0,
                      opacity: e === s ? 1 : 0,
                    },
                    transition: a ? { duration: 0 } : { ...zt, opacity: Jt },
                    "aria-hidden": e !== s,
                    children: (0, D.jsx)("p", { children: r }),
                  }),
                ],
              },
              o,
            ),
          ),
        }),
      ],
    });
  }
  function NE({
    catalogue: e,
    enter: t,
    profile: a,
    shared: o,
    offline: r,
    resume: s,
  }) {
    let [n, i] = (0, $t.useState)(!1),
      [l, u] = (0, $t.useState)(!1),
      [f, c] = (0, $t.useState)(0),
      [d, m] = (0, $t.useState)(1),
      [y, g] = (0, $t.useState)(!!o),
      L = (0, $t.useRef)(null),
      h = (0, $t.useRef)(null),
      p = bn(0),
      x = Nf(p, [-74, 0, 74], [-2.1, 0, 2.1]),
      v = Nf(p, [-74, 0, 74], [-6, 0, -6]),
      b = St(),
      T = o ? sd(e, o.split("/")[0]) : null,
      C = rd(e, "IRM", "100L");
    // The live catalogue uses full department names. Prefer the same course
    // codes as the sample, then use the available live courses.
    if (!C.length) {
      C = e.filter(course => /^IRM\s/i.test(course.code) && course.level === "100L");
      if (!C.length) C = e.slice(0, 3);
    }
    T && !C.some((E) => E.slug === T.slug)
      ? C.unshift(T)
      : T && C.sort((E, V) => +(V.slug === T.slug) - +(E.slug === T.slug));
    let I = C[f] || C[0],
      w = Mt(e, Tt(I)),
      A = () => t("sign-up", o ? w.id : void 0),
      N = a ? "Open study app" : s ? "Continue setup" : "Get started free",
      B = () => window.scrollTo({ top: 0, behavior: b ? "instant" : "smooth" }),
      R = (0, $t.useCallback)(
        (E) => {
          if (!E) return;
          E.focus({ preventScroll: !0 });
          let V =
            document.querySelector(".masthead")?.getBoundingClientRect()
              .height || 0;
          window.scrollTo({
            top: window.scrollY + E.getBoundingClientRect().top - V - 36,
            behavior: b ? "instant" : "smooth",
          });
        },
        [b],
      );
    function X(E) {
      let V = n;
      i(!1);
      let K = () => R(document.getElementById(E));
      V ? window.setTimeout(K, b ? 10 : 230) : K();
    }
    function ee(E = 0) {
      b || Vv(p, 0, { ...zt, velocity: E, stiffness: 320, damping: 29 });
    }
    function xe(E, V = !1) {
      (!b && !V && p.set(-E * 0.3),
        ee(-E * (V ? 80 : 240)),
        m(E),
        g(!1),
        c((K) => (K + E + C.length) % C.length),
        (L.current?.getBoundingClientRect().top || 0) < 58 && R(L.current));
    }
    return (
      (0, $t.useEffect)(() => {
        if (!o) return;
        let E = window.setTimeout(() => R(L.current), 180);
        return () => window.clearTimeout(E);
      }, [o, R]),
      (0, $t.useEffect)(() => {
        let E = () => u(window.scrollY > 20);
        return (
          E(),
          window.addEventListener("scroll", E, { passive: !0 }),
          () => window.removeEventListener("scroll", E)
        );
      }, []),
      (0, D.jsxs)("div", {
        className: "landing",
        children: [
          (0, D.jsx)("header", {
            className: `masthead${l ? " raised" : ""}`,
            children: (0, D.jsxs)("div", {
              className: "mast-inner",
              children: [
                (0, D.jsx)(Rn, { onClick: B }),
                (0, D.jsx)("nav", {
                  className: "page-links",
                  "aria-label": "Main navigation",
                  children: UE.map(([E, V]) =>
                    (0, D.jsx)(
                      "a",
                      {
                        href: `#${E}`,
                        onClick: (K) => {
                          (K.preventDefault(), X(E));
                        },
                        children: V,
                      },
                      E,
                    ),
                  ),
                }),
                (0, D.jsxs)("div", {
                  className: "header-actions",
                  children: [
                    !a &&
                      (0, D.jsx)("button", {
                        type: "button",
                        className: "nav-login",
                        onClick: () => t("sign-in", o ? w.id : void 0),
                        children: "Sign in",
                      }),
                    (0, D.jsx)(ke, {
                      variant: "ink",
                      className: "nav-join",
                      onClick: A,
                      children: a
                        ? "Open study app"
                        : (0, D.jsxs)(D.Fragment, {
                            children: [
                              (0, D.jsx)("span", {
                                className: "nav-wide",
                                children: s ? "Continue setup" : "Get started",
                              }),
                              (0, D.jsx)("span", {
                                className: "nav-small",
                                children: s ? "Resume" : "Sign up",
                              }),
                            ],
                          }),
                    }),
                    (0, D.jsx)("button", {
                      className: "icon-btn nav-menu",
                      "aria-label": "Open navigation",
                      "aria-expanded": n,
                      onClick: () => i(!0),
                      children: (0, D.jsx)(ed, { size: 23 }),
                    }),
                  ],
                }),
              ],
            }),
          }),
          (0, D.jsxs)("main", {
            children: [
              (0, D.jsxs)("section", {
                className: "hero",
                "aria-labelledby": "hero-title",
                children: [
                  (0, D.jsxs)("div", {
                    className: "hero-intro",
                    children: [
                      (0, D.jsxs)("div", {
                        className: "audience rise",
                        children: [
                          (0, D.jsx)(Gv, {}),
                          (0, D.jsx)("span", {
                            children: "For Lead City University students",
                          }),
                          (0, D.jsx)(Gv, {}),
                        ],
                      }),
                      (0, D.jsxs)("h1", {
                        id: "hero-title",
                        className: "hero-title",
                        children: [
                          (0, D.jsx)("span", {
                            className: "rise",
                            children: "Your tutorial questions,",
                          }),
                          " ",
                          (0, D.jsxs)("em", {
                            className: "rise",
                            children: ["solved.", (0, D.jsx)(PE, {})],
                          }),
                        ],
                      }),
                      (0, D.jsx)("p", {
                        className: "hero-description rise",
                        children:
                          "Prepare for exams with clear answers to tutorial questions. Read the first answer free.",
                      }),
                      (0, D.jsxs)("div", {
                        className: "hero-actions rise",
                        children: [
                          (0, D.jsx)(ke, {
                            arrow: !0,
                            onClick: A,
                            children: N,
                          }),
                          (0, D.jsxs)(ke, {
                            variant: "outline",
                            onClick: () => {
                              (g(!0), R(L.current));
                            },
                            children: [
                              (0, D.jsx)(Kf, { size: 19, strokeWidth: 1.85 }),
                              "Preview an answer",
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, D.jsxs)("div", {
                    className: "desk-art",
                    "aria-hidden": "true",
                    children: [
                      (0, D.jsx)(RE, {}),
                      (0, D.jsx)(qE, {}),
                      (0, D.jsx)(EE, {}),
                      (0, D.jsx)(BE, {}),
                    ],
                  }),
                ],
              }),
              (0, D.jsxs)("section", {
                className: "preview-wrap",
                ref: L,
                "aria-label": "Interactive course sample",
                tabIndex: -1,
                children: [
                  (0, D.jsxs)("div", {
                    className: "margin-note",
                    "aria-hidden": "true",
                    children: [
                      (0, D.jsx)("span", { children: "Try it out!" }),
                      (0, D.jsx)(OE, {}),
                    ],
                  }),
                  (0, D.jsxs)(ge.div, {
                    className: "sample-paper",
                    style: { x: p, y: v, rotate: x },
                    onTouchStart: (E) => {
                      if (
                        E.touches.length !== 1 ||
                        E.target.closest("button, a")
                      ) {
                        h.current = null;
                        return;
                      }
                      let V = E.touches[0];
                      h.current = {
                        x: V.clientX,
                        y: V.clientY,
                        time: E.timeStamp,
                        sliding: !1,
                      };
                    },
                    onTouchMove: (E) => {
                      let V = h.current;
                      if (!V || E.touches.length !== 1) return;
                      let K = E.touches[0].clientX - V.x,
                        fe = E.touches[0].clientY - V.y;
                      if (
                        !V.sliding &&
                        Math.abs(fe) > 7 &&
                        Math.abs(fe) >= Math.abs(K)
                      ) {
                        h.current = null;
                        return;
                      }
                      (!V.sliding &&
                        (Math.abs(K) < 9 ||
                          Math.abs(K) < Math.abs(fe) * 1.5)) ||
                        ((V.sliding = !0),
                        b || (p.stop(), p.set(76 * Math.tanh(K / 135))));
                    },
                    onTouchCancel: () => {
                      ((h.current = null), ee());
                    },
                    onTouchEnd: (E) => {
                      let V = h.current;
                      if (((h.current = null), !V?.sliding)) {
                        ee();
                        return;
                      }
                      let K = E.changedTouches[0].clientX - V.x,
                        fe = Math.abs(K) / Math.max(1, E.timeStamp - V.time);
                      Math.abs(K) > 66 || (Math.abs(K) > 28 && fe > 0.45)
                        ? xe(K < 0 ? 1 : -1, !0)
                        : ee();
                    },
                    children: [
                      (0, D.jsxs)("div", {
                        className: "sample-top",
                        children: [
                          (0, D.jsxs)(
                            "div",
                            {
                              className: "sample-course",
                              children: [
                                (0, D.jsx)("span", {
                                  className: "sample-code",
                                  children: I.code,
                                }),
                                (0, D.jsx)("span", {
                                  className: "sample-name",
                                  children: I.title,
                                }),
                              ],
                            },
                            w.id,
                          ),
                          (0, D.jsxs)("div", {
                            className: "sample-arrows",
                            children: [
                              (0, D.jsx)("button", {
                                "aria-label": "Previous sample",
                                className: "icon-btn ringed",
                                onClick: () => xe(-1),
                                children: (0, D.jsx)(wn, { size: 18 }),
                              }),
                              (0, D.jsx)("button", {
                                "aria-label": "Next sample",
                                className: "icon-btn ringed",
                                onClick: () => xe(1),
                                children: (0, D.jsx)(Tn, { size: 18 }),
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, D.jsx)("div", {
                        className: "sample-switch",
                        "aria-live": "polite",
                        "aria-atomic": "true",
                        children: (0, D.jsx)(Qt, {
                          mode: "popLayout",
                          initial: !1,
                          custom: d,
                          children: (0, D.jsxs)(
                            ge.div,
                            {
                              custom: d,
                              variants: {
                                enter: (E) => ({
                                  x: b ? 0 : E * 40,
                                  opacity: 0,
                                }),
                                idle: {
                                  x: 0,
                                  opacity: 1,
                                  transition: { ...vt, opacity: Jt },
                                },
                                exit: (E) => ({
                                  x: b ? 0 : E * -35,
                                  opacity: 0,
                                  transition: { duration: 0.12 },
                                }),
                              },
                              initial: "enter",
                              animate: "idle",
                              exit: "exit",
                              className: "sample-prompt",
                              children: [
                                (0, D.jsxs)("p", {
                                  className: "sample-meta",
                                  children: [
                                    "Question ",
                                    w.label,
                                    w.marks > 0 && (0, D.jsxs)("span", { children: [" · ", w.marks, " marks"] }),
                                  ],
                                }),
                                (0, D.jsx)("h2", { children: w.prompt }),
                              ],
                            },
                            w.id,
                          ),
                        }),
                      }),
                      (0, D.jsxs)("div", {
                        className: "sample-actions",
                        children: [
                          (0, D.jsx)(ke, {
                            variant: y ? "soft" : "ink",
                            "aria-expanded": y,
                            "aria-controls": "free-solution",
                            onClick: () => {
                              (g(!y), y || R(L.current));
                            },
                            children: y
                              ? (0, D.jsxs)(D.Fragment, {
                                  children: [
                                    "Hide answer",
                                    (0, D.jsx)(Zf, { size: 17 }),
                                  ],
                                })
                              : (0, D.jsxs)(D.Fragment, {
                                  children: [
                                    "Read free answer",
                                    (0, D.jsx)(jf, { size: 17 }),
                                  ],
                                }),
                          }),
                          (0, D.jsxs)("button", {
                            className: "bare sample-save",
                            type: "button",
                            onClick: () => t("sign-up", w.id, !0),
                            children: [
                              (0, D.jsx)(Mn, { size: 18 }),
                              a?.saved?.includes(w.id)
                                ? "Saved"
                                : "Save question",
                            ],
                          }),
                        ],
                      }),
                      (0, D.jsx)("div", {
                        id: "free-solution",
                        "aria-hidden": !y,
                        inert: !y,
                        children: (0, D.jsx)("div", {
                          className: "solution-clip",
                          children: (0, D.jsxs)(
                            "div",
                            {
                              className: "sample-answer",
                              children: [
                                (0, D.jsx)(vh, { text: w.answer }),
                                (0, D.jsxs)("div", {
                                  className: "after-sample",
                                  children: [
                                    (0, D.jsx)("p", {
                                      children:
                                        "Try the first answer in every course for free.",
                                    }),
                                    (0, D.jsx)(ke, {
                                      onClick: A,
                                      arrow: !0,
                                      children: a
                                        ? "Open study app"
                                        : "Find my courses",
                                    }),
                                  ],
                                }),
                              ],
                            },
                            w.id,
                          ),
                        }),
                      }),
                    ],
                  }),
                ],
              }),
              (0, D.jsxs)("section", {
                id: "how",
                className: "steps section",
                "aria-labelledby": "how-title",
                tabIndex: -1,
                children: [
                  (0, D.jsx)(jv, {
                    children: (0, D.jsx)("h2", {
                      id: "how-title",
                      children: "How it works",
                    }),
                  }),
                  (0, D.jsx)("div", {
                    className: "step-grid",
                    children: Y3.map(([E, V], K) =>
                      (0, D.jsxs)(
                        jv,
                        {
                          delay: K * 0.065,
                          className: "step-item",
                          children: [
                            (0, D.jsx)(VE, { step: K }),
                            (0, D.jsxs)("div", {
                              children: [
                                (0, D.jsx)("h3", { children: E }),
                                (0, D.jsx)("p", { children: V }),
                              ],
                            }),
                          ],
                        },
                        E,
                      ),
                    ),
                  }),
                ],
              }),
              (0, D.jsx)("section", {
                id: "pricing",
                className: "section pricing",
                "aria-label": "Pricing",
                tabIndex: -1,
                children: (0, D.jsxs)(jv, {
                  className: "price-sheet",
                  children: [
                    (0, D.jsxs)("div", {
                      className: "pricing-copy",
                      children: [
                        (0, D.jsx)("h2", {
                          children: "Pay for the courses you need.",
                        }),
                        (0, D.jsx)("p", {
                          children:
                            "Try the first answer in every course for free. Unlock courses individually or together at checkout.",
                        }),
                        (0, D.jsx)(ke, {
                          variant: "blue",
                          arrow: !0,
                          onClick: A,
                          children: a ? "Open study app" : "Find my courses",
                        }),
                      ],
                    }),
                    (0, D.jsxs)("div", {
                      className: "price-tag",
                      children: [
                        (0, D.jsxs)("div", {
                          children: [
                            (0, D.jsx)("strong", { children: "See course" }),
                            (0, D.jsx)("span", { children: "pricing" }),
                          ],
                        }),
                        (0, D.jsx)("p", {
                          children: "One payment per unlock.",
                        }),
                      ],
                    }),
                  ],
                }),
              }),
              (0, D.jsx)(J3, {}),
            ],
          }),
          (0, D.jsxs)("footer", {
            className: "landing-footer",
            children: [
              (0, D.jsx)(Rn, { onClick: B }),
              (0, D.jsx)("span", {
                className: "copyright",
                children: "\xA9 2026 LCU Prep",
              }),
              !r &&
                (0, D.jsxs)("a", {
                  className: "bare download-demo",
                  download: "LCU-Prep.html",
                  href: "/lcu-prep.html",
                  children: [(0, D.jsx)(Qf, { size: 15 }), "Download demo"],
                }),
              (0, D.jsx)("button", {
                type: "button",
                className: "icon-btn ringed",
                "aria-label": "Back to top",
                onClick: B,
                children: (0, D.jsx)(Wf, { size: 17 }),
              }),
            ],
          }),
          (0, D.jsx)(Tl, {
            open: n,
            onClose: () => i(!1),
            title: "LCU Prep",
            className: "landing-menu",
            footer: (0, D.jsx)(ke, {
              arrow: !0,
              className: "wide",
              onClick: () => {
                (i(!1), A());
              },
              children: N,
            }),
            children: (0, D.jsx)("nav", {
              children: UE.map(([E, V]) =>
                (0, D.jsxs)(
                  "button",
                  {
                    type: "button",
                    onClick: () => X(E),
                    children: [V, (0, D.jsx)(Xf, { size: 19 })],
                  },
                  E,
                ),
              ),
            }),
          }),
        ],
      })
    );
  }
  var ea = j(oe());
  var Ch = "david@example.com";
  function id(e) {
    return {
      mode: e,
      step: "email",
      email: "",
      name: "",
      dept: "",
      level: "100L",
    };
  }
  function Xv(e, t, a, o) {
    return {
      email: e,
      name: t,
      dept: a,
      level: o,
      saved: [],
      unlocked: [],
      read: [],
      settings: {
        theme: "Light",
        font: "Serif",
        size: 19,
        spacing: "Regular",
      },
    };
  }
  function Wv() {
    return { profiles: [] };
  }
  function Kv() {
    return {
      code: String(1e5 + Math.floor(Math.random() * 9e5)),
      sentAt: Date.now(),
    };
  }
  var FE = "lcuprep.practice.v1";
  function zE() {
    try {
      let e = JSON.parse(localStorage.getItem(FE) || "null");
      if (
        e &&
        Array.isArray(e.profiles) &&
        e.profiles.every(
          (t) =>
            t.email &&
            t.name &&
            Object.hasOwn(Pn, t.dept) &&
            wl.includes(t.level) &&
            t.settings &&
            [t.saved, t.read, t.unlocked].every(Array.isArray),
        )
      )
        return e;
    } catch {}
    return Wv();
  }
  function HE(e) {
    try {
      return (localStorage.setItem(FE, JSON.stringify(e)), !0);
    } catch {
      return !1;
    }
  }
  var Ih = (e) =>
      e.trim()
        ? !/^[\p{L}][\p{L}\p{M} .’'\-]*$/u.test(e.trim()) ||
          e.trim().length > 32
          ? "Use letters, spaces, apostrophes or hyphens, up to 32 characters."
          : ""
        : "Enter a first name.",
    GE = (e) => new Promise((t) => setTimeout(t, e));
  var O = j(Pe());
  function Zv({ values: e, onChange: t, error: a, departments, levels }) {
    let o = !!a && !Ih(e.name) && !e.dept;
    return (0, O.jsxs)("div", {
      className: "academic-fields",
      children: [
        (0, O.jsxs)("label", {
          className: "field",
          htmlFor: "first-name",
          children: [
            (0, O.jsx)("span", { children: "First name" }),
            (0, O.jsx)("input", {
              id: "first-name",
              className: "text-control",
              type: "text",
              maxLength: 32,
              placeholder: "e.g. Tobi",
              autoComplete: "off",
              autoCapitalize: "words",
              value: e.name,
              onChange: (r) => t({ name: r.target.value }),
              "aria-invalid": !!a && !o,
              "aria-describedby": a && !o ? "profile-error" : void 0,
            }),
            a &&
              !o &&
              (0, O.jsx)("span", {
                className: "field-error",
                role: "alert",
                id: "profile-error",
                children: a,
              }),
          ],
        }),
        (0, O.jsxs)("label", {
          className: "field",
          htmlFor: "department",
          children: [
            (0, O.jsx)("span", { children: "Department" }),
            (0, O.jsxs)("span", {
              className: "select-frame",
              children: [
                (0, O.jsxs)("select", {
                  id: "department",
                  className: "text-control",
                  value: e.dept,
                  onChange: (r) => t({ dept: r.target.value }),
                  "aria-invalid": o,
                  "aria-describedby": o ? "profile-error" : void 0,
                  children: [
                    (0, O.jsx)("option", {
                      value: "",
                      disabled: !0,
                      children: "Select your department",
                    }),
                    (departments ? departments.map(d => [d, d]) : Object.entries(Pn)).map(([r, s]) =>
                      (0, O.jsx)("option", { value: r, children: s }, r),
                    ),
                  ],
                }),
                (0, O.jsx)(ms, { size: 17 }),
              ],
            }),
            o &&
              (0, O.jsx)("span", {
                className: "field-error",
                role: "alert",
                id: "profile-error",
                children: a,
              }),
          ],
        }),
        (0, O.jsxs)("div", {
          className: "field",
          children: [
            (0, O.jsx)("span", { children: "Level" }),
            (0, O.jsx)(Ss, {
              label: "Level",
              value: e.level,
              options: levels || wl,
              onChange: (r) => t({ level: r }),
            }),
          ],
        }),
      ],
    });
  }
  function Yv(e) {
    let t =
      Ih(e.name) ||
      (e.dept ? "" : "Select your department to find your courses.");
    return (
      t &&
        document
          .getElementById(Ih(e.name) ? "first-name" : "department")
          ?.focus(),
      t
    );
  }
  function $3({ value: e, change: t, error: a }) {
    let [o, r] = (0, ea.useState)(null);
    return (0, O.jsxs)("div", {
      className: "code-field",
      children: [
        (0, O.jsxs)("label", {
          className: `otp${a ? " invalid" : ""}`,
          htmlFor: "code",
          children: [
            (0, O.jsx)("span", {
              className: "sr-only",
              children: "Six-digit code",
            }),
            (0, O.jsx)("input", {
              id: "code",
              type: "text",
              "aria-invalid": !!a,
              "aria-describedby": a ? "code-error" : "demo-code",
              inputMode: "numeric",
              pattern: "[0-9]*",
              autoComplete: "off",
              value: e,
              onChange: (s) => t(s.target.value.replace(/\D/g, "").slice(0, 6)),
              onSelect: (s) => r(s.currentTarget.selectionStart),
              onBlur: () => r(null),
              onFocus: (s) => r(s.currentTarget.selectionStart),
              onClick: (s) => {
                let n = s.currentTarget,
                  i = Math.round(
                    ((s.clientX - n.getBoundingClientRect().left) /
                      n.clientWidth) *
                      6,
                  );
                (n.setSelectionRange(i, i), r(n.selectionStart));
              },
            }),
            Array.from({ length: 6 }, (s, n) =>
              (0, O.jsx)(
                "span",
                {
                  className: `code-box${o !== null && Math.min(o, 5) === n ? " current" : ""}`,
                  "aria-hidden": "true",
                  children: (0, O.jsx)(
                    ge.span,
                    {
                      initial: { y: e[n] ? 5 : 0, opacity: 0 },
                      animate: { y: 0, opacity: 1 },
                      transition: zt,
                      children: e[n],
                    },
                    e[n] || "blank",
                  ),
                },
                n,
              ),
            ),
          ],
        }),
        a &&
          (0, O.jsx)("p", {
            id: "code-error",
            role: "alert",
            className: "field-error",
            children: a,
          }),
      ],
    });
  }
  function eU({ sentAt: e, resend: t }) {
    let a = () =>
        Math.min(30, Math.max(0, Math.ceil((e + 3e4 - Date.now()) / 1e3))),
      [o, r] = (0, ea.useState)(a);
    return (
      (0, ea.useEffect)(() => {
        let s = window.setInterval(() => {
          let n = Math.max(0, Math.ceil((e + 3e4 - Date.now()) / 1e3));
          (r(n), n || window.clearInterval(s));
        }, 1e3);
        return () => window.clearInterval(s);
      }, [e]),
      (0, O.jsx)("div", {
        className: "auth-alternate code-resend",
        children: o
          ? `Resend code in 0:${String(o).padStart(2, "0")}`
          : (0, O.jsx)("button", {
              type: "button",
              className: "inline-action",
              onClick: t,
              children: "Resend code",
            }),
      })
    );
  }
  function tU(e) {
    if (!e) return;
    let t = window.matchMedia("(pointer: fine)").matches ? "input" : "h1",
      a = requestAnimationFrame(() =>
        e.querySelector(t)?.focus({ preventScroll: !0 }),
      );
    return () => cancelAnimationFrame(a);
  }
  function _E({ draft: e, profiles: t, onEdit: a, onExit: o, onComplete: r }) {
    let { mode: s, email: n, step: i } = e,
      [l, u] = (0, ea.useState)(""),
      [f, c] = (0, ea.useState)(1),
      [d, m] = (0, ea.useState)(!1),
      [y, g] = (0, ea.useState)(!1),
      [L, h] = (0, ea.useState)(""),
      [p, x] = (0, ea.useState)(!1),
      [v, b] = (0, ea.useState)(!1),
      T = (0, ea.useRef)(!0),
      C = St(),
      I = s === "sign-up",
      w = `${s}-${i}`,
      A = i === "email",
      N = i === "code",
      B = !I && t.length > 1,
      R = A
        ? I
          ? "Create your account"
          : "Welcome back"
        : N
          ? "Enter your code"
          : "Find your courses",
      X = A
        ? "Continue"
        : N
          ? I
            ? "Verify & continue"
            : "Sign in"
          : "Find my courses",
      ee = A ? 1 : N ? 2 : 3;
    (0, ea.useEffect)(() => {
      T.current = !0;
      let P = (q) => {
        q.key === "Escape" &&
          !document.querySelector("dialog[open]") &&
          ((T.current = !1), o());
      };
      return (
        document.addEventListener("keydown", P),
        () => {
          ((T.current = !1), document.removeEventListener("keydown", P));
        }
      );
    }, [o]);
    function xe() {
      (u(""), m(!1));
    }
    function E(P) {
      (xe(), a({ ...e, ...P }));
    }
    function V(P, q = !1) {
      (c(q ? -1 : 1),
        h(""),
        b(!1),
        E(P),
        window.scrollTo({ top: 0, behavior: "instant" }));
    }
    function K() {
      V({ step: "email", code: void 0, sentAt: void 0 }, !0);
    }
    function fe() {
      V(
        {
          ...id(I ? "sign-in" : "sign-up"),
          email: n,
          code: void 0,
          sentAt: void 0,
          dept: e.dept,
          level: e.level,
        },
        I,
      );
    }
    function ie() {
      let P = Ch;
      if (I) {
        let q = 1;
        do ((P = `student${q === 1 ? "" : q}@example.com`), q++);
        while (t.some((H) => H.email === P));
      }
      (E({ email: P }), document.getElementById("email")?.focus());
    }
    function ve(P, q) {
      u(P);
      let H = document.getElementById(q);
      (H?.focus(), q === "code" && H?.select());
    }
    async function Ve(P, q = 425) {
      y || (g(!0), await GE(C ? 85 : q), T.current && (g(!1), P()));
    }
    function rt(P) {
      if (P.length !== 6)
        return ve("Enter all six digits of your code.", "code");
      if (!e.sentAt || Date.now() - e.sentAt > 3e5)
        return ve(
          "This code has expired. Select Resend code for a new one.",
          "code",
        );
      let q = t.find((H) => H.email === n);
      Ve(() => {
        window.__lcuVerified(n);
      });
    }
    function Le(P) {
      if ((P.preventDefault(), !y))
        if ((xe(), A)) {
          let q = n.trim().toLowerCase();
          if (!q) return ve("Enter an email address to continue.", "email");
          if (
            !/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(q) ||
            document.querySelector("#email")?.validity.typeMismatch
          )
            return ve(
              "Enter a valid email, like student@example.com.",
              "email",
            );
          if (t.some((H) => H.email === q) === I)
            return (
              m(!0),
              ve(
                I
                  ? "A profile with this email already exists here."
                  : "No profile with this email on this device.",
                "email",
              )
            );
          Ve(() => V({ email: q, step: "code", ...Kv() }));
        } else if (N) rt(L);
        else {
          let q = Yv(e);
          if (q || !e.dept) {
            u(q);
            return;
          }
          let H = Xv(n, e.name.trim(), e.dept, e.level);
          Ve(() => r(H), 540);
        }
    }
    function F() {
      ((T.current = !1), o());
    }
    return (0, O.jsxs)("div", {
      className: "auth-page",
      children: [
        (0, O.jsxs)("header", {
          className: "auth-head",
          children: [
            (0, O.jsx)(Rn, { onClick: F }),
            (0, O.jsx)("button", {
              type: "button",
              "aria-label": "Close and return home",
              className: "icon-btn ringed",
              onClick: F,
              children: (0, O.jsx)(hr, { size: 20 }),
            }),
          ],
        }),
        (0, O.jsx)("main", {
          className: "auth-main",
          children: (0, O.jsx)(ge.div, {
            layout: "position",
            transition: vt,
            className: "auth-frame",
            children: (0, O.jsx)(Qt, {
              mode: "wait",
              custom: f,
              initial: !1,
              children: (0, O.jsxs)(
                ge.div,
                {
                  ref: tU,
                  custom: f,
                  className: `auth-stage stage-${i}`,
                  variants: {
                    in: (P) => ({ x: C ? 0 : P * 29, opacity: 0 }),
                    centre: {
                      x: 0,
                      opacity: 1,
                      transition: { ...vt, opacity: Jt },
                    },
                    out: (P) => ({
                      x: C ? 0 : -P * 19,
                      opacity: 0,
                      transition: { duration: C ? 0 : 0.135, ease: "easeOut" },
                    }),
                  },
                  initial: "in",
                  animate: "centre",
                  exit: "out",
                  children: [
                    (0, O.jsxs)("div", {
                      className: "auth-art",
                      children: [
                        !A &&
                          (0, O.jsx)("button", {
                            type: "button",
                            "aria-label": "Back to email",
                            className: "icon-btn back-email",
                            disabled: y,
                            onClick: K,
                            children: (0, O.jsx)(wn, { size: 21 }),
                          }),
                        (0, O.jsx)(gr, {
                          pose: N ? "mail" : I && A ? "hello" : "book",
                        }),
                      ],
                    }),
                    (0, O.jsxs)("div", {
                      className: "auth-intro",
                      children: [
                        (0, O.jsx)("h1", {
                          tabIndex: -1,
                          id: "auth-title",
                          children: R,
                        }),
                        A
                          ? (0, O.jsx)("p", {
                              children: e.saveOnEntry
                                ? "Keep this question in your revision list."
                                : I
                                  ? "Try the first answer in every course for free."
                                  : "Sign in to pick up where you left off.",
                            })
                          : N
                            ? (0, O.jsxs)("p", {
                                children: [
                                  "Enter the six-digit code sent to",
                                  (0, O.jsx)("br", {}),
                                  (0, O.jsxs)("button", {
                                    type: "button",
                                    className: "edit-email",
                                    onClick: K,
                                    disabled: y,
                                    "aria-label": `Change email: ${n}`,
                                    children: [
                                      (0, O.jsx)("span", { children: n }),
                                      (0, O.jsx)(En, { size: 13 }),
                                    ],
                                  }),
                                ],
                              })
                            : (0, O.jsx)("p", {
                                children:
                                  "Tell us a little about your semester.",
                              }),
                      ],
                    }),
                    (0, O.jsx)("form", {
                      onSubmit: Le,
                      noValidate: !0,
                      "aria-label": R,
                      autoComplete: "off",
                      children: (0, O.jsxs)("fieldset", {
                        disabled: y,
                        children: [
                          A
                            ? (0, O.jsxs)("div", {
                                className: "field",
                                children: [
                                  (0, O.jsxs)("div", {
                                    className: "label-line",
                                    children: [
                                      (0, O.jsx)("label", {
                                        htmlFor: "email",
                                        children: "Email address",
                                      }),
                                      (0, O.jsx)("button", {
                                        type: "button",
                                        className: "inline-action demo-fill",
                                        onClick: B ? () => x(!0) : ie,
                                        children: B
                                          ? (0, O.jsxs)(O.Fragment, {
                                              children: [
                                                "Saved profiles ",
                                                (0, O.jsx)(ms, { size: 14 }),
                                              ],
                                            })
                                          : "Use demo email",
                                      }),
                                    ],
                                  }),
                                  (0, O.jsx)("input", {
                                    id: "email",
                                    type: "email",
                                    className: "text-control",
                                    placeholder: "you@example.com",
                                    autoComplete: "off",
                                    autoCorrect: "off",
                                    autoCapitalize: "none",
                                    inputMode: "email",
                                    maxLength: 150,
                                    spellCheck: !1,
                                    value: n,
                                    onChange: (P) =>
                                      E({ email: P.target.value }),
                                    "aria-invalid": !!l,
                                    "aria-describedby": l
                                      ? "email-error"
                                      : "demo-notice",
                                  }),
                                  l &&
                                    (0, O.jsxs)("p", {
                                      role: "alert",
                                      className: "field-error",
                                      id: "email-error",
                                      children: [
                                        l,
                                        " ",
                                        d &&
                                          (0, O.jsx)("button", {
                                            type: "button",
                                            className: "inline-action",
                                            onClick: fe,
                                            children: I
                                              ? "Sign in instead"
                                              : "Create an account",
                                          }),
                                      ],
                                    }),
                                ],
                              })
                            : N
                              ? (0, O.jsxs)(O.Fragment, {
                                  children: [
                                    (0, O.jsxs)("div", {
                                      id: "demo-code",
                                      className: "demo-code",
                                      "aria-live": "polite",
                                      children: [
                                        (0, O.jsxs)("span", {
                                          children: [
                                            (0, O.jsx)(ps, { size: 17 }),
                                            v ? "New code" : "Demo code",
                                            " ",
                                            (0, O.jsxs)("strong", {
                                              children: [
                                                e.code?.slice(0, 3),
                                                " ",
                                                e.code?.slice(3),
                                              ],
                                            }),
                                          ],
                                        }),
                                        (0, O.jsx)("button", {
                                          type: "button",
                                          className: "inline-action",
                                          onClick: () => {
                                            e.code &&
                                              (xe(), h(e.code), rt(e.code));
                                          },
                                          children: "Use code",
                                        }),
                                      ],
                                    }),
                                    (0, O.jsx)($3, {
                                      value: L,
                                      error: l,
                                      change: (P) => {
                                        (xe(), h(P));
                                      },
                                    }),
                                  ],
                                })
                              : (0, O.jsx)(Zv, {
                                  values: e,
                                  onChange: E,
                                  error: l,
                                }),
                          (0, O.jsx)(ke, {
                            type: "submit",
                            className: "wide auth-submit",
                            arrow: !0,
                            variant: "ink",
                            busy: y,
                            children: X,
                          }),
                          A
                            ? (0, O.jsxs)("p", {
                                className: "auth-alternate",
                                children: [
                                  I
                                    ? "Already have an account?"
                                    : "New to LCU Prep?",
                                  " ",
                                  (0, O.jsx)("button", {
                                    type: "button",
                                    className: "inline-action",
                                    onClick: fe,
                                    children: I ? "Sign in" : "Sign up",
                                  }),
                                ],
                              })
                            : N
                              ? (0, O.jsx)(
                                  eU,
                                  {
                                    sentAt: e.sentAt || 0,
                                    resend: () => {
                                      (h(""),
                                        b(!0),
                                        E(Kv()),
                                        document
                                          .getElementById("code")
                                          ?.focus());
                                    },
                                  },
                                  e.sentAt,
                                )
                              : null,
                        ],
                      }),
                    }),
                    !N &&
                      (0, O.jsxs)("p", {
                        className: "demo-notice",
                        id: "demo-notice",
                        children: [
                          (0, O.jsx)(ps, { size: 15 }),
                          A
                            ? "Demo only. Use a sample email. Nothing is sent."
                            : "Sample courses only. Your profile stays in this browser.",
                        ],
                      }),
                  ],
                },
                w,
              ),
            }),
          }),
        }),
        (0, O.jsx)("div", {
          className: "auth-progress",
          role: "progressbar",
          "aria-label": I ? "Sign up" : "Sign in",
          "aria-valuemin": 1,
          "aria-valuemax": I ? 3 : 2,
          "aria-valuenow": ee,
          children: Array.from({ length: I ? 3 : 2 }, (P, q) =>
            (0, O.jsx)("span", { className: q < ee ? "filled" : "" }, q),
          ),
        }),
        (0, O.jsxs)(Tl, {
          open: p,
          onClose: () => x(!1),
          title: "Saved profiles",
          children: [
            (0, O.jsx)("p", {
              className: "form-caption",
              children: "Choose a profile on this browser to sign in.",
            }),
            t.map((P) =>
              (0, O.jsxs)(
                "button",
                {
                  type: "button",
                  className: "profile-option",
                  onClick: () => {
                    (E({ email: P.email }), x(!1));
                  },
                  children: [
                    (0, O.jsx)("span", {
                      className: "avatar",
                      children: P.name[0].toUpperCase(),
                    }),
                    (0, O.jsxs)("span", {
                      children: [
                        (0, O.jsxs)("strong", {
                          children: [P.name, P.email === Ch && " \xB7 Example"],
                        }),
                        (0, O.jsx)("small", { children: P.email }),
                      ],
                    }),
                    (0, O.jsx)(qt, { size: 17 }),
                  ],
                },
                P.email,
              ),
            ),
          ],
        }),
      ],
    });
  }
  var xr = j(oe());
  var vs = j(oe());
  var z = j(Pe());
  function Qv(e) {
    return {
      fontFamily: e.font === "Serif" ? "var(--serif)" : "var(--sans)",
      fontSize: e.size,
      lineHeight: { Tight: 1.35, Regular: 1.56, Wide: 1.82 }[e.spacing],
    };
  }
  function Jv({ kit: e, id: t }) {
    let a = e.user.saved.includes(t);
    return (0, z.jsx)("button", {
      type: "button",
      "aria-label": a ? "Remove saved question" : "Save question",
      "aria-pressed": a,
      className: `icon-btn bookmark-btn${a ? " marked" : ""}`,
      onClick: () => e.toggleSave(t),
      children: (0, z.jsx)(
        ge.span,
        {
          initial: { scale: 0.78, y: -2 },
          animate: { scale: 1, y: 0 },
          transition: { ...zt, damping: 22 },
          children: (0, z.jsx)(Mn, {
            size: 21,
            fill: a ? "currentColor" : "none",
          }),
        },
        String(a),
      ),
    });
  }
  function jE({ kit: e, id: t }) {
    return (0, z.jsxs)("div", {
      className: "reading-actions",
      children: [
        (0, z.jsx)("button", {
          className: "icon-btn type-tool",
          "aria-label": "Reading settings",
          type: "button",
          onClick: () => e.open({ name: "settings" }),
          children: "Aa",
        }),
        (0, z.jsx)(Jv, { kit: e, id: t }),
      ],
    });
  }
  function XE({ page: e, visible: t, kit: a }) {
    let o = St();
    return (0, z.jsx)(Qt, {
      mode: "wait",
      initial: !1,
      children: t
        ? (0, z.jsx)(
            ge.div,
            {
              className: "reading-answer",
              style: Qv(a.user.settings),
              initial: { opacity: 0, y: o ? 0 : 12 },
              animate: { opacity: 1, y: 0 },
              exit: { opacity: 0, transition: { duration: 0.09 } },
              transition: { ...vt, opacity: Jt },
              children: (0, z.jsx)(vh, { text: e.answer }),
            },
            "answer",
          )
        : (0, z.jsxs)(
            ge.div,
            {
              className: "recall",
              initial: { opacity: 0, y: 6 },
              animate: { opacity: 1, y: 0 },
              exit: { opacity: 0, transition: { duration: 0.09 } },
              transition: vt,
              children: [
                (0, z.jsx)(gr, { pose: "think" }),
                (0, z.jsx)("p", { children: "Try answering from memory." }),
              ],
            },
            "hidden",
          ),
    });
  }
  function WE({ kit: e, page: t }) {
    let { course: a, id: o, next: r } = t,
      { catalogue: s, user: n, open: i, read: l, navigate: u } = e,
      [f, c] = (0, vs.useState)(""),
      d = f !== o,
      m = a.questions[t.number - 1],
      y = Mt(s, r);
    (0, vs.useEffect)(() => {
      (window.scrollTo({ top: 0, behavior: "instant" }),
        document
          .getElementById("current-question")
          ?.focus({ preventScroll: !0 }));
    }, [o]);
    function g() {
      c(d ? o : "");
    }
    function L(h) {
      (c(""), l(h));
    }
    return (0, z.jsxs)("div", {
      className: "reading-room",
      children: [
        (0, z.jsx)("header", {
          className: "reader-head",
          children: (0, z.jsxs)("div", {
            className: "reader-bar",
            children: [
              (0, z.jsx)("button", {
                type: "button",
                className: "icon-btn reader-back",
                "aria-label": "Back to courses",
                onClick: () => u("study", !0),
                children: (0, z.jsx)(Dn, { size: 22 }),
              }),
              (0, z.jsxs)("button", {
                type: "button",
                className: "reader-switch",
                "aria-label": `Switch course, ${a.code}`,
                onClick: () => i({ name: "switch" }),
                children: [
                  (0, z.jsxs)("strong", {
                    children: [a.code, (0, z.jsx)(ms, { size: 13 })],
                  }),
                  (0, z.jsx)("small", { children: a.title }),
                ],
              }),
              (0, z.jsx)("button", {
                className: "icon-btn share-tool",
                type: "button",
                "aria-label": "Share course",
                onClick: () => i({ name: "share", course: a }),
                children: (0, z.jsx)(Bn, { size: 18 }),
              }),
              (0, z.jsx)(jE, { kit: e, id: o }),
            ],
          }),
        }),
        (0, z.jsxs)(
          ge.main,
          {
            className: "reader-body",
            initial: { opacity: 0.35, y: 6 },
            animate: { opacity: 1, y: 0 },
            transition: zt,
            children: [
              (0, z.jsxs)("div", {
                className: "reading-meta",
                children: [
                  (0, z.jsxs)("span", {
                    children: [
                      "Question ",
                      t.label,
                      " of ", a.questions.length,
                      t.isFree ? " \xB7 Free" : t.marks ? ` \xB7 ${t.marks} marks` : "",
                    ],
                  }),
                  (0, z.jsx)("button", {
                    className: "bare",
                    "aria-expanded": d,
                    type: "button",
                    onClick: g,
                    children: d
                      ? (0, z.jsxs)(z.Fragment, {
                          children: [
                            (0, z.jsx)(Al, { size: 16 }),
                            "Hide answer",
                          ],
                        })
                      : (0, z.jsxs)(z.Fragment, {
                          children: [
                            (0, z.jsx)(Jf, { size: 16 }),
                            "Show answer",
                          ],
                        }),
                  }),
                ],
              }),
              questionParts(m)?.length > 1 &&
                (0, z.jsx)(Ss, {
                  label: "Question part",
                  options: questionParts(m).map((_, index) => Tt(a, t.number, index)),
                  value: t.id,
                  onChange: L,
                  render: (h) => {
                    let p = Mt(s, h);
                    return `${p.label}${p.marks ? ` \xB7 ${p.marks} marks` : ""}`;
                  },
                }),
              (0, z.jsx)("h1", {
                id: "current-question",
                tabIndex: -1,
                children: t.prompt,
              }),
              (0, z.jsx)(XE, { page: t, kit: e, visible: d }),
            ],
          },
          o,
        ),
        (0, z.jsx)("footer", {
          className: "reader-foot",
          children: (0, z.jsxs)("div", {
            className: "reader-bar",
            children: [
              (0, z.jsxs)("button", {
                className: "bare index-trigger",
                type: "button",
                onClick: () => i({ name: "questions", course: a }),
                children: [(0, z.jsx)(kn, { size: 19 }), "Questions"],
              }),
              d
                ? (0, z.jsxs)(ke, {
                    variant: "ink",
                    onClick: () => (r ? L(r) : u("study", !0)),
                    children: [
                      y &&
                        !n.unlocked.includes(a.slug) &&
                        (0, z.jsx)(gs, { size: 15 }),
                      y
                        ? y.number === t.number
                          ? `Part ${y.label}`
                          : "Next question"
                        : "Finish course",
                      (0, z.jsx)(qt, { size: 17 }),
                    ],
                  })
                : (0, z.jsx)(ke, {
                    variant: "ink",
                    onClick: g,
                    children: "Show answer",
                  }),
            ],
          }),
        }),
      ],
    });
  }
  function KE({ kit: e }) {
    let { user: t, catalogue: a, navigate: o } = e,
      [r] = (0, vs.useState)(() =>
        t.saved
          .map((g) => Mt(a, g))
          .filter(
            (g) => !!g && (g.isFree || t.unlocked.includes(g.course.slug)),
          ),
      ),
      [s, n] = (0, vs.useState)(() =>
        Math.max(
          0,
          r.findIndex((g) => g.id === t.reviseAt),
        ),
      ),
      [i, l] = (0, vs.useState)(!1),
      u = r[s],
      f = s === r.length - 1;
    (0, vs.useEffect)(() => {
      window.scrollTo({ top: 0, behavior: "instant" });
    }, [s]);
    function c(g) {
      let L = r[g]?.id;
      e.update({ reviseAt: L && t.saved.includes(L) ? L : void 0 });
    }
    function d(g) {
      (c(g), n(g), l(!1));
    }
    function m() {
      o("study", !0);
    }
    function y() {
      (c(s), m());
    }
    return u
      ? (0, z.jsxs)("div", {
          className: "reading-room revise",
          children: [
            (0, z.jsx)("header", {
              className: "reader-head",
              children: (0, z.jsxs)("div", {
                className: "reader-bar",
                children: [
                  (0, z.jsx)("button", {
                    type: "button",
                    className: "bare pause",
                    onClick: y,
                    children: "Pause",
                  }),
                  (0, z.jsx)("span", {
                    className: "revise-title",
                    children: "Revision",
                  }),
                  (0, z.jsx)(jE, { kit: e, id: u.id }),
                ],
              }),
            }),
            (0, z.jsxs)(
              ge.main,
              {
                className: "reader-body",
                initial: { opacity: 0.4, x: 12 },
                animate: { opacity: 1, x: 0 },
                transition: vt,
                children: [
                  (0, z.jsxs)("div", {
                    className: "reading-meta",
                    children: [
                      (0, z.jsxs)("span", {
                        children: [u.course.code, " \xB7 Question ", u.label],
                      }),
                      (0, z.jsxs)("span", {
                        children: [s + 1, " of ", r.length],
                      }),
                    ],
                  }),
                  (0, z.jsx)("h1", { children: u.prompt }),
                  (0, z.jsx)(XE, { page: u, visible: i, kit: e }),
                ],
              },
              u.id,
            ),
            (0, z.jsx)("footer", {
              className: "reader-foot",
              children: (0, z.jsx)("div", {
                className: "reader-bar",
                children: i
                  ? (0, z.jsxs)(z.Fragment, {
                      children: [
                        (0, z.jsxs)("button", {
                          type: "button",
                          className: "bare",
                          onClick: () => {
                            (l(!1),
                              window.scrollTo({ top: 0, behavior: "instant" }));
                          },
                          children: [
                            (0, z.jsx)(Al, { size: 17 }),
                            "Hide answer",
                          ],
                        }),
                        (0, z.jsxs)(ke, {
                          variant: "ink",
                          onClick: () => d(s + 1),
                          children: [
                            f ? "Finish revision" : "Next question",
                            (0, z.jsx)(qt, { size: 16 }),
                          ],
                        }),
                      ],
                    })
                  : (0, z.jsx)(ke, {
                      variant: "ink",
                      className: "wide",
                      onClick: () => l(!0),
                      children: "Show answer",
                    }),
              }),
            }),
          ],
        })
      : (0, z.jsxs)("main", {
          className: "revision-done",
          children: [
            (0, z.jsx)(ge.div, {
              initial: { scale: 0.92, opacity: 0 },
              animate: { scale: 1, opacity: 1 },
              transition: vt,
              children: (0, z.jsx)(gr, { pose: "hello" }),
            }),
            (0, z.jsx)("h1", { children: "Revision complete" }),
            (0, z.jsxs)("p", {
              children: [
                "You reviewed ",
                r.length,
                " ",
                r.length === 1 ? "question" : "questions",
                " from memory.",
              ],
            }),
            (0, z.jsx)(ke, {
              variant: "ink",
              arrow: !0,
              onClick: m,
              children: "Back to courses",
            }),
            r.length > 0 &&
              (0, z.jsx)("button", {
                type: "button",
                className: "bare",
                onClick: () => d(0),
                children: "Revise again",
              }),
          ],
        });
  }
  var uo = j(oe());
  var M = j(Pe());
  function bh({ title: e, options: t, value: a, action: o }) {
    return (0, M.jsxs)("div", {
      className: "reading-option",
      children: [
        (0, M.jsx)("p", { children: e }),
        (0, M.jsx)(Ss, { label: e, options: t, value: a, onChange: o }),
      ],
    });
  }
  function ZE({ kit: e, appearanceOnly: t = !1 }) {
    let a = e.user.settings,
      o = (r) => e.update({ settings: { ...a, ...r } });
    return (0, M.jsxs)("div", {
      className: "reading-options",
      children: [
        (0, M.jsx)(bh, {
          title: "Appearance",
          options: ["System", "Light", "Dark"],
          value: a.theme,
          action: (r) => o({ theme: r }),
        }),
        !t &&
          (0, M.jsxs)(M.Fragment, {
            children: [
              (0, M.jsx)(bh, {
                title: "Answer typeface",
                options: ["Serif", "Sans serif"],
                value: a.font,
                action: (r) => o({ font: r }),
              }),
              (0, M.jsx)(bh, {
                title: "Text size",
                options: [15, 17, 19, 21, 23],
                value: a.size,
                action: (r) => o({ size: r }),
              }),
              (0, M.jsx)(bh, {
                title: "Line spacing",
                options: ["Tight", "Regular", "Wide"],
                value: a.spacing,
                action: (r) => o({ spacing: r }),
              }),
              (0, M.jsx)("blockquote", {
                style: Qv(a),
                children:
                  "Good planning connects what you want to achieve with what you do next.",
              }),
            ],
          }),
      ],
    });
  }
  function aU({ kit: e }) {
    let { user: t, signOut: a, open: o } = e;
    return (0, M.jsxs)("div", {
      className: "account-box",
      children: [
        (0, M.jsxs)("div", {
          className: "account-who",
          children: [
            (0, M.jsx)("span", {
              className: "avatar",
              children: t.name[0].toUpperCase(),
            }),
            (0, M.jsxs)("div", {
              children: [
                (0, M.jsx)("strong", { children: t.name }),
              (0, M.jsxs)("p", { children: [Pn[t.dept] || t.dept, " \xB7 ", t.level] }),
                (0, M.jsx)("p", { children: t.email }),
              ],
            }),
            (0, M.jsx)("button", {
              type: "button",
              className: "bare",
              onClick: () => o({ name: "edit", fromAccount: !0 }),
              children: "Edit",
            }),
          ],
        }),
        (0, M.jsx)(ZE, { kit: e, appearanceOnly: !0 }),
        (0, M.jsxs)("button", {
          type: "button",
          className: "account-link",
          onClick: () => o({ name: "settings", fromAccount: !0 }),
          children: [
            "Reading settings",
            (0, M.jsxs)("span", {
              children: [t.settings.font, ", ", t.settings.size],
            }),
            (0, M.jsx)(qt, { size: 16 }),
          ],
        }),
        (0, M.jsxs)("button", {
          type: "button",
          className: "account-link",
          onClick: () => o({ name: "access", fromAccount: !0 }),
          children: ["Payments and access", (0, M.jsx)(qt, { size: 16 })],
        }),
        e.isAdmin && (0, M.jsx)("button", {
          type: "button",
          className: "account-link",
          onClick: e.goAdmin,
          children: "Admin dashboard",
        }),
        (0, M.jsx)("button", {
          type: "button",
          className: "account-link",
          onClick: () => a(),
          children: "Sign out",
        }),
        (0, M.jsx)("p", {
          className: "device-message",
          children: "Your bookmarks and reading position sync to your account.",
        }),
      ],
    });
  }
  function oU({ kit: e }) {
    let { user: t, update: a, open: o, notify: r } = e,
      [s, n] = (0, uo.useState)({ name: t.name, dept: t.dept, level: t.level }),
      [i, l] = (0, uo.useState)("");
    return (0, M.jsxs)("form", {
      id: "edit-academics",
      noValidate: !0,
      onSubmit: (u) => {
        u.preventDefault();
        let f = Yv(s);
        if (f || !s.dept) {
          l(f);
          return;
        }
        (a({
          name: s.name.trim(),
          level: s.level,
          dept: s.dept,
          last: t.level === s.level && t.dept === s.dept ? t.last : void 0,
        }),
          o(null),
          r("Profile updated"));
      },
      children: [
        (0, M.jsx)("p", {
          className: "form-caption",
          children:
            "Changing your semester won\u2019t remove saved questions or course access.",
        }),
        (0, M.jsx)(Zv, {
          values: s,
          departments: e.departments,
          levels: e.levels,
          onChange: (u) => {
            (n({ ...s, ...u }), l(""));
          },
          error: i,
        }),
      ],
    });
  }
  function rU({ kit: e }) {
    return (0, M.jsxs)(M.Fragment, {
      children: [
        (0, M.jsx)("p", {
          className: "form-caption",
          children: e.user.saved.length
            ? "Open a question to read it, or revise with answers hidden."
            : "Tap the bookmark on a question to save it here.",
        }),
        (0, M.jsx)("div", {
          className: "saved-items",
          children: e.user.saved.map((t) => {
            let a = Mt(e.catalogue, t);
            return a
              ? (0, M.jsxs)(
                  ge.div,
                  {
                    layout: "position",
                    transition: zt,
                    className: "saved-item",
                    children: [
                      (0, M.jsxs)("button", {
                        type: "button",
                        className: "saved-item-body",
                        onClick: () => e.read(t),
                        children: [
                          (0, M.jsxs)("span", {
                            className: "book-meta",
                            children: [
                              a.course.code,
                              " \xB7 Question ",
                              a.label,
                            ],
                          }),
                          (0, M.jsx)("span", { children: a.prompt }),
                        ],
                      }),
                      (0, M.jsx)(Jv, { kit: e, id: t }),
                    ],
                  },
                  t,
                )
              : null;
          }),
        }),
      ],
    });
  }
  function sU({ kit: e, course: t }) {
    let { user: a, current: o, read: r, open: s } = e,
      [n, i] = (0, uo.useState)(!1),
      l = a.unlocked.includes(t.slug);
    return (0, M.jsxs)(M.Fragment, {
      children: [
        (0, M.jsx)("p", {
          className: "form-caption",
          children: l
            ? "All answers are unlocked."
            : "The first answer is free. Unlock the course for the rest.",
        }),
        (0, M.jsxs)("div", {
          className: "question-list-head",
          children: [
            (0, M.jsx)("h3", { children: "Questions" }),
            (0, M.jsxs)("div", {
              children: [
                (0, M.jsx)("button", {
                  type: "button",
                  "aria-label": "Share course",
                  className: "icon-btn",
                  onClick: () => s({ name: "share", course: t }),
                  children: (0, M.jsx)(Bn, { size: 17 }),
                }),
                (0, M.jsx)("button", {
                  type: "button",
                  "aria-label": n ? "Show question list" : "Show question grid",
                  className: "icon-btn",
                  onClick: () => i((u) => !u),
                  children: n
                    ? (0, M.jsx)(kn, { size: 18 })
                    : (0, M.jsx)($f, { size: 17 }),
                }),
              ],
            }),
          ],
        }),
        (0, M.jsx)("div", {
          className: n ? "question-grid" : "question-list",
          children: t.questions.map((u, f) => {
            let c = Tt(t, f + 1),
              d = o?.number === f + 1 && o?.course.slug === t.slug,
              m = a.saved.includes(c),
              y = !l && f > 0,
              g = a.read.includes(c);
            return (0, M.jsx)(
              "button",
              {
                type: "button",
                "aria-current": d || void 0,
                className: y ? "locked" : "",
                "aria-label": `Question ${f + 1}${y ? ", locked" : ": " + u.prompt}`,
                onClick: () => r(c),
                children: n
                  ? (0, M.jsxs)(M.Fragment, {
                      children: [
                        f + 1,
                        y
                          ? (0, M.jsx)(gs, { size: 11 })
                          : g && (0, M.jsx)(cs, { size: 13 }),
                      ],
                    })
                  : y
                    ? (0, M.jsxs)(M.Fragment, {
                        children: [
                          "Question ",
                          f + 1,
                          (0, M.jsx)(gs, { size: 15 }),
                        ],
                      })
                    : (0, M.jsxs)(M.Fragment, {
                        children: [
                          (0, M.jsx)("span", {
                            className: "item-number",
                            children: String(f + 1).padStart(2, "0"),
                          }),
                          (0, M.jsxs)("span", {
                            className: "question-name",
                            children: [
                              u.prompt,
                              (0, M.jsx)("small", {
                                children: [
                                  d && "Current",
                                  !f && "Free answer",
                                  g && !d && "Reviewed",
                                  m && "Saved",
                                ]
                                  .filter(Boolean)
                                  .join(" \xB7 "),
                              }),
                            ],
                          }),
                          (0, M.jsx)(qt, { size: 17 }),
                        ],
                      }),
              },
              c,
            );
          }),
        }),
      ],
    });
  }
  function nU({ kit: e, course: t }) {
    let a = e.offline
        ? t.code
        : e.shareLink(t),
      [o, r] = (0, uo.useState)(""),
      s = (0, uo.useRef)(null);
    async function n() {
      let i = !1;
      try {
        (await navigator.clipboard.writeText(a), (i = !0));
      } catch {
        s.current?.select();
        try {
          i = document.execCommand("copy");
        } catch {}
      }
      r(i ? "Copied" : "Select and copy the text above.");
    }
    return (0, M.jsxs)("div", {
      className: "share-panel",
      children: [
        (0, M.jsx)("p", {
          className: "form-caption",
          children: e.offline
            ? "In the offline demo, share the course code with someone using the same file."
            : "Anyone with the link can read the first answer for free. Your profile and progress aren\u2019t included.",
        }),
        (0, M.jsx)("input", {
          ref: s,
          readOnly: !0,
          className: "text-control",
          value: a,
          "aria-label": e.offline ? "Course code" : "Course link",
          onClick: (i) => i.currentTarget.select(),
        }),
        (0, M.jsxs)(ke, {
          variant: "ink",
          className: "wide",
          onClick: n,
          children: [
            o === "Copied"
              ? (0, M.jsx)(cs, { size: 18 })
              : (0, M.jsx)(Yf, { size: 16 }),
            o || (e.offline ? "Copy course code" : "Copy link"),
          ],
        }),
      ],
    });
  }
  function iU({ kit: e, options: t, selection: a, select: o }) {
    return (0, M.jsxs)(M.Fragment, {
      children: [
        (0, M.jsxs)("p", {
          className: "form-caption",
              children: "Choose one or more courses for a single payment.",
        }),
        t.map((r) => {
          let s = a.includes(r.slug),
            n = e.user.unlocked.includes(r.slug);
          return (0, M.jsxs)(
            "button",
            {
              type: "button",
              className: "course-row confirm-course",
              role: "checkbox",
              "aria-checked": s || n,
              disabled: n,
              onClick: () =>
                o(s ? a.filter((i) => i !== r.slug) : [...a, r.slug]),
              children: [
                (0, M.jsx)(Sh, { index: r.spine }),
                (0, M.jsxs)("span", {
                  className: "course-copy",
                  children: [
                    (0, M.jsxs)("span", {
                      className: "book-meta",
                      children: [r.code, " \xB7 ", n ? "Unlocked" : Ls(r.price)],
                    }),
                    (0, M.jsx)("strong", { children: r.title }),
                  ],
                }),
                s || n
                  ? (0, M.jsx)(_v, {})
                  : (0, M.jsx)("span", { className: "choose-box" }),
              ],
            },
            r.slug,
          );
        }),
      ],
    });
  }
  function YE({ kit: e, panel: t, selection: a, select: o }) {
    let {
        user: r,
        catalogue: s,
        courses: n,
        open: i,
        current: l,
        navigate: u,
        read: f,
        unlock: c,
      } = e,
      [d, m] = (0, uo.useState)(!1),
      y = St(),
      g = (0, uo.useRef)(0);
    (0, uo.useEffect)(() => () => window.clearTimeout(g.current), []);
    (0, uo.useEffect)(() => {
      if (!e.initialPayment) return;
      let active = true;
      const course = sd(s, e.initialPayment.courseIds[0]);
      void e.resumePayment().then(result => {
        if (active) i({ name: result === "success" ? "success" : "payment-pending", course });
      }).catch(() => { if (active) i({ name: "payment-pending", course }); });
      return () => { active = false; };
      // Resume only when the study surface is first mounted.
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    let L = t?.course || l?.course || n[0],
      h = (t?.course && !n.some((R) => R.slug === L.slug) ? [L, ...n] : n)
        .concat(s.filter(R => a.includes(R.slug) && R.slug !== t?.course?.slug && !n.some(C => C.slug === R.slug))),
      p = h.filter((R) => a.includes(R.slug)),
      x = Ls(p.reduce((sum, course) => sum + course.price, 0));
    function v() {
      i(t?.fromAccount ? { name: "account" } : null);
    }
    function b() {
      d || t?.name === "payment-processing" || i(null);
    }
    async function T() {
      if (!p.length || d || !t) return;
      // Native modal dialogs occupy the browser's top layer. Release the
      // checkout sheet before Paystack mounts its own payment interface.
      document.querySelector("dialog.dialog-layer[open]")?.close();
      i(null);
      m(!0);
      try {
        const result = await e.checkout(p.map(R => R.slug), () => i({ ...t, name: "payment-processing" }));
        if (result === "success") i({ ...t, name: "success" });
        else if (result === "pending") i({ ...t, name: "payment-pending" });
        else if (result === "failed") i({ ...t, name: "payment-error" });
      } finally { m(!1); }
    }
    async function retryPayment() {
      if (d || !t) return;
      m(!0);
      i({ ...t, name: "payment-processing" });
      try {
        const result = await e.resumePayment();
        i({ ...t, name: result === "success" ? "success" : "payment-pending" });
      } catch { i({ ...t, name: "payment-pending" }); }
      finally { m(!1); }
    }
    let C = (R) =>
        (0, M.jsx)("button", {
          className: "icon-btn sheet-back",
          "aria-label": "Back",
          disabled: d,
          onClick: R,
          children: (0, M.jsx)(Dn, { size: 20 }),
        }),
      I = "",
      w,
      A,
      N,
      B;
    switch ((t?.fromAccount && (B = C(v)), t?.name)) {
      case "account":
        ((I = "Your account"), (A = (0, M.jsx)(aU, { kit: e })));
        break;
      case "edit":
        ((I = "Edit profile"),
          (A = (0, M.jsx)(oU, { kit: e })),
          (N = (0, M.jsx)(ke, {
            variant: "ink",
            form: "edit-academics",
            type: "submit",
            children: "Save changes",
          })));
        break;
      case "settings":
        ((I = "Reading settings"),
          (A = (0, M.jsx)(ZE, { kit: e })),
          (N = (0, M.jsx)(ke, {
            variant: "ink",
            onClick: v,
            children: "Done",
          })));
        break;
      case "saved":
        ((I = "Saved questions"),
          (A = (0, M.jsx)(rU, { kit: e })),
          r.saved.length &&
            (N = (0, M.jsx)(ke, {
              variant: "ink",
              onClick: () => u("revision"),
              arrow: !0,
              children: r.reviseAt
                ? "Resume revision"
                : `Revise ${r.saved.length} ${r.saved.length === 1 ? "question" : "questions"}`,
            })));
        break;
      case "switch":
        ((I = "Switch course"),
          (A = n.map((R) =>
            (0, M.jsx)(
              nd,
              {
                course: R,
                user: r,
                active: l?.course.slug === R.slug,
                onClick: () => {
                  l?.course.slug === R.slug
                    ? b()
                    : f(
                        [...r.read]
                          .reverse()
                          .find((X) => X.startsWith(R.slug + "/")) || Tt(R),
                      );
                },
              },
              R.slug,
            ),
          )));
        break;
      case "questions":
        ((I = L.title),
          (w = L.code),
          (A = (0, M.jsx)(sU, { kit: e, course: L })),
          r.unlocked.includes(L.slug) ||
            (N = (0, M.jsxs)(ke, {
              variant: "ink",
              onClick: () => c(L),
              children: ["Unlock ", L.code, " \xB7 ", Ls(L.price)],
            })));
        break;
      case "share":
        ((I = `Share ${L.code}`), (A = (0, M.jsx)(nU, { kit: e, course: L })));
        break;
      case "access":
        ((I = "Payments and access"),
          (A = (0, M.jsxs)(M.Fragment, {
            children: [
              (0, M.jsx)("p", {
                className: "form-caption",
                children: r.unlocked.length
                  ? "Your unlocked courses."
                  : "No courses unlocked yet. The first answer in each course is free.",
              }),
              r.unlocked.map((R) => {
                let X = sd(s, R);
                return (
                  X &&
                  (0, M.jsx)(
                    nd,
                    {
                      course: X,
                      user: r,
                      onClick: () => i({ name: "questions", course: X }),
                    },
                    X.slug,
                  )
                );
              }),
            ],
          })),
          n.some((R) => !r.unlocked.includes(R.slug)) &&
            (N = (0, M.jsx)(ke, {
              variant: "ink",
              arrow: !0,
              onClick: () => c(),
              children: "Choose courses",
            })));
        break;
      case "unlock":
        ((I = "Choose courses"),
          (A = (0, M.jsx)(iU, { kit: e, options: h, selection: a, select: o })),
          (N = (0, M.jsx)(ke, {
            variant: "ink",
            arrow: !0,
            disabled: !p.length,
            onClick: () => i({ ...t, name: "checkout" }),
            children: p.length ? `Continue \xB7 ${x}` : "Select a course",
          })));
        break;
      case "checkout":
        ((I = "Checkout"),
          (B = C(() => i({ ...t, name: "unlock" }))),
          (A = (0, M.jsxs)(M.Fragment, {
            children: [
              (0, M.jsxs)("p", {
                className: "form-caption",
                children: [
                  p.length,
                  " ",
                  p.length === 1 ? "course" : "courses",
                  " selected",
                ],
              }),
              p.map((R) =>
                (0, M.jsxs)(
                  "div",
                  {
                    className: "order-line",
                    children: [
                      (0, M.jsxs)("span", {
                        children: [
                          (0, M.jsx)("small", { children: R.code }),
                          R.title,
                        ],
                      }),
                      (0, M.jsx)("span", { children: Ls(R.price) }),
                    ],
                  },
                  R.slug,
                ),
              ),
              (0, M.jsxs)("div", {
                className: "order-line order-total",
                children: [
                  (0, M.jsx)("strong", { children: "Total" }),
                  (0, M.jsx)("strong", { children: x }),
                ],
              }),
              (0, M.jsxs)("p", {
                className: "no-charge",
                children: [
                  (0, M.jsx)(ps, { size: 17 }),
                  "Continue to Paystack to complete your payment.",
                ],
              }),
            ],
          })),
          (N = (0, M.jsxs)(ke, {
            variant: "ink",
            busy: d,
            onClick: T,
            children: ["Pay with Paystack \xB7 ", x],
          })));
        break;
      case "payment-processing":
        I = "Processing payment";
        A = (0, M.jsxs)("div", {
          className: "access-success payment-status", role: "status", "aria-busy": true,
          children: [
            (0, M.jsx)("span", { className: "payment-spinner", "aria-hidden": true }),
            (0, M.jsx)("p", { children: "We’re confirming your payment and unlocking your courses." }),
            (0, M.jsx)("small", { children: "Please keep this page open for a moment." }),
          ],
        });
        break;
      case "payment-pending":
        I = "Payment still processing";
        A = (0, M.jsxs)("div", {
          className: "access-success payment-status", role: "status",
          children: [
            (0, M.jsx)("p", { children: "We couldn’t confirm your course access yet." }),
            (0, M.jsx)("small", { children: "If you’ve paid, don’t pay again. Check your status in a moment." }),
          ],
        });
        N = (0, M.jsx)(ke, { variant: "ink", onClick: retryPayment, children: "Check payment status" });
        break;
      case "payment-error":
        I = "Couldn’t open Paystack";
        A = (0, M.jsx)("p", { className: "form-caption", children: "Please return to checkout and try again." });
        N = (0, M.jsx)(ke, { variant: "ink", onClick: () => i({ ...t, name: "checkout" }), children: "Back to checkout" });
        break;
      case "success": {
        let R =
          t.target && p.some((X) => t.target?.startsWith(X.slug + "/"))
            ? t.target
            : p.length === 1
              ? Tt(p[0])
              : "";
        ((I = p.length === 1 ? "Course unlocked" : "Courses unlocked"),
          (A = (0, M.jsxs)("div", {
            className: "access-success",
            children: [
              (0, M.jsx)(_v, {}),
              (0, M.jsxs)("p", {
                children: [
                "You can now read all answers in ",
                  p.map((X) => X.code).join(", "),
                  ".",
                ],
              }),
              (0, M.jsx)("small", {
                children: "Your payment has been confirmed.",
              }),
            ],
          })),
          (N = (0, M.jsx)(ke, {
            variant: "ink",
            arrow: !0,
            onClick: () => {
              R ? u(`read/${R}`, !!l) : u("study", !0);
            },
            children: R ? "Start reading" : "Back to courses",
          })));
        break;
      }
    }
    return (0, M.jsx)(Tl, {
      title: I,
      eyebrow: w,
      open: !!t,
      onClose: b,
      footer: N,
      back: B,
      children: A,
    });
  }
  var _ = j(Pe());
  function lU() {
    return (0, _.jsxs)("svg", {
      width: "39",
      height: "42",
      viewBox: "0 0 44 46",
      "aria-hidden": "true",
      fill: "#fffefa",
      stroke: "#bcb9af",
      strokeWidth: "1.1",
      strokeLinecap: "round",
      children: [
        (0, _.jsx)("rect", {
          x: "5",
          y: "5",
          width: "25",
          height: "33",
          rx: "3",
          transform: "rotate(-14 19 22)",
        }),
        (0, _.jsx)("rect", {
          x: "11",
          y: "4",
          width: "24",
          height: "35",
          rx: "3",
          transform: "rotate(-5 23 22)",
        }),
        (0, _.jsxs)("g", {
          transform: "rotate(10 26 20)",
          children: [
            (0, _.jsx)("rect", {
              x: "14",
              y: "3",
              width: "24",
              height: "35",
              rx: "3",
            }),
            (0, _.jsx)("path", { d: "M19 13h6m-6 5h6m-6 6h14m-14 5h12" }),
            (0, _.jsx)("path", {
              stroke: "none",
              fill: "#3049df",
              d: "M27 2.5h8V19l-4-3-4 3Z",
            }),
          ],
        }),
      ],
    });
  }
  function uU({ kit: e }) {
    let { user: t, catalogue: a, courses: o, read: r, open: s } = e,
      [n, i] = (0, xr.useState)(o[0].code),
      l = o.find((c) => c.code === n) || o[0],
      u = Mt(a, Tt(l)),
      f =
        u.answer.match(/^[^.\n]+\.?/)?.[0] ||
        u.answer.split(`
`)[0];
    return (0, _.jsxs)(_.Fragment, {
      children: [
        (0, _.jsxs)("header", {
          className: "semester-label",
          children: [
            (0, _.jsx)("h1", { tabIndex: -1, children: "Your semester" }),
            (0, _.jsxs)("button", {
              type: "button",
              className: "bare edit-program",
              "aria-label": `Edit semester: ${t.dept} ${t.level}`,
              onClick: () => s({ name: "edit" }),
              children: [
                t.dept,
                " \xB7 ",
                t.level,
                (0, _.jsx)(En, { size: 13 }),
              ],
            }),
          ],
        }),
        (0, _.jsx)("p", {
          className: "first-free",
          children: "The first answer in each course is free.",
        }),
        (0, _.jsx)(Ss, {
          label: "Course previews",
          value: l.code,
          options: o.map((c) => c.code),
          onChange: i,
        }),
        (0, _.jsx)(Qt, {
          initial: !1,
          mode: "wait",
          children: (0, _.jsxs)(
            ge.div,
            {
              className: "featured-question",
              "aria-live": "polite",
              initial: { opacity: 0, y: 6 },
              animate: { opacity: 1, y: 0 },
              exit: { opacity: 0, y: -3, transition: { duration: 0.105 } },
              transition: { ...zt, opacity: Jt },
              children: [
                (0, _.jsxs)("p", {
                  className: "book-meta",
                  children: ["Question ", u.label, u.marks ? ` \xB7 ${u.marks} marks` : ""],
                }),
                (0, _.jsx)("h2", { children: u.prompt }),
                (0, _.jsx)("p", { className: "intro-paragraph", children: f }),
                (0, _.jsx)(ke, {
                  className: "wide",
                  variant: "ink",
                  arrow: !0,
                  onClick: () => r(u.id),
                  children: "Read free answer",
                }),
              ],
            },
            l.slug,
          ),
        }),
      ],
    });
  }
  function fU({ kit: e }) {
    const reducedMotion = St();
    let {
        catalogue: t,
        user: a,
        read: o,
        dark: r,
        open: s,
        update: n,
        unlock: i,
        courses: l,
        navigate: u,
      } = e,
      f = Mt(t, a.last),
      c = a.saved.length,
      d = l.length > 0 && l.every((m) => a.unlocked.includes(m.slug));
    return (0, _.jsxs)("div", {
      className: "semester",
      children: [
        (0, _.jsxs)("header", {
          className: "study-header",
          children: [
            (0, _.jsx)(Rn, { onClick: () => u("home") }),
            (0, _.jsxs)("div", {
              className: "study-tools",
              children: [
                (0, _.jsx)("button", {
                  type: "button",
                  className: "icon-btn",
                  "aria-label": r ? "Use light theme" : "Use dark theme",
                  onClick: () =>
                    n({
                      settings: { ...a.settings, theme: r ? "Light" : "Dark" },
                    }),
                  children: (0, _.jsx)(
                    ge.span,
                    {
                      initial: { opacity: 0.5, rotate: -42, scale: 0.82 },
                      animate: { opacity: 1, rotate: 0, scale: 1 },
                      transition: zt,
                      children: r
                        ? (0, _.jsx)(od, { size: 21 })
                        : (0, _.jsx)(td, { size: 21 }),
                    },
                    String(r),
                  ),
                }),
                (0, _.jsx)("button", {
                  type: "button",
                  className: "avatar",
                  "aria-label": `Your account, ${a.name}`,
                  onClick: () => s({ name: "account" }),
                  children: a.name[0].toUpperCase(),
                }),
              ],
            }),
          ],
        }),
        (0, _.jsxs)("main", {
          className: "semester-layout",
          children: [
            (0, _.jsx)(ge.section, {
              className: "focus-sheet",
              initial: { opacity: 0, y: 11 },
              animate: { opacity: 1, y: 0 },
              transition: { ...vt, opacity: Jt },
              children: f
                ? (0, _.jsxs)("div", {
                    className: "resume",
                    children: [
                      (0, _.jsxs)("div", {
                        className: "where-stopped",
                        children: [
                          (0, _.jsx)(xs, { size: 17 }),
                          "Where you stopped",
                        ],
                      }),
                      (0, _.jsxs)("div", {
                        className: "resume-heading",
                        children: [
                          (0, _.jsx)("h1", {
                            tabIndex: -1,
                            children: (0, _.jsx)("a", {
                              href: `/dashboard?read=${encodeURIComponent(f.id)}`,
                              onClick: (event) => { event.preventDefault(); o(f.id); },
                              children: f.course.questions[f.number - 1]?.parts?.length > 1
                                ? f.course.questions[f.number - 1]?.stem || f.prompt
                                : f.prompt,
                            }),
                          }),
                          (0, _.jsx)(gr, {}),
                        ],
                      }),
                      (0, _.jsxs)("p", {
                        className: "book-meta",
                        children: [
                          f.course.code,
                          " ",
                          (0, _.jsx)("span", { children: "\xB7" }),
                          " Question ",
                          f.number,
                          " of ", f.course.questions.length,
                        ],
                      }),
                      (0, _.jsx)(ke, {
                        className: "wide",
                        variant: "ink",
                        arrow: !0,
                        onClick: () => o(f.id),
                        children: "Continue reading",
                      }),
                    ],
                  })
                : l.length ? (0, _.jsx)(uU, { kit: e }, `${a.dept}-${a.level}`)
                  : (0, _.jsxs)("div", { className: "semester-empty", children: [
                    (0, _.jsx)(ge.img, { className: "semester-empty-mascot", src: "/mascot-empty-box.webp", alt: "",
                      initial: reducedMotion ? false : { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, transition: { duration: reducedMotion ? 0 : 0.35 } }),
                    (0, _.jsx)("p", { className: "semester-empty-label", children: "Your semester" }),
                    (0, _.jsx)("h1", { children: "Your courses are coming soon." }),
                    (0, _.jsx)("p", { className: "semester-empty-description", children: "We’re preparing the courses for your semester. Check back here when they’re published." }),
                    (0, _.jsx)("button", { className: "btn btn-ink wide", onClick: () => s({ name: "edit" }), children: "Edit semester" }),
                    e.hasArchived && (0, _.jsx)("button", { className: "bare semester-archive-link", onClick: () => u("archive"), children: "Past saved questions" })
                  ] }),
            }),
            (0, _.jsxs)(ge.section, {
              className: "library",
              hidden: !l.length,
              initial: { opacity: 0, y: 11 },
              animate: { opacity: 1, y: 0 },
              transition: { ...vt, delay: 0.07 },
              children: [
                c > 0 &&
                  (0, _.jsxs)("div", {
                    className: "saved-shelf",
                    children: [
                      (0, _.jsxs)("button", {
                        type: "button",
                        className: "saved-link",
                        onClick: () => s({ name: "saved" }),
                        children: [
                          (0, _.jsx)(lU, {}),
                          c,
                          " saved ",
                          c === 1 ? "question" : "questions",
                        ],
                      }),
                      (0, _.jsxs)("button", {
                        type: "button",
                        className: "bare",
                        onClick: () => u("revision"),
                        children: [
                          a.reviseAt ? "Resume" : "Revise",
                          " ",
                          (0, _.jsx)(qt, { size: 17 }),
                        ],
                      }),
                    ],
                  }),
                (0, _.jsxs)("div", {
                  className: "library-top",
                  children: [
                    (0, _.jsx)("h2", { children: "Your courses" }),
                    !l.length ? null : d
                      ? (0, _.jsxs)("button", {
                          type: "button",
                          className: "bare",
                          onClick: () => s({ name: "access" }),
                          children: [
                            (0, _.jsx)(pr, { size: 16 }),
                            "All unlocked",
                          ],
                        })
                      : (0, _.jsxs)("button", {
                          type: "button",
                          className: "bare",
                          onClick: () => i(),
                          children: [
                            (0, _.jsx)(pr, { size: 16 }),
                            a.unlocked.length
                              ? "Unlock more"
                              : "Choose courses",
                          ],
                        }),
                  ],
                }),
                !l.length && (0, _.jsx)("p", { className: "form-caption", children: "No published courses are available for this semester yet." }),
                (0, _.jsx)("div", {
                  className: "library-list",
                  children: l.map((m, y) =>
                    (0, _.jsx)(
                      ge.div,
                      {
                        initial: { opacity: 0, y: 9 },
                        animate: { opacity: 1, y: 0 },
                        transition: { ...vt, delay: 0.09 + y * 0.05 },
                        children: (0, _.jsx)(nd, {
                          course: m,
                          user: a,
                          onClick: () => s({ name: "questions", course: m }),
                        }),
                      },
                      m.slug,
                    ),
                  ),
                }),
                (0, _.jsxs)("p", {
                  className: "demo-flag",
                  children: [
                    e.syncStatus === "offline" ? "Progress saved on this device · Sync pending" :
                      e.syncStatus === "syncing" || e.syncStatus === "loading" ? "Syncing progress…" : "Progress synced",
                  ],
                }),
                e.hasArchived && (0, _.jsx)("button", { className: "bare semester-archive-link", onClick: () => u("archive"), children: "Past saved questions" }),
              ],
            }),
          ],
        }),
      ],
    });
  }
  function QE(e) {
    let { user: t, update: a, navigate: o, catalogue: r, where: s } = e,
      [n, i] = (0, xr.useState)(() => e.initialPayment
        ? { name: "payment-processing", course: sd(r, e.initialPayment.courseIds[0]) }
        : e.initialCourse
        ? { name: "questions", course: sd(r, e.initialCourse) }
        : e.initialPanel === "saved" ? { name: "saved" } : null),
      [l, u] = (0, xr.useState)(() => e.initialPayment?.courseIds || []),
      m = St(),
      y = rd(r.filter(course => course.isCurrent), t.dept, t.level),
      g = s.startsWith("read/") ? Mt(r, s.slice(5)) : void 0,
      L = g ? "reader" : s === "revision" ? "revision" : "semester";
    (0, xr.useEffect)(() => {
      let C = () => i(null);
      return (window.addEventListener("popstate", C), () => window.removeEventListener("popstate", C));
    }, []);
    function h(C) {
      window.toast(C);
    }
    function p(C, I = !1) {
      (i(null), o(C, I));
    }
    function x(C, I) {
      (u(C ? [C.slug] : []), i({ name: "unlock", course: C, target: I }));
    }
    function v(C) {
      let I = Mt(r, C);
      I &&
        (I.isFree || t.unlocked.includes(I.course.slug)
          ? p(`read/${C}`, !!g)
          : x(I.course, C));
    }
    function b(C) {
      let I = t.saved.includes(C);
      (a({
        reviseAt: void 0,
        saved: I ? t.saved.filter((w) => w !== C) : [C, ...t.saved],
      }),
        n ||
          h(
            I ? "Removed from saved questions" : "Question saved for revision",
          ));
    }
    let T = {
      ...e,
      navigate: p,
      courses: y,
      current: g,
      open: i,
      read: v,
      unlock: x,
      toggleSave: b,
      notify: h,
    };
    return (0, _.jsxs)("div", {
      className: "study-app",
      children: [
        (0, _.jsx)(Qt, {
          mode: "wait",
          initial: !1,
          onExitComplete: () =>
            window.scrollTo({ top: 0, behavior: "instant" }),
          children: (0, _.jsx)(
            ge.div,
            {
              initial: m ? !1 : { opacity: 0, x: L === "semester" ? -12 : 14 },
              animate: { opacity: 1, x: 0 },
              exit: { opacity: 0, transition: { duration: m ? 0 : 0.115 } },
              transition: { ...vt, opacity: Jt },
              children: g
                ? (0, _.jsx)(WE, { kit: T, page: g })
                : L === "revision"
                  ? (0, _.jsx)(KE, { kit: T })
                  : (0, _.jsx)(fU, { kit: T }),
            },
            L,
          ),
        }),
        (0, _.jsx)(YE, { kit: T, panel: n, selection: l, select: u }),
      ],
    });
  }

  ReferenceScholar = gr;
  ReferenceBook = Sh;
  ReferenceBrand = Rn;
  mountReferenceStudy = function (element, initial) {
    const root = (0, oB.createRoot)(element);
    const render = props => root.render((0, D.jsx)("div", {
      className: "lcu",
      "data-theme": props.dark ? "dark" : "light",
      children: (0, D.jsx)(QE, props)
    }));
    render(initial);
    return { update: render, unmount: () => root.unmount() };
  };
  return function mountLanding(element, initial) {
    const root = (0, oB.createRoot)(element);
    const render = props => root.render((0, D.jsx)("div", {
      className: "lcu", "data-theme": "light",
      children: (0, D.jsx)(NE, { ...props, offline: true })
    }));
    render(initial);
    return { update: render, unmount: () => root.unmount() };
  };
})();
export default referenceLanding;
export { ReferenceScholar, ReferenceBook, ReferenceBrand, mountReferenceStudy };
