var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __esm = (fn, res, err) => function __init() {
  if (err) throw err[0];
  try {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  } catch (e) {
    throw err = [e], e;
  }
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// node_modules/@series-inc/rundot-game-sdk/dist/dist-DxOnYUkS.js
var dist_DxOnYUkS_exports = {};
__export(dist_DxOnYUkS_exports, {
  Filter: () => Filter,
  ProfanityFilter: () => Filter,
  SeverityLevel: () => SeverityLevel,
  checkProfanity: () => checkProfanity,
  checkProfanityAsync: () => checkProfanityAsync,
  isWordProfane: () => isWordProfane,
  useProfanityChecker: () => useProfanityChecker
});
function createFilterConfig(config) {
  var _a;
  const effective = __spreadProps(__spreadValues({}, config != null ? config : {}), {
    ignoreWords: globalWhitelist_default.whitelist,
    fuzzyToleranceLevel: (_a = config == null ? void 0 : config.fuzzyToleranceLevel) != null ? _a : 0.8
  });
  if (effective.allowObfuscatedMatch && effective.wordBoundaries) console.warn("[Glin-Profanity] Obfuscated match enabled \u2192 wordBoundaries will be ignored internally.");
  return effective;
}
function checkProfanity(text, config) {
  var _a;
  const checkResult = new Filter(createFilterConfig(config)).checkProfanity(text);
  const filteredWords = (config == null ? void 0 : config.minSeverity) && checkResult.severityMap ? checkResult.profaneWords.filter((word) => checkResult.severityMap && checkResult.severityMap[word] >= config.minSeverity) : checkResult.profaneWords;
  const autoReplaced = (config == null ? void 0 : config.autoReplace) && checkResult.processedText ? checkResult.processedText : text;
  (_a = config == null ? void 0 : config.customActions) == null || _a.call(config, checkResult);
  return __spreadProps(__spreadValues({}, checkResult), {
    filteredWords,
    autoReplaced
  });
}
function checkProfanityAsync(text, config) {
  return __async(this, null, function* () {
    return Promise.resolve(checkProfanity(text, config));
  });
}
function isWordProfane(word, config) {
  return checkProfanity(word, config).containsProfanity;
}
var __create, __defProp2, __defProps, __getOwnPropDesc, __getOwnPropDescs, __getOwnPropNames2, __getOwnPropSymbols, __getProtoOf, __hasOwnProp, __propIsEnum, __defNormalProp, __spreadValues, __spreadProps, __commonJS, __copyProps, __toESM, __async, require_react_production_min, require_react, dictionary_default, SeverityLevel, POSITIVE_INDICATORS, NEGATIVE_INDICATORS, GAMING_POSITIVE, POSITIVE_PHRASES, NEGATIVE_PHRASES, ContextAnalyzer, Filter, globalWhitelist_default, import_react, useProfanityChecker;
var init_dist_DxOnYUkS = __esm({
  "node_modules/@series-inc/rundot-game-sdk/dist/dist-DxOnYUkS.js"() {
    __create = Object.create;
    __defProp2 = Object.defineProperty;
    __defProps = Object.defineProperties;
    __getOwnPropDesc = Object.getOwnPropertyDescriptor;
    __getOwnPropDescs = Object.getOwnPropertyDescriptors;
    __getOwnPropNames2 = Object.getOwnPropertyNames;
    __getOwnPropSymbols = Object.getOwnPropertySymbols;
    __getProtoOf = Object.getPrototypeOf;
    __hasOwnProp = Object.prototype.hasOwnProperty;
    __propIsEnum = Object.prototype.propertyIsEnumerable;
    __defNormalProp = (obj, key, value) => key in obj ? __defProp2(obj, key, {
      enumerable: true,
      configurable: true,
      writable: true,
      value
    }) : obj[key] = value;
    __spreadValues = (a, b) => {
      for (var prop in b || (b = {})) if (__hasOwnProp.call(b, prop)) __defNormalProp(a, prop, b[prop]);
      if (__getOwnPropSymbols) {
        for (var prop of __getOwnPropSymbols(b)) if (__propIsEnum.call(b, prop)) __defNormalProp(a, prop, b[prop]);
      }
      return a;
    };
    __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
    __commonJS = (cb, mod) => function __require() {
      return mod || (0, cb[__getOwnPropNames2(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    };
    __copyProps = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from)) if (!__hasOwnProp.call(to, key) && key !== except) __defProp2(to, key, {
          get: () => from[key],
          enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
        });
      }
      return to;
    };
    __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule ? __defProp2(target, "default", {
      value: mod,
      enumerable: true
    }) : target, mod));
    __async = (__this, __arguments, generator) => {
      return new Promise((resolve, reject2) => {
        var fulfilled = (value) => {
          try {
            step(generator.next(value));
          } catch (e) {
            reject2(e);
          }
        };
        var rejected = (value) => {
          try {
            step(generator.throw(value));
          } catch (e) {
            reject2(e);
          }
        };
        var step = (x) => x.done ? resolve(x.value) : Promise.resolve(x.value).then(fulfilled, rejected);
        step((generator = generator.apply(__this, __arguments)).next());
      });
    };
    require_react_production_min = __commonJS({ "../../node_modules/react/cjs/react.production.min.js"(exports) {
      "use strict";
      var l = /* @__PURE__ */ Symbol.for("react.element");
      var n = /* @__PURE__ */ Symbol.for("react.portal");
      var p = /* @__PURE__ */ Symbol.for("react.fragment");
      var q = /* @__PURE__ */ Symbol.for("react.strict_mode");
      var r2 = /* @__PURE__ */ Symbol.for("react.profiler");
      var t = /* @__PURE__ */ Symbol.for("react.provider");
      var u = /* @__PURE__ */ Symbol.for("react.context");
      var v = /* @__PURE__ */ Symbol.for("react.forward_ref");
      var w = /* @__PURE__ */ Symbol.for("react.suspense");
      var x = /* @__PURE__ */ Symbol.for("react.memo");
      var y = /* @__PURE__ */ Symbol.for("react.lazy");
      var z = Symbol.iterator;
      function A(a) {
        if (null === a || "object" !== typeof a) return null;
        a = z && a[z] || a["@@iterator"];
        return "function" === typeof a ? a : null;
      }
      var B = {
        isMounted: function() {
          return false;
        },
        enqueueForceUpdate: function() {
        },
        enqueueReplaceState: function() {
        },
        enqueueSetState: function() {
        }
      };
      var C = Object.assign;
      var D = {};
      function E(a, b, e) {
        this.props = a;
        this.context = b;
        this.refs = D;
        this.updater = e || B;
      }
      E.prototype.isReactComponent = {};
      E.prototype.setState = function(a, b) {
        if ("object" !== typeof a && "function" !== typeof a && null != a) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
        this.updater.enqueueSetState(this, a, b, "setState");
      };
      E.prototype.forceUpdate = function(a) {
        this.updater.enqueueForceUpdate(this, a, "forceUpdate");
      };
      function F() {
      }
      F.prototype = E.prototype;
      function G(a, b, e) {
        this.props = a;
        this.context = b;
        this.refs = D;
        this.updater = e || B;
      }
      var H = G.prototype = new F();
      H.constructor = G;
      C(H, E.prototype);
      H.isPureReactComponent = true;
      var I = Array.isArray;
      var J = Object.prototype.hasOwnProperty;
      var K2 = { current: null };
      var L = {
        key: true,
        ref: true,
        __self: true,
        __source: true
      };
      function M(a, b, e) {
        var d, c2 = {}, k2 = null, h = null;
        if (null != b) for (d in void 0 !== b.ref && (h = b.ref), void 0 !== b.key && (k2 = "" + b.key), b) J.call(b, d) && !L.hasOwnProperty(d) && (c2[d] = b[d]);
        var g = arguments.length - 2;
        if (1 === g) c2.children = e;
        else if (1 < g) {
          for (var f = Array(g), m2 = 0; m2 < g; m2++) f[m2] = arguments[m2 + 2];
          c2.children = f;
        }
        if (a && a.defaultProps) for (d in g = a.defaultProps, g) void 0 === c2[d] && (c2[d] = g[d]);
        return {
          $$typeof: l,
          type: a,
          key: k2,
          ref: h,
          props: c2,
          _owner: K2.current
        };
      }
      function N(a, b) {
        return {
          $$typeof: l,
          type: a.type,
          key: b,
          ref: a.ref,
          props: a.props,
          _owner: a._owner
        };
      }
      function O(a) {
        return "object" === typeof a && null !== a && a.$$typeof === l;
      }
      function escape2(a) {
        var b = {
          "=": "=0",
          ":": "=2"
        };
        return "$" + a.replace(/[=:]/g, function(a2) {
          return b[a2];
        });
      }
      var P = /\/+/g;
      function Q(a, b) {
        return "object" === typeof a && null !== a && null != a.key ? escape2("" + a.key) : b.toString(36);
      }
      function R(a, b, e, d, c2) {
        var k2 = typeof a;
        if ("undefined" === k2 || "boolean" === k2) a = null;
        var h = false;
        if (null === a) h = true;
        else switch (k2) {
          case "string":
          case "number":
            h = true;
            break;
          case "object":
            switch (a.$$typeof) {
              case l:
              case n:
                h = true;
            }
        }
        if (h) return h = a, c2 = c2(h), a = "" === d ? "." + Q(h, 0) : d, I(c2) ? (e = "", null != a && (e = a.replace(P, "$&/") + "/"), R(c2, b, e, "", function(a2) {
          return a2;
        })) : null != c2 && (O(c2) && (c2 = N(c2, e + (!c2.key || h && h.key === c2.key ? "" : ("" + c2.key).replace(P, "$&/") + "/") + a)), b.push(c2)), 1;
        h = 0;
        d = "" === d ? "." : d + ":";
        if (I(a)) for (var g = 0; g < a.length; g++) {
          k2 = a[g];
          var f = d + Q(k2, g);
          h += R(k2, b, e, f, c2);
        }
        else if (f = A(a), "function" === typeof f) for (a = f.call(a), g = 0; !(k2 = a.next()).done; ) k2 = k2.value, f = d + Q(k2, g++), h += R(k2, b, e, f, c2);
        else if ("object" === k2) throw b = String(a), Error("Objects are not valid as a React child (found: " + ("[object Object]" === b ? "object with keys {" + Object.keys(a).join(", ") + "}" : b) + "). If you meant to render a collection of children, use an array instead.");
        return h;
      }
      function S(a, b, e) {
        if (null == a) return a;
        var d = [], c2 = 0;
        R(a, d, "", "", function(a2) {
          return b.call(e, a2, c2++);
        });
        return d;
      }
      function T2(a) {
        if (-1 === a._status) {
          var b = a._result;
          b = b();
          b.then(function(b2) {
            if (0 === a._status || -1 === a._status) a._status = 1, a._result = b2;
          }, function(b2) {
            if (0 === a._status || -1 === a._status) a._status = 2, a._result = b2;
          });
          -1 === a._status && (a._status = 0, a._result = b);
        }
        if (1 === a._status) return a._result.default;
        throw a._result;
      }
      var U = { current: null };
      var V = { transition: null };
      var W = {
        ReactCurrentDispatcher: U,
        ReactCurrentBatchConfig: V,
        ReactCurrentOwner: K2
      };
      function X() {
        throw Error("act(...) is not supported in production builds of React.");
      }
      exports.Children = {
        map: S,
        forEach: function(a, b, e) {
          S(a, function() {
            b.apply(this, arguments);
          }, e);
        },
        count: function(a) {
          var b = 0;
          S(a, function() {
            b++;
          });
          return b;
        },
        toArray: function(a) {
          return S(a, function(a2) {
            return a2;
          }) || [];
        },
        only: function(a) {
          if (!O(a)) throw Error("React.Children.only expected to receive a single React element child.");
          return a;
        }
      };
      exports.Component = E;
      exports.Fragment = p;
      exports.Profiler = r2;
      exports.PureComponent = G;
      exports.StrictMode = q;
      exports.Suspense = w;
      exports.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = W;
      exports.act = X;
      exports.cloneElement = function(a, b, e) {
        if (null === a || void 0 === a) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + a + ".");
        var d = C({}, a.props), c2 = a.key, k2 = a.ref, h = a._owner;
        if (null != b) {
          void 0 !== b.ref && (k2 = b.ref, h = K2.current);
          void 0 !== b.key && (c2 = "" + b.key);
          if (a.type && a.type.defaultProps) var g = a.type.defaultProps;
          for (f in b) J.call(b, f) && !L.hasOwnProperty(f) && (d[f] = void 0 === b[f] && void 0 !== g ? g[f] : b[f]);
        }
        var f = arguments.length - 2;
        if (1 === f) d.children = e;
        else if (1 < f) {
          g = Array(f);
          for (var m2 = 0; m2 < f; m2++) g[m2] = arguments[m2 + 2];
          d.children = g;
        }
        return {
          $$typeof: l,
          type: a.type,
          key: c2,
          ref: k2,
          props: d,
          _owner: h
        };
      };
      exports.createContext = function(a) {
        a = {
          $$typeof: u,
          _currentValue: a,
          _currentValue2: a,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
          _defaultValue: null,
          _globalName: null
        };
        a.Provider = {
          $$typeof: t,
          _context: a
        };
        return a.Consumer = a;
      };
      exports.createElement = M;
      exports.createFactory = function(a) {
        var b = M.bind(null, a);
        b.type = a;
        return b;
      };
      exports.createRef = function() {
        return { current: null };
      };
      exports.forwardRef = function(a) {
        return {
          $$typeof: v,
          render: a
        };
      };
      exports.isValidElement = O;
      exports.lazy = function(a) {
        return {
          $$typeof: y,
          _payload: {
            _status: -1,
            _result: a
          },
          _init: T2
        };
      };
      exports.memo = function(a, b) {
        return {
          $$typeof: x,
          type: a,
          compare: void 0 === b ? null : b
        };
      };
      exports.startTransition = function(a) {
        var b = V.transition;
        V.transition = {};
        try {
          a();
        } finally {
          V.transition = b;
        }
      };
      exports.unstable_act = X;
      exports.useCallback = function(a, b) {
        return U.current.useCallback(a, b);
      };
      exports.useContext = function(a) {
        return U.current.useContext(a);
      };
      exports.useDebugValue = function() {
      };
      exports.useDeferredValue = function(a) {
        return U.current.useDeferredValue(a);
      };
      exports.useEffect = function(a, b) {
        return U.current.useEffect(a, b);
      };
      exports.useId = function() {
        return U.current.useId();
      };
      exports.useImperativeHandle = function(a, b, e) {
        return U.current.useImperativeHandle(a, b, e);
      };
      exports.useInsertionEffect = function(a, b) {
        return U.current.useInsertionEffect(a, b);
      };
      exports.useLayoutEffect = function(a, b) {
        return U.current.useLayoutEffect(a, b);
      };
      exports.useMemo = function(a, b) {
        return U.current.useMemo(a, b);
      };
      exports.useReducer = function(a, b, e) {
        return U.current.useReducer(a, b, e);
      };
      exports.useRef = function(a) {
        return U.current.useRef(a);
      };
      exports.useState = function(a) {
        return U.current.useState(a);
      };
      exports.useSyncExternalStore = function(a, b, e) {
        return U.current.useSyncExternalStore(a, b, e);
      };
      exports.useTransition = function() {
        return U.current.useTransition();
      };
      exports.version = "18.3.1";
    } });
    require_react = __commonJS({ "../../node_modules/react/index.js"(exports, module) {
      "use strict";
      module.exports = require_react_production_min();
    } });
    dictionary_default = {
      arabic: { words: [
        "\u0633\u0643\u0633",
        "\u0637\u064A\u0632",
        "\u0634\u0631\u062C",
        "\u0644\u0639\u0642",
        "\u0644\u062D\u0633",
        "\u062A\u0645\u0635",
        "\u0628\u064A\u0636\u0627\u0646",
        "\u062B\u062F\u064A",
        "\u0628\u0632",
        "\u062D\u0644\u0645\u0629",
        "\u0645\u0641\u0644\u0642\u0633\u0629",
        "\u0628\u0638\u0631",
        "\u0643\u0633",
        "\u0645\u0628\u0627\u062F\u0644",
        "\u0639\u0627\u0647\u0631\u0629",
        "\u062C\u0645\u0627\u0639",
        "\u0642\u0636\u064A\u0628",
        "\u0632\u0628",
        "\u0644\u0648\u0637\u064A",
        "\u0644\u0648\u0627\u0637",
        "\u0633\u062D\u0627\u0642",
        "\u0627\u063A\u062A\u0635\u0627\u0628",
        "\u062E\u0646\u062B\u064A",
        "\u0627\u062D\u062A\u0644\u0627\u0645",
        "\u0646\u064A\u0643",
        "\u0645\u062A\u0646\u0627\u0643",
        "\u0634\u0631\u0645\u0648\u0637\u0629",
        "\u0639\u0631\u0635",
        "\u062E\u0648\u0644",
        "\u0642\u062D\u0628\u0629",
        "\u0644\u0628\u0648\u0629",
        "\u0648\u0633\u062E",
        "\u0639\u0644\u0642",
        "\u0646\u0627\u0643",
        "\u0645\u0646\u064A\u0643",
        "\u0634\u0631\u0645\u0637",
        "\u0642\u062D\u0628",
        "\u0634\u0631\u0645\u0648\u0637",
        "\u062E\u0648\u0644",
        "\u0647\u0646\u064A\u0643",
        "\u0641\u062D\u0644",
        "\u062F\u064A\u0648\u062B",
        "\u0645\u062A\u0646\u0627\u0643",
        "\u0647\u0627\u064A\u062C",
        "\u0632\u0628\u0631",
        "bdsm",
        "\u0632\u0627\u0646",
        "\u0633\u0627\u062F\u064A",
        "\u0633\u0627\u062F\u0649",
        "\u0643\u0633\u0647\u0627",
        "\u0643\u0633\u064A",
        "\u0643\u0633\u0643",
        "\u0643\u0633\u0645",
        "\u0628\u0646\u062A\u0627\u0643",
        "\u0628\u062A\u0646\u0627\u0643",
        "\u0646\u064A\u0643\u0646\u064A",
        "\u062F\u064A\u0648\u062B",
        "\u0646\u064A\u0627\u0643",
        "\u0641\u0634\u0627\u062E",
        "\u0641\u0634\u062E",
        "\u0647\u0641\u0634\u062E\u0643",
        "\u0634\u0630\u0648\u0630",
        "\u0644\u0648\u0627\u0637",
        "\u0644\u0648\u0637\u064A",
        "\u0644\u0648\u0637\u0649",
        "\u0639\u0627\u0647\u0631",
        "\u0644\u062D\u0633",
        "\u0645\u062A\u0639",
        "\u062D\u0645\u0627\u0645",
        "\u0647\u0631\u0628\u0637",
        "\u062F\u064A\u0627\u062B",
        "\u0633\u062D\u0627\u0642",
        "\u062C\u0646\u0633",
        "\u062C\u0646\u0633",
        "\u062C\u0648\u0632\u064A",
        "\u0645\u0631\u0627\u062A\u064A",
        "\u0645\u0631\u0627\u062A\u0649",
        "\u0645\u0631\u0627\u062A",
        "\u0648\u0631\u0627",
        "\u0634\u0639\u0631",
        "\u0645\u0634\u0639\u0631",
        "\u0627\u0631\u0643\u0628",
        "\u0641\u0631\u0633",
        "\u062C\u0627\u062F",
        "\u0645\u0646\u064A\u0648\u0643",
        "\u0632\u0648\u0628\u0631",
        "\u0637\u064A\u0627\u0632",
        "\u0634\u0631\u0627\u0645\u064A\u0637",
        "\u0641\u0627\u062C\u0631",
        "\u0645\u062D\u0631\u0648\u0645",
        "\u0648\u0627\u0642\u0641",
        "\u0628\u064A\u062D\u0643",
        "\u0645\u0645\u062D\u0648\u0646\u0629",
        "\u0644\u0628\u0646",
        "\u0644\u0628\u0648",
        "\u0648\u0627\u0642\u0641",
        "\u0634\u0631\u0642\u0627\u0646",
        "\u0627\u0641\u0636\u064A",
        "\u062F\u0647\u0648\u0644\u062A",
        "bzaz",
        "nek",
        "nik",
        "mtnak",
        "zeb",
        "zep",
        "zobr",
        "zopr",
        "kos",
        "a7a",
        "hayg",
        "\u0644\u0628\u0648\u0647",
        "\u0644\u0628\u0648\u0629",
        "\u0644\u0628\u0648\u062A",
        "sharma",
        "banoty",
        "\u0628\u0646\u0648\u062A\u064A",
        "\u0628\u0646\u0648\u062A\u0649",
        "\u0633\u0644\u0628",
        "\u0639\u0627\u064A\u0632",
        "\u062F\u0643\u0631",
        "\u0646\u062A\u0627\u064A\u0629",
        "\u0646\u062A\u0627\u064A\u0647",
        "\u0632\u0646\u062C",
        "\u0645\u0645\u062D\u0648\u0646",
        "\u062A\u0639\u0628\u0627\u0646",
        "\u0627\u0642\u0639\u062F",
        "\u0628\u0632\u0627\u0632",
        "\u0647\u064A\u062C\u0627\u0646",
        "\u0633\u0627\u0641\u0644",
        "\u0645\u0635\u064A\u0647\u0648\u0644\u064A",
        "\u0647\u062A\u0645\u0635",
        "\u0645\u0635\u064A",
        "\u0628\u0632",
        "hayg",
        "\u0643\u0644\u0648\u062A",
        "\u0627\u0646\u062F\u0631",
        "\u0633\u0646\u062A\u064A\u0627",
        "\u0628\u0648\u0643\u0633\u0631",
        "\u0628\u062A\u0627\u0639",
        "\u0645\u0634\u062A\u0647\u064A",
        "\u0632\u0628\u0649",
        "\u0646\u0643\u062A\u0647",
        "\u0627\u062A\u0646\u0627\u0643",
        "nayak",
        "nyak",
        "neeek",
        "\u0627\u063A\u062A\u0635\u0627",
        "\u0632\u0628",
        "\u0643\u0633",
        "\u0628\u0644\u0643\u064A\u0634\u0646",
        "\u0643\u064A\u0634\u0646",
        "\u0644\u064A\u0633\u0628\u064A\u0627\u0646",
        "\u0633\u0628\u064A\u0627\u0646"
      ] }.words,
      chinese: { words: [
        "13.",
        "13\u70B9",
        "\u4E09\u7EA7\u7247",
        "\u4E0B\u4E09\u70C2",
        "\u4E0B\u8D31",
        "\u4E2A\u8001\u5B50\u7684",
        "\u4E5D\u6E38",
        "\u4E73",
        "\u4E73\u4EA4",
        "\u4E73\u5934",
        "\u4E73\u623F",
        "\u4E73\u6CE2\u81C0\u6D6A",
        "\u4EA4\u914D",
        "\u4EC6\u8857",
        "\u4ED6\u5976\u5976",
        "\u4ED6\u5976\u5976\u7684",
        "\u4ED6\u5976\u5A18\u7684",
        "\u4ED6\u5988",
        "\u4ED6\u5988\u3109\u738B\u516B\u86CB",
        "\u4ED6\u5988\u5730",
        "\u4ED6\u5988\u7684",
        "\u4ED6\u5A18",
        "\u4ED6\u9A6C\u7684",
        "\u4F60\u4E2A\u50BB\u6BD4",
        "\u4F60\u4ED6\u9A6C\u7684",
        "\u4F60\u5168\u5BB6",
        "\u4F60\u5976\u5976\u7684",
        "\u4F60\u5979\u9A6C\u7684",
        "\u4F60\u5988",
        "\u4F60\u5988\u7684",
        "\u4F60\u5A18",
        "\u4F60\u5A18\u5361\u597D",
        "\u4F60\u5A18\u54A7",
        "\u4F60\u5B83\u5988\u7684",
        "\u4F60\u5B83\u9A6C\u7684",
        "\u4F60\u662F\u9E21",
        "\u4F60\u662F\u9E2D",
        "\u4F60\u9A6C\u7684",
        "\u505A\u7231",
        "\u50BB\u6BD4",
        "\u50BB\u903C",
        "\u518C\u90A3",
        "\u519B\u5993",
        "\u51E0\u516B",
        "\u51E0\u53ED",
        "\u51E0\u5DF4",
        "\u51E0\u82AD",
        "\u521A\u5EA6",
        "\u521A\u762A\u4E09",
        "\u5305\u76AE",
        "\u5341\u4E09\u70B9",
        "\u5356B",
        "\u5356\u6BD4",
        "\u5356\u6DEB",
        "\u5375",
        "\u5375\u5B50",
        "\u53CC\u5CF0\u5FAE\u98A4",
        "\u53E3\u4EA4",
        "\u53E3\u80AF",
        "\u53EB\u5E8A",
        "\u5403\u5C4E",
        "\u540E\u5EAD",
        "\u5439\u7BAB",
        "\u585E\u4F60\u516C",
        "\u585E\u4F60\u5A18",
        "\u585E\u4F60\u6BCD",
        "\u585E\u4F60\u7238",
        "\u585E\u4F60\u8001\u5E08",
        "\u585E\u4F60\u8001\u6BCD",
        "\u5904\u5973",
        "\u5916\u9634",
        "\u5927\u5375\u5B50",
        "\u5927\u5375\u6CE1",
        "\u5927\u9E21\u5DF4",
        "\u5976",
        "\u5976\u5976\u7684\u718A",
        "\u5976\u5B50",
        "\u5978",
        "\u5978\u4F60",
        "\u5979\u5988\u5730",
        "\u5979\u5988\u7684",
        "\u5979\u9A6C\u7684",
        "\u5988B",
        "\u5988\u4E2AB",
        "\u5988\u4E2A\u6BD4",
        "\u5988\u4E2A\u8001\u6BD4",
        "\u5988\u5988\u7684",
        "\u5988\u6BD4",
        "\u5988\u7684",
        "\u5988\u7684B",
        "\u5988\u903C",
        "\u5993",
        "\u5993\u5973",
        "\u5993\u9662",
        "\u59B3\u5979\u5988\u7684",
        "\u59B3\u5988\u7684",
        "\u59B3\u5A18\u7684",
        "\u59B3\u8001\u6BCD\u7684",
        "\u59B3\u9A6C\u7684",
        "\u59D8\u5934",
        "\u59E3\u897F",
        "\u59E6",
        "\u5A18\u4E2A\u6BD4",
        "\u5A18\u7684",
        "\u5A4A\u5B50",
        "\u5A4A\u5B50\u517B\u7684",
        "\u5AD6\u5A3C",
        "\u5AD6\u5BA2",
        "\u5B83\u5988\u5730",
        "\u5B83\u5988\u7684",
        "\u5BC6\u6D1E",
        "\u5C04\u4F60",
        "\u5C04\u7CBE",
        "\u5C0F\u4E73\u5934",
        "\u5C0F\u5375\u5B50",
        "\u5C0F\u5375\u6CE1",
        "\u5C0F\u762A\u4E09",
        "\u5C0F\u8089\u7C92",
        "\u5C0F\u9A9A\u6BD4",
        "\u5C0F\u9A9A\u8D27",
        "\u5C0F\u9E21\u5DF4",
        "\u5C0F\u9E21\u9E21",
        "\u5C41\u773C",
        "\u5C41\u80A1",
        "\u5C44",
        "\u5C4C",
        "\u5DE8\u4E73",
        "\u5E72x\u5A18",
        "\u5E72\u4E03\u516B",
        "\u5E72\u4F60",
        "\u5E72\u4F60\u5988",
        "\u5E72\u4F60\u5A18",
        "\u5E72\u4F60\u8001\u6BCD",
        "\u5E72\u4F60\u826F",
        "\u5E72\u59B3\u5988",
        "\u5E72\u59B3\u5A18",
        "\u5E72\u59B3\u8001\u6BCD",
        "\u5E72\u59B3\u9A6C",
        "\u5E72\u60A8\u5A18",
        "\u5E72\u673A\u63B0",
        "\u5E72\u6B7BCS",
        "\u5E72\u6B7BGM",
        "\u5E72\u6B7B\u4F60",
        "\u5E72\u6B7B\u5BA2\u670D",
        "\u5E79",
        "\u5F3A\u5978",
        "\u5F3A\u5978\u4F60",
        "\u6027",
        "\u6027\u4EA4",
        "\u6027\u5668",
        "\u6027\u65E0\u80FD",
        "\u6027\u7231",
        "\u60C5\u8272",
        "\u60F3\u4E0A\u4F60",
        "\u61C6\u60A8\u5988",
        "\u61C6\u60A8\u5A18",
        "\u61D28",
        "\u61D2\u516B",
        "\u61D2\u53EB",
        "\u61D2\u6559",
        "\u6210\u4EBA",
        "\u6211\u64CD\u4F60\u7956\u5B97\u5341\u516B\u4EE3",
        "\u6252\u5149",
        "\u6253\u70AE",
        "\u6253\u98DE\u673A",
        "\u62BD\u63D2",
        "\u62DB\u5993",
        "\u63D2\u4F60",
        "\u63D2\u6B7B\u4F60",
        "\u6492\u5C3F",
        "\u64CD\u4F60",
        "\u64CD\u4F60\u5168\u5BB6",
        "\u64CD\u4F60\u5976\u5976",
        "\u64CD\u4F60\u5988",
        "\u64CD\u4F60\u5A18",
        "\u64CD\u4F60\u7956\u5B97",
        "\u64CD\u4F60\u8001\u5988",
        "\u64CD\u4F60\u8001\u6BCD",
        "\u64CD\u59B3",
        "\u64CD\u59B3\u5168\u5BB6",
        "\u64CD\u59B3\u5988",
        "\u64CD\u59B3\u5A18",
        "\u64CD\u59B3\u7956\u5B97",
        "\u64CD\u673A\u63B0",
        "\u64CD\u6BD4",
        "\u64CD\u903C",
        "\u653E\u8361",
        "\u65E5\u4ED6\u5A18",
        "\u65E5\u4F60",
        "\u65E5\u4F60\u5988",
        "\u65E5\u4F60\u8001\u5A18",
        "\u65E5\u4F60\u8001\u6BCD",
        "\u65E5\u6279",
        "\u6708\u7ECF",
        "\u673A\u516B",
        "\u673A\u5DF4",
        "\u673A\u673A\u6B6A\u6B6A",
        "\u6742\u79CD",
        "\u6D6A\u53EB",
        "\u6DEB",
        "\u6DEB\u4E71",
        "\u6DEB\u5987",
        "\u6DEB\u68CD",
        "\u6DEB\u6C34",
        "\u6DEB\u79FD",
        "\u6DEB\u8361",
        "\u6DEB\u897F",
        "\u6E7F\u900F\u7684\u5185\u88E4",
        "\u6FC0\u60C5",
        "\u7068\u4F60\u5A18",
        "\u70C2\u8D27",
        "\u70C2\u903C",
        "\u721B",
        "\u72D7\u5C41",
        "\u72D7\u65E5",
        "\u72D7\u72FC\u517B\u7684",
        "\u7389\u6775",
        "\u738B\u516B\u86CB",
        "\u74DC\u5A03\u5B50",
        "\u74DC\u5A46\u5A18",
        "\u74DC\u6279",
        "\u762A\u4E09",
        "\u767D\u70C2",
        "\u767D\u75F4",
        "\u767D\u7661",
        "\u7956\u5B97",
        "\u79C1\u670D",
        "\u7B28\u86CB",
        "\u7CBE\u5B50",
        "\u8001\u4E8C",
        "\u8001\u5473",
        "\u8001\u6BCD",
        "\u8001\u762A\u4E09",
        "\u8001\u9A9A\u6BD4",
        "\u8001\u9A9A\u8D27",
        "\u8089\u58C1",
        "\u8089\u68CD\u5B50",
        "\u8089\u68D2",
        "\u8089\u7F1D",
        "\u808F",
        "\u809B\u4EA4",
        "\u80A5\u897F",
        "\u8272\u60C5",
        "\u82B1\u67F3",
        "\u8361\u5987",
        "\u8CE4",
        "\u8D1D\u8089",
        "\u8D31B",
        "\u8D31\u4EBA",
        "\u8D31\u8D27",
        "\u8D3C\u4F60\u5988",
        "\u8D5B\u4F60\u8001\u6BCD",
        "\u8D5B\u59B3\u963F\u6BCD",
        "\u8D63\u60A8\u5A18",
        "\u8F6E\u5978",
        "\u8FF7\u836F",
        "\u903C",
        "\u903C\u6837",
        "\u91CE\u9E21",
        "\u9633\u5177",
        "\u9633\u840E",
        "\u9634\u5507",
        "\u9634\u6237",
        "\u9634\u6838",
        "\u9634\u6BDB",
        "\u9634\u830E",
        "\u9634\u9053",
        "\u9634\u90E8",
        "\u96DE\u5DF4",
        "\u9760\u5317",
        "\u9760\u6BCD",
        "\u9760\u7238",
        "\u9760\u80CC",
        "\u9760\u8170",
        "\u9A76\u4F60\u516C",
        "\u9A76\u4F60\u5A18",
        "\u9A76\u4F60\u6BCD",
        "\u9A76\u4F60\u7238",
        "\u9A76\u4F60\u8001\u5E08",
        "\u9A76\u4F60\u8001\u6BCD",
        "\u9A9A\u6BD4",
        "\u9A9A\u8D27",
        "\u9A9A\u903C",
        "\u9B3C\u516C",
        "\u9E218",
        "\u9E21\u516B",
        "\u9E21\u53ED",
        "\u9E21\u5427",
        "\u9E21\u5978",
        "\u9E21\u5DF4",
        "\u9E21\u82AD",
        "\u9E21\u9E21",
        "\u9F9F\u513F\u5B50",
        "\u9F9F\u5934"
      ] }.words,
      czech: { words: [
        "bordel",
        "buzna",
        "\u010Dum\u011Bt",
        "\u010Dur\xE1k",
        "debil",
        "do pi\u010De",
        "do prdele",
        "dr\u0161\u0165ka",
        "dr\u017Eka",
        "flundra",
        "hajzl",
        "hovno",
        "chcanky",
        "chuj",
        "jebat",
        "kokot",
        "kokotina",
        "ko\u0148omrd",
        "kunda",
        "kurva",
        "mamrd",
        "mrdat",
        "mrdka",
        "mrdn\xEDk",
        "oslo\u0161oust",
        "pi\u010Da",
        "p\xED\u010Dus",
        "p\xEDchat",
        "pizda",
        "prcat",
        "prdel",
        "prdelka",
        "sra\u010Dka",
        "sr\xE1t",
        "\u0161oustat",
        "\u0161ulin",
        "vyp\xED\u010Denec",
        "zkurvit",
        "zkurvysyn",
        "zmrd",
        "\u017Er\xE1t"
      ] }.words,
      danish: { words: [
        "anus",
        "b\xF8sser\xF8v",
        "cock",
        "fisse",
        "fisseh\xE5r",
        "fuck",
        "hestepik",
        "kussekryller",
        "lort",
        "luder",
        "pik",
        "pikh\xE5r",
        "pikslugeri",
        "piksutteri",
        "pis",
        "r\xF8v",
        "r\xF8vhul",
        "r\xF8vsk\xE6g",
        "r\xF8vspr\xE6ke",
        "shit"
      ] }.words,
      english: { words: [
        "2 girls 1 cup",
        "2g1c",
        "a$$",
        "acrotomophilia",
        "alabama hot pocket",
        "alaskan pipeline",
        "anal",
        "anilingus",
        "anus",
        "apeshit",
        "arsehole",
        "ass",
        "asshat",
        "asshole",
        "assmunch",
        "asswipe",
        "auto erotic",
        "autoerotic",
        "b!tch",
        "babeland",
        "baby batter",
        "baby juice",
        "ball gag",
        "ball gravy",
        "ball kicking",
        "ball licking",
        "ball sack",
        "ball sucking",
        "bangbros",
        "bareback",
        "barely legal",
        "barenaked",
        "bastard",
        "bastardized",
        "bastardo",
        "bastinado",
        "bbw",
        "bdsm",
        "beaner",
        "beaners",
        "beaver cleaver",
        "beaver lips",
        "bestiality",
        "big black",
        "big breasts",
        "big knockers",
        "big tits",
        "bimbos",
        "birdlock",
        "bitch",
        "bitches",
        "black cock",
        "blonde action",
        "blonde on blonde action",
        "blow job",
        "blow your load",
        "blowjob",
        "blue waffle",
        "blumpkin",
        "bollocks",
        "bondage",
        "boner",
        "boob",
        "boobs",
        "booty call",
        "brown showers",
        "brunette action",
        "bs",
        "bukkake",
        "bulldyke",
        "bullet vibe",
        "bullshit",
        "bung hole",
        "bunghole",
        "busty",
        "butt",
        "buttcheeks",
        "butthole",
        "camel toe",
        "camgirl",
        "camslut",
        "camwhore",
        "carpet muncher",
        "carpetmuncher",
        "chocolate rosebuds",
        "circlejerk",
        "cleveland steamer",
        "clit",
        "clitoris",
        "clover clamps",
        "clusterfuck",
        "cock",
        "cocks",
        "cocksucker",
        "coon",
        "coons",
        "coprolagnia",
        "coprophilia",
        "cornhole",
        "creampie",
        "cum",
        "cumming",
        "cunnilingus",
        "cunt",
        "darkie",
        "date rape",
        "daterape",
        "deep throat",
        "deepthroat",
        "dendrophilia",
        "dick",
        "dildo",
        "dingleberries",
        "dingleberry",
        "dipshit",
        "dirty pillows",
        "dirty sanchez",
        "dog style",
        "doggie style",
        "doggiestyle",
        "doggy style",
        "doggystyle",
        "dolcett",
        "domination",
        "dominatrix",
        "dommes",
        "donkey punch",
        "double dong",
        "double penetration",
        "dp action",
        "dry hump",
        "dumbass",
        "dvda",
        "eat my ass",
        "ecchi",
        "ejaculation",
        "erotic",
        "erotism",
        "escort",
        "eunuch",
        "f*ck",
        "f@ck",
        "faggot",
        "fecal",
        "felch",
        "fellatio",
        "feltch",
        "female squirting",
        "femdom",
        "figging",
        "fingerbang",
        "fingering",
        "fisting",
        "foot fetish",
        "footjob",
        "frotting",
        "fuck",
        "fuck buttons",
        "fucker",
        "fuckface",
        "fuckin",
        "fucking",
        "fucktards",
        "fudge packer",
        "fudgepacker",
        "fuq",
        "futanari",
        "g-spot",
        "gang bang",
        "gay sex",
        "genitals",
        "giant cock",
        "girl on",
        "girl on top",
        "girls gone wild",
        "goatcx",
        "goatse",
        "god damn",
        "gokkun",
        "golden shower",
        "goo girl",
        "goodpoop",
        "goregasm",
        "grope",
        "group sex",
        "guro",
        "hand job",
        "handjob",
        "hard core",
        "hardcore",
        "hentai",
        "hoe",
        "homoerotic",
        "honkey",
        "hooker",
        "hot carl",
        "hot chick",
        "how to kill",
        "how to murder",
        "huge fat",
        "humping",
        "incest",
        "intercourse",
        "jack off",
        "jackass",
        "jail bait",
        "jailbait",
        "jelly donut",
        "jerk off",
        "jigaboo",
        "jiggaboo",
        "jiggerboo",
        "jizz",
        "juggs",
        "kike",
        "kinbaku",
        "kinkster",
        "kinky",
        "knobbing",
        "leather restraint",
        "leather straight jacket",
        "lemon party",
        "lmfao",
        "lolita",
        "lovemaking",
        "make me come",
        "male squirting",
        "masturbate",
        "menage a trois",
        "mf",
        "milf",
        "missionary position",
        "motherfucker",
        "mound of venus",
        "mr hands",
        "muff diver",
        "muffdiving",
        "nambla",
        "nawashi",
        "negro",
        "neonazi",
        "nig nog",
        "nigga",
        "nigger",
        "nimphomania",
        "nipple",
        "nipples",
        "nsfw images",
        "nude",
        "nudity",
        "nympho",
        "nymphomania",
        "octopussy",
        "omfg",
        "omorashi",
        "one cup two girls",
        "one guy one jar",
        "orgasm",
        "orgy",
        "paedophile",
        "paki",
        "panties",
        "panty",
        "pedobear",
        "pedophile",
        "pegging",
        "penis",
        "phone sex",
        "piece of shit",
        "piss pig",
        "pissed",
        "pissing",
        "pisspig",
        "playboy",
        "pleasure chest",
        "pole smoker",
        "ponyplay",
        "poof",
        "poon",
        "poontang",
        "poop chute",
        "poopchute",
        "porn",
        "porno",
        "pornography",
        "prince albert piercing",
        "pthc",
        "pubes",
        "punany",
        "pussy",
        "queaf",
        "queef",
        "quim",
        "raghead",
        "raging boner",
        "rape",
        "raping",
        "rapist",
        "rectum",
        "retard",
        "retarded",
        "reverse cowgirl",
        "rimjob",
        "rimming",
        "rosy palm",
        "rosy palm and her 5 sisters",
        "rusty trombone",
        "s&m",
        "sadism",
        "santorum",
        "scat",
        "schlong",
        "scissoring",
        "semen",
        "sex",
        "sexo",
        "sexy",
        "sh!t",
        "shaved beaver",
        "shaved pussy",
        "shemale",
        "shibari",
        "shit",
        "shitblimp",
        "shithead",
        "shitshow",
        "shitty",
        "shota",
        "shrimping",
        "simp",
        "skeet",
        "slanteye",
        "slut",
        "smut",
        "snatch",
        "snowballing",
        "sodomize",
        "sodomy",
        "spic",
        "splooge",
        "splooge moose",
        "spooge",
        "spread legs",
        "spunk",
        "stfu",
        "strap on",
        "strapon",
        "strappado",
        "strip club",
        "style doggy",
        "suck",
        "sucks",
        "suicide girls",
        "sultry women",
        "swastika",
        "swinger",
        "tainted love",
        "taste my",
        "tea bagging",
        "testbad01",
        "threesome",
        "throating",
        "tied up",
        "tight white",
        "tit",
        "tits",
        "titties",
        "titty",
        "tongue in a",
        "topless",
        "tosser",
        "towelhead",
        "tranny",
        "tribadism",
        "tub girl",
        "tubgirl",
        "tushy",
        "twat",
        "twink",
        "twinkie",
        "two girls one cup",
        "undressing",
        "upskirt",
        "urethra play",
        "urophilia",
        "vagina",
        "venus mound",
        "vibrator",
        "violet wand",
        "vorarephilia",
        "voyeur",
        "vulva",
        "wank",
        "wet dream",
        "wetback",
        "white power",
        "wrapping men",
        "wrinkled starfish",
        "wtf",
        "xx",
        "xxx",
        "yaoi",
        "yellow showers",
        "yiffy",
        "zoophilia",
        "\u{1F595}"
      ] }.words,
      esperanto: { words: [
        "bugren",
        "bugri",
        "bugru",
        "\u0109iesulino",
        "\u0109iesulo",
        "diofek",
        "diofeka",
        "fek",
        "feken",
        "fekfikanto",
        "feklekulo",
        "fekulo",
        "fik",
        "fikado",
        "fikema",
        "fikfek",
        "fiki",
        "fiki\u011Di",
        "fiki\u011Du",
        "fikilo",
        "fikkla\u016Dno",
        "fikota",
        "fiku",
        "forfiki",
        "forfiki\u011Du",
        "forfiku",
        "forfurzu",
        "forpisi",
        "forpisu",
        "furzulo",
        "kacen",
        "kaco",
        "kacsu\u0109ulo",
        "kojono",
        "pi\u0109en",
        "pi\u0109o",
        "zamenfek"
      ] }.words,
      finnish: { words: [
        "alfred nussi",
        "bylsi\xE4",
        "haahka",
        "haista paska",
        "haista vittu",
        "hatullinen",
        "helvetisti",
        "hevonkuusi",
        "hevonpaska",
        "hevonperse",
        "hevonvittu",
        "hevonvitunperse",
        "hitosti",
        "hitto",
        "huorata",
        "h\xE4ssi\xE4",
        "juosten kustu",
        "jutku",
        "jutsku",
        "j\xE4tk\xE4",
        "kananpaska",
        "koiranpaska",
        "kuin esterin perseest\xE4",
        "kulli",
        "kullinluikaus",
        "kuppainen",
        "kusaista",
        "kuseksia",
        "kusettaa",
        "kusi",
        "kusip\xE4\xE4",
        "kusta",
        "kyrpiintynyt",
        "kyrpiinty\xE4",
        "kyrpi\xE4",
        "kyrp\xE4",
        "kyrp\xE4naama",
        "kyrvitys",
        "lahtari",
        "lutka",
        "molo",
        "molop\xE4\xE4",
        "mulkero",
        "mulkku",
        "mulkvisti",
        "muna",
        "munap\xE4\xE4",
        "munaton",
        "mutakuono",
        "mutiainen",
        "naida",
        "nainti",
        "narttu",
        "neekeri",
        "nekru",
        "nuolla persett\xE4",
        "nussia",
        "nussija",
        "nussinta",
        "paljaalla",
        "palli",
        "pallit",
        "paneskella",
        "panettaa",
        "panna",
        "pano",
        "pantava",
        "paska",
        "paskainen",
        "paskamainen",
        "paskanmarjat",
        "paskantaa",
        "paskapuhe",
        "paskap\xE4\xE4",
        "paskattaa",
        "paskiainen",
        "paskoa",
        "pehko",
        "pentele",
        "perkele",
        "perkeleesti",
        "persaukinen",
        "perse",
        "perseennuolija",
        "perseet olalla",
        "persereik\xE4",
        "perse\xE4\xE4li\xF6",
        "persl\xE4pi",
        "perspano",
        "persvako",
        "pilkunnussija",
        "pillu",
        "pillut",
        "pipari",
        "piru",
        "pist\xE4\xE4",
        "pyllyvako",
        "reik\xE4",
        "reva",
        "ripsipiirakka",
        "runkata",
        "runkkari",
        "runkkaus",
        "runkku",
        "ryss\xE4",
        "r\xE4ttip\xE4\xE4",
        "saatanasti",
        "suklaaosasto",
        "tavara",
        "toosa",
        "tuhkaluukku",
        "tumputtaa",
        "turpasauna",
        "tussu",
        "tussukka",
        "tussut",
        "vakipano",
        "vet\xE4\xE4 k\xE4teen",
        "viiksi",
        "vittu",
        "vittuilla",
        "vittuilu",
        "vittumainen",
        "vittuuntua",
        "vittuuntunut",
        "vitun",
        "vitusti",
        "vituttaa",
        "vitutus",
        "\xE4p\xE4r\xE4"
      ] }.words,
      french: { words: [
        "baiser",
        "bander",
        "bigornette",
        "bite",
        "bitte",
        "bloblos",
        "bordel",
        "bosser",
        "bourr\xE9",
        "bourr\xE9e",
        "brackmard",
        "branlage",
        "branler",
        "branlette",
        "branleur",
        "branleuse",
        "brouter le cresson",
        "caca",
        "cailler",
        "chatte",
        "chiasse",
        "chier",
        "chiottes",
        "clito",
        "clitoris",
        "con",
        "connard",
        "connasse",
        "conne",
        "couilles",
        "cramouille",
        "cul",
        "d\xE9conne",
        "d\xE9conner",
        "drague",
        "emmerdant",
        "emmerder",
        "emmerdeur",
        "emmerdeuse",
        "encul\xE9",
        "encul\xE9e",
        "enculeur",
        "enculeurs",
        "enfoir\xE9",
        "enfoir\xE9e",
        "\xE9tron",
        "fille de pute",
        "fils de pute",
        "folle",
        "foutre",
        "gerbe",
        "gerber",
        "gouine",
        "grande folle",
        "grogniasse",
        "gueule",
        "jouir",
        "la putain de ta m\xE8re",
        "MALPT",
        "m\xE9nage \xE0 trois",
        "merde",
        "merdeuse",
        "merdeux",
        "meuf",
        "n\xE8gre",
        "nique ta m\xE8re",
        "nique ta race",
        "palucher",
        "p\xE9dale",
        "p\xE9d\xE9",
        "p\xE9ter",
        "pipi",
        "pisser",
        "pouffiasse",
        "pousse-crotte",
        "putain",
        "pute",
        "ramoner",
        "sac \xE0 foutre",
        "sac \xE0 merde",
        "salaud",
        "salope",
        "suce",
        "tapette",
        "tanche",
        "teuch",
        "teuf",
        "tringler",
        "trique",
        "troncher",
        "trou du cul",
        "turlute",
        "veuve",
        "zigounette",
        "zizi"
      ] }.words,
      german: { words: [
        "analritter",
        "arsch",
        "arschficker",
        "arschlecker",
        "arschloch",
        "bimbo",
        "bratze",
        "bumsen",
        "bonze",
        "d\xF6del",
        "fick",
        "ficken",
        "flittchen",
        "fotze",
        "fratze",
        "hackfresse",
        "hure",
        "hurensohn",
        "ische",
        "kackbratze",
        "kacke",
        "kacken",
        "kackwurst",
        "kampflesbe",
        "kanake",
        "kimme",
        "l\xFCmmel",
        "MILF",
        "m\xF6pse",
        "morgenlatte",
        "m\xF6se",
        "mufti",
        "muschi",
        "nackt",
        "neger",
        "nigger",
        "nippel",
        "nutte",
        "onanieren",
        "orgasmus",
        "pimmel",
        "pimpern",
        "pinkeln",
        "pissen",
        "pisser",
        "popel",
        "poppen",
        "porno",
        "reudig",
        "rosette",
        "schabracke",
        "schlampe",
        "schei\xDFe",
        "scheisser",
        "schiesser",
        "schnackeln",
        "schwanzlutscher",
        "schwuchtel",
        "tittchen",
        "titten",
        "v\xF6geln",
        "vollpfosten",
        "wichse",
        "wichsen",
        "wichser"
      ] }.words,
      hindi: { words: [
        "aand",
        "aandu",
        "balatkar",
        "beti chod",
        "bhadva",
        "bhadve",
        "bhandve",
        "bhootni ke",
        "bhosad",
        "bhosadi ke",
        "boobe",
        "chakke",
        "chinaal",
        "chinki",
        "chod",
        "chodu",
        "chodu bhagat",
        "chooche",
        "choochi",
        "choot",
        "choot ke baal",
        "chootia",
        "chootiya",
        "chuche",
        "chuchi",
        "chudai khanaa",
        "chudan chudai",
        "chut",
        "chut ke baal",
        "chut ke dhakkan",
        "chut maarli",
        "chutad",
        "chutadd",
        "chutan",
        "chutia",
        "chutiya",
        "gaand",
        "gaandfat",
        "gaandmasti",
        "gaandufad",
        "gandu",
        "gashti",
        "gasti",
        "ghassa",
        "ghasti",
        "harami",
        "haramzade",
        "hawas",
        "hawas ke pujari",
        "hijda",
        "hijra",
        "jhant",
        "jhant chaatu",
        "jhant ke baal",
        "jhantu",
        "kamine",
        "kaminey",
        "kanjar",
        "kutta",
        "kutta kamina",
        "kutte ki aulad",
        "kutte ki jat",
        "kuttiya",
        "loda",
        "lodu",
        "lund",
        "lund choos",
        "lund khajoor",
        "lundtopi",
        "lundure",
        "maa ki chut",
        "maal",
        "madar chod",
        "mooh mein le",
        "mutth",
        "najayaz",
        "najayaz aulaad",
        "najayaz paidaish",
        "paki",
        "pataka",
        "patakha",
        "raand",
        "randi",
        "saala",
        "saala kutta",
        "saali kutti",
        "saali randi",
        "suar",
        "suar ki aulad",
        "tatte",
        "tatti",
        "teri maa ka bhosada",
        "teri maa ka boba chusu",
        "teri maa ki chut",
        "tharak",
        "tharki"
      ] }.words,
      hungarian: { words: [
        "balfasz",
        "balfaszok",
        "balfaszokat",
        "balfaszt",
        "barmok",
        "barmokat",
        "barmot",
        "barom",
        "baszik",
        "bazmeg",
        "buksza",
        "buksz\xE1k",
        "buksz\xE1kat",
        "buksz\xE1t",
        "b\xFAr",
        "b\xFArok",
        "cs\xF6cs",
        "cs\xF6cs\xF6k",
        "cs\xF6cs\xF6ket",
        "cs\xF6cs\xF6t",
        "fasz",
        "faszfej",
        "faszfejek",
        "faszfejeket",
        "faszfejet",
        "faszok",
        "faszokat",
        "faszt",
        "fing",
        "fingok",
        "fingokat",
        "fingot",
        "franc",
        "francok",
        "francokat",
        "francot",
        "geci",
        "gecibb",
        "gecik",
        "geciket",
        "gecit",
        "kibaszott",
        "kibaszottabb",
        "k\xFAr",
        "kurafi",
        "kurafik",
        "kurafikat",
        "kurafit",
        "kurva",
        "kurv\xE1k",
        "kurv\xE1kat",
        "kurv\xE1t",
        "leggecibb",
        "legkibaszottabb",
        "legszarabb",
        "marha",
        "marh\xE1k",
        "marh\xE1kat",
        "marh\xE1t",
        "megd\xF6glik",
        "pele",
        "pel\xE9k",
        "picsa",
        "pics\xE1kat",
        "pics\xE1t",
        "pina",
        "pin\xE1k",
        "pin\xE1kat",
        "pin\xE1t",
        "pofa",
        "pof\xE1kat",
        "pof\xE1t",
        "p\xF6cs",
        "p\xF6cs\xF6k",
        "p\xF6cs\xF6ket",
        "p\xF6cs\xF6t",
        "punci",
        "puncik",
        "segg",
        "seggek",
        "seggeket",
        "segget",
        "seggfej",
        "seggfejek",
        "seggfejeket",
        "seggfejet",
        "szajha",
        "szajh\xE1k",
        "szajh\xE1kat",
        "szajh\xE1t",
        "szar",
        "szarabb",
        "szarik",
        "szarok",
        "szarokat",
        "szart"
      ] }.words,
      italian: { words: [
        "allupato",
        "ammucchiata",
        "anale",
        "arrapato",
        "arrusa",
        "arruso",
        "assatanato",
        "bagascia",
        "bagassa",
        "bagnarsi",
        "baldracca",
        "balle",
        "battere",
        "battona",
        "belino",
        "biga",
        "bocchinara",
        "bocchino",
        "bofilo",
        "boiata",
        "bordello",
        "brinca",
        "bucaiolo",
        "budi\xF9lo",
        "buona donna",
        "busone",
        "cacca",
        "caccati in mano e prenditi a schiaffi",
        "caciocappella",
        "cadavere",
        "cagare",
        "cagata",
        "cagna",
        "cammello",
        "cappella",
        "carciofo",
        "carit\xE0",
        "casci",
        "cazzata",
        "cazzimma",
        "cazzo",
        "checca",
        "chiappa",
        "chiavare",
        "chiavata",
        "ciospo",
        "ciucciami il cazzo",
        "coglione",
        "coglioni",
        "cornuto",
        "cozza",
        "culattina",
        "culattone",
        "culo",
        "di merda",
        "ditalino",
        "duro",
        "fare una\u0160",
        "fava",
        "femminuccia",
        "fica",
        "figa",
        "figlio di buona donna",
        "figlio di puttana",
        "figone",
        "finocchio",
        "fottere",
        "fottersi",
        "fracicone",
        "fregna",
        "frocio",
        "froscio",
        "fuori come un balcone",
        "goldone",
        "grilletto",
        "guanto",
        "guardone",
        "incazzarsi",
        "incoglionirsi",
        "ingoio",
        "l'arte bolognese",
        "leccaculo",
        "lecchino",
        "lofare",
        "loffa",
        "loffare",
        "lumaca",
        "manico",
        "mannaggia",
        "merda",
        "merdata",
        "merdoso",
        "mignotta",
        "minchia",
        "minchione",
        "mona",
        "monta",
        "montare",
        "mussa",
        "nave scuola",
        "nerchia",
        "nudo",
        "padulo",
        "palle",
        "palloso",
        "patacca",
        "patonza",
        "pecorina",
        "pesce",
        "picio",
        "pincare",
        "pipa",
        "pip\xEC",
        "pippone",
        "pirla",
        "pisciare",
        "piscio",
        "pisello",
        "pistola",
        "pistolotto",
        "pomiciare",
        "pompa",
        "pompino",
        "porca",
        "porca madonna",
        "porca miseria",
        "porca puttana",
        "porco due",
        "porco zio",
        "potta",
        "puppami",
        "puttana",
        "quaglia",
        "recchione",
        "regina",
        "rincoglionire",
        "rizzarsi",
        "rompiballe",
        "ruffiano",
        "sbattere",
        "sbattersi",
        "sborra",
        "sborrata",
        "sborrone",
        "sbrodolata",
        "scopare",
        "scopata",
        "scorreggiare",
        "sega",
        "slinguare",
        "slinguata",
        "smandrappata",
        "soccia",
        "socmel",
        "sorca",
        "spagnola",
        "spompinare",
        "sticchio",
        "stronza",
        "stronzata",
        "stronzo",
        "succhiami",
        "sveltina",
        "sverginare",
        "tarzanello",
        "terrone",
        "testa di cazzo",
        "tette",
        "tirare",
        "topa",
        "troia",
        "trombare",
        "uccello",
        "vacca",
        "vaffanculo",
        "vangare",
        "venire",
        "zinne",
        "zio cantante",
        "zoccola"
      ] }.words,
      japanese: { words: [
        "3p",
        "g \u30B9\u30DD\u30C3\u30C8",
        "s \uFF06 m",
        "sm",
        "sm\u5973\u738B",
        "xx",
        "\u30A2\u30B8\u30A2\u306E\u304B\u308F\u3044\u3044\u5973\u306E\u5B50",
        "\u30A2\u30B9\u30DB\u30FC\u30EB",
        "\u30A2\u30CA\u30EA\u30F3\u30B0\u30B9",
        "\u30A2\u30CA\u30EB",
        "\u3044\u305F\u305A\u3089",
        "\u30A4\u30E9\u30DE\u30C1\u30AA",
        "\u30A6\u30A7\u30D6\u30AB\u30E1\u30E9",
        "\u30A8\u30AF\u30B9\u30BF\u30B7\u30FC",
        "\u30A8\u30B9\u30B3\u30FC\u30C8",
        "\u30A8\u30C3\u30C1",
        "\u30A8\u30ED\u30C6\u30A3\u30BA\u30E0",
        "\u30A8\u30ED\u30C6\u30A3\u30C3\u30AF",
        "\u30AA\u30FC\u30AC\u30BA\u30E0",
        "\u30AA\u30AB\u30DE",
        "\u304A\u3057\u3063\u3053",
        "\u304A\u3057\u308A",
        "\u30AA\u30B7\u30EA",
        "\u304A\u3057\u308A\u306E\u3042\u306A",
        "\u304A\u3063\u3071\u3044",
        "\u30AA\u30C3\u30D1\u30A4",
        "\u30AA\u30CA\u30CB\u30FC",
        "\u30AA\u30DE\u30F3\u30B3",
        "\u304A\u3082\u3089\u3057",
        "\u304A\u5C3B",
        "\u30AB\u30FC\u30DE\u30B9\u30FC\u30C8\u30E9",
        "\u30AB\u30F3\u30C8",
        "\u30AF\u30EA\u30C8\u30EA\u30B9",
        "\u30B0\u30EB\u30FC\u30D7\u30FB\u30BB\u30C3\u30AF\u30B9",
        "\u30B0\u30ED",
        "\u30AF\u30F3\u30CB\u30EA\u30F3\u30B0\u30B9",
        "\u30B2\u30A4\u30FB\u30BB\u30C3\u30AF\u30B9",
        "\u30B2\u30A4\u306E\u7537\u6027",
        "\u30B2\u30A4\u30DC\u30FC\u30A4",
        "\u30B4\u30FC\u30EB\u30C7\u30F3\u30B7\u30E3\u30EF\u30FC",
        "\u30B3\u30AB\u30A4\u30F3",
        "\u30B4\u30C3\u30AF\u30F3",
        "\u30B5\u30C7\u30A3\u30BA\u30E0",
        "\u3057\u3070\u308A",
        "\u30B9\u30A6\u30A3\u30F3\u30AC\u30FC",
        "\u30B9\u30AB\u30FC\u30C8\u306E\u4E2D",
        "\u30B9\u30AB\u30C8\u30ED",
        "\u30B9\u30C8\u30E9\u30C3\u30D7\u30AA\u30F3",
        "\u30B9\u30C8\u30EA\u30C3\u30D7\u5287\u5834",
        "\u30B9\u30E9\u30C3\u30C8",
        "\u30B9\u30EA\u30C3\u30C8",
        "\u30BB\u30AF\u30B7\u30FC\u306A",
        "\u30BB\u30AF\u30B7\u30FC\u306A 10 \u4EE3",
        "\u30BB\u30C3\u30AF\u30B9",
        "\u30BD\u30C9\u30DF\u30FC",
        "\u3061\u3093\u3053",
        "\u30C7\u30A3\u30FC\u30D7\u30FB\u30B9\u30ED\u30FC\u30C8",
        "\u30C7\u30A3\u30C3\u30AF",
        "\u30C7\u30A3\u30EB\u30C9",
        "\u30C7\u30FC\u30C8\u30EC\u30A4\u30D7",
        "\u30C7\u30D6",
        "\u30C6\u30EC\u30D5\u30A9\u30F3\u30BB\u30C3\u30AF\u30B9",
        "\u30C9\u30C3\u30B0\u30B9\u30BF\u30A4\u30EB",
        "\u30C8\u30C3\u30D7\u30EC\u30B9",
        "\u306A\u3081",
        "\u30CB\u30AC\u30FC",
        "\u30CC\u30FC\u30C9",
        "\u30CD\u30AA\u30FB\u30CA\u30C1",
        "\u30CF\u30FC\u30C9\u30B3\u30A2",
        "\u30D1\u30A4\u30D1\u30F3",
        "\u30D0\u30A4\u30D6\u30EC\u30FC\u30BF\u30FC",
        "\u30D0\u30C3\u30AF\u30FB\u30B9\u30BF\u30A4\u30EB",
        "\u30D1\u30F3\u30C6\u30A3\u30FC",
        "\u30D3\u30C3\u30C1",
        "\u30D5\u30A1\u30C3\u30AF",
        "\u30D5\u30A1\u30F3\u30BF\u30B8\u30FC",
        "\u30D5\u30A3\u30B9\u30C8",
        "\u30D5\u30A7\u30C6\u30A3\u30C3\u30B7\u30E5",
        "\u30D5\u30A7\u30E9\u30C1\u30AA",
        "\u3075\u305F\u306A\u308A",
        "\u3076\u3063\u304B\u3051",
        "\u30D5\u30C3\u30AF",
        "\u30D7\u30EA\u30F3\u30B9 \u30A2\u30EB\u30D0\u30FC\u30C8 \u30D4\u30A2\u30B9",
        "\u30D7\u30EC\u30A4\u30DC\u30FC\u30A4",
        "\u30D9\u30A2\u30D0\u30C3\u30AF",
        "\u30DA\u30CB\u30B9",
        "\u30DA\u30CB\u30B9\u30D0\u30F3\u30C9",
        "\u30DC\u30FC\u30A4\u30BA\u30E9\u30D6",
        "\u30DC\u30FC\u30EB\u30AE\u30E3\u30B0",
        "\u30DC\u30FC\u30EB\u3092\u8E74\u308B",
        "\u307D\u3063\u3061\u3083\u308A",
        "\u30DB\u30E2",
        "\u30DD\u30EB\u30CE",
        "\u30DD\u30EB\u30CE\u30B0\u30E9\u30D5\u30A3\u30FC",
        "\u30DC\u30F3\u30C6\u30FC\u30B8",
        "\u30DE\u30B6\u30FC\u30FB\u30D5\u30A1\u30C3\u30AB\u30FC",
        "\u30DE\u30B9\u30BF\u30FC\u30D9\u30FC\u30B7\u30E7\u30F3",
        "\u307E\u3093\u3053",
        "\u3084\u304A\u3044",
        "\u3084\u308A\u307E\u3093",
        "\u30E6\u30C0\u30E4\u4EBA",
        "\u30E9\u30C6\u30A3\u30FC\u30CA",
        "\u30E9\u30D0\u30FC",
        "\u30E9\u30F3\u30B8\u30A7\u30EA\u30FC",
        "\u30EC\u30A4\u30D7",
        "\u30EC\u30BA\u30D3\u30A2\u30F3",
        "\u30ED\u30FC\u30BF\u30FC",
        "\u30ED\u30EA\u30FC\u30BF",
        "\u6DEB\u4E71",
        "\u9670\u6BDB",
        "\u9769\u6291\u5236",
        "\u9A0E\u4E0A\u4F4D",
        "\u5DE8\u6839",
        "\u5DE8\u4E73",
        "\u5F37\u59E6\u72AF",
        "\u7389\u306A\u3081",
        "\u7389\u8210\u3081",
        "\u7DCA\u7E1B",
        "\u8FD1\u89AA\u76F8\u59E6",
        "\u5ACC\u3044",
        "\u5F8C\u80CC\u4F4D",
        "\u5408\u610F\u306E\u6027\u4EA4",
        "\u62F7\u554F",
        "\u6BBA\u3057\u65B9",
        "\u6BBA\u4EBA\u4E8B\u4EF6",
        "\u6BBA\u4EBA\u65B9\u6CD5",
        "\u652F\u914D",
        "\u5150\u7AE5\u6027\u8650\u5F85",
        "\u81EA\u5DF1\u611B\u6027",
        "\u5C04\u7CBE",
        "\u624B\u30B3\u30AD",
        "\u7363\u59E6",
        "\u5973\u306E\u5B50",
        "\u5973\u738B\u69D8",
        "\u5973\u5B50\u9AD8\u751F",
        "\u5973\u88C5",
        "\u65B0\u3057\u3044\u30DD\u30EB\u30CE",
        "\u4EBA\u59BB",
        "\u4EBA\u7A2E",
        "\u6027\u4EA4",
        "\u6B63\u5E38\u4F4D",
        "\u751F\u6B96\u5668",
        "\u7CBE\u6DB2",
        "\u633F\u5165",
        "\u8DB3\u30D5\u30A7\u30C1",
        "\u8DB3\u3092\u5E83\u3052\u308B",
        "\u5927\u9670\u5507",
        "\u8131\u8863",
        "\u8336\u8272\u306E\u30B7\u30E3\u30EF\u30FC",
        "\u4E2D\u51FA\u3057",
        "\u6F6E\u5439\u304D\u5973",
        "\u6F6E\u5439\u304D\u7537\u6027",
        "\u76F4\u8178",
        "\u5243\u6BDB",
        "\u8C9E\u64CD\u5E2F",
        "\u5974\u96B7",
        "\u4E8C\u7A74",
        "\u4E73\u9996",
        "\u5C3F\u9053\u30D7\u30EC\u30A4",
        "\u8997\u304D",
        "\u58F2\u6625\u5A66",
        "\u7E1B\u308A",
        "\u5674\u51FA",
        "\u7CDE",
        "\u7CDE\u5C3F\u611B\u597D\u75C7",
        "\u7CDE\u4FBF",
        "\u5E73\u624B\u6253\u3061",
        "\u5909\u614B",
        "\u52C3\u8D77\u3059\u308B",
        "\u5922\u7CBE",
        "\u6BDB\u6DF1\u3044",
        "\u8A98\u60D1",
        "\u5E7C\u5150",
        "\u5E7C\u5150\u6027\u611B\u8005",
        "\u88F8",
        "\u88F8\u306E\u5973\u6027",
        "\u4E71\u4EA4",
        "\u4E21\u6027",
        "\u4E21\u6027\u5177\u6709",
        "\u4E21\u5200",
        "\u8F2A\u59E6",
        "\u534D",
        "\u5BA6\u5B98",
        "\u809B\u9580",
        "\u81A3"
      ] }.words,
      korean: { words: [
        "\uAC15\uAC04",
        "\uAC1C\uC0C8\uB07C",
        "\uAC1C\uC790\uC2DD",
        "\uAC1C\uC886",
        "\uAC1C\uCC28\uBC18",
        "\uAC70\uC720",
        "\uACC4\uC9D1\uB144",
        "\uACE0\uC790",
        "\uADFC\uCE5C",
        "\uB178\uBAA8",
        "\uB2C8\uAE30\uBBF8",
        "\uB4A4\uC9C8\uB798",
        "\uB538\uB538\uC774",
        "\uB54C\uC539",
        "\uB610\uB77C\uC774",
        "\uB664\uB188",
        "\uB85C\uB9AC\uD0C0",
        "\uB9DD\uAC00",
        "\uBAB0\uCE74",
        "\uBBF8\uCE5C",
        "\uBBF8\uCE5C\uC0C8\uB07C",
        "\uBC14\uBC14\uB9AC\uB9E8",
        "\uBCC0\uD0DC",
        "\uBCD1\uC2E0",
        "\uBCF4\uC9C0",
        "\uBD88\uC54C",
        "\uBE60\uAD6C\uB9AC",
        "\uC0AC\uAE4C\uC2DC",
        "\uC139\uC2A4",
        "\uC2A4\uC640\uD551",
        "\uC30D\uB188",
        "\uC528\uBC1C",
        "\uC528\uBC1C\uB188",
        "\uC528\uD314",
        "\uC539",
        "\uC539\uBB3C",
        "\uC539\uBE68",
        "\uC539\uC0C8\uB07C",
        "\uC539\uC54C",
        "\uC539\uCC3D",
        "\uC539\uD314",
        "\uC554\uCE90",
        "\uC560\uC790",
        "\uC57C\uB3D9",
        "\uC57C\uC0AC",
        "\uC57C\uC560\uB2C8",
        "\uC5C4\uCC3D",
        "\uC5D0\uB85C",
        "\uC5FC\uBCD1",
        "\uC618\uBCD1",
        "\uC720\uBAA8",
        "\uC721\uAC11",
        "\uC740\uAF34",
        "\uC790\uC704",
        "\uC790\uC9C0",
        "\uC7A1\uB144",
        "\uC885\uAC04\uB098",
        "\uC886",
        "\uC886\uB9CC",
        "\uC8FD\uC77C\uB144",
        "\uC950\uC886",
        "\uC9C1\uCD2C",
        "\uC9F1\uAE68",
        "\uCABD\uBC14\uB9AC",
        "\uCC3D\uB140",
        "\uD3EC\uB974\uB178",
        "\uD558\uB4DC\uCF54\uC5B4",
        "\uD638\uB85C",
        "\uD654\uB0E5\uB144",
        "\uD6C4\uB808\uC544\uB4E4",
        "\uD6C4\uC7A5",
        "\uD76C\uCB48\uADF8\uB9AC"
      ] }.words,
      norwegian: { words: [
        "drittsekk",
        "faen i helvete",
        "fitte",
        "j\xE6vla",
        "kuk",
        "kukene",
        "kuker",
        "nigger",
        "pikk",
        "sotr\xF8r",
        "st\xE5pikk",
        "st\xE5pikkene",
        "st\xE5pikker"
      ] }.words,
      persian: { words: [
        "\u0622\u0628 \u06A9\u06CC\u0631",
        "\u0627\u0631\u06AF\u0627\u0633\u0645",
        "\u0628\u0631\u0647\u0646\u0647",
        "\u067E\u0648\u0631\u0646",
        "\u067E\u0648\u0631\u0646\u0648",
        "\u062A\u062C\u0627\u0648\u0632",
        "\u062A\u062E\u0645\u06CC",
        "\u062C\u0642",
        "\u062C\u0642\u06CC",
        "\u062C\u0644\u0642",
        "\u062C\u0646\u062F\u0647",
        "\u0686\u0648\u0686\u0648\u0644",
        "\u062D\u0634\u0631",
        "\u062D\u0634\u0631\u06CC",
        "\u062F\u0627\u0641",
        "\u062F\u0648\u062F\u0648\u0644",
        "\u0633\u0627\u06A9 \u0632\u062F\u0646",
        "\u0633\u06A9\u0633",
        "\u0633\u06A9\u0633 \u06A9\u0631\u062F\u0646",
        "\u0633\u06A9\u0633\u06CC",
        "\u0633\u0648\u067E\u0631",
        "\u0634\u0642 \u06A9\u0631\u062F\u0646",
        "\u0634\u0647\u0648\u062A",
        "\u0634\u0647\u0648\u062A\u06CC",
        "\u0634\u0648\u0646\u0628\u0648\u0644",
        "\u0641\u06CC\u0644\u0645 \u0633\u0648\u067E\u0631",
        "\u06A9\u0633",
        "\u06A9\u0633 \u062F\u0627\u062F\u0646",
        "\u06A9\u0633 \u06A9\u0631\u062F\u0646",
        "\u06A9\u0633\u06A9\u0634",
        "\u06A9\u0648\u0633",
        "\u06A9\u0648\u0646",
        "\u06A9\u0648\u0646 \u062F\u0627\u062F\u0646",
        "\u06A9\u0648\u0646 \u06A9\u0631\u062F\u0646",
        "\u06A9\u0648\u0646\u06A9\u0634",
        "\u06A9\u0648\u0646\u06CC",
        "\u06A9\u06CC\u0631",
        "\u06A9\u06CC\u0631\u06CC",
        "\u0644\u0627\u067E\u0627",
        "\u0644\u0627\u067E\u0627\u06CC\u06CC",
        "\u0644\u0627\u0634\u06CC",
        "\u0644\u062E\u062A",
        "\u0644\u0634",
        "\u0645\u0646\u06CC",
        "\u0647\u0631\u0632\u0647"
      ] }.words,
      polish: { words: [
        "burdel",
        "burdelmama",
        "chuj",
        "chujnia",
        "ciota",
        "cipa",
        "cyc",
        "debil",
        "dmucha\u0107",
        "do kurwy n\u0119dzy",
        "dupa",
        "dupek",
        "duperele",
        "dziwka",
        "fiut",
        "g\xF3wno",
        "g\xF3wno prawda",
        "huj",
        "jajco",
        "jajeczko",
        "jajko",
        "jajo",
        "ja pierdol\u0119",
        "jeba\u0107",
        "jebany",
        "kurwa",
        "kurwy",
        "kutafon",
        "kutas",
        "liza\u0107 pa\u0142\u0119",
        "obci\u0105ga\u0107 chuja",
        "obci\u0105ga\u0107 fiuta",
        "obci\u0105ga\u0107 loda",
        "pieprzy\u0107",
        "pierdolec",
        "pierdoli\u0107",
        "pierdolni\u0119ty",
        "pierdo\u0142a",
        "pierdzie\u0107",
        "pizda",
        "pojeb",
        "popierdolony",
        "robic loda",
        "robi\u0107 loda",
        "rucha\u0107",
        "rzyga\u0107",
        "skurwysyn",
        "sraczka",
        "sra\u0107",
        "suka",
        "syf",
        "wkurwia\u0107",
        "zajebisty"
      ] }.words,
      portuguese: { words: [
        "aborto",
        "amador",
        "\xE2nus",
        "aranha",
        "ariano",
        "balalao",
        "bastardo",
        "bicha",
        "biscate",
        "bissexual",
        "boceta",
        "boob",
        "bosta",
        "braulio de borracha",
        "bumbum",
        "burro",
        "cabrao",
        "cacete",
        "cagar",
        "camisinha",
        "caralho",
        "cerveja",
        "chochota",
        "chupar",
        "clitoris",
        "coca\xEDna",
        "colhoes",
        "comer",
        "cona",
        "consolo",
        "corno",
        "cu",
        "dar o rabo",
        "dum raio",
        "esporra",
        "fecal",
        "filho da puta",
        "foda",
        "foda-se",
        "foder",
        "frango assado",
        "gozar",
        "grelho",
        "hero\xEDna",
        "heterosexual",
        "homem gay",
        "homoer\xF3tico",
        "homosexual",
        "inferno",
        "l\xE9sbica",
        "lolita",
        "mama",
        "merda",
        "paneleiro",
        "passar um cheque",
        "pau",
        "peidar",
        "p\xEAnis",
        "pinto",
        "porra",
        "puta",
        "puta que pariu",
        "puta que te pariu",
        "queca",
        "sacanagem",
        "saco",
        "torneira",
        "transar",
        "vai-te foder",
        "vai tomar no cu",
        "veado",
        "vibrador",
        "xana",
        "xochota"
      ] }.words,
      russian: { words: [
        "bychara",
        "byk",
        "chernozhopyi",
        "dolboy'eb",
        "ebalnik",
        "ebalo",
        "ebalom sch'elkat",
        "gol",
        "mudack",
        "opizdenet",
        "osto'eblo",
        "ostokhuitel'no",
        "ot'ebis",
        "otmudohat",
        "otpizdit",
        "otsosi",
        "padlo",
        "pedik",
        "perdet",
        "petuh",
        "pidar gnoinyj",
        "pizda",
        "pizdato",
        "pizdatyi",
        "piz'det",
        "pizdetc",
        "pizdoi nakryt'sja",
        "pizd'uk",
        "piz`dyulina",
        "podi ku'evo",
        "poeben",
        "po'imat' na konchik",
        "po'iti posrat",
        "po khuy",
        "poluchit pizdy",
        "pososi moyu konfetku",
        "prissat",
        "proebat",
        "promudobl'adsksya pizdopro'ebina",
        "propezdoloch",
        "prosrat",
        "raspeezdeyi",
        "raspizdatyi",
        "raz'yebuy",
        "raz'yoba",
        "s'ebat'sya",
        "shalava",
        "styervo",
        "sukin syn",
        "svodit posrat",
        "svoloch",
        "trakhat'sya",
        "trimandoblydskiy pizdoproyob",
        "ubl'yudok",
        "uboy",
        "u'ebitsche",
        "vafl'a",
        "vafli lovit",
        "v pizdu",
        "vyperdysh",
        "vzdrochennyi",
        "yeb vas",
        "za'ebat",
        "zaebis",
        "zalupa",
        "zalupat",
        "zasranetc",
        "zassat",
        "zlo'ebuchy",
        "\u0431\u0430\u0440\u0434\u0430\u043A",
        "\u0431\u0437\u0434\u0451\u043D\u043E\u043A",
        "\u0431\u043B\u044F\u0434\u043A\u0438",
        "\u0431\u043B\u044F\u0434\u043E\u0432\u0430\u0442\u044C",
        "\u0431\u043B\u044F\u0434\u0441\u0442\u0432\u043E",
        "\u0431\u043B\u044F\u0434\u044C",
        "\u0431\u0443\u0433\u043E\u0440",
        "\u0432\u043E \u043F\u0438\u0437\u0434\u0443",
        "\u0432\u0441\u0442\u0430\u0442\u044C \u0440\u0430\u043A\u043E\u043C",
        "\u0432\u044B\u0451\u0431\u044B\u0432\u0430\u0442\u044C\u0441\u044F",
        "\u0433\u0430\u043D\u0434\u043E\u043D",
        "\u0433\u043E\u0432\u043D\u043E",
        "\u0433\u043E\u0432\u043D\u044E\u043A",
        "\u0433\u043E\u043B\u044B\u0439",
        "\u0434\u0430\u0442\u044C \u043F\u0438\u0437\u0434\u044B",
        "\u0434\u0435\u0440\u044C\u043C\u043E",
        "\u0434\u0440\u043E\u0447\u0438\u0442\u044C",
        "\u0434\u0440\u0443\u0433\u043E\u0439 \u0434\u0440\u0430\u0437\u043D\u0438\u0442\u0441\u044F",
        "\u0451\u0431\u0430\u0440\u044C",
        "\u0435\u0431\u0430\u0442\u044C",
        "\u0435\u0431\u0430\u0442\u044C-\u043A\u043E\u043F\u0430\u0442\u044C",
        "\u0435\u0431\u043B\u043E",
        "\u0435\u0431\u043D\u0443\u0442\u044C",
        "\u0451\u0431 \u0442\u0432\u043E\u044E \u043C\u0430\u0442\u044C",
        "\u0436\u043E\u043F\u0430",
        "\u0436\u043E\u043F\u043E\u043B\u0438\u0437",
        "\u0438\u0433\u0440\u0430\u0442\u044C \u043D\u0430 \u043A\u043E\u0436\u0430\u043D\u043E\u0439 \u0444\u043B\u0435\u0439\u0442\u0435",
        "\u0438\u0437\u043C\u0443\u0434\u043E\u0445\u0430\u0442\u044C",
        "\u043A\u0430\u0436\u0434\u044B\u0439 \u0434\u0440\u043E\u0447\u0438\u0442 \u043A\u0430\u043A \u043E\u043D \u0445\u043E\u0447\u0435\u0442",
        "\u043A\u0430\u043A\u0430\u044F \u0440\u0430\u0437\u043D\u0438\u0446\u0430",
        "\u043A\u0430\u043A \u0434\u0432\u0430 \u043F\u0430\u043B\u044C\u0446\u0430 \u043E\u0431\u043E\u0441\u0441\u0430\u0442\u044C",
        "\u043A\u0443\u0440\u0438\u0442\u0435 \u043C\u043E\u044E \u0442\u0440\u0443\u0431\u043A\u0443",
        "\u043B\u044B\u0441\u043E\u0433\u043E \u0432 \u043A\u0443\u043B\u0430\u043A\u0435 \u0433\u043E\u043D\u044F\u0442\u044C",
        "\u043C\u0430\u043B\u043E\u0444\u044F",
        "\u043C\u0430\u043D\u0434\u0430",
        "\u043C\u0430\u043D\u0434\u0430\u0432\u043E\u0448\u043A\u0430",
        "\u043C\u0435\u043D\u0442",
        "\u043C\u0443\u0434\u0430",
        "\u043C\u0443\u0434\u0438\u043B\u043E",
        "\u043C\u0443\u0434\u043E\u0437\u043C\u043E\u043D",
        "\u043D\u0430\u0435\u0431\u0430\u0442\u044C",
        "\u043D\u0430\u0435\u0431\u0435\u043D\u0438\u0442\u044C\u0441\u044F",
        "\u043D\u0430\u0435\u0431\u043D\u0443\u0442\u044C\u0441\u044F",
        "\u043D\u0430 \u0444\u0438\u0433",
        "\u043D\u0430 \u0445\u0443\u0439",
        "\u043D\u0430 \u0445\u0443\u044E \u0432\u0435\u0440\u0442\u0435\u0442\u044C",
        "\u043D\u0430 \u0445\u0443\u044F",
        "\u043D\u0430\u0445\u0443\u044F\u0447\u0438\u0442\u044C\u0441\u044F",
        "\u043D\u0435\u0432\u0435\u0431\u0435\u043D\u043D\u044B\u0439",
        "\u043D\u0435 \u0435\u0431\u0435\u0442",
        "\u043D\u0438 \u0437\u0430 \u0445\u0443\u0439 \u0441\u043E\u0431\u0430\u0447\u0443",
        "\u043D\u0438 \u0445\u0443\u044F",
        "\u043E\u0431\u043D\u0430\u0436\u0435\u043D\u043D\u044B\u0439",
        "\u043E\u0431\u043E\u0441\u0441\u0430\u0442\u044C\u0441\u044F \u043C\u043E\u0436\u043D\u043E",
        "\u043E\u0434\u0438\u043D \u0435\u0431\u0451\u0442\u0441\u044F",
        "\u043E\u043F\u0435\u0441\u0434\u043E\u043B",
        "\u043E\u0444\u0438\u0433\u0435\u0442\u044C",
        "\u043E\u0445\u0443\u0435\u0442\u044C",
        "\u043E\u0445\u0443\u0439\u0442\u0435\u043B\u044C\u043D\u043E",
        "\u043F\u043E\u043B\u043E\u0432\u043E\u0435 \u0441\u043D\u043E\u0448\u0435\u043D\u0438\u0435",
        "\u0441\u0435\u043A\u0441",
        "\u0441\u0438\u0441\u043A\u0438",
        "\u0441\u043F\u0438\u0437\u0434\u0438\u0442\u044C",
        "\u0441\u0440\u0430\u0442\u044C",
        "\u0441\u0441\u0430\u0442\u044C",
        "\u0442\u0440\u0430x\u0430\u0442\u044C",
        "\u0442\u044B \u043C\u043D\u0435 \u0432\u0430\u043D\u044C\u043A\u0443 \u043D\u0435 \u0432\u0430\u043B\u044F\u0439",
        "\u0444\u0438\u0433\u0430",
        "\u0445\u0430\u043F\u0430\u0442\u044C",
        "\u0445\u0435\u0440 \u0441 \u043D\u0435\u0439",
        "\u0445\u0435\u0440 \u0441 \u043D\u0438\u043C",
        "\u0445\u043E\u0445\u043E\u043B",
        "\u0445\u0440\u0435\u043D",
        "\u0445\u0443\u0451\u0432\u043E",
        "\u0445\u0443\u0451\u0432\u044B\u0439",
        "\u0445\u0443\u0435\u043C \u0433\u0440\u0443\u0448\u0438 \u043E\u043A\u043E\u043B\u0430\u0447\u0438\u0432\u0430\u0442\u044C",
        "\u0445\u0443\u0435\u043F\u043B\u0435\u0442",
        "\u0445\u0443\u0438\u043B\u043E",
        "\u0445\u0443\u0438\u043D\u0435\u0439 \u0441\u0442\u0440\u0430\u0434\u0430\u0442\u044C",
        "\u0445\u0443\u0438\u043D\u044F",
        "\u0445\u0443\u0439",
        "\u0445\u0443\u0439\u043D\u0443\u0442\u044C",
        "\u0445\u0443\u0439 \u043F\u0438\u043D\u0430\u0442\u044C"
      ] }.words,
      spanish: { words: [
        "sesinato",
        "asno",
        "bastardo",
        "Bollera",
        "Cabron",
        "Cabr\xF3n",
        "Caca",
        "Chupada",
        "Chupapollas",
        "Chupet\xF3n",
        "concha",
        "Concha de tu madre",
        "Co\xF1o",
        "Coprofag\xEDa",
        "Culo",
        "Drogas",
        "Esperma",
        "Fiesta de salchichas",
        "Follador",
        "Follar",
        "Gilipichis",
        "Gilipollas",
        "Hacer una paja",
        "Haciendo el amor",
        "Hero\xEDna",
        "Hija de puta",
        "Hijaputa",
        "Hijo de puta",
        "Hijoputa",
        "Idiota",
        "Imb\xE9cil",
        "infierno",
        "Jilipollas",
        "Kapullo",
        "Lameculos",
        "Maciza",
        "Macizorra",
        "maldito",
        "Mamada",
        "Marica",
        "Maric\xF3n",
        "Mariconazo",
        "martillo",
        "Mierda",
        "Nazi",
        "Orina",
        "Pedo",
        "Pervertido",
        "Pez\xF3n",
        "Pinche",
        "Pis",
        "Prostituta",
        "Puta",
        "Racista",
        "Ramera",
        "S\xE1dico",
        "Semen",
        "Sexo",
        "Sexo oral",
        "Soplagaitas",
        "Soplapollas",
        "Tetas grandes",
        "T\xEDa buena",
        "Travesti",
        "Trio",
        "Verga",
        "vete a la mierda",
        "Vulva"
      ] }.words,
      turkish: { words: [
        "aardappels afgieteng",
        "achter het raam zitten",
        "afberen",
        "aflebberen",
        "afrossen",
        "afrukken",
        "aftrekken",
        "afwerkplaats",
        "afzeiken",
        "afzuigen",
        "anderhalve man en een paardekop",
        "anita",
        "asbak",
        "aso",
        "bagger schijten",
        "balen",
        "bedonderen",
        "befborstelg",
        "beffen",
        "bekken",
        "belazeren",
        "besodemieterd zijn",
        "besodemieteren",
        "beurt",
        "boemelen",
        "boerelul",
        "boerenpummelg",
        "bokkelul",
        "botergeil",
        "broekhoesten",
        "brugpieperg",
        "buffelen",
        "buiten de pot piesen",
        "da's kloten van de bok",
        "de ballen",
        "de hoer spelen",
        "de hond uitlaten",
        "de koffer induiken",
        "delg",
        "de pijp aan maarten geven",
        "de pijp uitgaan",
        "dombo",
        "draaikontg",
        "driehoog achter wonen",
        "drolg",
        "drooggeiler",
        "droogkloot",
        "een beurt geven",
        "een nummertje maken",
        "een wip maken",
        "eikel",
        "engerd",
        "flamoes",
        "flikken",
        "flikker",
        "gadverdamme",
        "galbak",
        "gat",
        "gedoogzone",
        "geilneef",
        "gesodemieter",
        "godverdomme",
        "graftak",
        "gras maaien",
        "gratenkutg",
        "greppeldel",
        "griet",
        "hoempert",
        "hoer",
        "hoerenbuurt",
        "hoerenloper",
        "hoerig",
        "hol",
        "hufter",
        "huisdealer",
        "johny",
        "kanen",
        "kettingzeugg",
        "klaarkomen",
        "klerebeer",
        "klojo",
        "klooien",
        "klootjesvolk",
        "klootoog",
        "klootzak",
        "kloten",
        "knor",
        "kontg",
        "kontneuken",
        "krentekakker",
        "kut",
        "kuttelikkertje",
        "kwakkieg",
        "liefdesgrot",
        "lul",
        "lul-de-behanger",
        "lulhannes",
        "lummel",
        "mafketel",
        "matennaaierg",
        "matje",
        "mof",
        "mutsg",
        "naaien",
        "naakt",
        "neuken",
        "neukstier",
        "nicht",
        "oetlul",
        "opgeilen",
        "opkankeren",
        "oprotten",
        "opsodemieteren",
        "op z'n hondjes",
        "op z'n sodemieter geven",
        "opzouten",
        "ouwehoer",
        "ouwehoeren",
        "ouwe rukker",
        "paal",
        "paardelul",
        "palen",
        "penozeg",
        "piesen",
        "pijpbekkieg",
        "pijpen",
        "pik",
        "pleurislaaier",
        "poep",
        "poepen",
        "poot",
        "portiekslet",
        "pot",
        "potverdorie",
        "publiciteitsgeil",
        "raaskallen",
        "reet",
        "reetridder",
        "reet trappen, voor zijn",
        "remsporeng",
        "reutelen",
        "rothoer",
        "rotzak",
        "rukhond",
        "rukken",
        "schatje",
        "schijt",
        "schijten",
        "schoft",
        "schuinsmarcheerder",
        "shit",
        "slempen",
        "sletg",
        "sletterig",
        "slik mijn zaad",
        "snolg",
        "spuiten",
        "standje",
        "standje-69g",
        "stoephoer",
        "stootje",
        "strontg",
        "sufferdg",
        "tapijtnek",
        "teefg",
        "temeier",
        "teringlijer",
        "toeter",
        "tongzoeng",
        "triootjeg",
        "trottoir prostitu\xE9e",
        "trottoirteef",
        "vergallen",
        "verkloten",
        "verneuken",
        "viespeuk",
        "vingeren",
        "vleesroos",
        "voor jan lul",
        "voor jan-met-de-korte-achternaam",
        "watje",
        "welzijnsmafia",
        "wijf",
        "wippen",
        "wuftje",
        "zaadje",
        "zakkenwasser",
        "zeiken",
        "zeiker",
        "zuigen",
        "zuiplap"
      ] }.words,
      swedish: { words: [
        "arsle",
        "brutta",
        "discofitta",
        "dra \xE5t helvete",
        "fan",
        "fitta",
        "fittig",
        "f\xF6r helvete",
        "helvete",
        "h\xE5rd",
        "j\xE4vlar",
        "knulla",
        "kuk",
        "kuks\xE5s",
        "k\xF6tthuvud",
        "k\xF6ttnacke",
        "moona",
        "moonade",
        "moonar",
        "moonat",
        "mutta",
        "nigger",
        "neger",
        "olla",
        "pippa",
        "pitt",
        "prutt",
        "p\xF6k",
        "runka",
        "r\xF6v",
        "r\xF6vh\xE5l",
        "r\xF6vknulla",
        "satan",
        "skita",
        "skit ner dig",
        "sk\xE4ggbiff",
        "snedfitta",
        "snefitta",
        "stake",
        "subba",
        "s\xE5s",
        "s\xE4tta p\xE5",
        "tusan"
      ] }.words,
      thai: { words: [
        "\u0E01\u0E23\u0E30\u0E14\u0E2D",
        "\u0E01\u0E23\u0E30\u0E40\u0E14\u0E49\u0E32",
        "\u0E01\u0E23\u0E30\u0E2B\u0E23\u0E35\u0E48",
        "\u0E01\u0E30\u0E1B\u0E34",
        "\u0E01\u0E39",
        "\u0E02\u0E35\u0E49",
        "\u0E04\u0E27\u0E22",
        "\u0E08\u0E34\u0E4B\u0E21",
        "\u0E08\u0E39\u0E4B",
        "\u0E40\u0E08\u0E4A\u0E01",
        "\u0E40\u0E08\u0E35\u0E4A\u0E22\u0E27",
        "\u0E14\u0E2D\u0E01\u0E17\u0E2D\u0E07",
        "\u0E15\u0E2D\u0E41\u0E2B\u0E25",
        "\u0E15\u0E39\u0E14",
        "\u0E19\u0E49\u0E4D\u0E32\u0E41\u0E15\u0E01",
        "\u0E21\u0E36\u0E07",
        "\u0E41\u0E21\u0E48\u0E07",
        "\u0E40\u0E22\u0E47\u0E14",
        "\u0E23\u0E39\u0E15\u0E39\u0E14",
        "\u0E25\u0E49\u0E32\u0E07\u0E15\u0E39\u0E49\u0E40\u0E22\u0E47\u0E19",
        "\u0E2A\u0E49\u0E19\u0E15\u0E35\u0E19",
        "\u0E2A\u0E31\u0E14",
        "\u0E40\u0E2A\u0E37\u0E2D\u0E01",
        "\u0E2B\u0E0D\u0E34\u0E07\u0E0A\u0E32\u0E15\u0E34\u0E0A\u0E31\u0E48\u0E27",
        "\u0E2B\u0E25\u0E31\u0E48\u0E07",
        "\u0E2B\u0E48\u0E32",
        "\u0E2B\u0E4D\u0E32",
        "\u0E2B\u0E35",
        "\u0E40\u0E2B\u0E35\u0E49\u0E22",
        "\u0E2D\u0E21\u0E19\u0E01\u0E40\u0E02\u0E32",
        "\u0E44\u0E2D\u0E49\u0E04\u0E27\u0E32\u0E22"
      ] }.words
    };
    SeverityLevel = /* @__PURE__ */ ((SeverityLevel2) => {
      SeverityLevel2[SeverityLevel2["EXACT"] = 1] = "EXACT";
      SeverityLevel2[SeverityLevel2["FUZZY"] = 2] = "FUZZY";
      return SeverityLevel2;
    })(SeverityLevel || {});
    POSITIVE_INDICATORS = /* @__PURE__ */ new Set([
      "amazing",
      "awesome",
      "excellent",
      "fantastic",
      "great",
      "love",
      "wonderful",
      "brilliant",
      "perfect",
      "incredible",
      "outstanding",
      "superb",
      "magnificent",
      "marvelous",
      "spectacular",
      "phenomenal",
      "terrific",
      "fabulous",
      "divine",
      "best",
      "good",
      "nice",
      "cool",
      "sweet",
      "rad",
      "sick",
      "dope",
      "fire",
      "lit",
      "epic",
      "legendary",
      "godlike",
      "insane",
      "crazy",
      "wild",
      "beast",
      "movie",
      "film",
      "show",
      "song",
      "music",
      "game",
      "book",
      "restaurant",
      "food",
      "dish",
      "meal",
      "place",
      "spot",
      "location",
      "experience"
    ]);
    NEGATIVE_INDICATORS = /* @__PURE__ */ new Set([
      "hate",
      "terrible",
      "awful",
      "horrible",
      "disgusting",
      "pathetic",
      "stupid",
      "idiot",
      "moron",
      "loser",
      "worthless",
      "useless",
      "garbage",
      "trash",
      "suck",
      "sucks",
      "worst",
      "bad",
      "ugly",
      "gross",
      "nasty",
      "annoying",
      "irritating",
      "frustrating",
      "disappointing",
      "lame",
      "weak",
      "fail",
      "you",
      "your",
      "yourself",
      "u",
      "ur",
      "ure",
      "youre"
    ]);
    GAMING_POSITIVE = /* @__PURE__ */ new Set([
      "player",
      "gamer",
      "team",
      "squad",
      "clan",
      "guild",
      "match",
      "game",
      "round",
      "level",
      "boss",
      "raid",
      "quest",
      "achievement",
      "skill",
      "build",
      "loadout",
      "strategy",
      "tactic",
      "play",
      "move",
      "combo"
    ]);
    POSITIVE_PHRASES = /* @__PURE__ */ new Map([
      ["the bomb", 0.9],
      ["da bomb", 0.9],
      ["bomb.com", 0.9],
      ["bomb diggity", 0.9],
      ["photo bomb", 0.8],
      ["bath bomb", 0.8],
      ["bomb squad", 0.7]
    ]);
    NEGATIVE_PHRASES = /* @__PURE__ */ new Map([
      ["you are", 0.1],
      ["ur a", 0.1],
      ["such a", 0.2],
      ["fucking", 0.1],
      ["damn", 0.2]
    ]);
    ContextAnalyzer = class {
      constructor(config) {
        this.contextWindow = config.contextWindow;
        this.language = config.language;
        this.domainWhitelists = new Set(config.domainWhitelists || []);
      }
      /**
      * Analyzes the context around a profanity match to determine if it should be flagged
      */
      analyzeContext(text, matchWord, matchIndex) {
        const words = this.tokenize(text);
        const matchWordIndex = this.findWordIndex(words, matchIndex);
        if (matchWordIndex === -1) return {
          contextScore: 0.5,
          reason: "Could not locate match in tokenized text",
          isWhitelisted: false
        };
        const startIndex = Math.max(0, matchWordIndex - this.contextWindow);
        const endIndex = Math.min(words.length, matchWordIndex + this.contextWindow + 1);
        const contextWords = words.slice(startIndex, endIndex);
        const contextText = contextWords.join(" ").toLowerCase();
        const phraseResult = this.checkPhraseContext(contextText, matchWord);
        if (phraseResult) return phraseResult;
        if (this.isDomainWhitelisted(contextWords, matchWord)) return {
          contextScore: 0.8,
          reason: "Domain-specific whitelist match",
          isWhitelisted: true
        };
        const sentimentScore = this.calculateSentimentScore(contextWords, matchWordIndex - startIndex);
        return {
          contextScore: sentimentScore,
          reason: this.generateReason(sentimentScore, contextWords),
          isWhitelisted: false
        };
      }
      checkPhraseContext(contextText, matchWord) {
        for (const [phrase, score] of POSITIVE_PHRASES.entries()) if (contextText.includes(phrase)) return {
          contextScore: score,
          reason: `Positive phrase detected: "${phrase}"`,
          isWhitelisted: true
        };
        for (const [phrase, score] of NEGATIVE_PHRASES.entries()) if (contextText.includes(phrase)) return {
          contextScore: score,
          reason: `Negative phrase detected: "${phrase}"`,
          isWhitelisted: false
        };
        return null;
      }
      isDomainWhitelisted(contextWords, matchWord) {
        for (const word of contextWords) if (this.domainWhitelists.has(word) || GAMING_POSITIVE.has(word)) return true;
        return false;
      }
      generateReason(score, contextWords) {
        if (score >= 0.7) return "Positive context detected - likely not profanity";
        else if (score <= 0.3) return "Negative context detected - likely profanity";
        else return "Neutral context - uncertain classification";
      }
      tokenize(text) {
        return text.toLowerCase().replace(/[^\w\s]/g, " ").split(/\s+/).filter((word) => word.length > 0);
      }
      findWordIndex(words, charIndex) {
        let currentPos = 0;
        for (let i = 0; i < words.length; i++) {
          if (currentPos >= charIndex) return Math.max(0, i - 1);
          currentPos += words[i].length + 1;
        }
        return words.length - 1;
      }
      calculateSentimentScore(contextWords, matchPosition) {
        let positiveCount = 0;
        let negativeCount = 0;
        const totalWords = contextWords.length;
        for (let i = 0; i < contextWords.length; i++) {
          const word = contextWords[i];
          const distance = Math.abs(i - matchPosition);
          const weight = Math.max(0.1, 1 - distance * 0.2);
          if (POSITIVE_INDICATORS.has(word)) positiveCount += weight;
          else if (NEGATIVE_INDICATORS.has(word)) negativeCount += weight;
        }
        const totalSentiment = positiveCount + negativeCount;
        if (totalSentiment === 0) return 0.5;
        const rawScore = positiveCount / totalSentiment;
        let adjustedScore = rawScore;
        const confidenceMultiplier = Math.min(1, totalWords / 5);
        adjustedScore = 0.5 + (adjustedScore - 0.5) * confidenceMultiplier;
        if (contextWords.some((word) => [
          "you",
          "your",
          "u",
          "ur"
        ].includes(word)) && rawScore < 0.7) adjustedScore *= 0.7;
        if (contextWords.some((word) => [
          "movie",
          "song",
          "game",
          "book",
          "show",
          "this",
          "that",
          "it"
        ].includes(word)) && rawScore > 0.3) adjustedScore = Math.min(1, adjustedScore * 1.3);
        return Math.max(0, Math.min(1, adjustedScore));
      }
      /**
      * Updates the domain whitelist for this analyzer instance
      */
      updateDomainWhitelist(newWhitelist) {
        this.domainWhitelists = new Set(newWhitelist);
      }
      /**
      * Adds words to the domain whitelist
      */
      addToDomainWhitelist(words) {
        words.forEach((word) => this.domainWhitelists.add(word.toLowerCase()));
      }
    };
    Filter = class {
      constructor(config) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l;
        const defaultLanguage = "english";
        this.enableContextAware = (_a = config == null ? void 0 : config.enableContextAware) != null ? _a : false;
        this.contextWindow = (_b = config == null ? void 0 : config.contextWindow) != null ? _b : 3;
        this.confidenceThreshold = (_c = config == null ? void 0 : config.confidenceThreshold) != null ? _c : 0.7;
        this.primaryLanguage = ((_d = config == null ? void 0 : config.languages) == null ? void 0 : _d[0]) || defaultLanguage;
        if (this.enableContextAware) this.contextAnalyzer = new ContextAnalyzer({
          contextWindow: this.contextWindow,
          language: this.primaryLanguage,
          domainWhitelists: ((_e = config == null ? void 0 : config.domainWhitelists) == null ? void 0 : _e[this.primaryLanguage]) || []
        });
        let words = [];
        this.caseSensitive = (_f = config == null ? void 0 : config.caseSensitive) != null ? _f : false;
        this.allowObfuscatedMatch = (_g = config == null ? void 0 : config.allowObfuscatedMatch) != null ? _g : false;
        this.wordBoundaries = (_h = config == null ? void 0 : config.wordBoundaries) != null ? _h : !this.allowObfuscatedMatch;
        this.replaceWith = config == null ? void 0 : config.replaceWith;
        this.severityLevels = (_i = config == null ? void 0 : config.severityLevels) != null ? _i : false;
        this.ignoreWords = new Set(((_j = config == null ? void 0 : config.ignoreWords) == null ? void 0 : _j.map((word) => word.toLowerCase())) || []);
        this.logProfanity = (_k = config == null ? void 0 : config.logProfanity) != null ? _k : false;
        this.fuzzyToleranceLevel = (_l = config == null ? void 0 : config.fuzzyToleranceLevel) != null ? _l : 0.8;
        if (config == null ? void 0 : config.allLanguages) {
          for (const lang in dictionary_default) if (Object.prototype.hasOwnProperty.call(dictionary_default, lang)) words = [...words, ...dictionary_default[lang]];
        } else {
          const languages = (config == null ? void 0 : config.languages) || ["english"];
          new Set(languages).forEach((lang) => {
            words = [...words, ...dictionary_default[lang]];
          });
        }
        if (config == null ? void 0 : config.customWords) words = [...words, ...config.customWords];
        this.words = new Map(words.map((word) => [word.toLowerCase(), 1]));
      }
      debugLog(...args) {
        if (this.logProfanity) console.log("[glin-profanity]", ...args);
      }
      normalizeObfuscated(text) {
        let normalized = text.replace(/([a-zA-Z])\1{1,}/g, "$1$1");
        const charMap = {
          "@": "a",
          $: "s",
          "!": "i",
          "1": "i",
          "*": ""
        };
        normalized = normalized.replace(/[@$!1*]/g, (m2) => charMap[m2] || m2);
        return normalized;
      }
      getRegex(word) {
        const flags = this.caseSensitive ? "g" : "gi";
        const escapedWord = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const boundary = this.wordBoundaries ? "\\b" : "";
        return new RegExp(`${boundary}${escapedWord}${boundary}`, flags);
      }
      isFuzzyToleranceMatch(word, text) {
        const simplifiedText = text.toLowerCase().replace(/[^a-z]/g, "");
        const simplifiedWord = word.toLowerCase();
        let matchCount = 0;
        let index = 0;
        for (let i = 0; i < simplifiedText.length; i++) if (simplifiedText[i] === simplifiedWord[index]) {
          matchCount++;
          index++;
          if (index === simplifiedWord.length) break;
        }
        return matchCount / simplifiedWord.length >= this.fuzzyToleranceLevel;
      }
      evaluateSeverity(word, text) {
        if (this.wordBoundaries && this.getRegex(word).test(text)) return 1;
        if (this.getRegex(word).test(text)) return 1;
        if (this.isFuzzyToleranceMatch(word, text)) return 2;
      }
      isProfane(value) {
        const input = this.allowObfuscatedMatch ? this.normalizeObfuscated(value) : value;
        for (const word of this.words.keys()) if (!this.ignoreWords.has(word.toLowerCase()) && this.evaluateSeverity(word, input) !== void 0) return true;
        return false;
      }
      matches(word) {
        return this.isProfane(word);
      }
      checkProfanity(text) {
        if (!this.enableContextAware) {
          let input2 = this.allowObfuscatedMatch ? this.normalizeObfuscated(text) : text;
          input2 = input2.toLowerCase();
          const profaneWords2 = [];
          const severityMap2 = {};
          for (const dictWord of this.words.keys()) {
            if (this.ignoreWords.has(dictWord.toLowerCase())) continue;
            const severity = this.evaluateSeverity(dictWord, input2);
            if (severity !== void 0) {
              const regex = this.getRegex(dictWord);
              let match;
              while ((match = regex.exec(input2)) !== null) {
                profaneWords2.push(match[0]);
                if (severityMap2[match[0]] === void 0) severityMap2[match[0]] = severity;
              }
            }
          }
          let processedText2 = text;
          if (this.replaceWith && profaneWords2.length > 0) {
            const uniqueWords = Array.from(new Set(profaneWords2));
            for (const word of uniqueWords) {
              const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
              const replacementRegex = this.wordBoundaries ? new RegExp(`\\b${escaped}\\b`, "gi") : new RegExp(escaped, "gi");
              processedText2 = processedText2.replace(replacementRegex, this.replaceWith);
            }
          }
          return {
            containsProfanity: profaneWords2.length > 0,
            profaneWords: Array.from(new Set(profaneWords2)),
            processedText: this.replaceWith ? processedText2 : void 0,
            severityMap: this.severityLevels && Object.keys(severityMap2).length > 0 ? severityMap2 : void 0
          };
        }
        let input = this.allowObfuscatedMatch ? this.normalizeObfuscated(text) : text;
        input = input.toLowerCase();
        const originalText = text;
        const profaneWords = [];
        const severityMap = {};
        const matches = [];
        for (const dictWord of this.words.keys()) {
          if (this.ignoreWords.has(dictWord.toLowerCase())) continue;
          const severity = this.evaluateSeverity(dictWord, input);
          if (severity !== void 0) {
            const regex = this.getRegex(dictWord);
            let match;
            while ((match = regex.exec(input)) !== null) {
              const matchedWord = match[0];
              const matchIndex = match.index;
              const matchObj = {
                word: matchedWord,
                index: matchIndex,
                severity
              };
              if (this.enableContextAware && this.contextAnalyzer) {
                const contextResult = this.contextAnalyzer.analyzeContext(originalText, matchedWord, matchIndex);
                matchObj.contextScore = contextResult.contextScore;
                matchObj.reason = contextResult.reason;
                matchObj.isWhitelisted = contextResult.isWhitelisted;
                if (contextResult.isWhitelisted || contextResult.contextScore > this.confidenceThreshold) continue;
              }
              profaneWords.push(matchedWord);
              if (severityMap[matchedWord] === void 0) severityMap[matchedWord] = severity;
              matches.push(matchObj);
            }
          }
        }
        if (profaneWords.length > 0) this.debugLog("Detected:", profaneWords);
        let processedText = text;
        if (this.replaceWith && profaneWords.length > 0) {
          const uniqueWords = Array.from(new Set(profaneWords));
          for (const word of uniqueWords) {
            const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
            const replacementRegex = this.wordBoundaries ? new RegExp(`\\b${escaped}\\b`, "gi") : new RegExp(escaped, "gi");
            processedText = processedText.replace(replacementRegex, this.replaceWith);
          }
        }
        let contextScore;
        if (this.enableContextAware && matches.length > 0) contextScore = matches.reduce((sum, match) => sum + (match.contextScore || 0.5), 0) / matches.length;
        return {
          containsProfanity: profaneWords.length > 0,
          profaneWords: Array.from(new Set(profaneWords)),
          processedText: this.replaceWith ? processedText : void 0,
          severityMap: this.severityLevels && Object.keys(severityMap).length > 0 ? severityMap : void 0,
          matches: matches.length > 0 ? matches : void 0,
          contextScore,
          reason: matches.length > 0 ? `Found ${matches.length} potential profanity matches` : "No profanity detected"
        };
      }
      checkProfanityWithMinSeverity(text, minSeverity = 1) {
        const result = this.checkProfanity(text);
        return {
          filteredWords: result.severityMap && result.profaneWords.length > 0 ? result.profaneWords.filter((word) => {
            var _a;
            const severity = (_a = result.severityMap) == null ? void 0 : _a[word];
            return typeof severity === "number" && severity >= minSeverity;
          }) : [],
          result
        };
      }
    };
    globalWhitelist_default = { whitelist: [
      "Document",
      "Assume",
      "Assistant",
      "Assignment",
      "Bass",
      "Class",
      "Grass",
      "Pass",
      "Analytics",
      "Pension",
      "Night",
      "Butler",
      "Canal",
      "Election",
      "Spreadsheet",
      "Accountant",
      "Cucumber",
      "Analysis",
      "Japan",
      "Analytics",
      "Manipulate",
      "Shoot",
      "Button",
      "Scrutiny",
      "Constitution",
      "Associate",
      "Country"
    ] };
    import_react = __toESM(require_react(), 1);
    useProfanityChecker = (config) => {
      var _a;
      const [result, setResult] = (0, import_react.useState)(null);
      const checkText2 = (0, import_react.useCallback)((text) => {
        const checkResult = checkProfanity(text, config);
        setResult(checkResult);
        return checkResult;
      }, [config]);
      const checkTextAsync = (0, import_react.useCallback)((text) => __async(null, null, function* () {
        const checkResult = yield checkProfanityAsync(text, config);
        setResult(checkResult);
        return checkResult;
      }), [config]);
      const isWordProfaneCallback = (0, import_react.useCallback)((word) => {
        return isWordProfane(word, config);
      }, [config]);
      return {
        result,
        checkText: checkText2,
        checkTextAsync,
        reset: (0, import_react.useCallback)(() => setResult(null), []),
        isDirty: (_a = result == null ? void 0 : result.containsProfanity) != null ? _a : false,
        isWordProfane: isWordProfaneCallback
      };
    };
  }
});

// node_modules/@series-inc/rundot-game-sdk/dist/errors-Hh9bR1wU.js
function _typeof(o) {
  "@babel/helpers - typeof";
  return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
    return typeof o2;
  } : function(o2) {
    return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
  }, _typeof(o);
}
function toPrimitive(t, r2) {
  if ("object" != _typeof(t) || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (void 0 !== e) {
    var i = e.call(t, r2 || "default");
    if ("object" != _typeof(i)) return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return ("string" === r2 ? String : Number)(t);
}
function toPropertyKey(t) {
  var i = toPrimitive(t, "string");
  return "symbol" == _typeof(i) ? i : i + "";
}
function _defineProperty(e, r2, t) {
  return (r2 = toPropertyKey(r2)) in e ? Object.defineProperty(e, r2, {
    value: t,
    enumerable: true,
    configurable: true,
    writable: true
  }) : e[r2] = t, e;
}
var RundotApiError = class extends Error {
  constructor(code, message, status = 0, detail, errorDetail, retryAfterMs) {
    super(message);
    _defineProperty(this, "code", void 0);
    _defineProperty(this, "status", void 0);
    _defineProperty(this, "detail", void 0);
    _defineProperty(this, "errorDetail", void 0);
    _defineProperty(this, "retryAfterMs", void 0);
    this.name = "RundotApiError";
    this.code = code;
    this.status = status;
    this.detail = detail;
    this.errorDetail = errorDetail;
    this.retryAfterMs = retryAfterMs;
  }
};
var RateLimitedError = class extends RundotApiError {
  constructor(retryAfterMs, message) {
    super("RATE_LIMITED", message !== null && message !== void 0 ? message : `Rate limited. Retry after ${Math.ceil(retryAfterMs / 1e3)}s.`, 429, void 0, void 0, retryAfterMs);
    _defineProperty(this, "retryAfterMs", void 0);
    this.name = "RateLimitedError";
    this.retryAfterMs = retryAfterMs;
  }
};

// node_modules/@series-inc/rundot-game-sdk/dist/TeamLeaderboardApi-4NA-8Ct5.js
var CREDITS_EXHAUSTED_CODE = "CREDITS_EXHAUSTED";
var CreditsExhaustedError = class extends Error {
  constructor(message, info) {
    super(message);
    _defineProperty(this, "code", CREDITS_EXHAUSTED_CODE);
    _defineProperty(this, "billedTo", void 0);
    _defineProperty(this, "paywallShown", void 0);
    _defineProperty(this, "paywallOutcome", void 0);
    this.name = "CreditsExhaustedError";
    this.billedTo = info.billedTo;
    this.paywallShown = info.paywallShown;
    this.paywallOutcome = info.paywallOutcome;
  }
};
function asCreditsExhaustedError(err) {
  if (err instanceof CreditsExhaustedError) return err;
  if (err === null || typeof err !== "object") return null;
  if (err.code !== "CREDITS_EXHAUSTED") return null;
  let billedTo = "owner";
  let paywallShown = false;
  let paywallOutcome = null;
  const detail = err.detail;
  if (typeof detail === "string" && detail.length > 0) try {
    const parsed = JSON.parse(detail);
    if (parsed.billedTo === "owner" || parsed.billedTo === "player") billedTo = parsed.billedTo;
    if (typeof parsed.paywallShown === "boolean") paywallShown = parsed.paywallShown;
    if (parsed.paywallOutcome === "purchased" || parsed.paywallOutcome === "cancelled" || parsed.paywallOutcome === "pending" || parsed.paywallOutcome === null) paywallOutcome = parsed.paywallOutcome;
  } catch {
  }
  return new CreditsExhaustedError(err instanceof RundotApiError || err instanceof Error ? err.message : "Creator credits exhausted", {
    billedTo,
    paywallShown,
    paywallOutcome
  });
}
async function mapCreditsExhaustion(call) {
  try {
    return await call;
  } catch (err) {
    var _asCreditsExhaustedEr;
    throw (_asCreditsExhaustedEr = asCreditsExhaustedError(err)) !== null && _asCreditsExhaustedEr !== void 0 ? _asCreditsExhaustedEr : err;
  }
}
function isUnsupportedMessageError(error) {
  if (error instanceof Error) return error.message.includes("Unsupported message type") || error.message.includes("HANDLER_NOT_IMPLEMENTED");
  if (typeof error === "object" && error !== null && "error" in error) {
    const errStr = String(error.error);
    return errStr.includes("Unsupported message type") || errStr.includes("HANDLER_NOT_IMPLEMENTED");
  }
  return false;
}
var warned = /* @__PURE__ */ new Set();
function warnDeprecated(feature, message) {
  if (warned.has(feature)) return;
  warned.add(feature);
  console.warn(message !== null && message !== void 0 ? message : `[RUN] "${feature}" is deprecated and will be removed in a future release.`);
}
var MAX_IMAGE_GEN_SEED = 2147483647;
function assertValidImageGenSeed(seed) {
  if (seed === void 0) return;
  if (!Number.isInteger(seed) || seed < 0 || seed > 2147483647) throw new Error(`imageGen: seed must be an integer between 0 and ${MAX_IMAGE_GEN_SEED} (got ${seed})`);
}
function utf8ByteLength(s2) {
  let bytes = 0;
  for (let i = 0; i < s2.length; i++) {
    const code = s2.charCodeAt(i);
    if (code < 128) bytes += 1;
    else if (code < 2048) bytes += 2;
    else if (code >= 55296 && code <= 56319) {
      bytes += 4;
      i++;
    } else bytes += 3;
  }
  return bytes;
}
function toMillis(value) {
  if (value && typeof value === "object") {
    var _v$seconds, _v$nanoseconds;
    const v = value;
    if (typeof v.toMillis === "function") try {
      return v.toMillis();
    } catch {
      return value;
    }
    const seconds = (_v$seconds = v.seconds) !== null && _v$seconds !== void 0 ? _v$seconds : v._seconds;
    const nanos = (_v$nanoseconds = v.nanoseconds) !== null && _v$nanoseconds !== void 0 ? _v$nanoseconds : v._nanoseconds;
    if (typeof seconds === "number" && typeof nanos === "number") return seconds * 1e3 + Math.floor(nanos / 1e6);
  }
  return value;
}
function normalizeEntry(entry) {
  if (!entry || typeof entry !== "object") return entry;
  const e = entry;
  return {
    ...e,
    submittedAt: toMillis(e.submittedAt),
    expiresAt: toMillis(e.expiresAt)
  };
}
function normalizeScoresResponse(payload) {
  if (!payload || typeof payload !== "object") return payload;
  const p = payload;
  const result = { ...p };
  if (Array.isArray(p.entries)) result.entries = p.entries.map(normalizeEntry);
  if (p.context && typeof p.context === "object") {
    const c2 = p.context;
    result.context = {
      ...c2,
      topEntries: Array.isArray(c2.topEntries) ? c2.topEntries.map(normalizeEntry) : c2.topEntries,
      beforePlayer: Array.isArray(c2.beforePlayer) ? c2.beforePlayer.map(normalizeEntry) : c2.beforePlayer,
      playerEntry: c2.playerEntry ? normalizeEntry(c2.playerEntry) : c2.playerEntry,
      afterPlayer: Array.isArray(c2.afterPlayer) ? c2.afterPlayer.map(normalizeEntry) : c2.afterPlayer
    };
  }
  return result;
}
var HASH_ALGORITHM_WEB_CRYPTO = "SHA-256";
async function computeScoreHash(score, duration, token, sealingNonce, sealingSecret) {
  const fullPayload = `${`score:${score}|duration:${duration}|token:${token}`}|nonce:${sealingNonce}`;
  const encoder = new TextEncoder();
  const keyData = encoder.encode(sealingSecret);
  const messageData = encoder.encode(fullPayload);
  const cryptoKey = await crypto.subtle.importKey("raw", keyData, {
    name: "HMAC",
    hash: HASH_ALGORITHM_WEB_CRYPTO
  }, false, ["sign"]);
  const signature = await crypto.subtle.sign("HMAC", cryptoKey, messageData);
  return Array.from(new Uint8Array(signature)).map((b) => b.toString(16).padStart(2, "0")).join("");
}
function mapSubmitScoreFailure(error) {
  const message = error instanceof Error ? error.message : String(error);
  if ((error === null || error === void 0 ? void 0 : error.code) === "score-token-rejected") return {
    accepted: false,
    failureReason: "token_rejected",
    reason: message
  };
  if (/token does not belong to profile/i.test(message)) return {
    accepted: false,
    failureReason: "identity_changed",
    reason: message
  };
  if (/could not be verified|replay verification failed/i.test(message)) return {
    accepted: false,
    failureReason: "replay_rejected",
    reason: message
  };
  if (/invalid leaderboard submission/i.test(message)) return {
    accepted: false,
    failureReason: "invalid_submission",
    reason: message
  };
}
function mapLeaderboardCallError(error, methodName) {
  const code = error === null || error === void 0 ? void 0 : error.code;
  if (isUnsupportedMessageError(error) || code === "NOT_SUPPORTED") {
    const msg = error instanceof Error ? error.message : String(error);
    return new RundotApiError("NOT_SUPPORTED", `${methodName} is not supported by this host version: ${msg}`, 0);
  }
  const message = error instanceof Error ? error.message : String(error);
  if (code === "INVALID_ARGUMENT" || code === "validation-error") return new RundotApiError("INVALID_ARGUMENT", message, 400);
  if (error instanceof Error) return error;
  return new Error(message);
}
var REPLAY_INLINE_MAX_BYTES = 4194304;
function assertReplayWithinInlineCap(replay) {
  const bytes = utf8ByteLength(JSON.stringify(replay));
  if (bytes > 4194304) throw new RundotApiError("PAYLOAD_TOO_LARGE", `Replay of ${bytes} bytes exceeds the inline submission cap of ${REPLAY_INLINE_MAX_BYTES} bytes. Shorten the run or contact support about oversize replay uploads.`, 413);
}
var TeamLeaderboardError = class extends Error {
  constructor(message, code) {
    super(message);
    _defineProperty(this, "code", void 0);
    this.name = "TeamLeaderboardError";
    this.code = code;
  }
};
function isRecord(val) {
  return typeof val === "object" && val !== null;
}
function toTeamLeaderboardError(error) {
  if (error instanceof TeamLeaderboardError) return error;
  const errObj = isRecord(error) ? error : void 0;
  const nestedError = isRecord(errObj === null || errObj === void 0 ? void 0 : errObj.error) ? errObj.error : void 0;
  const rawCode = typeof (errObj === null || errObj === void 0 ? void 0 : errObj.code) === "string" && errObj.code || typeof (errObj === null || errObj === void 0 ? void 0 : errObj.errorCode) === "string" && errObj.errorCode || typeof (nestedError === null || nestedError === void 0 ? void 0 : nestedError.code) === "string" && nestedError.code || "";
  const message = typeof (errObj === null || errObj === void 0 ? void 0 : errObj.message) === "string" && errObj.message || typeof (nestedError === null || nestedError === void 0 ? void 0 : nestedError.message) === "string" && nestedError.message || String(error);
  const status = typeof (errObj === null || errObj === void 0 ? void 0 : errObj.status) === "number" && errObj.status || typeof (errObj === null || errObj === void 0 ? void 0 : errObj.statusCode) === "number" && errObj.statusCode || typeof (nestedError === null || nestedError === void 0 ? void 0 : nestedError.status) === "number" && nestedError.status || 0;
  let code = "unknown";
  const normalized = String(rawCode).toLowerCase().replace(/_/g, "-");
  if (normalized === "not-supported" || normalized === "handler-not-implemented" || normalized === "not-implemented" || normalized === "unsupported-message-type" || message.toLowerCase().includes("unsupported message type") || message.toLowerCase().includes("handler not implemented")) code = "not-supported";
  else if (!rawCode && (status === 404 || message.includes("(404)") || message.includes(" 404") || message.includes("status 404") || message.toLowerCase().includes("not found"))) code = "not-supported";
  else if (normalized === "not-configured" || normalized === "team-leaderboard-not-configured") code = "not-configured";
  else if (normalized === "unknown-mode") code = "unknown-mode";
  else if (normalized === "invalid-cursor") code = "invalid-cursor";
  else if (normalized === "invalid-argument" || normalized === "invalid-arguments") code = "invalid-argument";
  else if (normalized === "unauthorized" || normalized === "auth-header-missing" || normalized === "auth-token-missing" || normalized === "token-expired" || normalized === "invalid-token" || status === 401 || /\(401\)|status 401\b/i.test(message)) code = "unauthorized";
  return new TeamLeaderboardError(message, code);
}

// node_modules/@series-inc/rundot-game-sdk/dist/ClipsApiImpl-BMjHXgGi.js
function createProxiedMethod(methodName, mockImpl) {
  return function(...args) {
    if (methodName.startsWith("on") && typeof args[0] === "function") {
      if (!this._bootstrap._localHandlers) this._bootstrap._localHandlers = {};
      this._bootstrap._localHandlers[methodName] = args[0];
      if (this._bootstrap.rundotGame && typeof this._bootstrap.rundotGame[methodName] === "function") return this._bootstrap.rundotGame[methodName](...args);
      return true;
    }
    if (this._bootstrap.rundotGame && typeof this._bootstrap.rundotGame[methodName] === "function") return this._bootstrap.rundotGame[methodName](...args);
    return mockImpl.apply(this, args);
  };
}
function createProxiedObject(objectName, mockImpl) {
  const self2 = this;
  function createNestedProxy(target, realApiPath) {
    return new Proxy(target, { get: function(targetObj, prop, receiver) {
      if (self2._bootstrap.rundotGame && realApiPath) {
        let realApiValue = self2._bootstrap.rundotGame;
        const pathParts = realApiPath.split(".");
        for (const part of pathParts) if (realApiValue && realApiValue[part]) realApiValue = realApiValue[part];
        else {
          realApiValue = null;
          break;
        }
        if (realApiValue && prop in realApiValue) {
          const realValue = Reflect.get(realApiValue, prop, receiver);
          if (realValue && typeof realValue === "object" && typeof realValue !== "function") return createNestedProxy(realValue, `${realApiPath}.${prop}`);
          return realValue;
        }
      }
      const value = Reflect.get(targetObj, prop);
      if (typeof value === "function") return function(...args) {
        return value.apply(self2, args);
      };
      if (value && typeof value === "object" && !Array.isArray(value)) return createNestedProxy(value, realApiPath ? `${realApiPath}.${prop}` : prop);
      return value;
    } });
  }
  return createNestedProxy(mockImpl, objectName);
}
function isWebPlatform() {
  return typeof window !== "undefined" && !window.ReactNativeWebView;
}
var MOCK_DELAYS = {
  short: 100,
  medium: 500,
  long: 1e3
};
function createMockDelay(ms = MOCK_DELAYS.short) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
var MockDebug = { enabled: false };
function mockLog(tag, message, ...args) {
  if (MockDebug.enabled) console.log(`[${tag}] ${message}`, ...args);
}
var TAG$8 = "Mock Ads";
var MockAdsApi = class {
  constructor(mockOverlay) {
    _defineProperty(this, "mockOverlay", void 0);
    this.mockOverlay = mockOverlay;
  }
  async isRewardedAdReadyAsync() {
    mockLog(TAG$8, "isRewardedAdReadyAsync \u2192 true");
    await createMockDelay(MOCK_DELAYS.short);
    return true;
  }
  async isInterstitialAdReadyAsync() {
    mockLog(TAG$8, "isInterstitialAdReadyAsync \u2192 true");
    await createMockDelay(MOCK_DELAYS.short);
    return true;
  }
  async showRewardedAdAsync(options) {
    mockLog(TAG$8, "showRewardedAdAsync");
    await this.mockOverlay.showAdOverlay("rewarded", options);
    return true;
  }
  async showInterstitialAd(options) {
    mockLog(TAG$8, "showInterstitialAd");
    await this.mockOverlay.showAdOverlay("interstitial", options);
    return true;
  }
};
function toPromptWireRequest(request) {
  return {
    promptId: request.promptId,
    input: request.input
  };
}
function serializeCanvasInState(state2) {
  if (state2 === null || state2 === void 0) return state2;
  if (typeof HTMLCanvasElement !== "undefined" && state2 instanceof HTMLCanvasElement) return state2.toDataURL("image/jpeg", 0.85);
  if (Array.isArray(state2)) return state2.map((item) => serializeCanvasInState(item));
  if (typeof state2 === "object") {
    const result = {};
    for (const [key, value] of Object.entries(state2)) result[key] = serializeCanvasInState(value);
    return result;
  }
  return state2;
}
var DEFAULT_ASSET_LIBRARY_BASE_URL = "https://storage.googleapis.com/run-asset-library";
function defaultPackBaseUrl(packId, version) {
  return `${DEFAULT_ASSET_LIBRARY_BASE_URL}/packs/${packId}@${version}`;
}
var MockAssetLibraryApi = class {
  constructor(rundotGameApi) {
    _defineProperty(this, "rundotGameApi", void 0);
    this.rundotGameApi = rundotGameApi;
  }
  async getPackBaseUrl(packId, version) {
    return defaultPackBaseUrl(packId, version);
  }
  async loadAssetsBundle(game, bundleKey, fileType = "stow") {
    return await (await this.rundotGameApi.cdn.fetchFromCdn(`${game}/${bundleKey}.${fileType}`)).arrayBuffer();
  }
};
var MockAnalyticsApi = class {
  async recordCustomEvent(eventName, payload) {
    await createMockDelay(MOCK_DELAYS.short);
  }
  async trackFunnelStep(stepNumber, stepName, funnelName, funnelOrder) {
    await createMockDelay(MOCK_DELAYS.short);
  }
};
var MockAvatarApi = class {
  constructor(rundotGameApi) {
    _defineProperty(this, "_rundotGameApi", void 0);
    _defineProperty(this, "cachedAssets", null);
    _defineProperty(this, "cachedVersion", "");
    this._rundotGameApi = rundotGameApi;
  }
  downloadAssetPaths() {
    return this.getAllAssetPaths();
  }
  async deleteAvatar() {
    const currentProfile = this._rundotGameApi.getProfile();
    const profileId = (currentProfile === null || currentProfile === void 0 ? void 0 : currentProfile.id) || "default_profile";
    localStorage.removeItem(`rundot-game-mock-avatar3d-${profileId}`);
  }
  async loadAvatar(avatar3dId) {
    const rundotGameApi = this._rundotGameApi;
    let config;
    if (avatar3dId) config = await this.selectAvatarConfig(avatar3dId, false);
    else {
      const currentProfile = rundotGameApi.getProfile();
      const profileId = (currentProfile === null || currentProfile === void 0 ? void 0 : currentProfile.id) || "default_profile";
      if (profileId === "default_profile") config = await this.selectAvatarConfig(null, true);
      else config = await this.selectAvatarConfig(profileId, false);
    }
    return config || null;
  }
  async saveAvatar(config) {
    const currentProfile = this._rundotGameApi.getProfile();
    const profileId = (currentProfile === null || currentProfile === void 0 ? void 0 : currentProfile.id) || "default_profile";
    localStorage.setItem(`rundot-game-mock-avatar3d-${profileId}`, JSON.stringify(config));
    return `mock_avatar3d_${profileId}_${Date.now()}`;
  }
  downloadManifest() {
    return this.loadAssetsManifest();
  }
  async showEditor(options) {
    if (window.RundotGamePrototyping) return new Promise((resolve) => {
      window.RundotGamePrototyping.showAvatarEditorOverlay(options, resolve);
    });
    await createMockDelay(MOCK_DELAYS.medium);
    const mockAvatarConfig = await this.selectAvatarConfig(null, false);
    if (Math.random() > 0.3) return {
      wasChanged: true,
      config: mockAvatarConfig,
      savedAvatarId: `mock_avatar_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    };
    else return {
      wasChanged: false,
      config: null,
      savedAvatarId: null
    };
  }
  async getAssets() {
    let cachedAssets = this.cachedAssets;
    if (!cachedAssets) cachedAssets = (await this.loadAssetsManifest()).categories;
    return cachedAssets;
  }
  async loadAssetsManifest() {
    const baseManifestUrl = this._rundotGameApi.cdn.resolveAvatarAssetUrl("assets.json");
    const manifestUrl = `${baseManifestUrl}${baseManifestUrl.includes("?") ? "&" : "?"}v=${Date.now()}`;
    try {
      const response = await fetch(manifestUrl, {
        method: "GET",
        headers: {
          Accept: "application/json, text/plain, */*",
          "Content-Type": "application/json"
        },
        mode: "cors",
        cache: "no-cache"
      });
      if (!response.ok) throw new Error(`Failed to fetch assets manifest: ${response.status} ${response.statusText}`);
      const manifest = await response.json();
      this.cachedAssets = manifest.categories || {};
      this.cachedVersion = manifest.version;
      return manifest;
    } catch (error) {
      console.error("[RUN:mock] Failed to load assets manifest:", error);
      console.warn("[RUN:mock] Using fallback minimal manifest for development");
      const fallbackManifest = {
        version: "dev-fallback",
        generatedAt: (/* @__PURE__ */ new Date()).toISOString(),
        categories: {
          head: {
            type: "mesh",
            assets: [{
              id: "head_default",
              filename: "head_default.glb",
              displayName: "Default Head"
            }, {
              id: "head_variant1",
              filename: "head_variant1.glb",
              displayName: "Head Variant 1"
            }]
          },
          outfit: {
            type: "mesh",
            assets: [{
              id: "outfit_default",
              filename: "outfit_default.glb",
              displayName: "Default Outfit"
            }, {
              id: "outfit_casual",
              filename: "outfit_casual.glb",
              displayName: "Casual Outfit"
            }]
          },
          hat: {
            type: "mesh",
            assets: [{
              id: "hat_none",
              filename: "hat_none.glb",
              displayName: "No Hat"
            }, {
              id: "hat_cap",
              filename: "hat_cap.glb",
              displayName: "Baseball Cap"
            }]
          },
          hair: {
            type: "mesh",
            assets: [{
              id: "hair_default",
              filename: "hair_default.glb",
              displayName: "Default Hair"
            }, {
              id: "hair_long",
              filename: "hair_long.glb",
              displayName: "Long Hair"
            }]
          },
          "face-accessory": {
            type: "mesh",
            assets: [{
              id: "glasses_none",
              filename: "glasses_none.glb",
              displayName: "No Glasses"
            }, {
              id: "glasses_regular",
              filename: "glasses_regular.glb",
              displayName: "Regular Glasses"
            }]
          },
          animation: {
            type: "mesh",
            assets: [{
              id: "idle_default",
              filename: "idle_default.glb",
              displayName: "Default Idle"
            }, {
              id: "wave",
              filename: "wave.glb",
              displayName: "Wave Animation"
            }]
          }
        }
      };
      this.cachedAssets = fallbackManifest.categories;
      this.cachedVersion = fallbackManifest.version;
      return fallbackManifest;
    }
  }
  async selectAvatarConfig(avatarId = null, useDefaults = false) {
    const categories = await this.getAssets();
    const rng = avatarId ? this.seededRandom(avatarId) : () => Math.random();
    const headAsset = this.selectAsset(categories, "head", rng, avatarId, useDefaults);
    const outfitAsset = this.selectAsset(categories, "outfit", rng, avatarId, useDefaults);
    const hatAsset = this.selectAsset(categories, "hat", rng, avatarId, useDefaults);
    const hairAsset = this.selectAsset(categories, "hair", rng, avatarId, useDefaults);
    const faceAccessoryAsset = this.selectAsset(categories, "face-accessory", rng, avatarId, useDefaults);
    const animationAsset = this.selectAsset(categories, "animation", rng, avatarId, useDefaults);
    return {
      headAsset: headAsset.filename,
      outfitAsset: outfitAsset.filename,
      animationAsset: animationAsset.filename,
      faceAccessoryAsset: faceAccessoryAsset.filename,
      hairAsset: hairAsset.filename,
      hatAsset: hatAsset.filename,
      skinColor: null
    };
  }
  selectAsset(manifest, categoryId, rng, avatarId, useDefaults = false) {
    const categoryAssets = manifest[categoryId].assets;
    if (useDefaults) return categoryAssets[0];
    if (avatarId) return categoryAssets[Math.floor(rng() * categoryAssets.length)];
    return categoryAssets[0];
  }
  seededRandom(seed) {
    let state2 = this.simpleHash(seed);
    return function() {
      state2 = (state2 * 1664525 + 1013904223) % 4294967296;
      return state2 / 4294967296;
    };
  }
  simpleHash(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = (hash << 5) - hash + char;
      hash = hash & hash;
    }
    return Math.abs(hash);
  }
  async getAllAssetPaths() {
    const rundotGameApi = this._rundotGameApi;
    const assets = await this.getAssets();
    const allPaths = {};
    for (const [category, categoryData] of Object.entries(assets)) allPaths[category] = ((categoryData === null || categoryData === void 0 ? void 0 : categoryData.assets) || []).map((asset) => rundotGameApi.cdn.resolveAvatarAssetUrl(`${category}/${asset.filename}`));
    return allPaths;
  }
};
var RpcAvatarApi = class RpcAvatarApi2 {
  warnDeprecated() {
    if (!RpcAvatarApi2.didWarn) {
      RpcAvatarApi2.didWarn = true;
      console.warn("[SDK] Avatar3D API is deprecated and will be removed in a future release.");
    }
  }
  constructor(rpcClient, rundotGameApi) {
    _defineProperty(this, "rundotGameApi", void 0);
    _defineProperty(this, "rpcClient", void 0);
    this.rpcClient = rpcClient;
    this.rundotGameApi = rundotGameApi;
  }
  async downloadAssetPaths() {
    this.warnDeprecated();
    const rundotGameApi = this.rundotGameApi;
    const manifestUrl = rundotGameApi.cdn.resolveAvatarAssetUrl("assets.json");
    const categories = (await this.fetchFromCdn(manifestUrl)).categories || {};
    const assetPaths = {};
    for (const categoryKey in categories) {
      const categoryData = categories[categoryKey];
      const categoryPath = categoryKey;
      assetPaths[categoryKey] = ((categoryData === null || categoryData === void 0 ? void 0 : categoryData.assets) || []).map((asset) => {
        return rundotGameApi.cdn.resolveAvatarAssetUrl(categoryPath + "/" + asset.filename);
      });
    }
    return assetPaths;
  }
  async downloadManifest() {
    this.warnDeprecated();
    const manifestUrl = this.rundotGameApi.cdn.resolveAvatarAssetUrl("assets.json");
    return await this.fetchFromCdn(manifestUrl);
  }
  async loadAvatar(avatarId) {
    this.warnDeprecated();
    return await this.rpcClient.call("H5_AVATAR3D_LOAD", { avatar3dId: avatarId });
  }
  saveAvatar(config) {
    this.warnDeprecated();
    return this.rpcClient.call("H5_AVATAR3D_SAVE", { config });
  }
  deleteAvatar() {
    this.warnDeprecated();
    return this.rpcClient.call("H5_AVATAR3D_DELETE");
  }
  async showEditor(options) {
    this.warnDeprecated();
    const rawResult = await this.rpcClient.call("H5_STACK_PUSH_REQUEST", {
      targetAppId: "AVATAR3D",
      contextData: (options === null || options === void 0 ? void 0 : options.contextData) || {},
      appParams: {
        currentAvatar: options === null || options === void 0 ? void 0 : options.currentAvatar,
        onSave: options === null || options === void 0 ? void 0 : options.onSave,
        onCancel: options === null || options === void 0 ? void 0 : options.onCancel
      }
    });
    return {
      wasChanged: rawResult.wasChanged || false,
      config: rawResult.config || null,
      savedAvatarId: rawResult.savedAvatarId || null
    };
  }
  async fetchFromCdn(url) {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        Accept: "application/json, text/plain, */*",
        "Content-Type": "application/json"
      },
      mode: "cors",
      cache: "no-cache"
    });
    if (!response.ok) throw new Error(`CDN fetch failed: ${response.status} ${response.statusText}`);
    return await response.json();
  }
};
_defineProperty(RpcAvatarApi, "didWarn", false);
function initializeAvatar3d(rundotGameApi, host) {
  rundotGameApi.loadAvatar3dAsync = host.avatar3d.loadAvatar.bind(host.avatar3d);
  rundotGameApi.saveAvatar3dAsync = host.avatar3d.saveAvatar.bind(host.avatar3d);
  rundotGameApi.deleteAvatar3dAsync = host.avatar3d.deleteAvatar.bind(host.avatar3d);
  rundotGameApi.downloadAvatar3dManifestAsync = host.avatar3d.downloadManifest.bind(host.avatar3d);
  rundotGameApi.showAvatar3dEditorAsync = host.avatar3d.showEditor.bind(host.avatar3d);
  rundotGameApi.downloadAvatar3dAssetPathsAsync = host.avatar3d.downloadAssetPaths.bind(host.avatar3d);
}
var BaseCdnApi = class BaseCdnApi2 {
  /**
  * Remove leading slash from subPath
  */
  cleanSubPath(subPath) {
    return subPath.startsWith("/") ? subPath.slice(1) : subPath;
  }
  /**
  * Encode path parts - only encode the filename (last part) to preserve directory structure
  */
  encodePathParts(subPath) {
    const pathParts = subPath.split("/");
    return pathParts.map((part, index) => {
      return index === pathParts.length - 1 ? encodeURIComponent(part) : part;
    }).join("/");
  }
  /**
  * Check if subPath is already a full URL
  */
  isFullUrl(subPath) {
    return subPath.startsWith("http://") || subPath.startsWith("https://");
  }
  /**
  * Normalize base URL to not end with trailing slash
  */
  normalizeBaseUrl(url) {
    return url.endsWith("/") ? url.slice(0, -1) : url;
  }
  /**
  * Build full URL with encoding
  */
  buildCdnUrl(subPath, baseUrl) {
    const cleanSubPath = this.cleanSubPath(subPath);
    return `${baseUrl}/${this.encodePathParts(cleanSubPath)}`;
  }
  /**
  * Execute a fetch request with timeout handling
  */
  async executeFetch(url, options) {
    var _options$timeout;
    const controller = new AbortController();
    const timeoutMs = (_options$timeout = options === null || options === void 0 ? void 0 : options.timeout) !== null && _options$timeout !== void 0 ? _options$timeout : 3e4;
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetch(url, {
        mode: "cors",
        credentials: "omit",
        headers: { Accept: "*/*" },
        signal: controller.signal
      });
      clearTimeout(timeoutId);
      if (!response.ok) throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      return await response.blob();
    } catch (error) {
      clearTimeout(timeoutId);
      throw error;
    }
  }
  getAssetCdnBaseUrl() {
    return this.getCdnAssetsBaseUrl();
  }
  async resolveAssetUrl(subPath) {
    return this.buildCdnUrl(subPath, this.getCdnAssetsBaseUrl());
  }
  /** @deprecated 3D Avatar system is deprecated */
  resolveAvatarAssetUrl(subPath) {
    if (this.isFullUrl(subPath)) return subPath;
    return this.buildCdnUrl(`${BaseCdnApi2.AVATAR_ASSETS_PREFIX}/${subPath}`, this.getSharedAssetsCdnBaseUrl());
  }
  resolveSharedLibUrl(subPath) {
    if (this.isFullUrl(subPath)) return subPath;
    return this.buildCdnUrl(`${BaseCdnApi2.SHARED_LIBS_PREFIX}/${subPath}`, this.getSharedAssetsCdnBaseUrl());
  }
  async resolveAssetUrls(subPaths) {
    return await Promise.all(subPaths.map(async (p) => {
      try {
        return {
          path: p,
          status: "ok",
          url: await this.resolveAssetUrl(p)
        };
      } catch {
        return {
          path: p,
          status: "error",
          error: "ASSET_NOT_FOUND"
        };
      }
    }));
  }
  async refreshEntitlements() {
  }
};
_defineProperty(BaseCdnApi, "AVATAR_ASSETS_PREFIX", "avatar3d");
_defineProperty(BaseCdnApi, "SHARED_LIBS_PREFIX", "libs");
var FILE_EXTENSION_PATTERN = /\.(html?|php|jsp|aspx?)$/i;
var PER_APP_SUBDOMAIN_HOST_PATTERN = /^[a-z0-9-]+\.h5-apps\.(?:[a-z0-9-]+\.)?getreel\.com$/;
var PER_APP_LOCAL_HOST_PATTERN = /^[a-z0-9-]+\.h5-apps\.localhost(?::\d+)?$/;
function isPerAppSubdomain(host) {
  return PER_APP_SUBDOMAIN_HOST_PATTERN.test(host) || PER_APP_LOCAL_HOST_PATTERN.test(host);
}
function cleanPathSegments(url) {
  const pathParts = url.pathname.split("/").filter((part) => part.length > 0);
  const lastPart = pathParts[pathParts.length - 1];
  if (lastPart && FILE_EXTENSION_PATTERN.test(lastPart)) return pathParts.slice(0, -1);
  return pathParts;
}
function parseCdnLocationFromUrl(url) {
  if (isPerAppSubdomain(url.host)) {
    const cleanedParts2 = cleanPathSegments(url);
    if (cleanedParts2.length < 1) return null;
    const gameId2 = url.host.split(".")[0];
    const version2 = cleanedParts2[0];
    return {
      bucketBaseUrl: url.origin,
      gameId: gameId2,
      version: version2,
      shape: "per-app"
    };
  }
  const cleanedParts = cleanPathSegments(url);
  if (cleanedParts.length < 3) return null;
  const version = cleanedParts[cleanedParts.length - 1];
  const gameId = cleanedParts[cleanedParts.length - 2];
  const bucketPath = cleanedParts.slice(0, -2).join("/");
  return {
    bucketBaseUrl: bucketPath ? `${url.origin}/${bucketPath}` : url.origin,
    gameId,
    version,
    shape: "legacy"
  };
}
function parseCdnLocationFromWindow() {
  if (typeof window === "undefined") return null;
  try {
    return parseCdnLocationFromUrl(new URL(window.location.href));
  } catch {
    return null;
  }
}
var HostCdnApi = class HostCdnApi2 extends BaseCdnApi {
  constructor(rpcClient) {
    super();
    _defineProperty(this, "bucketBaseUrl", void 0);
    _defineProperty(this, "gameId", void 0);
    _defineProperty(this, "version", void 0);
    _defineProperty(this, "shape", void 0);
    _defineProperty(this, "rpcClient", void 0);
    _defineProperty(this, "manifestCache", null);
    _defineProperty(this, "manifestPromise", null);
    this.rpcClient = rpcClient;
    const { bucketBaseUrl, gameId, version, shape } = this.computeCdnInfo();
    this.bucketBaseUrl = this.normalizeBaseUrl(bucketBaseUrl);
    this.gameId = gameId;
    this.version = version;
    this.shape = shape;
  }
  getCdnAssetsBaseUrl() {
    if (this.shape === "per-app") return `${this.bucketBaseUrl}/${HostCdnApi2.CDN_FOLDER_NAME}`;
    return `${this.bucketBaseUrl}/${this.gameId}/${HostCdnApi2.CDN_FOLDER_NAME}`;
  }
  getCdnBaseUrl() {
    return this.bucketBaseUrl;
  }
  getSharedAssetsCdnBaseUrl() {
    return HostCdnApi2.SHARED_ASSETS_CDN_BASE;
  }
  /**
  * Compute CDN information from the current window location.
  *
  * Accepts both supported URL shapes — see `parseCdnLocationFromUrl` in
  * cdn-url-utils for the layouts. The shape discriminator is propagated
  * to {@link getCdnAssetsBaseUrl}.
  *
  * @throws {Error} If not in browser environment or URL structure doesn't match either expected shape
  */
  computeCdnInfo() {
    if (typeof window === "undefined") throw new Error("[RUN] Cannot construct CDN URL: window is undefined (not in browser environment)");
    const location = parseCdnLocationFromWindow();
    if (location === null) throw new Error(`[RUN] Cannot construct CDN URL: location matches neither per-app subdomain (<gameId>.h5-apps.<env>.getreel.com/<version>/...) nor legacy single-host (/{bucket}/{gameId}/{version}/...). Got: ${window.location.href}`);
    return location;
  }
  /**
  * Fetch directly from CDN root (bucket root).
  * This is the primitive fetch operation that accesses files from the bucket base URL.
  *
  * @param subPath - Path relative to bucket root (e.g., "othergame/bundle.stow", "game123/cdn-assets/file.png")
  * @param options - Optional fetch options including timeout
  * @returns Promise<Blob> - The asset data as a Blob
  *
  * @example
  * // App URL: https://h5-apps.dev.com/development/game123/v1.0.0/
  * // fetchFromCdn("othergame/asset.png")
  * // → https://h5-apps.dev.com/development/othergame/asset.png
  */
  async fetchFromCdn(subPath, options) {
    const url = this.buildCdnUrl(subPath, this.bucketBaseUrl);
    return this.executeFetch(url, options);
  }
  /**
  * Resolve a logical asset path to its actual CDN URL.
  * Uses RPC to delegate resolution to the Client App (which handles entitlements
  * and signed URLs). Falls back to legacy manifest-based resolution if the
  * Client App doesn't have the CDN handler.
  */
  async resolveAssetUrl(subPath) {
    const normalizedPath = this.cleanSubPath(subPath);
    try {
      return (await this.rpcClient.call("H5_CDN_RESOLVE_ASSET_URL", { assetPath: normalizedPath })).url;
    } catch (error) {
      if (this.isUnsupportedMessageError(error)) return this.legacyResolveAssetUrl(normalizedPath);
      throw error;
    }
  }
  /**
  * Batch resolve multiple asset paths to their CDN URLs.
  * Returns per-path results — a missing entitlement on one path does not fail the batch.
  */
  async resolveAssetUrls(subPaths) {
    const normalizedPaths = subPaths.map((p) => this.cleanSubPath(p));
    try {
      return (await this.rpcClient.call("H5_CDN_RESOLVE_ASSET_URLS", { assetPaths: normalizedPaths })).results;
    } catch (error) {
      if (this.isUnsupportedMessageError(error)) return this.legacyResolveAssetUrls(subPaths, normalizedPaths);
      throw error;
    }
  }
  /**
  * Refresh the Client App's entitlement cache.
  * Call after a purchase or reward grant so newly acquired entitlements take effect.
  */
  async refreshEntitlements() {
    try {
      await this.rpcClient.call("H5_CDN_REFRESH_ENTITLEMENTS", {});
    } catch (error) {
      if (this.isUnsupportedMessageError(error)) return;
      throw error;
    }
  }
  /**
  * Legacy fallback — fetches manifest directly and builds public URL.
  * Only works for public assets. Protected assets throw a clear error.
  */
  async legacyResolveAssetUrl(normalizedPath) {
    const manifest = await this.getManifestLegacy();
    const entry = manifest.files[normalizedPath];
    if (!entry) throw new Error(`[RUN] Asset not found in manifest: ${normalizedPath}. Available paths: ${Object.keys(manifest.files).join(", ")}`);
    const hash = typeof entry === "string" ? entry : entry.hash;
    if (typeof entry === "object" && entry.protected === true) throw new Error(`[RUN] Asset "${normalizedPath}" requires entitlement validation. Update the Client App to a version that supports CDN entitlements.`);
    const extensionMatch = normalizedPath.match(/\.([^.]+)$/);
    const extension = extensionMatch ? extensionMatch[1] : "";
    const actualFilename = extension ? `${hash}.${extension}` : hash;
    return this.buildCdnUrl(actualFilename, this.getCdnAssetsBaseUrl());
  }
  async legacyResolveAssetUrls(originalPaths, normalizedPaths) {
    return Promise.all(normalizedPaths.map(async (p, i) => {
      try {
        const url = await this.legacyResolveAssetUrl(p);
        return {
          path: originalPaths[i],
          status: "ok",
          url
        };
      } catch (error) {
        const isEntitlementError = error instanceof Error && error.message.includes("requires entitlement validation");
        return {
          path: originalPaths[i],
          status: "error",
          error: isEntitlementError ? "ENTITLEMENT_REQUIRED" : "ASSET_NOT_FOUND"
        };
      }
    }));
  }
  isUnsupportedMessageError(error) {
    if (error instanceof Error) return error.message.includes("Unsupported message type");
    if (typeof error === "object" && error !== null && "error" in error) return String(error.error).includes("Unsupported message type");
    return false;
  }
  /**
  * Fetch an asset using the manifest to resolve the actual hashed filename.
  *
  * @param relativePath - The logical path to the asset (e.g., "/assets/sample.json" or "assets/sample.json")
  * @param options - Optional fetch options including timeout
  * @returns Promise<Blob> - The asset data as a Blob
  * @throws {Error} If the asset is not found in the manifest or the fetch fails
  */
  async fetchAsset(relativePath, options) {
    const resolvedUrl = await this.resolveAssetUrl(relativePath);
    return this.executeFetch(resolvedUrl, options);
  }
  /**
  * Get the manifest (legacy fallback), either from cache or by fetching it.
  * Uses promise caching to prevent multiple simultaneous fetches.
  */
  async getManifestLegacy() {
    if (this.manifestCache) return this.manifestCache;
    if (this.manifestPromise) return this.manifestPromise;
    this.manifestPromise = this.fetchManifestLegacy();
    try {
      const manifest = await this.manifestPromise;
      this.manifestCache = manifest;
      return manifest;
    } finally {
      this.manifestPromise = null;
    }
  }
  /**
  * Fetch the manifest file from the CDN (legacy fallback).
  * The manifest filename is based on the version: manifest_{version}.json
  */
  async fetchManifestLegacy() {
    const manifestFilename = `${HostCdnApi2.MANIFEST_FILE_PREFIX}${this.version}.json`;
    const manifestUrl = this.buildCdnUrl(manifestFilename, this.getCdnAssetsBaseUrl());
    try {
      const response = await fetch(manifestUrl, {
        method: "GET",
        headers: { Accept: "application/json" },
        mode: "cors",
        cache: "default"
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      const manifest = await response.json();
      if (!manifest.files || typeof manifest.files !== "object") throw new Error('Invalid manifest structure: missing or invalid "files" property');
      return manifest;
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      throw new Error(`[RUN] Failed to fetch CDN manifest (${manifestFilename}): ${message}`);
    }
  }
};
_defineProperty(HostCdnApi, "CDN_FOLDER_NAME", "cdn-assets");
_defineProperty(HostCdnApi, "MANIFEST_FILE_PREFIX", "manifest_");
_defineProperty(HostCdnApi, "SHARED_ASSETS_CDN_BASE", "https://venus-static-01293ak.web.app");
var MockCdnApi = class MockCdnApi2 extends BaseCdnApi {
  constructor(rundotGameApi) {
    super();
    _defineProperty(this, "rundotGameApi", void 0);
    this.rundotGameApi = rundotGameApi;
  }
  getCdnAssetsBaseUrl() {
    return "cdn-assets";
  }
  getCdnBaseUrl() {
    return MockCdnApi2.SHARED_ASSETS_CDN_BASE;
  }
  getSharedAssetsCdnBaseUrl() {
    return "";
  }
  async resolveAssetUrl(subPath) {
    if (this.isFullUrl(subPath)) return subPath;
    if (subPath.startsWith(MockCdnApi2.LEGACY_CDN_PREFIX)) return subPath;
    return this.buildCdnUrl(subPath, this.getCdnAssetsBaseUrl());
  }
  /**
  * Fetch an asset directly from the bucket root (public folder root in mock mode).
  * This mimics production behavior where cross-game assets are at the bucket root.
  *
  * @param subPath - The path relative to public folder root (e.g., "othergame/bundle.stow")
  * @param options - Optional fetch options including timeout
  * @returns Promise<Blob> - The asset data as a Blob
  *
  * @example
  * // In mock mode with public folder structure:
  * // fetchFromCdn("othergame/bundle.stow")
  * // → othergame/bundle.stow (from public root, not public/cdn-assets)
  */
  async fetchFromCdn(subPath, options) {
    const cleanSubPath = subPath.startsWith("/") ? subPath.slice(1) : subPath;
    const encodedSubPath = this.encodePathParts(cleanSubPath);
    return this.executeFetch(encodedSubPath, options);
  }
  /**
  * Fetch an asset in mock/development mode.
  * In development, assets are served directly without manifest transformation,
  * so this method fetches from the cdn-assets folder.
  *
  * @param relativePath - The path to the asset (e.g., "/some/asset.png" or "some/asset.png")
  * @param options - Optional fetch options including timeout
  * @returns Promise<Blob> - The asset data as a Blob
  */
  async fetchAsset(relativePath, options) {
    const fullPath = `cdn-assets/${relativePath.startsWith("/") ? relativePath.slice(1) : relativePath}`;
    return this.fetchFromCdn(fullPath, options);
  }
};
_defineProperty(MockCdnApi, "LEGACY_CDN_PREFIX", "cdn/");
_defineProperty(MockCdnApi, "SHARED_ASSETS_CDN_BASE", "https://venus-static-01293ak.web.app");
function initializeCdn(rundotGameApi, host) {
  rundotGameApi.cdn = host.cdn;
}
var MockDeviceApi = class {
  constructor(rundotGameApi) {
    _defineProperty(this, "rundotGameApi", void 0);
    this.rundotGameApi = rundotGameApi;
  }
  getDevice() {
    const width = typeof window !== "undefined" ? window.innerWidth : 400;
    const height = typeof window !== "undefined" ? window.innerHeight : 800;
    const device = {
      screenSize: {
        width,
        height
      },
      viewportSize: {
        width: width - 20,
        height: height - 20
      },
      orientation: width > height ? "landscape" : "portrait",
      pixelRatio: typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1,
      fontScale: 1,
      deviceType: Math.min(width, height) >= 600 ? "tablet" : "phone",
      hapticsEnabled: false,
      haptics: {
        supported: false,
        enabled: false
      }
    };
    this.rundotGameApi._deviceData = device;
    if (this.rundotGameApi._mock) this.rundotGameApi._mock.device = device;
    return device;
  }
};
var MockEnvironmentApi = class {
  constructor(rundotGameApi) {
    _defineProperty(this, "rundotGameApi", void 0);
    this.rundotGameApi = rundotGameApi;
  }
  getEnvironment() {
    const getBrowser = () => {
      if (typeof navigator === "undefined") return "unknown";
      const userAgent = navigator.userAgent;
      if (/chrome|chromium|crios/i.test(userAgent)) return "chrome";
      if (/firefox|fxios/i.test(userAgent)) return "firefox";
      if (/safari/i.test(userAgent)) return "safari";
      if (/edg/i.test(userAgent)) return "edge";
      if (/opera|opr/i.test(userAgent)) return "opera";
      return "unknown";
    };
    return {
      isDevelopment: true,
      platform: "web",
      platformVersion: "mock-1.0",
      browserInfo: {
        browser: getBrowser(),
        userAgent: typeof navigator !== "undefined" ? navigator.userAgent : "mock-agent",
        isMobile: typeof navigator !== "undefined" ? /Mobi|Android/i.test(navigator.userAgent) : false,
        isTablet: typeof navigator !== "undefined" ? /iPad|Tablet|Pad/i.test(navigator.userAgent) : false,
        language: typeof navigator !== "undefined" ? navigator.language || "en-US" : "en-US"
      },
      capabilities: {
        ads: true,
        purchases: true,
        subscriptions: true,
        fullscreen: "unavailable",
        pointerLock: false,
        cta: false,
        ctaGate: false,
        persistence: "cloud",
        online: true
      },
      isSteamDesktop: false,
      isSteamDeck: false,
      executionMode: "full"
    };
  }
};
var FULLSCREEN_QUERY_TIMEOUT_MS = 1e3;
var FULLSCREEN_MUTATION_TIMEOUT_MS = 5e3;
var INACTIVE_FULLSCREEN_STATE = {
  active: false,
  pointerLocked: false
};
var HostSystemApi = class {
  constructor(deviceApi, environmentApi, rundotGameApi, rpcClient, fullscreenKeyTarget = typeof window === "undefined" ? null : window) {
    var _this$fullscreenKeyTa;
    _defineProperty(this, "deviceApi", void 0);
    _defineProperty(this, "environmentApi", void 0);
    _defineProperty(this, "rundotGameApi", void 0);
    _defineProperty(this, "rpcClient", void 0);
    _defineProperty(this, "fullscreenKeyTarget", void 0);
    _defineProperty(this, "fullscreenState", { ...INACTIVE_FULLSCREEN_STATE });
    _defineProperty(this, "fullscreenSequence", 0);
    _defineProperty(this, "appliedSequence", 0);
    _defineProperty(this, "fullscreenMutationVersion", 0);
    _defineProperty(this, "pendingFullscreenMutations", 0);
    _defineProperty(this, "handleFullscreenKeyDown", (event) => {
      if (event.key !== "Escape" || !this.fullscreenState.active || this.fullscreenState.pointerLocked || this.isSteamDeck()) return;
      this.exitFullscreen();
    });
    this.deviceApi = deviceApi;
    this.environmentApi = environmentApi;
    this.rundotGameApi = rundotGameApi;
    this.rpcClient = rpcClient;
    this.fullscreenKeyTarget = fullscreenKeyTarget;
    this.rpcClient.onNotification("H5_SYSTEM_FULLSCREEN_STATE_CHANGED", (state2) => this.trackFullscreenState(state2));
    (_this$fullscreenKeyTa = this.fullscreenKeyTarget) === null || _this$fullscreenKeyTa === void 0 || _this$fullscreenKeyTa.addEventListener("keydown", this.handleFullscreenKeyDown);
  }
  dispose() {
    var _this$fullscreenKeyTa2;
    (_this$fullscreenKeyTa2 = this.fullscreenKeyTarget) === null || _this$fullscreenKeyTa2 === void 0 || _this$fullscreenKeyTa2.removeEventListener("keydown", this.handleFullscreenKeyDown);
  }
  getDevice() {
    return this.deviceApi.getDevice();
  }
  getEnvironment() {
    return this.environmentApi.getEnvironment();
  }
  getSafeArea() {
    const safeArea = this.rundotGameApi._safeAreaData;
    if (!safeArea) throw new Error("[RUN] Safe area not available. SDK initialization has not completed. Check the SDK initialization error in the console before calling getSafeArea().");
    return { ...safeArea };
  }
  isMobile() {
    const environment = this.environmentApi.getEnvironment();
    if (environment.platform === "ios" || environment.platform === "android") return true;
    if (environment.browserInfo) return environment.browserInfo.isMobile;
    return true;
  }
  isWeb() {
    const environment = this.environmentApi.getEnvironment();
    if (environment.platform === "web") return true;
    if (environment.browserInfo && !environment.browserInfo.isMobile) return true;
    return false;
  }
  isSteamDesktop() {
    return this.environmentApi.getEnvironment().isSteamDesktop;
  }
  isSteamDeck() {
    return this.environmentApi.getEnvironment().isSteamDeck;
  }
  async canAddToHomeScreen() {
    const response = await this.rpcClient.call("H5_SYSTEM_CAN_ADD_TO_HOME_SCREEN", {});
    return Boolean(response === null || response === void 0 ? void 0 : response.canAdd);
  }
  async addToHomeScreen() {
    const response = await this.rpcClient.call("H5_SYSTEM_ADD_TO_HOME_SCREEN", {}, -1);
    return { added: Boolean(response === null || response === void 0 ? void 0 : response.added) };
  }
  async requestFullscreen(options = {}) {
    return this.mutate("H5_SYSTEM_REQUEST_FULLSCREEN", options, () => ({ ...this.fullscreenState }));
  }
  async exitFullscreen() {
    return this.mutate("H5_SYSTEM_EXIT_FULLSCREEN", {}, () => ({ ...this.fullscreenState }));
  }
  async setPointerLock(locked) {
    return this.mutate("H5_SYSTEM_SET_POINTER_LOCK", { locked }, () => ({
      ...this.fullscreenState,
      reason: "timeout"
    }));
  }
  async mutate(message, payload, onFailure) {
    const sequence = ++this.fullscreenSequence;
    this.fullscreenMutationVersion += 1;
    this.pendingFullscreenMutations += 1;
    try {
      const state2 = await this.rpcClient.call(message, payload, FULLSCREEN_MUTATION_TIMEOUT_MS);
      this.trackFullscreenState(state2, sequence);
      return state2;
    } catch {
      const failureState = onFailure();
      this.trackFullscreenState(failureState, sequence);
      return failureState;
    } finally {
      this.pendingFullscreenMutations -= 1;
    }
  }
  canFullscreen() {
    var _this$getEnvironment$;
    return ((_this$getEnvironment$ = this.getEnvironment().capabilities) === null || _this$getEnvironment$ === void 0 ? void 0 : _this$getEnvironment$.fullscreen) === "toggleable";
  }
  async getFullscreenState() {
    const sequence = ++this.fullscreenSequence;
    const mutationVersion = this.fullscreenMutationVersion;
    const mutationWasPending = this.pendingFullscreenMutations > 0;
    try {
      const state2 = await this.rpcClient.call("H5_SYSTEM_GET_FULLSCREEN_STATE", {}, FULLSCREEN_QUERY_TIMEOUT_MS);
      if (!mutationWasPending && mutationVersion === this.fullscreenMutationVersion) this.trackFullscreenState(state2, sequence);
      return state2;
    } catch {
      return { ...INACTIVE_FULLSCREEN_STATE };
    }
  }
  onFullscreenStateChange(listener) {
    const subscription = this.rpcClient.onNotification("H5_SYSTEM_FULLSCREEN_STATE_CHANGED", listener);
    return () => subscription.unsubscribe();
  }
  onPointerInput(listener) {
    const subscription = this.rpcClient.onNotification("H5_SYSTEM_POINTER_INPUT", listener);
    return () => subscription.unsubscribe();
  }
  trackFullscreenState(state2, sequence) {
    if (sequence !== void 0) {
      if (sequence < this.appliedSequence) return;
      this.appliedSequence = sequence;
    }
    this.fullscreenState = {
      active: state2.active === true,
      pointerLocked: state2.pointerLocked === true
    };
  }
};
var MockSystemApi = class {
  constructor(deviceApi, environmentApi, rundotGameApi) {
    _defineProperty(this, "deviceApi", void 0);
    _defineProperty(this, "environmentApi", void 0);
    _defineProperty(this, "rundotGameAPI", void 0);
    this.deviceApi = deviceApi;
    this.environmentApi = environmentApi;
    this.rundotGameAPI = rundotGameApi;
  }
  getDevice() {
    return this.deviceApi.getDevice();
  }
  getEnvironment() {
    return this.environmentApi.getEnvironment();
  }
  getSafeArea() {
    const safeArea = this.rundotGameAPI._safeAreaData;
    if (!safeArea) return {
      top: 0,
      right: 0,
      bottom: 34,
      left: 0
    };
    return { ...safeArea };
  }
  isMobile() {
    const environment = this.environmentApi.getEnvironment();
    if (environment.platform === "ios" || environment.platform === "android") return true;
    if (environment.browserInfo) return environment.browserInfo.isMobile;
    return true;
  }
  isWeb() {
    const environment = this.environmentApi.getEnvironment();
    if (environment.platform === "web") return true;
    if (environment.browserInfo && !environment.browserInfo.isMobile) return true;
    return false;
  }
  isSteamDesktop() {
    return this.environmentApi.getEnvironment().isSteamDesktop;
  }
  isSteamDeck() {
    return this.environmentApi.getEnvironment().isSteamDeck;
  }
  async canAddToHomeScreen() {
    return false;
  }
  async addToHomeScreen() {
    return { added: false };
  }
  async requestFullscreen(_options = {}) {
    return {
      active: false,
      pointerLocked: false
    };
  }
  async exitFullscreen() {
    return {
      active: false,
      pointerLocked: false
    };
  }
  async setPointerLock(_locked) {
    return {
      active: false,
      pointerLocked: false,
      reason: "unsupported"
    };
  }
  canFullscreen() {
    var _this$getEnvironment$;
    return ((_this$getEnvironment$ = this.getEnvironment().capabilities) === null || _this$getEnvironment$ === void 0 ? void 0 : _this$getEnvironment$.fullscreen) === "toggleable";
  }
  async getFullscreenState() {
    return {
      active: false,
      pointerLocked: false
    };
  }
  onFullscreenStateChange(_listener) {
    return () => {
    };
  }
  onPointerInput(_listener) {
    return () => {
    };
  }
};
function sanitizeSafeArea(raw) {
  return {
    top: typeof (raw === null || raw === void 0 ? void 0 : raw.top) === "number" && Number.isFinite(raw.top) && raw.top >= 0 ? raw.top : 0,
    right: typeof (raw === null || raw === void 0 ? void 0 : raw.right) === "number" && Number.isFinite(raw.right) && raw.right >= 0 ? raw.right : 0,
    bottom: typeof (raw === null || raw === void 0 ? void 0 : raw.bottom) === "number" && Number.isFinite(raw.bottom) && raw.bottom >= 0 ? raw.bottom : 0,
    left: typeof (raw === null || raw === void 0 ? void 0 : raw.left) === "number" && Number.isFinite(raw.left) && raw.left >= 0 ? raw.left : 0
  };
}
function applySafeAreaCssVariables(safeArea) {
  var _document$documentEle;
  if (typeof document !== "undefined" && ((_document$documentEle = document.documentElement) === null || _document$documentEle === void 0 ? void 0 : _document$documentEle.style)) {
    const style = document.documentElement.style;
    style.setProperty("--rundot-safe-area-top", `${safeArea.top}px`);
    style.setProperty("--rundot-safe-area-right", `${safeArea.right}px`);
    style.setProperty("--rundot-safe-area-bottom", `${safeArea.bottom}px`);
    style.setProperty("--rundot-safe-area-left", `${safeArea.left}px`);
  }
}
function applySafeAreaUpdate(rundotGameApi, raw) {
  const safeArea = sanitizeSafeArea(raw);
  rundotGameApi._safeAreaData = safeArea;
  applySafeAreaCssVariables(safeArea);
  return safeArea;
}
var MockFeaturesApi = class {
  async getExperiment(experimentName) {
    return null;
  }
  async getFeatureFlag(flagName) {
    return Promise.resolve(false);
  }
  getFeatureGate(gateName) {
    return Promise.resolve(false);
  }
};
function windowContains(window2, nowMs2) {
  if (window2.activeAt !== void 0) {
    const start = Date.parse(window2.activeAt);
    if (Number.isNaN(start) || nowMs2 < start) return false;
  }
  if (window2.expiresAt !== void 0) {
    const end = Date.parse(window2.expiresAt);
    if (Number.isNaN(end) || nowMs2 >= end) return false;
  }
  return true;
}
function asArray(value) {
  return Array.isArray(value) ? value : [];
}
function hasUnparseableDate(window2) {
  return window2.activeAt !== void 0 && Number.isNaN(Date.parse(window2.activeAt)) || window2.expiresAt !== void 0 && Number.isNaN(Date.parse(window2.expiresAt));
}
function computeNextChangeAt(section, nowMs2) {
  let next = null;
  const windows = [...asArray(section === null || section === void 0 ? void 0 : section.overrides), ...asArray(section === null || section === void 0 ? void 0 : section.experiments)];
  for (const window2 of windows) for (const raw of [window2.activeAt, window2.expiresAt]) {
    if (raw === void 0) continue;
    const t = Date.parse(raw);
    if (Number.isNaN(t) || t <= nowMs2) continue;
    if (next === null || t < next) next = t;
  }
  return next;
}
function fnv1a32(input) {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619) >>> 0;
  }
  return hash >>> 0;
}
var BUCKET_COUNT = 1e4;
function assignmentBucket(seed, unitId) {
  return fnv1a32(String(fnv1a32(`${seed}:${unitId}`))) % BUCKET_COUNT;
}
function assignVariant(experiment, unitId) {
  var _experiment$salt;
  const variants = Array.isArray(experiment.variants) ? experiment.variants : [];
  if (experiment.forceVariant !== void 0) {
    const forced = variants.find((v) => v.id === experiment.forceVariant);
    return forced ? {
      variant: forced,
      totalWeight: 0
    } : null;
  }
  if (variants.length < 2) return null;
  let total = 0;
  for (const v of variants) {
    if (typeof v.weight !== "number" || !Number.isInteger(v.weight) || v.weight < 1) return null;
    total += v.weight;
  }
  if (total < 1 || total > 1e4) return null;
  const bucket = assignmentBucket((_experiment$salt = experiment.salt) !== null && _experiment$salt !== void 0 ? _experiment$salt : experiment.id, unitId);
  let cumulative = 0;
  for (const v of variants) {
    cumulative += v.weight;
    if (bucket < Math.floor(1e4 * cumulative / total)) return {
      variant: v,
      totalWeight: total
    };
  }
  return null;
}
function resolveLiveOpsSection(section, nowMs2, unitId) {
  var _section$values;
  const values = { ...(_section$values = section === null || section === void 0 ? void 0 : section.values) !== null && _section$values !== void 0 ? _section$values : {} };
  const activeOverrideIds = [];
  for (const override of asArray(section === null || section === void 0 ? void 0 : section.overrides)) {
    if (hasUnparseableDate(override) || !windowContains(override, nowMs2)) continue;
    Object.assign(values, override.values);
    activeOverrideIds.push(override.id);
  }
  const assignments = [];
  if (unitId !== void 0 && unitId !== "") for (const experiment of asArray(section === null || section === void 0 ? void 0 : section.experiments)) {
    var _assigned$variant$val;
    if (hasUnparseableDate(experiment) || !windowContains(experiment, nowMs2)) continue;
    const assigned = assignVariant(experiment, unitId);
    if (assigned === null || typeof experiment.id !== "string" || experiment.id === "") continue;
    Object.assign(values, (_assigned$variant$val = assigned.variant.values) !== null && _assigned$variant$val !== void 0 ? _assigned$variant$val : {});
    assignments.push({
      experimentId: experiment.id,
      variantId: assigned.variant.id,
      variantWeight: assigned.variant.weight,
      totalWeight: assigned.totalWeight
    });
  }
  return {
    values,
    activeOverrideIds,
    assignments,
    nextChangeAt: computeNextChangeAt(section, nowMs2)
  };
}
var ExposureDeduper = class {
  constructor(onExposure) {
    this.onExposure = onExposure;
    _defineProperty(this, "seen", /* @__PURE__ */ new Set());
  }
  record(unitId, assignments, configVersion) {
    if (!this.onExposure) return;
    for (const a of assignments) {
      const key = `${unitId} ${a.experimentId} ${a.variantId}`;
      if (this.seen.has(key)) continue;
      this.seen.add(key);
      try {
        this.onExposure(a, configVersion);
      } catch {
      }
    }
  }
};
var DEFAULT_MAX_AGE_MS = 6e4;
var LiveOpsCache = class {
  constructor(fetchRaw, hooks) {
    this.fetchRaw = fetchRaw;
    this.hooks = hooks;
    _defineProperty(this, "entry", null);
    _defineProperty(this, "deduper", void 0);
    this.deduper = new ExposureDeduper(hooks === null || hooks === void 0 ? void 0 : hooks.onExposure);
  }
  clear() {
    this.entry = null;
  }
  async ensureFresh(maxAgeMs) {
    const now = Date.now();
    if (this.entry && maxAgeMs > 0 && now - this.entry.fetchedAtLocalMs < maxAgeMs) return this.entry;
    const raw = await this.fetchRaw();
    this.entry = {
      raw,
      fetchedAtLocalMs: Date.now()
    };
    return this.entry;
  }
  /** server-anchored now: server clock at fetch + elapsed local time since. */
  effectiveNow(entry) {
    return entry.raw.serverTimeMs + (Date.now() - entry.fetchedAtLocalMs);
  }
  async getConfig(maxAgeMs = DEFAULT_MAX_AGE_MS) {
    var _this$hooks, _this$hooks$getUnitId, _entry$raw$client;
    const entry = await this.ensureFresh(maxAgeMs);
    const unitId = (_this$hooks = this.hooks) === null || _this$hooks === void 0 || (_this$hooks$getUnitId = _this$hooks.getUnitId) === null || _this$hooks$getUnitId === void 0 ? void 0 : _this$hooks$getUnitId.call(_this$hooks);
    const resolved = resolveLiveOpsSection((_entry$raw$client = entry.raw.client) !== null && _entry$raw$client !== void 0 ? _entry$raw$client : void 0, this.effectiveNow(entry), unitId);
    if (unitId !== void 0) this.deduper.record(unitId, resolved.assignments, entry.raw.configVersion);
    return {
      ...resolved,
      configVersion: entry.raw.configVersion
    };
  }
  async getRaw(maxAgeMs = DEFAULT_MAX_AGE_MS) {
    var _entry$raw$client$val, _entry$raw$client2, _entry$raw$client$ove, _entry$raw$client3, _entry$raw$client$exp, _entry$raw$client4;
    const entry = await this.ensureFresh(maxAgeMs);
    return {
      values: (_entry$raw$client$val = (_entry$raw$client2 = entry.raw.client) === null || _entry$raw$client2 === void 0 ? void 0 : _entry$raw$client2.values) !== null && _entry$raw$client$val !== void 0 ? _entry$raw$client$val : {},
      overrides: (_entry$raw$client$ove = (_entry$raw$client3 = entry.raw.client) === null || _entry$raw$client3 === void 0 ? void 0 : _entry$raw$client3.overrides) !== null && _entry$raw$client$ove !== void 0 ? _entry$raw$client$ove : [],
      experiments: (_entry$raw$client$exp = (_entry$raw$client4 = entry.raw.client) === null || _entry$raw$client4 === void 0 ? void 0 : _entry$raw$client4.experiments) !== null && _entry$raw$client$exp !== void 0 ? _entry$raw$client$exp : [],
      configVersion: entry.raw.configVersion,
      serverTimeMs: entry.raw.serverTimeMs
    };
  }
};
var MockHapticsApi = class {
  constructor(rundotGameApi) {
    _defineProperty(this, "rundotGameApi", void 0);
    this.rundotGameApi = rundotGameApi;
  }
  async triggerHapticAsync(style) {
    if (!this.rundotGameApi._mock.device.supportsHaptics) return;
  }
};
var GAMEPAD_BUTTON_NAMES = [
  "a",
  "b",
  "x",
  "y",
  "leftBumper",
  "rightBumper",
  "leftTrigger",
  "rightTrigger",
  "select",
  "start",
  "guide",
  "leftStick",
  "rightStick",
  "dpadUp",
  "dpadDown",
  "dpadLeft",
  "dpadRight"
];
var STANDARD_BUTTON_ORDER = [
  "a",
  "b",
  "x",
  "y",
  "leftBumper",
  "rightBumper",
  "leftTrigger",
  "rightTrigger",
  "select",
  "start",
  "leftStick",
  "rightStick",
  "dpadUp",
  "dpadDown",
  "dpadLeft",
  "dpadRight",
  "guide"
];
function nowMs$1() {
  return typeof performance !== "undefined" && typeof performance.now === "function" ? performance.now() : Date.now();
}
function finiteOr$1(value, fallback) {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}
function clamp$1(value, min, max) {
  return Math.min(max, Math.max(min, value));
}
function emptyButtons() {
  const buttons = {};
  for (const name of GAMEPAD_BUTTON_NAMES) buttons[name] = {
    pressed: false,
    value: 0
  };
  return buttons;
}
function canReadWebGamepads() {
  if (typeof navigator === "undefined" || typeof navigator.getGamepads !== "function") return false;
  try {
    navigator.getGamepads();
    return true;
  } catch {
    return false;
  }
}
function normalizeStandardGamepad(pad, sampledAt) {
  var _pad$buttons, _pad$axes;
  const buttons = emptyButtons();
  const padButtons = (_pad$buttons = pad.buttons) !== null && _pad$buttons !== void 0 ? _pad$buttons : [];
  STANDARD_BUTTON_ORDER.forEach((name, index) => {
    if (name === null) return;
    const button = padButtons[index];
    if (!button) return;
    const pressed = Boolean(button.pressed);
    buttons[name] = {
      pressed,
      value: clamp$1(finiteOr$1(button.value, pressed ? 1 : 0), 0, 1)
    };
  });
  const padAxes = (_pad$axes = pad.axes) !== null && _pad$axes !== void 0 ? _pad$axes : [];
  const axes = {
    leftX: clamp$1(finiteOr$1(padAxes[0], 0), -1, 1),
    leftY: clamp$1(finiteOr$1(padAxes[1], 0), -1, 1),
    rightX: clamp$1(finiteOr$1(padAxes[2], 0), -1, 1),
    rightY: clamp$1(finiteOr$1(padAxes[3], 0), -1, 1)
  };
  return {
    index: pad.index,
    id: typeof pad.id === "string" ? pad.id : "",
    connected: pad.connected !== false,
    source: "web-gamepad",
    standardMapping: pad.mapping === "standard",
    buttons,
    axes,
    sourceTimestamp: sampledAt,
    deliveredTimestamp: sampledAt
  };
}
var WebGamepadReader = class {
  constructor() {
    _defineProperty(this, "rafId", null);
    _defineProperty(this, "connectedListener", null);
    _defineProperty(this, "disconnectedListener", null);
    _defineProperty(this, "started", false);
  }
  read() {
    if (typeof navigator === "undefined" || typeof navigator.getGamepads !== "function") return [];
    let pads;
    try {
      pads = navigator.getGamepads();
    } catch {
      return [];
    }
    const sampledAt = nowMs$1();
    const snapshots = [];
    for (const pad of pads) {
      if (!pad || pad.connected === false) continue;
      snapshots.push(normalizeStandardGamepad(pad, sampledAt));
    }
    return snapshots;
  }
  start(onSnapshot, onConnected, onDisconnected) {
    if (this.started) this.stop();
    this.started = true;
    this.connectedListener = (event) => {
      onConnected(toConnectionEvent(event.gamepad));
    };
    this.disconnectedListener = (event) => {
      onDisconnected(toConnectionEvent(event.gamepad));
    };
    window.addEventListener("gamepadconnected", this.connectedListener);
    window.addEventListener("gamepaddisconnected", this.disconnectedListener);
    for (const snapshot of this.read()) onConnected({
      index: snapshot.index,
      id: snapshot.id,
      source: snapshot.source
    });
    const loop = () => {
      for (const snapshot of this.read()) onSnapshot(snapshot);
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  }
  stop() {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.connectedListener) {
      window.removeEventListener("gamepadconnected", this.connectedListener);
      this.connectedListener = null;
    }
    if (this.disconnectedListener) {
      window.removeEventListener("gamepaddisconnected", this.disconnectedListener);
      this.disconnectedListener = null;
    }
    this.started = false;
  }
};
function toConnectionEvent(pad) {
  return {
    index: pad.index,
    id: typeof pad.id === "string" ? pad.id : "",
    source: "web-gamepad"
  };
}
var EMPTY_STATS = {
  p50: 0,
  p95: 0,
  max: 0,
  sampleCount: 0
};
var LatencyTracker = class {
  constructor(opts) {
    this.opts = opts;
    _defineProperty(this, "samples", []);
  }
  add(sourceTimestamp, deliveredTimestamp) {
    if (!this.opts.enabled) return;
    this.samples.push(deliveredTimestamp - sourceTimestamp);
    if (this.samples.length > this.opts.windowSize) this.samples.shift();
  }
  getStats() {
    if (this.samples.length === 0) return { ...EMPTY_STATS };
    const sorted = [...this.samples].sort((a, b) => a - b);
    const pct = (p) => sorted[Math.min(sorted.length - 1, Math.ceil(p / 100 * sorted.length) - 1)];
    return {
      p50: pct(50),
      p95: pct(95),
      max: sorted[sorted.length - 1],
      sampleCount: sorted.length
    };
  }
};
var VALID_SOURCES = [
  "web-gamepad",
  "steam-input",
  "ios-gamecontroller",
  "android-input"
];
var DEFAULT_WINDOW_SIZE = 120;
var DEFAULT_HANDSHAKE_TIMEOUT_MS = 5e3;
var DEFAULT_LATENCY_EMIT_INTERVAL_MS = 5e3;
var LATENCY_EVENT = "gamepad.latency";
function nowMs() {
  return typeof performance !== "undefined" && typeof performance.now === "function" ? performance.now() : Date.now();
}
function finiteOr(value, fallback) {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}
function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}
function integerIndex(raw) {
  if (!raw || typeof raw !== "object") return null;
  const index = raw.index;
  return typeof index === "number" && Number.isInteger(index) ? index : null;
}
function coerceButton(raw) {
  if (raw && typeof raw === "object") {
    const button = raw;
    const pressed = button.pressed === true;
    return {
      pressed,
      value: clamp(finiteOr(button.value, pressed ? 1 : 0), 0, 1)
    };
  }
  return {
    pressed: false,
    value: 0
  };
}
var RpcGamepadApi = class {
  constructor(rpc, options = {}) {
    var _options$timeoutMs;
    this.rpc = rpc;
    _defineProperty(this, "supported", false);
    _defineProperty(this, "mode", null);
    _defineProperty(this, "tornDown", false);
    _defineProperty(this, "serveDisabled", false);
    _defineProperty(this, "cache", /* @__PURE__ */ new Map());
    _defineProperty(this, "lastSourceByIndex", /* @__PURE__ */ new Map());
    _defineProperty(this, "connectedSubscribers", /* @__PURE__ */ new Set());
    _defineProperty(this, "disconnectedSubscribers", /* @__PURE__ */ new Set());
    _defineProperty(this, "notificationSubscriptions", []);
    _defineProperty(this, "latency", void 0);
    _defineProperty(this, "reader", null);
    _defineProperty(this, "handshakePromise", Promise.resolve());
    _defineProperty(this, "pagehideListener", null);
    _defineProperty(this, "latencyEmitTimer", null);
    _defineProperty(this, "timeoutMs", void 0);
    _defineProperty(this, "__debug", { getLatencyStats: () => this.latency.getStats() });
    this.latency = new LatencyTracker({
      windowSize: DEFAULT_WINDOW_SIZE,
      enabled: options.debug === true
    });
    this.timeoutMs = (_options$timeoutMs = options.timeoutMs) !== null && _options$timeoutMs !== void 0 ? _options$timeoutMs : DEFAULT_HANDSHAKE_TIMEOUT_MS;
    if (options.debug === true) {
      var _options$latencyEmitI, _this$latencyEmitTime, _unref;
      const intervalMs = (_options$latencyEmitI = options.latencyEmitIntervalMs) !== null && _options$latencyEmitI !== void 0 ? _options$latencyEmitI : DEFAULT_LATENCY_EMIT_INTERVAL_MS;
      this.latencyEmitTimer = setInterval(() => this.emitLatency(), intervalMs);
      (_this$latencyEmitTime = this.latencyEmitTimer) === null || _this$latencyEmitTime === void 0 || (_unref = _this$latencyEmitTime.unref) === null || _unref === void 0 || _unref.call(_this$latencyEmitTime);
    }
    this.notificationSubscriptions.push(rpc.onNotification("GAMEPAD_SNAPSHOT", (p) => this.handleSnapshot(p)), rpc.onNotification("GAMEPAD_CONNECTED", (p) => this.handleConnected(p)), rpc.onNotification("GAMEPAD_DISCONNECTED", (p) => this.handleDisconnected(p)));
    if (typeof window !== "undefined") {
      this.pagehideListener = () => this.teardown();
      window.addEventListener("pagehide", this.pagehideListener);
    }
    if (options.autoSubscribe !== false) this.subscribe();
  }
  /** Issues the awaited `GAMEPAD_SUBSCRIBE` handshake. The host's response is the
  * sole tier authority (MUST-22/23). */
  subscribe() {
    if (this.tornDown) return this.handshakePromise;
    const webGamepadAvailable = canReadWebGamepads();
    this.handshakePromise = this.rpc.call("H5_GAMEPAD_SUBSCRIBE", { webGamepadAvailable }, this.timeoutMs).then((response) => this.applyHandshake(response)).catch(() => this.failHandshake());
    return this.handshakePromise;
  }
  /** Resolves once the handshake settles (success or failure). Never rejects. */
  ready() {
    return this.handshakePromise;
  }
  isSupported() {
    return this.supported && !this.tornDown;
  }
  /** True once the host granted Tier 2, so pads come from its pushes rather than the browser. */
  servesHostSnapshots() {
    return this.mode === "tier2" && !this.tornDown;
  }
  getGamepads() {
    if (this.tornDown) return [];
    if (this.mode === "tier1") return this.reader ? this.reader.read() : [];
    if (this.serveDisabled) return [];
    return [...this.cache.values()].filter((snapshot) => snapshot.connected);
  }
  onConnected(callback) {
    this.connectedSubscribers.add(callback);
    for (const pad of this.getGamepads()) callback({
      index: pad.index,
      id: pad.id,
      source: pad.source
    });
    return { unsubscribe: () => this.connectedSubscribers.delete(callback) };
  }
  onDisconnected(callback) {
    this.disconnectedSubscribers.add(callback);
    return { unsubscribe: () => this.disconnectedSubscribers.delete(callback) };
  }
  emitLatency() {
    if (this.tornDown) return;
    const stats = this.latency.getStats();
    if (stats.sampleCount === 0) return;
    this.rpc.notify("H5_DEBUG", {
      event: LATENCY_EVENT,
      ...stats
    });
  }
  teardown() {
    if (this.tornDown) return;
    this.tornDown = true;
    this.supported = false;
    this.mode = null;
    if (this.latencyEmitTimer !== null) {
      clearInterval(this.latencyEmitTimer);
      this.latencyEmitTimer = null;
    }
    for (const subscription of this.notificationSubscriptions) subscription.unsubscribe();
    this.notificationSubscriptions.length = 0;
    this.stopReader();
    this.cache.clear();
    this.lastSourceByIndex.clear();
    if (this.pagehideListener && typeof window !== "undefined") {
      window.removeEventListener("pagehide", this.pagehideListener);
      this.pagehideListener = null;
    }
    this.rpc.notify("H5_GAMEPAD_UNSUBSCRIBE", {});
  }
  applyHandshake(response) {
    if (this.tornDown) return;
    const mode = parseMode(response);
    if (!mode) {
      this.markUnsupported();
      return;
    }
    this.stopReader();
    this.supported = true;
    this.mode = mode;
    this.serveDisabled = false;
    if (mode === "tier1") {
      var _this$rpc$createWebGa, _this$rpc$createWebGa2, _this$rpc;
      this.reader = (_this$rpc$createWebGa = (_this$rpc$createWebGa2 = (_this$rpc = this.rpc).createWebGamepadReader) === null || _this$rpc$createWebGa2 === void 0 ? void 0 : _this$rpc$createWebGa2.call(_this$rpc)) !== null && _this$rpc$createWebGa !== void 0 ? _this$rpc$createWebGa : new WebGamepadReader();
      this.reader.start(() => {
      }, (event) => this.dispatchConnected(event), (event) => this.dispatchDisconnected(event));
    }
  }
  failHandshake() {
    if (this.tornDown) return;
    this.markUnsupported();
  }
  markUnsupported() {
    this.supported = false;
    this.mode = null;
    this.serveDisabled = true;
    this.cache.clear();
    this.stopReader();
  }
  stopReader() {
    if (this.reader) {
      this.reader.stop();
      this.reader = null;
    }
  }
  handleSnapshot(raw) {
    if (this.tornDown || this.mode !== "tier2" || this.serveDisabled) return;
    const index = integerIndex(raw);
    if (index === null) return;
    const snapshot = this.coerceSnapshot(raw, index);
    this.cache.set(index, snapshot);
    this.lastSourceByIndex.set(index, snapshot.source);
    this.latency.add(snapshot.sourceTimestamp, snapshot.deliveredTimestamp);
  }
  handleConnected(raw) {
    if (this.tornDown || this.mode !== "tier2") return;
    const index = integerIndex(raw);
    if (index === null) return;
    this.dispatchConnected(this.coerceConnection(raw, index));
  }
  handleDisconnected(raw) {
    if (this.tornDown || this.mode !== "tier2") return;
    const index = integerIndex(raw);
    if (index === null) return;
    this.cache.delete(index);
    this.dispatchConnection(this.disconnectedSubscribers, this.coerceConnection(raw, index));
  }
  dispatchConnected(event) {
    this.dispatchConnection(this.connectedSubscribers, event);
  }
  dispatchDisconnected(event) {
    this.dispatchConnection(this.disconnectedSubscribers, event);
  }
  dispatchConnection(subscribers, event) {
    for (const callback of [...subscribers]) callback(event);
  }
  coerceSnapshot(raw, index) {
    const buttons = {};
    const rawButtons = raw.buttons && typeof raw.buttons === "object" ? raw.buttons : {};
    for (const name of GAMEPAD_BUTTON_NAMES) buttons[name] = coerceButton(rawButtons[name]);
    const rawAxes = raw.axes && typeof raw.axes === "object" ? raw.axes : {};
    const axes = {
      leftX: clamp(finiteOr(rawAxes.leftX, 0), -1, 1),
      leftY: clamp(finiteOr(rawAxes.leftY, 0), -1, 1),
      rightX: clamp(finiteOr(rawAxes.rightX, 0), -1, 1),
      rightY: clamp(finiteOr(rawAxes.rightY, 0), -1, 1)
    };
    return {
      index,
      id: typeof raw.id === "string" ? raw.id : "",
      connected: raw.connected === true,
      source: this.resolveSource(raw.source, index),
      standardMapping: raw.standardMapping === true,
      buttons,
      axes,
      sourceTimestamp: finiteOr(raw.sourceTimestamp, nowMs()),
      deliveredTimestamp: finiteOr(raw.deliveredTimestamp, nowMs())
    };
  }
  coerceConnection(raw, index) {
    return {
      index,
      id: typeof raw.id === "string" ? raw.id : "",
      source: this.resolveSource(raw.source, index)
    };
  }
  /** Tier 2 spans multiple providers; trust the host's stamped source, else
  * reuse the last valid source for this index, else any cached pad's source,
  * else an explicitly-arbitrary guard (MUST-26). */
  resolveSource(rawSource, index) {
    if (typeof rawSource === "string" && VALID_SOURCES.includes(rawSource)) return rawSource;
    const lastForIndex = this.lastSourceByIndex.get(index);
    if (lastForIndex) return lastForIndex;
    const anyCached = this.cache.values().next().value;
    if (anyCached) return anyCached.source;
    return "steam-input";
  }
};
function parseMode(response) {
  if (!response || typeof response !== "object") return null;
  const typed = response;
  if (typed.supported !== true) return null;
  if (typed.mode === "tier1" || typed.mode === "tier2") return typed.mode;
  return null;
}
var MockGamepadApi = class {
  constructor() {
    _defineProperty(this, "reader", new WebGamepadReader());
    _defineProperty(this, "latency", new LatencyTracker({
      windowSize: 120,
      enabled: false
    }));
    _defineProperty(this, "connectedSubscribers", /* @__PURE__ */ new Set());
    _defineProperty(this, "disconnectedSubscribers", /* @__PURE__ */ new Set());
    _defineProperty(this, "started", false);
    _defineProperty(this, "__debug", { getLatencyStats: () => this.latency.getStats() });
  }
  /** No handshake on the local/mock tier — capability is known synchronously. */
  ready() {
    return Promise.resolve();
  }
  isSupported() {
    return typeof navigator !== "undefined" && typeof navigator.getGamepads === "function";
  }
  getGamepads() {
    return this.isSupported() ? this.reader.read() : [];
  }
  onConnected(callback) {
    this.ensureStarted();
    this.connectedSubscribers.add(callback);
    return { unsubscribe: () => this.connectedSubscribers.delete(callback) };
  }
  onDisconnected(callback) {
    this.ensureStarted();
    this.disconnectedSubscribers.add(callback);
    return { unsubscribe: () => this.disconnectedSubscribers.delete(callback) };
  }
  ensureStarted() {
    if (this.started || !this.isSupported()) return;
    this.started = true;
    this.reader.start(() => {
    }, (event) => {
      for (const callback of [...this.connectedSubscribers]) callback(event);
    }, (event) => {
      for (const callback of [...this.disconnectedSubscribers]) callback(event);
    });
  }
};
var TIER_SUPPORTED_INTERVALS = {
  LITE: ["weekly"],
  CORE: [
    "weekly",
    "monthly",
    "annual"
  ],
  PLUS: [
    "weekly",
    "monthly",
    "annual"
  ],
  PRIME: [
    "weekly",
    "monthly",
    "annual"
  ],
  ULTIMATE: [
    "weekly",
    "monthly",
    "annual"
  ]
};
function assertTierSupportsInterval(tier, interval) {
  const supported = TIER_SUPPORTED_INTERVALS[tier];
  if (!(supported === null || supported === void 0 ? void 0 : supported.includes(interval))) throw new RundotApiError("UNSUPPORTED_SUBSCRIPTION_INTERVAL", `The ${tier} subscription tier does not offer a ${interval} interval. Available interval(s): ${(supported === null || supported === void 0 ? void 0 : supported.join(", ")) || "none"}.`);
}
var mockCurrencyIconBase64 = "iVBORw0KGgoAAAANSUhEUgAAAMAAAADACAYAAABS3GwHAAAACXBIWXMAAFiVAABYlQHZbTfTAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAOdEVYdFNvZnR3YXJlAEZpZ21hnrGWYwAAMP1JREFUeAHtfXt0XdV557evLT/0sIRlA+YpMBZ+YGzZNLEJARuSFBooDoEkJckATdJMJpmSTNaaP2bNjE2YmTVrdVZp15pH0k5LMu00TYYMJAta0jbBSRsgFJCNjQHHBEEKNuCHbMlv++zuvc9+fN8+R9K9up8sXWn/4PronHvueX6v3/d9+xyAhISEhISEhISEhISEhISEhISEhISEhITJCgEJY4pNHb0d007BSnkaVoIQKySoqYQO9VVXtGqfuhl9atoPIH8ipsGW/zDYsxkSxhRJAcYAWugrx+FudXlvNQIPRuBHBXWDNkNFfitrgkc29ff0QwIrkgIwYtOs3q5plcpdmZRfhjqEfgj0CwGPZJm8b9Oxnj5IYEFSAAbkFr+yUYIR/DGHUoRvJkXgQVKAOnH/7K33ZiA3Ab/FHwl9oiLv+4+He74JCaNGUoBRIrf64kEV42+AcUTyBvUhKcAooGN9IcQTUMzkjBf6pJTrkxLUjgok1IRNTb0rJ5jwaxiF3NTSuxISakLyADXAWv5eOPPxfrXolxXlCQ73bIGEqpA8QJVAYc9EFX6NDpGJh/WxQkJVSB6gCmjCK44by98FjQABW+QM5QlS4WxEJA9QBXSOHxpF+DUkrLTHnDACkgcYASqcuFuFPg9CA8JmhjZDwpBIHmAEKOFvWEuqFVeHb5AwJJICDIP7m7c2VuhTRJc4AWekPaNRkUKgIWCzPq9B46NfhUI9qUhWjumQUIpKRWyUElgx+8ImuOBj7dC5ttn8rT8apw5lcGj7Mdjzw0F4+/EBOPqrk8CIjkrOYdZDQgHJA5SAm/g2K0G/8oEFMFcJvoewlx5rmcj/efM7/bDz9/eyKkIixOVIClCC+2Zv0aFPFzCg63NzYdG/mQdN7ZZuaXnXwu8EX7hl+YyZ1d+pP3ZsfAf6/ng/MKFPzlShUKoNEEyDBAJNfLk6PBd9dR4s/nfzYdosLdYiF3SEXBciGyTCdP66FjPd/9QRYICqEsPxzSe/sRkSPJIHQOAkvhd8vB2u/P0F5dbewX3nvQDyAH4dgK1f3g1vfvcgMCAR4ggpDYqgiS8wQJNbHfYQ8yKsF/Dz4BVDQOADefgjAkdQWHrfOTB9DsutcoQ4wSIpgIUmvkr27gYGdH91fp7h0fLtBDqfIYLt5b6wBbqkqX2aUQIOqC2v29TcO66DeCYSkgKAbXYTfNb/fJXqNDBGH0m5tH94b+CUQdJ1zSKnBHmYdMHHO2Du1c3AASHFA6lCnCMpgMK0E5V7gSnrs+ahi+xfIngAF+djqGV+kVcONG82IYIHUdOlm3i8AKQKsceUVwBNfDNpBrXXDU18Z184g+b2CwikuLAWjv8dRxB2TTWdc8VMk1ZlgRQb07iBpACgSOEDwICc+M7PZxDB9cLslmNYgRduHSfsgIkxBE1RU02umQgxJEI8xRXAEF+mnH+3yvk3m9YGW9USYZILsJNwlBK1oY3J/JB1QjHMw/6sSQn/oq/OBw4kQjyF6wCco7y09V//9MJCzO6h5qWL+YlQI+8gg+IIow/SeAE3NYqCfvr0HW9wFcimdIV4ynoAXuJ7cf5HJPT+T0BRkBb6DMxHaKXQP8nyqZnP8u0YJcjsvJpKvX6WK4eedn95HjBhShPiKakArMRXpTxnX4CaapFA+/jdzItc+GOCnFmlMAKfrxsUJGzDh1JZPu1c0wxdnzkLWDCFCfGUVAAu4tvsKr6SCis4622EPsxLK9zCfoKQy8I2/N8ZnQr3nfYC9yZCXC+mnAJwEt9FX1HE9/wmK5QihCiSCrYXXACiJEYxXNiTQUH43Tbo1H6n/pnRWoHL702EuB5MKRLMSXybL1DE98mFYYHlsDjJM1Q5gFx0iVYWlh8Iu1ALvUBZIf974ef190/e+QbsezoR4tFgSnkAVuL7lxf5UAQQOcUhiiG/En8C6TUf5yXM32rt09JaeuG/N6HTaRlCIMsTtBK4bV3+pU5gwpQjxFNGATiJ74W3txsP4Ft49EIU7lDBxh+wLRD5f44cO6Kcb08EbpCF0EnIiGeclp4bdL6nGS69KxHi0WDKKAAb8VWC3/2784IVz5AFd0KeyWIsn+GPtCQZSGwfFEmGecwPEE8A9x3k893/OhHi0WBKKABrxfd3O2H2+TbtiTI1wmd4aPYHT0l4hBTCrx+nP5GAx5khEYVdmhAv/iJPbWAqEeJJT4K5ie/1my+lXZxoUBcBJsCCzlMSS39fMkY+VIkLK9ARZHruZ3e9AXufOQoMmBKEeNJ7AE7iu/bPLyzk++OCVdknJseh8hv/XuZEGZBCmbAnEF66b1tbQPOX/yu+CvFUeL7opFYAVuJ7myK+5zUVC1SYrMZhTFwRlnkmCEo/aJuOV5zOFcKRaUudLTEWIaxyIZX6e95Vs+HST/MQYv3Sv8n+0o1J/WAsUREPk1BklNDFru4vdqIiFIQmNQdnwVEjnO//zOhB6AdhvfpnB+DQy8fh5EAGC65vgQs3tENTWwVQsEP2l58H2o4LhSSEtiO7aMkXOuFX3z8IJw9lUC8qmUkerIdJiknLATgfbrXyv5wLF91mhznibs9IuVz3ZrzMqItdfPTNk/Cze/4JjrxJH3qllWzdQxcbJfCQlCPgUZKAeUNY5Nf75Z8fgG2/9y5wQFTkPZP1bZSTMgSyjzfZCAzQgnnRhjl5OOOLUZJkaFxIkuf+ixkaHCK98j/3FYRfQy/b/l/fJVmivCPUTq3wl9UEfKbJZaLUygs/2WHCIQ7IbPKOIZ6UClARfMT36gcv9AInUeGKCDgiqDFH8CRVzR/5p5PwxiOHhtzXGyps2fvMkSDwjjP49CqgugPmDpJWlmWeWl38ebYKccdkJcSTTgG09ed6Y/uFyvK3nDedFqqc9ZcQkduh/3bzvf9+z4j7fPl/7QPcAIeFOifFUEq+fUOe35+E+atnw8I7EyEeDpNOAQzxZYDO+CxWZNJb42E6Nt06cdgifKUYDCnd++zI+Xm9zt5/POotf95TJEg3qe881fMkNRq8jfss+dxcyivqgCXEkwqTSgE08VUCwGKlFn6qA1oWNIU8vl7o8vQ27BAo9BAoBBGAwhO77OWvV/+Q2+c3vu1z/yT/7wfPSBJmFeoQEJY1qQrxks/yhEJqc+u+1qKu8STCpFEAVuKrrP/COztobE1y+lbK3LN/TGOabV/2zW3ghfONHxyCI29V/6hzve7LX99bLtxx0x3qEo1rAq4D9bLfUoR4VSLEZZg0CsBJfN+rH2qrIYEWn9wnsyGI7+DMBc2P50VdnEaYv1H7I853fbs/z+M7y48zSljY7XEa+BBNoka9fL2ln02EuAyTQgE4ie9FvzkHOrpnonhekhAErJAHLiAKFjn06gO8+n8P1mT9HXSB7NVvH0CZIEmzP1mYujECtJMUF+kUIe6ZBRd/uA04MJkI8aRQADbiq2L+Jb/TSbM7Za3IJDSRpJ/HFKJO509x0IK/SwvxKPHSH+/PlUeihW5fACQswmlZN6AGh0P6s+Le+YYTcGCyEOKGVwBO4nuZivubz51eiK+dYIdUKNgnOEAxM5Q5oqyI7x/V/3aXZ7/2dojxy8IgfJwAodkO8ONX8mlTsyLEn+F5tOJkIcQNrQCsxFdZ/4Wf6KACBiHWpqO0pLlwvnPTpSyRMB7ceRxef/QQ1Iu9zx+Ffc8dLWR3YuWDyNrnSgAFQt59ewd0LJoJHJgMhLihFYCT+K79bwuCBdcLvFCH2BoXp3xVuDC2Nxe0p/7tyEWvarHjT/YTS+9rAhD+zpvuoJA6FRJP82Nc8SW2lumGJ8QNqwCsxPfDc6D9spnEetJilwitEMjKShxnI4/x+mMDcGQ33xse3+09Cq//9UDhsSqe/KIeIKyIoWotkeIImL9iFnTdmAixRsMqACfxXfrZuSTPH6xtSG0SohtbYUC/yXKLzY0X/2SfSoueJtkffTDuiXMCcQDSrwQhjJOIMK/84rxEiKFBFYCT+OrUYMs50xGBBUJ2wU1j5UAfiZTjpT/dz2r9HY7sOQW/+G5/LtCEb9AQzYVpIuIHwWPkfze1VGDZXVx9QooQz+5tyMepNJwCsBLfc5X1v2cuFZQ47RlZ/niKY/Oju3MhHSv84iE9yEULuyAZoVi4fUZIFj/4mLtvU4R4IRMhBrGxEQlxwymAfZNjFzBg5b3zoCzlGXdZ5gImSTEqEGLb+6OW7/hTFaYMZjBW0Nve8j/eLdQBaPs0wFAP6xKRIuh1er4wtSvEDaUAhvgyvcnx4pva4LxrWpCQyEhQ4pZk8IQY8HIbcx9R1r9PEdWxRt/jA/DOliMlqVlajCMCbxVXoL+d8s6/UhHiDzES4lm966CB0FAKoEKfJ4ABmvwtM6EPMp0aI6Q69d8yUhQnVFv++144U3jxW3l1GQ+Y92lbJODSfwdEaemxA6z6/DzDCThQYQpPzxQaRgEM8WUKfRbd3q6IbxOQB1O53h+U8cHEOCbJmC9oq/zWPxyGM4V3tx6Fd7fg4pgopDvxw7ewsAvCCfKOoaZmAd0b2oEDssEIcUMoAC/xnQ5L75pbeJ4OrqaKmBMgJwGnocAXnEU+k3jm995B8b4sWHXhlQNI/QC/oSbUDwCu+ORZJhvGgUYixA2hAJzEt0flv0VJGCCsNRwy2xMVu9yy1/9GFb328Kc9R8Lht0/BzocPRhadHmMYlxx5NCg/x/d+meddA9BAhHjCKwAn8e36dUV8r26BuJoayGGJYKBQR0StyIeV4G8fB+vv8OKfHTBt0xB7LZuIKmR/cIVY/V+RQIjx2ctnwflreN5G3yiEeMIrABvx1YWffzG3aP1daIMFBAlF/MRmvH6ftv5vn3nr73DicAY7v38QRERuoUCO7fcQP7TXPqUawHePrvps55QixBNaATiJb/dHFfE9exrgR4m4+Ni3O0AxX47f6+U5gu71V2lPbYHHGzsfOQiH3zmFBB6gvLAnfSbIZLOwx0M8onX+dFh8y9QhxBNWATiJryZ3V3xqLsmWOIsnTzsrabNAKGde1vPjhGv7BBB+De0Ffv7Au4irIG8AxXQtFvbSIqD6LP+EIsRnTw1CPGEVgJP4LtMPi8X9MkjwCzE/QLkVRRmi/l0noO/vxr7oVS3e2XbMfHC79FBtHVAI+4C8iMN1mK750tQgxBNSATiJ7yUfbINLbmgD3CVZEHgsINGHjASzv/mH/8TT63/JDa1wxW/xGMftdvwwPg9MjLHFd0YA1zTcmAK3zjnLZsEF75n8hHhCKgAX8dVY9smzSDwvovAg7vsRUarTDXF0gvSasvw6BVkvdIihQw0db3OQzne2H4PXfjxQ8GR63mw9i0MhGc4NPYQLt1uvvnsuzJjkhHjCKQAn8dXFndazp1OBjy09yfDY2CB6wkIgj8rS/gVP7G/ibEU49TjdKz/O05a87Tv9pmGugoQ8eAFZIPg0I0aTAoYQz5sOl//GHODARCXEE0oB2ImvDi+ckMdTzwlEKUEsPgRXwLa/2M9m/S9d3+ozSt03z2EhnTob9PKjB4G0RCDuExN81w4RpsUXeqy4o8NkhjgwEQnxhFIATuJ7xSc6rNuXhbJ/zAMAeQgBodsT99LootdrPxoEDiz/eAflF+rY1jKN033lsUNwYrAoyPH5QsEz5NdHRm0e+rPmX07eMcQTRgFYia8il5cq4usIboj7BcTv5wqWH7wwYgvpUqDb/vJAnm+vE5pcXnpdG5BuTYWzl86Cs9V39UKnRbd99wAMXQ9AU3CpXyjnQna9c5fMgnOW1H9sABOPEE8YBeAkvst1TI1vuhcE1wcjvADE1lFmdKrXG9xzShFMHuu/Rr/KVKL3DGRB4K68gyc6ePmvDkH/ayf8duOsF95n8IpovAAKm9zfV3++c1IS4gmhAKzE15JLgxIriAeGE08QzeO2gu3f4SG+l65rNcQyZJfcfnNl0FZWr8OBZ//Pfig+3QIJNUSCbq6NNRCZ8G+8cd+1dKoK8a9zDZyZOIR43BWAk/jqjM/yj3UU8txCQqnAm6c6Z9KnCYvZHwm/fGLQfDhw5e0dhHOEbs0gqKs/zZN6fHuHKo7tOA64L0ggohusv12G+oRw/xC+fks+NMcoMAcmCiEedwXgJL6aXJoTQha2Erl18rclvPkoLwl0LG1OgnVqkQNa+LUVDS0XUGxVUJ+ZKi26+Eae1OOT39gbjADmO0iwybOD4rAxmp8xqwJXf25yjSEeVwXgJL46rXjJda1kGKD+G1tXb/EySvR8nAxAqqG/3DwIh9+tn/iaBjMt1JKGWFTYQli2+MY2Fi8wqI79pccHyrM/iAO5vqg4BIRIOTXOvVwR4sVcT5IYf0I8rgrASnzv6ECZnZKwx4UdNs4N9QAoCIdJeyrheeH/MVn/j3YYyy7iolvUruwUdsbsClz1SZ7i2Av/v99khsi1gTjTIwtcCE/jMPJ9n5kHM5oFcGC8CfG4KQAn8dXZExObZq70n9+ckNNHmZ+y7FB8wzNe63/pNS0o3nZkVABpvQBBim4Lr2llST2eOJLByz8coP0+hewYeAvvM0IxJ8rCsra502DJBydHhXhcFICV+CoBW357RyGcCKQWfBWUeIOs+PHWX+X7X3iIx/pf/Tvz/P5DalHQeBwdq4H1EiuYBqq/9DeHYHDvKdoegavhAP47mWEPlSujQKlSd42XqjpL67xpwIHxJMTjogCsxPejHaGHBRDBxDnuLHLnhZFe9PPC93iEf+H7W+Ccy2ei8AuCcAEUC3VI2PSHK97WXuBZ3S2aYWMgECeS3nNSTiTsNREQF9E0IX7fXY1fIT7jCsBKfK9thYXqIyIrKrykQZTalCHeRtYMewZt/V/9KU/ac8WGDqKAsbdxYQntxAQiaO/7bR4he+P5I/D2K8eDMmbI8tt9yTKvlFEOJdB0QfdMOLe7sQnxGVcATuK74rZ2IC0FGc32iKz4ECsSAgGN+yvqN5v/4F3gwEIV97d2Tgec+SnwDZSCFMRLhPm2zmmw4laeUGjrDw5CaVtE5KEICXbHF/3O1dKuuauzoQnxGVUAVuJ7W0eoqtrwwSDKdYfMhihkOfQzfnwooGZ3/XQADrx+AuqFjo1X3Ipfs0o/PvOCqq0mA2QLc+S5/zbe5hCyPa8cg1/1HoW4KOgF/XScAXLjBQBogUz6+krb3OmwdH3jEuIzpgDcxHfFR9q9gDuBIelOpwgA4Mr8cbjj8+92nRcePggc0BmS1rnTqDVFYY9EaUcSIuFqLIRj1GnRJTfwCNkz3z0Q0qL4Wkn7kF8piXcyx4RqK3RcdT5dpmowrZ2NSYjPmAJwEt8rN7QH4dKIrL1TikLjl11PSigMCdz6SH+eKakT2vovvWFOMZRAykdDHUGUsRAy2XPpuaWdRcgG952CHT86FLJiGRJsu2/phRtIIVGgcA1QWlkT4vd/qjErxGdEATiJr46tL7umlWZ7sHA5YqkRx93OU0Rhic73v8r0bM8Vt3QAbiLDhTmsqCS+BoDSCixOP6pjvoYp67Ljx4Nw8oikCufifOSthCznLwYRv1pwmSLEixqPEJ8RBWAlvrd2REIkiSU3GCr2BgCX3vOFJ/XZ+n0e6z/3whmwaG1LiaW3XgeGiL192hGooEVKc+6iGSxZlxNHM+h97GCB9AI6nlghASlHeJAwkAE01945V4VrjUWIx1wBOImvzoaYMCBDcapGlObENxRnhUj2xRBO3S9zGnb9jMf6X/+FeUSITGYJqHcihFICxOlZPGAdk1DXr7PyN3gyQjueGID9vzoZPCm+ZkCXEcWNrq1A17z1rGmw7LrGapkeUwVgJb4q47PkA23UZWOLlBVvEn2ZNBIy9Nn6A56i12XK8rfOnY7CBSfYAIWWApkrJM6wlHkHUeLpdKhx2ZoW4MDPv3eAho94n24lEsIhZc0kfVeZ/Sx7f2ueAGDAmSDEY6oAnMR3xW+2w0yVDSEXHYC6bvS35wJx/IrW1SnBXU/yWP+V+ukJGXrMiKSE0hFHHPvjAhn4TJaglhboVH/Xc+McllBjz67jsGfnMZ+GLWuNwC0SoVItkBFCf6vJTEWIr/0Ez9voQRPiE2P7BsoxU4D/3NK7kov4XtQzO7d6WMDB3QiBLKggsbREBBlbVffRKUEOaOHX+XBAQu4F3llQQthlyGAVFDSkZct+qz96X8vW8aRFn364P1SAUUrZewYILRI05ITQKuHOw17j8y6dCQu4Xr6nZGgsCfGYKcCpjOc9vhq/dsdZhdjTWUzpC0kQ3HJZOIRct76qu546bFKC9UJzkmXraWhGuIb3BEBeylE6EB0reOFcqadYdm0LixfY/+ZJ2PHTwbB/iPYbHTcpJmLFia73dR/jI8SiMnZeYEwU4P7ZW+8FrtDn5nZj8XBOn6Y2w2M94gY3EQmi++gU4JZHeYpePTe1mzw4EVxkrUU8HUJgDEj2Ch+70xrpw44ZMyuwZgPPmIHnf3hIZYbomACIQkjhvWxRUeN7YirEihBfcQ0PIVbbXDlWhJhdATTxzVQeFxhgrOv1baRaCUTQAY1mErRo4y2UJClPLYAv/niAx/orsrfoPS0Fax2T1xDf45Zs1JaMCLobw1BUdKC/VZNFVzUbUlwvdFp0+08Hcj3DaU6/z/zY3BjqkKECL/CY9Otz0PfiiqtbTGaIA2NFiNkVgPV1Rh/uUKRK0Gd66jj/dNwvI72g4ZYDbJHc/OH9p2HLYzzWf81tZxFPRAXXWW4wLQb+cezShW22D8gTYYGyPcKfkyfQACQMcfvpYRqY8uLfD8LhfacBBy2CeE5ZOAZJSDP4SrG7X5oQr72ZJ20LY0SIWRWAlfiumA0L39tctIbopmBXrFGwmngUmF3veSbh15b/Iv0gK5LalNQTIIWUkSeCuGlPhvQotq7lz/Cx3wEf4dRe4Pm/PUSzP+C4EwB9VRQUeAue4mPsWjLbHCMHxoIQsyoAJ/F9720dpj2ZkK9YAGJht0IR0o6SxK2HVdiz6+c8ac+eD80BPJicHpMscIEKFnoi+OH30v225FzduWEFc9u57g6etOPO5w7DnlePe0UkoZzdb4UYI+SV8X2KjvG623i4igY3IWZTAE7iu2xdmyG+ftAKin9lieUJoQMALsrgfnv9+dH/5nmZ9aJfazEkr1AMkkAHlQD9rqig0XlEyhErQBx/u09rhyacPMWx5340UPBQ2NPKAscB1FgHPlmB701b+zRYvX5iEmIWBWAlvopYLr2uNbj/jMbAFWxpMjq+FZPEXBoBXNZk1zNHYN+b9b/QTh/fqg/NoVbZ3XDCO6IwIStabhJjo+yPm5dRMSoOO9xTJPQxrL5BFcdm1Z923P3L49C341i5gkJRcf15O2Tx+eTHvVxVyts6Jh4hZlEAVuJ7YzsqKoEX4jjvX3YzfBYIKY5TiOcf54n9u69qMRY3FuzYI/nGNpTGDF2fkhLcTBLyXLo9/73w28XeT6dFl7+P57GKTz3WH9Ki6Hjx8EmSxdKf0+Fcy5r6ZsxQhPgmHsIOjIS4bgXgJL5zz29S5LLZhhaorSDLyRgWGD16SnoBQ0IX5fy19X9RFXoG95+GemGs/wfaqGA4eEWlgukHudhQQSIB98U7/C4CL1RRCIQtaxbODZ/r8rWtLGnHgQOnYduTAySNTMOy6Brn7XMo7Mv/EEJYbpPfnK7LFSG+ZGIR4roVgJP4fuCeeYVilyFeEGVz7Fvd43GqMbnU8wOK+G5nGuS+6gNzCL/wQo7mfY0Cfe+FNaNCK/y8JOdBPFtGww8SAmEuoNbTXmDdR5jeNqMq5SeOWYm2Qu4E3Qg2gOdoEiKBt9sw4ZkjPZBP123gS+VzEOK6FICT+F5xbVtOLAsWDwqPN4Q4DHIWEc07RerVz8TZX3/Rq/O8JujucWlZlKaEcDxBOQQ9BxSyYI9lfurqF1j4o5QjIfZIOcJ3wSKf1zXDfOrFiWMZPPfEofwYIfdc+RR8SldDOOF2Uk8KCflivEiHjxOJEI9aAbiJr26jjd16WQjgrF1hGRIGd8G14O98lift+cFPdUaxOBDPg8MEHyIAeEtPw7Lhp/oc/BOrpYyugywQ47DPfH410yD1bU8fhsF+GzoiK54b+lz7Xb4hdCCCVw4HV0NzWL6mhYWw53usjxCPWgE4ie8qVc1ss8TSV0f1F1kJqXQ3+7SkhBJZVxeWmMIOA7pXNZtUXiz02CrLKEsjImUl8+gTxgRIRCJxV6vwoY4vTqFrIYFKl55bcPEM6F7J84rTzQ8fgGgXVt6tAKMQRwIQRYi9ggujZs6aBlffxBYK1UWIR6UAnMTXhBarWgohToiFI4vnSCPYGBiAFIjcZ/erx1Rh5whwYNX1c6hQl+xPlHiFuNIb2iPQ3/4crYA4D+jPz864E3Wzdj6fCL+KOS71x1UqzJjJYGXf6jsBu/WjYpwwIwvvuEDgBw7+wLB+2J/nG+peOZslVDPbrIMQj0oBOInvBz/d6bM3MnMNY8JngEqFDBVeSNELCeFPHuLp9V99fRvMIdZfRgKPBDmTBWEnfEGKECpBFC5XrFLbL6WNG7zxxZkVrRZOSaJ19fd6aopja3nSooYLRLpk+ADOgjmrD9QrucskkPZK6+XW3sTWJzRqQlyzAtzfvHUjcBFflbd2FVUoCBUEawpAhNuvC9F31mv8Qll+ncqrF1qILtehBFJGF+7E+fogkZJYZXqY0gsrQHAGpnvSkkwBUViDBD0Xbgkk6+KmSPjcvq9c08oSa2svsF3xASvJaP/ReWIPBeTEwzmhbcw7d4bhAyxQhPi+5t5NUCNqUgBDfCUT8VWCbwo3JEZGIQBOh7p0YZwJiQpe+qLrAs5zP+aJ/a9SZLIVW/+IzUkkqloIcRoQ33AnlMLFBGDDBvcbsk0kPG5GUiF32wmWPzoua2H1OIXVTCPHnn1iAE4cl1SjIVJI+49RVElWy0+DnFx+3DojxEWIFV+6V8toLT+pSQEs8WVhL7p074XLCrZ/o0tJlgfn2UVBQaSf3/bkIIv1b3PWHwCQlNN5Bwm+zTmOy0FQC09+5lKLkcWXbh8o84J/7wQcSvaDLaz+70oVBs07twnqhU6Lbnt6sCDA5Hz8H5Iouj+nSM4NIZ7NTIhFbaFQ1Qpwf3PvBi7iq61/HloEy+0/MiKapMAExANISdOAh1Tak8v6u1Sit2pWiJ2AEdJXMGCxVUfuH9C2ohx62TaNl7DfeH0QONSRIYyCSPDsvrlibV0cc2lRAfi4MBlG9iI6JryOOzZ9HVgJMcCGWghx1QqQSb421Ft+ez7gHnOBrLhXCmThpZTkqQWYeOKY+vnNA8ABnULUN4XaZi+l+RzaLxZcL3hShpvtQhhk0bHw+8oqREohsZfATgGLUOAGFGF+gS6OMbQgmOKYvsYyCK8L9wrcBSAYDKAKGTxFmLISYiEerHbdqhSAk/jqampbu96tTfF54XZWPhBFNxUyKq2g6+yWa8v0Si9P2lOnEKlVEwXxEijUITF+hHCPkSpJWkmVKMNTll+nJDdsy4VKeP+ElKKD5mpB0Nd4t3uCNjL3+Pq464I5jn84cZnnVNNOFabpjlEmdFVLiEdUAE7iq+Pqq9bNQZY9WkEiN+qEwrlRG0v6Cxukw8xvfpjnAVfa+uvjlDa0cPZXRCLmIy/7nY/mXTan1CpTSwgSqDWUYTm5LJksCbP8Bv0GvK8IMYj/Wp8TV8blOUWI/R0gmR9RUHgfqmGvB1DwDHq6eh1P7SLffnWEeMS3Hmviq+4pD/FVcXXe7yORVZPBkgkn9OCnIdYFTwaRQTTzO7ccVam641AvdNZEhwo67Vc9QmDi5/O4pGRVCf7gxQibGeo793fJbg2GkZ8Fl8wy7Q31Ql9r/dFxuzkUgQyV0z9BlQAjGDW6jr7+a29sh82PsBgzR4g/MtxKw6qbJr4q9mcpemkLdOdXzrH3jVrBYKnChcFkqhQyxL7ffuBtGOivP/OTUD3c/cT3DICGhIV6hqDrDIVHH9xboxEaGspArt90rGfzUN8PGwKxEt975hH3KIMPDCbDhRq2moljX/vDAGthdm45koR/HKCvuSbEITyEEMKBn/EQiNoUhD8Kh7ia+fL9Dk+Ih1QAVuKr4urWaDiciGZwRsH1+EiSTwbUe5JDE18djyaMD16wYwbcvaNumwYXzvPLKIFhPhVElCHPWp0pQlyqAKwV3yH7vwUhQNg9osgISFaDuFowFihZ//FDPmZgoMhP3IyIaUoIb70yCIGyYGH9M0WISxWAs+Kr2wkKg6ElvRj4KrkMivlbBqvgTIwzMgOMac+E0UNXhwdt5d1Zco0wTgAZOXwr/XqS6I/7ThPiVesZxxAPUSEuKABnxde3E0hqzQEVk1wGqCyH7n2k/430rvTZJ3gqvgn1w2VtSHEwahvx3/nFdrikHDrZoZv5xrpCXFAATuJ7893zfBzvrDmRaSGK+XLiHdBF9EFmnobTqc+EiQF9P3a7rI1ERFfQTB8IaujQLS3AbWOsCTFRAG7iO+es6aSaKfwIaUHyxiQz4GIcrzB5YIgVxYxSSphQ0GMGBHXXoWAZhbjDIXTH5lM9uo2tZbqEEHsFsMT3bmCAIb6KxNDytyz8B+AsRbhCjhPkCpOv4ddT/+/sTWnPiQidt39FpaRdqOqyeLiQ6VLckK/iIaiG0L8FmCQKKyFGY4i9AkyrVO4CJuuvie+cudO9IOdAFyH2e5J6wuARQmndKcRzP0lpz4mKJ//6YJ4WBSTHccofeXUMUhx1P7TrzGQmxOIE+AynVwAu66+Jr+6kdJafnJCHLBBfiVbBBTOfFlUXTlsYjl7/hLGBTosaL4AhaLvDUJ2zMpYJQRv7dBjERYixFzAKwPkq05vvyV/m7Apa4Oa8cNs8TlmzGMqJhtRYSIvu21P/sz0Txhb7dtN7RDy+DIEw8QJRpi9fV0LcYrGaMy16PM90GgVQOdK7gAGG+HZMJ+lOgR5fEGs8Hg447NBAi7aOEXv3EsYZcc1HhixHFBID6vgtSwaJ0CJhf8NbIRa36n8r2hWo/ayDOmFanXXFV0BpWpP0zbv8r0Rtw4WQyRwkuTCdDEP7EsYW5HlEzpi7RyQCDDGOWfgQ2NV5JOIAeDiobqfnIMRa5rXsV6adqF/4NfTga539kRnK4UscwkgU4SCXGF0Qygto7Khbldkeq5fADn1vdLu7r/qKcLuHS356A+jqQiWj7dy0SQk/FyHWsj9dyes6qBOm4rsqr/hKUWTx+IQAVQRJ66zTch890ayAyx7o9GrX4lmKbB2F/Y4TxFc3EIhyxAaEGiNFtE9VnWotHWroU1fgBeH40axqDqMNiamh4O2hbfllAFWPg9BPXpi3YAY9NoDyWDNehvcP9PczZgp1vNOha8lMRVLDtRBW8snYZ4AorJFhkQBaLZa2taIkMtCE+PWXjtbdMp0JpQBq4ysk1Id1H+kIGi+LZxsEPZYNJNwCSKdgaLMV6Pvcm+hQ6Oobm6zVcFsLlsTFmk5pSKgF9IKWfa9L+wNV9hndcndnUc8iQdXbfqX3cNUDPa5SSq5DCScA8bXz+1D4o01vVbXNrsWzYb26T+H6l1+PYLkFHXwkg9DGQSr5LeRG0N9zAXSfQvpzGg7hETM0nHZ8QBPitx6s740/IhMr9AtXuqAOaGHUmu+yPrgEjoMZEVEdGVkTc92jZ9/Q7UHRUkG+HBfWcKzpb5eIf4PH8MrwsNdRQKLjLVhXf26y9NiHg1N4WbpR8EpeC6T/J9wfmpYE6rWxUfLXiIYk3uigY8KeHQr7CBzQ54ckeGMW7EZIjbp13THoYzMD/bvqG+ivZV9ngbqgDuhmN3xhneCiRQBAH6BkloioHVpGGYMSocHbdlVFN/UnJQHd5LAvqpCAti1GKfoUBSFHxzE6BPcPiCsFgXAzNW4Vd2yif91f3jC4UBQ//1OIUhJLq7uShLeSeDAkBU6Y7d/OfsRejjwxA+9PzV6sQuE60VX3CzI6FzTZg8rniUUA5CLdspJ7FlwxuLtQWG2oECYmzyHrGhQkPMMSK0r4vYAazTM5MCA3yh2LfwzKaJTAedBK9Kyf8CgKfMWqhwTSfuy8cnwNyeMb0XWW0QOvqKMTQYijUS809KUeZ9hrL2KjiI5JaP5Vf2Gs7sR6SE3acALCTXIXHLxQgteU+GKSk4XIxeY/yJejtClUAN1UayndBZd0ML3dCDl2GWuldcO1CK1/XifiG1JQARgVJDUMsiz8kzVql8B/UI+Mt1ngVVDU5RBG4rXAX8MypkC3R5UtGJDyYDT2BPr3HC/dq9sD6D4NyI8ouD0rEOFRgdjtxpYELYP4Qkgsmx4ujiRCjiAlFczw4+CqRZgD7/qFCC65SshMkvMoa/Yi+64WRHfxcQvqYWrcntlMrDj+GkviffG1w+ERtv5OjfBxSUDWXVJVc+s5OSHha+T+43uLVUMf24xZ9b/jse4tHD+WP75Z2uCbjNt1XsBrP9AbJ8FfLL8CFnj8paQK5i4PVhKBRl77i4sl3W1HONdPUW57RgCyqoTTFORzFNu2W6OGwF7LrMbQLVYeWf69n5WlVgJIHE9+Tr+RACUCHtYEoEbDe1CQSN8l8TFE/Wq0J0OhbgXQA9PDQUIhxoxjYzrE0YUrIXaPSa5bB0RRQCX+juZQwYVB/vcyimeBuuL6IelHAlLTUWzKT8OFIt5sVJsN3pn83l17kFifCYZ7QocIEkvnAd0z75XDOu7+xR7JmRKnEDmXo+egwdEbphWgD+qALsTQMIMYcvMXdoXYWucWOqgLBiViEAlFsAheyLC1EpFnQRaj0HMkpT+2+EZWg3Cj6CGS0j+9INVtFICEE275UE+cq3qbbjtlqikB4uhIIE9bNEDBoOADdfPu2rgd45CV3D/EC4OXR9uXYeP4qBkUYEtF7XsL1IE+VZEzF7RSPEANd4lEJIDYMmDrHgtoyO4Ub1mckiMDcKT7dVFgCoJOXG6tCOftbmg4wFwRzLWpdcPEY4Hfx1C8p7ojDQanLIxxCkYPQ+Ye2l5TQTRpiH3478WQSkOiAbRvbIjikMzzBvvfzt56h8XK1ytqyz+BOmDeIaU+4cZIctAGAj8PJliHUqsSZ3sEdpNh3TgOxIqC40i3P7x9GXx14UZKgJqFFd8cr9c0PoNaUWYIfLxMLGO1B5n/Uww38PdhX2SK0rHEcEUbEjBEuFt6ONL/xhked/3IFG0fzx7qP1X34zDVJjdXFJeqywNomHdISScIbuOiJA8P3uVJN4Phg8J8xl1ELPal1tptDF08t445EqwohRvllgsyrQnIu/k0KjrO2sUfyi19idDVtE3/MwEFOcbHGxe7JL1m+PywsmAjIIOVKyhZmQfznFsUjRuUHOOjdbZBaGjZr9jnJtb1NFLtBcyz+aOL4i+Ic60ynFx+spGV89KY/1MIkxBB9ottpsdZboEFXkYCKF04Lv1unGNxSlprbp249ExCcFlQH6Lzja2/CwNq3GQ4ZkEVwXxfovwF74tOEa+NQxMsB8Z7yLD9skSIv79oUcEjIeXRD+NiGBfep2XfZoHkt6BOPKsUwD0226dE0U3CYYkse34MIIGOhCfmDyTMygLJDlYIohsB0R/glcHfyei7qoG8jatNYAs5Kkgg6eIyH1IWPlaxWQoBxDviJ7SFZQDklqCL6dscRGTw0DXBGSd8zNbGEbko5YfRvH4e1HMML0JRu9qspxV7ko8AA/SBPbv5ENLm8htUlhlwqa7QgSgjo4PbH8jGwPnZsixDvD7ed1koVJwZAcja4XRuYX+1YIjfY+tvF9S0Tfy7YnjpltuV0e9kZI09GbeZvLhPqcyYEF4RbdOvmlEvg7ejX9D31OMHWYRfI8tyo5+PCVauQBMCYID2Avpx5TujduL4RkpJPUFeOQZklqFQJYxrCuE7e70qUd8RWgG7XwFFISI3pAbBCtkf6RUff1dzu4I7BNzNSrYZtl2Tbkm0LUENhPteRKGn99+iqMhllfbhqtP+fFCSw0cIMngE83eFhjz6IWjf+/o7LO82sNjiHpnue4EyKe9TB7UOGKDjM937rrVVt6zq1tU2N8AjshD+Rpjl9EtnZdDKBUVAKwMIUfobv0lvoiFIKtlUvvJgDfElyUTIiAOgbe/dXX3OWu9/dxWDPWpRLv3EhnybsYku2zCUnkNtkL4lJZ9FGxP03vq/0SpahvbuPgG/2HIEjh8bnREZCqIi/9D/jb/42uwtT0jgGSKZkDBB0bfx6MpL3AxphdBeABISJjGUt1mP54kC5HFRcA8JCZMJKij7QyXjfXhZoRlOzoRNUGd/UELCBEQf5LJNUEpx9INyFSnpBaaXZCQkjDP6VejTE1t/jfJXJKkV1Q+Gfb1kQkKjQAp5T5nwaww5HkDzAaUE90BCQgNDy/CmIz1DFnpHzPLqB+eKEV41mZAwEWGE/1jPN4dbp6oyx6am3pViunlhdhckJEx89MtTcv2mkz0jdjpXNSRSb8jkT0X9rdMJCWMJ3dJjCG8Vwm/Xrw0qJNqkQqKNkJAwsdCfgbzvvqM9f1DLj0bV6WHSpBWVU5U87xVISKgHSogfyaT8ylCZnhF+O3okRUgYR/QLoQQ/k99ynZ2jQV0K4GBfQ79Ov2kmNdMljCXytn35/WwmfHNTf09dIxnt9nhhXj52AtapDa8UUqyQQmWOpKkod0FCQvXoU9LZLyT0yYp8XUol+DNgM4fQJyQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQ0Nv4ZpcsPsUoadYgAAAAASUVORK5CYII=";
var TAG$7 = "Mock IAP";
var MockIapApi = class {
  constructor() {
    _defineProperty(this, "_hardCurrency", 100);
  }
  get hardCurrency() {
    return this._hardCurrency;
  }
  set hardCurrency(value) {
    this._hardCurrency = value;
  }
  async spendCurrency(productId, cost, options) {
    mockLog(TAG$7, `spendCurrency productId=${productId} cost=${cost} balance=${this._hardCurrency}`);
    if (typeof productId !== "string" || productId.length === 0) return { success: false };
    if (!Number.isFinite(cost) || cost <= 0) return {
      success: false,
      error: "INVALID_AMOUNT"
    };
    const remainingHardCurrency = this._hardCurrency - cost;
    if (remainingHardCurrency < 0) return {
      success: false,
      error: `Not enough hard currency. Expected ${cost}, found ${this._hardCurrency}`
    };
    this._hardCurrency = remainingHardCurrency;
    return { success: true };
  }
  async getHardCurrencyBalance() {
    mockLog(TAG$7, `getHardCurrencyBalance \u2192 ${this._hardCurrency}`);
    return this._hardCurrency;
  }
  async openStore() {
    mockLog(TAG$7, "openStore (adding 100 currency)");
    this._hardCurrency += 100;
    return {
      purchased: true,
      newBalance: this._hardCurrency
    };
  }
  /**
  * One embedded blob stands in for all eight variant/tier assets — inlining
  * the real set would bloat the SDK bundle. Options are logged, not honoured,
  * so mock output never matches a `mono` request visually.
  */
  async getCurrencyIcon(options) {
    var _options$variant, _options$size;
    mockLog(TAG$7, `getCurrencyIcon (variant=${(_options$variant = options === null || options === void 0 ? void 0 : options.variant) !== null && _options$variant !== void 0 ? _options$variant : "gradient"}, size=${(_options$size = options === null || options === void 0 ? void 0 : options.size) !== null && _options$size !== void 0 ? _options$size : "md"})`);
    return { base64Data: mockCurrencyIconBase64 };
  }
  async getSubscriptions(tier) {
    return { "CORE": [{
      description: "core subscription",
      currencyCode: "USD",
      price: 2.99,
      interval: "weekly"
    }] };
  }
  async purchaseSubscription(tier, interval) {
    assertTierSupportsInterval(tier, interval);
    mockLog(TAG$7, `purchaseSubscription tier=${tier} interval=${interval}`);
    return { success: true };
  }
  async isUserSubscribed(tier) {
    mockLog(TAG$7, `isUserSubscribed tier=${tier} \u2192 true`);
    return true;
  }
  async hasUserMadePurchase() {
    mockLog(TAG$7, "hasUserMadePurchase \u2192 false");
    return false;
  }
  /** The legacy `gameId` argument is ignored; the mock is always empty. */
  async listDirectPurchaseSkus(_legacyGameId) {
    mockLog(TAG$7, "listDirectPurchaseSkus \u2192 []");
    return [];
  }
};
var TAG$6 = "Mock Credits";
var MockCreditsApi = class {
  constructor() {
    _defineProperty(this, "autoPaywallOnExhaustion", true);
    _defineProperty(this, "autoRetryOnPurchase", true);
    _defineProperty(this, "balance", {
      available: 500,
      total: 600,
      freeDaily: {
        dailyCredits: 100,
        availableCredits: 100,
        nextResetAt: "2030-01-01T00:00:00.000Z"
      }
    });
  }
  async getBillingContext() {
    mockLog(TAG$6, "getBillingContext \u2192 player / enforcement off");
    return {
      billedTo: "player",
      playerChargesEnabled: false
    };
  }
  async getBalance() {
    mockLog(TAG$6, `getBalance \u2192 ${this.balance.available}/${this.balance.total}`);
    return this.balance;
  }
  async getSubscription() {
    return {
      status: "none",
      tier: null,
      monthlyCredits: null,
      creditsRemaining: null,
      renewsAt: null,
      willRenew: false
    };
  }
  async getPlans() {
    return {
      plans: [{
        tier: "creator",
        productId: "mock_creator_monthly",
        monthlyCredits: 1e3,
        rolloverDays: 0
      }, {
        tier: "plus",
        productId: "mock_plus_monthly",
        monthlyCredits: 5e3,
        rolloverDays: 30
      }],
      plansUnavailable: false,
      topUpPacks: [{
        productId: "mock_topup_small",
        credits: 500
      }],
      freeDailyCredits: 100
    };
  }
  async estimateGenerationCost(_request) {
    throw new Error("Credit estimates require a server-backed host");
  }
  async openPaywall(options) {
    var _options$focus;
    mockLog(TAG$6, `openPaywall focus=${(_options$focus = options === null || options === void 0 ? void 0 : options.focus) !== null && _options$focus !== void 0 ? _options$focus : "plans"} (mock: cancelled)`);
    return {
      outcome: "cancelled",
      balance: this.balance
    };
  }
  setAutoPaywallOnExhaustion(enabled) {
    this.autoPaywallOnExhaustion = enabled;
  }
  getAutoPaywallOnExhaustion() {
    return this.autoPaywallOnExhaustion;
  }
  setAutoRetryOnPurchase(enabled) {
    this.autoRetryOnPurchase = enabled;
  }
  getAutoRetryOnPurchase() {
    return this.autoRetryOnPurchase;
  }
  onBalanceChanged(_listener) {
    return () => {
    };
  }
};
function scheduleMicrotask(task) {
  if (typeof queueMicrotask === "function") {
    queueMicrotask(task);
    return;
  }
  Promise.resolve().then(() => {
    task();
  }).catch((error) => {
    setTimeout(() => {
      throw error;
    }, 0);
  });
}
var MockLifecycleApi = class {
  constructor() {
    _defineProperty(this, "pauseCallbacks", /* @__PURE__ */ new Set());
    _defineProperty(this, "resumeCallbacks", /* @__PURE__ */ new Set());
    _defineProperty(this, "awakeCallbacks", /* @__PURE__ */ new Set());
    _defineProperty(this, "sleepCallbacks", /* @__PURE__ */ new Set());
    _defineProperty(this, "quitCallbacks", /* @__PURE__ */ new Set());
    _defineProperty(this, "backButtonCallbacks", /* @__PURE__ */ new Set());
    _defineProperty(this, "identityChangedCallbacks", /* @__PURE__ */ new Set());
    _defineProperty(this, "notificationCallbacks", /* @__PURE__ */ new Set());
    _defineProperty(this, "safeAreaChangedCallbacks", /* @__PURE__ */ new Set());
    _defineProperty(this, "deviceChangedCallbacks", /* @__PURE__ */ new Set());
    _defineProperty(this, "pendingNotification", null);
  }
  onSleep(callback) {
    this.sleepCallbacks.add(callback);
    return { unsubscribe: () => {
      this.sleepCallbacks.delete(callback);
    } };
  }
  onAwake(callback) {
    this.awakeCallbacks.add(callback);
    return { unsubscribe: () => {
      this.awakeCallbacks.delete(callback);
    } };
  }
  onPause(callback) {
    this.pauseCallbacks.add(callback);
    return { unsubscribe: () => {
      this.pauseCallbacks.delete(callback);
    } };
  }
  onResume(callback) {
    this.resumeCallbacks.add(callback);
    return { unsubscribe: () => {
      this.resumeCallbacks.delete(callback);
    } };
  }
  onQuit(callback) {
    this.quitCallbacks.add(callback);
    return { unsubscribe: () => {
      this.quitCallbacks.delete(callback);
    } };
  }
  triggerPauseCallbacks() {
    for (const callback of this.pauseCallbacks) callback();
  }
  triggerResumeCallbacks() {
    for (const callback of this.resumeCallbacks) callback();
  }
  triggerAwakeCallbacks() {
    for (const callback of this.awakeCallbacks) callback();
  }
  triggerSleepCallbacks() {
    for (const callback of this.sleepCallbacks) callback();
  }
  triggerQuitCallbacks() {
    for (const callback of this.quitCallbacks) callback();
  }
  onBackButton(callback) {
    this.backButtonCallbacks.add(callback);
    return { unsubscribe: () => {
      this.backButtonCallbacks.delete(callback);
    } };
  }
  triggerBackButtonCallbacks() {
    for (const callback of this.backButtonCallbacks) callback();
  }
  onIdentityChanged(callback) {
    this.identityChangedCallbacks.add(callback);
    return { unsubscribe: () => {
      this.identityChangedCallbacks.delete(callback);
    } };
  }
  triggerIdentityChangedCallbacks(event) {
    for (const callback of this.identityChangedCallbacks) callback(event);
  }
  onSafeAreaChanged(callback) {
    this.safeAreaChangedCallbacks.add(callback);
    return { unsubscribe: () => {
      this.safeAreaChangedCallbacks.delete(callback);
    } };
  }
  triggerSafeAreaChanged(safeArea) {
    for (const callback of this.safeAreaChangedCallbacks) callback(safeArea);
  }
  onDeviceChanged(callback) {
    this.deviceChangedCallbacks.add(callback);
    return { unsubscribe: () => {
      this.deviceChangedCallbacks.delete(callback);
    } };
  }
  triggerDeviceChanged(device) {
    for (const callback of this.deviceChangedCallbacks) callback(device);
  }
  onNotification(callback) {
    this.notificationCallbacks.add(callback);
    const pending = this.pendingNotification;
    if (pending) {
      this.pendingNotification = null;
      scheduleMicrotask(() => callback(pending));
    }
    return { unsubscribe: () => {
      this.notificationCallbacks.delete(callback);
    } };
  }
  /** Playground/mock parity: simulate a warm notification tap. */
  triggerNotificationCallbacks(event) {
    if (this.notificationCallbacks.size === 0) {
      this.pendingNotification = event;
      return;
    }
    for (const callback of this.notificationCallbacks) callback(event);
  }
};
var MockLoggingApi = class {
  logDebug(message, ...args) {
    console.log(message, ...args);
  }
  logError(message, ...args) {
    console.error(message, ...args);
  }
};
var TAG$5 = "Mock Navigation";
var MockNavigationApi = class {
  constructor(rundotGameApi) {
    _defineProperty(this, "rundotGameApi", void 0);
    this.rundotGameApi = rundotGameApi;
  }
  async requestPopOrQuit(options) {
    return true;
  }
  getStackInfo() {
    const rundotGameApi = this.rundotGameApi;
    return {
      isInStack: rundotGameApi._mock.stackState.isInStack,
      stackPosition: rundotGameApi._mock.stackState.stackPosition,
      isTopOfStack: rundotGameApi._mock.stackState.isTopOfStack,
      stackDepth: rundotGameApi._mock.stackState.stackDepth,
      parentInstanceId: rundotGameApi._mock.stackState.parentInstanceId
    };
  }
  async popApp() {
    const rundotGameApi = this.rundotGameApi;
    if (rundotGameApi._mock.stackState.stackDepth <= 1) {
      console.warn("[RUN:mock] Cannot pop - at base of stack or not in stack");
      return;
    }
    await createMockDelay(MOCK_DELAYS.short);
    const poppedApp = rundotGameApi._mock.stackState.stackHistory.pop();
    mockLog(TAG$5, "popApp", poppedApp);
    rundotGameApi._mock.stackState.stackDepth--;
    rundotGameApi._mock.stackState.stackPosition = Math.max(0, rundotGameApi._mock.stackState.stackDepth - 1);
    if (rundotGameApi._mock.stackState.stackDepth === 0) {
      rundotGameApi._mock.stackState.isInStack = false;
      rundotGameApi._mock.stackState.isTopOfStack = false;
      rundotGameApi._mock.stackState.parentInstanceId = null;
    }
  }
  async pushApp(appId, options) {
    const rundotGameApi = this.rundotGameApi;
    await createMockDelay(MOCK_DELAYS.medium);
    rundotGameApi._mock.stackState.stackHistory.push({
      appId,
      pushedAt: Date.now(),
      contextData: options === null || options === void 0 ? void 0 : options.contextData,
      appParams: options === null || options === void 0 ? void 0 : options.appParams
    });
    rundotGameApi._mock.stackState.isInStack = true;
    rundotGameApi._mock.stackState.stackDepth++;
    rundotGameApi._mock.stackState.stackPosition = rundotGameApi._mock.stackState.stackDepth - 1;
    rundotGameApi._mock.stackState.isTopOfStack = true;
    mockLog(TAG$5, `pushApp appId=${appId}`);
  }
  async navigateToRunPage(destination) {
    mockLog(TAG$5, "navigateToRunPage (mock: no navigation)", destination);
  }
  async navigateToGame(targetGameId, options) {
    await createMockDelay(MOCK_DELAYS.medium);
    mockLog(TAG$5, `navigateToGame targetGameId=${targetGameId}`, {
      hasLaunchContext: !!(options === null || options === void 0 ? void 0 : options.launchContext),
      hasReturnContext: !!(options === null || options === void 0 ? void 0 : options.returnContext)
    });
  }
};
var TAG$4 = "Mock Notifications";
var MockNotificationsApi = class {
  constructor(rundotGameApi) {
    _defineProperty(this, "rundotGameApi", void 0);
    _defineProperty(this, "permissionStatus", "askable");
    this.rundotGameApi = rundotGameApi;
  }
  async cancelNotification(notificationId) {
    mockLog(TAG$4, `cancelNotification id=${notificationId}`);
    const rundotGameApi = this.rundotGameApi;
    if (isWebPlatform()) return true;
    await createMockDelay(MOCK_DELAYS.short);
    if (rundotGameApi._mock.scheduledNotifications && rundotGameApi._mock.scheduledNotifications[notificationId]) {
      delete rundotGameApi._mock.scheduledNotifications[notificationId];
      return true;
    }
    return false;
  }
  async getAllScheduledLocalNotifications() {
    if (isWebPlatform()) return [];
    await createMockDelay(MOCK_DELAYS.short);
    const notifications = this.rundotGameApi._mock.scheduledNotifications || {};
    return Object.values(notifications);
  }
  async isLocalNotificationsEnabled() {
    if (isWebPlatform()) return false;
    await createMockDelay(MOCK_DELAYS.short);
    return this.rundotGameApi._mock.notificationsEnabled !== false;
  }
  async submitMessageAsync(input) {
    mockLog(TAG$4, `submitMessageAsync channels=${input.channels.join(",")}`);
    await createMockDelay(MOCK_DELAYS.short);
    const messageId = `mock-message-${Date.now()}`;
    const results = [];
    if (input.channels.includes("local")) {
      if (isWebPlatform()) results.push({
        channel: "local",
        status: "skipped",
        reason: "unsupported_platform"
      });
      else {
        const id = input.notificationId || `mock-notification-${Date.now()}`;
        results.push({
          channel: "local",
          status: "scheduled",
          id
        });
      }
    }
    const wantsInbox = input.channels.includes("inbox");
    const wantsRcs = input.channels.includes("rcs");
    if (wantsInbox || wantsRcs) results.push({
      channel: "inbox",
      status: "scheduled",
      id: messageId
    });
    if (wantsRcs && !isWebPlatform()) results.push({
      channel: "rcs",
      status: "scheduled",
      id: `mock-rcs-${Date.now()}`
    });
    else if (wantsRcs && isWebPlatform()) results.push({
      channel: "rcs",
      status: "skipped",
      reason: "unsupported_platform"
    });
    return {
      messageId,
      results
    };
  }
  async scheduleAsync(title, body, seconds, notificationId, options) {
    mockLog(TAG$4, `scheduleAsync title="${title}" seconds=${seconds}`);
    const { priority = 50, groupId, payload } = options || {};
    if (isWebPlatform()) return `mock-web-notification-${Date.now()}`;
    const rundotGameApi = this.rundotGameApi;
    if (!rundotGameApi._mock.pendingRequests) rundotGameApi._mock.pendingRequests = {};
    const requestId = Date.now().toString();
    return new Promise((resolve) => {
      rundotGameApi._mock.pendingRequests[requestId] = { resolve };
      const id = notificationId || `mock-notification-${Date.now()}`;
      if (!rundotGameApi._mock.scheduledNotifications) rundotGameApi._mock.scheduledNotifications = {};
      rundotGameApi._mock.scheduledNotifications[id] = {
        id,
        title,
        body,
        payload,
        seconds
      };
      setTimeout(() => {
        resolve(id);
      }, MOCK_DELAYS.short);
    });
  }
  async setLocalNotificationsEnabled(enabled) {
    const rundotGameApi = this.rundotGameApi;
    if (isWebPlatform()) return true;
    await createMockDelay(MOCK_DELAYS.short);
    rundotGameApi._mock.notificationsEnabled = enabled;
    return enabled;
  }
  async getPermissionStatusAsync() {
    if (isWebPlatform()) return "unsupported";
    await createMockDelay(MOCK_DELAYS.short);
    return this.permissionStatus;
  }
  async requestPermissionAsync() {
    mockLog(TAG$4, `requestPermissionAsync() from ${this.permissionStatus}`);
    if (isWebPlatform()) return {
      outcome: "unsupported",
      status: "unsupported"
    };
    await createMockDelay(MOCK_DELAYS.short);
    if (this.permissionStatus === "granted") return {
      outcome: "already_granted",
      status: "granted"
    };
    if (this.permissionStatus === "blocked") return {
      outcome: "blocked",
      status: "blocked"
    };
    this.permissionStatus = "granted";
    return {
      outcome: "granted",
      status: "granted"
    };
  }
  async getRCSAvailableAsync() {
    mockLog(TAG$4, `getRCSAvailableAsync()`);
    await createMockDelay(MOCK_DELAYS.short);
    return { available: true };
  }
  async scheduleRCSAsync(input) {
    var _input$triggerAt, _input$delaySeconds;
    mockLog(TAG$4, `scheduleRCSAsync title="${input.title}" triggerAt=${(_input$triggerAt = input.triggerAt) !== null && _input$triggerAt !== void 0 ? _input$triggerAt : ""} delaySeconds=${(_input$delaySeconds = input.delaySeconds) !== null && _input$delaySeconds !== void 0 ? _input$delaySeconds : ""}`);
    await createMockDelay(MOCK_DELAYS.short);
    return {
      scheduleId: `mock-rcs-${Date.now()}`,
      status: "pending"
    };
  }
  async requestRCSOptInAsync(input) {
    var _input$rewardCopy;
    mockLog(TAG$4, `requestRCSOptInAsync rewardCopy="${(_input$rewardCopy = input === null || input === void 0 ? void 0 : input.rewardCopy) !== null && _input$rewardCopy !== void 0 ? _input$rewardCopy : ""}"`);
    await createMockDelay(MOCK_DELAYS.short);
    return {
      status: "subscribed",
      newlySubscribed: true
    };
  }
};
function generateId() {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}
var HEX_BYTES = Array.from({ length: 256 }, (_2, i) => (i + 256).toString(16).slice(1));
var CurrencyErrorCode = {
  INSUFFICIENT: "insufficient_currency",
  UNDECLARED: "currency_undeclared",
  PREMIUM: "currency_premium",
  SERVER_GRANT_ONLY: "currency_server_grant_only",
  MAX_BALANCE: "currency_max_balance",
  RATE_LIMITED: "rate_limited",
  INVALID_ARGUMENT: "invalid_argument"
};
var InsufficientCurrencyError = class extends RundotApiError {
  constructor(info, status = 0) {
    super(CurrencyErrorCode.INSUFFICIENT, `Insufficient ${info.currencyId}`, status);
    _defineProperty(this, "currencyId", void 0);
    _defineProperty(this, "deficit", void 0);
    _defineProperty(this, "balance", void 0);
    this.name = "InsufficientCurrencyError";
    this.currencyId = info.currencyId;
    this.deficit = info.deficit;
    this.balance = info.balance;
  }
};
function assertCurrencyRequest(currencyId, amount, idempotencyKey) {
  if (typeof currencyId !== "string" || currencyId.length === 0) throw new RundotApiError(CurrencyErrorCode.INVALID_ARGUMENT, "currencyId must be a non-empty string");
  if (!Number.isSafeInteger(amount) || amount <= 0) throw new RundotApiError(CurrencyErrorCode.INVALID_ARGUMENT, "amount must be a positive integer");
  if (typeof idempotencyKey !== "string" || idempotencyKey.length === 0) throw new RundotApiError(CurrencyErrorCode.INVALID_ARGUMENT, "idempotencyKey must be a non-empty string");
}
var REWARD_KINDS = [
  "calendar",
  "daily",
  "gift",
  "milestones",
  "repeatable"
];
var REWARD_ID_PATTERN = "^[a-z][a-z0-9_]{0,39}$";
var REWARD_ENTRY_ID_PATTERN = "^[A-Za-z0-9_-]{1,128}$";
var RESERVED_MAP_KEYS = [
  "__proto__",
  "constructor",
  "prototype"
];
var RESERVED_REWARD_IDS = ["rewards", ...RESERVED_MAP_KEYS];
var RewardErrorCode = {
  UNAVAILABLE: "rewards_unavailable",
  UNKNOWN: "reward_unknown",
  NOT_READY: "reward_not_ready",
  ALREADY_CLAIMED: "reward_already_claimed",
  FINISHED: "reward_finished",
  DAILY_LIMIT: "reward_daily_limit",
  REQUIRES: "reward_requires",
  REQUIRES_UNAVAILABLE: "reward_requires_unavailable",
  CLOSED: "reward_closed",
  ENTRY_REQUIRED: "reward_entry_required",
  INVALID_ARGUMENT: "invalid_argument",
  UNDECLARED: "currency_undeclared",
  MAX_BALANCE: "currency_max_balance",
  PREMIUM: "currency_premium",
  SERVER_GRANT_ONLY: "currency_server_grant_only",
  RATE_LIMITED: "rate_limited",
  GAME_SESSION_REQUIRED: "game_session_required"
};
var RewardError = class extends RundotApiError {
  constructor(code, message, info = {}, status = 0) {
    var _info$nextClaimAt, _info$currencyId, _info$requires;
    super(code, message, status, void 0, void 0, info.retryAfterMs);
    _defineProperty(this, "nextClaimAt", void 0);
    _defineProperty(this, "currencyId", void 0);
    _defineProperty(this, "requires", void 0);
    this.name = "RewardError";
    this.nextClaimAt = (_info$nextClaimAt = info.nextClaimAt) !== null && _info$nextClaimAt !== void 0 ? _info$nextClaimAt : null;
    this.currencyId = (_info$currencyId = info.currencyId) !== null && _info$currencyId !== void 0 ? _info$currencyId : null;
    this.requires = (_info$requires = info.requires) !== null && _info$requires !== void 0 ? _info$requires : null;
  }
};
var ENTRY_ID_RE = new RegExp(REWARD_ENTRY_ID_PATTERN);
var REWARD_ID_RE = new RegExp(REWARD_ID_PATTERN);
function assertRewardClaimRequest(rewardId, entryId) {
  if (typeof rewardId !== "string" || rewardId.length === 0) throw new RewardError(RewardErrorCode.INVALID_ARGUMENT, "rewardId must be a non-empty string");
  if (!REWARD_ID_RE.test(rewardId)) throw new RewardError(RewardErrorCode.UNKNOWN, `reward "${rewardId}" is not in rundot/rewards.config.json`, {}, 404);
  if (entryId !== void 0 && (typeof entryId !== "string" || !ENTRY_ID_RE.test(entryId))) throw new RewardError(RewardErrorCode.INVALID_ARGUMENT, 'entryId must be 1-128 letters, digits, "_" or "-"');
}
function createRewardsUnavailableError(status = 0) {
  return new RewardError(RewardErrorCode.UNAVAILABLE, "Rewards are not available on this host", {}, status);
}
function readDeviceTimeZone() {
  try {
    const zone = new Intl.DateTimeFormat().resolvedOptions().timeZone;
    return zone.length > 0 ? zone : void 0;
  } catch {
    return;
  }
}
function monotonicNow() {
  if (typeof performance !== "undefined" && typeof performance.now === "function") return performance.now();
  return Date.now();
}
var RpcClient = class RpcClient2 {
  constructor() {
    _defineProperty(this, "pendingCalls", /* @__PURE__ */ new Map());
    _defineProperty(this, "notificationCallbacks", /* @__PURE__ */ new Map());
    _defineProperty(this, "onResponseSub", null);
    _defineProperty(this, "onNotificationSub", null);
    _defineProperty(this, "transport", null);
    _defineProperty(this, "preStartQueue", []);
    _defineProperty(this, "timeoutReporter", null);
    _defineProperty(this, "suspended", false);
  }
  /**
  * Called once for each call that times out, before it rejects. The timeout
  * otherwise only reaches the game's console, so this is how the host learns
  * a call went unanswered.
  */
  setTimeoutReporter(reporter) {
    this.timeoutReporter = reporter;
  }
  /**
  * @internal
  * Pauses or resumes active RPC timeout countdowns. While suspended (e.g.
  * backgrounded tab/WebView or fullscreen ad overlay), wall-clock time does
  * not burn a pending call's timeout budget; on resume every active call gets
  * at least `RESUME_GRACE_MS` to receive replies queued during wake.
  */
  setSuspended(suspended) {
    if (this.suspended === suspended) return;
    const now = monotonicNow();
    this.suspended = suspended;
    if (suspended) {
      for (const pending of this.pendingCalls.values()) {
        const ts = pending.timeoutState;
        if (!ts) continue;
        if (ts.timer !== null) {
          clearTimeout(ts.timer);
          ts.timer = null;
        }
        if (ts.armedAt !== null) {
          const delta = Math.max(0, now - ts.armedAt);
          ts.visibleElapsedMs += delta;
          ts.remainingMs = Math.max(0, ts.remainingMs - delta);
          ts.armedAt = null;
        }
      }
      return;
    }
    for (const pending of this.pendingCalls.values()) {
      const ts = pending.timeoutState;
      if (!ts || ts.timer !== null) continue;
      const delay = Math.max(ts.remainingMs, RpcClient2.RESUME_GRACE_MS);
      this.armPendingTimeout(ts, delay, now);
    }
  }
  start(transport) {
    this.transport = transport;
    this.onResponseSub = transport.onResponse(async (response) => {
      return this.handleRpcResponse(response);
    });
    this.onNotificationSub = transport.onNotification(async (notification) => {
      return this.handleRpcNotification(notification);
    });
    if (this.preStartQueue.length > 0) {
      const queued = this.preStartQueue;
      this.preStartQueue = [];
      for (const entry of queued) if (entry.isNotify || this.pendingCalls.has(entry.request.id)) this.transport.sendRequest(entry.request);
    }
  }
  stop() {
    if (this.onResponseSub) {
      this.onResponseSub.unsubscribe();
      this.onResponseSub = null;
    }
    if (this.onNotificationSub) {
      this.onNotificationSub.unsubscribe();
      this.onNotificationSub = null;
    }
    const stoppedCalls = [...this.pendingCalls.values()];
    this.pendingCalls.clear();
    this.transport = null;
    this.preStartQueue = [];
    for (const pending of stoppedCalls) {
      this.clearPendingTimeout(pending);
      pending.reject(new RundotApiError("CLIENT_STOPPED", `RPC call ${pending.method} aborted: RpcClient stopped`, 0));
    }
  }
  onNotification(id, callback) {
    const typed = callback;
    let subscribers = this.notificationCallbacks.get(id);
    if (!subscribers) {
      subscribers = /* @__PURE__ */ new Set();
      this.notificationCallbacks.set(id, subscribers);
    }
    subscribers.add(typed);
    return { unsubscribe: () => {
      const set = this.notificationCallbacks.get(id);
      if (!set) return;
      set.delete(typed);
      if (set.size === 0) this.notificationCallbacks.delete(id);
    } };
  }
  callT(method, args, timeout = 6e4) {
    return this.call(method, args, timeout);
  }
  async call(method, args, timeout = 6e4, signal) {
    return new Promise((resolve, reject2) => {
      if (signal === null || signal === void 0 ? void 0 : signal.aborted) {
        reject2(signal.reason);
        return;
      }
      const id = generateId();
      const onAbort = () => {
        if (!this.hasPendingCall(id)) return;
        this.removePendingCall(id);
        reject2(signal === null || signal === void 0 ? void 0 : signal.reason);
      };
      signal === null || signal === void 0 || signal.addEventListener("abort", onAbort, { once: true });
      const removeAbortListener = () => {
        signal === null || signal === void 0 || signal.removeEventListener("abort", onAbort);
      };
      const pending = this.addPendingCall(id, method, (value) => {
        removeAbortListener();
        resolve(value);
      }, (error) => {
        removeAbortListener();
        reject2(error);
      });
      const request = {
        type: "rpc-request",
        id,
        method,
        args
      };
      if (this.transport) this.transport.sendRequest(request);
      else this.enqueuePreStart({
        request,
        isNotify: false
      });
      if (timeout > 0) {
        const wallStartAt = Date.now();
        const monoStartAt = monotonicNow();
        const timeoutState = {
          method,
          timeoutMs: timeout,
          remainingMs: timeout,
          armedAt: null,
          visibleElapsedMs: 0,
          wallStartAt,
          timer: null,
          onTimeout: (visibleElapsedMs) => {
            if (this.hasPendingCall(id)) {
              this.removePendingCall(id);
              removeAbortListener();
              const elapsed = Math.max(0, Date.now() - wallStartAt);
              const roundedVisibleElapsedMs = Math.round(visibleElapsedMs);
              console.error(`[RpcClient] TIMEOUT: ${method} after ${elapsed}ms (visible: ${roundedVisibleElapsedMs}ms, limit: ${timeout}ms)`, {
                method,
                id,
                args: this.safeStringifyArgs(args).substring(0, 500),
                timeout,
                elapsed,
                visibleElapsedMs: roundedVisibleElapsedMs,
                timestamp: (/* @__PURE__ */ new Date()).toISOString()
              });
              try {
                var _this$timeoutReporter;
                (_this$timeoutReporter = this.timeoutReporter) === null || _this$timeoutReporter === void 0 || _this$timeoutReporter.call(this, {
                  method,
                  elapsedMs: elapsed,
                  visibleElapsedMs: roundedVisibleElapsedMs,
                  timeoutMs: timeout
                });
              } catch {
              }
              reject2(new RundotApiError("TIMEOUT", `RPC call ${method} timed out after ${elapsed}ms`, 0));
            }
          }
        };
        pending.timeoutState = timeoutState;
        if (!this.suspended) this.armPendingTimeout(timeoutState, timeout, monoStartAt);
      }
    });
  }
  /**
  * Send a fire-and-forget RPC request.
  *
  * Unlike `call()`, `notify()`:
  *   - does NOT register a pending call,
  *   - does NOT arm a timeout,
  *   - does NOT await or surface the host's response.
  *
  * Use this for telemetry / cleanup RPCs where the caller does not care about
  * the result and does not want spurious timeout errors when the iframe is
  * throttled (e.g. backgrounded tab) or the host's response is otherwise
  * late. Host-side errors are NOT surfaced to the caller.
  *
  * The wire format is identical to `call()` (an `rpc-request` with a
  * generated id), so any late response from the host is harmlessly dropped
  * by `handleRpcResponse` — there is no entry in `pendingCalls` to match.
  */
  notify(method, args) {
    const request = {
      type: "rpc-request",
      id: generateId(),
      method,
      args
    };
    if (this.transport) this.transport.sendRequest(request);
    else this.enqueuePreStart({
      request,
      isNotify: true
    });
  }
  enqueuePreStart(entry) {
    if (this.preStartQueue.length >= RpcClient2.MAX_PRE_START_QUEUE) {
      const evicted = this.preStartQueue.shift();
      if (evicted && !evicted.isNotify) {
        const pending = this.getPendingCall(evicted.request.id);
        if (pending) {
          this.removePendingCall(evicted.request.id);
          pending.reject(new RundotApiError("QUEUE_OVERFLOW", `RPC call ${evicted.request.method} evicted: pre-start queue exceeded ${RpcClient2.MAX_PRE_START_QUEUE} entries`, 0));
        }
      }
    }
    this.preStartQueue.push(entry);
  }
  hasPendingCall(id) {
    return this.pendingCalls.has(id);
  }
  safeStringifyArgs(args) {
    if (args === void 0) return "undefined";
    if (args === null) return "null";
    try {
      const serialized = JSON.stringify(args);
      if (serialized === void 0) return "undefined";
      return serialized;
    } catch (error) {
      return `[unserializable args: ${String(error)}]`;
    }
  }
  armPendingTimeout(ts, delayMs, now) {
    ts.armedAt = now;
    const expectedMonoFireAt = now + delayMs;
    const expectedWallFireAt = Date.now() + delayMs;
    ts.timer = setTimeout(() => {
      ts.timer = null;
      const firedAt = monotonicNow();
      const delta = ts.armedAt !== null ? Math.max(0, firedAt - ts.armedAt) : 0;
      const monoOverrun = firedAt - expectedMonoFireAt;
      const wallOverrun = Date.now() - expectedWallFireAt;
      ts.armedAt = null;
      if (!ts.lateFireGraceGranted && (monoOverrun > RpcClient2.LATE_FIRE_THRESHOLD_MS || wallOverrun > RpcClient2.LATE_FIRE_THRESHOLD_MS)) {
        ts.lateFireGraceGranted = true;
        ts.visibleElapsedMs += Math.min(delta, delayMs);
        ts.remainingMs = 0;
        if (!this.suspended) this.armPendingTimeout(ts, RpcClient2.RESUME_GRACE_MS, firedAt);
        return;
      }
      ts.visibleElapsedMs += delta;
      ts.remainingMs = 0;
      ts.onTimeout(ts.visibleElapsedMs);
    }, delayMs);
  }
  clearPendingTimeout(pending) {
    const ts = pending === null || pending === void 0 ? void 0 : pending.timeoutState;
    if (!ts) return;
    if (ts.timer !== null) {
      clearTimeout(ts.timer);
      ts.timer = null;
    }
    ts.armedAt = null;
  }
  addPendingCall(id, method, resolve, reject2) {
    const pending = {
      id,
      method,
      resolve,
      reject: reject2
    };
    this.pendingCalls.set(id, pending);
    return pending;
  }
  removePendingCall(id) {
    const existing = this.pendingCalls.get(id);
    if (existing) {
      this.clearPendingTimeout(existing);
      this.pendingCalls.delete(id);
    }
  }
  getPendingCall(id) {
    return this.pendingCalls.get(id);
  }
  handleRpcResponse(response) {
    const pending = this.getPendingCall(response.id);
    if (!pending) return false;
    this.removePendingCall(response.id);
    if (response.error) {
      const { message, code, detail, errorDetail, retryAfterMs, currencyShortfall, rewardRefusal } = response.error;
      if (code === "RATE_LIMITED") {
        pending.reject(new RateLimitedError(retryAfterMs !== null && retryAfterMs !== void 0 ? retryAfterMs : 1e3, message));
        return true;
      }
      if (code === CurrencyErrorCode.INSUFFICIENT && currencyShortfall) {
        pending.reject(new InsufficientCurrencyError(currencyShortfall));
        return true;
      }
      if (rewardRefusal) {
        pending.reject(new RewardError(code !== null && code !== void 0 ? code : "UNKNOWN", message, rewardRefusal));
        return true;
      }
      pending.reject(new RundotApiError(code !== null && code !== void 0 ? code : "UNKNOWN", message, 0, detail, errorDetail, retryAfterMs));
      return true;
    }
    pending.resolve(response.result);
    return true;
  }
  handleRpcNotification(notification) {
    const subscribers = this.notificationCallbacks.get(notification.id);
    if (!subscribers) return;
    for (const callback of [...subscribers]) callback(notification.payload);
  }
};
_defineProperty(RpcClient, "MAX_PRE_START_QUEUE", 100);
_defineProperty(RpcClient, "RESUME_GRACE_MS", 2e3);
_defineProperty(RpcClient, "LATE_FIRE_THRESHOLD_MS", 1e3);
var STORAGE_PREFIX = "rundot_sdk_deprecation_note_";
function defaultGetLastNotedDay(key) {
  try {
    if (typeof localStorage === "undefined") return null;
    return localStorage.getItem(`${STORAGE_PREFIX}${key}`);
  } catch {
    return null;
  }
}
function defaultSetLastNotedDay(key, day) {
  try {
    if (typeof localStorage === "undefined") return;
    localStorage.setItem(`${STORAGE_PREFIX}${key}`, day);
  } catch {
  }
}
function defaultToday() {
  return (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
}
function noteDeprecationOncePerUtcDay(key, message, eventName, deps = {}) {
  var _deps$today, _deps$getLastNotedDay, _deps$setLastNotedDay, _deps$warn, _deps$recordEvent;
  const today = (_deps$today = deps.today) !== null && _deps$today !== void 0 ? _deps$today : defaultToday;
  const getLastNotedDay = (_deps$getLastNotedDay = deps.getLastNotedDay) !== null && _deps$getLastNotedDay !== void 0 ? _deps$getLastNotedDay : defaultGetLastNotedDay;
  const setLastNotedDay = (_deps$setLastNotedDay = deps.setLastNotedDay) !== null && _deps$setLastNotedDay !== void 0 ? _deps$setLastNotedDay : defaultSetLastNotedDay;
  const warn = (_deps$warn = deps.warn) !== null && _deps$warn !== void 0 ? _deps$warn : ((m2) => console.warn(m2));
  const day = today();
  if (getLastNotedDay(key) === day) return;
  setLastNotedDay(key, day);
  warn(message);
  (_deps$recordEvent = deps.recordEvent) === null || _deps$recordEvent === void 0 || _deps$recordEvent.call(deps, eventName);
}
var RpcNotificationsApi = class {
  constructor(rpcClient, options = {}) {
    _defineProperty(this, "rpcClient", void 0);
    _defineProperty(this, "options", void 0);
    this.rpcClient = rpcClient;
    this.options = options;
  }
  async submitMessageAsync(input) {
    return await this.rpcClient.call("H5_MESSAGING_SUBMIT_MESSAGE", input);
  }
  async scheduleAsync(title, body, seconds, notificationId, options) {
    noteDeprecationOncePerUtcDay("schedule_async", 'scheduleAsync is deprecated; use submitMessageAsync({ channels: ["local"], ... }) instead.', "sdk_deprecated_schedule_async", this.deprecationDeps());
    const { priority = 50, groupId, payload } = options || {};
    const local = (await this.submitMessageAsync({
      channels: ["local"],
      title,
      body,
      delaySeconds: seconds,
      notificationId,
      priority,
      groupId,
      payload
    })).results.find((r2) => r2.channel === "local");
    if ((local === null || local === void 0 ? void 0 : local.status) === "scheduled" && local.id) return local.id;
    return null;
  }
  async cancelNotification(id) {
    var _ref, _result$cancelled;
    const result = await this.rpcClient.call("H5_CANCEL_LOCAL_NOTIFICATION", { id });
    return (_ref = (_result$cancelled = result.cancelled) !== null && _result$cancelled !== void 0 ? _result$cancelled : result.canceled) !== null && _ref !== void 0 ? _ref : false;
  }
  async getAllScheduledLocalNotifications() {
    return (await this.rpcClient.call("H5_GET_ALL_SCHEDULED_LOCAL_NOTIFICATIONS", {})).notifications.map((notif) => {
      return {
        id: notif.identifier,
        title: notif.content.title,
        body: notif.content.body,
        payload: notif.content.data,
        trigger: notif.trigger
      };
    });
  }
  async isLocalNotificationsEnabled() {
    return (await this.rpcClient.call("H5_IS_LOCAL_NOTIFICATIONS_ENABLED", {})).enabled;
  }
  async setLocalNotificationsEnabled(enabled) {
    return (await this.rpcClient.call("H5_SET_LOCAL_NOTIFICATIONS_ENABLED", { enabled })).enabled;
  }
  async getPermissionStatusAsync() {
    try {
      return (await this.rpcClient.call("H5_GET_NOTIFICATION_PERMISSION_STATUS", {})).status;
    } catch (error) {
      if (isUnsupportedMessageError(error)) return "unknown";
      throw error;
    }
  }
  async requestPermissionAsync() {
    try {
      return await this.rpcClient.call("H5_REQUEST_NOTIFICATION_PERMISSION", {});
    } catch (error) {
      if (isUnsupportedMessageError(error)) return {
        outcome: "unknown",
        status: "unknown"
      };
      throw error;
    }
  }
  async getRCSAvailableAsync() {
    return await this.rpcClient.call("H5_MESSAGING_GET_RCS_AVAILABLE", {});
  }
  async scheduleRCSAsync(input) {
    noteDeprecationOncePerUtcDay("schedule_rcs_async", 'scheduleRCSAsync is deprecated; use submitMessageAsync({ channels: ["rcs"], ... }) instead.', "sdk_deprecated_schedule_rcs", this.deprecationDeps());
    const result = await this.submitMessageAsync({
      channels: ["rcs"],
      title: input.title,
      body: input.body,
      ctaUrl: input.ctaUrl,
      continuationParams: input.continuationParams,
      image: input.image,
      triggerAt: input.triggerAt,
      delaySeconds: input.delaySeconds
    });
    const rcs = result.results.find((r2) => r2.channel === "rcs");
    if ((rcs === null || rcs === void 0 ? void 0 : rcs.status) === "scheduled" && rcs.id) return {
      scheduleId: rcs.id,
      status: "pending"
    };
    if ((rcs === null || rcs === void 0 ? void 0 : rcs.status) === "skipped") return {
      scheduleId: result.messageId,
      status: "skipped",
      ...rcs.reason !== void 0 ? { reason: rcs.reason } : {}
    };
    return {
      scheduleId: result.messageId,
      status: "failed"
    };
  }
  async requestRCSOptInAsync(input) {
    return await this.rpcClient.call("H5_MESSAGING_REQUEST_RCS_OPT_IN", input !== null && input !== void 0 ? input : {});
  }
  deprecationDeps() {
    return {
      today: this.options.today,
      getLastNotedDay: this.options.getLastNotedDay,
      setLastNotedDay: this.options.setLastNotedDay,
      warn: this.options.warn,
      recordEvent: this.options.recordDeprecationEvent
    };
  }
};
function initializeLocalNotifications(rundotGameApi, host) {
  rundotGameApi.notifications = host.notifications;
}
var MockPopupsApi = class {
  constructor(override) {
    _defineProperty(this, "overlay", void 0);
    this.overlay = override;
  }
  async showToast(message, options) {
    options === null || options === void 0 || options.variant;
    options === null || options === void 0 || options.duration;
    const action = options === null || options === void 0 ? void 0 : options.action;
    if (action) {
      if (window.confirm(`${message}

[${action.label}] or [Cancel]`)) return true;
    }
    return false;
  }
  async showLikeDialog() {
    return {
      shown: true,
      dismissed: false,
      liked: true
    };
  }
  async canShowLikeDialog() {
    return { available: true };
  }
  async showCommentsPanel() {
    return {
      shown: true,
      dismissed: true
    };
  }
  async canShowCommentsPanel() {
    return { available: true };
  }
  async getLikeState() {
    return {
      isLiked: false,
      likesCount: 0
    };
  }
};
var MAX_KEY_BYTES = 256;
var MAX_VALUE_BYTES = 1e6;
var MAX_BATCH_ITEMS = 400;
var MAX_MULTI_GET_KEYS = 100;
var METADATA_PREFIX = "__";
var LEGACY_METADATA_FIELDS = /* @__PURE__ */ new Set(["lastUpdated"]);
function validateStorageKey(key) {
  if (typeof key !== "string" || key.length === 0) throw new RundotApiError("INVALID_ARGUMENT", "Key must be a non-empty string", 400);
  if (utf8ByteLength(key) > MAX_KEY_BYTES) throw new RundotApiError("INVALID_ARGUMENT", `Key exceeds maximum size of ${MAX_KEY_BYTES} bytes`, 400);
  if (key.includes(".")) throw new RundotApiError("INVALID_ARGUMENT", 'Key must not contain "."', 400);
  if (key.startsWith(METADATA_PREFIX)) throw new RundotApiError("INVALID_ARGUMENT", `Key must not start with "${METADATA_PREFIX}"`, 400);
  if (LEGACY_METADATA_FIELDS.has(key)) throw new RundotApiError("INVALID_ARGUMENT", `Key "${key}" is reserved`, 400);
}
function validateStorageValue(value) {
  if (typeof value !== "string") throw new RundotApiError("INVALID_ARGUMENT", "Value must be a string", 400);
  const byteLength = utf8ByteLength(value);
  if (byteLength > MAX_VALUE_BYTES) throw new RundotApiError("PAYLOAD_TOO_LARGE", `Value of ${byteLength} bytes exceeds maximum size of ${MAX_VALUE_BYTES} bytes`, 413);
}
function validateStorageBatchSize(itemCount) {
  if (itemCount > MAX_BATCH_ITEMS) throw new RundotApiError("INVALID_ARGUMENT", `Batch exceeds maximum item count of ${MAX_BATCH_ITEMS}`, 400);
}
function validateStorageMultiGetSize(keyCount) {
  if (keyCount > MAX_MULTI_GET_KEYS) throw new RundotApiError("INVALID_ARGUMENT", `Multi-get exceeds maximum key count of ${MAX_MULTI_GET_KEYS}`, 400);
}
var ValidatingStorageApi = class {
  constructor(delegate) {
    this.delegate = delegate;
  }
  key(index) {
    return this.delegate.key(index);
  }
  clear() {
    return this.delegate.clear();
  }
  length() {
    return this.delegate.length();
  }
  getAllItems() {
    return this.delegate.getAllItems();
  }
  getAllData() {
    return this.delegate.getAllData();
  }
  getItem(key) {
    return this.delegate.getItem(key);
  }
  async setItem(key, item) {
    validateStorageKey(key);
    validateStorageValue(item);
    return this.delegate.setItem(key, item);
  }
  async removeItem(key) {
    validateStorageKey(key);
    return this.delegate.removeItem(key);
  }
  async setMultipleItems(items) {
    validateStorageBatchSize(items.length);
    for (const { key, value } of items) {
      validateStorageKey(key);
      validateStorageValue(value);
    }
    return this.delegate.setMultipleItems(items);
  }
  async removeMultipleItems(keys) {
    validateStorageBatchSize(keys.length);
    for (const key of keys) validateStorageKey(key);
    return this.delegate.removeMultipleItems(keys);
  }
  async compareAndSwap(key, expectedValue, nextValue) {
    validateStorageKey(key);
    if (expectedValue !== null) validateStorageValue(expectedValue);
    if (nextValue !== null) validateStorageValue(nextValue);
    return this.delegate.compareAndSwap(key, expectedValue, nextValue);
  }
  async getMultipleItems(keys) {
    validateStorageMultiGetSize(keys.length);
    for (const key of keys) validateStorageKey(key);
    return this.delegate.getMultipleItems(keys);
  }
};
var STORAGE_PREFIXES = {
  deviceCache: "rundotGame:deviceCache",
  appStorage: "rundotGame:appStorage",
  ownerStorage: "rundotGame:ownerStorage"
};
function createMockStorageApi(storageType, appUrl, store) {
  const appIdentifier = appUrl ? generateAppIdentifier(appUrl) : null;
  let prefix = STORAGE_PREFIXES[storageType];
  let syncDelay = 0;
  switch (storageType) {
    case "deviceCache":
      syncDelay = 0;
      break;
    case "appStorage":
    case "ownerStorage":
      syncDelay = 100;
      break;
    default:
      throw new Error(`Unknown storage type: ${storageType}`);
  }
  prefix = !appIdentifier ? `${prefix}:` : `${prefix}:${appIdentifier}:`;
  const api2 = new MockStorageApi(prefix, syncDelay, store);
  return storageType === "deviceCache" ? api2 : new ValidatingStorageApi(api2);
}
var MockStorageApi = class {
  constructor(prefix, syncDelay, store) {
    _defineProperty(this, "prefix", void 0);
    _defineProperty(this, "syncDelay", void 0);
    _defineProperty(this, "orderStorageKey", void 0);
    _defineProperty(this, "backingStore", void 0);
    this.prefix = prefix;
    this.syncDelay = syncDelay;
    this.orderStorageKey = `${prefix}__order__`;
    this.backingStore = store;
  }
  get store() {
    var _this$backingStore;
    return (_this$backingStore = this.backingStore) !== null && _this$backingStore !== void 0 ? _this$backingStore : localStorage;
  }
  async clear() {
    const keysToRemove = [];
    const fullLength = this.store.length;
    for (let i = 0; i < fullLength; i++) {
      const fullKey = this.store.key(i);
      if (!fullKey || fullKey === this.orderStorageKey) continue;
      if (fullKey.startsWith(this.prefix)) keysToRemove.push(fullKey);
    }
    for (const key of keysToRemove) this.store.removeItem(key);
    this.clearOrder();
    await this.simulateSyncDelay();
  }
  async getAllItems() {
    const items = new Array();
    const orderedKeys = this.keys();
    for (const key of orderedKeys) if (this.store.getItem(this.buildKey(key)) !== null) items.push(key);
    else this.removeFromOrder(key);
    return items;
  }
  async getAllData() {
    const result = {};
    const orderedKeys = this.keys();
    for (const key of orderedKeys) {
      const value = this.store.getItem(this.buildKey(key));
      if (value !== null) result[key] = value;
      else this.removeFromOrder(key);
    }
    return result;
  }
  async getItem(key) {
    const fullKey = this.buildKey(key);
    await this.simulateSyncDelay();
    return this.store.getItem(fullKey);
  }
  async key(index) {
    const keys = this.keys();
    if (index < 0 || index >= keys.length) return null;
    await this.simulateSyncDelay();
    return keys[index];
  }
  async length() {
    return this.keys().length;
  }
  async removeItem(key) {
    const fullKey = this.buildKey(key);
    await this.simulateSyncDelay();
    this.store.removeItem(fullKey);
    this.removeFromOrder(key);
  }
  async setItem(key, item) {
    const fullKey = this.buildKey(key);
    await this.simulateSyncDelay();
    this.store.setItem(fullKey, item);
    this.upsertOrder(key);
  }
  async setMultipleItems(entries) {
    for (const entry of entries) {
      const fullKey = this.buildKey(entry.key);
      this.store.setItem(fullKey, entry.value);
    }
    await this.simulateSyncDelay();
    this.bulkUpsertOrder(entries.map((entry) => entry.key));
  }
  async removeMultipleItems(keys) {
    for (const key of keys) {
      const fullKey = this.buildKey(key);
      this.store.removeItem(fullKey);
    }
    await this.simulateSyncDelay();
    this.bulkRemoveFromOrder(keys);
  }
  async compareAndSwap(key, expectedValue, nextValue) {
    const fullKey = this.buildKey(key);
    await this.simulateSyncDelay();
    const currentValue = this.store.getItem(fullKey);
    if (currentValue !== expectedValue) return {
      swapped: false,
      currentValue
    };
    if (nextValue === null) {
      this.store.removeItem(fullKey);
      this.removeFromOrder(key);
    } else {
      this.store.setItem(fullKey, nextValue);
      this.upsertOrder(key);
    }
    return { swapped: true };
  }
  async getMultipleItems(keys) {
    const result = {};
    for (const key of this.dedupeKeys(keys)) {
      const value = this.store.getItem(this.buildKey(key));
      if (value !== null) result[key] = value;
    }
    return result;
  }
  buildKey(key) {
    return `${this.prefix}${key}`;
  }
  extractKey(fullKey) {
    const prefix = this.prefix;
    return fullKey.substring(prefix.length);
  }
  keys() {
    return [...this.readOrder()];
  }
  async simulateSyncDelay() {
    const syncDelay = this.syncDelay;
    if (syncDelay > 0) await new Promise((resolve) => setTimeout(resolve, syncDelay));
  }
  readOrder() {
    const raw = this.store.getItem(this.orderStorageKey);
    if (!raw) return this.rebuildOrderFromStorage();
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return this.normalizeOrder(parsed);
    } catch {
    }
    return this.rebuildOrderFromStorage();
  }
  normalizeOrder(order) {
    const seen = /* @__PURE__ */ new Set();
    const normalized = [];
    let changed = false;
    for (const entry of order) {
      if (typeof entry !== "string") {
        changed = true;
        continue;
      }
      if (seen.has(entry)) {
        changed = true;
        continue;
      }
      const fullKey = this.buildKey(entry);
      if (this.store.getItem(fullKey) === null) {
        changed = true;
        continue;
      }
      seen.add(entry);
      normalized.push(entry);
    }
    if (changed) this.writeOrder(normalized);
    return normalized;
  }
  rebuildOrderFromStorage() {
    const keys = [];
    const total = this.store.length;
    for (let i = 0; i < total; i++) {
      const fullKey = this.store.key(i);
      if (!fullKey) continue;
      if (fullKey === this.orderStorageKey) continue;
      if (fullKey.startsWith(this.prefix)) keys.push(this.extractKey(fullKey));
    }
    this.writeOrder(keys);
    return keys;
  }
  upsertOrder(key) {
    const order = this.readOrder();
    const index = order.indexOf(key);
    if (index !== -1) order.splice(index, 1);
    order.push(key);
    this.writeOrder(order);
  }
  bulkUpsertOrder(keys) {
    const dedupedKeys = this.dedupeKeys(keys);
    if (dedupedKeys.length === 0) return;
    const order = this.readOrder();
    const keysSet = new Set(dedupedKeys);
    const filtered = order.filter((entry) => !keysSet.has(entry));
    for (const key of dedupedKeys) filtered.push(key);
    this.writeOrder(filtered);
  }
  removeFromOrder(key) {
    const order = this.readOrder();
    const index = order.indexOf(key);
    if (index !== -1) {
      order.splice(index, 1);
      this.writeOrder(order);
    }
  }
  bulkRemoveFromOrder(keys) {
    const dedupedKeys = this.dedupeKeys(keys);
    if (dedupedKeys.length === 0) return;
    const order = this.readOrder();
    const keysSet = new Set(dedupedKeys);
    const filtered = order.filter((entry) => !keysSet.has(entry));
    if (filtered.length !== order.length) this.writeOrder(filtered);
  }
  writeOrder(order) {
    if (order.length === 0) {
      this.store.removeItem(this.orderStorageKey);
      return;
    }
    this.store.setItem(this.orderStorageKey, JSON.stringify(order));
  }
  clearOrder() {
    this.store.removeItem(this.orderStorageKey);
  }
  dedupeKeys(keys) {
    const result = [];
    const seen = /* @__PURE__ */ new Set();
    for (const key of keys) {
      if (typeof key !== "string") continue;
      if (seen.has(key)) continue;
      seen.add(key);
      result.push(key);
    }
    return result;
  }
};
function generateAppIdentifier(appUrl) {
  if (!appUrl) appUrl = "";
  const normalizedId = normalizeAppIdentifier(appUrl);
  let hash = 0;
  for (let i = 0; i < normalizedId.length; i++) {
    const char = normalizedId.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  return Math.abs(hash).toString(16);
}
function normalizeAppIdentifier(input) {
  if (input.startsWith("http")) try {
    const url = new URL(input);
    const pathParts = url.pathname.split("/");
    const h5Index = pathParts.findIndex((part) => part === "H5");
    if (h5Index !== -1 && h5Index < pathParts.length - 1) return pathParts[h5Index + 1];
    return url.hostname;
  } catch (error) {
    console.error(`[RUN:mock] Error parsing URL: ${error}`, { input });
    return input;
  }
  if (input.includes("/H5/")) try {
    const pathParts = input.split("/");
    const h5Index = pathParts.findIndex((part) => part === "H5");
    if (h5Index !== -1 && h5Index < pathParts.length - 1) return pathParts[h5Index + 1];
  } catch (error) {
    console.error(`[RUN:mock] Error parsing path-based URL: ${error}`, { input });
  }
  return input;
}
function isPacificDaylightTime(date) {
  const year = date.getFullYear();
  const daysUntilSundayInMarch = (7 - new Date(year, 2, 8).getDay()) % 7;
  const dstStart = new Date(year, 2, 8 + daysUntilSundayInMarch);
  dstStart.setHours(2, 0, 0, 0);
  const daysUntilSundayInNov = (7 - new Date(year, 10, 1).getDay()) % 7;
  const dstEnd = new Date(year, 10, 1 + daysUntilSundayInNov);
  dstEnd.setHours(2, 0, 0, 0);
  return date >= dstStart && date < dstEnd;
}
var MockTimeApi = class {
  constructor(rundotGameApi) {
    _defineProperty(this, "rundotGameApi", void 0);
    this.rundotGameApi = rundotGameApi;
  }
  formatNumber(value, options) {
    const locale = this.rundotGameApi.getLocale();
    const numberOptions = {
      style: (options === null || options === void 0 ? void 0 : options.style) || "decimal",
      minimumFractionDigits: (options === null || options === void 0 ? void 0 : options.minimumFractionDigits) || 0,
      maximumFractionDigits: (options === null || options === void 0 ? void 0 : options.maximumFractionDigits) || 2,
      ...options
    };
    return value.toLocaleString(locale, numberOptions);
  }
  formatTime(timestamp, options) {
    const locale = this.rundotGameApi.getLocale();
    const date = new Date(timestamp);
    const dateTimeOptions = {
      dateStyle: options.dateStyle || "medium",
      timeStyle: options.timeStyle || "medium",
      hour12: options.hour12 !== void 0 ? options.hour12 : true,
      ...options
    };
    return date.toLocaleString(locale, dateTimeOptions);
  }
  async getFutureTimeAsync(options) {
    const timeInfo = await this.requestTimeAsync();
    const serverTime = new Date(timeInfo.serverTime);
    const result = new Date(serverTime);
    if (options === null || options === void 0 ? void 0 : options.days) result.setDate(result.getDate() + options.days);
    if (options === null || options === void 0 ? void 0 : options.hours) result.setHours(result.getHours() + options.hours);
    if (options === null || options === void 0 ? void 0 : options.minutes) result.setMinutes(result.getMinutes() + options.minutes);
    if (options === null || options === void 0 ? void 0 : options.timeOfDay) {
      const { hour = 0, minute = 0, second = 0 } = options.timeOfDay;
      timeInfo.timezoneOffset || (/* @__PURE__ */ new Date()).getTimezoneOffset();
      const localHour = hour;
      result.setHours(localHour, minute, second, 0);
    }
    if (options === null || options === void 0 ? void 0 : options.timezone) switch (options === null || options === void 0 ? void 0 : options.timezone.toUpperCase()) {
      case "PT":
      case "PST":
      case "PDT": {
        const ptOffset = isPacificDaylightTime(result) ? -7 : -8;
        result.getUTCDate();
        result.getUTCMonth();
        result.getUTCFullYear();
        result.setUTCHours(0, 0, 0, 0);
        const { hour = 0, minute = 0, second = 0 } = options.timeOfDay || {};
        const utcHour = (hour - ptOffset) % 24;
        result.setUTCHours(utcHour, minute, second, 0);
        break;
      }
      default:
        console.warn(`[RUN:mock] Timezone ${options.timezone} not supported, using local time`);
    }
    return result.getTime();
  }
  async requestTimeAsync() {
    var _rundotGameApi$_mock$;
    await createMockDelay(MOCK_DELAYS.short);
    const rundotGameApi = this.rundotGameApi;
    const mockOffset = rundotGameApi._mock.serverTimeOffset || 2500;
    const mockServerTime = Date.now() + mockOffset;
    const timezoneOffset = (/* @__PURE__ */ new Date()).getTimezoneOffset();
    const localTime = mockServerTime - timezoneOffset * 6e4;
    return {
      serverTime: mockServerTime,
      localTime,
      timezoneOffset,
      formattedTime: new Date(localTime).toISOString(),
      locale: ((_rundotGameApi$_mock$ = rundotGameApi._mock.user) === null || _rundotGameApi$_mock$ === void 0 ? void 0 : _rundotGameApi$_mock$.locale) || "en-US"
    };
  }
};
var SDK_VERSION = "5.50.0";
var BalanceListeners = class {
  constructor() {
    _defineProperty(this, "listeners", /* @__PURE__ */ new Set());
  }
  add(listener) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }
  emit(balance) {
    for (const listener of [...this.listeners]) try {
      listener({ ...balance });
    } catch (error) {
      console.warn("[RUN] currency onBalanceChanged listener threw", error);
    }
  }
};
var SHORT_BALANCE_CODES = /* @__PURE__ */ new Set(["insufficient-quantity", "not-found"]);
function isShortBalanceError(error) {
  return error instanceof RundotApiError && SHORT_BALANCE_CODES.has(error.code);
}
async function readBalanceOrNull(entitlements, currencyId) {
  try {
    return await entitlements.getQuantity(currencyId);
  } catch {
    return null;
  }
}
async function buildInsufficientError(entitlements, currencyId, amount, status) {
  const balance = await readBalanceOrNull(entitlements, currencyId);
  return new InsufficientCurrencyError({
    currencyId,
    deficit: balance === null ? null : Math.max(amount - balance, 0),
    balance
  }, status);
}
async function readCurrencyBalance(entitlements, currencyId) {
  const quantity = await entitlements.getQuantity(currencyId);
  return Math.max(quantity, 0);
}
async function spendCurrencyEntitlement(entitlements, currencyId, amount, idempotencyKey) {
  assertCurrencyRequest(currencyId, amount, idempotencyKey);
  try {
    return {
      currencyId,
      balance: (await entitlements.consumeEntitlement(currencyId, amount, void 0, void 0, idempotencyKey)).quantity
    };
  } catch (error) {
    if (!isShortBalanceError(error)) throw error;
    const status = error.status;
    throw await buildInsufficientError(entitlements, currencyId, amount, status);
  }
}
var TAG$3 = "Mock Stats";
var MockStatsApi = class {
  constructor() {
    _defineProperty(this, "values", /* @__PURE__ */ new Map());
  }
  async submit(statId, value) {
    if (typeof statId !== "string" || statId.trim().length === 0) throw new Error("statId is required");
    if (typeof value !== "number" || !Number.isFinite(value)) throw new Error("value must be a valid number");
    if (value > Number.MAX_SAFE_INTEGER || value < Number.MIN_SAFE_INTEGER) throw new Error("Stat value is invalid");
    mockLog(TAG$3, `submit ${statId}=${value}`);
    this.values.set(statId, value);
    return { grants: [] };
  }
  async getValue(statId) {
    var _this$values$get;
    return this.values.has(statId) ? (_this$values$get = this.values.get(statId)) !== null && _this$values$get !== void 0 ? _this$values$get : null : null;
  }
  async getAllValues() {
    const out = {};
    for (const [statId, value] of this.values) Object.defineProperty(out, statId, {
      value,
      enumerable: true,
      writable: true,
      configurable: true
    });
    return out;
  }
};
var TAG$2 = "Mock Collectibles";
var MockCollectiblesApi = class {
  constructor() {
    _defineProperty(this, "cards", [{
      cardId: "curse_of_marble_ep1_intro",
      storyId: "curse_of_marble",
      episodeId: "ep1",
      type: "free",
      rarity: "common",
      title: "The Beginning",
      description: "Marble's first day at the academy.",
      artPath: "Cards/curse_of_marble/ep1_intro.png",
      thumbPath: "Cards/curse_of_marble/ep1_intro_thumb.png"
    }, {
      cardId: "curse_of_marble_vip",
      storyId: "curse_of_marble",
      type: "vip",
      rarity: "legendary",
      title: "Marble Ascended",
      description: "Only for dedicated viewers.",
      artPath: "Cards/curse_of_marble/vip.png",
      thumbPath: "Cards/curse_of_marble/vip_thumb.png"
    }]);
  }
  async listCards() {
    mockLog(TAG$2, `listCards (${this.cards.length} cards)`);
    return [...this.cards];
  }
  async claimVipCard(seriesId, cardId) {
    mockLog(TAG$2, `claimVipCard series=${seriesId} card=${cardId}`);
    return {
      granted: true,
      cardId
    };
  }
};
var MockPreloaderApi = class {
  async showLoadScreen() {
  }
  async hideLoadScreen() {
  }
  async setLoaderText(text) {
  }
  async setLoaderProgress(progress) {
  }
};
var STRICT_PROFANITY_POLICY = Object.freeze({
  allLanguages: true,
  allowObfuscatedMatch: true,
  wordBoundaries: true,
  fuzzyToleranceLevel: 0.6
});
var LENIENT_PROFANITY_POLICY = Object.freeze({
  languages: ["english"],
  allowObfuscatedMatch: false,
  wordBoundaries: true,
  fuzzyToleranceLevel: 1.1,
  ignoreWords: [
    "sexy",
    "suck",
    "butt",
    "bastard"
  ]
});
var glinModulePromise = null;
function loadGlin() {
  if (!glinModulePromise) glinModulePromise = Promise.resolve().then(() => (init_dist_DxOnYUkS(), dist_DxOnYUkS_exports));
  return glinModulePromise;
}
var GLIN_OBFUSCATION_WARN = "[Glin-Profanity] Obfuscated match enabled \u2192 wordBoundaries will be ignored internally.";
function withGlinWarnSuppressed(fn) {
  const originalWarn = console.warn;
  console.warn = (...args) => {
    if (args[0] === GLIN_OBFUSCATION_WARN) return;
    originalWarn.apply(console, args);
  };
  try {
    return fn();
  } finally {
    console.warn = originalWarn;
  }
}
async function checkText(text, options) {
  try {
    var _policy$ignoreWords, _options$customWords;
    const { checkProfanity: checkProfanity2 } = await loadGlin();
    const policy = (options === null || options === void 0 ? void 0 : options.policy) === "lenient" ? LENIENT_PROFANITY_POLICY : STRICT_PROFANITY_POLICY;
    const result = withGlinWarnSuppressed(() => checkProfanity2(text, {
      allLanguages: policy.allLanguages,
      languages: policy.languages,
      allowObfuscatedMatch: policy.allowObfuscatedMatch,
      wordBoundaries: policy.wordBoundaries,
      fuzzyToleranceLevel: policy.fuzzyToleranceLevel,
      customWords: options === null || options === void 0 ? void 0 : options.customWords
    }));
    const matched = result.containsProfanity ? result.profaneWords : [];
    const ignore = new Set(((_policy$ignoreWords = policy.ignoreWords) !== null && _policy$ignoreWords !== void 0 ? _policy$ignoreWords : []).map((word) => word.toLowerCase()));
    const custom = new Set(((_options$customWords = options === null || options === void 0 ? void 0 : options.customWords) !== null && _options$customWords !== void 0 ? _options$customWords : []).map((word) => word.toLowerCase()));
    const profaneWords = matched.filter((word) => custom.has(word.toLowerCase()) || !ignore.has(word.toLowerCase()));
    return {
      clean: profaneWords.length === 0,
      profaneWords
    };
  } catch {
    return {
      clean: true,
      profaneWords: []
    };
  }
}
var SHARE_FILE_ALLOWED_MIME_TYPES = [
  "video/mp4",
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif"
];
var SHARE_FILE_MAX_SIZE_BYTES = 10485760;
var COMPOSE_POST_SUBREDDIT_PATTERN = /^[A-Za-z0-9_]{1,21}$/;
var SHARE_PARAMS_MAX_KEYS = 20;
var SHARE_PARAMS_MAX_VALUE_LENGTH = 102400;
var SHARE_PARAMS_MAX_TOTAL_SIZE = 204800;
var META_MAX_TITLE = 200;
var META_MAX_DESCRIPTION = 1e3;
var META_MAX_IMAGE_URL = 2048;
var CLICK_MAX_KEYS = 20;
var CLICK_MAX_KEY_LENGTH = 64;
var CLICK_MAX_VALUE_LENGTH = 1024;
var CLICK_MAX_TOTAL_SIZE = 4096;
function invalid(message) {
  throw new RundotApiError("UNKNOWN", message, 0);
}
function validateShareParams(shareParams) {
  if (shareParams === void 0 || shareParams === null) return;
  if (typeof shareParams !== "object" || Array.isArray(shareParams)) invalid("shareParams must be a plain object");
  const entries = Object.entries(shareParams);
  if (entries.length > SHARE_PARAMS_MAX_KEYS) invalid(`shareParams exceeds maximum of ${SHARE_PARAMS_MAX_KEYS} keys`);
  for (const [key, value] of entries) {
    if (typeof value !== "string") invalid(`shareParams value for key "${key}" must be a string`);
    if (value.length > SHARE_PARAMS_MAX_VALUE_LENGTH) invalid(`shareParams value for key "${key}" exceeds maximum length of 100KB`);
  }
  if (JSON.stringify(shareParams).length > SHARE_PARAMS_MAX_TOTAL_SIZE) invalid("shareParams exceeds maximum serialized size of 200KB");
}
function validateShareIntentParams(shareParams) {
  if (shareParams === void 0 || shareParams === null) invalid("shareParams is required");
  validateShareParams(shareParams);
}
function validateShareTarget(target) {
  if (target === void 0) return;
  if (typeof target !== "object" || target === null || Array.isArray(target)) invalid("target must be a plain object");
  const { format, entryId } = target;
  if (format !== "interactive-fiction" && format !== "video") invalid("target.format must be 'interactive-fiction' or 'video'");
  if (typeof entryId !== "string" || entryId.length === 0) invalid("target.entryId must be a non-empty string");
  if (entryId.includes(":")) invalid('target.entryId must not contain ":"');
}
function validateShareMetadata(metadata) {
  if (metadata === void 0 || metadata === null) return;
  if (typeof metadata !== "object" || Array.isArray(metadata)) invalid("metadata must be a plain object");
  const m2 = metadata;
  if (m2.title !== void 0 && typeof m2.title !== "string") invalid("metadata.title must be a string");
  if (m2.description !== void 0 && typeof m2.description !== "string") invalid("metadata.description must be a string");
  if (m2.imageUrl !== void 0 && typeof m2.imageUrl !== "string") invalid("metadata.imageUrl must be a string");
  if (typeof m2.title === "string" && m2.title.length > META_MAX_TITLE) invalid(`metadata.title exceeds maximum length of ${META_MAX_TITLE}`);
  if (typeof m2.description === "string" && m2.description.length > META_MAX_DESCRIPTION) invalid(`metadata.description exceeds maximum length of ${META_MAX_DESCRIPTION}`);
  if (typeof m2.imageUrl === "string" && m2.imageUrl.length > META_MAX_IMAGE_URL) invalid(`metadata.imageUrl exceeds maximum length of ${META_MAX_IMAGE_URL}`);
}
function validateClickMetadata(metadata) {
  if (typeof metadata !== "object" || metadata === null) invalid("metadata must be a non-null object");
  const entries = Object.entries(metadata);
  if (entries.length > CLICK_MAX_KEYS) invalid(`metadata exceeds maximum of ${CLICK_MAX_KEYS} keys`);
  for (const [key, value] of entries) {
    if (typeof value !== "string") invalid(`metadata value for key "${key}" must be a string`);
    if (key.length > CLICK_MAX_KEY_LENGTH) invalid(`metadata key "${key}" exceeds maximum length of ${CLICK_MAX_KEY_LENGTH}`);
    if (value.length > CLICK_MAX_VALUE_LENGTH) invalid(`metadata value for key "${key}" exceeds maximum length of ${CLICK_MAX_VALUE_LENGTH}`);
  }
  if (JSON.stringify(metadata).length > CLICK_MAX_TOTAL_SIZE) invalid(`metadata total size exceeds maximum of ${CLICK_MAX_TOTAL_SIZE} bytes`);
}
function stripComposeControlChars(value) {
  return value.replace(/[\u0000-\u0009\u000B-\u001F\u007F-\u009F]/g, "");
}
function validateComposePost(post) {
  if (typeof post.text !== "string" || post.text.trim().length === 0) throw new Error("text must be a non-empty string");
  if (post.text.length > 500) throw new Error(`text exceeds maximum length of 500`);
  if (post.title !== void 0) {
    if (typeof post.title !== "string") throw new Error("title must be a string");
    if (post.title.length > 300) throw new Error(`title exceeds maximum length of 300`);
  }
  if (post.subreddit !== void 0) {
    if (typeof post.subreddit !== "string" || !COMPOSE_POST_SUBREDDIT_PATTERN.test(post.subreddit)) throw new Error("subreddit must be 1-21 letters, numbers, or underscores (no r/ prefix)");
  }
}
function validateShareFile(options) {
  const { data, mimeType } = options;
  if (!SHARE_FILE_ALLOWED_MIME_TYPES.includes(mimeType)) throw new Error(`unsupported MIME type "${mimeType}". Allowed: ${SHARE_FILE_ALLOWED_MIME_TYPES.join(", ")}`);
  let sizeBytes;
  if (typeof Blob !== "undefined" && data instanceof Blob) sizeBytes = data.size;
  else if (data instanceof ArrayBuffer) sizeBytes = data.byteLength;
  else if (typeof data === "string") {
    const len = data.length;
    const paddingChars = (data[len - 1] === "=" ? 1 : 0) + (data[len - 2] === "=" ? 1 : 0);
    sizeBytes = Math.floor(len * 3 / 4) - paddingChars;
  } else return;
  if (sizeBytes > 10485760) throw new Error(`file size (${sizeBytes} bytes) exceeds max allowed (${SHARE_FILE_MAX_SIZE_BYTES} bytes)`);
}
function buildXComposerUrl(text, link) {
  const params = new URLSearchParams({ text });
  if (link) params.set("url", link);
  return `https://x.com/intent/post?${params.toString()}`;
}
function buildRedditComposerUrl(options) {
  const { text, link, title, subreddit } = options;
  const params = new URLSearchParams({
    title: title || text.slice(0, 300),
    text: link ? `${text}

${link}` : text
  });
  return `${subreddit ? `https://www.reddit.com/r/${subreddit}/submit` : "https://www.reddit.com/submit"}?${params.toString()}`;
}
var AccessDeniedError = class extends Error {
  constructor(requiredTier, action) {
    super(`[RUN] Access denied. Required tier: ${requiredTier}. Action: ${action}`);
    _defineProperty(this, "requiredTier", void 0);
    _defineProperty(this, "action", void 0);
    this.name = "AccessDeniedError";
    this.requiredTier = requiredTier;
    this.action = action;
  }
};
function createAccessGatedApi(api2, gatedMethods, requiredTier, config) {
  const gatedSet = new Set(gatedMethods);
  return new Proxy(api2, { get(target, prop, receiver) {
    const value = Reflect.get(target, prop, receiver);
    if (!gatedSet.has(prop) || typeof value !== "function") return value;
    return function gatedCall(...args) {
      if (!config.isAnonymous()) return value.apply(target, args);
      const action = "prompt_login";
      if (!config.isAutoPromptEnabled()) return Promise.reject(new AccessDeniedError(requiredTier, action));
      return (async () => {
        if (!(await config.promptLogin()).success) throw new AccessDeniedError(requiredTier, action);
        return value.apply(target, args);
      })();
    };
  } });
}
function gateStreaming(streamFn, config, requiredTier = "authenticated_18plus") {
  return (...args) => ({ async *[Symbol.asyncIterator]() {
    if (config.isAnonymous()) {
      if (!config.isAutoPromptEnabled()) throw new AccessDeniedError(requiredTier, "prompt_login");
      if (!(await config.promptLogin()).success) throw new AccessDeniedError(requiredTier, "prompt_login");
    }
    yield* streamFn(...args);
  } });
}
var GATED_MULTIPLAYER_METHODS = {
  createRoom: "gated",
  joinOrCreateRoom: "gated",
  joinRoomByCode: "gated",
  joinRoomById: "gated",
  matchmakeRoom: "gated",
  getUserRooms: "gated",
  listPublicRooms: "gated",
  invitePlayers: "gated",
  createStagedLobby: "gated",
  commitStagedLobby: "gated",
  transferStagedLobby: "gated",
  cancelStagedLobby: "gated",
  joinRoomWithAirlockTicket: "gated",
  addClientCapability: "ungated"
};
var GATED_IMAGE_GEN_METHODS = {
  generate: "gated",
  estimateDepth: "gated",
  removeBackground: "gated",
  upscaleImage: "gated",
  listModels: "ungated",
  getCompletedJobs: "ungated"
};
var GATED_TEXT_GEN_METHODS = {
  requestChatCompletionAsync: "gated",
  requestPromptCompletionAsync: "gated",
  getAvailableCompletionModels: "gated",
  decide: "gated"
};
var GATED_TEXT_GEN_STREAM_METHODS = {
  requestChatCompletionStreamAsync: "gated",
  requestPromptCompletionStreamAsync: "gated"
};
var GATED_AUDIO_GEN_METHODS = {
  generate: "gated",
  designVoices: "gated",
  saveDesignedVoice: "gated"
};
var GATED_SPRITE_GEN_METHODS = {
  generate: "gated",
  animate: "gated"
};
var GATED_THREE_D_GEN_METHODS = {
  generate: "gated",
  remesh: "gated",
  rig: "gated",
  animate: "gated"
};
var GATED_UGC_METHODS = {
  create: "gated",
  update: "gated",
  delete: "gated",
  like: "gated",
  unlike: "gated",
  report: "gated"
};
var GATED_SURFACE_METHODS = {
  textGen: {
    ...GATED_TEXT_GEN_METHODS,
    ...GATED_TEXT_GEN_STREAM_METHODS
  },
  imageGen: GATED_IMAGE_GEN_METHODS,
  audioGen: GATED_AUDIO_GEN_METHODS,
  spriteGen: GATED_SPRITE_GEN_METHODS,
  threeDGen: GATED_THREE_D_GEN_METHODS,
  ugc: GATED_UGC_METHODS,
  multiplayer: GATED_MULTIPLAYER_METHODS
};
function applyAccessGates(host) {
  const gateFor = (feature) => ({
    isAnonymous: () => host.accessGate.isAnonymous(),
    promptLogin: () => host.accessGate.promptLogin({ feature }),
    isAutoPromptEnabled: () => host.accessGate.autoPromptLogin
  });
  const aiChatGate = gateFor("ai-chat");
  const aiGenerationGate = gateFor("ai-generation");
  const multiplayerGate = gateFor("multiplayer");
  const baseTextGen = host.textGen;
  const gatedStream = gateStreaming((request, options) => baseTextGen.requestChatCompletionStreamAsync(request, options), aiChatGate);
  const gatedPromptStream = gateStreaming((request, options) => baseTextGen.requestPromptCompletionStreamAsync(request, options), aiChatGate);
  const gatedTextGen = createAccessGatedApi(baseTextGen, Object.keys(GATED_TEXT_GEN_METHODS), "authenticated_18plus", aiChatGate);
  host.textGen = new Proxy(gatedTextGen, { get(target, prop, receiver) {
    if (prop === "requestChatCompletionStreamAsync") return gatedStream;
    if (prop === "requestPromptCompletionStreamAsync") return gatedPromptStream;
    return Reflect.get(target, prop, receiver);
  } });
  host.imageGen = createAccessGatedApi(host.imageGen, Object.keys(GATED_IMAGE_GEN_METHODS).filter((k2) => GATED_IMAGE_GEN_METHODS[k2] === "gated"), "authenticated_18plus", aiGenerationGate);
  host.audioGen = createAccessGatedApi(host.audioGen, Object.keys(GATED_AUDIO_GEN_METHODS), "authenticated_18plus", aiGenerationGate);
  host.spriteGen = createAccessGatedApi(host.spriteGen, Object.keys(GATED_SPRITE_GEN_METHODS), "authenticated_18plus", aiGenerationGate);
  host.threeDGen = createAccessGatedApi(host.threeDGen, Object.keys(GATED_THREE_D_GEN_METHODS), "authenticated_18plus", aiGenerationGate);
  host.ugc = createAccessGatedApi(host.ugc, Object.keys(GATED_UGC_METHODS), "authenticated_18plus", gateFor("user-content"));
  host.multiplayer = gateMultiplayer(host, multiplayerGate);
  host.accessGate.requiresSignIn = (call) => requiresSignInFor(host, call);
}
function gateMultiplayer(host, gate) {
  const api2 = host.multiplayer;
  const methods = new Set(Object.keys(GATED_MULTIPLAYER_METHODS).filter((method) => GATED_MULTIPLAYER_METHODS[method] === "gated"));
  return new Proxy(api2, { get(target, prop, receiver) {
    const value = Reflect.get(target, prop, receiver);
    if (!methods.has(prop) || typeof value !== "function") return value;
    const call = `multiplayer.${String(prop)}`;
    return async function gatedCall(...args) {
      var _host$guestCalls;
      if (!gate.isAnonymous()) return value.apply(target, args);
      const signal = abortSignalOf(args);
      const guestCalls = (_host$guestCalls = host.guestCalls) === null || _host$guestCalls === void 0 ? void 0 : _host$guestCalls.call(host);
      if (guestCalls !== void 0 && !guestCalls.has(call)) {
        await signIn(gate, signal);
        return value.apply(target, args);
      }
      try {
        return await value.apply(target, args);
      } catch (error) {
        if (!isGuestRefusal(error)) throw error;
        await signIn(gate, signal);
        return value.apply(target, args);
      }
    };
  } });
}
function isGuestRefusal(error) {
  if (typeof error !== "object" || error === null) return false;
  const { code, message } = error;
  return code === "anonymous_not_permitted" || message === "Access denied: authentication required";
}
function abortSignalOf(args) {
  const options = args[args.length - 1];
  if (typeof options !== "object" || options === null) return void 0;
  const { signal } = options;
  return isAbortSignal(signal) ? signal : void 0;
}
function isAbortSignal(value) {
  if (typeof value !== "object" || value === null) return false;
  const candidate = value;
  return typeof candidate.aborted === "boolean" && typeof candidate.addEventListener === "function" && typeof candidate.removeEventListener === "function";
}
async function signIn(gate, signal) {
  if (signal === null || signal === void 0 ? void 0 : signal.aborted) throw signal.reason;
  if (!gate.isAutoPromptEnabled()) throw new AccessDeniedError("authenticated_18plus", "prompt_login");
  const result = await untilAborted(gate.promptLogin(), signal);
  if (signal === null || signal === void 0 ? void 0 : signal.aborted) throw signal.reason;
  if (!result.success) throw new AccessDeniedError("authenticated_18plus", "prompt_login");
}
function untilAborted(work, signal) {
  if (signal === void 0) return work;
  return new Promise((resolve, reject2) => {
    if (signal.aborted) {
      work.catch(() => void 0);
      reject2(signal.reason);
      return;
    }
    const onAbort = () => reject2(signal.reason);
    signal.addEventListener("abort", onAbort, { once: true });
    work.then((value) => {
      signal.removeEventListener("abort", onAbort);
      resolve(value);
    }, (error) => {
      signal.removeEventListener("abort", onAbort);
      reject2(error);
    });
  });
}
function requiresSignInFor(host, call) {
  const dot = call.indexOf(".");
  if (dot < 0) return false;
  const surface = call.slice(0, dot);
  const method = call.slice(dot + 1);
  if (!host.accessGate.isAnonymous()) return false;
  if (surface === "multiplayer") {
    var _host$guestCalls$has, _host$guestCalls2;
    if (!Object.hasOwn(GATED_MULTIPLAYER_METHODS, method)) return false;
    if (GATED_MULTIPLAYER_METHODS[method] !== "gated") return false;
    return !((_host$guestCalls$has = (_host$guestCalls2 = host.guestCalls) === null || _host$guestCalls2 === void 0 || (_host$guestCalls2 = _host$guestCalls2.call(host)) === null || _host$guestCalls2 === void 0 ? void 0 : _host$guestCalls2.has(call)) !== null && _host$guestCalls$has !== void 0 ? _host$guestCalls$has : false);
  }
  if (!Object.hasOwn(GATED_SURFACE_METHODS, surface)) return false;
  const surfaceRecord = GATED_SURFACE_METHODS[surface];
  return Object.hasOwn(surfaceRecord, method) && surfaceRecord[method] === "gated";
}
var MockAccessGateApi = class {
  constructor(rundotGameApi) {
    this.rundotGameApi = rundotGameApi;
    _defineProperty(this, "autoPromptLogin", true);
  }
  getAccessTier() {
    const profile = this.rundotGameApi._profileData;
    if (!profile || profile.isAnonymous) return "anonymous";
    return "authenticated_18plus";
  }
  isAnonymous() {
    return this.getAccessTier() === "anonymous";
  }
  /**
  * `applyAccessGates` replaces this method on every host it wires, because
  * only it knows the gated calls and the per-game guest opt-in. A call that
  * reaches this method means the host was not wired, so it throws.
  */
  requiresSignIn(call) {
    throw new Error(`requiresSignIn("${call}"): applyAccessGates did not wire this host`);
  }
  async promptLogin() {
    var _this$rundotGameApi$_;
    const mockConfig = (_this$rundotGameApi$_ = this.rundotGameApi._mock) === null || _this$rundotGameApi$_ === void 0 ? void 0 : _this$rundotGameApi$_.accessGate;
    if (mockConfig === null || mockConfig === void 0 ? void 0 : mockConfig.simulateLoginSuccess) {
      if (this.rundotGameApi._profileData) this.rundotGameApi._profileData = {
        ...this.rundotGameApi._profileData,
        isAnonymous: false
      };
      console.warn("[RUN:mock] accessGate.promptLogin() simulated successful login");
      return {
        success: true,
        profile: this.rundotGameApi._profileData
      };
    }
    console.warn("[RUN:mock] accessGate.promptLogin() called \u2014 returning false. Set _mock.accessGate.simulateLoginSuccess = true to simulate a successful login.");
    return { success: false };
  }
};
function initializeAccessGate(rundotGameApi, host) {
  rundotGameApi.accessGate = host.accessGate;
}
var MULTIPLAYER_UNAVAILABLE = "MULTIPLAYER_UNAVAILABLE";
var MultiplayerUnavailableError = class extends Error {
  constructor() {
    super(`[RUN] Multiplayer isn't connected: no room server is configured where this game is running. Test multiplayer on Playground, or add rundotMultiplayerPlugin() to vite.config.ts to run a local room server. See "Testing multiplayer" in the Multiplayer API docs.`);
    _defineProperty(this, "code", MULTIPLAYER_UNAVAILABLE);
    this.name = "MultiplayerUnavailableError";
  }
};
var PUBLIC_ROOMS_UNSUPPORTED = "PUBLIC_ROOMS_UNSUPPORTED";
var STAGED_ADMISSION_UNSUPPORTED = "STAGED_ADMISSION_UNSUPPORTED";
var ABNORMAL_CLOSE_CODE = 1006;
var MAX_CLOSE_REASON_BYTES = 123;
function truncateCloseReason(reason) {
  let bytes = 0;
  let result = "";
  for (const ch of reason) {
    const codePoint = ch.codePointAt(0);
    if (codePoint === void 0) break;
    const charBytes = codePoint <= 127 ? 1 : codePoint <= 2047 ? 2 : codePoint <= 65535 ? 3 : 4;
    if (bytes + charBytes > MAX_CLOSE_REASON_BYTES) break;
    bytes += charBytes;
    result += ch;
  }
  return result;
}
function isPageLifecycle(value) {
  return typeof value === "object" && value !== null && "addEventListener" in value && typeof value.addEventListener === "function" && "removeEventListener" in value && typeof value.removeEventListener === "function";
}
var IDLE_LISTENER = {
  onOpen: () => {
  },
  onFrame: () => {
  },
  onClose: () => {
  }
};
var ServerWebSocket = class {
  constructor(url) {
    this.url = url;
    _defineProperty(this, "ws", null);
    _defineProperty(this, "listener", IDLE_LISTENER);
    _defineProperty(this, "isFinished", false);
    _defineProperty(this, "pageLifecycle", void 0);
    _defineProperty(this, "onPageHide", (event) => {
      if (!event.persisted) this.close();
    });
  }
  get isOpen() {
    return !this.isFinished && this.ws !== null && this.ws.readyState === WebSocket.OPEN;
  }
  /** Hands the socket's events to a new owner. */
  listen(listener) {
    this.listener = listener;
  }
  /** Dials once. A socket that can't be created reports a close, after the caller has kept a reference to it. */
  connect() {
    if (this.ws !== null || this.isFinished) return;
    try {
      this.ws = this.createWebSocket();
    } catch (error) {
      console.error(`[RUN:transport] could not open ${this.url}`, error);
      scheduleMicrotask(() => this.finish(ABNORMAL_CLOSE_CODE));
      return;
    }
    const browserWindow = typeof globalThis !== "undefined" ? globalThis.window : void 0;
    if (isPageLifecycle(browserWindow)) {
      browserWindow.addEventListener("pagehide", this.onPageHide);
      this.pageLifecycle = browserWindow;
    }
  }
  send(frame) {
    if (this.isFinished || this.ws === null || !this.isOpen) return;
    const text = JSON.stringify(frame);
    this.ws.send(text);
  }
  /** A binary WebSocket frame. */
  sendBinary(bytes) {
    if (this.isFinished || this.ws === null || !this.isOpen) return;
    this.ws.send(bytes);
  }
  /** Closes the connection; the listener hears nothing more from it. */
  close(code = 1e3, reason = "Client closed") {
    this.isFinished = true;
    this.listener = IDLE_LISTENER;
    const ws = this.ws;
    if (ws === null) return;
    this.ws = null;
    this.detach(ws);
    ws.close(code, truncateCloseReason(reason));
  }
  createWebSocket() {
    const ws = new WebSocket(this.url);
    ws.binaryType = "arraybuffer";
    ws.onopen = () => {
      if (this.isFinished) return;
      this.listener.onOpen();
    };
    ws.onmessage = (event) => this.receive(event.data);
    ws.onclose = (event) => this.finish(event.code);
    ws.onerror = () => {
    };
    return ws;
  }
  receive(data) {
    if (this.isFinished) return;
    if (data instanceof ArrayBuffer) {
      var _this$listener$onBina, _this$listener;
      const bytes = new Uint8Array(data);
      (_this$listener$onBina = (_this$listener = this.listener).onBinaryFrame) === null || _this$listener$onBina === void 0 || _this$listener$onBina.call(_this$listener, bytes);
      return;
    }
    const text = typeof data === "string" ? data : String(data);
    let value;
    try {
      value = JSON.parse(text);
    } catch {
      console.error(`[RUN:transport] dropped a frame that is not JSON from ${this.url}`);
      return;
    }
    this.listener.onFrame(value);
  }
  finish(code) {
    if (this.isFinished) return;
    this.isFinished = true;
    const listener = this.listener;
    this.listener = IDLE_LISTENER;
    const ws = this.ws;
    this.ws = null;
    if (ws !== null) this.detach(ws);
    listener.onClose(code);
  }
  detach(ws) {
    var _this$pageLifecycle;
    (_this$pageLifecycle = this.pageLifecycle) === null || _this$pageLifecycle === void 0 || _this$pageLifecycle.removeEventListener("pagehide", this.onPageHide);
    this.pageLifecycle = void 0;
    ws.onopen = null;
    ws.onmessage = null;
    ws.onclose = null;
    ws.onerror = null;
  }
};
function readServerMessage(value) {
  const frame = readWireFrame(value);
  if (frame === null) return {
    kind: "invalid",
    error: "A server frame must be an object with a string type"
  };
  const reader = findFrameReader(frame.type);
  if (reader === void 0) return {
    kind: "unknown",
    type: frame.type
  };
  const read = reader(frame);
  if (!read.ok) return {
    kind: "invalid",
    error: `Malformed ${frame.type}: ${read.error}`
  };
  return {
    kind: "frame",
    frame: read.value
  };
}
var FRAME_READERS = {
  "room:joined": readJoined,
  "room:broadcast": (frame) => readRoomMessage(frame, "room:broadcast"),
  "room:sendTo": (frame) => readRoomMessage(frame, "room:sendTo"),
  "room:error": readError,
  "room:lock": () => accept({ type: "room:lock" }),
  "room:unlock": () => accept({ type: "room:unlock" }),
  "room:playerJoined": readPlayerJoined,
  "room:playerLeft": readPlayerLeft,
  "room:playerDisconnected": readPlayerDisconnected,
  "room:playerReconnected": readPlayerReconnected,
  pong: readPong,
  "room:moved": readMoved,
  "room:reconnecting": () => accept({ type: "room:reconnecting" }),
  "room:reconnected": () => accept({ type: "room:reconnected" }),
  "room:resumed": readResumed,
  "room:closing": readClosing,
  "room:closeCancelled": readCloseCancelled,
  "room:closed": readClosed,
  "room:ended": readEnded,
  "chat:message": readChatMessage,
  "chat:history": readChatHistory,
  "matchmaking:pending": () => accept({ type: "matchmaking:pending" }),
  "matchmaking:idle": () => accept({ type: "matchmaking:idle" }),
  "matchmaking:cancelled": () => accept({ type: "matchmaking:cancelled" })
};
function findFrameReader(type) {
  if (!isFrameType(type)) return void 0;
  return FRAME_READERS[type];
}
function isFrameType(type) {
  return Object.prototype.hasOwnProperty.call(FRAME_READERS, type);
}
function readWireFrame(value) {
  if (typeof value !== "object" || value === null || !("type" in value)) return null;
  if (typeof value.type !== "string") return null;
  return {
    ...value,
    type: value.type
  };
}
function readJoined(frame) {
  const { roomCode, playerId, _roomId, maxPlayers, locked, isCreator } = frame;
  if (typeof roomCode !== "string" || typeof playerId !== "string" || typeof _roomId !== "string") return reject("roomCode, playerId and _roomId must be strings");
  const seat = readSeatResumeFields(frame);
  if (!seat.ok) return seat;
  const joined = {
    type: "room:joined",
    roomCode,
    playerId,
    _roomId,
    ...seat.value
  };
  if (isNonEmptyString(frame.persistentKey)) joined.persistentKey = frame.persistentKey;
  const players = readPlayers(frame.players);
  if (players !== void 0) joined.players = players;
  if (isFiniteNumber(maxPlayers)) joined.maxPlayers = maxPlayers;
  if (typeof locked === "boolean") joined.locked = locked;
  if (typeof isCreator === "boolean") joined.isCreator = isCreator;
  const capabilities = readCapabilities(frame.capabilities);
  if (capabilities !== void 0) joined.capabilities = capabilities;
  return accept(joined);
}
function readCapabilities(value) {
  if (!Array.isArray(value)) return void 0;
  return value.filter((item) => typeof item === "string");
}
function readMoved(frame) {
  const { roomCode, _roomId } = frame;
  if (typeof roomCode !== "string" || typeof _roomId !== "string") return reject("roomCode and _roomId must be strings");
  const seat = readSeatResumeFields(frame);
  if (!seat.ok) return seat;
  const persistentKey = isNonEmptyString(frame.persistentKey) ? frame.persistentKey : void 0;
  return accept({
    type: "room:moved",
    roomCode,
    _roomId,
    ...seat.value,
    ...persistentKey && { persistentKey }
  });
}
function readSeatResumeFields(frame) {
  const { hostingId, resumeKey } = frame;
  if (hostingId === void 0 && resumeKey === void 0) return accept({});
  if (!isNonEmptyString(hostingId) || !isNonEmptyString(resumeKey)) return reject("hostingId and resumeKey must both be non-empty strings, or both absent");
  return accept({
    hostingId,
    resumeKey
  });
}
function readPlayers(value) {
  if (!Array.isArray(value)) return void 0;
  const players = [];
  for (const entry of value) {
    const player = readPlayer(entry);
    if (player !== null) players.push(player);
  }
  return players;
}
function readPlayer(value) {
  if (typeof value !== "object" || value === null) return null;
  if (!("id" in value) || typeof value.id !== "string") return null;
  if (!("username" in value) || typeof value.username !== "string") return null;
  const avatarUrl = "avatarUrl" in value ? readAvatarUrl(value.avatarUrl) : void 0;
  if (avatarUrl === void 0) return {
    id: value.id,
    username: value.username
  };
  return {
    id: value.id,
    username: value.username,
    avatarUrl
  };
}
function readAvatarUrl(value) {
  if (typeof value === "string" || value === null) return value;
}
function readRoomMessage(frame, type) {
  const { msgType, data } = frame;
  if (typeof msgType !== "string") return reject("msgType must be a string");
  return accept({
    type,
    msgType,
    data
  });
}
function readError(frame) {
  const { code, message } = frame;
  if (typeof message !== "string") return reject("message must be a string");
  if (code !== void 0 && typeof code !== "string") return reject("code must be a string");
  return accept({
    type: "room:error",
    message,
    ...code === void 0 ? {} : { code }
  });
}
function readPlayerJoined(frame) {
  const { playerId, username } = frame;
  if (typeof playerId !== "string" || typeof username !== "string") return reject("playerId and username must be strings");
  const avatarUrl = readAvatarUrl(frame.avatarUrl);
  return accept({
    type: "room:playerJoined",
    playerId,
    username,
    ...avatarUrl === void 0 ? {} : { avatarUrl }
  });
}
function readPlayerLeft(frame) {
  const { playerId } = frame;
  if (typeof playerId !== "string") return reject("playerId must be a string");
  return accept({
    type: "room:playerLeft",
    playerId
  });
}
function readPlayerDisconnected(frame) {
  const { playerId, reconnectTimeout } = frame;
  if (typeof playerId !== "string" || !isFiniteNumber(reconnectTimeout)) return reject("playerId must be a string and reconnectTimeout a number");
  return accept({
    type: "room:playerDisconnected",
    playerId,
    reconnectTimeout
  });
}
function readPlayerReconnected(frame) {
  const { playerId } = frame;
  if (typeof playerId !== "string") return reject("playerId must be a string");
  return accept({
    type: "room:playerReconnected",
    playerId
  });
}
function readPong(frame) {
  const { ts, serverTs } = frame;
  if (!isFiniteNumber(ts) || !isFiniteNumber(serverTs)) return reject("ts and serverTs must be numbers");
  return accept({
    type: "pong",
    ts,
    serverTs
  });
}
function readResumed(frame) {
  const pendingClose = readPendingClose(frame.pendingClose);
  if (!pendingClose.ok) return pendingClose;
  return accept({
    type: "room:resumed",
    pendingClose: pendingClose.value
  });
}
function readPendingClose(value) {
  if (value === null) return accept(null);
  if (typeof value !== "object") return reject("pendingClose must be an object or null");
  const closeId = "closeId" in value ? value.closeId : void 0;
  const remainingMs = "remainingMs" in value ? value.remainingMs : void 0;
  if (typeof closeId !== "string" || !isFiniteNumber(remainingMs)) return reject("pendingClose needs a string closeId and a number remainingMs");
  return accept({
    closeId,
    remainingMs: Math.max(0, remainingMs)
  });
}
function readClosing(frame) {
  const { closeId, remainingMs, closeAt } = frame;
  if (typeof closeId !== "string" || !isFiniteNumber(remainingMs) || !isFiniteNumber(closeAt)) return reject("closeId must be a string, and remainingMs and closeAt numbers");
  return accept({
    type: "room:closing",
    closeId,
    remainingMs: Math.max(0, remainingMs),
    closeAt
  });
}
function readCloseCancelled(frame) {
  const { closeId } = frame;
  if (typeof closeId !== "string") return reject("closeId must be a string");
  return accept({
    type: "room:closeCancelled",
    closeId,
    reason: readCancelReason(frame.reason)
  });
}
function readCancelReason(value) {
  return value === "save_failed" ? "save_failed" : "cancelled";
}
function readClosed(frame) {
  const { closeId } = frame;
  if (typeof closeId !== "string") return reject("closeId must be a string");
  return accept({
    type: "room:closed",
    closeId
  });
}
function readEnded(frame) {
  const { reason } = frame;
  if (reason !== "closed" && reason !== "lost") return reject("reason must be closed or lost");
  return accept({
    type: "room:ended",
    reason
  });
}
function readChatMessage(frame) {
  const message = readChatMessageData(frame.data);
  if (message === null) return reject("data must be a chat message");
  return accept({
    type: "chat:message",
    data: message
  });
}
function readChatHistory(frame) {
  const data = frame.data;
  const entries = typeof data === "object" && data !== null && "messages" in data ? data.messages : void 0;
  if (!Array.isArray(entries)) return reject("data.messages must be an array");
  const messages = [];
  for (const entry of entries) {
    const message = readChatMessageData(entry);
    if (message === null) return reject("data.messages must hold chat messages");
    messages.push(message);
  }
  return accept({
    type: "chat:history",
    data: { messages }
  });
}
function readChatMessageData(value) {
  if (typeof value !== "object" || value === null) return null;
  const id = "id" in value ? value.id : void 0;
  const roomId = "roomId" in value ? value.roomId : void 0;
  const senderId = "senderId" in value ? value.senderId : void 0;
  const text = "text" in value ? value.text : void 0;
  const ts = "ts" in value ? value.ts : void 0;
  const senderName = "senderName" in value ? value.senderName : void 0;
  if (typeof id !== "string" || typeof roomId !== "string" || typeof senderId !== "string") return null;
  if (typeof text !== "string" || !isFiniteNumber(ts)) return null;
  if (typeof senderName === "string") return {
    id,
    roomId,
    senderId,
    senderName,
    text,
    ts
  };
  return {
    id,
    roomId,
    senderId,
    text,
    ts
  };
}
function accept(value) {
  return {
    ok: true,
    value
  };
}
function reject(error) {
  return {
    ok: false,
    error
  };
}
function isNonEmptyString(value) {
  return typeof value === "string" && value.length > 0;
}
function isFiniteNumber(value) {
  return typeof value === "number" && Number.isFinite(value);
}
var MAX_PENDING = 256;
var MAX_PENDING_TYPES = 32;
var RawMessageDispatcher = class {
  constructor() {
    _defineProperty(this, "handlers", /* @__PURE__ */ new Map());
    _defineProperty(this, "pending", /* @__PURE__ */ new Map());
    _defineProperty(this, "closed", false);
  }
  /** Stops any active flush and drops all handlers and buffered payloads. */
  close() {
    this.closed = true;
    this.handlers.clear();
    this.pending.clear();
  }
  /** Registers the handler and flushes what arrived for it first. */
  register(msgType, handler) {
    if (this.closed) return;
    this.handlers.set(msgType, handler);
    const buffered = this.pending.get(msgType);
    if (buffered === void 0) return;
    this.pending.delete(msgType);
    for (const data of buffered) {
      if (this.closed) return;
      handler(data);
    }
  }
  /** True when a handler took the payload; otherwise it is kept, bounded, for a later {@link register}. */
  deliver(msgType, data) {
    if (this.closed) return false;
    const handler = this.handlers.get(msgType);
    if (handler !== void 0) {
      handler(data);
      return true;
    }
    this.keep(msgType, data);
    return false;
  }
  keep(msgType, data) {
    let buffered = this.pending.get(msgType);
    if (buffered === void 0) {
      if (this.pending.size >= MAX_PENDING_TYPES) return;
      buffered = [];
      this.pending.set(msgType, buffered);
    }
    if (buffered.length < MAX_PENDING) buffered.push(data);
  }
};
var RoomReconnectError = class extends Error {
  constructor(code, message) {
    super(message);
    _defineProperty(this, "code", void 0);
    this.name = "RoomReconnectError";
    this.code = code;
  }
};
var BINARY_FRAMES_CAPABILITY = "binary-frames-v1";
var BINARY_FRAME_KIND = {
  clientMessage: 1,
  broadcast: 2,
  sendTo: 3
};
var MAX_TYPE_BYTES = 255;
var HEADER_BYTES = 2;
var utf8;
var strictUtf8;
function encodeUtf8(text) {
  var _utf;
  (_utf = utf8) !== null && _utf !== void 0 || (utf8 = new TextEncoder());
  return utf8.encode(text);
}
function decodeUtf8(bytes) {
  var _strictUtf;
  (_strictUtf = strictUtf8) !== null && _strictUtf !== void 0 || (strictUtf8 = new TextDecoder("utf-8", {
    fatal: true,
    ignoreBOM: true
  }));
  return strictUtf8.decode(bytes);
}
function encodeBinaryRoomFrame(kind, msgType, payload) {
  const typeBytes = encodeUtf8(msgType);
  if (typeBytes.length === 0 || typeBytes.length > MAX_TYPE_BYTES) throw new RangeError(`msgType must be 1-${MAX_TYPE_BYTES} UTF-8 bytes, got ${typeBytes.length}`);
  const frame = new Uint8Array(HEADER_BYTES + typeBytes.length + payload.byteLength);
  frame[0] = kind;
  frame[1] = typeBytes.length;
  frame.set(typeBytes, HEADER_BYTES);
  frame.set(payload, HEADER_BYTES + typeBytes.length);
  return frame;
}
function readBinaryRoomFrame(bytes) {
  if (bytes.byteLength < HEADER_BYTES) return {
    ok: false,
    error: "Binary frame is shorter than its header"
  };
  const kind = bytes[0];
  if (kind !== BINARY_FRAME_KIND.clientMessage && kind !== BINARY_FRAME_KIND.broadcast && kind !== BINARY_FRAME_KIND.sendTo) return {
    ok: false,
    error: `Unknown binary frame kind ${kind}`
  };
  const typeLength = bytes[1];
  if (typeLength === 0) return {
    ok: false,
    error: "Binary frame has an empty msgType"
  };
  const payloadStart = HEADER_BYTES + typeLength;
  if (payloadStart > bytes.byteLength) return {
    ok: false,
    error: "Binary frame msgType runs past the frame"
  };
  const typeBytes = bytes.subarray(HEADER_BYTES, payloadStart);
  let msgType;
  try {
    msgType = decodeUtf8(typeBytes);
  } catch {
    return {
      ok: false,
      error: "Binary frame msgType is not valid UTF-8"
    };
  }
  const view = bytes.subarray(payloadStart);
  const payload = new Uint8Array(view);
  return {
    ok: true,
    kind,
    msgType,
    payload
  };
}
var PING_INTERVAL_MS = 5e3;
var RESUME_MAX_ATTEMPTS = 10;
var RESUME_INITIAL_DELAY_MS = 100;
var RESUME_MAX_DELAY_MS = 5e3;
var RESUME_HANDSHAKE_TIMEOUT_MS = 1e4;
var SERVER_CLOSE_CODE_FLOOR = 4e3;
var REFUSED_CLOSE_CODE = 4001;
var MEMBER_REFUSED_CLOSE_CODE = 4003;
var INTERNAL_ERROR_CLOSE_CODE = 1011;
var LEGACY_SEAT = { kind: "legacy" };
var rundotServerRoomDebug = false;
var RundotServerRoom = class RundotServerRoom2 {
  /** Set to true to enable debug logging */
  static get debug() {
    return rundotServerRoomDebug;
  }
  static set debug(value) {
    rundotServerRoomDebug = value;
  }
  constructor(joined, socket) {
    var _joined$locked, _joined$maxPlayers, _joined$isCreator, _joined$capabilities$, _joined$capabilities, _joined$players;
    _defineProperty(
      this,
      /** The shareable room code (e.g. "HX9KWR"). Updated if the server moves us. */
      "roomCode",
      void 0
    );
    _defineProperty(this, "roomId", void 0);
    _defineProperty(this, "persistentKey", void 0);
    _defineProperty(this, "playerId", void 0);
    _defineProperty(this, "url", void 0);
    _defineProperty(this, "_locked", false);
    _defineProperty(this, "playersById", /* @__PURE__ */ new Map());
    _defineProperty(this, "_maxPlayers", void 0);
    _defineProperty(this, "_isCreator", void 0);
    _defineProperty(this, "state", void 0);
    _defineProperty(this, "scheduledClose", null);
    _defineProperty(this, "events", {});
    _defineProperty(this, "raw", new RawMessageDispatcher());
    _defineProperty(this, "binary", new RawMessageDispatcher());
    _defineProperty(this, "rawHandlers", /* @__PURE__ */ new Map());
    _defineProperty(this, "binaryHandlers", /* @__PURE__ */ new Map());
    _defineProperty(this, "supportsBinaryMessages", void 0);
    _defineProperty(this, "_latency", 0);
    _defineProperty(this, "_serverTimeOffset", 0);
    this.roomCode = joined.roomCode;
    this.roomId = joined._roomId;
    this.persistentKey = joined.persistentKey;
    this.playerId = joined.playerId;
    this.url = socket.url;
    this._locked = (_joined$locked = joined.locked) !== null && _joined$locked !== void 0 ? _joined$locked : false;
    this._maxPlayers = (_joined$maxPlayers = joined.maxPlayers) !== null && _joined$maxPlayers !== void 0 ? _joined$maxPlayers : 1;
    this._isCreator = (_joined$isCreator = joined.isCreator) !== null && _joined$isCreator !== void 0 ? _joined$isCreator : false;
    this.supportsBinaryMessages = (_joined$capabilities$ = (_joined$capabilities = joined.capabilities) === null || _joined$capabilities === void 0 ? void 0 : _joined$capabilities.includes("binary-frames-v1")) !== null && _joined$capabilities$ !== void 0 ? _joined$capabilities$ : false;
    const players = (_joined$players = joined.players) !== null && _joined$players !== void 0 ? _joined$players : [{
      id: joined.playerId,
      username: ""
    }];
    for (const player of players) this.playersById.set(player.id, { ...player });
    const resume = readResumeCapability(joined);
    this.state = this.activate(socket, resume);
    this.log(`created roomCode=${joined.roomCode} playerId=${joined.playerId} resume=${resume.kind}`);
  }
  get locked() {
    return this._locked;
  }
  get players() {
    return [...this.playersById.values()];
  }
  get maxPlayers() {
    return this._maxPlayers;
  }
  get isCreator() {
    return this._isCreator;
  }
  /** Current latency in ms (round-trip / 2) */
  get latency() {
    return this._latency;
  }
  get connectionState() {
    const state2 = this.state;
    switch (state2.kind) {
      case "active":
        return "connected";
      case "resuming":
        return "reconnecting";
      case "ended":
      case "left":
        return "disconnected";
      default:
        return assertNever$1(state2);
    }
  }
  get pendingClose() {
    var _this$scheduledClose$, _this$scheduledClose;
    return (_this$scheduledClose$ = (_this$scheduledClose = this.scheduledClose) === null || _this$scheduledClose === void 0 ? void 0 : _this$scheduledClose.pending) !== null && _this$scheduledClose$ !== void 0 ? _this$scheduledClose$ : null;
  }
  on(events) {
    this.events = {
      ...this.events,
      ...events
    };
  }
  send(message) {
    const { type, ...data } = message;
    this.sendLive({
      type: "message",
      msgType: type,
      data
    });
  }
  setSeatingOpen(open) {
    this.sendLive({
      type: "room:setSeatingOpen",
      open
    });
  }
  /**
  * Send an opaque payload under `msgType`, bypassing the typed-message
  * `{ type, ...data }` transform so a raw string survives the round trip.
  */
  sendRaw(msgType, data) {
    this.sendLive({
      type: "message",
      msgType,
      data
    });
  }
  /**
  * Register a raw handler for `msgType`. A broadcast or sendTo with a matching
  * `msgType` reaches it untouched, and skips the typed `onMessage`/`onPrivateMessage` path.
  */
  onRaw(msgType, handler) {
    this.rawHandlers.set(msgType, handler);
    this.raw.register(msgType, handler);
  }
  sendBinaryMessage(msgType, bytes) {
    if (!this.supportsBinaryMessages) throw new Error("This room server does not support binary messages");
    const payload = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
    const frame = encodeBinaryRoomFrame(BINARY_FRAME_KIND.clientMessage, msgType, payload);
    const state2 = this.state;
    if (state2.kind !== "active" || state2.worker !== "running") return;
    state2.socket.sendBinary(frame);
  }
  onBinaryMessage(msgType, handler) {
    this.binaryHandlers.set(msgType, handler);
    this.binary.register(msgType, (delivery) => handler(delivery.bytes, delivery.from));
  }
  sendChat(text) {
    this.sendLive({
      type: "message",
      msgType: "chat:send",
      data: { text }
    });
  }
  fetchChatHistory(limit) {
    this.sendLive({
      type: "message",
      msgType: "chat:history",
      data: { limit }
    });
  }
  /**
  * Close the current socket without leaving the seat, clear stale buffered payloads,
  * and start the existing resume cycle on a new socket.
  */
  reconnect(reason) {
    if (typeof reason !== "string" || reason.trim().length === 0) throw new RoomReconnectError("INVALID_REASON", "Reconnect reason must be a non-empty string.");
    const state2 = this.state;
    switch (state2.kind) {
      case "ended":
        throw new RoomReconnectError("ROOM_ENDED", "Cannot reconnect a room that has ended.");
      case "left":
        throw new RoomReconnectError("ROOM_LEFT", "Cannot reconnect a room after leave().");
      case "active": {
        var _this$events$onReconn, _this$events;
        if (state2.resume.kind !== "resumable") throw new RoomReconnectError("RESUME_UNAVAILABLE", "Cannot reconnect this room because no resume key is available.");
        this.log(`explicit reconnect: ${reason}`);
        clearInterval(state2.ping);
        this.resetPendingMessageQueues();
        const dial = this.waitToDial(1);
        this.state = {
          kind: "resuming",
          resume: state2.resume,
          attempt: 1,
          dial
        };
        state2.socket.close(1e3, reason);
        if (state2.worker === "running") (_this$events$onReconn = (_this$events = this.events).onReconnecting) === null || _this$events$onReconn === void 0 || _this$events$onReconn.call(_this$events);
        return;
      }
      case "resuming":
        this.log(`explicit reconnect ignored while resuming: ${reason}`);
        this.resetPendingMessageQueues();
        return;
      default:
        assertNever$1(state2);
    }
  }
  /** Leave the room and close the connection. A handle that left reports nothing more. */
  leave() {
    const state2 = this.state;
    switch (state2.kind) {
      case "active":
        state2.socket.send({ type: "room:leave" });
        break;
      case "resuming":
        break;
      case "ended":
      case "left":
        return;
      default:
        assertNever$1(state2);
    }
    this.raw.close();
    this.binary.close();
    this.release(state2);
    this.state = { kind: "left" };
    this.scheduledClose = null;
  }
  getServerTime() {
    return Date.now() + this._serverTimeOffset;
  }
  activate(socket, resume) {
    socket.listen({
      onOpen: () => {
      },
      onFrame: (value) => this.receiveActiveFrame(socket, value),
      onBinaryFrame: (bytes) => this.receiveBinaryFrame(socket, bytes),
      onClose: (code) => this.handleActiveClose(socket, code)
    });
    return {
      kind: "active",
      socket,
      resume,
      worker: "running",
      ping: setInterval(() => this.sendPing(socket), PING_INTERVAL_MS)
    };
  }
  findActive(socket) {
    const state2 = this.state;
    return state2.kind === "active" && state2.socket === socket ? state2 : null;
  }
  receiveActiveFrame(socket, value) {
    if (this.findActive(socket) === null) return;
    const read = readServerMessage(value);
    const frame = this.acceptFrame(read);
    if (frame !== null) this.onMessageReceived(frame);
  }
  receiveBinaryFrame(socket, bytes) {
    if (this.findActive(socket) === null) return;
    const read = readBinaryRoomFrame(bytes);
    if (!read.ok) {
      console.error(`[RUN:transport] dropped a binary frame: ${read.error}`);
      return;
    }
    if (read.kind === BINARY_FRAME_KIND.clientMessage) return;
    const from = read.kind === BINARY_FRAME_KIND.broadcast ? "broadcast" : "direct";
    this.binary.deliver(read.msgType, {
      bytes: read.payload,
      from
    });
  }
  handleActiveClose(socket, code) {
    const state2 = this.findActive(socket);
    if (state2 === null) return;
    const next = decideAfterClose(code, state2.resume);
    this.log(`socket closed code=${code}, then ${next.kind}`);
    switch (next.kind) {
      case "end": {
        const detail = code === REFUSED_CLOSE_CODE || code === MEMBER_REFUSED_CLOSE_CODE ? "room-refused" : code === 4011 ? "ended" : "socket-failed";
        this.end("lost", {
          detail,
          closeCode: code
        });
        return;
      }
      case "resume":
        this.beginResuming(state2, next.resume);
        return;
      default:
        assertNever$1(next);
    }
  }
  beginResuming(state2, resume) {
    var _this$events$onReconn2, _this$events2;
    clearInterval(state2.ping);
    const dial = this.waitToDial(1);
    this.state = {
      kind: "resuming",
      resume,
      attempt: 1,
      dial
    };
    if (state2.worker === "running") (_this$events$onReconn2 = (_this$events2 = this.events).onReconnecting) === null || _this$events$onReconn2 === void 0 || _this$events$onReconn2.call(_this$events2);
  }
  waitToDial(attempt) {
    const delay = readResumeDelay(attempt);
    return {
      kind: "waiting",
      timer: setTimeout(() => this.dial(), delay)
    };
  }
  dial() {
    const state2 = this.state;
    if (state2.kind !== "resuming" || state2.dial.kind !== "waiting") return;
    const socket = new ServerWebSocket(this.url);
    socket.listen({
      onOpen: () => this.sendResume(socket),
      onFrame: (value) => this.answerResume(socket, value),
      onClose: (code) => this.handleResumeClose(socket, code)
    });
    const deadline = setTimeout(() => this.abandonDial(socket), RESUME_HANDSHAKE_TIMEOUT_MS);
    this.state = {
      ...state2,
      dial: {
        kind: "handshaking",
        socket,
        deadline
      }
    };
    this.log(`resume attempt ${state2.attempt}`);
    socket.connect();
  }
  findHandshake(socket) {
    const room = this.state;
    if (room.kind !== "resuming" || room.dial.kind !== "handshaking") return null;
    return room.dial.socket === socket ? {
      room,
      dial: room.dial
    } : null;
  }
  sendResume(socket) {
    const handshake = this.findHandshake(socket);
    if (handshake === null) return;
    socket.send({
      type: "resume",
      resumeKey: handshake.room.resume.resumeKey
    });
  }
  /**
  * A resume's answer is final: `room:resumed` puts the socket back in its seat, and anything else ends the handle.
  * A coded `room:error` is not the answer. The close code that follows it is.
  */
  answerResume(socket, value) {
    var _frame$type;
    const handshake = this.findHandshake(socket);
    if (handshake === null) return;
    const read = readServerMessage(value);
    const frame = this.acceptFrame(read);
    if ((frame === null || frame === void 0 ? void 0 : frame.type) === "room:resumed") {
      this.completeResume(handshake, frame);
      return;
    }
    if ((frame === null || frame === void 0 ? void 0 : frame.type) === "room:ended") {
      const detail = frame.reason === "closed" ? "closed" : "ended";
      this.end(frame.reason, { detail });
      return;
    }
    if ((frame === null || frame === void 0 ? void 0 : frame.type) === "room:error" && frame.code !== void 0) {
      this.log(`resume got room:error ${frame.code}; waiting for the close`);
      return;
    }
    console.error(`[RUN:transport] a resume was answered with ${(_frame$type = frame === null || frame === void 0 ? void 0 : frame.type) !== null && _frame$type !== void 0 ? _frame$type : "an unreadable frame"}`);
    this.end("lost", { detail: "socket-failed" });
  }
  completeResume(handshake, resumed) {
    clearTimeout(handshake.dial.deadline);
    const room = handshake.room;
    this.state = this.activate(handshake.dial.socket, room.resume);
    const change = this.applyResumedClose(resumed.pendingClose);
    this.log(`resumed after ${room.attempt} attempt(s)`);
    try {
      var _this$events$onReconn3, _this$events3;
      (_this$events$onReconn3 = (_this$events3 = this.events).onReconnected) === null || _this$events$onReconn3 === void 0 || _this$events$onReconn3.call(_this$events3, { cause: "socket" });
    } finally {
      this.announceCloseChange(change);
    }
  }
  /** A close the server sent is its answer; anything else means it wasn't reached, so the resume tries again. */
  handleResumeClose(socket, code) {
    const handshake = this.findHandshake(socket);
    if (handshake === null) return;
    clearTimeout(handshake.dial.deadline);
    if (code === INTERNAL_ERROR_CLOSE_CODE) {
      this.end("lost", {
        detail: "socket-failed",
        closeCode: code
      });
      return;
    }
    if (code >= SERVER_CLOSE_CODE_FLOOR) {
      const detail = code === 4011 ? "ended" : code === REFUSED_CLOSE_CODE || code === MEMBER_REFUSED_CLOSE_CODE ? "room-refused" : "socket-failed";
      this.end("lost", {
        detail,
        closeCode: code
      });
      return;
    }
    this.retryResume(handshake.room);
  }
  abandonDial(socket) {
    const handshake = this.findHandshake(socket);
    if (handshake === null) return;
    socket.close();
    this.retryResume(handshake.room);
  }
  retryResume(room) {
    const attempt = room.attempt + 1;
    if (attempt > RESUME_MAX_ATTEMPTS) {
      this.end("lost", {
        detail: "reconnect-exhausted",
        attempts: RESUME_MAX_ATTEMPTS
      });
      return;
    }
    const dial = this.waitToDial(attempt);
    this.state = {
      ...room,
      attempt,
      dial
    };
  }
  /** Ends the handle once: its socket and timers go, then the game hears why. */
  end(reason, info) {
    const state2 = this.state;
    if (state2.kind === "ended" || state2.kind === "left") return;
    this.raw.close();
    this.binary.close();
    this.release(state2);
    this.state = {
      kind: "ended",
      reason
    };
    this.scheduledClose = null;
    this.log(`ended: ${reason}`);
    try {
      var _this$events$onEnded, _this$events4;
      const ending = {
        reason,
        ...(info === null || info === void 0 ? void 0 : info.detail) !== void 0 ? { detail: info.detail } : {},
        ...(info === null || info === void 0 ? void 0 : info.closeCode) !== void 0 ? { closeCode: info.closeCode } : {},
        ...(info === null || info === void 0 ? void 0 : info.attempts) !== void 0 ? { attempts: info.attempts } : {}
      };
      (_this$events$onEnded = (_this$events4 = this.events).onEnded) === null || _this$events$onEnded === void 0 || _this$events$onEnded.call(_this$events4, ending);
    } finally {
      var _this$events$onDiscon, _this$events5;
      (_this$events$onDiscon = (_this$events5 = this.events).onDisconnect) === null || _this$events$onDiscon === void 0 || _this$events$onDiscon.call(_this$events5);
    }
  }
  release(state2) {
    switch (state2.kind) {
      case "active":
        clearInterval(state2.ping);
        state2.socket.close();
        return;
      case "resuming":
        this.releaseDial(state2.dial);
        return;
      default:
        assertNever$1(state2);
    }
  }
  releaseDial(dial) {
    switch (dial.kind) {
      case "waiting":
        clearTimeout(dial.timer);
        return;
      case "handshaking":
        clearTimeout(dial.deadline);
        dial.socket.close();
        return;
      default:
        assertNever$1(dial);
    }
  }
  isLive() {
    return this.state.kind === "active" || this.state.kind === "resuming";
  }
  sendLive(frame) {
    const state2 = this.state;
    if (state2.kind !== "active" || state2.worker !== "running") return;
    state2.socket.send(frame);
  }
  sendPing(socket) {
    const ts = Date.now();
    socket.send({
      type: "ping",
      ts
    });
  }
  /** Closes the old dispatchers so active flushes stop, then restores registered handlers. */
  resetPendingMessageQueues() {
    this.raw.close();
    this.binary.close();
    const raw = new RawMessageDispatcher();
    for (const [msgType, handler] of this.rawHandlers) raw.register(msgType, handler);
    this.raw = raw;
    const binary = new RawMessageDispatcher();
    for (const [msgType, handler] of this.binaryHandlers) binary.register(msgType, (delivery) => handler(delivery.bytes, delivery.from));
    this.binary = binary;
  }
  /** Unknown and malformed frames are logged as errors and go no further. */
  acceptFrame(read) {
    switch (read.kind) {
      case "frame":
        return read.frame;
      case "unknown":
        console.error(`[RUN:transport] dropped an unknown server frame: ${read.type}`);
        return null;
      case "invalid":
        console.error(`[RUN:transport] dropped a server frame: ${read.error}`);
        return null;
      default:
        return assertNever$1(read);
    }
  }
  onMessageReceived(msg) {
    if (msg.type !== "pong") this.log(`handleMessage type=${msg.type}`);
    switch (msg.type) {
      case "room:broadcast":
        this.onBroadcastMessageReceived(msg);
        return;
      case "room:sendTo":
        this.onSendToMessageReceived(msg);
        return;
      case "room:lock":
        this.onLockMessageReceived();
        return;
      case "room:unlock":
        this.onUnlockMessageReceived();
        return;
      case "room:playerJoined":
        this.onPlayerJoinedMessageReceived(msg);
        return;
      case "room:playerLeft":
        this.onPlayerLeftMessageReceived(msg);
        return;
      case "room:playerDisconnected":
      case "room:playerReconnected":
        this.log(`${msg.type} id=${msg.playerId}`);
        return;
      case "room:error":
        this.onErrorMessageReceived(msg);
        return;
      case "room:reconnecting":
        this.onWorkerRecovering();
        return;
      case "room:reconnected":
        this.onWorkerRecovered();
        return;
      case "room:moved":
        this.onMovedMessageReceived(msg);
        return;
      case "room:closing":
        this.onClosingMessageReceived(msg);
        return;
      case "room:closeCancelled":
        this.onCloseCancelledMessageReceived(msg);
        return;
      case "room:closed":
        this.log(`close ${msg.closeId} ended the room`);
        this.end("closed", { detail: "closed" });
        return;
      case "room:ended": {
        const detail = msg.reason === "closed" ? "closed" : "ended";
        this.end(msg.reason, { detail });
        return;
      }
      case "pong":
        this.onPongMessageReceived(msg);
        return;
      case "chat:message":
        var _this$events$onChat, _this$events6;
        (_this$events$onChat = (_this$events6 = this.events).onChat) === null || _this$events$onChat === void 0 || _this$events$onChat.call(_this$events6, msg.data);
        return;
      case "chat:history":
        var _this$events$onChatHi, _this$events7;
        (_this$events$onChatHi = (_this$events7 = this.events).onChatHistory) === null || _this$events$onChatHi === void 0 || _this$events$onChatHi.call(_this$events7, msg.data.messages);
        return;
      case "room:joined":
      case "room:resumed":
      case "matchmaking:pending":
      case "matchmaking:idle":
      case "matchmaking:cancelled":
        console.error(`[RUN:transport] dropped ${msg.type}, which an active room never receives`);
        return;
      default:
        assertNever$1(msg);
    }
  }
  onBroadcastMessageReceived(msg) {
    var _this$events$onMessag, _this$events10;
    this.log(`broadcast msgType=${msg.msgType}`);
    if (this.raw.deliver(msg.msgType, msg.data)) return;
    if (msg.msgType === "world:delta") {
      var _this$events$onDelta, _this$events8, _data$delta;
      const data = msg.data;
      (_this$events$onDelta = (_this$events8 = this.events).onDelta) === null || _this$events$onDelta === void 0 || _this$events$onDelta.call(_this$events8, (_data$delta = data === null || data === void 0 ? void 0 : data.delta) !== null && _data$delta !== void 0 ? _data$delta : msg.data);
      return;
    }
    if (msg.msgType === "world:resync") {
      var _this$events$onResync, _this$events9, _data$reason;
      const data = msg.data;
      (_this$events$onResync = (_this$events9 = this.events).onResync) === null || _this$events$onResync === void 0 || _this$events$onResync.call(_this$events9, (_data$reason = data === null || data === void 0 ? void 0 : data.reason) !== null && _data$reason !== void 0 ? _data$reason : "resync");
      return;
    }
    const message = this.toMessage(msg.msgType, msg.data);
    (_this$events$onMessag = (_this$events10 = this.events).onMessage) === null || _this$events$onMessag === void 0 || _this$events$onMessag.call(_this$events10, message);
  }
  onSendToMessageReceived(msg) {
    var _this$events$onPrivat, _this$events11;
    this.log(`sendTo msgType=${msg.msgType}`);
    if (this.raw.deliver(msg.msgType, msg.data)) return;
    const message = this.toMessage(msg.msgType, msg.data);
    (_this$events$onPrivat = (_this$events11 = this.events).onPrivateMessage) === null || _this$events$onPrivat === void 0 || _this$events$onPrivat.call(_this$events11, message);
  }
  toMessage(msgType, data) {
    return {
      ...data,
      type: msgType
    };
  }
  onLockMessageReceived() {
    var _this$events$onLock, _this$events12;
    this._locked = true;
    (_this$events$onLock = (_this$events12 = this.events).onLock) === null || _this$events$onLock === void 0 || _this$events$onLock.call(_this$events12);
  }
  onUnlockMessageReceived() {
    var _this$events$onUnlock, _this$events13;
    this._locked = false;
    (_this$events$onUnlock = (_this$events13 = this.events).onUnlock) === null || _this$events$onUnlock === void 0 || _this$events$onUnlock.call(_this$events13);
  }
  onPlayerJoinedMessageReceived(msg) {
    var _this$events$onPlayer, _this$events14;
    const player = {
      id: msg.playerId,
      username: msg.username,
      avatarUrl: msg.avatarUrl
    };
    this.playersById.set(msg.playerId, player);
    (_this$events$onPlayer = (_this$events14 = this.events).onPlayerJoined) === null || _this$events$onPlayer === void 0 || _this$events$onPlayer.call(_this$events14, player);
  }
  onPlayerLeftMessageReceived(msg) {
    var _this$events$onPlayer2, _this$events15;
    this.playersById.delete(msg.playerId);
    (_this$events$onPlayer2 = (_this$events15 = this.events).onPlayerLeft) === null || _this$events$onPlayer2 === void 0 || _this$events$onPlayer2.call(_this$events15, msg.playerId);
  }
  onErrorMessageReceived(msg) {
    var _this$events$onError, _this$events16;
    this.log(`error: ${msg.message}`);
    (_this$events$onError = (_this$events16 = this.events).onError) === null || _this$events$onError === void 0 || _this$events$onError.call(_this$events16, msg.message, msg.code !== void 0 ? { code: msg.code } : {});
  }
  onWorkerRecovering() {
    var _this$events$onReconn4, _this$events17;
    const state2 = this.state;
    if (state2.kind !== "active" || state2.worker === "recovering") return;
    this.state = {
      ...state2,
      worker: "recovering"
    };
    (_this$events$onReconn4 = (_this$events17 = this.events).onReconnecting) === null || _this$events$onReconn4 === void 0 || _this$events$onReconn4.call(_this$events17);
  }
  onWorkerRecovered() {
    var _this$events$onReconn5, _this$events18;
    const state2 = this.state;
    if (state2.kind !== "active" || state2.worker === "running") return;
    this.state = {
      ...state2,
      worker: "running"
    };
    (_this$events$onReconn5 = (_this$events18 = this.events).onReconnected) === null || _this$events$onReconn5 === void 0 || _this$events$onReconn5.call(_this$events18, { cause: "worker" });
  }
  onMovedMessageReceived(msg) {
    const state2 = this.state;
    if (state2.kind !== "active") return;
    this.log(`moved to room=${msg._roomId} code=${msg.roomCode}`);
    const resume = readResumeCapability(msg);
    this.state = {
      ...state2,
      resume
    };
    this.roomCode = msg.roomCode;
    this.roomId = msg._roomId;
    this.persistentKey = msg.persistentKey;
    const isCloseDropped = this.scheduledClose !== null;
    this.scheduledClose = null;
    try {
      var _this$events$onMoved, _this$events19;
      (_this$events$onMoved = (_this$events19 = this.events).onMoved) === null || _this$events$onMoved === void 0 || _this$events$onMoved.call(_this$events19, msg._roomId);
    } finally {
      var _this$events$onCloseC, _this$events20;
      if (isCloseDropped && this.isLive()) (_this$events$onCloseC = (_this$events20 = this.events).onCloseCancelled) === null || _this$events$onCloseC === void 0 || _this$events$onCloseC.call(_this$events20, "cancelled");
    }
  }
  onClosingMessageReceived(msg) {
    this.log(`close ${msg.closeId} in ${msg.remainingMs}ms (server closeAt=${msg.closeAt})`);
    const change = this.scheduleClose(msg.closeId, msg.remainingMs);
    this.announceCloseChange(change);
  }
  onCloseCancelledMessageReceived(msg) {
    var _this$scheduledClose2, _this$events$onCloseC2, _this$events21;
    if (((_this$scheduledClose2 = this.scheduledClose) === null || _this$scheduledClose2 === void 0 ? void 0 : _this$scheduledClose2.closeId) !== msg.closeId) return;
    this.scheduledClose = null;
    this.log(`close ${msg.closeId} cancelled (${msg.reason})`);
    (_this$events$onCloseC2 = (_this$events21 = this.events).onCloseCancelled) === null || _this$events$onCloseC2 === void 0 || _this$events$onCloseC2.call(_this$events21, msg.reason);
  }
  /** The countdown the server holds for the room now. A cancel it sent while we were away never reached us. */
  applyResumedClose(pending) {
    if (pending !== null) return this.scheduleClose(pending.closeId, pending.remainingMs);
    if (this.scheduledClose === null) return { kind: "unchanged" };
    this.scheduledClose = null;
    return { kind: "cancelled" };
  }
  /** Turns the time left into a deadline on this device's clock. A close seen before only moves its deadline. */
  scheduleClose(closeId, remainingMs) {
    var _this$scheduledClose3;
    const closeAt = Date.now() + remainingMs;
    const isNewClose = ((_this$scheduledClose3 = this.scheduledClose) === null || _this$scheduledClose3 === void 0 ? void 0 : _this$scheduledClose3.closeId) !== closeId;
    this.scheduledClose = {
      closeId,
      pending: { closeAt }
    };
    if (!isNewClose) return { kind: "unchanged" };
    return {
      kind: "scheduled",
      close: {
        closeAt,
        remainingMs
      }
    };
  }
  announceCloseChange(change) {
    if (!this.isLive()) return;
    switch (change.kind) {
      case "unchanged":
        return;
      case "cancelled":
        var _this$events$onCloseC3, _this$events22;
        (_this$events$onCloseC3 = (_this$events22 = this.events).onCloseCancelled) === null || _this$events$onCloseC3 === void 0 || _this$events$onCloseC3.call(_this$events22, "cancelled");
        return;
      case "scheduled":
        var _this$events$onCloseS, _this$events23;
        (_this$events$onCloseS = (_this$events23 = this.events).onCloseScheduled) === null || _this$events$onCloseS === void 0 || _this$events$onCloseS.call(_this$events23, change.close);
        return;
      default:
        assertNever$1(change);
    }
  }
  onPongMessageReceived(msg) {
    const now = Date.now();
    const rtt = now - msg.ts;
    this._latency = Math.round(rtt / 2);
    this._serverTimeOffset = msg.serverTs - now + this._latency;
  }
  log(msg) {
    if (RundotServerRoom2.debug) console.warn(`[RUN:transport] ${msg}`);
  }
};
function readResumeCapability(fields) {
  if (fields.resumeKey === void 0) return LEGACY_SEAT;
  return {
    kind: "resumable",
    hostingId: fields.hostingId,
    resumeKey: fields.resumeKey
  };
}
function decideAfterClose(code, resume) {
  if (code === 4011 || code === REFUSED_CLOSE_CODE || code === MEMBER_REFUSED_CLOSE_CODE) return { kind: "end" };
  switch (resume.kind) {
    case "legacy":
      return { kind: "end" };
    case "resumable":
      return {
        kind: "resume",
        resume
      };
    default:
      return assertNever$1(resume);
  }
}
function readResumeDelay(attempt) {
  const delay = Math.min(RESUME_INITIAL_DELAY_MS * 2 ** (attempt - 1), RESUME_MAX_DELAY_MS);
  const jitter = Math.random() * (delay / 2);
  return delay / 2 + jitter;
}
function assertNever$1(value) {
  throw new Error(`Unhandled client room case ${JSON.stringify(value)}`);
}
var STAGED_ADMISSION_CAPABILITY = "staged-admission";
function isValidAirlockTicket(value, nowMs2) {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
  const rec = value;
  return rec.v === 1 && typeof rec.ticketId === "string" && rec.ticketId.length > 0 && typeof rec.gameId === "string" && rec.gameId.length > 0 && typeof rec.destinationRoomId === "string" && rec.destinationRoomId.length > 0 && typeof rec.handoffId === "string" && rec.handoffId.length > 0 && typeof rec.admissionId === "string" && rec.admissionId.length > 0 && typeof rec.squadId === "string" && rec.squadId.length > 0 && typeof rec.profileId === "string" && rec.profileId.length > 0 && typeof rec.slot === "number" && Number.isInteger(rec.slot) && rec.slot >= 0 && typeof rec.runtimeDigest === "string" && rec.runtimeDigest.length > 0 && typeof rec.manifestHash === "string" && rec.manifestHash.length > 0 && typeof rec.expiresAtMs === "number" && Number.isInteger(rec.expiresAtMs) && rec.expiresAtMs > 0 && (nowMs2 === void 0 || rec.expiresAtMs > nowMs2) && typeof rec.nonce === "string" && rec.nonce.length > 0 && typeof rec.signature === "string" && /^[0-9a-f]{64}$/i.test(rec.signature);
}
async function joinRoomWithAirlockTicket(multiplayer, ticket, opts) {
  if (!isValidAirlockTicket(ticket, Date.now())) throw new Error("joinRoomWithAirlockTicket: invalid or expired airlock ticket");
  if (typeof multiplayer.joinRoomById !== "function") throw new Error("joinRoomWithAirlockTicket: multiplayer host does not support joinRoomById");
  return multiplayer.joinRoomById(ticket.destinationRoomId, {
    ...opts,
    airlockTicket: ticket
  });
}
var logged = false;
function maybeLogPlaygroundDuplicateSessionHint(code) {
  if (code !== "DUPLICATE_SESSION" || logged) return;
  if (typeof globalThis === "undefined") return;
  const playground = globalThis.__RUNDOT_GAME_PLAYGROUND__;
  if (!(playground === null || playground === void 0 ? void 0 : playground.enabled)) return;
  logged = true;
  console.warn('[RUN:playground] DUPLICATE_SESSION: two clients joined with the SAME player identity. Every browser instance sharing one playground base identity (one Google account or one pk_ key) needs its own player. Canonical fixes (see "Test multiple players" in the playground docs):\n  \u2022 Same browser: open players as tabs in one window \u2014 distinct players are assigned automatically.\n  \u2022 Separate browsers/profiles/automation contexts: pin each one with a distinct value, e.g. ?rundotPlayer=player2 (any [a-zA-Z0-9_]{1,32} value, unique per instance).');
}
function assertClientCapabilityName(name) {
  if (typeof name !== "string" || name.length === 0) throw new TypeError(`addClientCapability: the name must be a non-empty string, got ${name === null ? "null" : typeof name}${typeof name === "string" ? " (empty)" : ""}`);
}
var CONNECT_TIMEOUT_MS = 15e3;
var MATCHMAKE_TIMEOUT_MS = 12e4;
var MATCHMAKE_POLL_INTERVAL_MS = 1e3;
var DUPLICATE_SESSION_RETRY_DELAY_MS = 1500;
var RETRYABLE_JOIN_CODES = /* @__PURE__ */ new Set([
  "ROOM_HOSTED_ELSEWHERE",
  "ROOM_CLOSING",
  "DISCONNECTED"
]);
var JOIN_MAX_RETRIES = 8;
var FIXED_CLIENT_CAPABILITIES = [BINARY_FRAMES_CAPABILITY, STAGED_ADMISSION_CAPABILITY];
var WsMultiplayerApi = class {
  constructor(config) {
    var _config$inputOwnershi;
    _defineProperty(this, "serverUrl", void 0);
    _defineProperty(this, "ticketProvider", void 0);
    _defineProperty(this, "inputOwnershipSupport", void 0);
    _defineProperty(this, "listUserRooms", void 0);
    _defineProperty(this, "listPublicRoomsRpc", void 0);
    _defineProperty(this, "inviteToRoom", void 0);
    _defineProperty(this, "stagedAdmissionRpc", void 0);
    _defineProperty(this, "addedCapabilities", /* @__PURE__ */ new Set());
    this.serverUrl = config.serverUrl;
    this.ticketProvider = config.ticketProvider;
    this.inputOwnershipSupport = (_config$inputOwnershi = config.inputOwnershipSupport) !== null && _config$inputOwnershi !== void 0 ? _config$inputOwnershi : true;
    this.listUserRooms = config.listUserRooms;
    this.listPublicRoomsRpc = config.listPublicRooms;
    this.inviteToRoom = config.inviteToRoom;
    this.stagedAdmissionRpc = config.stagedAdmission;
  }
  addClientCapability(name) {
    assertClientCapabilityName(name);
    if (FIXED_CLIENT_CAPABILITIES.includes(name)) return;
    this.addedCapabilities.add(name);
  }
  async createRoom(roomType, opts) {
    return this.joinRoom(buildRoomRequest(roomType, "create", opts), void 0, opts === null || opts === void 0 ? void 0 : opts.signal, void 0, opts === null || opts === void 0 ? void 0 : opts.loadout);
  }
  async joinRoomByCode(code, opts) {
    return this.joinRoom({
      roomType: "",
      action: "joinByCode",
      roomCode: code
    }, void 0, opts === null || opts === void 0 ? void 0 : opts.signal, opts === null || opts === void 0 ? void 0 : opts.airlockTicket, opts === null || opts === void 0 ? void 0 : opts.loadout);
  }
  async joinRoomById(roomId, opts) {
    return this.joinRoom({
      roomType: "",
      action: "joinRoom",
      roomId
    }, void 0, opts === null || opts === void 0 ? void 0 : opts.signal, opts === null || opts === void 0 ? void 0 : opts.airlockTicket, opts === null || opts === void 0 ? void 0 : opts.loadout);
  }
  async listPublicRooms(options) {
    if (!this.listPublicRoomsRpc) {
      const error = /* @__PURE__ */ new Error("Public room directory listing is not supported by this host");
      error.code = PUBLIC_ROOMS_UNSUPPORTED;
      throw error;
    }
    return this.listPublicRoomsRpc(options);
  }
  async joinOrCreateRoom(roomType, opts) {
    return this.joinRoom(buildRoomRequest(roomType, "joinOrCreate", opts), void 0, opts === null || opts === void 0 ? void 0 : opts.signal, void 0, opts === null || opts === void 0 ? void 0 : opts.loadout);
  }
  async matchmakeRoom(roomType, opts) {
    return this.joinRoom({
      roomType,
      action: "matchmake",
      criteria: opts === null || opts === void 0 ? void 0 : opts.criteria
    }, opts, opts === null || opts === void 0 ? void 0 : opts.signal, void 0, opts === null || opts === void 0 ? void 0 : opts.loadout);
  }
  async getUserRooms(options) {
    if (!this.listUserRooms) throw new Error("getUserRooms is not available in this environment");
    return this.listUserRooms(options);
  }
  async invitePlayers(roomId, recipientProfileIds, opts) {
    if (!this.inviteToRoom) throw new MultiplayerUnavailableError();
    return this.inviteToRoom(roomId, recipientProfileIds, opts);
  }
  requireStagedAdmissionRpc() {
    if (!this.stagedAdmissionRpc) {
      const error = /* @__PURE__ */ new Error("Staged squad admission is not supported by this host");
      error.code = STAGED_ADMISSION_UNSUPPORTED;
      throw error;
    }
    return this.stagedAdmissionRpc;
  }
  async createStagedLobby(req) {
    if (!req.roomType || !Number.isInteger(req.expectedSeats) || req.expectedSeats < 1) throw new Error("createStagedLobby: roomType and positive integer expectedSeats are required");
    return this.requireStagedAdmissionRpc().createLobby(req);
  }
  async commitStagedLobby(req) {
    if (!req.lobbyId || !req.idempotencyKey) throw new Error("commitStagedLobby: lobbyId and idempotencyKey are required");
    const response = await this.requireStagedAdmissionRpc().commitLobby(req);
    if (!isValidAirlockTicket(response.ticket)) throw new Error("commitStagedLobby: server returned an invalid airlock ticket");
    return response;
  }
  async transferStagedLobby(req) {
    if (!req.targetLobbyId || !req.sourceRoomId || !req.idempotencyKey) throw new Error("transferStagedLobby: targetLobbyId, sourceRoomId, and idempotencyKey are required");
    const response = await this.requireStagedAdmissionRpc().transferLobby(req);
    if (!isValidAirlockTicket(response.ticket)) throw new Error("transferStagedLobby: server returned an invalid airlock ticket");
    return response;
  }
  async cancelStagedLobby(req) {
    if (!req.lobbyId) throw new Error("cancelStagedLobby: lobbyId is required");
    return this.requireStagedAdmissionRpc().cancelLobby(req);
  }
  async joinRoomWithAirlockTicket(ticket, opts) {
    return joinRoomWithAirlockTicket(this, ticket, opts);
  }
  async joinRoom(req, matchmake, signal, airlockTicket, loadout) {
    const budget = createJoinBudget(req, matchmake);
    let retries = 0;
    for (let attempt = 0; ; attempt++) {
      if (signal === null || signal === void 0 ? void 0 : signal.aborted) throw readAbortReason(signal);
      if (readAttemptTimeoutMs(budget) === 0) throw new Error(budget.timeoutMessage);
      const issued = await settleWithin(budget, signal !== void 0 ? this.ticketProvider.requestTicket(req, { signal }) : this.ticketProvider.requestTicket(req), signal);
      if (signal === null || signal === void 0 ? void 0 : signal.aborted) throw readAbortReason(signal);
      const timeoutMs = readAttemptTimeoutMs(budget);
      if (timeoutMs === 0) throw new Error(budget.timeoutMessage);
      const outcome = await this.attemptRoomJoin(req, issued, timeoutMs, budget.timeoutMessage, matchmake, signal, airlockTicket, loadout);
      if (outcome.kind === "joined") {
        if (signal === null || signal === void 0 ? void 0 : signal.aborted) {
          outcome.room.leave();
          throw readAbortReason(signal);
        }
        return outcome.room;
      }
      if (signal === null || signal === void 0 ? void 0 : signal.aborted) throw readAbortReason(signal);
      if (outcome.code === "ABORTED") throw outcome.error;
      if (outcome.code === "DUPLICATE_SESSION" && attempt === 0) {
        console.warn(`[WsMultiplayerApi] DUPLICATE_SESSION, retrying join in ${DUPLICATE_SESSION_RETRY_DELAY_MS}ms...`);
        await waitWithin(budget, DUPLICATE_SESSION_RETRY_DELAY_MS, signal);
        continue;
      }
      if (RETRYABLE_JOIN_CODES.has(outcome.code) && retries < JOIN_MAX_RETRIES) {
        const delayMs = readJoinRetryDelayMs(retries);
        retries++;
        console.warn(`[WsMultiplayerApi] ${outcome.code}, retrying join ${retries}/${JOIN_MAX_RETRIES} in ${delayMs}ms...`);
        await waitWithin(budget, delayMs, signal);
        continue;
      }
      throw outcome.error;
    }
  }
  /**
  * Matchmaking (Req 18) parks the socket in the server lobby: while the server
  * reports `matchmaking:pending` the client polls the pool until `room:joined`.
  */
  attemptRoomJoin(req, issued, timeoutMs, timeoutMessage, matchmake, signal, airlockTicket, loadout) {
    var _issued$wsUrl, _matchmake$pollInterv;
    const isMatchmake = req.action === "matchmake";
    const authMessage = {
      type: "auth",
      protocolVersion: 1,
      ...this.inputOwnershipSupport ? { syncplayInputOwnership: "adopt" } : {},
      capabilities: [...FIXED_CLIENT_CAPABILITIES, ...this.addedCapabilities],
      ticket: issued.ticket,
      ...airlockTicket ? { airlockTicket } : {},
      ...loadout ? { loadout } : {},
      roomType: req.roomType,
      action: req.action,
      roomCode: req.roomCode
    };
    const socket = new ServerWebSocket((_issued$wsUrl = issued.wsUrl) !== null && _issued$wsUrl !== void 0 ? _issued$wsUrl : this.buildLaunchWsUrl());
    const pollIntervalMs = (_matchmake$pollInterv = matchmake === null || matchmake === void 0 ? void 0 : matchmake.pollIntervalMs) !== null && _matchmake$pollInterv !== void 0 ? _matchmake$pollInterv : MATCHMAKE_POLL_INTERVAL_MS;
    const poller = isMatchmake ? new MatchmakePoller(socket, pollIntervalMs) : void 0;
    return attemptJoin({
      socket,
      authMessage,
      timeoutMs,
      timeoutMessage,
      disconnectMessage: "Connection closed before the room was joined",
      signal,
      onFrame: (value) => classifyRoomFrame(value, socket, poller),
      onFinish: (outcome) => {
        poller === null || poller === void 0 || poller.stop();
        if (isMatchmake && outcome.kind === "failed" && (outcome.code === "TIMEOUT" || outcome.code === "ABORTED")) socket.send({
          type: "message",
          msgType: "matchmaking:cancel",
          data: {}
        });
      }
    });
  }
  buildLaunchWsUrl() {
    return roomServerWsUrl(typeof this.serverUrl === "function" ? this.serverUrl() : this.serverUrl);
  }
};
function createJoinBudget(req, matchmake) {
  var _matchmake$matchmakeT;
  if (req.action !== "matchmake") return {
    kind: "perAttempt",
    timeoutMs: CONNECT_TIMEOUT_MS,
    timeoutMessage: "Connection timeout"
  };
  const timeoutMs = (_matchmake$matchmakeT = matchmake === null || matchmake === void 0 ? void 0 : matchmake.matchmakeTimeoutMs) !== null && _matchmake$matchmakeT !== void 0 ? _matchmake$matchmakeT : MATCHMAKE_TIMEOUT_MS;
  return {
    kind: "deadline",
    at: Date.now() + timeoutMs,
    timeoutMessage: "Matchmaking timeout \u2014 no opponent found"
  };
}
function readAttemptTimeoutMs(budget) {
  switch (budget.kind) {
    case "perAttempt":
      return budget.timeoutMs;
    case "deadline": {
      const remainingMs = budget.at - Date.now();
      return Math.max(0, remainingMs);
    }
    default:
      return assertNever(budget);
  }
}
function settleWithin(budget, work, signal) {
  if (signal === null || signal === void 0 ? void 0 : signal.aborted) {
    work.catch(() => void 0);
    return Promise.reject(readAbortReason(signal));
  }
  const timed = budget.kind === "perAttempt" ? work : settleBefore(budget, work);
  if (signal === void 0) return timed;
  return new Promise((resolve, reject2) => {
    const onAbort = () => {
      reject2(readAbortReason(signal));
    };
    signal.addEventListener("abort", onAbort, { once: true });
    timed.then((value) => {
      signal.removeEventListener("abort", onAbort);
      resolve(value);
    }, (error) => {
      signal.removeEventListener("abort", onAbort);
      reject2(error);
    });
  });
}
function settleBefore(budget, work) {
  const remainingMs = readAttemptTimeoutMs(budget);
  return new Promise((resolve, reject2) => {
    const timer = setTimeout(() => reject2(new Error(budget.timeoutMessage)), remainingMs);
    work.then((value) => {
      clearTimeout(timer);
      resolve(value);
    }, (error) => {
      clearTimeout(timer);
      reject2(error);
    });
  });
}
function waitWithin(budget, delayMs, signal) {
  if (signal === null || signal === void 0 ? void 0 : signal.aborted) return Promise.reject(readAbortReason(signal));
  const remainingMs = readAttemptTimeoutMs(budget);
  return wait(Math.min(delayMs, remainingMs), signal);
}
function readJoinRetryDelayMs(retry) {
  const jitter = Math.floor(Math.random() * 250);
  return Math.min(250 * 2 ** retry, 4e3) + jitter;
}
function classifyRoomFrame(value, socket, poller) {
  const read = readServerMessage(value);
  switch (read.kind) {
    case "frame":
      return classifyRoomMessage(read.frame, socket, poller);
    case "unknown":
      console.error(`[WsMultiplayerApi] dropped an unknown server frame while joining: ${read.type}`);
      return;
    case "invalid":
      return failed("INVALID_FRAME", read.error);
    default:
      return assertNever(read);
  }
}
function classifyRoomMessage(msg, socket, poller) {
  switch (msg.type) {
    case "room:joined":
      return {
        kind: "joined",
        room: new RundotServerRoom(msg, socket)
      };
    case "room:error":
      var _msg$code;
      maybeLogPlaygroundDuplicateSessionHint(msg.code);
      console.error(`[WsMultiplayerApi] room:error code=${msg.code} message=${msg.message}`);
      return failed((_msg$code = msg.code) !== null && _msg$code !== void 0 ? _msg$code : "ROOM_ERROR", msg.message);
    case "room:ended":
      return failed("ROOM_CLOSING", `The room ended during the join (${msg.reason})`);
    case "matchmaking:pending":
      poller === null || poller === void 0 || poller.onPending();
      return;
    case "matchmaking:idle":
      return failed("MATCHMAKING_IDLE", "Matchmaking is no longer active (pool expired or cancelled)");
    case "matchmaking:cancelled":
      return failed("MATCHMAKING_CANCELLED", "Matchmaking cancelled");
    case "room:broadcast":
    case "room:sendTo":
    case "room:lock":
    case "room:unlock":
    case "room:playerJoined":
    case "room:playerLeft":
    case "room:playerDisconnected":
    case "room:playerReconnected":
    case "pong":
    case "room:moved":
    case "room:reconnecting":
    case "room:reconnected":
    case "room:resumed":
    case "room:closing":
    case "room:closeCancelled":
    case "room:closed":
    case "chat:message":
    case "chat:history":
      return;
    default:
      return assertNever(msg);
  }
}
function attemptJoin(attempt) {
  const socket = attempt.socket;
  const signal = attempt.signal;
  if (signal === null || signal === void 0 ? void 0 : signal.aborted) return Promise.resolve({
    kind: "failed",
    code: "ABORTED",
    error: readAbortReason(signal)
  });
  return new Promise((resolve) => {
    let finished = false;
    const timer = setTimeout(() => finish(failed("TIMEOUT", attempt.timeoutMessage)), attempt.timeoutMs);
    const onAbort = () => {
      finish({
        kind: "failed",
        code: "ABORTED",
        error: readAbortReason(signal)
      });
    };
    function finish(outcome) {
      var _attempt$onFinish;
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      signal === null || signal === void 0 || signal.removeEventListener("abort", onAbort);
      (_attempt$onFinish = attempt.onFinish) === null || _attempt$onFinish === void 0 || _attempt$onFinish.call(attempt, outcome);
      if (outcome.kind === "failed") socket.close();
      resolve(outcome);
    }
    socket.listen({
      onOpen: () => socket.send(attempt.authMessage),
      onFrame: (value) => {
        if (finished) return;
        const outcome = attempt.onFrame(value);
        if (outcome) finish(outcome);
      },
      onClose: (code) => finish(code === 4011 ? failed("ROOM_CLOSING", "The room ended during the join") : failed("DISCONNECTED", attempt.disconnectMessage))
    });
    signal === null || signal === void 0 || signal.addEventListener("abort", onAbort, { once: true });
    socket.connect();
  });
}
function buildRoomRequest(roomType, action, opts) {
  return {
    roomType,
    action,
    criteria: opts === null || opts === void 0 ? void 0 : opts.criteria,
    createOptions: opts === null || opts === void 0 ? void 0 : opts.createOptions,
    persistentKey: opts === null || opts === void 0 ? void 0 : opts.persistentKey
  };
}
var MatchmakePoller = class {
  constructor(socket, intervalMs) {
    this.socket = socket;
    this.intervalMs = intervalMs;
    _defineProperty(this, "timer", null);
    _defineProperty(this, "stopped", false);
    _defineProperty(this, "poll", {
      type: "message",
      msgType: "matchmaking:poll",
      data: {}
    });
  }
  onPending() {
    if (this.stopped || this.timer !== null) return;
    this.timer = setTimeout(() => {
      this.timer = null;
      if (this.stopped) return;
      this.socket.send(this.poll);
    }, this.intervalMs);
  }
  stop() {
    this.stopped = true;
    if (this.timer !== null) clearTimeout(this.timer);
    this.timer = null;
  }
};
function failed(code, message) {
  const error = new Error(message);
  error.code = code;
  return {
    kind: "failed",
    code,
    error
  };
}
function readAbortReason(signal) {
  return signal === void 0 ? /* @__PURE__ */ new Error("This operation was aborted") : signal.reason;
}
function wait(ms, signal) {
  if (signal === null || signal === void 0 ? void 0 : signal.aborted) return Promise.reject(readAbortReason(signal));
  return new Promise((resolve, reject2) => {
    const onAbort = () => {
      clearTimeout(timer);
      reject2(readAbortReason(signal));
    };
    const timer = setTimeout(() => {
      signal === null || signal === void 0 || signal.removeEventListener("abort", onAbort);
      resolve();
    }, ms);
    signal === null || signal === void 0 || signal.addEventListener("abort", onAbort, { once: true });
  });
}
function assertNever(value) {
  throw new Error(`Unhandled join case ${JSON.stringify(value)}`);
}
function roomServerWsUrl(origin) {
  const url = new URL("/ws", origin);
  if (url.protocol === "http:") url.protocol = "ws:";
  else if (url.protocol === "https:") url.protocol = "wss:";
  else if (url.protocol !== "ws:" && url.protocol !== "wss:") throw new Error("Invalid room server origin");
  return url.href;
}
var TICKET_NETWORK_FAILED = "TICKET_NETWORK_FAILED";
function toTicketFetchError(error, signal) {
  if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true) return signal.reason;
  if (error instanceof TypeError) return Object.assign(new Error(`Ticket request failed: ${error.message}`, { cause: error }), { code: TICKET_NETWORK_FAILED });
  return error;
}
var UnavailableMultiplayerApi = class {
  /**
  * This API sends no auth frame, so it keeps no name. It does not throw
  * MultiplayerUnavailableError: the join that follows reports that error.
  */
  addClientCapability(name) {
    assertClientCapabilityName(name);
  }
  async createRoom() {
    throw new MultiplayerUnavailableError();
  }
  async joinRoomByCode() {
    throw new MultiplayerUnavailableError();
  }
  async joinRoomById() {
    throw new MultiplayerUnavailableError();
  }
  async joinOrCreateRoom() {
    throw new MultiplayerUnavailableError();
  }
  async matchmakeRoom() {
    throw new MultiplayerUnavailableError();
  }
  async getUserRooms() {
    throw new MultiplayerUnavailableError();
  }
  async listPublicRooms() {
    throw new MultiplayerUnavailableError();
  }
  async invitePlayers() {
    throw new MultiplayerUnavailableError();
  }
  async createStagedLobby() {
    throw new MultiplayerUnavailableError();
  }
  async commitStagedLobby() {
    throw new MultiplayerUnavailableError();
  }
  async transferStagedLobby() {
    throw new MultiplayerUnavailableError();
  }
  async cancelStagedLobby() {
    throw new MultiplayerUnavailableError();
  }
  async joinRoomWithAirlockTicket() {
    throw new MultiplayerUnavailableError();
  }
};
var MAX_CRITERIA_KEYS = 16;
var MAX_CRITERIA_VALUE_LENGTH = 256;
var MAX_METADATA_KEYS = 32;
function isPlainObject(v) {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}
function validateRoomOptions(opts) {
  if (!opts) return;
  if (opts.criteria !== void 0) {
    if (!isPlainObject(opts.criteria)) throw new Error("criteria must be an object");
    const entries = Object.entries(opts.criteria);
    if (entries.length > MAX_CRITERIA_KEYS) throw new Error(`criteria may not exceed ${MAX_CRITERIA_KEYS} keys`);
    for (const [key, value] of entries) {
      if (typeof value !== "string" && typeof value !== "number") throw new Error(`criteria value for "${key}" must be a string or number`);
      if (typeof value === "string" && value.length > MAX_CRITERIA_VALUE_LENGTH) throw new Error(`criteria value for "${key}" is too long`);
    }
  }
  if (opts.createOptions !== void 0) {
    const co = opts.createOptions;
    if (!isPlainObject(co)) throw new Error("createOptions must be an object");
    if (co.maxPlayers !== void 0) {
      if (typeof co.maxPlayers !== "number" || !Number.isInteger(co.maxPlayers) || co.maxPlayers <= 0) throw new Error("createOptions.maxPlayers must be a positive integer");
    }
    if (co.isPrivate !== void 0 && typeof co.isPrivate !== "boolean") throw new Error("createOptions.isPrivate must be a boolean");
    if (co.metadata !== void 0) {
      if (!isPlainObject(co.metadata)) throw new Error("createOptions.metadata must be an object");
      if (Object.keys(co.metadata).length > MAX_METADATA_KEYS) throw new Error(`createOptions.metadata may not exceed ${MAX_METADATA_KEYS} keys`);
    }
  }
  if (opts.persistentKey !== void 0 && (typeof opts.persistentKey !== "string" || opts.persistentKey.length === 0)) throw new Error("persistentKey must be a non-empty string");
}
var FAKE_PROFILE_SESSION_KEY = "__rundot_fake_tab_profile__";
function getOrCreateFakeTabProfile() {
  try {
    const stored = typeof sessionStorage !== "undefined" ? sessionStorage.getItem(FAKE_PROFILE_SESSION_KEY) : null;
    if (stored) return JSON.parse(stored);
  } catch {
  }
  const suffix = Math.random().toString(16).slice(2, 6);
  const profile = {
    id: `dev-tab-${suffix}`,
    username: `Dev Player ${suffix.toUpperCase()}`,
    avatarUrl: null
  };
  try {
    if (typeof sessionStorage !== "undefined") sessionStorage.setItem(FAKE_PROFILE_SESSION_KEY, JSON.stringify(profile));
  } catch {
  }
  return profile;
}
function isPlaygroundActive() {
  var _RUNDOT_GAME_PLAYGROU;
  return typeof window !== "undefined" && !!((_RUNDOT_GAME_PLAYGROU = window.__RUNDOT_GAME_PLAYGROUND__) === null || _RUNDOT_GAME_PLAYGROU === void 0 ? void 0 : _RUNDOT_GAME_PLAYGROU.enabled);
}
function readDevServerUrl() {
  return typeof window !== "undefined" ? window.__RUNDOT_MULTIPLAYER_DEV_SERVER__ : void 0;
}
function resolveDevIdentity(getProfile) {
  if (!isPlaygroundActive()) {
    const fakeProfile = getOrCreateFakeTabProfile();
    return {
      profileId: fakeProfile.id,
      username: fakeProfile.username,
      avatarUrl: fakeProfile.avatarUrl
    };
  }
  const profile = getProfile === null || getProfile === void 0 ? void 0 : getProfile();
  return {
    profileId: profile === null || profile === void 0 ? void 0 : profile.id,
    username: profile === null || profile === void 0 ? void 0 : profile.username,
    avatarUrl: profile === null || profile === void 0 ? void 0 : profile.avatarUrl
  };
}
var DevServerTicketProvider = class {
  constructor(serverUrl, getProfile) {
    this.serverUrl = serverUrl;
    this.getProfile = getProfile;
  }
  async requestTicket(req, options) {
    const identity = resolveDevIdentity(this.getProfile);
    const body = {
      ...req,
      gameId: "dev-game",
      profileId: identity.profileId,
      username: identity.username,
      avatarUrl: identity.avatarUrl
    };
    let resp;
    try {
      resp = await fetch(`${this.serverUrl}/tickets`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        ...(options === null || options === void 0 ? void 0 : options.signal) !== void 0 ? { signal: options.signal } : {}
      });
    } catch (error) {
      throw toTicketFetchError(error, options === null || options === void 0 ? void 0 : options.signal);
    }
    if (!resp.ok) {
      const err = await resp.json().catch(() => ({ error: "Ticket request failed" }));
      throw new Error(err.error || "Ticket request failed");
    }
    return { ticket: (await resp.json()).ticket };
  }
};
function createDevDelegate(serverUrl, getProfile) {
  return new WsMultiplayerApi({
    serverUrl,
    ticketProvider: new DevServerTicketProvider(serverUrl, getProfile),
    listUserRooms: async (options) => {
      const { profileId } = resolveDevIdentity(getProfile);
      const trimmedProfileId = typeof profileId === "string" ? profileId.trim() : "";
      if (!trimmedProfileId) throw new Error("Not authenticated");
      const params = new URLSearchParams({ profileId: trimmedProfileId });
      if ((options === null || options === void 0 ? void 0 : options.includeSleeping) !== void 0) params.set("includeSleeping", String(options.includeSleeping));
      if ((options === null || options === void 0 ? void 0 : options.includeDisposed) !== void 0) params.set("includeDisposed", String(options.includeDisposed));
      const resp = await fetch(`${serverUrl}/rooms?${params.toString()}`);
      if (!resp.ok) {
        const err = await resp.json().catch(() => ({ error: "Failed to list rooms" }));
        throw new Error(err.error || "Failed to list rooms");
      }
      return (await resp.json()).rooms;
    },
    listPublicRooms: async (options) => {
      const params = new URLSearchParams();
      if ((options === null || options === void 0 ? void 0 : options.roomType) !== void 0) params.set("roomType", options.roomType);
      if ((options === null || options === void 0 ? void 0 : options.limit) !== void 0) params.set("limit", String(options.limit));
      const resp = await fetch(`${serverUrl}/v1/public-rooms?${params.toString()}`, { ...(options === null || options === void 0 ? void 0 : options.signal) !== void 0 ? { signal: options.signal } : {} });
      if (!resp.ok) {
        const err = await resp.json().catch(() => ({ error: "Failed to list public rooms" }));
        throw new Error(err.error || "Failed to list public rooms");
      }
      return (await resp.json()).rooms;
    },
    inviteToRoom: async (roomId, recipientProfileIds, opts) => {
      const { profileId } = resolveDevIdentity(getProfile);
      const resp = await fetch(`${serverUrl}/__mp/invite`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          roomId,
          recipientProfileIds,
          ...profileId ? { senderProfileId: profileId } : {},
          ...opts !== null && opts !== void 0 ? opts : {}
        })
      });
      if (!resp.ok) {
        const err = await resp.json().catch(() => ({ error: "Failed to send room invite" }));
        throw new Error(err.error || "Failed to send room invite");
      }
      return await resp.json();
    }
  });
}
var DevServerMultiplayerApi = class {
  constructor(serverUrl, options) {
    _defineProperty(this, "delegate", void 0);
    this.delegate = createDevDelegate(serverUrl, options === null || options === void 0 ? void 0 : options.getProfile);
  }
  addClientCapability(name) {
    this.delegate.addClientCapability(name);
  }
  async createRoom(roomType, opts) {
    validateRoomOptions(opts);
    return this.delegate.createRoom(roomType, opts);
  }
  async joinRoomByCode(code, opts) {
    return this.delegate.joinRoomByCode(code, opts);
  }
  async joinRoomById(roomId, opts) {
    return this.delegate.joinRoomById(roomId, opts);
  }
  async listPublicRooms(options) {
    return this.delegate.listPublicRooms(options);
  }
  async joinOrCreateRoom(roomType, opts) {
    validateRoomOptions(opts);
    return this.delegate.joinOrCreateRoom(roomType, opts);
  }
  async matchmakeRoom(roomType, opts) {
    validateRoomOptions(opts);
    return this.delegate.matchmakeRoom(roomType, opts);
  }
  async getUserRooms(options) {
    return this.delegate.getUserRooms(options);
  }
  async invitePlayers(roomId, recipientProfileIds, opts) {
    return this.delegate.invitePlayers(roomId, recipientProfileIds, opts);
  }
  async createStagedLobby(req) {
    return this.delegate.createStagedLobby(req);
  }
  async commitStagedLobby(req) {
    return this.delegate.commitStagedLobby(req);
  }
  async transferStagedLobby(req) {
    return this.delegate.transferStagedLobby(req);
  }
  async cancelStagedLobby(req) {
    return this.delegate.cancelStagedLobby(req);
  }
  async joinRoomWithAirlockTicket(ticket, opts) {
    return this.delegate.joinRoomWithAirlockTicket(ticket, opts);
  }
};
function createLocalMultiplayerApi(options) {
  const devServerUrl = readDevServerUrl();
  if (!devServerUrl) return new UnavailableMultiplayerApi();
  return new DevServerMultiplayerApi(devServerUrl, options);
}
var TAG$1 = "Mock Video";
var MockVideoApi = class {
  async requestPiPAsync(input) {
    mockLog(TAG$1, `requestPiPAsync contentId=${input.contentId}`);
    return { sessionId: "mock-session-id" };
  }
  async readyForPlaybackResumeAsync(input) {
  }
  async resumeAckAsync(input) {
  }
  async abortResumeAsync(input) {
  }
  onResumeFromNativePlayback(callback) {
    return { unsubscribe: () => {
    } };
  }
  onNativePlaybackError(callback) {
    return { unsubscribe: () => {
    } };
  }
};
var MEDIA_PLAYBACK_ACTIONS = ["play", "pause"];
function isMediaPlaybackAction(value) {
  return typeof value === "string" && MEDIA_PLAYBACK_ACTIONS.includes(value);
}
function isActivityActionEvent(value) {
  if (typeof value !== "object" || value === null) return false;
  const candidate = value;
  if (typeof candidate.activityId !== "string") return false;
  if (candidate.activityId.trim().length === 0) return false;
  return isMediaPlaybackAction(candidate.action);
}
var RpcActivityApi = class {
  constructor(rpcClient) {
    this.rpcClient = rpcClient;
  }
  async startActivityAsync(intent) {
    try {
      return await this.rpcClient.call("H5_ACTIVITY_START", intent);
    } catch (error) {
      if (isUnsupportedMessageError(error)) return {
        activityId: `unsupported:${intent.key}`,
        status: "skipped",
        reason: "unsupported_surface"
      };
      throw error;
    }
  }
  updateActivity(input) {
    this.rpcClient.notify("H5_ACTIVITY_UPDATE", input);
  }
  async endActivityAsync(input) {
    try {
      await this.rpcClient.call("H5_ACTIVITY_END", input);
    } catch (error) {
      if (isUnsupportedMessageError(error)) return;
      throw error;
    }
  }
  onActivityAction(callback) {
    return this.rpcClient.onNotification("ACTIVITY_ACTION", (payload) => {
      if (!isActivityActionEvent(payload)) return;
      callback(payload);
    });
  }
};
var TAG = "Mock Activity";
var MockActivityApi = class {
  constructor(options = {}) {
    var _options$supported;
    _defineProperty(this, "active", /* @__PURE__ */ new Map());
    _defineProperty(this, "listeners", /* @__PURE__ */ new Set());
    _defineProperty(this, "supported", void 0);
    this.supported = (_options$supported = options.supported) !== null && _options$supported !== void 0 ? _options$supported : true;
  }
  async startActivityAsync(intent) {
    const activityId = `mock-activity:${intent.key}`;
    if (!this.supported) {
      mockLog(TAG, `startActivityAsync skipped key=${intent.key} (no eligible surface)`);
      return {
        activityId,
        status: "skipped",
        reason: "unsupported_surface"
      };
    }
    this.active.set(activityId, intent);
    mockLog(TAG, `startActivityAsync key=${intent.key} activityId=${activityId}`);
    return {
      activityId,
      status: "accepted"
    };
  }
  updateActivity(input) {
    const intent = this.active.get(input.activityId);
    if (!intent) return;
    this.active.set(input.activityId, {
      ...intent,
      state: input.state
    });
    mockLog(TAG, `updateActivity activityId=${input.activityId} status=${input.state.status}`);
  }
  async endActivityAsync(input) {
    this.active.delete(input.activityId);
    mockLog(TAG, `endActivityAsync activityId=${input.activityId}`);
  }
  onActivityAction(callback) {
    this.listeners.add(callback);
    return { unsubscribe: () => this.listeners.delete(callback) };
  }
  /** Test/playground affordance: pretend a native surface issued an action. */
  simulateActivityAction(event) {
    if (!isActivityActionEvent(event)) return;
    if (!this.active.has(event.activityId)) return;
    for (const listener of [...this.listeners]) listener(event);
  }
};
function initializeActivity(rundotGameApi, host) {
  rundotGameApi.activity = host.activity;
}
function createRpcAdminGenApi(rpcClient, messageIds) {
  return {
    async browse(params) {
      return rpcClient.call(messageIds.browse, params !== null && params !== void 0 ? params : {});
    },
    async removeEntry(generationId) {
      await rpcClient.call(messageIds.removeEntry, { generationId });
    },
    async listReports(params) {
      return rpcClient.call(messageIds.listReports, params !== null && params !== void 0 ? params : {});
    },
    async resolveReport(reportId, action) {
      await rpcClient.call(messageIds.resolveReport, {
        reportId,
        action
      });
    }
  };
}
function createMockAdminGenApi(label) {
  return {
    async browse() {
      console.warn(`[RUN:mock] ${label}.browse() returning empty results`);
      return { entries: [] };
    },
    async removeEntry() {
      console.warn(`[RUN:mock] ${label}.removeEntry() is a no-op in mock mode`);
    },
    async listReports() {
      console.warn(`[RUN:mock] ${label}.listReports() returning empty results`);
      return { reports: [] };
    },
    async resolveReport() {
      console.warn(`[RUN:mock] ${label}.resolveReport() is a no-op in mock mode`);
    }
  };
}
var MockAdminUgcApi = class {
  async browse(_params) {
    console.warn("[RUN:mock] adminUgc.browse() returning empty results");
    return { entries: [] };
  }
  async removeEntry(_entryId) {
    console.warn("[RUN:mock] adminUgc.removeEntry() is a no-op in mock mode");
  }
  async listReports(_params) {
    console.warn("[RUN:mock] adminUgc.listReports() returning empty results");
    return { reports: [] };
  }
  async resolveReport(_reportId, _action) {
    console.warn("[RUN:mock] adminUgc.resolveReport() is a no-op in mock mode");
  }
};
var MOCK_RELEASE_NOTES = [{
  versionNumber: "1.2.0",
  changelog: "# Major Update\n- New ranked ladder\n- Smarter matchmaking\n- Stability fixes",
  releaseType: "major",
  publishedAt: (/* @__PURE__ */ new Date()).toISOString()
}, {
  versionNumber: "1.1.0",
  changelog: "## Update\n- Balance tweaks\n- Bug fixes",
  releaseType: "minor",
  publishedAt: (/* @__PURE__ */ new Date(Date.now() - 6048e5)).toISOString()
}];
var MockAppApi = class {
  constructor(rundotGameApi) {
    this.rundotGameApi = rundotGameApi;
    _defineProperty(this, "adminUgc", void 0);
    _defineProperty(this, "adminImageGen", void 0);
    _defineProperty(this, "adminVideoGen", void 0);
    _defineProperty(this, "adminSpriteGen", void 0);
    _defineProperty(this, "adminAudioGen", void 0);
    _defineProperty(this, "adminThreeDGen", void 0);
    this.adminUgc = new MockAdminUgcApi();
    this.adminImageGen = createMockAdminGenApi("adminImageGen");
    this.adminVideoGen = createMockAdminGenApi("adminVideoGen");
    this.adminSpriteGen = createMockAdminGenApi("adminSpriteGen");
    this.adminAudioGen = createMockAdminGenApi("adminAudioGen");
    this.adminThreeDGen = createMockAdminGenApi("adminThreeDGen");
  }
  async getMyRole() {
    var _this$rundotGameApi$_;
    const mockRole = (_this$rundotGameApi$_ = this.rundotGameApi._mock) === null || _this$rundotGameApi$_ === void 0 || (_this$rundotGameApi$_ = _this$rundotGameApi$_.app) === null || _this$rundotGameApi$_ === void 0 ? void 0 : _this$rundotGameApi$_.role;
    if (mockRole === "owner" || mockRole === "editor" || mockRole === "none") {
      console.warn(`[RUN:mock] app.getMyRole() returning mock role: '${mockRole}'`);
      return mockRole;
    }
    console.warn("[RUN:mock] app.getMyRole() returning 'none'. Set _mock.app.role to 'owner', 'editor', or 'none' to control.");
    return "none";
  }
  async resolveLaunchIntent(_options) {
    var _this$rundotGameApi$_2;
    const mockIntent = (_this$rundotGameApi$_2 = this.rundotGameApi._mock) === null || _this$rundotGameApi$_2 === void 0 || (_this$rundotGameApi$_2 = _this$rundotGameApi$_2.app) === null || _this$rundotGameApi$_2 === void 0 ? void 0 : _this$rundotGameApi$_2.launchIntent;
    if (mockIntent) {
      console.warn(`[RUN:mock] app.resolveLaunchIntent() returning mock intent: '${mockIntent.kind}'`);
      return mockIntent;
    }
    return {
      kind: "none",
      params: {}
    };
  }
  async getReleaseNotesAsync() {
    mockLog("Mock App", "getReleaseNotesAsync");
    return MOCK_RELEASE_NOTES;
  }
  async openReleaseNotesAsync() {
    mockLog("Mock App", "openReleaseNotesAsync (no-op in mock host)");
  }
  reportEngagement() {
    mockLog("Mock App", "reportEngagement (no-op in mock host)");
  }
};
var MockAttributionApi = class {
  async getAttributionParams() {
    return {
      utm_source: "mock_source",
      utm_medium: "mock_medium",
      utm_campaign: "mock_campaign",
      utm_content: null,
      utm_term: null,
      fbclid: null,
      gclid: null
    };
  }
};
var MockPlayableApi = class {
  constructor(rundotGameApi) {
    _defineProperty(this, "rundotGameApi", void 0);
    _defineProperty(this, "preSaveHooks", /* @__PURE__ */ new Set());
    _defineProperty(this, "_isPlayableMock", false);
    _defineProperty(this, "ctaCalls", []);
    this.rundotGameApi = rundotGameApi;
  }
  setPlayableMock(value) {
    this._isPlayableMock = value;
  }
  isPlayable() {
    var _env$capabilities;
    const env = this.rundotGameApi._environmentData;
    if ((env === null || env === void 0 ? void 0 : env.executionMode) === "playable" || (env === null || env === void 0 || (_env$capabilities = env.capabilities) === null || _env$capabilities === void 0 ? void 0 : _env$capabilities.cta) === true) return true;
    return this._isPlayableMock;
  }
  async cta(options) {
    var _env$capabilities2;
    console.info("[RUN:mock] Playable CTA triggered:", options);
    this.ctaCalls.push(options !== null && options !== void 0 ? options : {});
    const env = this.rundotGameApi._environmentData;
    if ((options === null || options === void 0 ? void 0 : options.prompt) && (env === null || env === void 0 || (_env$capabilities2 = env.capabilities) === null || _env$capabilities2 === void 0 ? void 0 : _env$capabilities2.ctaGate) === true) return {
      completed: true,
      gate: "shown"
    };
    return { completed: true };
  }
  async complete(outcome) {
    console.info("[RUN:mock] Playable complete triggered:", outcome);
  }
  milestone(name, params) {
    console.info(`[RUN:mock] Playable milestone "${name}":`, params);
  }
  onPreSave(hook) {
    this.preSaveHooks.add(hook);
    return () => {
      this.preSaveHooks.delete(hook);
    };
  }
  /** Helper for tests to simulate pre-save flush */
  async triggerPreSaveAsync() {
    for (const hook of this.preSaveHooks) await hook();
  }
};
function getPlaygroundConfig() {
  if (typeof globalThis === "undefined") return null;
  const config = globalThis.__RUNDOT_GAME_PLAYGROUND__;
  if (!(config === null || config === void 0 ? void 0 : config.enabled)) return null;
  return config;
}
var HOST_MOUNT_PARAM = "_pid";
function mountParams(win) {
  try {
    var _win$location$search, _win$location;
    return new URLSearchParams((_win$location$search = (_win$location = win.location) === null || _win$location === void 0 ? void 0 : _win$location.search) !== null && _win$location$search !== void 0 ? _win$location$search : "");
  } catch {
    return null;
  }
}
function isInsideHostedEnvironment(win) {
  if (!win) return false;
  const params = mountParams(win);
  if ((params === null || params === void 0 ? void 0 : params.get("forceLocal")) === "true") return false;
  if (typeof win.ReactNativeWebView !== "undefined") return true;
  return (params === null || params === void 0 ? void 0 : params.has(HOST_MOUNT_PARAM)) === true;
}
function parseMountConfig(win) {
  var _win$location$search, _win$location, _win$location$hash, _win$location2;
  const params = new URLSearchParams((_win$location$search = (_win$location = win.location) === null || _win$location === void 0 ? void 0 : _win$location.search) !== null && _win$location$search !== void 0 ? _win$location$search : "");
  if (!params.has("_pid")) return null;
  const hashParams = new URLSearchParams(((_win$location$hash = (_win$location2 = win.location) === null || _win$location2 === void 0 ? void 0 : _win$location2.hash) !== null && _win$location$hash !== void 0 ? _win$location$hash : "").replace(/^#/, ""));
  return {
    poolId: params.get("_pid") || "",
    nonce: hashParams.get("_nonce") || params.get("_nonce") || "",
    parentOrigin: params.get("_parent") || "",
    appId: params.get("_appId") || "",
    debug: params.get("_dbg") === "1"
  };
}
function getMountConfig(win = typeof window !== "undefined" ? window : void 0) {
  if (!win) return null;
  if (win.__rundotConfig) return win.__rundotConfig;
  const parsed = parseMountConfig(win);
  if (!parsed) return null;
  win.__rundotConfig = parsed;
  if (!win.rundotGame) win.rundotGame = {};
  win.rundotGame._config = {
    ...win.rundotGame._config,
    ...parsed
  };
  return parsed;
}
var RundotGameTransport = class {
  constructor(pinnedParent) {
    _defineProperty(this, "messageHandler", void 0);
    _defineProperty(this, "onNotificationCallbacks", []);
    _defineProperty(this, "onRundotGameMessageCallbacks", []);
    _defineProperty(this, "onResponseCallbacks", []);
    _defineProperty(this, "_instanceId", null);
    _defineProperty(this, "isStarted", false);
    _defineProperty(this, "isProcessingMessage", false);
    _defineProperty(this, "pinnedParent", void 0);
    this.pinnedParent = pinnedParent !== null && pinnedParent !== void 0 ? pinnedParent : null;
    this.messageHandler = async (event) => {
      const cfg = getMountConfig();
      const expectedParentOrigin = this.parentOriginFor(cfg);
      const expectedNonce = cfg && cfg.nonce || "";
      if (!(this.pinnedParent === null && event.origin === "" && event.source == null)) {
        if (expectedParentOrigin && event.origin !== expectedParentOrigin) return;
        if (typeof window !== "undefined" && event.source !== window.parent) return;
      }
      this.isProcessingMessage = true;
      let message;
      if (typeof event.data === "string") try {
        message = JSON.parse(event.data);
      } catch {
        this.isProcessingMessage = false;
        return;
      }
      else message = event.data;
      if (!message || typeof message.type !== "string") {
        this.logInfo("No message found. Ignoring message...");
        this.isProcessingMessage = false;
        return;
      }
      if (expectedNonce && message.nonce !== expectedNonce) {
        this.isProcessingMessage = false;
        return;
      }
      this.notifyRundotGameMessageReceived(message);
      if (message.type === "PAUSE" || message.type === "RESUME" || message.type === "AWAKE" || message.type === "SLEEP" || message.type === "QUIT" || message.type === "IDENTITY_CHANGED" || message.type === "BACK_BUTTON" || message.type === "H5_SYSTEM_FULLSCREEN_STATE_CHANGED" || message.type === "H5_SYSTEM_POINTER_INPUT" || message.type === "H5_SAFE_AREA_CHANGED" || message.type === "H5_DEVICE_CHANGED") {
        const notification = {
          type: "rpc-notification",
          id: message.type,
          payload: message.data
        };
        this.handleNotification(notification);
        this.isProcessingMessage = false;
        return;
      }
      const messageData = message.data;
      if (!messageData) {
        this.logWarn("No data found. Ignoring message...");
        this.isProcessingMessage = false;
        return;
      }
      if (message.type === "H5_SIMULATION_UPDATE") {
        const notification = {
          type: "rpc-notification",
          id: message.type,
          payload: message.data
        };
        this.handleNotification(notification);
        this.isProcessingMessage = false;
        return;
      }
      if (message.type === "H5_VIDEO_RESUME_FROM_NATIVE_PLAYBACK" || message.type === "H5_VIDEO_NATIVE_PLAYBACK_ERROR") {
        const notification = {
          type: "rpc-notification",
          id: message.type,
          payload: message.data
        };
        this.handleNotification(notification);
        this.isProcessingMessage = false;
        return;
      }
      if (message.type === "H5_VIDEO_GEN_JOB_STARTED") {
        const notification = {
          type: "rpc-notification",
          id: message.type,
          payload: message.data
        };
        this.handleNotification(notification);
        this.isProcessingMessage = false;
        return;
      }
      if (message.type === "NOTIFICATION_PARAMS_UPDATE") {
        const notification = {
          type: "rpc-notification",
          id: message.type,
          payload: message.data
        };
        this.handleNotification(notification);
        this.isProcessingMessage = false;
        return;
      }
      if (message.type === "CREDITS_BALANCE_UPDATE" || message.type === "CURRENCY_BALANCE_UPDATE") {
        const notification = {
          type: "rpc-notification",
          id: message.type,
          payload: message.data
        };
        this.handleNotification(notification);
        this.isProcessingMessage = false;
        return;
      }
      if (message.type === "H5_SUBS_STATUS_CHANGED") {
        const notification = {
          type: "rpc-notification",
          id: message.type,
          payload: message.data
        };
        this.handleNotification(notification);
        this.isProcessingMessage = false;
        return;
      }
      if (message.type === "ACTIVITY_ACTION") {
        const notification = {
          type: "rpc-notification",
          id: message.type,
          payload: message.data
        };
        this.handleNotification(notification);
        this.isProcessingMessage = false;
        return;
      }
      if (message.type === "GAMEPAD_SNAPSHOT" || message.type === "GAMEPAD_CONNECTED" || message.type === "GAMEPAD_DISCONNECTED") {
        const notification = {
          type: "rpc-notification",
          id: message.type,
          payload: message.data
        };
        this.handleNotification(notification);
        this.isProcessingMessage = false;
        return;
      }
      if (message.type === "H5_AI_CHAT_COMPLETION_STREAM_CHUNK" || message.type === "H5_AI_CHAT_COMPLETION_STREAM_DONE" || message.type === "H5_AI_CHAT_COMPLETION_STREAM_ERROR") {
        const notification = {
          type: "rpc-notification",
          id: message.type,
          payload: message.data
        };
        this.handleNotification(notification);
        this.isProcessingMessage = false;
        return;
      }
      if (message.type === "HOST_FLUSH_STATE") {
        const notification = {
          type: "rpc-notification",
          id: message.type,
          payload: message.data
        };
        this.handleNotification(notification);
        this.isProcessingMessage = false;
        return;
      }
      const requestId = messageData.requestId;
      if (!requestId) {
        this.logWarn("No requestId. Ignoring message...");
        this.isProcessingMessage = false;
        return;
      }
      if (message.type !== "H5_RESPONSE") {
        this.logWarn(`Ignoring unknown message type: ${message.type}`);
        this.isProcessingMessage = false;
        return;
      }
      const success = messageData.success;
      let error = void 0;
      if (!success) error = {
        message: messageData.error || "Unknown error",
        ...messageData.errorCode ? { code: messageData.errorCode } : {},
        ...messageData.errorDetail ? { detail: messageData.errorDetail } : {},
        ...messageData.errorInfo ? { errorDetail: messageData.errorInfo } : {},
        ...messageData.currencyShortfall ? { currencyShortfall: messageData.currencyShortfall } : {},
        ...messageData.rewardRefusal ? { rewardRefusal: messageData.rewardRefusal } : {},
        ...messageData.retryAfterMs !== void 0 ? { retryAfterMs: messageData.retryAfterMs } : {}
      };
      let result = messageData.value;
      if (result === void 0) result = messageData.data;
      const response = {
        type: "rpc-response",
        id: requestId,
        result,
        method: message.type,
        error
      };
      await this.handleResponse(response);
      this.isProcessingMessage = false;
    };
  }
  onNotification(callback) {
    this.onNotificationCallbacks.push(callback);
    let unsubscribed = false;
    return { unsubscribe: () => {
      if (unsubscribed) return;
      unsubscribed = true;
      this.removeOnNotificationCallback(callback);
    } };
  }
  onRequest(callback) {
    throw new Error("Method not implemented.");
  }
  onResponse(callback) {
    this.onResponseCallbacks.push(callback);
    let unsubscribed = false;
    return { unsubscribe: () => {
      if (unsubscribed) return;
      unsubscribed = true;
      this.removeOnResponseCallback(callback);
    } };
  }
  get instanceId() {
    return this._instanceId;
  }
  set instanceId(instanceId) {
    this._instanceId = instanceId;
  }
  sendRequest(request) {
    const instanceId = this.instanceId || "unknown";
    const message = {
      type: request.method,
      direction: "H5_TO_APP",
      data: {
        ...request.args && typeof request.args === "object" ? request.args : {},
        requestId: request.id
      },
      instanceId,
      timestamp: Date.now()
    };
    this.sendRundotGameMessage(message);
  }
  sendRundotGameMessage(message) {
    const cfg = getMountConfig();
    const nonce = cfg && cfg.nonce || "";
    if (nonce && !message.nonce) message.nonce = nonce;
    const messageAsString = JSON.stringify(message, null, 2);
    const reactNativeWebView = this.pinnedParent === null ? window.ReactNativeWebView : void 0;
    if (reactNativeWebView) reactNativeWebView.postMessage(messageAsString);
    else {
      const parentOrigin = this.parentOriginFor(cfg) || "*";
      window.parent.postMessage(messageAsString, parentOrigin);
    }
  }
  parentOriginFor(cfg) {
    var _this$pinnedParent$pa;
    if (this.pinnedParent) return (_this$pinnedParent$pa = this.pinnedParent.parentOrigin) !== null && _this$pinnedParent$pa !== void 0 ? _this$pinnedParent$pa : "";
    return cfg && cfg.parentOrigin || "";
  }
  sendResponse(response) {
    throw new Error("Method not implemented.");
  }
  start() {
    if (this.isStarted) return;
    this.isStarted = true;
    getMountConfig();
    window.addEventListener("message", this.messageHandler, true);
    this.logInfo(`Started`);
  }
  stop() {
    if (!this.isStarted) return;
    this.isStarted = false;
    window.removeEventListener("message", this.messageHandler, true);
    this.logInfo(`Stopped`);
  }
  handleNotification(notification) {
    for (const callback of [...this.onNotificationCallbacks]) {
      if (!this.onNotificationCallbacks.includes(callback)) continue;
      callback(notification);
    }
  }
  async handleResponse(response) {
    for (const callback of [...this.onResponseCallbacks]) {
      if (!this.onResponseCallbacks.includes(callback)) continue;
      if (await callback(response)) break;
    }
  }
  removeOnResponseCallback(callback) {
    const index = this.onResponseCallbacks.indexOf(callback);
    if (index !== -1) this.onResponseCallbacks.splice(index, 1);
  }
  removeOnNotificationCallback(callback) {
    const index = this.onNotificationCallbacks.indexOf(callback);
    if (index !== -1) this.onNotificationCallbacks.splice(index, 1);
  }
  logInfo(message, ...params) {
  }
  logWarn(message, ...params) {
    console.warn(`[RUN:transport] ${message}`, ...params);
  }
  onRundotGameMessage(callback) {
    this.onRundotGameMessageCallbacks.push(callback);
    let unsubscribed = false;
    return { unsubscribe: () => {
      if (unsubscribed) return;
      unsubscribed = true;
      const index = this.onRundotGameMessageCallbacks.indexOf(callback);
      if (index !== -1) this.onRundotGameMessageCallbacks.splice(index, 1);
    } };
  }
  notifyRundotGameMessageReceived(message) {
    for (const callback of this.onRundotGameMessageCallbacks) callback(message);
  }
};
var CLIP_CONTENT_TYPE = "clip";
var PREFERRED_MIME_TYPES = [
  "video/mp4;codecs=h264,aac",
  "video/mp4",
  "video/webm;codecs=vp9,opus",
  "video/webm;codecs=vp8,opus",
  "video/webm"
];
function selectMimeType(override) {
  const MR = globalThis.MediaRecorder;
  if (!MR || typeof MR.isTypeSupported !== "function") throw new Error("[clips] MediaRecorder is not available in this environment");
  if (override) {
    if (!MR.isTypeSupported(override)) throw new Error(`[clips] mimeType "${override}" is not supported here`);
    return override;
  }
  for (const type of PREFERRED_MIME_TYPES) if (MR.isTypeSupported(type)) return type;
  throw new Error("[clips] no supported MediaRecorder mime type found");
}
function normalizeAudio(audio) {
  var _audio$microphone, _audio$gameAudio;
  return {
    microphone: (_audio$microphone = audio === null || audio === void 0 ? void 0 : audio.microphone) !== null && _audio$microphone !== void 0 ? _audio$microphone : true,
    gameAudio: (_audio$gameAudio = audio === null || audio === void 0 ? void 0 : audio.gameAudio) !== null && _audio$gameAudio !== void 0 ? _audio$gameAudio : true
  };
}
function resolveCanvas(target) {
  if (target instanceof HTMLCanvasElement) return target;
  const selector = target !== null && target !== void 0 ? target : "canvas";
  const el = document.querySelector(selector);
  if (!(el instanceof HTMLCanvasElement)) throw new Error(`[clips] no <canvas> found for "${selector}"; pass options.canvas explicitly`);
  return el;
}
function isRecordingSupported() {
  var _g$HTMLCanvasElement;
  const g = globalThis;
  return typeof g.MediaRecorder !== "undefined" && typeof ((_g$HTMLCanvasElement = g.HTMLCanvasElement) === null || _g$HTMLCanvasElement === void 0 || (_g$HTMLCanvasElement = _g$HTMLCanvasElement.prototype) === null || _g$HTMLCanvasElement === void 0 ? void 0 : _g$HTMLCanvasElement.captureStream) === "function";
}
function isOpaqueOrigin() {
  return typeof self !== "undefined" && self.origin === "null";
}
function isMicrophoneSupported() {
  var _navigator$mediaDevic;
  return typeof navigator !== "undefined" && typeof ((_navigator$mediaDevic = navigator.mediaDevices) === null || _navigator$mediaDevic === void 0 ? void 0 : _navigator$mediaDevic.getUserMedia) === "function" && !isOpaqueOrigin();
}
function isCameraSupported() {
  var _navigator$mediaDevic2;
  return typeof navigator !== "undefined" && typeof ((_navigator$mediaDevic2 = navigator.mediaDevices) === null || _navigator$mediaDevic2 === void 0 ? void 0 : _navigator$mediaDevic2.getUserMedia) === "function" && typeof HTMLVideoElement !== "undefined" && !isOpaqueOrigin();
}
async function queryDevicePermission(name) {
  try {
    const perms = navigator.permissions;
    if (!(perms === null || perms === void 0 ? void 0 : perms.query)) return "granted";
    const result = await perms.query({ name });
    if (result.state === "granted" || result.state === "denied" || result.state === "prompt") return result.state;
    return "granted";
  } catch {
    return "granted";
  }
}
var DEFAULT_PIP = {
  position: "top-center",
  widthFraction: 0.25,
  margin: 16,
  borderRadius: 12,
  mirror: true
};
function normalizeCamera(camera) {
  var _opts$facingMode, _opts$pip$position, _opts$pip, _opts$pip$widthFracti, _opts$pip2;
  if (!camera) return {
    enabled: false,
    facingMode: "user",
    pip: DEFAULT_PIP
  };
  const opts = camera === true ? {} : camera;
  const facingMode = (_opts$facingMode = opts.facingMode) !== null && _opts$facingMode !== void 0 ? _opts$facingMode : "user";
  return {
    enabled: true,
    facingMode,
    pip: {
      ...DEFAULT_PIP,
      mirror: facingMode === "user",
      position: (_opts$pip$position = (_opts$pip = opts.pip) === null || _opts$pip === void 0 ? void 0 : _opts$pip.position) !== null && _opts$pip$position !== void 0 ? _opts$pip$position : DEFAULT_PIP.position,
      widthFraction: (_opts$pip$widthFracti = (_opts$pip2 = opts.pip) === null || _opts$pip2 === void 0 ? void 0 : _opts$pip2.widthFraction) !== null && _opts$pip$widthFracti !== void 0 ? _opts$pip$widthFracti : DEFAULT_PIP.widthFraction
    }
  };
}
var DEFAULT_FPS = 30;
var DEFAULT_MAX_DURATION_MS = 6e4;
var DEFAULT_BITRATE = 25e5;
function pipXY(position, containerW, containerH, pipW, pipH, margin) {
  switch (position) {
    case "top-left":
      return {
        x: margin,
        y: margin
      };
    case "top-center":
      return {
        x: (containerW - pipW) / 2,
        y: margin
      };
    case "top-right":
      return {
        x: containerW - pipW - margin,
        y: margin
      };
    case "bottom-left":
      return {
        x: margin,
        y: containerH - pipH - margin
      };
    case "bottom-center":
      return {
        x: (containerW - pipW) / 2,
        y: containerH - pipH - margin
      };
    case "bottom-right":
      return {
        x: containerW - pipW - margin,
        y: containerH - pipH - margin
      };
    default:
      return {
        x: (containerW - pipW) / 2,
        y: margin
      };
  }
}
var ClipRecorder = class {
  constructor() {
    _defineProperty(this, "active", null);
    _defineProperty(this, "gameAudioNode", null);
  }
  isRecording() {
    return this.active !== null;
  }
  useGameAudio(node) {
    this.gameAudioNode = node;
  }
  async start(options = {}) {
    var _options$fps;
    if (this.active) throw new Error("[clips] a recording is already in progress");
    if (!isRecordingSupported()) throw new Error("[clips] recording is not supported in this environment");
    const canvas = resolveCanvas(options.canvas);
    const fps = (_options$fps = options.fps) !== null && _options$fps !== void 0 ? _options$fps : DEFAULT_FPS;
    const audio = normalizeAudio(options.audio);
    const useGameAudio = audio.gameAudio && this.gameAudioNode !== null;
    const width = canvas.width;
    const height = canvas.height;
    const manualMode = options.captureMode === "manual";
    const mimeType = selectMimeType(options.mimeType);
    const camera = normalizeCamera(options.camera);
    const tracksToStop = [];
    let audioCleanup = null;
    let previewOverlay = null;
    try {
      var _options$videoBitsPer, _options$maxDurationM;
      let micStream;
      let webcamVideo = null;
      if (camera.enabled) try {
        const constraints = {
          video: {
            facingMode: camera.facingMode,
            width: { ideal: 640 },
            height: { ideal: 480 }
          },
          audio: audio.microphone
        };
        const camStream = await navigator.mediaDevices.getUserMedia(constraints);
        const camVideoTracks = camStream.getVideoTracks();
        const camAudioTracks = camStream.getAudioTracks();
        try {
          webcamVideo = document.createElement("video");
          webcamVideo.srcObject = new MediaStream(camVideoTracks);
          webcamVideo.playsInline = true;
          webcamVideo.muted = true;
          await webcamVideo.play();
        } catch (playErr) {
          camVideoTracks.forEach((t) => t.stop());
          camAudioTracks.forEach((t) => t.stop());
          throw new Error("webcam-setup-failed");
        }
        camVideoTracks.forEach((t) => tracksToStop.push(t));
        if (audio.microphone) {
          micStream = new MediaStream(camAudioTracks);
          micStream.getTracks().forEach((t) => tracksToStop.push(t));
        } else camAudioTracks.forEach((t) => t.stop());
      } catch (camErr) {
        var _options$onCameraUnav;
        (_options$onCameraUnav = options.onCameraUnavailable) === null || _options$onCameraUnav === void 0 || _options$onCameraUnav.call(options);
        webcamVideo = null;
      }
      if (audio.microphone && !micStream) {
        micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        micStream.getTracks().forEach((t) => tracksToStop.push(t));
      }
      const needsComposite = manualMode || webcamVideo !== null;
      let recordStream;
      let manual = null;
      if (needsComposite) {
        const composite = document.createElement("canvas");
        composite.width = width;
        composite.height = height;
        const ctx = composite.getContext("2d");
        if (!ctx) throw new Error("[clips] failed to get 2D context for compositing");
        recordStream = composite.captureStream(fps);
        recordStream.getTracks().forEach((t) => tracksToStop.push(t));
        manual = {
          ctx,
          gameCanvas: canvas,
          width,
          height
        };
      } else {
        recordStream = canvas.captureStream(fps);
        recordStream.getTracks().forEach((t) => tracksToStop.push(t));
      }
      audioCleanup = this.attachAudio(recordStream, micStream, useGameAudio, tracksToStop);
      const recorder = new MediaRecorder(recordStream, {
        mimeType,
        videoBitsPerSecond: (_options$videoBitsPer = options.videoBitsPerSecond) !== null && _options$videoBitsPer !== void 0 ? _options$videoBitsPer : DEFAULT_BITRATE
      });
      const chunks = [];
      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) chunks.push(e.data);
      };
      previewOverlay = webcamVideo ? this.createPreviewOverlay(webcamVideo, canvas, camera) : null;
      this.active = {
        recorder,
        chunks,
        mimeType,
        width,
        height,
        startedAt: Date.now(),
        maxDurationMs: (_options$maxDurationM = options.maxDurationMs) !== null && _options$maxDurationM !== void 0 ? _options$maxDurationM : DEFAULT_MAX_DURATION_MS,
        tracksToStop,
        audioCleanup,
        manual,
        webcamVideo,
        camera,
        capped: false,
        stopPromise: null,
        onAutoStop: options.onAutoStop,
        released: false,
        previewOverlay
      };
      if (webcamVideo && !manualMode) this.startCompositeLoop();
      this.startMaxDurationWatcher();
      recorder.start();
    } catch (err) {
      this.active = null;
      audioCleanup === null || audioCleanup === void 0 || audioCleanup();
      tracksToStop.forEach((t) => t.stop());
      if (previewOverlay) {
        previewOverlay.srcObject = null;
        previewOverlay.remove();
      }
      throw err;
    }
  }
  /** Adds one mixed audio track (game + mic) or a single source track to recordStream. */
  attachAudio(recordStream, micStream, useGameAudio, tracksToStop) {
    var _micStream$getAudioTr;
    const micTracks = (_micStream$getAudioTr = micStream === null || micStream === void 0 ? void 0 : micStream.getAudioTracks()) !== null && _micStream$getAudioTr !== void 0 ? _micStream$getAudioTr : [];
    const gameNode = useGameAudio ? this.gameAudioNode : null;
    if (!gameNode && micTracks.length === 0) return null;
    if (!gameNode) {
      micTracks.forEach((t) => recordStream.addTrack(t));
      return null;
    }
    const ctx = gameNode.context;
    const dest = ctx.createMediaStreamDestination();
    gameNode.connect(dest);
    let micSource = null;
    if (micTracks.length > 0) {
      micSource = ctx.createMediaStreamSource(new MediaStream(micTracks));
      micSource.connect(dest);
    }
    dest.stream.getAudioTracks().forEach((t) => {
      recordStream.addTrack(t);
      tracksToStop.push(t);
    });
    return () => {
      try {
        gameNode.disconnect(dest);
      } catch {
      }
      if (micSource) try {
        micSource.disconnect();
      } catch {
      }
    };
  }
  /** captureMode 'manual': snapshot the game canvas into the recording surface. */
  captureFrame() {
    const a = this.active;
    const m2 = a === null || a === void 0 ? void 0 : a.manual;
    if (!m2) return;
    m2.ctx.drawImage(m2.gameCanvas, 0, 0, m2.width, m2.height);
    if (a.webcamVideo) this.drawPip(m2.ctx, a.webcamVideo, m2.width, m2.height, a.camera.pip);
  }
  async stop() {
    const active = this.active;
    if (!active) throw new Error("[clips] no active recording to stop");
    if (active.capped) await active.stopPromise;
    else {
      await new Promise((resolve) => {
        if (active.recorder.state === "inactive") {
          resolve();
          return;
        }
        active.recorder.onstop = () => resolve();
        active.recorder.stop();
      });
      this.release(active);
    }
    const blob = new Blob(active.chunks, { type: active.mimeType });
    const durationMs = active.capped ? active.maxDurationMs : Date.now() - active.startedAt;
    this.active = null;
    return {
      blob,
      mimeType: active.mimeType,
      durationMs,
      width: active.width,
      height: active.height,
      sizeBytes: blob.size
    };
  }
  cancel() {
    const active = this.active;
    if (!active) return;
    try {
      active.recorder.ondataavailable = null;
      if (active.recorder.state !== "inactive") active.recorder.stop();
    } finally {
      this.release(active);
      this.active = null;
    }
  }
  /** Ends capture (stops recorder + releases mic/audio) but RETAINS chunks for stop(). */
  cap() {
    var _active$onAutoStop;
    const active = this.active;
    if (!active || active.capped) return;
    active.capped = true;
    active.stopPromise = new Promise((resolve) => {
      if (active.recorder.state === "inactive") {
        this.release(active);
        resolve();
        return;
      }
      active.recorder.onstop = () => {
        this.release(active);
        resolve();
      };
      active.recorder.stop();
    });
    (_active$onAutoStop = active.onAutoStop) === null || _active$onAutoStop === void 0 || _active$onAutoStop.call(active);
  }
  startMaxDurationWatcher() {
    var _globalThis$requestAn, _globalThis$requestAn2;
    const raf = (_globalThis$requestAn = (_globalThis$requestAn2 = globalThis.requestAnimationFrame) === null || _globalThis$requestAn2 === void 0 ? void 0 : _globalThis$requestAn2.bind(globalThis)) !== null && _globalThis$requestAn !== void 0 ? _globalThis$requestAn : ((cb) => setTimeout(() => cb(Date.now()), 16));
    const tick = () => {
      const a = this.active;
      if (!a || a.capped) return;
      if (Date.now() - a.startedAt >= a.maxDurationMs) {
        this.cap();
        return;
      }
      raf(tick);
    };
    raf(tick);
  }
  /** Auto-mode composite loop: draws game canvas + PiP each frame. */
  startCompositeLoop() {
    var _globalThis$requestAn3, _globalThis$requestAn4;
    const raf = (_globalThis$requestAn3 = (_globalThis$requestAn4 = globalThis.requestAnimationFrame) === null || _globalThis$requestAn4 === void 0 ? void 0 : _globalThis$requestAn4.bind(globalThis)) !== null && _globalThis$requestAn3 !== void 0 ? _globalThis$requestAn3 : ((cb) => setTimeout(() => cb(Date.now()), 16));
    const tick = () => {
      const a = this.active;
      if (!a || a.capped || !a.manual || !a.webcamVideo) return;
      a.manual.ctx.drawImage(a.manual.gameCanvas, 0, 0, a.manual.width, a.manual.height);
      this.drawPip(a.manual.ctx, a.webcamVideo, a.manual.width, a.manual.height, a.camera.pip);
      raf(tick);
    };
    raf(tick);
  }
  drawPip(ctx, video, canvasWidth, canvasHeight, pip) {
    if (video.videoWidth === 0 || video.videoHeight === 0) return;
    const pipW = Math.round(canvasWidth * pip.widthFraction);
    const pipH = Math.round(pipW * (video.videoHeight / Math.max(1, video.videoWidth)));
    const m2 = pip.margin;
    const { x, y } = pipXY(pip.position, canvasWidth, canvasHeight, pipW, pipH, m2);
    ctx.save();
    this.drawRoundRect(ctx, x, y, pipW, pipH, pip.borderRadius);
    ctx.clip();
    if (pip.mirror) {
      ctx.translate(x + pipW, y);
      ctx.scale(-1, 1);
      ctx.drawImage(video, 0, 0, pipW, pipH);
    } else ctx.drawImage(video, x, y, pipW, pipH);
    ctx.restore();
  }
  drawRoundRect(ctx, x, y, w, h, r2) {
    const radius = Math.min(r2, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }
  /**
  * Creates a fixed-position live camera preview visible at the top of the viewport.
  * Appended to document.body so no app element can hide or re-layer it.
  */
  createPreviewOverlay(webcamVideo, _gameCanvas, camera) {
    const preview = document.createElement("video");
    preview.srcObject = webcamVideo.srcObject;
    preview.playsInline = true;
    preview.muted = true;
    preview.autoplay = true;
    const pip = camera.pip;
    const marginPx = `${pip.margin}px`;
    const s2 = preview.style;
    s2.position = "fixed";
    s2.width = `${Math.round(pip.widthFraction * 100)}vw`;
    s2.height = "auto";
    s2.borderRadius = `${pip.borderRadius}px`;
    s2.objectFit = "cover";
    s2.pointerEvents = "none";
    s2.zIndex = "2147483647";
    const transforms = [];
    switch (pip.position) {
      case "top-left":
        s2.top = marginPx;
        s2.left = marginPx;
        break;
      case "top-center":
        s2.top = marginPx;
        s2.left = "50%";
        transforms.push("translateX(-50%)");
        break;
      case "top-right":
        s2.top = marginPx;
        s2.right = marginPx;
        break;
      case "bottom-left":
        s2.bottom = marginPx;
        s2.left = marginPx;
        break;
      case "bottom-center":
        s2.bottom = marginPx;
        s2.left = "50%";
        transforms.push("translateX(-50%)");
        break;
      case "bottom-right":
        s2.bottom = marginPx;
        s2.right = marginPx;
    }
    if (pip.mirror) transforms.push("scaleX(-1)");
    if (transforms.length > 0) s2.transform = transforms.join(" ");
    document.body.appendChild(preview);
    preview.play().catch(() => {
    });
    return preview;
  }
  /** Idempotent: stops mic/canvas/webcam tracks, disconnects audio nodes, removes overlay. */
  release(active) {
    var _active$audioCleanup;
    if (active.released) return;
    active.released = true;
    (_active$audioCleanup = active.audioCleanup) === null || _active$audioCleanup === void 0 || _active$audioCleanup.call(active);
    active.tracksToStop.forEach((t) => t.stop());
    if (active.previewOverlay) {
      active.previewOverlay.srcObject = null;
      active.previewOverlay.remove();
      active.previewOverlay = null;
    }
    if (active.webcamVideo) {
      active.webcamVideo.srcObject = null;
      active.webcamVideo = null;
    }
  }
};
function extensionForMime(mimeType) {
  return mimeType.includes("mp4") ? "mp4" : "webm";
}
var ClipsApiImpl = class {
  constructor(deps, recorderFactory = () => new ClipRecorder()) {
    this.deps = deps;
    _defineProperty(this, "recorder", void 0);
    this.recorder = recorderFactory();
  }
  async isSupportedAsync() {
    const canRecord = isRecordingSupported();
    let reason;
    if (!canRecord) reason = "MediaRecorder/captureStream unavailable";
    else if (isOpaqueOrigin()) reason = "camera and microphone are unavailable in this game document";
    return {
      canRecord,
      canUseMicrophone: canRecord && isMicrophoneSupported(),
      canUseCamera: canRecord && isCameraSupported(),
      reason
    };
  }
  getCaptureConsentAsync() {
    return this.deps.captureConsent.get();
  }
  async requestCaptureConsentAsync(opts) {
    const existing = await this.deps.captureConsent.get();
    if (existing.status === "granted") return existing;
    if (existing.status === "denied") return existing;
    if (await queryDevicePermission((opts === null || opts === void 0 ? void 0 : opts.includesCamera) ? "camera" : "microphone") === "prompt") return {
      status: "granted",
      canAskAgain: true
    };
    return this.deps.captureConsent.request({ includesCamera: opts === null || opts === void 0 ? void 0 : opts.includesCamera });
  }
  useGameAudio(node) {
    this.recorder.useGameAudio(node);
  }
  captureFrame() {
    this.recorder.captureFrame();
  }
  async cancelRecordingAsync() {
    this.recorder.cancel();
  }
  async startRecordingAsync(options) {
    const audio = normalizeAudio(options === null || options === void 0 ? void 0 : options.audio);
    const camera = normalizeCamera(options === null || options === void 0 ? void 0 : options.camera);
    if (audio.microphone || camera.enabled) await this.ensureCaptureConsent({ includesCamera: camera.enabled });
    await this.recorder.start(options);
  }
  /**
  * Throws CAPTURE_CONSENT_DENIED if consent is denied or the platform dialog
  * is declined. Otherwise resolves and recording may proceed.
  *
  * Logic:
  * - T1 / already granted (get() returns granted) → proceed
  * - Already denied → throw
  * - Device permission is 'prompt' → skip platform dialog; the browser/OS shows
  *   its own prompt during getUserMedia (single opt-in). The host cannot
  *   securely self-grant from a game signal, so app consent stays
  *   'undetermined' and the platform dialog shows on the next recording.
  * - Device permission is 'denied' → skip, let getUserMedia fail naturally
  * - Device permission is 'granted' → show the platform dialog (no system
  *   dialog is coming, so this is the user's single opt-in)
  */
  async ensureCaptureConsent(opts) {
    const consent = await this.deps.captureConsent.get();
    if (consent.status === "granted") return;
    if (consent.status === "denied") throw new Error("CAPTURE_CONSENT_DENIED");
    const deviceState = await queryDevicePermission((opts === null || opts === void 0 ? void 0 : opts.includesCamera) ? "camera" : "microphone");
    if (deviceState === "prompt" || deviceState === "denied") return;
    if ((await this.deps.captureConsent.request({ includesCamera: opts === null || opts === void 0 ? void 0 : opts.includesCamera })).status !== "granted") throw new Error("CAPTURE_CONSENT_DENIED");
  }
  async stopRecordingAsync(persist) {
    var _persist$persist, _fileEntry$mediaMetad;
    const clip = await this.recorder.stop();
    if (((_persist$persist = persist === null || persist === void 0 ? void 0 : persist.persist) !== null && _persist$persist !== void 0 ? _persist$persist : "ugc") === "none") return { ...clip };
    const quota = await this.deps.files.getQuota();
    if (clip.sizeBytes > quota.maxFileBytes) throw new Error(`[clips] clip is ${clip.sizeBytes} bytes which exceeds the ${quota.maxFileBytes}-byte upload cap; lower maxDurationMs, fps, or videoBitsPerSecond`);
    const key = `clips/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${extensionForMime(clip.mimeType)}`;
    const upload = await this.deps.files.upload({
      key,
      contentType: clip.mimeType,
      sizeBytes: clip.sizeBytes,
      visibility: "private"
    });
    let fileEntry;
    try {
      const putResponse = await fetch(upload.uploadUrl, {
        method: "PUT",
        headers: upload.uploadHeaders,
        body: clip.blob
      });
      if (!putResponse.ok) throw new Error(`[clips] upload PUT failed with status ${putResponse.status}`);
      fileEntry = await this.deps.files.confirmUpload(upload.key);
    } catch (err) {
      await this.deps.files.delete(upload.key).catch(() => void 0);
      throw err;
    }
    const data = {
      ...persist === null || persist === void 0 ? void 0 : persist.data,
      fileKey: upload.key,
      durationMs: clip.durationMs,
      width: clip.width,
      height: clip.height,
      mimeType: clip.mimeType,
      codec: (_fileEntry$mediaMetad = fileEntry.mediaMetadata) === null || _fileEntry$mediaMetad === void 0 ? void 0 : _fileEntry$mediaMetad.codec
    };
    let entry;
    try {
      entry = await this.deps.ugc.create({
        contentType: CLIP_CONTENT_TYPE,
        data,
        isPublic: false,
        title: persist === null || persist === void 0 ? void 0 : persist.title,
        tags: persist === null || persist === void 0 ? void 0 : persist.tags
      });
    } catch (err) {
      await this.deps.files.delete(upload.key).catch(() => void 0);
      throw err;
    }
    return {
      ...clip,
      ugc: entry,
      fileKey: upload.key,
      fileUrl: fileEntry.url
    };
  }
  async publishClipAsync(ugcId) {
    var _entry$data;
    const entry = await this.deps.ugc.get(ugcId);
    if (!entry) throw new Error(`[clips] UGC entry "${ugcId}" not found`);
    const fileKey = (_entry$data = entry.data) === null || _entry$data === void 0 ? void 0 : _entry$data.fileKey;
    if (typeof fileKey !== "string" || fileKey.length === 0) throw new Error(`[clips] UGC entry "${ugcId}" has no data.fileKey; refusing to publish a clip with no accessible file`);
    await this.deps.files.setVisibility(fileKey, "public");
    try {
      return await this.deps.ugc.update({
        id: ugcId,
        isPublic: true
      });
    } catch (err) {
      await this.deps.files.setVisibility(fileKey, "private").catch(() => void 0);
      throw err;
    }
  }
};

// node_modules/@series-inc/rundot-game-sdk/dist/clips-f4-5s4N3.js
var RpcAdsApi = class {
  constructor(rpcClient) {
    _defineProperty(this, "rpcClient", void 0);
    this.rpcClient = rpcClient;
  }
  requestLifecycleResume() {
    try {
      const evidence = {
        cause: "foreground",
        at: Date.now()
      };
      this.rpcClient.notify("H5_REQUEST_LIFECYCLE_RESUME", evidence);
    } catch {
    }
  }
  async showInterstitialAd(options) {
    try {
      return (await this.rpcClient.call("H5_SHOW_INTERSTITIAL_AD", options || {}, -1)).shown;
    } catch {
      this.requestLifecycleResume();
      return false;
    }
  }
  async isInterstitialAdReadyAsync() {
    return (await this.rpcClient.call("H5_IS_INTERSTITIAL_AD_READY")).ready;
  }
  async isRewardedAdReadyAsync() {
    return (await this.rpcClient.call("H5_IS_REWARDED_AD_READY")).ready;
  }
  async showRewardedAdAsync(options) {
    try {
      return (await this.rpcClient.call("H5_SHOW_REWARDED_AD", options || {}, -1)).rewardEarned;
    } catch {
      this.requestLifecycleResume();
      return false;
    }
  }
};
function initializeAds(rundotGameApiInstance, host) {
  rundotGameApiInstance.isRewardedAdReadyAsync = host.ads.isRewardedAdReadyAsync.bind(host.ads);
  rundotGameApiInstance.showRewardedAdAsync = host.ads.showRewardedAdAsync.bind(host.ads);
  rundotGameApiInstance.ads = host.ads;
}
var RpcAiApi = class {
  constructor(rpcClient) {
    _defineProperty(this, "rpcClient", void 0);
    this.rpcClient = rpcClient;
  }
  async decide(request) {
    const state2 = serializeCanvasInState(request.state);
    return mapCreditsExhaustion(this.rpcClient.call("H5_AI_DECIDE", { request: {
      ...request,
      state: state2
    } }, -1));
  }
  async requestChatCompletionAsync(request) {
    const { apiKey: _apiKey, ...requestWithoutApiKey } = request;
    return mapCreditsExhaustion(this.rpcClient.call("H5_AI_CHAT_COMPLETION", { request: requestWithoutApiKey }, -1));
  }
  async requestPromptCompletionAsync(request) {
    return mapCreditsExhaustion(this.rpcClient.call("H5_AI_CHAT_COMPLETION", { request: toPromptWireRequest(request) }, -1));
  }
  async getAvailableCompletionModels() {
    return await this.rpcClient.call("H5_AI_GET_AVAILABLE_MODELS", {}, -1);
  }
  requestChatCompletionStreamAsync(request, options) {
    const { apiKey: _apiKey, ...requestWithoutApiKey } = request;
    return this.openStream(requestWithoutApiKey, options);
  }
  requestPromptCompletionStreamAsync(request, options) {
    return this.openStream(toPromptWireRequest(request), options);
  }
  /**
  * Shared stream machinery for both open-mode and templated streams: START
  * round-trip, CHUNK/DONE/ERROR notification fan-in, ABORT on cancel, and
  * credits-exhaustion re-typing. The wire request is the only thing that
  * differs between the two public methods.
  */
  openStream(wireRequest, options) {
    const rpc = this.rpcClient;
    return { [Symbol.asyncIterator]: () => {
      const queue = [];
      const waiters = [];
      let streamId;
      let ended = false;
      let started = false;
      let startPromise = null;
      let abortPending = false;
      const subscriptions = [];
      let onAbort = null;
      const sendAbortIfReady = () => {
        if (streamId) rpc.notify("H5_AI_CHAT_COMPLETION_STREAM_ABORT", { streamId });
        else abortPending = true;
      };
      const push = (item) => {
        if (ended && item.kind !== "end") return;
        if (item.kind !== "chunk") ended = true;
        const waiter = waiters.shift();
        if (waiter) waiter(item);
        else queue.push(item);
      };
      const pull = () => {
        const ready = queue.shift();
        if (ready) return Promise.resolve(ready);
        return new Promise((resolve) => waiters.push(resolve));
      };
      const cleanup = () => {
        for (const sub of subscriptions) sub.unsubscribe();
        subscriptions.length = 0;
        if (onAbort && (options === null || options === void 0 ? void 0 : options.signal)) options.signal.removeEventListener("abort", onAbort);
        onAbort = null;
      };
      const pendingPreStart = [];
      const handleDoneNotification = (payload) => {
        push({
          kind: "chunk",
          value: payload.chunk
        });
        push({ kind: "end" });
        cleanup();
      };
      const handleErrorNotification = (payload) => {
        var _ref, _payload$message, _payload$statusCode, _ref2, _payload$code, _asCreditsExhaustedEr;
        const message = (_ref = (_payload$message = payload.message) !== null && _payload$message !== void 0 ? _payload$message : payload.error) !== null && _ref !== void 0 ? _ref : "AI chat completion stream failed";
        const candidateStatus = (_payload$statusCode = payload.statusCode) !== null && _payload$statusCode !== void 0 ? _payload$statusCode : payload.status;
        const status = typeof candidateStatus === "number" && Number.isInteger(candidateStatus) && candidateStatus >= 400 && candidateStatus <= 599 ? candidateStatus : 0;
        const code = (_ref2 = (_payload$code = payload.code) !== null && _payload$code !== void 0 ? _payload$code : payload.error) !== null && _ref2 !== void 0 ? _ref2 : "STREAM_FAILED";
        const error = (_asCreditsExhaustedEr = asCreditsExhaustedError(Object.assign(new Error(message), {
          code: payload.code,
          detail: payload.detail
        }))) !== null && _asCreditsExhaustedEr !== void 0 ? _asCreditsExhaustedEr : new RundotApiError(code, message, status);
        push({
          kind: "error",
          error
        });
        cleanup();
      };
      const ensureStarted = async () => {
        if (started) return startPromise;
        started = true;
        startPromise = (async () => {
          const chunkSub = rpc.onNotification("H5_AI_CHAT_COMPLETION_STREAM_CHUNK", (payload) => {
            if (streamId === void 0) {
              pendingPreStart.push({
                kind: "chunk",
                payload
              });
              return;
            }
            if (payload.streamId !== streamId) return;
            push({
              kind: "chunk",
              value: payload.chunk
            });
          });
          const doneSub = rpc.onNotification("H5_AI_CHAT_COMPLETION_STREAM_DONE", (payload) => {
            if (streamId === void 0) {
              pendingPreStart.push({
                kind: "done",
                payload
              });
              return;
            }
            if (payload.streamId !== streamId) return;
            handleDoneNotification(payload);
          });
          const errSub = rpc.onNotification("H5_AI_CHAT_COMPLETION_STREAM_ERROR", (payload) => {
            if (streamId === void 0) {
              pendingPreStart.push({
                kind: "error",
                payload
              });
              return;
            }
            if (payload.streamId !== streamId) return;
            handleErrorNotification(payload);
          });
          subscriptions.push(chunkSub, doneSub, errSub);
          if (options === null || options === void 0 ? void 0 : options.signal) {
            if (options.signal.aborted) {
              push({
                kind: "error",
                error: /* @__PURE__ */ new Error("aborted")
              });
              cleanup();
              return;
            }
            onAbort = () => {
              sendAbortIfReady();
              push({
                kind: "error",
                error: /* @__PURE__ */ new Error("aborted")
              });
              cleanup();
            };
            options.signal.addEventListener("abort", onAbort);
          }
          try {
            streamId = (await rpc.call("H5_AI_CHAT_COMPLETION_STREAM_START", { request: wireRequest }, -1)).streamId;
            if (abortPending) {
              rpc.notify("H5_AI_CHAT_COMPLETION_STREAM_ABORT", { streamId });
              pendingPreStart.length = 0;
              return;
            }
            for (const buffered of pendingPreStart) {
              if (buffered.payload.streamId !== streamId) continue;
              if (buffered.kind === "chunk") push({
                kind: "chunk",
                value: buffered.payload.chunk
              });
              else if (buffered.kind === "done") {
                handleDoneNotification(buffered.payload);
                break;
              } else {
                handleErrorNotification(buffered.payload);
                break;
              }
            }
            pendingPreStart.length = 0;
          } catch (err) {
            push({
              kind: "error",
              error: err instanceof Error ? err : new Error(String(err))
            });
            cleanup();
          }
        })();
        return startPromise;
      };
      return {
        next: async () => {
          await ensureStarted();
          const item = await pull();
          if (item.kind === "chunk") return {
            value: item.value,
            done: false
          };
          if (item.kind === "error") throw item.error;
          return {
            value: void 0,
            done: true
          };
        },
        return: async () => {
          if (!ended) {
            sendAbortIfReady();
            push({ kind: "end" });
          }
          ended = true;
          cleanup();
          return {
            value: void 0,
            done: true
          };
        }
      };
    } };
  }
};
var MockAiApi = class MockAiApi2 {
  async decide(request) {
    const answers = {};
    for (const [qId, q] of Object.entries(request.questions)) if (q.type === "choice") {
      const firstKey = Object.keys(q.criteria)[0];
      if (!firstKey) throw new Error(`Mock decide: choice question "${qId}" has no criteria`);
      answers[qId] = {
        choice: firstKey,
        confidence: 1
      };
    } else if (q.type === "noul") answers[qId] = { noul: 1 };
    else if (q.type === "score") answers[qId] = {
      score: 1,
      confidence: 1
    };
    return {
      answers,
      usage: {
        inputTokens: 100,
        creditsDebited: 1,
        isMultimodal: false
      }
    };
  }
  async requestChatCompletionAsync(request) {
    if (request.tools !== void 0 && request.tools.length > 0) return this.buildMockToolCallResponse(request);
    console.warn("[RUN] AI completion API not available in mock mode");
    throw new Error("AI completion API requires backend connection");
  }
  async getAvailableCompletionModels() {
    console.warn("[RUN] AI models API not available in mock mode");
    throw new Error("AI models API requires backend connection");
  }
  /**
  * Canned stream so agent loops and tool flows can be exercised offline.
  *
  * Unlike the non-streaming sibling this does NOT throw: a streaming consumer
  * that cannot get a first chunk cannot be developed against the mock at all.
  * The text is prefixed `[mock]` so it is never mistaken for a real response.
  */
  requestChatCompletionStreamAsync(request, options) {
    return this.mockCompletionStream(request, options);
  }
  async requestPromptCompletionAsync(_request) {
    console.warn("[RUN] AI prompt completion API not available in mock mode");
    throw new Error("AI prompt completion API requires backend connection");
  }
  requestPromptCompletionStreamAsync(_request, _options) {
    return this.mockUnavailableStream("AI prompt completion");
  }
  /** Warn-now, throw-on-first-`next()` iterable shared by both mock stream methods. */
  mockUnavailableStream(apiName) {
    console.warn(`[RUN] ${apiName} API not available in mock mode`);
    return { [Symbol.asyncIterator]: () => ({ next: async () => {
      throw new Error(`${apiName} API requires backend connection`);
    } }) };
  }
  /**
  * One tool call on the first pass, then text once a tool result comes back,
  * so a tool loop terminates instead of calling the same tool forever.
  */
  async *mockCompletionStream(request, options) {
    var _request$tools;
    const usage = {
      prompt_tokens: 0,
      completion_tokens: 0,
      total_tokens: 0
    };
    const tool = (_request$tools = request.tools) === null || _request$tools === void 0 ? void 0 : _request$tools[0];
    if (tool && !MockAiApi2.hasToolResult(request)) {
      var _options$signal;
      yield {
        type: "tool_call_chunk",
        index: 0,
        id: `mock-tool-${tool.name}-1`,
        name: tool.name
      };
      if (options === null || options === void 0 || (_options$signal = options.signal) === null || _options$signal === void 0 ? void 0 : _options$signal.aborted) return;
      yield {
        type: "tool_call_chunk",
        index: 0,
        argumentsDelta: "{}"
      };
      yield {
        type: "done",
        finishReason: "tool_calls",
        usage
      };
      return;
    }
    for (const text of [
      "[mock] ",
      "This is a canned response; ",
      "connect a backend for a real one."
    ]) {
      var _options$signal2;
      if (options === null || options === void 0 || (_options$signal2 = options.signal) === null || _options$signal2 === void 0 ? void 0 : _options$signal2.aborted) return;
      yield {
        type: "delta",
        text
      };
    }
    yield {
      type: "done",
      finishReason: "stop",
      usage
    };
  }
  /** True once the conversation carries a tool result, i.e. a tool already ran. */
  static hasToolResult(request) {
    return request.messages.some((message) => Array.isArray(message.content) && message.content.some((block) => block.type === "tool_result"));
  }
  /**
  * Deterministic canned response when the request supplies tools. Always
  * invokes the first tool in the list with an empty argument object — keeps
  * SDK consumers' tool-flow unit tests stable without a real provider.
  */
  buildMockToolCallResponse(request) {
    var _request$model;
    const tool = request.tools[0];
    const toolCalls = [{
      id: `mock-tool-${tool.name}-1`,
      name: tool.name,
      input: {}
    }];
    return {
      id: "mock-completion-1",
      object: "chat.completion",
      created: 0,
      model: (_request$model = request.model) !== null && _request$model !== void 0 ? _request$model : "mock",
      choices: [{
        index: 0,
        message: {
          role: "assistant",
          content: "",
          toolCalls
        },
        finish_reason: "tool_calls"
      }],
      usage: {
        prompt_tokens: 0,
        completion_tokens: 0,
        total_tokens: 0
      }
    };
  }
};
function initializeAi(rundotGameApi, _host) {
  let warned2 = false;
  const warn = () => {
    if (!warned2) {
      console.warn("[RUN] RundotGameAPI.ai is deprecated. Use RundotGameAPI.textGen instead.");
      warned2 = true;
    }
  };
  rundotGameApi.ai = {
    async decide(request) {
      return rundotGameApi.textGen.decide(request);
    },
    async requestChatCompletionAsync(request) {
      warn();
      return rundotGameApi.textGen.requestChatCompletionAsync(request);
    },
    async getAvailableCompletionModels() {
      warn();
      return rundotGameApi.textGen.getAvailableCompletionModels();
    },
    requestChatCompletionStreamAsync(request, options) {
      warn();
      return rundotGameApi.textGen.requestChatCompletionStreamAsync(request, options);
    },
    async requestPromptCompletionAsync(request) {
      warn();
      return rundotGameApi.textGen.requestPromptCompletionAsync(request);
    },
    requestPromptCompletionStreamAsync(request, options) {
      warn();
      return rundotGameApi.textGen.requestPromptCompletionStreamAsync(request, options);
    }
  };
}
function base64ToArrayBuffer(base64) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) bytes[i] = binaryString.charCodeAt(i);
  return bytes.buffer;
}
function base64DecodeInto(base64, target, offset) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  if (offset < 0 || offset + len > target.length) throw new Error(`base64DecodeInto out of bounds: offset ${offset} + ${len} decoded bytes exceeds target of ${target.length} bytes`);
  for (let i = 0; i < len; i++) target[offset + i] = binaryString.charCodeAt(i);
  return len;
}
async function readAssetInChunks(source) {
  const { totalBytes, chunkBytes } = source;
  if (!Number.isSafeInteger(totalBytes) || totalBytes < 0) throw new Error(`Invalid chunked asset size: ${totalBytes}`);
  if (!Number.isSafeInteger(chunkBytes) || chunkBytes < 1) throw new Error(`Invalid chunk size: ${chunkBytes}`);
  const assembled = new Uint8Array(totalBytes);
  let received = 0;
  while (received < totalBytes) {
    const length = Math.min(chunkBytes, totalBytes - received);
    received += await readChunkWithRetry(source, received, length, assembled);
  }
  return assembled.buffer;
}
async function readChunkWithRetry(source, position, length, target) {
  try {
    return await readChunkInto(source, position, length, target);
  } catch {
    return readChunkInto(source, position, length, target);
  }
}
async function readChunkInto(source, position, length, target) {
  const decoded = base64DecodeInto(await source.readChunk(position, length), target, position);
  if (decoded === 0) throw new Error(`Empty chunk at position ${position} of ${target.length}`);
  if (decoded > length) throw new Error(`Chunk at position ${position} returned ${decoded} bytes, more than the ${length} requested`);
  return decoded;
}
var DEFAULT_CHUNK_BYTES = 2097152;
var RpcAssetLibraryApi = class {
  constructor(rpcClient, rundotGameApi) {
    _defineProperty(this, "rpcClient", void 0);
    _defineProperty(this, "rundotGameApi", void 0);
    this.rpcClient = rpcClient;
    this.rundotGameApi = rundotGameApi;
  }
  async getPackBaseUrl(packId, version) {
    try {
      const { baseUrl } = await this.rpcClient.call("H5_ASSET_LIBRARY_GET_PACK_BASE_URL", {
        packId,
        version
      });
      return baseUrl;
    } catch (error) {
      if (isUnsupportedMessageError(error)) return defaultPackBaseUrl(packId, version);
      throw error;
    }
  }
  async loadAssetsBundle(game, bundleKey, fileType = "stow") {
    try {
      return await this.loadViaHostRpc(bundleKey);
    } catch (err) {
      try {
        return await (await this.rundotGameApi.cdn.fetchFromCdn(`${game}/${bundleKey}.${fileType}`)).arrayBuffer();
      } catch (e) {
        throw new Error(`Failed to load ${bundleKey}`);
      }
    }
  }
  /**
  * Pull the asset from the host in chunks. Only a host that predates the
  * chunk protocol (BEGIN rejected with "Unsupported message type") falls
  * back to the legacy single-shot RPC. A failure DURING the chunked
  * transfer must NOT fall back to single-shot: pushing the whole asset
  * through the bridge in one message is the exact Android wedge this
  * protocol exists to avoid (venus issue #2749). Those errors propagate to
  * the caller's CDN fallback instead.
  */
  async loadViaHostRpc(bundleKey) {
    let begin;
    try {
      begin = await this.rpcClient.callT("H5_LOAD_EMBEDDED_ASSET_BEGIN", { assetKey: bundleKey });
    } catch (error) {
      if (isUnsupportedMessageError(error)) return this.loadSingleShot(bundleKey);
      throw error;
    }
    if (!Number.isSafeInteger(begin.maxChunkBytes) || begin.maxChunkBytes < 1) throw new Error(`Host returned invalid maxChunkBytes: ${begin.maxChunkBytes}`);
    return readAssetInChunks({
      totalBytes: begin.totalBytes,
      chunkBytes: Math.min(DEFAULT_CHUNK_BYTES, begin.maxChunkBytes),
      readChunk: async (position, length) => {
        return (await this.rpcClient.callT("H5_LOAD_EMBEDDED_ASSET_CHUNK", {
          assetKey: bundleKey,
          position,
          length
        })).base64Data;
      }
    });
  }
  async loadSingleShot(bundleKey) {
    return base64ToArrayBuffer((await this.rpcClient.callT("H5_LOAD_EMBEDDED_ASSET", { assetKey: bundleKey })).base64Data);
  }
};
function initializeAssetLibrary(rundotGameApiInstance, host) {
  rundotGameApiInstance.assetLibrary = host.assetLibrary;
  rundotGameApiInstance.sharedAssets = host.assetLibrary;
}
function initializeTextGen(rundotGameApi, host) {
  rundotGameApi.textGen = host.textGen;
}
var RpcAnalyticsApi = class {
  constructor(rpcClient) {
    _defineProperty(this, "rpcClient", void 0);
    this.rpcClient = rpcClient;
  }
  async recordCustomEvent(eventName, payload) {
    this.rpcClient.notify("H5_LOG_ANALYTICS_EVENT", {
      eventName,
      params: payload
    });
  }
  async trackFunnelStep(stepNumber, stepName, funnelName, funnelOrder) {
    this.rpcClient.notify("H5_TRACK_FUNNEL_STEP", {
      stepNumber,
      stepName,
      funnelName,
      funnelOrder
    });
  }
};
function initializeAnalytics(rundotGameApiInstance, host) {
  rundotGameApiInstance.logCustomEvent = async (options) => {
    await host.analytics.recordCustomEvent(options.eventName, options.params);
  };
  rundotGameApiInstance.analytics = host.analytics;
}
var HostDeviceApi = class {
  constructor(rundotGameApi) {
    _defineProperty(this, "rundotGameApi", void 0);
    this.rundotGameApi = rundotGameApi;
  }
  getDevice() {
    const device = this.rundotGameApi._deviceData;
    if (!device) throw new Error("[RUN] Device not available. SDK initialization has not completed. Check the SDK initialization error in the console before calling getDevice().");
    return device;
  }
};
var HostEnvironmentApi = class {
  constructor(rundotGameApi) {
    _defineProperty(this, "rundotGameApi", void 0);
    this.rundotGameApi = rundotGameApi;
  }
  getEnvironment() {
    var _environment$capabili, _environment$capabili2, _environment$capabili3, _environment$capabili4, _ref, _environment$capabili5, _environment$capabili6, _environment$capabili7, _environment$capabili8, _environment$capabili9, _environment$capabili10, _environment$capabili11, _environment$capabili12, _environment$capabili13, _environment$capabili14, _environment$capabili15, _environment$capabili16, _environment$capabili17, _environment$capabili18, _environment$capabili19, _environment$isSteamD, _environment$isSteamD2, _environment$executio;
    const environment = this.rundotGameApi._environmentData;
    if (!environment) throw new Error("[RUN] Environment not available. SDK initialization has not completed. Check the SDK initialization error in the console before calling getEnvironment().");
    return {
      ...environment,
      capabilities: {
        ads: (_environment$capabili = (_environment$capabili2 = environment.capabilities) === null || _environment$capabili2 === void 0 ? void 0 : _environment$capabili2.ads) !== null && _environment$capabili !== void 0 ? _environment$capabili : true,
        purchases: (_environment$capabili3 = (_environment$capabili4 = environment.capabilities) === null || _environment$capabili4 === void 0 ? void 0 : _environment$capabili4.purchases) !== null && _environment$capabili3 !== void 0 ? _environment$capabili3 : true,
        subscriptions: (_ref = (_environment$capabili5 = (_environment$capabili6 = environment.capabilities) === null || _environment$capabili6 === void 0 ? void 0 : _environment$capabili6.subscriptions) !== null && _environment$capabili5 !== void 0 ? _environment$capabili5 : (_environment$capabili7 = environment.capabilities) === null || _environment$capabili7 === void 0 ? void 0 : _environment$capabili7.purchases) !== null && _ref !== void 0 ? _ref : true,
        fullscreen: (_environment$capabili8 = (_environment$capabili9 = environment.capabilities) === null || _environment$capabili9 === void 0 ? void 0 : _environment$capabili9.fullscreen) !== null && _environment$capabili8 !== void 0 ? _environment$capabili8 : "unavailable",
        pointerLock: (_environment$capabili10 = (_environment$capabili11 = environment.capabilities) === null || _environment$capabili11 === void 0 ? void 0 : _environment$capabili11.pointerLock) !== null && _environment$capabili10 !== void 0 ? _environment$capabili10 : false,
        cta: (_environment$capabili12 = (_environment$capabili13 = environment.capabilities) === null || _environment$capabili13 === void 0 ? void 0 : _environment$capabili13.cta) !== null && _environment$capabili12 !== void 0 ? _environment$capabili12 : environment.executionMode === "playable",
        ctaGate: (_environment$capabili14 = (_environment$capabili15 = environment.capabilities) === null || _environment$capabili15 === void 0 ? void 0 : _environment$capabili15.ctaGate) !== null && _environment$capabili14 !== void 0 ? _environment$capabili14 : false,
        persistence: (_environment$capabili16 = (_environment$capabili17 = environment.capabilities) === null || _environment$capabili17 === void 0 ? void 0 : _environment$capabili17.persistence) !== null && _environment$capabili16 !== void 0 ? _environment$capabili16 : "cloud",
        online: (_environment$capabili18 = (_environment$capabili19 = environment.capabilities) === null || _environment$capabili19 === void 0 ? void 0 : _environment$capabili19.online) !== null && _environment$capabili18 !== void 0 ? _environment$capabili18 : true
      },
      isSteamDesktop: (_environment$isSteamD = environment.isSteamDesktop) !== null && _environment$isSteamD !== void 0 ? _environment$isSteamD : false,
      isSteamDeck: (_environment$isSteamD2 = environment.isSteamDeck) !== null && _environment$isSteamD2 !== void 0 ? _environment$isSteamD2 : false,
      executionMode: (_environment$executio = environment.executionMode) !== null && _environment$executio !== void 0 ? _environment$executio : "full",
      playableInfo: environment.playableInfo
    };
  }
};
function initializeSystem(rundotGameApi, host) {
  rundotGameApi.system = host.system;
  Object.defineProperty(rundotGameApi, "capabilities", {
    get: () => host.system.getEnvironment().capabilities,
    enumerable: true
  });
  rundotGameApi.isMobile = () => {
    console.warn("[RUN] DEPRECATED: RundotGameAPI.isMobile() is deprecated. Use RundotGameAPI.system.isMobile() instead.");
    return host.system.isMobile();
  };
  rundotGameApi.isWeb = () => {
    console.warn("[RUN] DEPRECATED: RundotGameAPI.isWeb() is deprecated. Use RundotGameAPI.system.isWeb() instead.");
    return host.system.isWeb();
  };
}
var RpcFeaturesApi = class {
  constructor(rcpClient) {
    _defineProperty(this, "rpcClient", void 0);
    this.rpcClient = rcpClient;
  }
  async getExperiment(experimentName) {
    return await this.rpcClient.call("H5_GET_EXPERIMENT", { experimentName });
  }
  async getFeatureFlag(flagName) {
    return await this.rpcClient.call("H5_GET_FEATURE_FLAG", { flagName });
  }
  async getFeatureGate(gateName) {
    return await this.rpcClient.call("H5_GET_FEATURE_GATE", { gateName });
  }
};
function initializeFeaturesApi(rundotGameApi, host) {
  rundotGameApi.getExperiment = (options) => {
    return host.features.getExperiment(options.experimentName);
  };
  rundotGameApi.getFeatureGate = (options) => {
    return host.features.getFeatureGate(options.gateName);
  };
  rundotGameApi.getFeatureFlag = (options) => {
    return host.features.getFeatureFlag(options.flagName);
  };
}
var RpcLiveOpsApi = class {
  constructor(rpcClient, hooks) {
    _defineProperty(this, "cache", void 0);
    this.cache = new LiveOpsCache(() => rpcClient.call("H5_GET_LIVEOPS_CONFIG", {}), hooks);
  }
  clearConfigCache() {
    this.cache.clear();
  }
  getConfigAsync(options) {
    return this.cache.getConfig(options === null || options === void 0 ? void 0 : options.maxAgeMs);
  }
  getRawConfigAsync(options) {
    return this.cache.getRaw(options === null || options === void 0 ? void 0 : options.maxAgeMs);
  }
};
var MockLiveOpsApi = class {
  constructor(getClient, hooks) {
    this.getClient = getClient;
    this.hooks = hooks;
    _defineProperty(this, "explicitClient", void 0);
    _defineProperty(this, "configured", false);
    _defineProperty(this, "deduper", void 0);
    this.deduper = new ExposureDeduper(hooks === null || hooks === void 0 ? void 0 : hooks.onExposure);
  }
  /** Explicit override (wins over the provider). Used by tests and programmatic setup. */
  configure(config) {
    this.explicitClient = config.client;
    this.configured = true;
  }
  clearConfigCache() {
  }
  resolveClient() {
    var _this$getClient;
    if (this.configured) return this.explicitClient;
    return (_this$getClient = this.getClient) === null || _this$getClient === void 0 ? void 0 : _this$getClient.call(this);
  }
  async getConfigAsync() {
    var _this$hooks, _this$hooks$getUnitId;
    const unitId = (_this$hooks = this.hooks) === null || _this$hooks === void 0 || (_this$hooks$getUnitId = _this$hooks.getUnitId) === null || _this$hooks$getUnitId === void 0 ? void 0 : _this$hooks$getUnitId.call(_this$hooks);
    const resolved = resolveLiveOpsSection(this.resolveClient(), Date.now(), unitId);
    if (unitId !== void 0) this.deduper.record(unitId, resolved.assignments, "mock");
    return {
      ...resolved,
      configVersion: "mock"
    };
  }
  async getRawConfigAsync() {
    var _client$values, _client$overrides, _client$experiments;
    const client = this.resolveClient();
    return {
      values: (_client$values = client === null || client === void 0 ? void 0 : client.values) !== null && _client$values !== void 0 ? _client$values : {},
      overrides: (_client$overrides = client === null || client === void 0 ? void 0 : client.overrides) !== null && _client$overrides !== void 0 ? _client$overrides : [],
      experiments: (_client$experiments = client === null || client === void 0 ? void 0 : client.experiments) !== null && _client$experiments !== void 0 ? _client$experiments : [],
      configVersion: "mock",
      serverTimeMs: Date.now()
    };
  }
};
function initializeLiveOps(rundotGameApi, host) {
  rundotGameApi.liveops = {
    getConfigAsync: (options) => host.liveops.getConfigAsync(options),
    getRawConfigAsync: (options) => host.liveops.getRawConfigAsync(options)
  };
}
var RpcHapticsApi = class {
  constructor(rpcClient) {
    _defineProperty(this, "rpcClient", void 0);
    this.rpcClient = rpcClient;
  }
  async triggerHapticAsync(style) {
    await this.rpcClient.call("H5_TRIGGER_HAPTIC", { style });
  }
};
function initializeHaptics(rundotGameApi, host) {
  rundotGameApi.triggerHapticAsync = (style) => {
    return host.haptics.triggerHapticAsync(style);
  };
}
function initializeGamepad(rundotGameApiInstance, host) {
  rundotGameApiInstance.gamepad = host.gamepad;
}
var RUN_BITS_DEPRECATION_EVENT = "sdk_deprecated_run_bits_call";
var DEPRECATED_RUN_BITS_METHODS = {
  getHardCurrencyBalance: "RundotGameAPI.currency.getBalance",
  spendCurrency: "RundotGameAPI.currency.spend",
  openStore: "RundotGameAPI.shop",
  getCurrencyIcon: "the `icon` of a currency in rundot/currencies.config.json"
};
function wrapDeprecatedRunBits(iap, recordEvent) {
  const noted = /* @__PURE__ */ new Set();
  const noteDeprecatedCall = (method, replacement) => {
    if (noted.has(method)) return;
    noted.add(method);
    console.warn(`[RUN] RundotGameAPI.iap.${method} uses RUN Bits, which is deprecated. Use ${replacement} with a game currency instead.`);
    try {
      recordEvent(RUN_BITS_DEPRECATION_EVENT, {
        method,
        replacement
      });
    } catch {
    }
  };
  const methods = /* @__PURE__ */ new Map();
  return new Proxy(iap, { get(target, property) {
    const value = Reflect.get(target, property, target);
    if (typeof value !== "function") return value;
    const cached = methods.get(property);
    if (cached !== void 0) return cached;
    const replacement = typeof property === "string" ? DEPRECATED_RUN_BITS_METHODS[property] : void 0;
    const method = (...args) => {
      if (replacement !== void 0) noteDeprecatedCall(String(property), replacement);
      return Reflect.apply(value, target, args);
    };
    methods.set(property, method);
    return method;
  } });
}
var USER_CANCELLED = "USER_CANCELLED";
function isUserCancelled$1(error) {
  const { code, message } = error !== null && error !== void 0 ? error : {};
  return code === USER_CANCELLED || message === USER_CANCELLED;
}
var RpcIapApi = class {
  constructor(rpcClient) {
    _defineProperty(this, "rpcClient", void 0);
    this.rpcClient = rpcClient;
  }
  async getHardCurrencyBalance() {
    return await this.rpcClient.call("H5_IAP_GET_WALLET");
  }
  /**
  * A declined confirmation resolves as a result rather than rejecting, so a game
  * doesn't report a deliberate cancel as a failure. Everything else that rejects
  * still rejects. This lives in the SDK, not the host, for the same reason as
  * RpcShopApi: games bundle their own SDK copy, so a host change would alter the
  * contract under games already deployed.
  */
  async spendCurrency(productId, cost, options) {
    try {
      return await this.rpcClient.callT("H5_IAP_SPEND_CURRENCY", {
        amount: cost,
        productId,
        screenName: options === null || options === void 0 ? void 0 : options.screenName,
        description: options === null || options === void 0 ? void 0 : options.description,
        beneficiaryId: options === null || options === void 0 ? void 0 : options.beneficiaryId,
        contentEntryId: options === null || options === void 0 ? void 0 : options.contentEntryId
      }, -1);
    } catch (error) {
      if (!isUserCancelled$1(error)) throw error;
      return {
        success: false,
        error: USER_CANCELLED
      };
    }
  }
  /**
  * gets the subscription packages for a given tier. If no tier is provided, returns all subscription
  * packages for all tiers
  */
  async getSubscriptions(tier) {
    return await this.rpcClient.callT("H5_IAP_GET_SUBSCRIPTIONS", { tier }, -1);
  }
  /**
  * triggers the checkout for a given subscription, identified by tier and interval.
  * Rejects with a `RundotApiError` (`UNSUPPORTED_SUBSCRIPTION_INTERVAL`) before
  * any checkout when the tier does not offer that interval — LITE is weekly-only.
  * @example
  * // will trigger the checkout for the weekly CORE subscription
  * await purchaseSubscription('CORE', 'weekly')
  */
  async purchaseSubscription(tier, interval) {
    assertTierSupportsInterval(tier, interval);
    return await this.rpcClient.callT("H5_IAP_PURCHASE_SUBSCRIPTION", {
      tier,
      interval
    }, -1);
  }
  /**
  * Check if a user has a given subscription tier. If the user has a higher
  * subscription tier than the one being checked, this returns true.
  *
  * @example
  * // Returns true if the user has CORE, PLUS, PRIME, or ULTIMATE
  * await isUserSubscribed('CORE');
  *
  * // Returns true only if the user has ULTIMATE
  * await isUserSubscribed('ULTIMATE');
  */
  async isUserSubscribed(tier) {
    return await this.rpcClient.callT("H5_IAP_GET_PLAYER_SUBSCRIPTION_INFO", { tier }, -1);
  }
  async openStore() {
    return await this.rpcClient.call("H5_IAP_OPEN_STORE", void 0, -1);
  }
  async getCurrencyIcon(options) {
    return await this.rpcClient.callT("H5_IAP_GET_CURRENCY_ICON", options !== null && options !== void 0 ? options : {});
  }
  async hasUserMadePurchase() {
    return await this.rpcClient.call("H5_IAP_HAS_USER_MADE_PURCHASE");
  }
  /**
  * The host scopes this to the running game itself, so no game id is sent.
  * The legacy argument is accepted and ignored for source compatibility.
  */
  async listDirectPurchaseSkus(_legacyGameId) {
    return await this.rpcClient.callT("H5_IAP_LIST_DIRECT_PURCHASE_SKUS", {}, -1);
  }
};
function initializeIap(rundotGameApiInstance, host) {
  rundotGameApiInstance.iap = wrapDeprecatedRunBits(host.iap, (eventName, payload) => {
    host.analytics.recordCustomEvent(eventName, payload);
  });
}
var RpcCreditsApi = class {
  constructor(rpcClient) {
    _defineProperty(this, "rpcClient", void 0);
    _defineProperty(this, "autoPaywallOnExhaustion", true);
    _defineProperty(this, "autoRetryOnPurchase", true);
    this.rpcClient = rpcClient;
  }
  async getBillingContext() {
    return this.rpcClient.call("H5_CREDITS_GET_CONTEXT");
  }
  async getBalance() {
    return this.rpcClient.call("H5_CREDITS_GET_BALANCE");
  }
  async getSubscription() {
    return this.rpcClient.call("H5_CREDITS_GET_SUBSCRIPTION");
  }
  async getPlans() {
    const catalog = await this.rpcClient.call("H5_CREDITS_GET_PLANS");
    return {
      ...catalog,
      plansUnavailable: catalog.plansUnavailable === true
    };
  }
  async estimateGenerationCost(request) {
    return this.rpcClient.callT("H5_CREDITS_ESTIMATE_GENERATION_COST", request);
  }
  async openPaywall(options) {
    return this.rpcClient.callT("H5_CREDITS_OPEN_PAYWALL", options !== null && options !== void 0 ? options : {}, -1);
  }
  setAutoPaywallOnExhaustion(enabled) {
    this.autoPaywallOnExhaustion = enabled;
    this.pushConfig({ autoPaywallOnExhaustion: enabled });
  }
  getAutoPaywallOnExhaustion() {
    return this.autoPaywallOnExhaustion;
  }
  setAutoRetryOnPurchase(enabled) {
    this.autoRetryOnPurchase = enabled;
    this.pushConfig({ autoRetryOnPurchase: enabled });
  }
  getAutoRetryOnPurchase() {
    return this.autoRetryOnPurchase;
  }
  onBalanceChanged(listener) {
    const subscription = this.rpcClient.onNotification("CREDITS_BALANCE_UPDATE", listener);
    return () => subscription.unsubscribe();
  }
  pushConfig(patch) {
    this.rpcClient.notify("H5_CREDITS_SET_CONFIG", patch);
  }
};
function initializeCredits(rundotGameApiInstance, host) {
  rundotGameApiInstance.credits = host.credits;
}
var RESUME_RECOVERY_GRACE_MS = 1500;
var RpcLifecycleApi = class {
  constructor(rpcClient) {
    _defineProperty(this, "rpcClient", void 0);
    _defineProperty(this, "backButtonHandlerRegistered", false);
    _defineProperty(this, "lifecycleState", "unknown");
    _defineProperty(this, "resumeCallbacks", /* @__PURE__ */ new Set());
    _defineProperty(this, "resumeRecoveryTimer", null);
    _defineProperty(this, "pendingRecoveryEvidence", void 0);
    _defineProperty(this, "pendingNotification", null);
    _defineProperty(this, "notificationSubscriberCount", 0);
    this.rpcClient = rpcClient;
    this.rpcClient.onNotification("PAUSE", () => {
      this.markPaused();
    });
    this.rpcClient.onNotification("SLEEP", () => {
      this.markPaused();
    });
    this.rpcClient.onNotification("RESUME", () => {
      this.handleResume();
    });
    this.rpcClient.onNotification("QUIT", () => {
      this.lifecycleState = "quit";
      this.cancelResumeRecovery();
    });
  }
  /**
  * MUST be called during host initialization, BEFORE the INIT_SDK call, so
  * this subscription precedes the host's SUBSCRIBE_READY stash drain
  * (RpcClient fans out in registration order; a drain that raced ahead of
  * this wire would be unbufferable).
  */
  wireNotificationReplay() {
    return this.rpcClient.onNotification("NOTIFICATION_PARAMS_UPDATE", (params) => {
      if (this.notificationSubscriberCount === 0) this.pendingNotification = { params: params !== null && params !== void 0 ? params : {} };
    });
  }
  onQuit(callback) {
    return this.rpcClient.onNotification("QUIT", callback);
  }
  onSleep(callback) {
    return this.rpcClient.onNotification("SLEEP", callback);
  }
  onAwake(callback) {
    return this.rpcClient.onNotification("AWAKE", callback);
  }
  onResume(callback) {
    this.resumeCallbacks.add(callback);
    return { unsubscribe: () => {
      this.resumeCallbacks.delete(callback);
    } };
  }
  onPause(callback) {
    return this.rpcClient.onNotification("PAUSE", callback);
  }
  onIdentityChanged(callback) {
    return this.rpcClient.onNotification("IDENTITY_CHANGED", callback);
  }
  onNotification(callback) {
    this.notificationSubscriberCount += 1;
    const inner = this.rpcClient.onNotification("NOTIFICATION_PARAMS_UPDATE", (params) => callback({ params: params !== null && params !== void 0 ? params : {} }));
    const pending = this.pendingNotification;
    if (pending) {
      this.pendingNotification = null;
      scheduleMicrotask(() => callback(pending));
    }
    let unsubscribed = false;
    return { unsubscribe: () => {
      if (unsubscribed) return;
      unsubscribed = true;
      this.notificationSubscriberCount -= 1;
      inner.unsubscribe();
    } };
  }
  onSafeAreaChanged(callback) {
    return this.rpcClient.onNotification("H5_SAFE_AREA_CHANGED", callback);
  }
  onDeviceChanged(callback) {
    return this.rpcClient.onNotification("H5_DEVICE_CHANGED", callback);
  }
  scheduleResumeRecovery(isVisible, evidence) {
    if (this.lifecycleState !== "paused") return;
    if (evidence) this.updatePendingRecoveryEvidence(evidence);
    if (this.resumeRecoveryTimer !== null) return;
    this.resumeRecoveryTimer = setTimeout(() => {
      this.resumeRecoveryTimer = null;
      const evidenceToSend = this.pendingRecoveryEvidence;
      this.pendingRecoveryEvidence = void 0;
      if (this.lifecycleState !== "paused" || !isVisible()) return;
      try {
        this.rpcClient.notify("H5_REQUEST_LIFECYCLE_RESUME", evidenceToSend);
      } catch {
      }
    }, RESUME_RECOVERY_GRACE_MS);
  }
  cancelResumeRecovery() {
    this.pendingRecoveryEvidence = void 0;
    if (this.resumeRecoveryTimer === null) return;
    clearTimeout(this.resumeRecoveryTimer);
    this.resumeRecoveryTimer = null;
  }
  updatePendingRecoveryEvidence(evidence) {
    if (!this.pendingRecoveryEvidence) {
      this.pendingRecoveryEvidence = evidence;
      return;
    }
    if (evidence.cause === "pointer") {
      if (this.pendingRecoveryEvidence.cause !== "pointer" || evidence.at >= this.pendingRecoveryEvidence.at) this.pendingRecoveryEvidence = evidence;
    }
  }
  markPaused() {
    if (this.lifecycleState === "quit") return;
    this.lifecycleState = "paused";
  }
  handleResume() {
    this.cancelResumeRecovery();
    if (this.lifecycleState === "quit" || this.lifecycleState === "running") return;
    this.lifecycleState = "running";
    for (const callback of [...this.resumeCallbacks]) try {
      callback();
    } catch (err) {
      console.error("Error in onResume callback:", err);
    }
  }
  onBackButton(callback) {
    const inner = this.rpcClient.onNotification("BACK_BUTTON", callback);
    if (!this.backButtonHandlerRegistered) {
      this.backButtonHandlerRegistered = true;
      this.rpcClient.call("H5_BACK_BUTTON_HANDLER_SET", { active: true }).catch(() => {
      });
    }
    let unsubscribed = false;
    return { unsubscribe: () => {
      if (unsubscribed) return;
      unsubscribed = true;
      inner.unsubscribe();
      this.backButtonHandlerRegistered = false;
      this.rpcClient.call("H5_BACK_BUTTON_HANDLER_SET", { active: false }).catch(() => {
      });
    } };
  }
};
function sanitizeProfile(profile) {
  var _profile$avatarUrl;
  return {
    id: profile.id,
    username: profile.username,
    avatarUrl: (_profile$avatarUrl = profile.avatarUrl) !== null && _profile$avatarUrl !== void 0 ? _profile$avatarUrl : null,
    isAnonymous: Boolean(profile.isAnonymous)
  };
}
function wireIdentityReplica(rpcClient, rundotGameApi) {
  return rpcClient.onNotification("IDENTITY_CHANGED", (event) => {
    if (event === null || event === void 0 ? void 0 : event.profile) rundotGameApi._profileData = sanitizeProfile(event.profile);
  });
}
function wireViewportReplica(rpcClient, rundotGameApi) {
  const safeAreaSub = rpcClient.onNotification("H5_SAFE_AREA_CHANGED", (insets) => {
    applySafeAreaUpdate(rundotGameApi, insets);
  });
  const deviceSub = rpcClient.onNotification("H5_DEVICE_CHANGED", (device) => {
    if (device) rundotGameApi._deviceData = device;
  });
  return { unsubscribe: () => {
    safeAreaSub.unsubscribe();
    deviceSub.unsubscribe();
  } };
}
function initializeLifecycleApi(rundotGameApi, host) {
  rundotGameApi.lifecycles = host.lifecycle;
}
var RpcLoggingApi = class {
  constructor(host, rpcClient) {
    _defineProperty(this, "host", void 0);
    _defineProperty(this, "rpcClient", void 0);
    this.host = host;
    this.rpcClient = rpcClient;
  }
  logDebug(message, ...args) {
    if (!this.host.isInitialized) {
      console.log(message, args);
      return;
    }
    this.rpcClient.notify("H5_DEBUG", {
      level: "log",
      message: this.buildMessage(message, ...args)
    });
  }
  logError(message, ...args) {
    if (!this.host.isInitialized) {
      console.error(message, ...args);
      return;
    }
    this.rpcClient.notify("H5_DEBUG", {
      level: "error",
      message: this.buildMessage(message, ...args)
    });
  }
  buildMessage(message, ...args) {
    if (args && args.length > 0) {
      const stringArgs = [];
      for (const arg of args) {
        const argAsString = this.toStringArg(arg);
        if (argAsString) stringArgs.push(argAsString);
      }
      message += stringArgs.join(" ");
    }
    return message;
  }
  toStringArg(arg) {
    if (arg instanceof Error) return `${arg.name}: ${arg.message}`;
    if (arg) {
      if (typeof arg === "object") try {
        return JSON.stringify(arg);
      } catch (e) {
        return String(arg);
      }
      return String(arg);
    }
  }
};
function initializeLoggingApi(rundotGameApi, host) {
  rundotGameApi.log = (message, ...args) => {
    return host.logging.logDebug(message, ...args);
  };
  rundotGameApi.error = (message, ...args) => {
    return host.logging.logError(message, ...args);
  };
}
var RpcNavigationApi = class {
  constructor(rpcClient, rundotGameApi) {
    _defineProperty(this, "rundotGameApi", void 0);
    _defineProperty(this, "rpcClient", void 0);
    this.rpcClient = rpcClient;
    this.rundotGameApi = rundotGameApi;
  }
  async requestPopOrQuit(options) {
    return (await this.rpcClient.call("QUIT", options)).success;
  }
  getStackInfo() {
    var _config$context;
    this.rundotGameApi;
    return ((_config$context = window.rundotGame._config.context) === null || _config$context === void 0 ? void 0 : _config$context.stack) || {
      isInStack: false,
      stackPosition: 0,
      parentInstanceId: null,
      appType: "standalone"
    };
  }
  popApp() {
    return this.rpcClient.call("H5_STACK_POP_REQUEST");
  }
  pushApp(appId, options) {
    return this.rpcClient.call("H5_STACK_PUSH_REQUEST", {
      targetAppId: appId,
      contextData: options === null || options === void 0 ? void 0 : options.contextData,
      appParams: options === null || options === void 0 ? void 0 : options.appParams
    });
  }
  async navigateToRunPage(destination) {
    await this.rpcClient.call("H5_NAVIGATE_TO_RUN_PAGE", destination);
  }
  navigateToGame(targetGameId, options) {
    return this.rpcClient.call("H5_NAVIGATE_TO_GAME", {
      targetGameId,
      launchContext: options === null || options === void 0 ? void 0 : options.launchContext,
      returnContext: options === null || options === void 0 ? void 0 : options.returnContext
    });
  }
};
function initializeStackNavigation(rundotGameApi, host) {
  rundotGameApi._mock.stackState = {
    isInStack: false,
    stackPosition: 0,
    stackDepth: 0,
    isTopOfStack: false,
    parentInstanceId: null,
    stackHistory: []
  };
  rundotGameApi.pushAppAsync = host.navigation.pushApp.bind(host.navigation);
  rundotGameApi.popAppAsync = host.navigation.popApp.bind(host.navigation);
  rundotGameApi.getStackInfo = host.navigation.getStackInfo.bind(host.navigation);
  rundotGameApi.requestPopOrQuit = (options) => {
    return host.navigation.requestPopOrQuit(options);
  };
  rundotGameApi.navigateToGame = host.navigation.navigateToGame.bind(host.navigation);
  rundotGameApi.navigateToRunPage = host.navigation.navigateToRunPage.bind(host.navigation);
}
var SHOW_TIMEOUT_MS = 6e5;
var CAN_SHOW_TIMEOUT_MS = 1e4;
var RpcPopupsApi = class {
  constructor(rpcClient) {
    _defineProperty(this, "rpcClient", void 0);
    this.rpcClient = rpcClient;
  }
  async showToast(message, options) {
    var _options$duration, _options$variant;
    const duration = (_options$duration = options === null || options === void 0 ? void 0 : options.duration) !== null && _options$duration !== void 0 ? _options$duration : 3e3;
    const variant = (_options$variant = options === null || options === void 0 ? void 0 : options.variant) !== null && _options$variant !== void 0 ? _options$variant : "info";
    return (await this.rpcClient.call("H5_TOAST", {
      message,
      duration,
      variant,
      action: options === null || options === void 0 ? void 0 : options.action
    }, duration + 2e3)).actionTriggered;
  }
  async showLikeDialog() {
    return this.rpcClient.call("H5_LIKE_DIALOG", {}, SHOW_TIMEOUT_MS);
  }
  async canShowLikeDialog() {
    return this.rpcClient.call("H5_LIKE_DIALOG_CAN_SHOW", {}, CAN_SHOW_TIMEOUT_MS);
  }
  async showCommentsPanel() {
    return this.rpcClient.call("H5_COMMENTS_PANEL", {}, SHOW_TIMEOUT_MS);
  }
  async canShowCommentsPanel() {
    return this.rpcClient.call("H5_COMMENTS_PANEL_CAN_SHOW", {}, CAN_SHOW_TIMEOUT_MS);
  }
  async getLikeState() {
    return this.rpcClient.call("H5_LIKE_STATE", {}, CAN_SHOW_TIMEOUT_MS);
  }
};
function initializePopups(rundotGameApi, host) {
  rundotGameApi.popups = host.popups;
}
var HostProfileApi = class {
  constructor(rundotGameApi) {
    _defineProperty(this, "rundotGameApi", void 0);
    this.rundotGameApi = rundotGameApi;
  }
  getCurrentProfile() {
    const profile = this.rundotGameApi._profileData;
    if (!profile) throw new Error("[RUN] Profile not available. SDK initialization has not completed. Check the SDK initialization error in the console before calling getProfile().");
    if (!profile.id || !profile.username) throw new Error("[RUN] INIT_SDK returned an incomplete profile (missing id/username). The host must supply valid profile data.");
    return {
      id: profile.id,
      username: profile.username,
      avatarUrl: profile.avatarUrl,
      isAnonymous: profile.isAnonymous
    };
  }
};
var MockProfileApi = class {
  constructor(rundotGameApi) {
    _defineProperty(this, "rundotGameApi", void 0);
    this.rundotGameApi = rundotGameApi;
  }
  getCurrentProfile() {
    return {
      id: "mock_profile_123",
      name: "Mock User",
      username: "mockuser",
      isAnonymous: false
    };
  }
};
function initializeProfile(rundotGameApi, host) {
  rundotGameApi.getProfile = () => {
    return host.profile.getCurrentProfile();
  };
  rundotGameApi.getCurrentProfile = () => {
    console.warn("[RUN] DEPRECATED: RundotGameAPI.getCurrentProfile() is deprecated. Use RundotGameAPI.getProfile() instead. See migration guide: https://docs.rundot-game.com/migration/profile-api");
    return host.profile.getCurrentProfile();
  };
}
var RpcImageGenApi = class {
  constructor(rpcClient) {
    this.rpcClient = rpcClient;
  }
  async generate(params) {
    assertValidImageGenSeed(params.seed);
    return mapCreditsExhaustion(this.rpcClient.call("H5_IMAGE_GEN_GENERATE", params, -1));
  }
  async estimateDepth(params) {
    return mapCreditsExhaustion(this.rpcClient.call("H5_IMAGE_GEN_ESTIMATE_DEPTH", params, -1));
  }
  async removeBackground(params) {
    return mapCreditsExhaustion(this.rpcClient.call("H5_IMAGE_GEN_REMOVE_BACKGROUND", params, -1));
  }
  async upscaleImage(params) {
    return mapCreditsExhaustion(this.rpcClient.call("H5_IMAGE_GEN_UPSCALE_IMAGE", params, -1));
  }
  /**
  * The host scopes this to the running game itself, so no game id is sent.
  * The legacy argument is accepted and ignored for source compatibility.
  */
  async listModels(legacyGameId) {
    return this.rpcClient.call("H5_IMAGE_GEN_LIST_MODELS", {});
  }
  async getCompletedJobs() {
    return this.rpcClient.call("H5_POLL_COMPLETED_JOBS", { type: "imageGen" });
  }
};
var MockImageGenApi = class {
  async generate(_params) {
    console.warn("[RUN] Image generation API not available in mock mode");
    throw new Error("Image generation API requires backend connection");
  }
  async estimateDepth(_params) {
    throw new Error("Depth estimation requires backend connection");
  }
  async removeBackground(_params) {
    throw new Error("Background removal requires backend connection");
  }
  async upscaleImage(_params) {
    throw new Error("Image upscaling requires backend connection");
  }
  /** The legacy `gameId` argument is ignored; the mock always requires a backend. */
  async listModels(_legacyGameId) {
    console.warn("[RUN] Image gen models API not available in mock mode");
    throw new Error("Image gen models API requires backend connection");
  }
  async getCompletedJobs() {
    return [];
  }
};
function initializeImageGen(rundotGameApi, host) {
  rundotGameApi.imageGen = host.imageGen;
}
var RpcSpriteGenApi = class {
  constructor(rpcClient) {
    this.rpcClient = rpcClient;
  }
  warn() {
    warnDeprecated("RundotGameAPI.spriteGen", "[RUN] RundotGameAPI.spriteGen is deprecated.");
  }
  async generate(params) {
    this.warn();
    return mapCreditsExhaustion(this.rpcClient.call("H5_SPRITE_GEN_GENERATE", params, -1));
  }
  async animate(params) {
    this.warn();
    return mapCreditsExhaustion(this.rpcClient.call("H5_SPRITE_GEN_ANIMATE", params, -1));
  }
  async characterAnimate(params) {
    this.warn();
    return this.rpcClient.call("H5_SPRITE_GEN_CHARACTER_ANIMATE", params, -1);
  }
  async listCharacterWorkflows() {
    this.warn();
    return this.rpcClient.call("H5_SPRITE_GEN_LIST_CHARACTER_WORKFLOWS", {});
  }
  async listModels() {
    this.warn();
    return this.rpcClient.call("H5_SPRITE_GEN_LIST_MODELS", {});
  }
  async getCosts() {
    this.warn();
    return this.rpcClient.call("H5_SPRITE_GEN_GET_COSTS", {});
  }
  async getCompletedJobs() {
    this.warn();
    return this.rpcClient.call("H5_POLL_COMPLETED_JOBS", { type: "spriteGen" });
  }
};
var MockSpriteGenApi = class {
  async generate(_params) {
    console.warn("[RUN] Sprite generation API not available in mock mode");
    throw new Error("Sprite generation API requires backend connection");
  }
  async animate(_params) {
    console.warn("[RUN] Sprite animation API not available in mock mode");
    throw new Error("Sprite animation API requires backend connection");
  }
  async characterAnimate(_params) {
    console.warn("[RUN] Character animate API not available in mock mode");
    throw new Error("Character animate API requires backend connection");
  }
  async listCharacterWorkflows() {
    console.warn("[RUN] Character workflows API not available in mock mode");
    throw new Error("Character workflows API requires backend connection");
  }
  async listModels() {
    console.warn("[RUN] Sprite models API not available in mock mode");
    throw new Error("Sprite models API requires backend connection");
  }
  async getCosts() {
    console.warn("[RUN] Sprite costs API not available in mock mode");
    throw new Error("Sprite costs API requires backend connection");
  }
  async getCompletedJobs() {
    return [];
  }
};
function initializeSpriteGen(rundotGameApi, host) {
  const delegate = host.spriteGen;
  const warn = () => {
    warnDeprecated("RundotGameAPI.spriteGen", "[RUN] RundotGameAPI.spriteGen is deprecated.");
  };
  rundotGameApi.spriteGen = {
    generate(params) {
      warn();
      return delegate.generate(params);
    },
    animate(params) {
      warn();
      return delegate.animate(params);
    },
    characterAnimate(params) {
      warn();
      return delegate.characterAnimate(params);
    },
    listCharacterWorkflows() {
      warn();
      return delegate.listCharacterWorkflows();
    },
    listModels() {
      warn();
      return delegate.listModels();
    },
    getCosts() {
      warn();
      return delegate.getCosts();
    },
    getCompletedJobs() {
      warn();
      return delegate.getCompletedJobs();
    }
  };
}
var FALLBACK_CHUNK_SIZE = 6;
var RpcStorageApi = class {
  constructor(rpcClient, methodIds, extraBodyFields) {
    _defineProperty(this, "rpcClient", void 0);
    _defineProperty(this, "methodIds", void 0);
    _defineProperty(this, "extraBodyFields", void 0);
    _defineProperty(this, "hostSupportsMultiGet", void 0);
    _defineProperty(this, "capabilityProbePromise", void 0);
    this.rpcClient = rpcClient;
    this.methodIds = methodIds;
    this.extraBodyFields = extraBodyFields;
  }
  body(extra) {
    var _this$extraBodyFields;
    if (!this.extraBodyFields && !extra) return void 0;
    return {
      ...(_this$extraBodyFields = this.extraBodyFields) !== null && _this$extraBodyFields !== void 0 ? _this$extraBodyFields : {},
      ...extra !== null && extra !== void 0 ? extra : {}
    };
  }
  clear() {
    return this.rpcClient.call(this.methodIds.clear, this.body());
  }
  getItem(key) {
    return this.rpcClient.call(this.methodIds.getItem, this.body({ key }));
  }
  setItem(key, value) {
    return this.rpcClient.call(this.methodIds.setItem, this.body({
      key,
      value
    }));
  }
  key(index) {
    return this.rpcClient.call(this.methodIds.getKey, this.body({ index }));
  }
  length() {
    return this.rpcClient.call(this.methodIds.length, this.body());
  }
  removeItem(key) {
    return this.rpcClient.call(this.methodIds.removeItem, this.body({ key }));
  }
  removeMultipleItems(keys) {
    if (!this.methodIds.removeMultipleItems) throw new Error("Method not implemented");
    return this.rpcClient.call(this.methodIds.removeMultipleItems, this.body({ keys }));
  }
  getAllItems() {
    if (!this.methodIds.getAllItems) throw new Error("Method not implemented");
    return this.rpcClient.call(this.methodIds.getAllItems, this.body());
  }
  getAllData() {
    if (!this.methodIds.getAllData) throw new Error("Method not implemented");
    return this.rpcClient.call(this.methodIds.getAllData, this.body());
  }
  setMultipleItems(items) {
    if (!this.methodIds.setMultipleItems) throw new Error("Method not implemented");
    return this.rpcClient.call(this.methodIds.setMultipleItems, this.body({ items }));
  }
  async compareAndSwap(key, expectedValue, nextValue) {
    if (!this.methodIds.compareAndSwap) throw new Error("Method not implemented");
    return this.rpcClient.call(this.methodIds.compareAndSwap, this.body({
      key,
      expectedValue,
      nextValue
    }));
  }
  async fallbackGetMultipleItems(keys) {
    const uniqueKeys = Array.from(new Set(keys));
    const result = {};
    for (let i = 0; i < uniqueKeys.length; i += FALLBACK_CHUNK_SIZE) {
      const chunk = uniqueKeys.slice(i, i + FALLBACK_CHUNK_SIZE);
      const chunkResults = await Promise.all(chunk.map(async (k2) => ({
        key: k2,
        val: await this.getItem(k2)
      })));
      for (const { key, val } of chunkResults) if (val !== null && val !== void 0) result[key] = val;
    }
    return result;
  }
  async getMultipleItems(keys) {
    if (keys.length === 0) return Promise.resolve({});
    if (!this.methodIds.getMultipleItems) throw new Error("Method not implemented");
    if (this.hostSupportsMultiGet === false) return this.fallbackGetMultipleItems(keys);
    if (this.hostSupportsMultiGet === true) return this.rpcClient.call(this.methodIds.getMultipleItems, this.body({ keys }));
    if (this.capabilityProbePromise) {
      await this.capabilityProbePromise;
      if (this.hostSupportsMultiGet === false) return this.fallbackGetMultipleItems(keys);
      return this.rpcClient.call(this.methodIds.getMultipleItems, this.body({ keys }));
    }
    let resolveProbe;
    let rejectProbe;
    const rawProbe = new Promise((resolve, reject2) => {
      resolveProbe = resolve;
      rejectProbe = reject2;
    });
    rawProbe.catch(() => {
    });
    this.capabilityProbePromise = rawProbe;
    try {
      const result = await this.rpcClient.call(this.methodIds.getMultipleItems, this.body({ keys }));
      this.hostSupportsMultiGet = true;
      resolveProbe(true);
      return result;
    } catch (error) {
      if (isUnsupportedMessageError(error)) {
        this.hostSupportsMultiGet = false;
        resolveProbe(false);
        return this.fallbackGetMultipleItems(keys);
      }
      rejectProbe(error);
      throw error;
    } finally {
      this.capabilityProbePromise = void 0;
    }
  }
};
function settleAll(values) {
  if (typeof Promise.allSettled === "function") return Promise.allSettled(values);
  return Promise.all(Array.from(values, async (value) => {
    try {
      return {
        status: "fulfilled",
        value: await value
      };
    } catch (reason) {
      return {
        status: "rejected",
        reason
      };
    }
  }));
}
var DualEmitStorageApi = class {
  constructor(rpcClient, sharedIds, sharedScope, globalIds) {
    this.rpcClient = rpcClient;
    this.sharedIds = sharedIds;
    this.sharedScope = sharedScope;
    this.globalIds = globalIds;
  }
  sharedBody(extra) {
    const { targetAppId, namespace } = this.sharedScope;
    const body = {
      namespace,
      ...extra !== null && extra !== void 0 ? extra : {}
    };
    if (targetAppId !== void 0) body.targetAppId = targetAppId;
    return body;
  }
  clear() {
    return dualWrite(this.rpcClient.call(this.sharedIds.clear, this.sharedBody()), this.rpcClient.call(this.globalIds.clear, void 0));
  }
  getItem(key) {
    return dualRead(this.rpcClient.call(this.sharedIds.getItem, this.sharedBody({ key })), this.rpcClient.call(this.globalIds.getItem, { key }));
  }
  setItem(key, value) {
    return dualWrite(this.rpcClient.call(this.sharedIds.setItem, this.sharedBody({
      key,
      value
    })), this.rpcClient.call(this.globalIds.setItem, {
      key,
      value
    }));
  }
  key(index) {
    return dualRead(this.rpcClient.call(this.sharedIds.getKey, this.sharedBody({ index })), this.rpcClient.call(this.globalIds.getKey, { index }));
  }
  length() {
    return dualRead(this.rpcClient.call(this.sharedIds.length, this.sharedBody()), this.rpcClient.call(this.globalIds.length, void 0));
  }
  removeItem(key) {
    return dualWrite(this.rpcClient.call(this.sharedIds.removeItem, this.sharedBody({ key })), this.rpcClient.call(this.globalIds.removeItem, { key }));
  }
  removeMultipleItems(keys) {
    if (!this.sharedIds.removeMultipleItems) throw new Error("Method not implemented");
    return dualWrite(this.rpcClient.call(this.sharedIds.removeMultipleItems, this.sharedBody({ keys })), this.rpcClient.call(this.globalIds.removeMultipleItems, { keys }));
  }
  getAllItems() {
    if (!this.sharedIds.getAllItems) throw new Error("Method not implemented");
    return dualRead(this.rpcClient.call(this.sharedIds.getAllItems, this.sharedBody()), this.rpcClient.call(this.globalIds.getAllItems, void 0).then((dict) => Object.keys(dict !== null && dict !== void 0 ? dict : {})));
  }
  getAllData() {
    if (!this.sharedIds.getAllData) throw new Error("Method not implemented");
    return dualRead(this.rpcClient.call(this.sharedIds.getAllData, this.sharedBody()), this.rpcClient.call(this.globalIds.getAllItems, void 0));
  }
  setMultipleItems(items) {
    if (!this.sharedIds.setMultipleItems) throw new Error("Method not implemented");
    return dualWrite(this.rpcClient.call(this.sharedIds.setMultipleItems, this.sharedBody({ items })), this.rpcClient.call(this.globalIds.setMultipleItems, { items }));
  }
  compareAndSwap() {
    throw new Error("Method not implemented");
  }
  getMultipleItems() {
    throw new Error("Method not implemented");
  }
};
var NO_HANDLER_PREFIX = "Unsupported message type:";
function isNoHandlerError(reason) {
  return reason instanceof Error && reason.message.startsWith(NO_HANDLER_PREFIX);
}
async function dualWrite(primary, fallback) {
  const results = await settleAll([primary, fallback]);
  if (results.some((r2) => r2.status === "fulfilled")) return;
  const realError = results.find((r2) => r2.status === "rejected" && !isNoHandlerError(r2.reason));
  if (realError) throw realError.reason;
  throw results[0].reason;
}
async function dualRead(primary, fallback) {
  const results = await settleAll([primary, fallback]);
  for (const r2 of results) if (r2.status === "fulfilled") return r2.value;
  for (const r2 of results) if (r2.status === "rejected" && !isNoHandlerError(r2.reason)) throw r2.reason;
  throw results[0].reason;
}
var RpcInboundStorageApi = class {
  constructor(rpcClient, methodIds, scope) {
    _defineProperty(this, "rpcClient", void 0);
    _defineProperty(this, "methodIds", void 0);
    _defineProperty(this, "scope", void 0);
    this.rpcClient = rpcClient;
    this.methodIds = methodIds;
    this.scope = scope;
  }
  body(extra) {
    const { targetAppId, namespace } = this.scope;
    const out = {
      namespace,
      ...extra !== null && extra !== void 0 ? extra : {}
    };
    if (targetAppId !== void 0) out.targetAppId = targetAppId;
    return out;
  }
  async listSources() {
    return this.rpcClient.call(this.methodIds.listSources, this.body());
  }
  async getAllFromSource(sourceAppId) {
    return this.rpcClient.call(this.methodIds.getAllFromSource, this.body({ sourceAppId }));
  }
  async get(sourceAppId, key) {
    return this.rpcClient.call(this.methodIds.get, this.body({
      sourceAppId,
      key
    }));
  }
  async getAllForKey(key) {
    return this.rpcClient.call(this.methodIds.getAllForKey, this.body({ key }));
  }
};
function initializeStorage(rundotGameApiInstance, host) {
  rundotGameApiInstance.deviceCache = host.deviceCache;
  rundotGameApiInstance.appStorage = host.appStorage;
  rundotGameApiInstance.ownerStorage = host.ownerStorage;
  rundotGameApiInstance.sharedStorage = host.sharedStorage;
}
var RpcSimulationApi = class {
  constructor(rpcClient) {
    _defineProperty(this, "rpcClient", void 0);
    _defineProperty(this, "_simulationConfig", null);
    _defineProperty(this, "subscriptionCallbacks", /* @__PURE__ */ new Map());
    this.rpcClient = rpcClient;
    this.rpcClient.onNotification("H5_SIMULATION_UPDATE", this.handleSimulationUpdate.bind(this));
  }
  isEnabled() {
    return true;
  }
  async validateSlotAssignmentAsync(containerId, slotId, itemId) {
    return this.rpcClient.call("H5_SIMULATION_VALIDATE_ASSIGNMENT", {
      containerId,
      slotId,
      itemId
    });
  }
  async subscribeAsync(options) {
    this.ensureValidSubscribeOptions(options);
    const subscriptionId = generateId();
    this.subscriptionCallbacks.set(subscriptionId, options.onUpdate);
    try {
      await this.rpcClient.call("H5_SIMULATION_SUBSCRIBE", {
        subscriptionId,
        entities: options.entities,
        tags: options.tags,
        activeRuns: options.activeRuns,
        roomId: options.roomId
      });
    } catch (error) {
      this.subscriptionCallbacks.delete(subscriptionId);
      throw error;
    }
    let unsubscribed = false;
    return () => {
      if (unsubscribed) return;
      unsubscribed = true;
      this.subscriptionCallbacks.delete(subscriptionId);
      this.rpcClient.notify("H5_SIMULATION_UNSUBSCRIBE", { subscriptionId });
    };
  }
  executeBatchOperationsAsync(operations, validateOnly) {
    return this.rpcClient.call("H5_SIMULATION_BATCH_OPERATIONS", {
      operations,
      validateOnly
    });
  }
  async getAvailableItemsAsync(containerId, slotId) {
    return (await this.rpcClient.call("H5_SIMULATION_GET_AVAILABLE_ITEMS", {
      containerId,
      slotId
    })).availableItems || [];
  }
  calculatePowerPreviewAsync(containerId, slotId, candidateItemId) {
    return this.rpcClient.call("H5_SIMULATION_CALCULATE_POWER_PREVIEW", {
      containerId,
      slotId,
      candidateItemId
    });
  }
  assignItemToSlotAsync(containerId, slotId, itemId) {
    return this.rpcClient.call("H5_SIMULATION_ASSIGN_ITEM", {
      containerId,
      slotId,
      itemId
    });
  }
  removeItemFromSlotAsync(containerId, slotId) {
    return this.rpcClient.call("H5_SIMULATION_REMOVE_ITEM", {
      containerId,
      slotId
    });
  }
  async getSlotContainersAsync() {
    return (await this.rpcClient.call("H5_SIMULATION_GET_CONTAINERS", {})).containers || [];
  }
  async getSlotAssignmentsAsync(containerId) {
    const response = await this.rpcClient.call("H5_SIMULATION_GET_ASSIGNMENTS", { containerId });
    return Array.isArray(response) ? response : response.assignments || [];
  }
  async getStateAsync(selector) {
    var _selector$scopeId;
    const response = await this.rpcClient.call("H5_SIMULATION_GET_STATE", selector && typeof selector === "object" ? { scopeId: (_selector$scopeId = selector.scopeId) !== null && _selector$scopeId !== void 0 ? _selector$scopeId : "" } : { roomId: selector });
    if (response.configuration) this._simulationConfig = response.configuration;
    return response;
  }
  async getConfigAsync(roomId) {
    if (this._simulationConfig) return this._simulationConfig;
    const config = await this.rpcClient.call("H5_SIMULATION_GET_CONFIG", { roomId });
    if (config) {
      this._simulationConfig = config;
      return config;
    }
    throw new Error("No simulation configuration available");
  }
  executeRecipeAsync(recipeId, inputs, options) {
    return this.rpcClient.call("H5_SIMULATION_EXECUTE_RECIPE", {
      recipeId,
      inputs,
      roomId: options === null || options === void 0 ? void 0 : options.roomId,
      batchAmount: options === null || options === void 0 ? void 0 : options.batchAmount,
      allowPartialBatch: options === null || options === void 0 ? void 0 : options.allowPartialBatch,
      entity: options === null || options === void 0 ? void 0 : options.entity,
      nonce: options === null || options === void 0 ? void 0 : options.nonce
    });
  }
  collectRecipeAsync(runId) {
    return this.rpcClient.call("H5_SIMULATION_COLLECT_RECIPE", { runId });
  }
  resetStateAsync(options) {
    return this.rpcClient.call("H5_SIMULATION_RESET_STATE", { initializeRecipe: options === null || options === void 0 ? void 0 : options.initializeRecipe });
  }
  getActiveRunsAsync(options) {
    return this.rpcClient.call("H5_SIMULATION_GET_ACTIVE_RUNS", {
      roomId: options === null || options === void 0 ? void 0 : options.roomId,
      includeQueued: options === null || options === void 0 ? void 0 : options.includeQueued
    });
  }
  executeScopedRecipeAsync(recipeId, entity, inputs, options) {
    var _options$roomId;
    return this.rpcClient.call("H5_SIMULATION_EXECUTE_SCOPED_RECIPE", {
      recipeId,
      entity,
      inputs,
      roomId: (_options$roomId = options === null || options === void 0 ? void 0 : options.roomId) !== null && _options$roomId !== void 0 ? _options$roomId : null,
      options
    });
  }
  getAvailableRecipesAsync(options) {
    return this.rpcClient.call("H5_SIMULATION_GET_AVAILABLE_RECIPES", {
      roomId: (options === null || options === void 0 ? void 0 : options.roomId) || null,
      includeActorRecipes: (options === null || options === void 0 ? void 0 : options.includeActorRecipes) || false
    });
  }
  getRecipeRequirementsAsync(recipe) {
    return this.rpcClient.call("H5_SIMULATION_GET_RECIPE_REQUIREMENTS", {
      recipeId: recipe.recipeId,
      nonce: recipe.nonce,
      entity: recipe.entity,
      batchAmount: recipe.batchAmount
    });
  }
  getBatchRecipeRequirementsAsync(recipes) {
    return this.rpcClient.call("H5_SIMULATION_GET_BATCH_RECIPE_REQUIREMENTS", { recipes });
  }
  triggerRecipeChainAsync(recipeId, options) {
    return this.rpcClient.call("H5_SIMULATION_TRIGGER_RECIPE_CHAIN", {
      triggerRecipeId: recipeId,
      context: options === null || options === void 0 ? void 0 : options.context,
      roomId: options === null || options === void 0 ? void 0 : options.roomId
    });
  }
  getEntityMetadataAsync(entityId) {
    return this.rpcClient.call("H5_SIMULATION_GET_ENTITY_METADATA", { entityId });
  }
  async resolveFieldValueAsync(entityId, fieldPath, entity) {
    return (await this.rpcClient.call("H5_SIMULATION_RESOLVE_VALUE", {
      entityId,
      fieldPath,
      entity
    })).value;
  }
  handleSimulationUpdate(notification) {
    if (!notification || !notification.subscriptionId) {
      console.warn("[RUN] Received malformed simulation update");
      return;
    }
    const callback = this.subscriptionCallbacks.get(notification.subscriptionId);
    if (!callback) {
      console.warn("[RUN] Received update for unknown subscription:", notification.subscriptionId);
      return;
    }
    try {
      callback(notification.updates);
    } catch (error) {
      console.error("[RUN] Error in simulation subscription callback", error);
    }
  }
  ensureValidSubscribeOptions(options) {
    if (typeof options !== "object" || options === null) throw new Error("Simulation subscribe requires an options object");
    const opts = options;
    if (typeof opts.onUpdate !== "function") throw new Error("Simulation subscribe requires an onUpdate callback");
    if (!(Array.isArray(opts.entities) && opts.entities.length > 0 || Array.isArray(opts.tags) && opts.tags.length > 0 || Boolean(opts.activeRuns))) throw new Error("Simulation subscribe requires at least one filter (entities, tags, activeRuns)");
  }
};
function initializeSimulation(rundotGameApi, host) {
  rundotGameApi.simulation = { isEnabled: () => true };
  rundotGameApi.simulation.getConfigAsync = host.simulation.getConfigAsync.bind(host.simulation);
  rundotGameApi.simulation.getStateAsync = host.simulation.getStateAsync.bind(host.simulation);
  rundotGameApi.simulation.executeRecipeAsync = (recipeId, inputs, options) => {
    return host.simulation.executeRecipeAsync(recipeId, inputs, options);
  };
  rundotGameApi.simulation.getActiveRunsAsync = host.simulation.getActiveRunsAsync.bind(host.simulation);
  rundotGameApi.simulation.collectRecipeAsync = (runId) => {
    return host.simulation.collectRecipeAsync(runId);
  };
  rundotGameApi.simulation.executeScopedRecipeAsync = (recipeId, entity, inputs, options) => {
    return host.simulation.executeScopedRecipeAsync(recipeId, entity, inputs, options);
  };
  rundotGameApi.simulation.triggerRecipeChainAsync = (recipeId, options) => {
    return host.simulation.triggerRecipeChainAsync(recipeId, options);
  };
  rundotGameApi.simulation.getAvailableRecipesAsync = async (options) => {
    return host.simulation.getAvailableRecipesAsync(options);
  };
  rundotGameApi.simulation.getRecipeRequirementsAsync = (recipe) => {
    return host.simulation.getRecipeRequirementsAsync(recipe);
  };
  rundotGameApi.simulation.getBatchRecipeRequirementsAsync = (recipes) => {
    return host.simulation.getBatchRecipeRequirementsAsync(recipes);
  };
  rundotGameApi.simulation.resolveFieldValueAsync = (entityId, fieldPath, entity) => {
    return host.simulation.resolveFieldValueAsync(entityId, fieldPath, entity);
  };
  rundotGameApi.simulation.getEntityMetadataAsync = (entityId) => {
    return host.simulation.getEntityMetadataAsync(entityId);
  };
  rundotGameApi.simulation.getSlotAssignmentsAsync = (containerId) => {
    return host.simulation.getSlotAssignmentsAsync(containerId);
  };
  rundotGameApi.simulation.getSlotContainersAsync = () => {
    return host.simulation.getSlotContainersAsync();
  };
  rundotGameApi.simulation.assignItemToSlotAsync = (containerId, slotId, itemId) => {
    return host.simulation.assignItemToSlotAsync(containerId, slotId, itemId);
  };
  rundotGameApi.simulation.removeItemFromSlotAsync = (containerId, slotId) => {
    return host.simulation.removeItemFromSlotAsync(containerId, slotId);
  };
  rundotGameApi.simulation.getAvailableItemsAsync = (containerId, slotId) => {
    return host.simulation.getAvailableItemsAsync(containerId, slotId);
  };
  rundotGameApi.simulation.calculatePowerPreviewAsync = (containerId, slotId, candidateItemId) => {
    return host.simulation.calculatePowerPreviewAsync(containerId, slotId, candidateItemId);
  };
  rundotGameApi.simulation.executeBatchOperationsAsync = (operations, validateOnly) => {
    return host.simulation.executeBatchOperationsAsync(operations, validateOnly);
  };
  rundotGameApi.simulation.validateSlotAssignmentAsync = (containerId, slotId, itemId) => {
    return host.simulation.validateSlotAssignmentAsync(containerId, slotId, itemId);
  };
  rundotGameApi.simulation.subscribeAsync = (options) => {
    return host.simulation.subscribeAsync(options);
  };
  rundotGameApi.simulation.resetStateAsync = (options) => {
    return host.simulation.resetStateAsync(options);
  };
}
var HostTimeApi = class {
  constructor(rpcClient, rundotGameApi) {
    _defineProperty(this, "rpcClient", void 0);
    _defineProperty(this, "rundotGameApi", void 0);
    this.rpcClient = rpcClient;
    this.rundotGameApi = rundotGameApi;
  }
  async requestTimeAsync() {
    return await this.rpcClient.call("H5_REQUEST_SERVER_TIME", {});
  }
  formatTime(timestamp, options) {
    const locale = this.rundotGameApi.getLocale();
    const date = new Date(timestamp);
    const dateTimeOptions = {
      dateStyle: options.dateStyle || "medium",
      timeStyle: options.timeStyle || "medium",
      hour12: options.hour12 !== void 0 ? options.hour12 : true,
      ...options
    };
    return date.toLocaleString(locale, dateTimeOptions);
  }
  formatNumber(value, options) {
    try {
      const locale = this.rundotGameApi.getLocale();
      const numberOptions = {
        style: (options === null || options === void 0 ? void 0 : options.style) || "decimal",
        minimumFractionDigits: (options === null || options === void 0 ? void 0 : options.minimumFractionDigits) || 0,
        maximumFractionDigits: (options === null || options === void 0 ? void 0 : options.maximumFractionDigits) || 2,
        ...options
      };
      return value.toLocaleString(locale, numberOptions);
    } catch (error) {
      console.error("[RUN] Error formatting number:", error);
      return String(value);
    }
  }
  async getFutureTimeAsync(options) {
    const timeInfo = await this.requestTimeAsync();
    const serverTime = new Date(timeInfo.serverTime);
    const result = new Date(serverTime);
    if (options === null || options === void 0 ? void 0 : options.days) result.setDate(result.getDate() + options.days);
    if (options === null || options === void 0 ? void 0 : options.hours) result.setHours(result.getHours() + options.hours);
    if (options === null || options === void 0 ? void 0 : options.minutes) result.setMinutes(result.getMinutes() + options.minutes);
    if (options === null || options === void 0 ? void 0 : options.timeOfDay) {
      const { hour = 0, minute = 0, second = 0 } = options.timeOfDay;
      timeInfo.timezoneOffset || (/* @__PURE__ */ new Date()).getTimezoneOffset();
      const localHour = hour;
      result.setHours(localHour, minute, second, 0);
    }
    if (options === null || options === void 0 ? void 0 : options.timezone) switch (options.timezone.toUpperCase()) {
      case "PT":
      case "PST":
      case "PDT": {
        const ptOffset = isPacificDaylightTime(result) ? -7 : -8;
        result.setUTCHours(0, 0, 0, 0);
        const { hour = 0, minute = 0, second = 0 } = options.timeOfDay || {};
        const utcHour = (hour - ptOffset) % 24;
        result.setUTCHours(utcHour, minute, second, 0);
        break;
      }
      default:
        console.warn("[RUN] Timezone " + options.timezone + " not supported, using local time");
    }
    return result.getTime();
  }
};
function initializeTime(rundotGameApi, host) {
  rundotGameApi.requestTimeAsync = () => {
    return host.time.requestTimeAsync();
  };
  rundotGameApi.getFutureTimeAsync = (options) => {
    return host.time.getFutureTimeAsync(options);
  };
  rundotGameApi.formatTime = (timestamp, options) => {
    return host.time.formatTime(timestamp, options);
  };
  rundotGameApi.formatNumber = (value, options) => {
    return host.time.formatNumber(value, options);
  };
}
var RpcLeaderboardApi = class {
  constructor(rpcClient) {
    _defineProperty(this, "rpcClient", void 0);
    _defineProperty(this, "tokenCache", /* @__PURE__ */ new Map());
    this.rpcClient = rpcClient;
  }
  /**
  * Create a score token for submitting a score.
  * Token is cached for automatic hash computation if score sealing is enabled.
  *
  * @param mode - Optional game mode
  * @returns Score token with sealing data if enabled
  */
  async createScoreToken(mode) {
    const token = await this.rpcClient.call("H5_LEADERBOARD_CREATE_SCORE_TOKEN", mode ? { mode } : {});
    this.tokenCache.set(token.token, token);
    return token;
  }
  /**
  * Submit a score to the leaderboard.
  * Automatically computes hash if score sealing is enabled and token was created via createScoreToken().
  *
  * @param params - Score submission parameters
  * @returns Submission result with acceptance status and rank
  * @throws Error if token not found in cache
  */
  async submitScore(params) {
    if (params.replay !== void 0) assertReplayWithinInlineCap(params.replay);
    let hash;
    if (params.token) {
      const cachedToken = this.tokenCache.get(params.token);
      if (!cachedToken) throw new Error("Invalid token: not found in cache. Did you call createScoreToken() first?");
      if (cachedToken.sealingNonce && cachedToken.sealingSecret) hash = await computeScoreHash(params.score, params.duration, params.token, cachedToken.sealingNonce, cachedToken.sealingSecret);
      this.tokenCache.delete(params.token);
    }
    try {
      return await this.rpcClient.call("H5_LEADERBOARD_SUBMIT_SCORE", {
        token: params.token,
        score: params.score,
        duration: params.duration,
        mode: params.mode,
        period: params.period,
        telemetry: params.telemetry,
        metadata: params.metadata,
        hash,
        replay: params.replay
      });
    } catch (error) {
      const mapped = mapSubmitScoreFailure(error);
      if (mapped) return mapped;
      throw error;
    }
  }
  getPagedScores(options) {
    return this.rpcClient.call("H5_LEADERBOARD_GET_PAGED_SCORES", options !== null && options !== void 0 ? options : {});
  }
  getMyRank(options) {
    return this.rpcClient.call("H5_LEADERBOARD_GET_MY_RANK", options !== null && options !== void 0 ? options : {});
  }
  getPodiumScores(options) {
    return this.rpcClient.call("H5_LEADERBOARD_GET_PODIUM_SCORES", options !== null && options !== void 0 ? options : {});
  }
  async getCohortScores(options) {
    try {
      const res = await this.rpcClient.call("H5_LEADERBOARD_GET_COHORT_SCORES", options !== null && options !== void 0 ? options : {});
      return normalizeScoresResponse(res);
    } catch (error) {
      throw mapLeaderboardCallError(error, "getCohortScores");
    }
  }
  async getLeagueStatus(options) {
    try {
      return await this.rpcClient.call("H5_LEADERBOARD_GET_LEAGUE_STATUS", options !== null && options !== void 0 ? options : {});
    } catch (error) {
      throw mapLeaderboardCallError(error, "getLeagueStatus");
    }
  }
  async getPendingRewards() {
    try {
      const res = await this.rpcClient.call("H5_LEADERBOARD_GET_PENDING_REWARDS", {});
      if (Array.isArray(res)) return res;
      return Array.isArray(res === null || res === void 0 ? void 0 : res.rewards) ? res.rewards : [];
    } catch (error) {
      throw mapLeaderboardCallError(error, "getPendingRewards");
    }
  }
  async claimReward(rewardId) {
    if (typeof rewardId !== "string" || rewardId.trim().length === 0) throw new RundotApiError("INVALID_ARGUMENT", "rewardId must be a non-empty string", 400);
    try {
      return await this.rpcClient.call("H5_LEADERBOARD_CLAIM_REWARD", { rewardId: rewardId.trim() });
    } catch (error) {
      throw mapLeaderboardCallError(error, "claimReward");
    }
  }
};
var MIN_SCORE = 0;
var MAX_SCORE = 999999999;
var MIN_DURATION_SEC = 10;
var MAX_DURATION_SEC = 3600;
var MAX_METADATA_BYTES = 20480;
function validateSubmitScore(params) {
  const { score, duration, metadata } = params;
  if (typeof score !== "number" || Number.isNaN(score)) throw new RundotApiError("INVALID_ARGUMENT", "Score must be a valid number", 400);
  if (score < MIN_SCORE || score > MAX_SCORE) throw new RundotApiError("INVALID_ARGUMENT", "Score out of bounds", 400);
  if (!Number.isFinite(duration) || duration < 0) throw new RundotApiError("INVALID_ARGUMENT", "Duration must be a positive number", 400);
  if (duration < MIN_DURATION_SEC || duration > MAX_DURATION_SEC) throw new RundotApiError("INVALID_ARGUMENT", "Duration out of bounds", 400);
  if (metadata !== void 0 && metadata !== null) {
    if (typeof metadata !== "object" || Array.isArray(metadata)) throw new RundotApiError("INVALID_ARGUMENT", "Metadata must be a plain object", 400);
    let serialized;
    try {
      serialized = JSON.stringify(metadata);
    } catch {
      throw new RundotApiError("INVALID_ARGUMENT", "Metadata must be JSON serializable", 400);
    }
    if (utf8ByteLength(serialized) > MAX_METADATA_BYTES) throw new RundotApiError("INVALID_ARGUMENT", "Metadata exceeds 20KB limit", 400);
    const reparsed = JSON.parse(serialized);
    if (typeof reparsed !== "object" || reparsed === null || Array.isArray(reparsed)) throw new RundotApiError("INVALID_ARGUMENT", "Metadata must be an object", 400);
  }
}
function getISOWeek(date) {
  const temp = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
  const dayNum = temp.getUTCDay() || 7;
  temp.setUTCDate(temp.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(temp.getUTCFullYear(), 0, 1));
  const week = Math.ceil(((temp.getTime() - yearStart.getTime()) / 864e5 + 1) / 7);
  return {
    year: temp.getUTCFullYear(),
    week
  };
}
var DAYS_IN_MONTH$1 = [
  31,
  28,
  31,
  30,
  31,
  30,
  31,
  31,
  30,
  31,
  30,
  31
];
var STRICT_DATE_ONLY_RE = /^(\d{4})-(\d{2})-(\d{2})$/;
var STRICT_ISO_DATETIME_RE = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.\d+)?(?:[Zz]|([+-]\d{2}):?(\d{2}))$/;
function isValidCalendarDate(year, month, day) {
  if (month < 1 || month > 12) return false;
  const isLeap = year % 4 === 0 && year % 100 !== 0 || year % 400 === 0;
  const maxDay = month === 2 && isLeap ? 29 : DAYS_IN_MONTH$1[month - 1];
  return day >= 1 && day <= maxDay;
}
function parseIntervalAnchorMs(anchorUtc) {
  if (typeof anchorUtc === "number") return Number.isFinite(anchorUtc) ? Math.floor(anchorUtc / 1e3) * 1e3 : null;
  if (typeof anchorUtc !== "string") return null;
  const trimmed = anchorUtc.trim();
  if (!trimmed) return null;
  let parsedMs;
  const dateOnlyMatch = STRICT_DATE_ONLY_RE.exec(trimmed);
  if (dateOnlyMatch) {
    if (!isValidCalendarDate(Number(dateOnlyMatch[1]), Number(dateOnlyMatch[2]), Number(dateOnlyMatch[3]))) return null;
    parsedMs = Date.parse(`${trimmed}T00:00:00Z`);
  } else {
    const isoMatch = STRICT_ISO_DATETIME_RE.exec(trimmed);
    if (!isoMatch) return null;
    const year = Number(isoMatch[1]);
    const month = Number(isoMatch[2]);
    const day = Number(isoMatch[3]);
    const hour = Number(isoMatch[4]);
    const minute = Number(isoMatch[5]);
    const second = Number(isoMatch[6]);
    if (!isValidCalendarDate(year, month, day) || hour > 23 || minute > 59 || second > 59) return null;
    if (isoMatch[7] !== void 0) {
      const tzHour = Math.abs(Number(isoMatch[7]));
      const tzMin = Number(isoMatch[8]);
      if (tzHour > 23 || tzMin > 59) return null;
    }
    parsedMs = Date.parse(trimmed);
  }
  return Number.isFinite(parsedMs) ? Math.floor(parsedMs / 1e3) * 1e3 : null;
}
function computePeriodMeta(type, now = /* @__PURE__ */ new Date(), interval) {
  const y = now.getUTCFullYear();
  const m2 = now.getUTCMonth();
  const d = now.getUTCDate();
  const pad = (n) => String(n).padStart(2, "0");
  switch (type) {
    case "daily":
      return {
        periodInstance: `daily_${y}-${pad(m2 + 1)}-${pad(d)}`,
        windowEndsAt: Date.UTC(y, m2, d + 1, 0, 0, 0, 0)
      };
    case "weekly": {
      const { year, week } = getISOWeek(now);
      const daysUntilMonday = 8 - (now.getUTCDay() || 7);
      return {
        periodInstance: `weekly_${year}-W${pad(week)}`,
        windowEndsAt: Date.UTC(y, m2, d + daysUntilMonday, 0, 0, 0, 0)
      };
    }
    case "monthly":
      return {
        periodInstance: `monthly_${y}-${pad(m2 + 1)}`,
        windowEndsAt: Date.UTC(y, m2 + 1, 1, 0, 0, 0, 0)
      };
    case "interval": {
      var _parseIntervalAnchorM;
      const durationSec = typeof (interval === null || interval === void 0 ? void 0 : interval.durationSec) === "number" && Number.isInteger(interval.durationSec) && interval.durationSec >= 60 && interval.durationSec <= 31536e3 ? interval.durationSec : 259200;
      const anchorMs = (_parseIntervalAnchorM = parseIntervalAnchorMs(interval === null || interval === void 0 ? void 0 : interval.anchorUtc)) !== null && _parseIntervalAnchorM !== void 0 ? _parseIntervalAnchorM : Date.UTC(y, m2, d, 0, 0, 0, 0);
      const durationMs = durationSec * 1e3;
      const startMs = anchorMs + Math.floor((now.getTime() - anchorMs) / durationMs) * durationMs;
      const start = new Date(startMs);
      return {
        periodInstance: `interval_${`${String(start.getUTCFullYear()).padStart(4, "0")}${pad(start.getUTCMonth() + 1)}${pad(start.getUTCDate())}T${pad(start.getUTCHours())}${pad(start.getUTCMinutes())}${pad(start.getUTCSeconds())}Z`}_${durationSec}s`,
        windowEndsAt: startMs + durationMs
      };
    }
    default:
      return {
        periodInstance: "alltime",
        windowEndsAt: Number.MAX_SAFE_INTEGER
      };
  }
}
function deepMergePayload(target, source) {
  const out = { ...target };
  for (const [k2, v] of Object.entries(source)) {
    const existing = out[k2];
    if (typeof v === "number" && typeof existing === "number") out[k2] = existing + v;
    else if (v && typeof v === "object" && !Array.isArray(v) && existing && typeof existing === "object" && !Array.isArray(existing)) out[k2] = deepMergePayload(existing, v);
    else out[k2] = v;
  }
  return out;
}
var MockLeaderboardApi = class {
  nowMs() {
    return Date.now() + this.mockClockOffsetMs;
  }
  /**
  * Local dev helper: advance the mock clock past the current cohort window's end
  * so subsequent `submitScore` / `settleNow` calls enter a fresh window (e.g., to
  * test multi-window bronze -> silver -> gold progression locally).
  */
  advanceMockWindow(options) {
    const targetMs = this.resolveCohortWindow(options).windowEndsAt + 1e3;
    const realNow = Date.now();
    if (targetMs > realNow + this.mockClockOffsetMs) this.mockClockOffsetMs = targetMs - realNow;
    return this.nowMs();
  }
  constructor(options) {
    _defineProperty(this, "tokens", /* @__PURE__ */ new Map());
    _defineProperty(this, "tokenCache", /* @__PURE__ */ new Map());
    _defineProperty(this, "entriesByMode", /* @__PURE__ */ new Map());
    _defineProperty(this, "cohortBuckets", /* @__PURE__ */ new Map());
    _defineProperty(this, "assignedWindows", /* @__PURE__ */ new Map());
    _defineProperty(this, "settledWindows", /* @__PURE__ */ new Map());
    _defineProperty(this, "rewards", /* @__PURE__ */ new Map());
    _defineProperty(this, "tokenCounter", 0);
    _defineProperty(this, "rewardCounter", 0);
    _defineProperty(this, "mockClockOffsetMs", 0);
    _defineProperty(this, "enableScoreSealing", false);
    _defineProperty(this, "scoreSealingSecret", "mock-leaderboard-secret-key");
    _defineProperty(this, "cohortOptions", null);
    _defineProperty(this, "currentTierIndex", 0);
    _defineProperty(this, "lastLeagueResult", null);
    if (options === null || options === void 0 ? void 0 : options.enableScoreSealing) this.enableScoreSealing = true;
    if (options === null || options === void 0 ? void 0 : options.scoreSealingSecret) this.scoreSealingSecret = options.scoreSealingSecret;
    if (options === null || options === void 0 ? void 0 : options.cohort) this.configureCohort(options.cohort);
  }
  /**
  * Configure mock leaderboard settings
  *
  * @param options - Configuration options
  */
  configure(options) {
    if (typeof options.enableScoreSealing === "boolean") this.enableScoreSealing = options.enableScoreSealing;
    if (options.scoreSealingSecret) this.scoreSealingSecret = options.scoreSealingSecret;
    if (options.cohort) this.configureCohort(options.cohort);
  }
  configureCohort(cohort) {
    this.cohortOptions = cohort;
    if (cohort.league) {
      var _cohort$league$startT;
      const tierCount = Math.max(1, cohort.league.tiers.length);
      this.currentTierIndex = Math.max(0, Math.min((_cohort$league$startT = cohort.league.startTier) !== null && _cohort$league$startT !== void 0 ? _cohort$league$startT : 0, tierCount - 1));
    }
  }
  /**
  * Add synthetic opponent entries to the local mock cohort bucket for testing rankings and zones.
  */
  addMockCohortEntry(entry, options) {
    var _entry$username, _entry$avatarUrl, _entry$duration, _entry$submittedAt, _entry$isSeed, _entry$metadata;
    const resolved = this.resolveCohortWindow(options);
    if (this.settledWindows.has(resolved.windowKey)) throw new RundotApiError("INVALID_ARGUMENT", "Cohort bucket is already settled", 400);
    const filtered = this.getOrCreateCohortBucket(resolved.bucketId, resolved.size).filter((e) => e.profileId !== entry.profileId);
    filtered.push({
      profileId: entry.profileId,
      username: (_entry$username = entry.username) !== null && _entry$username !== void 0 ? _entry$username : entry.profileId,
      avatarUrl: (_entry$avatarUrl = entry.avatarUrl) !== null && _entry$avatarUrl !== void 0 ? _entry$avatarUrl : null,
      score: entry.score,
      duration: (_entry$duration = entry.duration) !== null && _entry$duration !== void 0 ? _entry$duration : 30,
      submittedAt: (_entry$submittedAt = entry.submittedAt) !== null && _entry$submittedAt !== void 0 ? _entry$submittedAt : Date.now(),
      rank: null,
      isSeed: (_entry$isSeed = entry.isSeed) !== null && _entry$isSeed !== void 0 ? _entry$isSeed : false,
      metadata: (_entry$metadata = entry.metadata) !== null && _entry$metadata !== void 0 ? _entry$metadata : null
    });
    this.sortAndRankCohort(filtered, resolved.scoreOrder);
    this.cohortBuckets.set(resolved.bucketId, filtered);
  }
  /**
  * Add a mock pending (or expired) reward directly for local testing.
  */
  addMockReward(reward) {
    this.rewards.set(reward.rewardId, {
      reward,
      claimed: false
    });
  }
  generateNonce() {
    return (Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2)).slice(0, 64);
  }
  getModeKey(mode) {
    return `${mode || "default"}`;
  }
  getEntriesForMode(mode) {
    const key = this.getModeKey(mode);
    if (!this.entriesByMode.has(key)) this.entriesByMode.set(key, []);
    return this.entriesByMode.get(key);
  }
  getDefaultLeagueConfig() {
    var _this$cohortOptions;
    if ((_this$cohortOptions = this.cohortOptions) === null || _this$cohortOptions === void 0 ? void 0 : _this$cohortOptions.league) return this.cohortOptions.league;
    return {
      key: "mock_league",
      tiers: [
        {
          key: "bronze",
          displayName: "Bronze"
        },
        {
          key: "silver",
          displayName: "Silver"
        },
        {
          key: "gold",
          displayName: "Gold"
        }
      ],
      startTier: 0,
      promoteTop: 10,
      relegateBottom: 10,
      minRealPlayersToSettle: 1,
      rewardClaimDays: 14
    };
  }
  resolvePeriodType(period) {
    var _this$cohortOptions$p, _this$cohortOptions2;
    if (period === "alltime") throw new RundotApiError("INVALID_ARGUMENT", "Cohort leaderboards are not supported for alltime periods", 400);
    if (period === "daily" || period === "weekly" || period === "monthly" || period === "interval") return period;
    return (_this$cohortOptions$p = (_this$cohortOptions2 = this.cohortOptions) === null || _this$cohortOptions2 === void 0 ? void 0 : _this$cohortOptions2.periodType) !== null && _this$cohortOptions$p !== void 0 ? _this$cohortOptions$p : "weekly";
  }
  buildTierRef(index, league) {
    var _league$tiers$clamped;
    const clamped = Math.max(0, Math.min(index, league.tiers.length - 1));
    const tier = (_league$tiers$clamped = league.tiers[clamped]) !== null && _league$tiers$clamped !== void 0 ? _league$tiers$clamped : {
      key: `t${clamped + 1}`,
      displayName: `Tier ${clamped + 1}`
    };
    return {
      index: clamped,
      key: tier.key,
      displayName: tier.displayName,
      tierCount: league.tiers.length
    };
  }
  isScoreBetter(newScore, existingScore) {
    var _this$cohortOptions$s, _this$cohortOptions3;
    return ((_this$cohortOptions$s = (_this$cohortOptions3 = this.cohortOptions) === null || _this$cohortOptions3 === void 0 ? void 0 : _this$cohortOptions3.scoreOrder) !== null && _this$cohortOptions$s !== void 0 ? _this$cohortOptions$s : "highest") === "lowest" ? newScore < existingScore : newScore > existingScore;
  }
  resolveCohortWindow(options) {
    var _this$cohortOptions$p2, _this$cohortOptions4, _this$cohortOptions5, _this$cohortOptions$s2, _this$cohortOptions6, _this$cohortOptions$s3, _this$cohortOptions7, _this$cohortOptions$l, _this$cohortOptions8;
    const mode = (options === null || options === void 0 ? void 0 : options.mode) || "default";
    const period = (options === null || options === void 0 ? void 0 : options.period) || ((_this$cohortOptions$p2 = (_this$cohortOptions4 = this.cohortOptions) === null || _this$cohortOptions4 === void 0 ? void 0 : _this$cohortOptions4.periodType) !== null && _this$cohortOptions$p2 !== void 0 ? _this$cohortOptions$p2 : "weekly");
    const periodType = this.resolvePeriodType(options === null || options === void 0 ? void 0 : options.period);
    const refDate = (options === null || options === void 0 ? void 0 : options.periodDate) !== void 0 ? new Date(options.periodDate) : new Date(this.nowMs());
    const { periodInstance, windowEndsAt } = computePeriodMeta(periodType, Number.isNaN(refDate.getTime()) ? new Date(this.nowMs()) : refDate, (_this$cohortOptions5 = this.cohortOptions) !== null && _this$cohortOptions5 !== void 0 ? _this$cohortOptions5 : void 0);
    const size = Math.max(10, Math.min(200, (_this$cohortOptions$s2 = (_this$cohortOptions6 = this.cohortOptions) === null || _this$cohortOptions6 === void 0 ? void 0 : _this$cohortOptions6.size) !== null && _this$cohortOptions$s2 !== void 0 ? _this$cohortOptions$s2 : 100));
    const scoreOrder = (_this$cohortOptions$s3 = (_this$cohortOptions7 = this.cohortOptions) === null || _this$cohortOptions7 === void 0 ? void 0 : _this$cohortOptions7.scoreOrder) !== null && _this$cohortOptions$s3 !== void 0 ? _this$cohortOptions$s3 : "highest";
    const league = (_this$cohortOptions$l = (_this$cohortOptions8 = this.cohortOptions) === null || _this$cohortOptions8 === void 0 ? void 0 : _this$cohortOptions8.league) !== null && _this$cohortOptions$l !== void 0 ? _this$cohortOptions$l : null;
    const windowKey = `${mode}:${period}:${periodInstance}`;
    const assigned = this.assignedWindows.get(windowKey);
    const tierIndex = assigned ? assigned.tierIndex : this.currentTierIndex;
    const tierKey = assigned ? assigned.tierKey : league ? this.buildTierRef(tierIndex, league).key : "_";
    return {
      mode,
      period,
      periodType,
      periodInstance,
      windowEndsAt,
      size,
      scoreOrder,
      league,
      tierIndex,
      tierKey,
      windowKey,
      bucketId: assigned ? assigned.bucketId : `mock_${mode}_${periodInstance}__c_${tierKey}_l0_b0`
    };
  }
  getOrCreateCohortBucket(bucketId, size) {
    let bucket = this.cohortBuckets.get(bucketId);
    if (!bucket) {
      var _this$cohortOptions$s4, _this$cohortOptions9;
      bucket = ((_this$cohortOptions$s4 = (_this$cohortOptions9 = this.cohortOptions) === null || _this$cohortOptions9 === void 0 ? void 0 : _this$cohortOptions9.seeds) !== null && _this$cohortOptions$s4 !== void 0 ? _this$cohortOptions$s4 : []).slice(0, Math.max(0, size - 1)).map((s2, idx) => {
        var _s$avatarUrl;
        return {
          profileId: `seed_${idx}`,
          username: s2.username,
          avatarUrl: (_s$avatarUrl = s2.avatarUrl) !== null && _s$avatarUrl !== void 0 ? _s$avatarUrl : null,
          score: s2.score,
          duration: 30,
          submittedAt: Date.now() + idx,
          rank: null,
          isSeed: true,
          metadata: null
        };
      });
      this.cohortBuckets.set(bucketId, bucket);
    }
    return bucket;
  }
  sortAndRankCohort(entries, scoreOrder) {
    entries.sort((a, b) => {
      if (b.score !== a.score) return scoreOrder === "lowest" ? a.score - b.score : b.score - a.score;
      if (a.submittedAt !== b.submittedAt) return a.submittedAt - b.submittedAt;
      return a.profileId.localeCompare(b.profileId);
    });
    let nextRealRank = 0;
    entries.forEach((e, idx) => {
      if (e.isSeed || e.isShadowBanned) entries[idx] = {
        ...e,
        rank: null
      };
      else {
        nextRealRank += 1;
        entries[idx] = {
          ...e,
          rank: nextRealRank
        };
      }
    });
  }
  computeZones(entries, size, league, tierIndex = this.currentTierIndex) {
    var _league$minRealPlayer;
    const realEntries = entries.filter((e) => !e.isSeed && !e.isShadowBanned);
    const realParticipants = realEntries.length;
    const zoneByProfileId = /* @__PURE__ */ new Map();
    if (!league || realParticipants === 0) return {
      realParticipants,
      zoneByProfileId
    };
    if (realParticipants < ((_league$minRealPlayer = league.minRealPlayersToSettle) !== null && _league$minRealPlayer !== void 0 ? _league$minRealPlayer : 1)) {
      for (const e of realEntries) zoneByProfileId.set(e.profileId, "safe");
      return {
        realParticipants,
        zoneByProfileId
      };
    }
    const isTopTier = tierIndex >= league.tiers.length - 1;
    const isBottomTier = tierIndex <= 0;
    let promoteCount = !isTopTier && league.promoteTop > 0 ? Math.max(1, Math.round(league.promoteTop * realParticipants / size)) : 0;
    let relegateCount = !isBottomTier && league.relegateBottom > 0 ? Math.max(1, Math.round(league.relegateBottom * realParticipants / size)) : 0;
    if (promoteCount + relegateCount > realParticipants) {
      if (promoteCount > realParticipants) promoteCount = realParticipants;
      relegateCount = Math.max(0, realParticipants - promoteCount);
    }
    realEntries.forEach((e, idx) => {
      if (idx < promoteCount) zoneByProfileId.set(e.profileId, "promote");
      else if (idx >= realParticipants - relegateCount) zoneByProfileId.set(e.profileId, "relegate");
      else zoneByProfileId.set(e.profileId, "safe");
    });
    return {
      realParticipants,
      zoneByProfileId
    };
  }
  getSettledCohortInfo(mode, period) {
    var _resolved$league$tier, _resolved$league$tier2;
    if (period === "alltime" || !period && !this.cohortOptions) return null;
    const resolved = this.resolveCohortWindow({
      mode,
      period
    });
    const settled = this.settledWindows.get(resolved.windowKey);
    if (!settled) return null;
    const tierKey = resolved.league ? (_resolved$league$tier = (_resolved$league$tier2 = resolved.league.tiers[settled.tierIndex]) === null || _resolved$league$tier2 === void 0 ? void 0 : _resolved$league$tier2.key) !== null && _resolved$league$tier !== void 0 ? _resolved$league$tier : resolved.tierKey : null;
    return {
      cohortId: settled.assigned ? settled.bucketId : null,
      rank: settled.playerRank,
      zone: settled.playerZone,
      tierKey
    };
  }
  recordCohortSubmission(entry, mode, period) {
    var _ranked$rank, _zoneByProfileId$get;
    if (period === "alltime" || !period && !this.cohortOptions) return {
      cohort: void 0,
      wrote: false
    };
    const resolved = this.resolveCohortWindow({
      mode,
      period
    });
    const settled = this.settledWindows.get(resolved.windowKey);
    if (settled) {
      var _resolved$league$tier3, _resolved$league$tier4;
      const tierKey = resolved.league ? (_resolved$league$tier3 = (_resolved$league$tier4 = resolved.league.tiers[settled.tierIndex]) === null || _resolved$league$tier4 === void 0 ? void 0 : _resolved$league$tier4.key) !== null && _resolved$league$tier3 !== void 0 ? _resolved$league$tier3 : resolved.tierKey : null;
      return {
        wrote: false,
        cohort: {
          cohortId: settled.assigned ? settled.bucketId : null,
          rank: settled.playerRank,
          zone: settled.playerZone,
          tierKey
        }
      };
    }
    if (!this.assignedWindows.has(resolved.windowKey)) this.assignedWindows.set(resolved.windowKey, {
      bucketId: resolved.bucketId,
      tierKey: resolved.tierKey,
      tierIndex: resolved.tierIndex
    });
    const bucket = this.getOrCreateCohortBucket(resolved.bucketId, resolved.size);
    const existingIdx = bucket.findIndex((e) => e.profileId === entry.profileId);
    let wrote = false;
    if (existingIdx === -1) {
      for (let i = bucket.length - 1; i >= 0; i--) if (bucket[i].isSeed) {
        bucket.splice(i, 1);
        break;
      }
      bucket.push({ ...entry });
      wrote = true;
    } else {
      const existing = bucket[existingIdx];
      if (resolved.scoreOrder === "lowest" ? entry.score < existing.score : entry.score > existing.score) {
        bucket[existingIdx] = { ...entry };
        wrote = true;
      }
    }
    this.sortAndRankCohort(bucket, resolved.scoreOrder);
    const { zoneByProfileId } = this.computeZones(bucket, resolved.size, resolved.league, resolved.tierIndex);
    const ranked = bucket.find((e) => e.profileId === entry.profileId);
    return {
      wrote,
      cohort: {
        cohortId: resolved.bucketId,
        rank: (_ranked$rank = ranked === null || ranked === void 0 ? void 0 : ranked.rank) !== null && _ranked$rank !== void 0 ? _ranked$rank : null,
        zone: (_zoneByProfileId$get = zoneByProfileId.get(entry.profileId)) !== null && _zoneByProfileId$get !== void 0 ? _zoneByProfileId$get : null,
        tierKey: resolved.league ? resolved.tierKey : null
      }
    };
  }
  /**
  * Create a mock score token for testing.
  * Token is cached for automatic hash computation if score sealing is enabled.
  *
  * @param mode - Optional game mode
  * @returns Score token with sealing data if enabled
  */
  async createScoreToken(mode) {
    const token = `mock_token_${++this.tokenCounter}`;
    const startTime = Date.now();
    const expiresAt = startTime + 36e5;
    const resolvedMode = mode || "default";
    const sealingNonce = this.enableScoreSealing ? this.generateNonce() : null;
    const sealingSecret = this.enableScoreSealing ? this.scoreSealingSecret : null;
    this.tokens.set(token, {
      id: token,
      expiresAt,
      mode: resolvedMode,
      sealingNonce,
      used: false
    });
    const result = {
      token,
      startTime,
      expiresAt,
      sealingNonce,
      sealingSecret,
      mode: resolvedMode
    };
    this.tokenCache.set(token, result);
    return result;
  }
  /**
  * Submit a mock score to the leaderboard.
  * Automatically computes hash if score sealing is enabled and token was created via createScoreToken().
  *
  * @param params - Score submission parameters
  * @returns Submission result with acceptance status and rank
  * @throws Error if token not found in cache
  */
  async submitScore(params) {
    var _params$metadata2, _this$cohortOptions$s6, _this$cohortOptions11, _inserted$rank2;
    try {
      validateSubmitScore(params);
    } catch (error) {
      if (error instanceof RundotApiError) return {
        accepted: false,
        failureReason: "invalid_submission",
        reason: error.message
      };
      throw error;
    }
    let hash;
    if (params.token) {
      const cachedToken = this.tokenCache.get(params.token);
      if (!cachedToken) throw new Error("Invalid token: not found in cache. Did you call createScoreToken() first?");
      if (cachedToken.sealingNonce && cachedToken.sealingSecret) hash = await computeScoreHash(params.score, params.duration, params.token, cachedToken.sealingNonce, cachedToken.sealingSecret);
    }
    if (!params.token) {
      var _params$metadata, _this$cohortOptions$s5, _this$cohortOptions10, _inserted$rank;
      const mode = params.mode || "default";
      const settledCohort2 = this.getSettledCohortInfo(mode, params.period);
      if (settledCohort2) return {
        accepted: false,
        rank: null,
        reason: "Cohort bucket is already settled",
        cohort: settledCohort2
      };
      const submittedAt2 = Date.now();
      const entry2 = {
        profileId: `mock_profile`,
        username: "Mock Player",
        avatarUrl: null,
        score: params.score,
        duration: params.duration,
        submittedAt: submittedAt2,
        token: "simple-mode",
        rank: null,
        zScore: null,
        isAnomaly: false,
        trustScore: 50,
        metadata: (_params$metadata = params.metadata) !== null && _params$metadata !== void 0 ? _params$metadata : null,
        isSeed: false
      };
      const modeEntries2 = this.getEntriesForMode(mode);
      const scoreOrder2 = (_this$cohortOptions$s5 = (_this$cohortOptions10 = this.cohortOptions) === null || _this$cohortOptions10 === void 0 ? void 0 : _this$cohortOptions10.scoreOrder) !== null && _this$cohortOptions$s5 !== void 0 ? _this$cohortOptions$s5 : "highest";
      const existingIndex2 = modeEntries2.findIndex((e) => e.profileId === entry2.profileId);
      let modeAccepted = true;
      if (existingIndex2 !== -1) {
        const existingScore = modeEntries2[existingIndex2].score;
        if (!this.isScoreBetter(params.score, existingScore)) modeAccepted = false;
        else modeEntries2.splice(existingIndex2, 1);
      }
      if (modeAccepted) {
        modeEntries2.push(entry2);
        modeEntries2.sort((a, b) => {
          if (b.score !== a.score) return scoreOrder2 === "lowest" ? a.score - b.score : b.score - a.score;
          return a.submittedAt - b.submittedAt;
        });
        modeEntries2.forEach((e, index) => {
          modeEntries2[index] = {
            ...e,
            rank: index + 1
          };
        });
      }
      const inserted2 = modeAccepted ? modeEntries2.find((e) => e.submittedAt === submittedAt2) : null;
      const cohortResult2 = this.recordCohortSubmission(entry2, mode, params.period);
      const accepted2 = modeAccepted || cohortResult2.wrote;
      return {
        accepted: accepted2,
        rank: accepted2 ? (_inserted$rank = inserted2 === null || inserted2 === void 0 ? void 0 : inserted2.rank) !== null && _inserted$rank !== void 0 ? _inserted$rank : null : null,
        ...cohortResult2.cohort !== void 0 ? { cohort: cohortResult2.cohort } : {}
      };
    }
    const scoreToken = this.tokens.get(params.token);
    if (!scoreToken) throw new Error("Invalid score token");
    if (scoreToken.expiresAt < Date.now()) throw new Error("Invalid or expired score token");
    if (scoreToken.used) throw new Error("Score token already used");
    if (params.mode && params.mode !== scoreToken.mode) throw new Error("Submission mode does not match token mode");
    if (scoreToken.sealingNonce && !hash) throw new Error("Score hash required when score sealing is enabled");
    const settledCohort = this.getSettledCohortInfo(scoreToken.mode, params.period);
    if (settledCohort) return {
      accepted: false,
      rank: null,
      reason: "Cohort bucket is already settled",
      cohort: settledCohort
    };
    const submittedAt = Date.now();
    const entry = {
      profileId: `mock_profile`,
      username: "Mock Player",
      avatarUrl: null,
      score: params.score,
      duration: params.duration,
      submittedAt,
      token: params.token,
      rank: null,
      zScore: null,
      isAnomaly: false,
      trustScore: 50,
      metadata: (_params$metadata2 = params.metadata) !== null && _params$metadata2 !== void 0 ? _params$metadata2 : null,
      isSeed: false
    };
    const modeEntries = this.getEntriesForMode(scoreToken.mode);
    const scoreOrder = (_this$cohortOptions$s6 = (_this$cohortOptions11 = this.cohortOptions) === null || _this$cohortOptions11 === void 0 ? void 0 : _this$cohortOptions11.scoreOrder) !== null && _this$cohortOptions$s6 !== void 0 ? _this$cohortOptions$s6 : "highest";
    const existingIndex = modeEntries.findIndex((e) => e.profileId === entry.profileId);
    let scoreAccepted = true;
    if (existingIndex !== -1) {
      const existingScore = modeEntries[existingIndex].score;
      if (!this.isScoreBetter(params.score, existingScore)) scoreAccepted = false;
      else modeEntries.splice(existingIndex, 1);
    }
    if (scoreAccepted) {
      modeEntries.push(entry);
      modeEntries.sort((a, b) => {
        if (b.score !== a.score) return scoreOrder === "lowest" ? a.score - b.score : b.score - a.score;
        return a.submittedAt - b.submittedAt;
      });
      modeEntries.forEach((e, index) => {
        modeEntries[index] = {
          ...e,
          rank: index + 1
        };
      });
    }
    scoreToken.used = true;
    scoreToken.sealingNonce = null;
    this.tokenCache.delete(params.token);
    const inserted = scoreAccepted ? modeEntries.find((e) => e.token === params.token && e.submittedAt === submittedAt) : null;
    const cohortResult = this.recordCohortSubmission(entry, scoreToken.mode, params.period);
    const accepted = scoreAccepted || cohortResult.wrote;
    return {
      accepted,
      rank: accepted ? (_inserted$rank2 = inserted === null || inserted === void 0 ? void 0 : inserted.rank) !== null && _inserted$rank2 !== void 0 ? _inserted$rank2 : null : null,
      ...cohortResult.cohort !== void 0 ? { cohort: cohortResult.cohort } : {}
    };
  }
  async getPagedScores(options) {
    var _options$limit, _options$mode, _options$period;
    const limit = (_options$limit = options === null || options === void 0 ? void 0 : options.limit) !== null && _options$limit !== void 0 ? _options$limit : 10;
    const mode = (_options$mode = options === null || options === void 0 ? void 0 : options.mode) !== null && _options$mode !== void 0 ? _options$mode : "default";
    const modeEntries = [...this.getEntriesForMode(mode)];
    return {
      variant: "standard",
      entries: modeEntries.slice(0, limit).map((entry) => ({ ...entry })),
      totalEntries: modeEntries.length,
      nextCursor: null,
      playerRank: null,
      periodInstance: (_options$period = options === null || options === void 0 ? void 0 : options.period) !== null && _options$period !== void 0 ? _options$period : "alltime"
    };
  }
  async getMyRank(_options) {
    var _options$mode2, _modeEntries$, _playerEntry$rank, _playerEntry$rank2, _options$period2;
    const mode = (_options$mode2 = _options === null || _options === void 0 ? void 0 : _options.mode) !== null && _options$mode2 !== void 0 ? _options$mode2 : "default";
    const modeEntries = this.getEntriesForMode(mode);
    const playerEntry = (_modeEntries$ = modeEntries[0]) !== null && _modeEntries$ !== void 0 ? _modeEntries$ : null;
    return {
      rank: (_playerEntry$rank = playerEntry === null || playerEntry === void 0 ? void 0 : playerEntry.rank) !== null && _playerEntry$rank !== void 0 ? _playerEntry$rank : null,
      score: playerEntry === null || playerEntry === void 0 ? void 0 : playerEntry.score,
      totalPlayers: modeEntries.length,
      percentile: playerEntry ? Math.max(0, 1 - (((_playerEntry$rank2 = playerEntry.rank) !== null && _playerEntry$rank2 !== void 0 ? _playerEntry$rank2 : 1) - 1) / Math.max(modeEntries.length, 1)) : void 0,
      trustScore: 50,
      periodInstance: (_options$period2 = _options === null || _options === void 0 ? void 0 : _options.period) !== null && _options$period2 !== void 0 ? _options$period2 : "alltime"
    };
  }
  async getPodiumScores(options) {
    var _options$mode3, _options$topCount, _options$contextAhead, _options$contextBehin, _modeEntries$2, _playerEntry$rank3, _options$period3;
    const mode = (_options$mode3 = options === null || options === void 0 ? void 0 : options.mode) !== null && _options$mode3 !== void 0 ? _options$mode3 : "default";
    const modeEntries = [...this.getEntriesForMode(mode)];
    const topCount = Math.max(1, Math.min((_options$topCount = options === null || options === void 0 ? void 0 : options.topCount) !== null && _options$topCount !== void 0 ? _options$topCount : 3, 10));
    const aheadCount = Math.max(0, Math.min((_options$contextAhead = options === null || options === void 0 ? void 0 : options.contextAhead) !== null && _options$contextAhead !== void 0 ? _options$contextAhead : 4, 10));
    const behindCount = Math.max(0, Math.min((_options$contextBehin = options === null || options === void 0 ? void 0 : options.contextBehind) !== null && _options$contextBehin !== void 0 ? _options$contextBehin : 2, 10));
    const topEntries = modeEntries.slice(0, topCount);
    const playerEntry = (_modeEntries$2 = modeEntries[0]) !== null && _modeEntries$2 !== void 0 ? _modeEntries$2 : null;
    const totalEntries = modeEntries.length;
    let playerRank = (_playerEntry$rank3 = playerEntry === null || playerEntry === void 0 ? void 0 : playerEntry.rank) !== null && _playerEntry$rank3 !== void 0 ? _playerEntry$rank3 : null;
    let beforePlayer = [];
    let afterPlayer = [];
    let totalBefore = playerRank ? playerRank - 1 : 0;
    let totalAfter = playerRank ? Math.max(totalEntries - playerRank, 0) : 0;
    let omittedBefore = totalBefore;
    let omittedAfter = totalAfter;
    if (playerRank && playerRank > 0) {
      const beforeStart = Math.max(playerRank - aheadCount - 1, 0);
      beforePlayer = modeEntries.slice(beforeStart, playerRank - 1);
      const afterEnd = Math.min(playerRank + behindCount, totalEntries);
      afterPlayer = modeEntries.slice(playerRank, afterEnd);
      const shownTopAhead = topEntries.filter((entry) => {
        var _entry$rank, _entry$rank2;
        return ((_entry$rank = entry.rank) !== null && _entry$rank !== void 0 ? _entry$rank : 0) > 0 && ((_entry$rank2 = entry.rank) !== null && _entry$rank2 !== void 0 ? _entry$rank2 : 0) < playerRank;
      }).length;
      omittedBefore = Math.max(totalBefore - (beforePlayer.length + shownTopAhead), 0);
      omittedAfter = Math.max(totalAfter - afterPlayer.length, 0);
    }
    return {
      variant: "highlight",
      entries: topEntries,
      totalEntries,
      nextCursor: null,
      playerRank: playerRank !== null && playerRank !== void 0 ? playerRank : null,
      periodInstance: (_options$period3 = options === null || options === void 0 ? void 0 : options.period) !== null && _options$period3 !== void 0 ? _options$period3 : "alltime",
      context: {
        topEntries,
        beforePlayer,
        playerEntry: playerEntry !== null && playerEntry !== void 0 ? playerEntry : null,
        afterPlayer,
        totalBefore,
        totalAfter,
        omittedBefore,
        omittedAfter
      }
    };
  }
  async getCohortScores(options) {
    var _own$rank, _own$zone;
    const resolved = this.resolveCohortWindow(options);
    const settled = this.settledWindows.get(resolved.windowKey);
    if (settled) {
      const settledTier = resolved.league ? this.buildTierRef(settled.tierIndex, resolved.league) : null;
      return {
        assigned: settled.assigned,
        cohortId: settled.assigned ? settled.bucketId : null,
        periodInstance: resolved.periodInstance,
        windowEndsAt: resolved.windowEndsAt,
        size: resolved.size,
        realParticipants: settled.assigned ? settled.realParticipants : 0,
        tier: settledTier,
        entries: settled.assigned ? settled.entries.map((e) => ({ ...e })) : [],
        playerRank: settled.assigned ? settled.playerRank : null,
        playerZone: settled.assigned ? settled.playerZone : null
      };
    }
    const tier = resolved.league ? this.buildTierRef(resolved.tierIndex, resolved.league) : null;
    if (!this.assignedWindows.has(resolved.windowKey)) return {
      assigned: false,
      cohortId: null,
      periodInstance: resolved.periodInstance,
      windowEndsAt: resolved.windowEndsAt,
      size: resolved.size,
      realParticipants: 0,
      tier,
      entries: [],
      playerRank: null,
      playerZone: null
    };
    const bucket = this.getOrCreateCohortBucket(resolved.bucketId, resolved.size);
    this.sortAndRankCohort(bucket, resolved.scoreOrder);
    const { realParticipants, zoneByProfileId } = this.computeZones(bucket, resolved.size, resolved.league, resolved.tierIndex);
    const entries = bucket.map((entry) => {
      var _zoneByProfileId$get2;
      return {
        ...entry,
        zone: (_zoneByProfileId$get2 = zoneByProfileId.get(entry.profileId)) !== null && _zoneByProfileId$get2 !== void 0 ? _zoneByProfileId$get2 : null
      };
    });
    const own = entries.find((e) => e.profileId === "mock_profile");
    return {
      assigned: true,
      cohortId: resolved.bucketId,
      periodInstance: resolved.periodInstance,
      windowEndsAt: resolved.windowEndsAt,
      size: resolved.size,
      realParticipants,
      tier,
      entries,
      playerRank: (_own$rank = own === null || own === void 0 ? void 0 : own.rank) !== null && _own$rank !== void 0 ? _own$rank : null,
      playerZone: (_own$zone = own === null || own === void 0 ? void 0 : own.zone) !== null && _own$zone !== void 0 ? _own$zone : null
    };
  }
  async getLeagueStatus(options) {
    const resolved = this.resolveCohortWindow(options);
    const league = this.getDefaultLeagueConfig();
    const tier = this.buildTierRef(this.currentTierIndex, league);
    const assigned = this.assignedWindows.has(resolved.windowKey);
    let playerRank = null;
    let playerZone = null;
    const settled = this.settledWindows.get(resolved.windowKey);
    if (settled) {
      playerRank = settled.assigned ? settled.playerRank : null;
      playerZone = settled.assigned ? settled.playerZone : null;
    } else if (assigned) {
      var _own$rank2, _zoneByProfileId$get3;
      const bucket = this.getOrCreateCohortBucket(resolved.bucketId, resolved.size);
      this.sortAndRankCohort(bucket, resolved.scoreOrder);
      const { zoneByProfileId } = this.computeZones(bucket, resolved.size, league, resolved.tierIndex);
      const own = bucket.find((e) => e.profileId === "mock_profile");
      playerRank = (_own$rank2 = own === null || own === void 0 ? void 0 : own.rank) !== null && _own$rank2 !== void 0 ? _own$rank2 : null;
      playerZone = own ? (_zoneByProfileId$get3 = zoneByProfileId.get(own.profileId)) !== null && _zoneByProfileId$get3 !== void 0 ? _zoneByProfileId$get3 : null : null;
    }
    return {
      tier,
      current: {
        periodInstance: resolved.periodInstance,
        windowEndsAt: resolved.windowEndsAt,
        cohortId: assigned ? resolved.bucketId : null,
        playerRank,
        playerZone
      },
      lastResult: this.lastLeagueResult
    };
  }
  async getPendingRewards() {
    const now = this.nowMs();
    const list = [];
    for (const stored of this.rewards.values()) if (!stored.claimed && stored.reward.claimableUntil > now) list.push(stored.reward);
    return list.sort((a, b) => b.createdAt - a.createdAt).slice(0, 50);
  }
  async claimReward(rewardId) {
    if (typeof rewardId !== "string" || rewardId.trim().length === 0) throw new RundotApiError("INVALID_ARGUMENT", "rewardId must be a non-empty string", 400);
    const stored = this.rewards.get(rewardId);
    if (!stored) return {
      rewardId,
      claimed: false,
      alreadyClaimed: false,
      payload: {},
      entitlements: [],
      failureReason: "not_found"
    };
    if (!stored.claimed && stored.reward.claimableUntil <= this.nowMs()) return {
      rewardId,
      claimed: false,
      alreadyClaimed: false,
      payload: {},
      entitlements: [],
      failureReason: "expired"
    };
    if (stored.claimed) return {
      rewardId,
      claimed: true,
      alreadyClaimed: true,
      payload: stored.reward.payload,
      entitlements: stored.reward.entitlements
    };
    stored.claimed = true;
    return {
      rewardId,
      claimed: true,
      alreadyClaimed: false,
      payload: stored.reward.payload,
      entitlements: stored.reward.entitlements
    };
  }
  /**
  * Local-testing helper (P2.8): settle the mock cohort bucket immediately, updating
  * the player's league tier and minting any matching pending reward.
  */
  async settleNow(options) {
    var _options$forceOutcome, _league$rewards, _ownEntry$rank, _ownEntry$zone, _ownEntry$rank2, _ownEntry$zone2;
    const resolved = this.resolveCohortWindow(options);
    const existingSettlement = this.settledWindows.get(resolved.windowKey);
    if (existingSettlement) return {
      status: {
        tier: { ...existingSettlement.status.tier },
        current: { ...existingSettlement.status.current },
        lastResult: existingSettlement.status.lastResult ? {
          ...existingSettlement.status.lastResult,
          fromTier: { ...existingSettlement.status.lastResult.fromTier },
          toTier: { ...existingSettlement.status.lastResult.toTier }
        } : null
      },
      createdReward: existingSettlement.createdReward ? {
        ...existingSettlement.createdReward,
        source: { ...existingSettlement.createdReward.source },
        payload: { ...existingSettlement.createdReward.payload },
        entitlements: existingSettlement.createdReward.entitlements.map((e) => ({ ...e }))
      } : null
    };
    const league = this.getDefaultLeagueConfig();
    const bucket = this.getOrCreateCohortBucket(resolved.bucketId, resolved.size);
    this.sortAndRankCohort(bucket, resolved.scoreOrder);
    const { realParticipants, zoneByProfileId } = this.computeZones(bucket, resolved.size, league, resolved.tierIndex);
    const realIdx = bucket.filter((e) => !e.isSeed && !e.isShadowBanned).findIndex((e) => e.profileId === "mock_profile");
    const finalRank = realIdx >= 0 ? realIdx + 1 : null;
    const fromTier = this.buildTierRef(resolved.tierIndex, league);
    let outcome = (_options$forceOutcome = options === null || options === void 0 ? void 0 : options.forceOutcome) !== null && _options$forceOutcome !== void 0 ? _options$forceOutcome : "stayed";
    if (!(options === null || options === void 0 ? void 0 : options.forceOutcome) && realIdx >= 0) {
      const zone = zoneByProfileId.get("mock_profile");
      if (zone === "promote") outcome = "promoted";
      else if (zone === "relegate") outcome = "relegated";
    }
    let nextTierIdx = resolved.tierIndex;
    if (outcome === "promoted" && nextTierIdx < league.tiers.length - 1) nextTierIdx += 1;
    else if (outcome === "relegated" && nextTierIdx > 0) nextTierIdx -= 1;
    const toTier = this.buildTierRef(nextTierIdx, league);
    const nextLeagueResult = {
      periodInstance: resolved.periodInstance,
      finalRank,
      outcome: finalRank === null ? "excluded" : outcome,
      fromTier,
      toTier
    };
    let createdReward = null;
    const rules = (_league$rewards = league.rewards) !== null && _league$rewards !== void 0 ? _league$rewards : [];
    if (finalRank !== null && rules.length > 0) {
      let mergedPayload = {};
      const entitlementTotals = /* @__PURE__ */ new Map();
      let matchedAny = false;
      for (const rule of rules) {
        if (rule.tiers && rule.tiers !== "*" && !rule.tiers.includes(fromTier.key)) continue;
        if (rule.ranks && (finalRank < rule.ranks[0] || finalRank > rule.ranks[1])) continue;
        if (rule.outcome && rule.outcome !== outcome) continue;
        matchedAny = true;
        if (rule.payload) mergedPayload = deepMergePayload(mergedPayload, rule.payload);
        if (rule.entitlements) for (const ent of rule.entitlements) {
          var _existing$quantity;
          if (!Number.isSafeInteger(ent.quantity) || ent.quantity <= 0) throw new RundotApiError("INVALID_ARGUMENT", `Invalid quantity for reward entitlement "${ent.entitlementId}"`, 400);
          const existing = entitlementTotals.get(ent.entitlementId);
          const existingQty = (_existing$quantity = existing === null || existing === void 0 ? void 0 : existing.quantity) !== null && _existing$quantity !== void 0 ? _existing$quantity : 0;
          if (ent.quantity > Number.MAX_SAFE_INTEGER - existingQty) throw new RundotApiError("INVALID_ARGUMENT", `Merged quantity for reward entitlement "${ent.entitlementId}" exceeds Number.MAX_SAFE_INTEGER`, 400);
          const nextQty = existingQty + ent.quantity;
          if (existing) {
            var _existing$consumable, _ent$consumable;
            if (((_existing$consumable = existing.consumable) !== null && _existing$consumable !== void 0 ? _existing$consumable : false) !== ((_ent$consumable = ent.consumable) !== null && _ent$consumable !== void 0 ? _ent$consumable : false)) throw new RundotApiError("INVALID_ARGUMENT", `Conflicting consumable values for reward entitlement "${ent.entitlementId}"`, 400);
            entitlementTotals.set(ent.entitlementId, {
              quantity: nextQty,
              ...existing.consumable !== void 0 ? { consumable: existing.consumable } : ent.consumable !== void 0 ? { consumable: ent.consumable } : {}
            });
          } else entitlementTotals.set(ent.entitlementId, {
            quantity: nextQty,
            ...ent.consumable !== void 0 ? { consumable: ent.consumable } : {}
          });
        }
      }
      if (matchedAny) {
        var _league$rewardClaimDa;
        const rewardId = `mock_reward_${++this.rewardCounter}`;
        const now = this.nowMs();
        const claimDays = (_league$rewardClaimDa = league.rewardClaimDays) !== null && _league$rewardClaimDa !== void 0 ? _league$rewardClaimDa : 14;
        createdReward = {
          rewardId,
          source: {
            mode: resolved.mode,
            period: resolved.period,
            periodInstance: resolved.periodInstance,
            cohortId: resolved.bucketId,
            tierKey: fromTier.key,
            finalRank,
            outcome
          },
          payload: mergedPayload,
          entitlements: Array.from(entitlementTotals.entries()).map(([entitlementId, entry]) => ({
            entitlementId,
            quantity: entry.quantity,
            ...entry.consumable !== void 0 ? { consumable: entry.consumable } : {}
          })),
          createdAt: now,
          claimableUntil: now + claimDays * 864e5
        };
        this.rewards.set(rewardId, {
          reward: createdReward,
          claimed: false
        });
      }
    }
    this.currentTierIndex = nextTierIdx;
    this.lastLeagueResult = nextLeagueResult;
    const frozenEntries = bucket.map((entry) => {
      var _zoneByProfileId$get4;
      return {
        ...entry,
        zone: (_zoneByProfileId$get4 = zoneByProfileId.get(entry.profileId)) !== null && _zoneByProfileId$get4 !== void 0 ? _zoneByProfileId$get4 : null
      };
    });
    const ownEntry = frozenEntries.find((e) => e.profileId === "mock_profile");
    const assigned = this.assignedWindows.has(resolved.windowKey);
    const status = {
      tier: toTier,
      current: {
        periodInstance: resolved.periodInstance,
        windowEndsAt: resolved.windowEndsAt,
        cohortId: assigned ? resolved.bucketId : null,
        playerRank: (_ownEntry$rank = ownEntry === null || ownEntry === void 0 ? void 0 : ownEntry.rank) !== null && _ownEntry$rank !== void 0 ? _ownEntry$rank : null,
        playerZone: (_ownEntry$zone = ownEntry === null || ownEntry === void 0 ? void 0 : ownEntry.zone) !== null && _ownEntry$zone !== void 0 ? _ownEntry$zone : null
      },
      lastResult: this.lastLeagueResult
    };
    this.settledWindows.set(resolved.windowKey, {
      assigned,
      bucketId: resolved.bucketId,
      tierIndex: resolved.tierIndex,
      status,
      createdReward,
      entries: frozenEntries,
      realParticipants,
      playerRank: (_ownEntry$rank2 = ownEntry === null || ownEntry === void 0 ? void 0 : ownEntry.rank) !== null && _ownEntry$rank2 !== void 0 ? _ownEntry$rank2 : null,
      playerZone: (_ownEntry$zone2 = ownEntry === null || ownEntry === void 0 ? void 0 : ownEntry.zone) !== null && _ownEntry$zone2 !== void 0 ? _ownEntry$zone2 : null
    });
    return {
      status: {
        tier: { ...status.tier },
        current: { ...status.current },
        lastResult: status.lastResult ? {
          ...status.lastResult,
          fromTier: { ...status.lastResult.fromTier },
          toTier: { ...status.lastResult.toTier }
        } : null
      },
      createdReward: createdReward ? {
        ...createdReward,
        source: { ...createdReward.source },
        payload: { ...createdReward.payload },
        entitlements: createdReward.entitlements.map((e) => ({ ...e }))
      } : null
    };
  }
};
function initializeLeaderboard(rundotGameApiInstance, host) {
  rundotGameApiInstance.leaderboard = host.leaderboard;
}
var RpcTeamLeaderboardApi = class {
  constructor(rpcClient) {
    _defineProperty(this, "rpcClient", void 0);
    this.rpcClient = rpcClient;
  }
  async getPagedScores(options) {
    try {
      return await this.rpcClient.call("H5_TEAM_LEADERBOARD_GET_PAGED_SCORES", options !== null && options !== void 0 ? options : {});
    } catch (error) {
      throw toTeamLeaderboardError(error);
    }
  }
  async getTeamRank(options) {
    try {
      return await this.rpcClient.call("H5_TEAM_LEADERBOARD_GET_TEAM_RANK", options !== null && options !== void 0 ? options : {});
    } catch (error) {
      throw toTeamLeaderboardError(error);
    }
  }
  async getMyTeamRanks(options) {
    try {
      return await this.rpcClient.call("H5_TEAM_LEADERBOARD_GET_MY_TEAM_RANKS", options !== null && options !== void 0 ? options : {});
    } catch (error) {
      throw toTeamLeaderboardError(error);
    }
  }
};
var MockTeamLeaderboardApi = class {
  constructor() {
    _defineProperty(this, "defaultEntries", [{
      rank: 1,
      teamKey: "mock_team_alpha",
      score: 120,
      completedAtMs: Date.now() - 36e5,
      ticks: {
        start: 0,
        end: 200,
        startTick: 0,
        endTick: 200,
        cutoffTick: 200
      },
      members: [{
        profileId: "mock_user_1",
        username: "Mock Player One",
        slot: 0,
        userId: "mock_user_1",
        name: "Mock Player One",
        slotIndex: 0
      }, {
        profileId: "mock_user_2",
        username: "Mock Player Two",
        slot: 1,
        userId: "mock_user_2",
        name: "Mock Player Two",
        slotIndex: 1
      }],
      provenance: {
        sourceKind: "syncplay",
        scoreRule: "syncplay.team.score@1",
        boardRevision: 1,
        boardRulesHash: "mock_rules_hash_alpha",
        sourceEventId: "mock_event_1",
        policyId: "syncplay.team.score@1",
        rulesHash: "mock_rules_hash_alpha",
        attributes: { roomId: "mock_room_1" }
      }
    }, {
      rank: 2,
      teamKey: "mock_team_bravo",
      score: 80,
      completedAtMs: Date.now() - 18e5,
      ticks: {
        start: 0,
        end: 150,
        startTick: 0,
        endTick: 150,
        cutoffTick: 150
      },
      members: [{
        profileId: "mock_user_3",
        username: "Mock Player Three",
        slot: 0,
        userId: "mock_user_3",
        name: "Mock Player Three",
        slotIndex: 0
      }, {
        profileId: "mock_user_4",
        username: "Mock Player Four",
        slot: 1,
        userId: "mock_user_4",
        name: "Mock Player Four",
        slotIndex: 1
      }],
      provenance: {
        sourceKind: "syncplay",
        scoreRule: "syncplay.team.score@1",
        boardRevision: 1,
        boardRulesHash: "mock_rules_hash_bravo",
        sourceEventId: "mock_event_2",
        policyId: "syncplay.team.score@1",
        rulesHash: "mock_rules_hash_bravo",
        attributes: { roomId: "mock_room_2" }
      }
    }]);
  }
  async getPagedScores(options) {
    return {
      mode: (options === null || options === void 0 ? void 0 : options.mode) || "default",
      periodInstance: (options === null || options === void 0 ? void 0 : options.period) || "alltime",
      boardRevision: 1,
      boardRulesHash: "mock_rules_hash",
      scoreRule: "syncplay.team.score@1",
      totalEntries: this.defaultEntries.length,
      entries: [...this.defaultEntries],
      nextCursor: null
    };
  }
  async getTeamRank(options) {
    const mode = options.mode || "default";
    const found = this.defaultEntries.find((entry) => entry.teamKey === options.teamKey);
    return {
      mode,
      periodInstance: options.period || "alltime",
      boardRevision: 1,
      boardRulesHash: "mock_rules_hash",
      scoreRule: "syncplay.team.score@1",
      totalEntries: this.defaultEntries.length,
      entry: found ? { ...found } : null
    };
  }
  async getMyTeamRanks(options) {
    return {
      mode: (options === null || options === void 0 ? void 0 : options.mode) || "default",
      periodInstance: (options === null || options === void 0 ? void 0 : options.period) || "alltime",
      boardRevision: 1,
      boardRulesHash: "mock_rules_hash",
      scoreRule: "syncplay.team.score@1",
      totalEntries: this.defaultEntries.length,
      teams: [...this.defaultEntries],
      nextCursor: null
    };
  }
};
function initializeTeamLeaderboard(rundotGameApiInstance, host) {
  rundotGameApiInstance.teamLeaderboard = host.teamLeaderboard;
}
var RpcEntitlementApi = class {
  constructor(rpcClient) {
    _defineProperty(this, "rpcClient", void 0);
    this.rpcClient = rpcClient;
  }
  async listEntitlements(options) {
    return (await this.rpcClient.call("H5_ENTITLEMENT_LIST", { scope: options === null || options === void 0 ? void 0 : options.scope })).entitlements;
  }
  async getQuantity(entitlementId, options) {
    return (await this.rpcClient.call("H5_ENTITLEMENT_GET_QUANTITY", {
      entitlementId,
      scope: options === null || options === void 0 ? void 0 : options.scope
    })).quantity;
  }
  async consumeEntitlement(entitlementId, quantity, callback, reason, referenceId) {
    var _referenceId;
    referenceId = (_referenceId = referenceId) !== null && _referenceId !== void 0 ? _referenceId : generateId();
    const entitlement = (await this.rpcClient.call("H5_ENTITLEMENT_CONSUME", {
      entitlementId,
      quantity,
      referenceId,
      reason
    })).entitlement;
    if (callback) try {
      await callback(entitlement, referenceId);
    } catch (e) {
      console.warn("[RUN] consumeEntitlement callback threw, but consume succeeded", e);
    }
    return entitlement;
  }
  async getLedger(entitlementId, limit, startAfter) {
    return (await this.rpcClient.call("H5_ENTITLEMENT_GET_LEDGER", {
      entitlementId,
      limit,
      startAfter
    })).ledger;
  }
};
var MockClock = class {
  constructor(readSystemNow = () => Date.now()) {
    _defineProperty(this, "readSystemNow", void 0);
    _defineProperty(this, "offsetMs", 0);
    this.readSystemNow = readSystemNow;
  }
  now() {
    return this.readSystemNow() + this.offsetMs;
  }
  advance(ms) {
    if (!Number.isFinite(ms) || ms < 0) throw new RundotApiError("invalid_argument", "advanceTime takes a non-negative number of milliseconds", 400);
    this.offsetMs += ms;
  }
};
var MOCK_USER = "mock-user";
var MOCK_GAME = "mock-game";
var MOCK_OWNER = "mock-owner";
var DAY_MS$1 = 864e5;
function createSeedEntitlement(entitlementId, quantity, consumable, at) {
  return {
    docId: `mock-ent-${entitlementId}`,
    userId: MOCK_USER,
    gameId: MOCK_GAME,
    ownerUserId: MOCK_OWNER,
    entitlementId,
    quantity,
    consumable,
    status: "active",
    expiresAt: null,
    createdAt: at,
    updatedAt: at,
    revokedAt: null
  };
}
function createSeedLedgerEntry(entitlementId, change, source, at) {
  return {
    ledgerId: `mock-ledger-${entitlementId}`,
    userId: MOCK_USER,
    gameId: MOCK_GAME,
    entitlementId,
    change,
    action: "grant",
    source,
    referenceId: `mock-ref-${entitlementId}`,
    reason: null,
    createdAt: at,
    balanceAfter: change
  };
}
function createSeedEntitlements(nowMs2) {
  const dayAgo = nowMs2 - DAY_MS$1;
  const vipPass = createSeedEntitlement("vip_pass", 1, false, dayAgo);
  vipPass.expiresAt = nowMs2 + 7 * DAY_MS$1;
  return [
    createSeedEntitlement("boost_speed", 5, true, dayAgo),
    createSeedEntitlement("sword_legendary", 1, false, nowMs2 - 2 * DAY_MS$1),
    vipPass
  ];
}
function createSeedLedger(nowMs2) {
  const dayAgo = nowMs2 - DAY_MS$1;
  return [
    createSeedLedgerEntry("boost_speed", 5, "admin", dayAgo),
    createSeedLedgerEntry("sword_legendary", 1, "purchase", nowMs2 - 2 * DAY_MS$1),
    createSeedLedgerEntry("vip_pass", 1, "purchase", dayAgo)
  ];
}
function isLive(entitlement, nowMs2) {
  if (entitlement.status !== "active") return false;
  return entitlement.expiresAt === null || entitlement.expiresAt > nowMs2;
}
function readScopedGameId(options) {
  const scope = options === null || options === void 0 ? void 0 : options.scope;
  return typeof scope === "object" && scope !== null && "gameId" in scope ? scope.gameId : void 0;
}
function assertPositiveInteger(quantity) {
  if (!Number.isSafeInteger(quantity) || quantity <= 0) throw new RundotApiError("UNKNOWN", "quantity must be a positive integer", 0);
}
var MockEconomyState = class {
  constructor(getCurrencies = () => void 0, clock = new MockClock()) {
    _defineProperty(this, "clock", void 0);
    _defineProperty(this, "entitlements", void 0);
    _defineProperty(this, "ledger", void 0);
    _defineProperty(this, "getCurrencies", void 0);
    _defineProperty(this, "listeners", new BalanceListeners());
    _defineProperty(this, "grantReceipts", /* @__PURE__ */ new Map());
    _defineProperty(this, "spendReceipts", /* @__PURE__ */ new Map());
    this.getCurrencies = getCurrencies;
    this.clock = clock;
    const nowMs2 = clock.now();
    this.entitlements = createSeedEntitlements(nowMs2);
    this.ledger = createSeedLedger(nowMs2);
  }
  listActive(options) {
    const targetGameId = readScopedGameId(options);
    const nowMs2 = this.clock.now();
    return this.entitlements.filter((e) => {
      if (!isLive(e, nowMs2)) return false;
      if (targetGameId) return e.gameId === targetGameId;
      if ((options === null || options === void 0 ? void 0 : options.scope) === "owner") return true;
      return e.gameId === MOCK_GAME;
    }).map((e) => ({ ...e }));
  }
  getQuantity(entitlementId, options) {
    return this.listActive(options).filter((e) => e.entitlementId === entitlementId).reduce((sum, e) => sum + e.quantity, 0);
  }
  consume(entitlementId, quantity, referenceId, reason) {
    assertPositiveInteger(quantity);
    const entitlement = this.findActive(entitlementId);
    if (!entitlement) throw new RundotApiError("not-found", `Entitlement not found: ${entitlementId}`, 404);
    if (!entitlement.consumable) throw new RundotApiError("not-consumable", `Entitlement is not consumable: ${entitlementId}`, 400);
    if (entitlement.quantity < quantity) throw new RundotApiError("insufficient-quantity", `Insufficient quantity: have ${entitlement.quantity}, need ${quantity}`, 400);
    this.applyDebit(entitlement, quantity, referenceId, reason);
    this.emitIfCurrency(entitlement);
    return { ...entitlement };
  }
  getLedger(entitlementId, limit, startAfter) {
    let entries = this.ledger.filter((e) => !entitlementId || e.entitlementId === entitlementId);
    entries.sort((a, b) => b.createdAt - a.createdAt);
    if (startAfter) entries = entries.filter((e) => e.createdAt < startAfter);
    if (limit) entries = entries.slice(0, limit);
    return entries.map((e) => ({ ...e }));
  }
  seed(entitlement) {
    const index = this.entitlements.findIndex((e) => e.docId === entitlement.docId);
    if (index >= 0) {
      this.entitlements[index] = entitlement;
      return;
    }
    this.entitlements.push(entitlement);
  }
  reset() {
    this.entitlements = [];
    this.ledger = [];
    this.grantReceipts.clear();
    this.spendReceipts.clear();
  }
  getCurrencyBalance(currencyId) {
    this.getDeclaration(currencyId);
    return this.getQuantity(currencyId);
  }
  grantCurrency(currencyId, amount, idempotencyKey) {
    assertCurrencyRequest(currencyId, amount, idempotencyKey);
    const replay = this.findReceipt(this.grantReceipts, idempotencyKey, currencyId, amount);
    if (replay) return replay;
    const declaration = this.getDeclaration(currencyId);
    if (declaration.premium) throw new RundotApiError(CurrencyErrorCode.PREMIUM, `${currencyId} is a premium currency and cannot be granted by the game`, 403);
    if (declaration.serverGrantOnly) throw new RundotApiError(CurrencyErrorCode.SERVER_GRANT_ONLY, `${currencyId} can only be granted by server code`, 403);
    const balance = this.getQuantity(currencyId);
    if (declaration.maxBalance !== void 0 && balance + amount > declaration.maxBalance) throw new RundotApiError(CurrencyErrorCode.MAX_BALANCE, `Granting ${amount} ${currencyId} would exceed maxBalance ${declaration.maxBalance}`, 400);
    const entitlement = this.applyGrant({
      entitlementId: currencyId,
      quantity: amount,
      consumable: true,
      referenceId: idempotencyKey,
      source: "game"
    });
    return this.recordReceipt(this.grantReceipts, idempotencyKey, amount, entitlement);
  }
  spendCurrency(currencyId, amount, idempotencyKey) {
    assertCurrencyRequest(currencyId, amount, idempotencyKey);
    const replay = this.findReceipt(this.spendReceipts, idempotencyKey, currencyId, amount);
    if (replay) return replay;
    this.getDeclaration(currencyId);
    const entitlement = this.requireBalance(currencyId, amount);
    this.applyDebit(entitlement, amount, idempotencyKey);
    return this.recordReceipt(this.spendReceipts, idempotencyKey, amount, entitlement);
  }
  /** Charges the price (when it is a game currency) and grants the item, all or nothing. */
  settleShopPurchase(price, grants, referenceId) {
    this.assertShopGrantsAllowed(price, grants);
    const debit = price.type === "game_currency" ? this.prepareCurrencyDebit(price) : null;
    if (debit) {
      this.applyDebit(debit.entitlement, debit.amount, referenceId);
      this.emitIfCurrency(debit.entitlement);
    }
    for (const grant of grants) {
      const granted = this.applyGrant({
        ...grant,
        referenceId,
        source: "purchase"
      });
      this.emitIfCurrency(granted);
    }
  }
  onBalanceChanged(listener) {
    return this.listeners.add(listener);
  }
  findDeclaration(currencyId) {
    const currencies = this.getCurrencies();
    return currencies && Object.hasOwn(currencies, currencyId) ? currencies[currencyId] : void 0;
  }
  settleRewardGrant(grant, referenceId, commit) {
    const overMax = this.findMaxBalanceOverflow(grant);
    if (overMax !== null) return {
      outcome: "max_balance",
      currencyId: overMax
    };
    const unsafe = this.findSafeIntegerOverflow(grant);
    if (unsafe !== null) return {
      outcome: "unsafe_integer",
      currencyId: unsafe
    };
    const granted = Object.entries(grant).map(([currencyId, amount]) => this.applyGrant({
      entitlementId: currencyId,
      quantity: amount,
      consumable: true,
      referenceId: `${referenceId}:${currencyId}`,
      source: "reward"
    }));
    commit();
    const balances = Object.fromEntries(granted.map((entitlement) => [entitlement.entitlementId, entitlement.quantity]));
    for (const entitlement of granted) this.emitIfCurrency(entitlement);
    return {
      outcome: "paid",
      balances
    };
  }
  findMaxBalanceOverflow(grant) {
    for (const [currencyId, amount] of Object.entries(grant)) {
      const { maxBalance } = this.getDeclaration(currencyId);
      if (maxBalance !== void 0 && this.getQuantity(currencyId) + amount > maxBalance) return currencyId;
    }
    return null;
  }
  findSafeIntegerOverflow(grant) {
    for (const [currencyId, amount] of Object.entries(grant)) if (amount > Number.MAX_SAFE_INTEGER - this.getQuantity(currencyId)) return currencyId;
    return null;
  }
  getDeclaration(currencyId) {
    const declaration = this.findDeclaration(currencyId);
    if (!declaration) throw new RundotApiError(CurrencyErrorCode.UNDECLARED, `${currencyId} is not declared in rundot/currencies.config.json`, 400);
    return declaration;
  }
  findActive(entitlementId) {
    const nowMs2 = this.clock.now();
    return this.entitlements.find((e) => e.gameId === MOCK_GAME && e.entitlementId === entitlementId && isLive(e, nowMs2));
  }
  requireBalance(currencyId, amount) {
    var _entitlement$quantity;
    const entitlement = this.findActive(currencyId);
    const balance = (_entitlement$quantity = entitlement === null || entitlement === void 0 ? void 0 : entitlement.quantity) !== null && _entitlement$quantity !== void 0 ? _entitlement$quantity : 0;
    if (!entitlement || balance < amount) throw new InsufficientCurrencyError({
      currencyId,
      deficit: amount - balance,
      balance
    }, 402);
    return entitlement;
  }
  prepareCurrencyDebit(price) {
    var _price$currencyId;
    const currencyId = (_price$currencyId = price.currencyId) !== null && _price$currencyId !== void 0 ? _price$currencyId : "";
    this.getDeclaration(currencyId);
    const amount = Number(price.value);
    if (!Number.isSafeInteger(amount) || amount <= 0) throw new RundotApiError(CurrencyErrorCode.INVALID_ARGUMENT, `Invalid ${currencyId} price: ${price.value}`, 400);
    return {
      entitlement: this.requireBalance(currencyId, amount),
      amount
    };
  }
  assertShopGrantsAllowed(price, grants) {
    for (const grant of grants) {
      const declaration = this.findDeclaration(grant.entitlementId);
      if (declaration === null || declaration === void 0 ? void 0 : declaration.serverGrantOnly) throw new RundotApiError(CurrencyErrorCode.SERVER_GRANT_ONLY, `Shop items cannot grant ${grant.entitlementId}`, 403);
      if ((declaration === null || declaration === void 0 ? void 0 : declaration.premium) && price.type !== "direct_purchase") throw new RundotApiError(CurrencyErrorCode.PREMIUM, `${grant.entitlementId} can only be granted by an item sold for real money`, 403);
    }
  }
  findReceipt(receipts, idempotencyKey, currencyId, amount) {
    const receipt = receipts.get(idempotencyKey);
    if (!receipt) return null;
    if (receipt.currencyId !== currencyId || receipt.amount !== amount) throw new RundotApiError("duplicate-reference", `idempotencyKey ${idempotencyKey} was used for another request`, 400);
    return { ...receipt.result };
  }
  recordReceipt(receipts, idempotencyKey, amount, entitlement) {
    const result = {
      currencyId: entitlement.entitlementId,
      balance: entitlement.quantity
    };
    receipts.set(idempotencyKey, {
      currencyId: entitlement.entitlementId,
      amount,
      result
    });
    this.emitIfCurrency(entitlement);
    return { ...result };
  }
  applyDebit(entitlement, quantity, referenceId, reason) {
    const now = this.clock.now();
    entitlement.quantity -= quantity;
    entitlement.updatedAt = now;
    if (entitlement.quantity === 0) {
      entitlement.status = "revoked";
      entitlement.revokedAt = now;
    }
    this.appendLedger(entitlement, -quantity, "consume", "progression", referenceId, reason);
  }
  applyGrant(grant) {
    const now = this.clock.now();
    const expiresAt = grant.durationDays ? now + grant.durationDays * DAY_MS$1 : null;
    const existing = this.entitlements.find((e) => e.gameId === MOCK_GAME && e.entitlementId === grant.entitlementId);
    if (existing) {
      existing.quantity = isLive(existing, now) ? existing.quantity + grant.quantity : grant.quantity;
      existing.status = "active";
      existing.revokedAt = null;
      existing.updatedAt = now;
      existing.expiresAt = expiresAt;
      this.appendLedger(existing, grant.quantity, "grant", grant.source, grant.referenceId);
      return existing;
    }
    const created = createSeedEntitlement(grant.entitlementId, grant.quantity, grant.consumable, now);
    created.docId = `mock-ent-${grant.entitlementId}-${now}`;
    created.expiresAt = expiresAt;
    this.entitlements.push(created);
    this.appendLedger(created, grant.quantity, "grant", grant.source, grant.referenceId);
    return created;
  }
  appendLedger(entitlement, change, action, source, referenceId, reason) {
    const now = this.clock.now();
    this.ledger.push({
      ledgerId: `mock-ledger-${this.ledger.length + 1}-${now}`,
      userId: entitlement.userId,
      gameId: entitlement.gameId,
      entitlementId: entitlement.entitlementId,
      change,
      action,
      source,
      referenceId,
      reason: reason !== null && reason !== void 0 ? reason : null,
      createdAt: now,
      balanceAfter: entitlement.quantity
    });
  }
  emitIfCurrency(entitlement) {
    if (!this.findDeclaration(entitlement.entitlementId)) return;
    this.listeners.emit({
      currencyId: entitlement.entitlementId,
      balance: entitlement.quantity
    });
  }
};
var TAG$42 = "Mock Entitlements";
var MockEntitlementApi = class {
  constructor(economy = new MockEconomyState()) {
    _defineProperty(this, "economy", void 0);
    this.economy = economy;
  }
  async listEntitlements(options) {
    return this.economy.listActive(options);
  }
  async getQuantity(entitlementId, options) {
    return this.economy.getQuantity(entitlementId, options);
  }
  async consumeEntitlement(entitlementId, quantity, callback, reason, referenceId) {
    mockLog(TAG$42, `consumeEntitlement id=${entitlementId} qty=${quantity}`);
    const resolvedReferenceId = referenceId !== null && referenceId !== void 0 ? referenceId : generateId();
    const result = this.economy.consume(entitlementId, quantity, resolvedReferenceId, reason);
    if (callback) try {
      await callback(result, resolvedReferenceId);
    } catch (e) {
      console.warn("[RUN:mock] consumeEntitlement callback threw, but consume succeeded", e);
    }
    return result;
  }
  async getLedger(entitlementId, limit, startAfter) {
    return this.economy.getLedger(entitlementId, limit, startAfter);
  }
  /** Test helper: seed an entitlement */
  _seedEntitlement(entitlement) {
    this.economy.seed(entitlement);
  }
  /** Test helper: reset state */
  _reset() {
    this.economy.reset();
  }
};
function initializeEntitlements(rundotGameApiInstance, host) {
  rundotGameApiInstance.entitlements = host.entitlements;
}
var RpcCurrencyApi = class {
  constructor(rpcClient, entitlements) {
    _defineProperty(this, "rpcClient", void 0);
    _defineProperty(this, "entitlements", void 0);
    _defineProperty(this, "spendListeners", new BalanceListeners());
    this.rpcClient = rpcClient;
    this.entitlements = entitlements;
  }
  getBalance(currencyId) {
    return readCurrencyBalance(this.entitlements, currencyId);
  }
  async spend(currencyId, amount, idempotencyKey) {
    const result = await spendCurrencyEntitlement(this.entitlements, currencyId, amount, idempotencyKey);
    this.spendListeners.emit(result);
    return result;
  }
  async grant(currencyId, amount, idempotencyKey) {
    assertCurrencyRequest(currencyId, amount, idempotencyKey);
    return this.rpcClient.callT("H5_CURRENCY_GRANT", {
      currencyId,
      amount,
      idempotencyKey
    });
  }
  onBalanceChanged(listener) {
    const subscription = this.rpcClient.onNotification("CURRENCY_BALANCE_UPDATE", listener);
    const removeSpendListener = this.spendListeners.add(listener);
    return () => {
      subscription.unsubscribe();
      removeSpendListener();
    };
  }
};
var TAG$32 = "Mock Currency";
var MockCurrencyApi = class {
  constructor(economy = new MockEconomyState()) {
    _defineProperty(this, "economy", void 0);
    this.economy = economy;
  }
  async getBalance(currencyId) {
    return this.economy.getCurrencyBalance(currencyId);
  }
  async spend(currencyId, amount, idempotencyKey) {
    mockLog(TAG$32, `spend ${amount} ${currencyId}`);
    return this.economy.spendCurrency(currencyId, amount, idempotencyKey);
  }
  async grant(currencyId, amount, idempotencyKey) {
    mockLog(TAG$32, `grant ${amount} ${currencyId}`);
    return this.economy.grantCurrency(currencyId, amount, idempotencyKey);
  }
  onBalanceChanged(listener) {
    return this.economy.onBalanceChanged(listener);
  }
};
function initializeCurrency(rundotGameApiInstance, host) {
  rundotGameApiInstance.currency = host.currency;
}
var NOT_SUPPORTED_CODES = /* @__PURE__ */ new Set([
  "not-supported",
  "not_supported",
  "NOT_SUPPORTED",
  "HANDLER_NOT_IMPLEMENTED"
]);
function isRewardsUnsupported(error) {
  if (isUnsupportedMessageError(error)) return true;
  return error instanceof RundotApiError && NOT_SUPPORTED_CODES.has(error.code);
}
function toRpcRewardError(error) {
  if (isRewardsUnsupported(error)) return createRewardsUnavailableError();
  if (error instanceof RewardError || !(error instanceof RundotApiError)) return error;
  const info = { retryAfterMs: error.retryAfterMs };
  return new RewardError(error.code, error.message, info, error.status);
}
var RpcRewardsApi = class {
  constructor(rpcClient) {
    _defineProperty(this, "rpcClient", void 0);
    this.rpcClient = rpcClient;
  }
  async list() {
    try {
      return (await this.rpcClient.callT("H5_REWARDS_LIST", {})).rewards;
    } catch (error) {
      throw toRpcRewardError(error);
    }
  }
  async claim(rewardId, entryId) {
    assertRewardClaimRequest(rewardId, entryId);
    const payload = entryId === void 0 ? { rewardId } : {
      rewardId,
      entryId
    };
    try {
      return await this.rpcClient.callT("H5_REWARDS_CLAIM", payload);
    } catch (error) {
      throw toRpcRewardError(error);
    }
  }
};
var HOUR_MS = 36e5;
var DAY_MS = 24 * HOUR_MS;
var SEARCH_MARGIN_MS = 16 * HOUR_MS;
var MAX_ZONE_LENGTH = 64;
var REWARD_TIME_RE = /^(\d{4})-(\d{2})-(\d{2})(T.*)?$/;
var DAY_KEY_RE = /^(\d{4})-(\d{2})-(\d{2})$/;
var DAYS_IN_MONTH = [
  31,
  28,
  31,
  30,
  31,
  30,
  31,
  31,
  30,
  31,
  30,
  31
];
var dayFormatters = /* @__PURE__ */ new Map();
function readDayFormatter(timezone) {
  const cached = dayFormatters.get(timezone);
  if (cached) return cached;
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: timezone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  });
  dayFormatters.set(timezone, formatter);
  return formatter;
}
function padNumber(value, length) {
  return String(value).padStart(length, "0");
}
function formatDayKey(year, month, day) {
  return `${padNumber(year, 4)}-${padNumber(month, 2)}-${padNumber(day, 2)}`;
}
function isCalendarDate(year, month, day) {
  if (month < 1 || month > 12) return false;
  const isLeap = year % 4 === 0 && year % 100 !== 0 || year % 400 === 0;
  const maxDay = month === 2 && isLeap ? 29 : DAYS_IN_MONTH[month - 1];
  return day >= 1 && day <= maxDay;
}
function parseRewardTime(value) {
  const match = REWARD_TIME_RE.exec(value);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (!isCalendarDate(year, month, day)) return null;
  const ms = match[4] === void 0 ? Date.UTC(year, month - 1, day) : Date.parse(value);
  return Number.isNaN(ms) ? null : ms;
}
var OFFSET_ZONE_RE = /^[+-]/;
function canonicalizeTimeZone(value) {
  if (typeof value !== "string" || value.length === 0 || value.length > MAX_ZONE_LENGTH) return null;
  try {
    const zone = new Intl.DateTimeFormat("en-US", { timeZone: value }).resolvedOptions().timeZone;
    return OFFSET_ZONE_RE.test(zone) ? null : zone;
  } catch {
    return null;
  }
}
function readAccountingDay(nowMs2, timezone) {
  const parts = readDayFormatter(timezone).formatToParts(nowMs2);
  const readPart = (type) => {
    var _parts$find;
    return Number((_parts$find = parts.find((part) => part.type === type)) === null || _parts$find === void 0 ? void 0 : _parts$find.value);
  };
  return formatDayKey(readPart("year"), readPart("month"), readPart("day"));
}
function readDayKeyStartUtc(dayKey) {
  const match = DAY_KEY_RE.exec(dayKey);
  if (!match) throw new Error(`Not a day key: ${dayKey}`);
  return Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
}
function addDays(dayKey, days) {
  const date = new Date(readDayKeyStartUtc(dayKey) + days * DAY_MS);
  return formatDayKey(date.getUTCFullYear(), date.getUTCMonth() + 1, date.getUTCDate());
}
function findDayStart(dayKey, timezone) {
  const utcStart = readDayKeyStartUtc(dayKey);
  let before = utcStart - SEARCH_MARGIN_MS;
  let atOrAfter = utcStart + SEARCH_MARGIN_MS;
  while (atOrAfter - before > 1) {
    const middle = Math.floor((before + atOrAfter) / 2);
    if (readAccountingDay(middle, timezone) >= dayKey) atOrAfter = middle;
    else before = middle;
  }
  return atOrAfter;
}
function findNextDayStart(dayKey, timezone) {
  return findDayStart(addDays(dayKey, 1), timezone);
}
function resolveRewardZone(stored, requested, nowMs2) {
  if (!stored) return {
    timezone: requested !== null && requested !== void 0 ? requested : "UTC",
    timezoneSetAtMs: nowMs2
  };
  if (requested !== null && requested !== stored.timezone && nowMs2 - stored.timezoneSetAtMs >= 6048e5) return {
    timezone: requested,
    timezoneSetAtMs: nowMs2
  };
  return stored;
}
function parseOptionalTime(value) {
  return value === void 0 ? null : parseRewardTime(value);
}
function readRewardWindow(rule) {
  return {
    fromMs: parseOptionalTime(rule.from),
    untilMs: parseOptionalTime(rule.until)
  };
}
function isInsideRewardWindow(window2, nowMs2) {
  if (window2.fromMs !== null && nowMs2 < window2.fromMs) return false;
  if (window2.untilMs !== null && nowMs2 >= window2.untilMs) return false;
  return true;
}
function fitToRewardWindow(window2, atMs) {
  if (atMs === null) return null;
  const start = window2.fromMs !== null && atMs < window2.fromMs ? window2.fromMs : atMs;
  if (window2.untilMs !== null && start >= window2.untilMs) return null;
  return start;
}
var ENTRY_KINDS = /* @__PURE__ */ new Set(["milestones", "repeatable"]);
function refuse(code, message, nextClaimAt) {
  if (nextClaimAt === void 0 || nextClaimAt === null) return {
    outcome: "refuse",
    code,
    message
  };
  return {
    outcome: "refuse",
    code,
    message,
    nextClaimAt
  };
}
function wait2(code, message, retryAtMs) {
  return {
    code,
    message,
    retryAtMs
  };
}
function readStoredZone(progress) {
  if (!progress) return null;
  return {
    timezone: progress.timezone,
    timezoneSetAtMs: progress.timezoneSetAtMs
  };
}
function buildBaseProgress(rule, progress, requestedZone, nowMs2) {
  const requested = canonicalizeTimeZone(requestedZone);
  const zone = resolveRewardZone(readStoredZone(progress), requested, nowMs2);
  return {
    ...progress !== null && progress !== void 0 ? progress : {
      kind: rule.kind,
      lastDay: null
    },
    timezone: zone.timezone,
    timezoneSetAtMs: zone.timezoneSetAtMs
  };
}
function isDayUsed(base, today) {
  return base.lastDay !== null && today <= base.lastDay;
}
function waitForNextDay(base) {
  var _base$lastDay;
  return wait2("reward_not_ready", "already claimed for this day", findNextDayStart((_base$lastDay = base.lastDay) !== null && _base$lastDay !== void 0 ? _base$lastDay : "", base.timezone));
}
function readDueCalendarIndex(rule, base, today) {
  var _base$calendarIndex;
  if (base.finished) return null;
  if (base.lastDay !== null && today > addDays(base.lastDay, 1) && rule.missedDay === "restart") return 0;
  const index = (_base$calendarIndex = base.calendarIndex) !== null && _base$calendarIndex !== void 0 ? _base$calendarIndex : 0;
  if (index < rule.days.length) return index;
  return rule.afterLastDay === "repeat" ? 0 : null;
}
function readRepeatableDay(base, today) {
  var _base$dayCount, _base$dayKeys;
  if (base.lastDay !== today) return {
    count: 0,
    keys: []
  };
  return {
    count: (_base$dayCount = base.dayCount) !== null && _base$dayCount !== void 0 ? _base$dayCount : 0,
    keys: (_base$dayKeys = base.dayKeys) !== null && _base$dayKeys !== void 0 ? _base$dayKeys : []
  };
}
function readCalendarWait(rule, base, today) {
  if (base.finished) return wait2("reward_finished", "this calendar is finished", null);
  if (isDayUsed(base, today)) return waitForNextDay(base);
  if (readDueCalendarIndex(rule, base, today) === null) return wait2("reward_finished", "this calendar is finished", null);
  return null;
}
function readMilestonesWait(rule, base) {
  var _base$claimed;
  const claimed = (_base$claimed = base.claimed) !== null && _base$claimed !== void 0 ? _base$claimed : {};
  return Object.keys(rule.milestones).some((id) => !Object.hasOwn(claimed, id)) ? null : wait2("reward_already_claimed", "every milestone was already claimed", null);
}
function readRepeatableWait(rule, base, today) {
  const { lastDay, timezone } = base;
  if (lastDay !== null && today < lastDay) {
    var _base$dayCount2;
    return wait2("reward_not_ready", "this accounting day is already past", ((_base$dayCount2 = base.dayCount) !== null && _base$dayCount2 !== void 0 ? _base$dayCount2 : 0) >= rule.perDay ? findNextDayStart(lastDay, timezone) : findDayStart(lastDay, timezone));
  }
  const { count } = readRepeatableDay(base, today);
  if (count < rule.perDay) return null;
  return wait2("reward_daily_limit", `at most ${rule.perDay} claims a day`, findNextDayStart(today, timezone));
}
function readProgressWait(rule, base, today) {
  switch (rule.kind) {
    case "calendar":
      return readCalendarWait(rule, base, today);
    case "daily":
      return isDayUsed(base, today) ? waitForNextDay(base) : null;
    case "gift":
      return base.giftClaimed ? wait2("reward_already_claimed", "this gift was already claimed", null) : null;
    case "milestones":
      return readMilestonesWait(rule, base);
    case "repeatable":
      return readRepeatableWait(rule, base, today);
  }
}
function findBlock(open, requiresMet, restriction) {
  if (!open) return "closed";
  if (!requiresMet) return "requires";
  if (restriction) return "test_tag";
  return null;
}
function readNextClaimAt(evaluation, readyAtMs) {
  if (evaluation.claimable) return null;
  if (evaluation.blockedBy === "requires" || evaluation.blockedBy === "test_tag") return null;
  return readyAtMs;
}
function evaluateReward(input) {
  const { rule, progress, requestedZone, nowMs: nowMs2, requiresMet, restriction } = input;
  const base = buildBaseProgress(rule, progress, requestedZone, nowMs2);
  const today = readAccountingDay(nowMs2, base.timezone);
  const window2 = readRewardWindow(rule);
  const open = isInsideRewardWindow(window2, nowMs2);
  const blockedBy = findBlock(open, requiresMet, restriction);
  const progressWait = readProgressWait(rule, base, today);
  const claimable = blockedBy === null && progressWait === null;
  const readyAtMs = fitToRewardWindow(window2, progressWait ? progressWait.retryAtMs : nowMs2);
  return {
    base,
    today,
    window: window2,
    open,
    blockedBy,
    wait: progressWait,
    claimable,
    nextClaimAt: readNextClaimAt({
      blockedBy,
      claimable
    }, readyAtMs)
  };
}
function findEntryRefusal(rule, entryId) {
  const takesEntry = ENTRY_KINDS.has(rule.kind);
  if (takesEntry && entryId === void 0) return refuse("reward_entry_required", `a ${rule.kind} reward needs an entryId`);
  if (!takesEntry && entryId !== void 0) return refuse("invalid_argument", `a ${rule.kind} reward takes no entryId`);
  return null;
}
function findEntryWait(rule, base, today, entryId) {
  if (rule.kind === "milestones") {
    var _base$claimed2;
    if (!Object.hasOwn(rule.milestones, entryId)) return refuse("reward_unknown", `milestone "${entryId}" is not in this reward`);
    if (Object.hasOwn((_base$claimed2 = base.claimed) !== null && _base$claimed2 !== void 0 ? _base$claimed2 : {}, entryId)) return refuse("reward_already_claimed", `milestone "${entryId}" was already claimed`);
  }
  if (rule.kind === "repeatable" && readRepeatableDay(base, today).keys.includes(entryId)) return refuse("reward_already_claimed", `entry "${entryId}" was already claimed today`);
  return null;
}
function refuseBlock(block, input, evaluation) {
  switch (block) {
    case "closed":
      return refuse("reward_closed", "this reward is not open now", evaluation.nextClaimAt);
    case "requires":
      var _input$rule$requires$, _input$rule$requires;
      return refuse("reward_requires", `this reward needs "${(_input$rule$requires$ = (_input$rule$requires = input.rule.requires) === null || _input$rule$requires === void 0 ? void 0 : _input$rule$requires.owns) !== null && _input$rule$requires$ !== void 0 ? _input$rule$requires$ : ""}"`);
    case "test_tag":
      return input.restriction ? refuseRestriction(input.restriction) : refuse("reward_closed", "this reward is not open now");
  }
}
function refuseRestriction(restriction) {
  const message = `${restriction.currencyId} cannot be claimed from a test build except by the game's owner and editors`;
  return {
    ...refuse(restriction.code, message),
    currencyId: restriction.currencyId
  };
}
function payCalendar(rule, { base, today }) {
  var _readDueCalendarIndex;
  const index = (_readDueCalendarIndex = readDueCalendarIndex(rule, base, today)) !== null && _readDueCalendarIndex !== void 0 ? _readDueCalendarIndex : 0;
  const day = index + 1;
  const pastEnd = day >= rule.days.length;
  const finished = pastEnd && rule.afterLastDay === "stop";
  const calendarIndex = pastEnd && !finished ? 0 : day;
  const progress = {
    ...base,
    lastDay: today,
    calendarIndex,
    finished
  };
  const nextAtMs = finished ? null : findNextDayStart(today, base.timezone);
  return {
    grant: rule.days[index],
    identity: today,
    progress,
    day,
    nextAtMs
  };
}
function payDaily(rule, { base, today }) {
  const progress = {
    ...base,
    lastDay: today
  };
  return {
    grant: rule.grant,
    identity: today,
    progress,
    nextAtMs: findNextDayStart(today, base.timezone)
  };
}
function payGift(rule, { base, today }) {
  const progress = {
    ...base,
    lastDay: today,
    giftClaimed: true
  };
  return {
    grant: rule.grant,
    identity: "gift",
    progress,
    nextAtMs: null
  };
}
function payMilestone(rule, { base, today, entryId }) {
  var _base$claimed3;
  const claimed = {
    ...(_base$claimed3 = base.claimed) !== null && _base$claimed3 !== void 0 ? _base$claimed3 : {},
    [entryId]: true
  };
  const progress = {
    ...base,
    lastDay: today,
    claimed
  };
  return {
    grant: rule.milestones[entryId],
    identity: entryId,
    progress,
    nextAtMs: null
  };
}
function payRepeatable(rule, { base, today, entryId }) {
  const { count, keys } = readRepeatableDay(base, today);
  const dayCount = count + 1;
  const progress = {
    ...base,
    lastDay: today,
    dayCount,
    dayKeys: [...keys, entryId]
  };
  const nextAtMs = dayCount >= rule.perDay ? findNextDayStart(today, base.timezone) : null;
  return {
    grant: rule.grant,
    identity: `${today}:${entryId}`,
    progress,
    nextAtMs
  };
}
function payKind(rule, context) {
  switch (rule.kind) {
    case "calendar":
      return payCalendar(rule, context);
    case "daily":
      return payDaily(rule, context);
    case "gift":
      return payGift(rule, context);
    case "milestones":
      return payMilestone(rule, context);
    case "repeatable":
      return payRepeatable(rule, context);
  }
}
function decideRewardClaim(input) {
  var _input$entryId;
  const entryRefusal = findEntryRefusal(input.rule, input.entryId);
  if (entryRefusal) return entryRefusal;
  const evaluation = evaluateReward(input);
  if (evaluation.blockedBy) return refuseBlock(evaluation.blockedBy, input, evaluation);
  const { base, today, window: window2 } = evaluation;
  const entryId = (_input$entryId = input.entryId) !== null && _input$entryId !== void 0 ? _input$entryId : "";
  const entryWait = findEntryWait(input.rule, base, today, entryId);
  if (entryWait) return entryWait;
  if (evaluation.wait) return refuse(evaluation.wait.code, evaluation.wait.message, evaluation.nextClaimAt);
  const payout = payKind(input.rule, {
    base,
    today,
    entryId
  });
  const nextClaimAt = fitToRewardWindow(window2, payout.nextAtMs);
  return {
    outcome: "pay",
    grant: payout.grant,
    identity: payout.identity,
    dayKey: today,
    ...payout.day !== void 0 ? { day: payout.day } : {},
    progress: payout.progress,
    nextClaimAt
  };
}
function describeCalendar(rule, shared, evaluation) {
  const index = readDueCalendarIndex(rule, evaluation.base, evaluation.today);
  const finished = index === null;
  const shownIndex = index !== null && index !== void 0 ? index : rule.days.length - 1;
  const next = finished ? {} : rule.days[shownIndex];
  return {
    ...shared,
    kind: "calendar",
    day: shownIndex + 1,
    days: rule.days.length,
    next,
    finished
  };
}
function describeDaily(rule, shared) {
  return {
    ...shared,
    kind: "daily",
    grant: rule.grant
  };
}
function describeGift(rule, shared, evaluation) {
  var _parseRewardTime;
  const until = (_parseRewardTime = parseRewardTime(rule.until)) !== null && _parseRewardTime !== void 0 ? _parseRewardTime : 0;
  return {
    ...shared,
    kind: "gift",
    grant: rule.grant,
    claimed: evaluation.base.giftClaimed === true,
    until
  };
}
function describeMilestones(rule, shared, evaluation) {
  var _evaluation$base$clai;
  const claimedMap = (_evaluation$base$clai = evaluation.base.claimed) !== null && _evaluation$base$clai !== void 0 ? _evaluation$base$clai : {};
  const claimed = Object.keys(claimedMap).sort();
  const remainingEntries = Object.entries(rule.milestones).filter(([id]) => !Object.hasOwn(claimedMap, id));
  return {
    ...shared,
    kind: "milestones",
    claimed,
    remaining: Object.fromEntries(remainingEntries)
  };
}
function describeRepeatable(rule, shared, evaluation) {
  const { count } = readRepeatableDay(evaluation.base, evaluation.today);
  return {
    ...shared,
    kind: "repeatable",
    grant: rule.grant,
    claimedToday: count,
    perDay: rule.perDay
  };
}
function describeKind(rule, shared, evaluation) {
  switch (rule.kind) {
    case "calendar":
      return describeCalendar(rule, shared, evaluation);
    case "daily":
      return describeDaily(rule, shared);
    case "gift":
      return describeGift(rule, shared, evaluation);
    case "milestones":
      return describeMilestones(rule, shared, evaluation);
    case "repeatable":
      return describeRepeatable(rule, shared, evaluation);
  }
}
function describeRewardStatus(input) {
  const evaluation = evaluateReward(input);
  const shared = {
    rewardId: input.rewardId,
    dayKey: evaluation.today,
    timezone: evaluation.base.timezone,
    open: evaluation.open,
    requiresMet: input.requiresMet,
    claimable: evaluation.claimable,
    blockedBy: evaluation.blockedBy,
    nextClaimAt: evaluation.nextClaimAt
  };
  return describeKind(input.rule, shared, evaluation);
}
var TAG$22 = "Mock Rewards";
var GAME_CLAIMED_KINDS = /* @__PURE__ */ new Set(["milestones", "repeatable"]);
var REFUSAL_STATUS = {
  reward_unknown: 404,
  reward_requires: 403,
  reward_entry_required: 400,
  invalid_argument: 400,
  currency_premium: 403,
  currency_server_grant_only: 403
};
var CONFLICT_STATUS = 409;
function isRule(value) {
  if (value === null || typeof value !== "object") return false;
  const kind = value.kind;
  return REWARD_KINDS.some((known) => known === kind);
}
function listRuleGrants(rule) {
  switch (rule.kind) {
    case "calendar":
      return rule.days;
    case "milestones":
      return Object.values(rule.milestones);
    case "daily":
    case "gift":
    case "repeatable":
      return [rule.grant];
  }
}
function detachStatus(status) {
  return JSON.parse(JSON.stringify(status));
}
function toRefusalError(refusal, rule) {
  var _REFUSAL_STATUS$refus;
  const requires = refusal.code === "reward_requires" ? rule.requires : void 0;
  const info = {
    ...refusal.nextClaimAt !== void 0 ? { nextClaimAt: refusal.nextClaimAt } : {},
    ...refusal.currencyId !== void 0 ? { currencyId: refusal.currencyId } : {},
    ...requires ? { requires } : {}
  };
  const status = (_REFUSAL_STATUS$refus = REFUSAL_STATUS[refusal.code]) !== null && _REFUSAL_STATUS$refus !== void 0 ? _REFUSAL_STATUS$refus : CONFLICT_STATUS;
  return new RewardError(refusal.code, refusal.message, info, status);
}
var MockRewardsApi = class {
  constructor(economy, options = {}) {
    var _options$getRewards, _options$readTimezone, _options$allowRequire;
    _defineProperty(this, "economy", void 0);
    _defineProperty(this, "getRewards", void 0);
    _defineProperty(this, "readTimezone", void 0);
    _defineProperty(this, "allowRequires", void 0);
    _defineProperty(this, "progressByReward", /* @__PURE__ */ new Map());
    this.economy = economy;
    this.getRewards = (_options$getRewards = options.getRewards) !== null && _options$getRewards !== void 0 ? _options$getRewards : (() => void 0);
    this.readTimezone = (_options$readTimezone = options.readTimezone) !== null && _options$readTimezone !== void 0 ? _options$readTimezone : readDeviceTimeZone;
    this.allowRequires = (_options$allowRequire = options.allowRequires) !== null && _options$allowRequire !== void 0 ? _options$allowRequire : false;
  }
  async list() {
    const nowMs2 = this.economy.clock.now();
    const requestedZone = this.readTimezone();
    return this.readRules().map((entry) => this.describe(entry[0], entry[1], nowMs2, requestedZone));
  }
  describe(rewardId, rule, nowMs2, requestedZone) {
    return detachStatus(describeRewardStatus({
      rewardId,
      rule,
      progress: this.readProgress(rewardId),
      requestedZone,
      nowMs: nowMs2,
      requiresMet: this.isRequiresMet(rule),
      restriction: null
    }));
  }
  async claim(rewardId, entryId) {
    assertRewardClaimRequest(rewardId, entryId);
    mockLog(TAG$22, `claim ${rewardId}${entryId === void 0 ? "" : ` ${entryId}`}`);
    const rule = this.findRule(rewardId);
    this.assertRuleCanPay(rule);
    const decision = decideRewardClaim({
      rule,
      progress: this.readProgress(rewardId),
      requestedZone: this.readTimezone(),
      nowMs: this.economy.clock.now(),
      requiresMet: this.isRequiresMet(rule),
      restriction: null,
      ...entryId !== void 0 ? { entryId } : {}
    });
    if (decision.outcome === "refuse") throw toRefusalError(decision, rule);
    return this.pay(rewardId, rule, decision, entryId);
  }
  advanceTime(ms) {
    this.economy.clock.advance(ms);
    mockLog(TAG$22, `clock advanced ${ms} ms`);
  }
  pay(rewardId, rule, payout, entryId) {
    const saveProgress = () => this.progressByReward.set(rewardId, payout.progress);
    const referenceId = `reward:${rewardId}:${payout.identity}`;
    const settlement = this.economy.settleRewardGrant(payout.grant, referenceId, saveProgress);
    if (settlement.outcome === "max_balance") {
      const message = `Claiming ${rewardId} would take ${settlement.currencyId} past its maxBalance`;
      throw new RewardError(RewardErrorCode.MAX_BALANCE, message, { currencyId: settlement.currencyId }, 400);
    }
    if (settlement.outcome === "unsafe_integer") {
      const message = `Claiming ${rewardId} would take ${settlement.currencyId} past Number.MAX_SAFE_INTEGER`;
      throw new RewardError("internal", message, {}, 500);
    }
    return {
      rewardId,
      kind: rule.kind,
      dayKey: payout.dayKey,
      ...payout.day !== void 0 ? { day: payout.day } : {},
      ...entryId !== void 0 ? { entryId } : {},
      granted: { ...payout.grant },
      balances: settlement.balances,
      nextClaimAt: payout.nextClaimAt
    };
  }
  readRules() {
    var _this$getRewards;
    const rewards = (_this$getRewards = this.getRewards()) !== null && _this$getRewards !== void 0 ? _this$getRewards : {};
    return Object.entries(rewards).filter((entry) => isRule(entry[1]));
  }
  findRule(rewardId) {
    const rewards = this.getRewards();
    const rule = rewards && Object.hasOwn(rewards, rewardId) ? rewards[rewardId] : void 0;
    if (!isRule(rule)) {
      const message = `reward "${rewardId}" is not in rundot/rewards.config.json`;
      throw new RewardError(RewardErrorCode.UNKNOWN, message, {}, 404);
    }
    return rule;
  }
  readProgress(rewardId) {
    var _this$progressByRewar;
    return (_this$progressByRewar = this.progressByReward.get(rewardId)) !== null && _this$progressByRewar !== void 0 ? _this$progressByRewar : null;
  }
  isRequiresMet(rule) {
    if (!rule.requires) return true;
    return this.economy.getQuantity(rule.requires.owns) > 0;
  }
  /** What the server's upload would reject, refused at claim time instead. */
  assertRuleCanPay(rule) {
    this.assertRequiresAccepted(rule);
    for (const grant of listRuleGrants(rule)) for (const currencyId of Object.keys(grant)) {
      const declaration = this.findDeclaration(currencyId);
      this.assertTrusted(rule.kind, currencyId, declaration);
    }
  }
  assertRequiresAccepted(rule) {
    if (!rule.requires || this.allowRequires) return;
    throw new RewardError(RewardErrorCode.REQUIRES_UNAVAILABLE, `"requires" is not available yet, and upload rejects a rule that uses it. Remove "requires" for now.`, { requires: rule.requires }, 400);
  }
  findDeclaration(currencyId) {
    const declaration = this.economy.findDeclaration(currencyId);
    if (!declaration) {
      const message = `${currencyId} is not declared in rundot/currencies.config.json`;
      throw new RewardError(RewardErrorCode.UNDECLARED, message, { currencyId }, 400);
    }
    return declaration;
  }
  assertTrusted(kind, currencyId, declaration) {
    if (!GAME_CLAIMED_KINDS.has(kind) || !declaration.serverGrantOnly) return;
    const message = `a ${kind} reward cannot grant ${currencyId}: the game says when the event happened, and ${currencyId} is serverGrantOnly. Upload rejects this rule.`;
    throw new RewardError(RewardErrorCode.SERVER_GRANT_ONLY, message, { currencyId }, 403);
  }
};
function initializeRewards(rundotGameApiInstance, host) {
  rundotGameApiInstance.rewards = host.rewards;
}
var RpcStatsApi = class {
  constructor(rpcClient) {
    _defineProperty(this, "rpcClient", void 0);
    _defineProperty(this, "pending", /* @__PURE__ */ new Map());
    _defineProperty(this, "scheduledFlush", false);
    this.rpcClient = rpcClient;
  }
  async submit(statId, value) {
    return new Promise((resolve, reject2) => {
      const resolver = {
        resolve,
        reject: reject2
      };
      const existing = this.pending.get(statId);
      if (existing) {
        existing.value = value;
        existing.resolvers.push(resolver);
      } else this.pending.set(statId, {
        value,
        resolvers: [resolver]
      });
      this.scheduleFlush();
    });
  }
  async getValue(statId) {
    return (await this.rpcClient.call("H5_STATS_GET_VALUE", { statId })).value;
  }
  async getAllValues() {
    return (await this.rpcClient.call("H5_STATS_GET_ALL", {})).stats;
  }
  scheduleFlush() {
    if (this.scheduledFlush) return;
    this.scheduledFlush = true;
    Promise.resolve().then(() => this.flushNow());
  }
  async flushNow() {
    this.scheduledFlush = false;
    if (this.pending.size === 0) return;
    const batchValues = {};
    const resolversByStatId = /* @__PURE__ */ new Map();
    for (const [statId, entry] of this.pending) {
      batchValues[statId] = entry.value;
      resolversByStatId.set(statId, entry.resolvers);
    }
    this.pending = /* @__PURE__ */ new Map();
    try {
      const results = await this.sendBatch(batchValues);
      const resultsByStatId = new Map(results.map((r2) => [r2.statId, r2]));
      for (const [statId, resolvers] of resolversByStatId) {
        const r2 = resultsByStatId.get(statId);
        if (!r2 || !r2.ok) {
          var _r$error;
          const err = new Error((_r$error = r2 === null || r2 === void 0 ? void 0 : r2.error) !== null && _r$error !== void 0 ? _r$error : "stat submit failed");
          for (const resolver of resolvers) resolver.reject(err);
        } else {
          var _r$grants;
          for (const resolver of resolvers) resolver.resolve({ grants: (_r$grants = r2.grants) !== null && _r$grants !== void 0 ? _r$grants : [] });
        }
      }
    } catch (err) {
      for (const [, resolvers] of resolversByStatId) for (const resolver of resolvers) resolver.reject(err);
    }
  }
  async sendBatch(stats) {
    var _response$results;
    return (_response$results = (await this.rpcClient.call("H5_STATS_SUBMIT_BATCH", { stats })).results) !== null && _response$results !== void 0 ? _response$results : [];
  }
};
function initializeStats(rundotGameApiInstance, host) {
  rundotGameApiInstance.stats = host.stats;
}
var RpcCollectiblesApi = class {
  constructor(rpcClient) {
    _defineProperty(this, "rpcClient", void 0);
    this.rpcClient = rpcClient;
  }
  async listCards() {
    var _response$cards;
    return (_response$cards = (await this.rpcClient.call("H5_COLLECTIBLES_LIST_CARDS", {})).cards) !== null && _response$cards !== void 0 ? _response$cards : [];
  }
  async claimVipCard(seriesId, cardId) {
    const response = await this.rpcClient.call("H5_COLLECTIBLES_VIP_CLAIM", {
      seriesId,
      cardId
    });
    return {
      granted: response.granted,
      cardId: response.cardId
    };
  }
};
function initializeCollectibles(rundotGameApiInstance, host) {
  rundotGameApiInstance.collectibles = host.collectibles;
}
var INTERACTIVE_PURCHASE_TIMEOUT = -1;
var USER_CANCELLED_CODE = "USER_CANCELLED";
function isUserCancelled(error) {
  return (error === null || error === void 0 ? void 0 : error.code) === USER_CANCELLED_CODE;
}
var RpcShopApi = class {
  constructor(rpcClient) {
    _defineProperty(this, "rpcClient", void 0);
    this.rpcClient = rpcClient;
  }
  async getCatalog(includeInactive, includeExpired, includeUnreleased) {
    return await this.rpcClient.call("H5_SHOP_GET_CATALOG", {
      includeInactive,
      includeExpired,
      includeUnreleased
    });
  }
  async getItemDetail(itemId) {
    return (await this.rpcClient.call("H5_SHOP_GET_ITEM_DETAIL", { itemId })).item;
  }
  async purchase(itemId, idempotencyKey) {
    return this.callPurchase({
      itemId,
      idempotencyKey
    });
  }
  async purchaseCollectionItem(collectionId, itemId, idempotencyKey) {
    return this.callPurchase({
      itemId,
      idempotencyKey,
      collectionId
    });
  }
  /**
  * Turn the host's cancel rejection into a resolved result so a dismissed
  * paywall is a RESULT, not an error. Everything else still rejects, so real
  * failures keep reaching the game's catch block.
  *
  * This lives in the SDK rather than the host on purpose: games bundle their
  * own SDK copy, so already-deployed games keep the old rejection until they
  * rebuild, and the new contract holds against every host version that
  * reports the dismissal with `USER_CANCELLED` — old and new alike.
  */
  async callPurchase(args) {
    try {
      return await this.rpcClient.call("H5_SHOP_PURCHASE", args, INTERACTIVE_PURCHASE_TIMEOUT);
    } catch (error) {
      if (!isUserCancelled(error)) throw error;
      return {
        success: false,
        cancelled: true,
        order: null
      };
    }
  }
  async getOrder(orderId) {
    return await this.rpcClient.call("H5_SHOP_GET_ORDER_STATUS", { orderId });
  }
  async getOrderHistory(options) {
    return await this.rpcClient.call("H5_SHOP_GET_ORDER_HISTORY", { limit: options === null || options === void 0 ? void 0 : options.limit });
  }
  async requestRefund(orderId, reasonCode) {
    return await this.rpcClient.call("H5_SHOP_REQUEST_REFUND", {
      orderId,
      reasonCode
    });
  }
};
var TAG$12 = "Mock Shop";
var VALID_REFUND_REASONS = /* @__PURE__ */ new Set([
  "not_as_expected",
  "accidental_purchase",
  "technical_issue",
  "changed_mind",
  "other"
]);
var MOCK_ITEMS = [{
  itemId: "speed_boost",
  name: "Speed Boost",
  description: "Doubles movement speed for 60 seconds",
  assets: { icon: "speed_icon.png" },
  price: {
    type: "bucks",
    value: "100"
  },
  category: "consumable",
  unique: false,
  active: true,
  regions: [],
  tags: ["boost", "consumable"],
  sortOrder: 1,
  releasedAt: null,
  expiresAt: null,
  entitlements: [{
    entitlementId: "speed_boost_ent",
    quantity: 1,
    consumable: true
  }],
  refundEligible: true,
  refundWindowHours: 24,
  resolvedPrice: {
    originalPrice: {
      type: "bucks",
      value: "100"
    },
    finalPrice: {
      type: "bucks",
      value: "75"
    },
    appliedSales: [{
      saleId: "launch_sale",
      discountType: "percentage",
      discountValue: 25
    }]
  }
}, {
  itemId: "premium_skin",
  name: "Premium Skin",
  description: "Exclusive character skin",
  assets: { thumbnail: "premium_skin.png" },
  price: {
    type: "bucks",
    value: "500"
  },
  category: "non_consumable",
  unique: true,
  active: true,
  regions: [],
  tags: ["cosmetic", "exclusive"],
  sortOrder: 2,
  releasedAt: null,
  expiresAt: null,
  entitlements: [{
    entitlementId: "premium_skin_ent",
    quantity: 1,
    consumable: false
  }],
  refundEligible: false,
  refundWindowHours: 0,
  resolvedPrice: {
    originalPrice: {
      type: "bucks",
      value: "500"
    },
    finalPrice: {
      type: "bucks",
      value: "500"
    },
    appliedSales: []
  }
}];
var MOCK_COLLECTIONS = [{
  collectionId: "episodes",
  price: {
    type: "bucks",
    value: "50"
  },
  entitlement: { consumable: false },
  refundEligible: true,
  refundWindowHours: 24,
  resolvedDefaults: {
    originalPrice: {
      type: "bucks",
      value: "50"
    },
    finalPrice: {
      type: "bucks",
      value: "50"
    },
    appliedSales: []
  },
  items: [{
    itemId: "ep-premium-1",
    resolvedPrice: {
      originalPrice: {
        type: "bucks",
        value: "100"
      },
      finalPrice: {
        type: "bucks",
        value: "100"
      },
      appliedSales: []
    }
  }]
}];
var mockOrderSequence = 0;
function createMockOrder(itemId, item) {
  const now = (/* @__PURE__ */ new Date()).toISOString();
  const mockItem = item || MOCK_ITEMS[0];
  return {
    orderId: `mock-order-${Date.now()}-${++mockOrderSequence}`,
    userId: "mock-user-123",
    gameId: "mock-game-123",
    configId: "mock-config-123",
    itemId,
    itemSnapshot: {
      name: mockItem.name,
      price: mockItem.price,
      entitlements: mockItem.entitlements
    },
    originalPrice: mockItem.resolvedPrice.originalPrice,
    finalPrice: mockItem.resolvedPrice.finalPrice,
    appliedSales: mockItem.resolvedPrice.appliedSales,
    status: "fulfilled",
    statusHistory: [
      {
        status: "created",
        timestamp: now
      },
      {
        status: "pending_payment",
        timestamp: now
      },
      {
        status: "paid",
        timestamp: now
      },
      {
        status: "fulfilled",
        timestamp: now
      }
    ],
    refund: null,
    idempotencyKey: "mock-idem-" + Date.now(),
    createdAt: now,
    updatedAt: now
  };
}
function attachCurrencyDebit(order, economy) {
  const { type, value, currencyId } = order.finalPrice;
  if (type !== "game_currency" || !currencyId) return;
  order.currencyDebit = {
    currencyId,
    amount: Number(value),
    balanceAfter: economy.getQuantity(currencyId)
  };
}
function findCollectionPrice(collection, itemId) {
  const override = collection.items.find((i) => i.itemId === itemId);
  return override ? override.resolvedPrice : collection.resolvedDefaults;
}
function createCollectionGrant(collection, itemId) {
  return {
    entitlementId: `${collection.collectionId}_${itemId}`,
    quantity: 1,
    consumable: collection.entitlement.consumable,
    ...collection.entitlement.durationDays !== void 0 ? { durationDays: collection.entitlement.durationDays } : {}
  };
}
var MockShopApi = class {
  constructor(economy = new MockEconomyState(), items = MOCK_ITEMS, collections = MOCK_COLLECTIONS) {
    _defineProperty(this, "economy", void 0);
    _defineProperty(this, "items", void 0);
    _defineProperty(this, "collections", void 0);
    _defineProperty(this, "ordersByKey", /* @__PURE__ */ new Map());
    this.economy = economy;
    this.items = items;
    this.collections = collections;
  }
  async getCatalog(includeInactive, includeExpired, includeUnreleased) {
    const now = this.economy.clock.now();
    let items = [...this.items];
    if (!includeInactive) items = items.filter((i) => i.active);
    if (!includeExpired) items = items.filter((i) => i.expiresAt === null || i.expiresAt > now);
    if (!includeUnreleased) items = items.filter((i) => i.releasedAt === null || i.releasedAt <= now);
    return {
      configId: "mock-config-123",
      items,
      collections: this.collections
    };
  }
  async getItemDetail(itemId) {
    const item = this.items.find((i) => i.itemId === itemId);
    if (!item) throw new Error(`[RUN:mock] Item not found: ${itemId}`);
    return item;
  }
  async purchase(itemId, idempotencyKey) {
    mockLog(TAG$12, `purchase itemId=${itemId}`);
    const replay = this.ordersByKey.get(idempotencyKey);
    if (replay) return {
      success: true,
      order: replay
    };
    const item = this.items.find((i) => i.itemId === itemId);
    if (!item) throw new RundotApiError("UNKNOWN", "Item not found", 0);
    this.economy.settleShopPurchase(item.resolvedPrice.finalPrice, item.entitlements, idempotencyKey);
    const order = createMockOrder(itemId, item);
    order.idempotencyKey = idempotencyKey;
    attachCurrencyDebit(order, this.economy);
    this.ordersByKey.set(idempotencyKey, order);
    return {
      success: true,
      order
    };
  }
  async purchaseCollectionItem(collectionId, itemId, idempotencyKey) {
    mockLog(TAG$12, `purchaseCollectionItem collectionId=${collectionId} itemId=${itemId}`);
    const replay = this.ordersByKey.get(idempotencyKey);
    if (replay) return {
      success: true,
      order: replay
    };
    const collection = this.collections.find((c2) => c2.collectionId === collectionId);
    if (!collection) throw new RundotApiError("UNKNOWN", "Item not found", 0);
    const price = findCollectionPrice(collection, itemId);
    const grant = createCollectionGrant(collection, itemId);
    this.economy.settleShopPurchase(price.finalPrice, [grant], idempotencyKey);
    const order = createMockOrder(itemId);
    order.collectionId = collectionId;
    order.itemSnapshot = {
      name: itemId,
      price: collection.price,
      entitlements: [grant]
    };
    order.originalPrice = price.originalPrice;
    order.finalPrice = price.finalPrice;
    order.appliedSales = price.appliedSales;
    order.idempotencyKey = idempotencyKey;
    attachCurrencyDebit(order, this.economy);
    this.ordersByKey.set(idempotencyKey, order);
    return {
      success: true,
      order
    };
  }
  async getOrder(orderId) {
    const stored = [...this.ordersByKey.values()].find((o) => o.orderId === orderId);
    if (stored) return {
      success: true,
      order: stored
    };
    const order = createMockOrder("speed_boost");
    order.orderId = orderId;
    return {
      success: true,
      order
    };
  }
  async getOrderHistory(_options) {
    return {
      success: true,
      orders: [createMockOrder("speed_boost")]
    };
  }
  async requestRefund(orderId, reasonCode) {
    mockLog(TAG$12, `requestRefund orderId=${orderId} reason=${reasonCode}`);
    if (!VALID_REFUND_REASONS.has(reasonCode)) throw new RundotApiError("UNKNOWN", "Invalid reason code", 0);
    const order = createMockOrder("speed_boost");
    order.orderId = orderId;
    order.status = "refunded";
    order.statusHistory.push({
      status: "refunded",
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    });
    order.refund = {
      amount: order.finalPrice,
      reasonCode,
      requestedAt: (/* @__PURE__ */ new Date()).toISOString(),
      processedAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    return {
      success: true,
      order
    };
  }
};
function initializeShop(rundotGameApiInstance, host) {
  rundotGameApiInstance.shop = host.shop;
}
var INTERACTIVE_SUBSCRIBE_TIMEOUT = -1;
var RpcSubsApi = class {
  constructor(rpcClient) {
    _defineProperty(this, "rpcClient", void 0);
    _defineProperty(this, "syncState", "idle");
    this.rpcClient = rpcClient;
  }
  async getOffer() {
    const offer = await this.rpcClient.call("H5_SUBS_GET_OFFER", {});
    this.syncState = "synced";
    return offer;
  }
  async getStatus() {
    const status = await this.rpcClient.call("H5_SUBS_GET_STATUS", {});
    this.syncState = "synced";
    return status;
  }
  onStatusChange(callback) {
    const subscription = this.rpcClient.onNotification("H5_SUBS_STATUS_CHANGED", callback);
    if (this.syncState === "idle") {
      this.syncState = "in_flight";
      this.rpcClient.call("H5_SUBS_GET_STATUS", {}).then(() => {
        this.syncState = "synced";
      }).catch(() => {
        if (this.syncState === "in_flight") this.syncState = "idle";
      });
    }
    return () => subscription.unsubscribe();
  }
  async subscribe(options) {
    return this.rpcClient.call("H5_SUBS_SUBSCRIBE", options !== null && options !== void 0 ? options : {}, INTERACTIVE_SUBSCRIBE_TIMEOUT);
  }
  async openManage() {
    await this.rpcClient.call("H5_SUBS_OPEN_MANAGE", {});
  }
};
var DEFAULT_STATUS = {
  entitled: false,
  tierId: null,
  includedTierIds: [],
  pendingTierId: null,
  state: "none",
  renewsAt: null,
  endsAt: null,
  accessUntil: null,
  store: null,
  canPurchaseHere: true
};
var DEFAULT_TIERS = [{
  id: "supporter",
  title: "Supporter",
  perks: "Unlock supporter perks across this creator\u2019s games.",
  priceLevelId: "w499",
  usdCents: 499,
  period: "week",
  available: true,
  localizedPrice: "$4.99"
}];
var MockSubsApi = class {
  constructor() {
    _defineProperty(this, "status", { ...DEFAULT_STATUS });
    _defineProperty(this, "tiers", DEFAULT_TIERS.map((tier) => ({ ...tier })));
    _defineProperty(this, "creatorId", "mock-creator");
    _defineProperty(this, "creatorName", "Mock Creator");
    _defineProperty(this, "canPurchaseHere", true);
    _defineProperty(this, "listeners", /* @__PURE__ */ new Set());
  }
  /** Test/dev helper to configure the mock offer and notify listeners. */
  setMockConfig(config) {
    if (config.creatorId !== void 0) this.creatorId = config.creatorId;
    if (config.creatorName !== void 0) this.creatorName = config.creatorName;
    if (config.canPurchaseHere !== void 0) this.canPurchaseHere = config.canPurchaseHere;
    if (config.tiers !== void 0) this.tiers = config.tiers.map((tier) => ({ ...tier }));
    if (config.status !== void 0) {
      this.status = {
        ...this.status,
        ...config.status
      };
      this.emitStatus();
    }
  }
  async getOffer() {
    return {
      creatorId: this.creatorId,
      creatorName: this.creatorName,
      canPurchaseHere: this.canPurchaseHere,
      blockReason: this.canPurchaseHere ? null : "rollout_off",
      tiers: this.tiers.map((tier) => ({ ...tier })),
      status: {
        ...this.status,
        canPurchaseHere: this.canPurchaseHere
      },
      serverNow: (/* @__PURE__ */ new Date()).toISOString()
    };
  }
  async getStatus() {
    return {
      ...this.status,
      canPurchaseHere: this.canPurchaseHere
    };
  }
  onStatusChange(callback) {
    this.listeners.add(callback);
    return () => {
      this.listeners.delete(callback);
    };
  }
  async subscribe(options) {
    if (!this.canPurchaseHere) throw new RundotApiError("SUBS_NOT_ENABLED", "Subscriptions are not enabled for this game.", 404);
    const availableTiers = this.tiers.filter((tier) => tier.available);
    const target = (options === null || options === void 0 ? void 0 : options.tierId) ? availableTiers.find((tier) => tier.id === options.tierId) : availableTiers[0];
    if (!target) throw new RundotApiError("SUBS_UNKNOWN_TIER", "Requested subscription tier was not found.", 400);
    const wasSubscribed = this.status.entitled;
    const nextWeek = new Date(Date.now() + 6048e5).toISOString();
    const includedTierIds = availableTiers.filter((tier) => tier.usdCents <= target.usdCents).map((tier) => tier.id);
    this.status = {
      entitled: true,
      tierId: target.id,
      includedTierIds,
      pendingTierId: null,
      state: "active",
      renewsAt: nextWeek,
      endsAt: null,
      accessUntil: nextWeek,
      store: "stripe",
      canPurchaseHere: this.canPurchaseHere
    };
    this.emitStatus();
    return {
      outcome: wasSubscribed ? "changed" : "subscribed",
      status: { ...this.status }
    };
  }
  async openManage() {
  }
  emitStatus() {
    const snapshot = {
      ...this.status,
      canPurchaseHere: this.canPurchaseHere
    };
    for (const listener of [...this.listeners]) listener(snapshot);
  }
};
function initializeSubscriptions(rundotGameApiInstance, host) {
  rundotGameApiInstance.subscriptions = host.subscriptions;
}
var RpcPreloaderApi = class {
  constructor(rpcClient) {
    _defineProperty(this, "rpcClient", void 0);
    this.rpcClient = rpcClient;
  }
  async showLoadScreen() {
    await this.rpcClient.call("H5_SHOW_LOAD_SCREEN");
  }
  async hideLoadScreen() {
    await this.rpcClient.call("H5_HIDE_LOAD_SCREEN");
  }
  async setLoaderText(text) {
    await this.rpcClient.call("H5_SET_LOADER_TEXT", { text });
  }
  async setLoaderProgress(progress) {
    await this.rpcClient.call("H5_SET_LOADER_PROGRESS", { progress });
  }
};
function initializePreloader(rundotGameApi, host) {
  rundotGameApi.preloader = host.preloader;
}
var RpcUgcApi = class {
  constructor(rpcClient) {
    _defineProperty(this, "rpcClient", void 0);
    _defineProperty(this, "voting", {
      vote: (params) => {
        return this.rpcClient.call("H5_UGC_VOTING_VOTE", params);
      },
      unvote: (params) => {
        return this.rpcClient.call("H5_UGC_VOTING_UNVOTE", params);
      },
      getMyVotes: () => {
        return this.rpcClient.call("H5_UGC_VOTING_GET_MY_VOTES", {});
      },
      getLeaderboard: (params) => {
        return this.rpcClient.call("H5_UGC_VOTING_GET_LEADERBOARD", params !== null && params !== void 0 ? params : {});
      },
      getWinners: (params) => {
        return this.rpcClient.call("H5_UGC_VOTING_GET_WINNERS", params !== null && params !== void 0 ? params : {});
      }
    });
    this.rpcClient = rpcClient;
  }
  async create(params) {
    return this.rpcClient.call("H5_UGC_CREATE", params);
  }
  async update(params) {
    return this.rpcClient.call("H5_UGC_UPDATE", params);
  }
  async delete(id) {
    await this.rpcClient.call("H5_UGC_DELETE", { id });
  }
  async get(id) {
    return this.rpcClient.call("H5_UGC_GET", { id });
  }
  async listMine(params) {
    return this.rpcClient.call("H5_UGC_LIST_MINE", params !== null && params !== void 0 ? params : {});
  }
  async browse(params) {
    return this.rpcClient.call("H5_UGC_BROWSE", params !== null && params !== void 0 ? params : {});
  }
  async listShared(params) {
    return this.rpcClient.call("H5_UGC_LIST_SHARED", params !== null && params !== void 0 ? params : {});
  }
  async addCollaborator(params) {
    await this.rpcClient.call("H5_UGC_ADD_MEMBER", params);
  }
  async removeCollaborator(params) {
    await this.rpcClient.call("H5_UGC_REMOVE_MEMBER", params);
  }
  async listCollaborators(entryId) {
    return this.rpcClient.call("H5_UGC_LIST_MEMBERS", { entryId });
  }
  async getMany(params) {
    return this.rpcClient.call("H5_UGC_GET_MANY", params);
  }
  async like(id) {
    return this.rpcClient.call("H5_UGC_LIKE", { id });
  }
  async unlike(id) {
    return this.rpcClient.call("H5_UGC_UNLIKE", { id });
  }
  async recordUse(id) {
    return this.rpcClient.call("H5_UGC_RECORD_USE", { id });
  }
  async report(params) {
    await this.rpcClient.call("H5_UGC_REPORT", params);
  }
  async checkTextAsync(text, options) {
    return checkText(text, options);
  }
  async count(params) {
    return this.rpcClient.call("H5_UGC_COUNT", params !== null && params !== void 0 ? params : {});
  }
  async follow(targetProfileId) {
    await this.rpcClient.call("H5_UGC_FOLLOW", { targetProfileId });
  }
  async unfollow(targetProfileId) {
    await this.rpcClient.call("H5_UGC_UNFOLLOW", { targetProfileId });
  }
  async isFollowing(targetProfileId) {
    return this.rpcClient.call("H5_UGC_IS_FOLLOWING", { targetProfileId });
  }
  async getFollowCounts(targetProfileId) {
    return this.rpcClient.call("H5_UGC_GET_FOLLOW_COUNTS", { targetProfileId });
  }
  async crossAppBrowse(params) {
    return this.rpcClient.call("H5_UGC_CROSS_APP_BROWSE", params);
  }
  async crossAppGet(targetAppId, id) {
    return this.rpcClient.call("H5_UGC_CROSS_APP_GET", {
      targetAppId,
      id
    });
  }
  async crossAppGetMany(targetAppId, params) {
    return this.rpcClient.call("H5_UGC_CROSS_APP_GET_MANY", {
      targetAppId,
      ...params
    });
  }
  async crossAppCount(targetAppId, params) {
    return this.rpcClient.call("H5_UGC_CROSS_APP_COUNT", {
      targetAppId,
      ...params !== null && params !== void 0 ? params : {}
    });
  }
  async crossAppCreate(params) {
    return this.rpcClient.call("H5_UGC_CROSS_APP_CREATE", params);
  }
  async crossAppUpdate(params) {
    return this.rpcClient.call("H5_UGC_CROSS_APP_UPDATE", params);
  }
  async crossAppDelete(targetAppId, id) {
    await this.rpcClient.call("H5_UGC_CROSS_APP_DELETE", {
      targetAppId,
      id
    });
  }
  async getUserRecommendation(count, filter) {
    return this.rpcClient.call("H5_UGC_GET_USER_RECOMMENDATION", {
      count,
      filter
    });
  }
  async getItemRecommendation(ugcId, count, filter) {
    return this.rpcClient.call("H5_UGC_GET_ITEM_RECOMMENDATION", {
      ugcId,
      count,
      filter
    });
  }
  async getCompositeRecommendation(count, sourceFilter, resultFilter) {
    return this.rpcClient.call("H5_UGC_GET_COMPOSITE_RECOMMENDATION", {
      count,
      sourceFilter,
      resultFilter
    });
  }
  async getMoreRecommendations(origRecommId, count) {
    return this.rpcClient.call("H5_UGC_GET_MORE_RECOMMENDATIONS", {
      origRecommId,
      count
    });
  }
  async addDetailView(ugcId, recommId) {
    await this.rpcClient.call("H5_UGC_ADD_DETAIL_VIEW", {
      ugcId,
      recommId
    });
  }
  async addRating(ugcId, rating, recommId) {
    await this.rpcClient.call("H5_UGC_ADD_RATING", {
      ugcId,
      rating,
      recommId
    });
  }
  async addCartAddition(ugcId, recommId) {
    await this.rpcClient.call("H5_UGC_ADD_CART_ADDITION", {
      ugcId,
      recommId
    });
  }
  async setViewPortion(ugcId, portion, recommId) {
    await this.rpcClient.call("H5_UGC_SET_VIEW_PORTION", {
      ugcId,
      portion,
      recommId
    });
  }
};
var MockUgcApi = class {
  constructor() {
    _defineProperty(this, "voting", {
      vote: async () => {
        console.warn("[RUN] UGC voting not available in mock mode");
        throw new Error("UGC voting requires backend connection");
      },
      unvote: async () => {
        console.warn("[RUN] UGC voting not available in mock mode");
        throw new Error("UGC voting requires backend connection");
      },
      getMyVotes: async () => {
        return {
          weekKey: "mock",
          totals: {
            budget: 0,
            used: 0,
            remaining: 0
          },
          byEntry: []
        };
      },
      getLeaderboard: async () => {
        return {
          weekKey: "mock",
          items: [],
          nextCursor: null
        };
      },
      getWinners: async () => {
        return {
          items: [],
          nextCursor: null
        };
      }
    });
  }
  async create(_params) {
    console.warn("[RUN] UGC API not available in mock mode");
    throw new Error("UGC API requires backend connection");
  }
  async update(_params) {
    console.warn("[RUN] UGC API not available in mock mode");
    throw new Error("UGC API requires backend connection");
  }
  async delete(_id) {
    console.warn("[RUN] UGC API not available in mock mode");
    throw new Error("UGC API requires backend connection");
  }
  async get(_id) {
    return null;
  }
  async listMine(_params) {
    return {
      entries: [],
      nextCursor: void 0
    };
  }
  async browse(_params) {
    return {
      entries: [],
      nextCursor: void 0
    };
  }
  async listShared(_params) {
    return {
      entries: [],
      nextCursor: void 0
    };
  }
  async addCollaborator(_params) {
    console.warn("[RUN] UGC API not available in mock mode");
    throw new Error("UGC API requires backend connection");
  }
  async removeCollaborator(_params) {
    console.warn("[RUN] UGC API not available in mock mode");
    throw new Error("UGC API requires backend connection");
  }
  async listCollaborators(_entryId) {
    return {
      authorId: "",
      editorIds: []
    };
  }
  async getMany(_params) {
    return { entries: [] };
  }
  async like(_id) {
    console.warn("[RUN] UGC API not available in mock mode");
    throw new Error("UGC API requires backend connection");
  }
  async unlike(_id) {
    console.warn("[RUN] UGC API not available in mock mode");
    throw new Error("UGC API requires backend connection");
  }
  async recordUse(_id) {
    console.warn("[RUN] UGC API not available in mock mode");
    throw new Error("UGC API requires backend connection");
  }
  async report(_params) {
    console.warn("[RUN] UGC API not available in mock mode");
    throw new Error("UGC API requires backend connection");
  }
  async checkTextAsync(text, options) {
    return checkText(text, options);
  }
  async count(_params) {
    return { count: 0 };
  }
  async follow(_targetProfileId) {
    console.warn("[RUN] UGC API not available in mock mode");
    throw new Error("UGC API requires backend connection");
  }
  async unfollow(_targetProfileId) {
    console.warn("[RUN] UGC API not available in mock mode");
    throw new Error("UGC API requires backend connection");
  }
  async isFollowing(_targetProfileId) {
    return { isFollowing: false };
  }
  async getFollowCounts(_targetProfileId) {
    return {
      followerCount: 0,
      followingCount: 0
    };
  }
  async crossAppBrowse(_params) {
    throw new Error("Cross-app UGC requires a backend connection");
  }
  async crossAppGet(_targetAppId, _id) {
    throw new Error("Cross-app UGC requires a backend connection");
  }
  async crossAppGetMany(_targetAppId, _params) {
    throw new Error("Cross-app UGC requires a backend connection");
  }
  async crossAppCount(_targetAppId, _params) {
    throw new Error("Cross-app UGC requires a backend connection");
  }
  async crossAppCreate(_params) {
    throw new Error("Cross-app UGC requires a backend connection");
  }
  async crossAppUpdate(_params) {
    throw new Error("Cross-app UGC requires a backend connection");
  }
  async crossAppDelete(_targetAppId, _id) {
    throw new Error("Cross-app UGC requires a backend connection");
  }
  async getUserRecommendation(_count, _filter) {
    return {
      recommId: "",
      entries: []
    };
  }
  async getItemRecommendation(_ugcId, _count, _filter) {
    return {
      recommId: "",
      entries: []
    };
  }
  async getCompositeRecommendation(_count, _sourceFilter, _resultFilter) {
    return {
      recommId: "",
      sourceEntry: null,
      entries: []
    };
  }
  async getMoreRecommendations(_origRecommId, _count) {
    return {
      recommId: "",
      entries: []
    };
  }
  async addDetailView(_ugcId, _recommId) {
  }
  async addRating(_ugcId, _rating, _recommId) {
  }
  async addCartAddition(_ugcId, _recommId) {
  }
  async setViewPortion(_ugcId, _portion, _recommId) {
  }
};
function initializeUgc(rundotGameApiInstance, host) {
  rundotGameApiInstance.ugc = host.ugc;
}
var MOCK_QR_CODE = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==";
var MOCK_SHARE_LINK_ID = "mock-share-id";
var MockSocialApi = class {
  async shareLinkAsync(options) {
    validateShareParams(options.shareParams);
    validateShareMetadata(options.metadata);
    validateShareTarget(options.target);
    const shareUrl = this.createMockUrl(options.shareParams);
    if (typeof navigator !== "undefined" && navigator.clipboard) try {
      await navigator.clipboard.writeText(shareUrl);
    } catch (error) {
      console.warn("[RUN:mock] Failed to copy share URL to clipboard", error);
    }
    return {
      shareUrl,
      shareLinkId: MOCK_SHARE_LINK_ID
    };
  }
  async createQRCodeAsync(options) {
    validateShareParams(options.shareParams);
    validateShareMetadata(options.metadata);
    validateShareTarget(options.target);
    return {
      shareUrl: this.createMockUrl(options.shareParams),
      qrCode: MOCK_QR_CODE,
      shareLinkId: MOCK_SHARE_LINK_ID
    };
  }
  async setShareIntentAsync(options) {
    validateShareIntentParams(options.shareParams);
    validateShareMetadata(options.metadata);
    validateShareTarget(options.target);
  }
  async clearShareIntentAsync() {
  }
  async addShareClickDataAsync(options) {
    validateClickMetadata(options.metadata);
  }
  async getShareClicksAsync(options) {
    return {
      clicks: [],
      truncated: false
    };
  }
  async getMyShareClickDataAsync(options) {
    return null;
  }
  async shareFileAsync(options) {
    validateShareFile(options);
    console.warn("[RUN:mock] shareFileAsync called \u2014 returning cancelled: false");
    return { cancelled: false };
  }
  async canShareFileAsync() {
    return { supported: false };
  }
  async composeSocialPostAsync(options) {
    var _options$text, _options$platform;
    const text = stripComposeControlChars((_options$text = options.text) !== null && _options$text !== void 0 ? _options$text : "");
    const title = options.title === void 0 ? void 0 : stripComposeControlChars(options.title);
    validateComposePost({
      text,
      title,
      subreddit: options.subreddit
    });
    if (options.media) validateShareFile(options.media);
    validateShareParams(options.shareParams);
    validateShareMetadata(options.metadata);
    const link = options.shareParams ? this.createMockUrl(options.shareParams) : void 0;
    if (options.platform === "tiktok" || options.platform === "instagram") {
      console.warn(`[RUN:mock] composeSocialPostAsync: "${options.platform}" is a share-sheet destination with no mock UI \u2014 returning completed: false`);
      return { completed: false };
    }
    const destination = (_options$platform = options.platform) !== null && _options$platform !== void 0 ? _options$platform : "x";
    const url = destination === "reddit" ? buildRedditComposerUrl({
      text,
      link,
      title,
      subreddit: options.subreddit
    }) : buildXComposerUrl(text, link);
    if (typeof window !== "undefined" && typeof window.open === "function") window.open(url, "_blank", "noopener,noreferrer");
    else console.warn(`[RUN:mock] composeSocialPostAsync composer URL: ${url}`);
    return {
      completed: true,
      destination
    };
  }
  async openXFollowMeLinkAsync() {
    console.warn("[RUN:mock] openXFollowMeLinkAsync called \u2014 returning not_configured");
    return {
      completed: false,
      reason: "not_configured"
    };
  }
  async openInstagramFollowMeLinkAsync() {
    console.warn("[RUN:mock] openInstagramFollowMeLinkAsync called \u2014 returning not_configured");
    return {
      completed: false,
      reason: "not_configured"
    };
  }
  async openTikTokFollowMeLinkAsync() {
    console.warn("[RUN:mock] openTikTokFollowMeLinkAsync called \u2014 returning not_configured");
    return {
      completed: false,
      reason: "not_configured"
    };
  }
  async openDiscordFollowMeLinkAsync() {
    console.warn("[RUN:mock] openDiscordFollowMeLinkAsync called \u2014 returning not_configured");
    return {
      completed: false,
      reason: "not_configured"
    };
  }
  async getConfiguredFollowMePlatformsAsync() {
    return [];
  }
  createMockUrl(_shareParams) {
    console.warn("[RUN:mock] Share params are stored online \u2014 mock URL is just a template");
    console.warn("[RUN:mock] Actual share URL looks like: https://mock-share-url.com/97dt/mock-share-id");
    return `https://mock-share-url.com/97dt/mock-share-id`;
  }
};
var RpcAudioGenApi = class {
  constructor(rpcClient) {
    this.rpcClient = rpcClient;
  }
  async generate(params) {
    return mapCreditsExhaustion(this.rpcClient.call("H5_AUDIO_GEN_GENERATE", params, -1));
  }
  async getCompletedJobs() {
    return this.rpcClient.call("H5_POLL_COMPLETED_JOBS", { type: "audioGen" });
  }
  async listVoices() {
    return this.rpcClient.call("H5_AUDIO_GEN_LIST_VOICES");
  }
  async designVoices(params) {
    return mapCreditsExhaustion(this.rpcClient.call("H5_AUDIO_GEN_DESIGN_VOICES", params, -1));
  }
  async saveDesignedVoice(params) {
    return mapCreditsExhaustion(this.rpcClient.call("H5_AUDIO_GEN_SAVE_DESIGNED_VOICE", params, -1));
  }
};
var MockAudioGenApi = class {
  async generate(_params) {
    console.warn("[RUN] Audio generation API not available in mock mode");
    throw new Error("Audio generation API requires backend connection");
  }
  async getCompletedJobs() {
    return [];
  }
  async listVoices() {
    console.warn("[RUN] Voice library API not available in mock mode");
    return { voices: [] };
  }
  async designVoices(_params) {
    console.warn("[RUN] designVoices not available in mock mode");
    throw new Error("Voice design API requires backend connection");
  }
  async saveDesignedVoice(_params) {
    console.warn("[RUN] saveDesignedVoice not available in mock mode");
    throw new Error("Save designed voice API requires backend connection");
  }
};
var RpcVideoGenApi = class {
  constructor(rpcClient) {
    this.rpcClient = rpcClient;
  }
  async generate(params) {
    return mapCreditsExhaustion(this.rpcClient.call("H5_VIDEO_GEN_GENERATE", params, -1));
  }
  async getCompletedJobs() {
    return this.rpcClient.call("H5_POLL_COMPLETED_JOBS", { type: "videoGen" });
  }
  async cancel(jobId) {
    await this.rpcClient.call("H5_VIDEO_GEN_CANCEL", { jobId });
  }
  onJobStarted(callback) {
    return this.rpcClient.onNotification("H5_VIDEO_GEN_JOB_STARTED", callback);
  }
};
var MockVideoGenApi = class {
  async generate(_params) {
    console.warn("[RUN] Video generation API not available in mock mode");
    throw new Error("Video generation API requires backend connection");
  }
  async getCompletedJobs() {
    return [];
  }
  async cancel(_jobId) {
  }
  onJobStarted(_callback) {
    return { unsubscribe: () => {
    } };
  }
};
var RpcFilesApi = class {
  constructor(rpcClient) {
    this.rpcClient = rpcClient;
  }
  async upload(params) {
    return this.rpcClient.call("H5_FILES_UPLOAD", params);
  }
  async confirmUpload(key, options) {
    return this.rpcClient.call("H5_FILES_CONFIRM_UPLOAD", {
      key,
      ...options
    }, -1);
  }
  async batchUpload(params) {
    return this.rpcClient.call("H5_FILES_BATCH_UPLOAD", params);
  }
  async batchCopy(params) {
    return this.rpcClient.call("H5_FILES_BATCH_COPY", params, -1);
  }
  async batchConfirm(keys, options) {
    return this.rpcClient.call("H5_FILES_BATCH_CONFIRM", {
      keys,
      ...options
    });
  }
  async getUrl(params) {
    return (await this.rpcClient.call("H5_FILES_GET_URL", params)).url;
  }
  async getUrls(params) {
    return this.rpcClient.call("H5_FILES_GET_URLS", params);
  }
  async getMetadata(params) {
    return this.rpcClient.call("H5_FILES_GET_METADATA", params);
  }
  async exists(params) {
    return this.rpcClient.call("H5_FILES_EXISTS", params);
  }
  async batchGetMetadata(params) {
    return this.rpcClient.call("H5_FILES_BATCH_METADATA", params);
  }
  async batchExists(params) {
    return this.rpcClient.call("H5_FILES_BATCH_EXISTS", params);
  }
  async delete(key) {
    await this.rpcClient.call("H5_FILES_DELETE", { key });
  }
  async list(params) {
    return this.rpcClient.call("H5_FILES_LIST", params !== null && params !== void 0 ? params : {});
  }
  async getQuota() {
    return this.rpcClient.call("H5_FILES_GET_QUOTA", {});
  }
  async hasStorageAvailable(sizeBytes, contentType) {
    const quota = await this.getQuota();
    const cap = contentType === "application/zip" ? quota.maxArchiveBytes : quota.maxFileBytes;
    return quota.availableBytes >= sizeBytes && sizeBytes <= cap;
  }
  async setVisibility(key, visibility) {
    return this.rpcClient.call("H5_FILES_SET_VISIBILITY", {
      key,
      visibility
    });
  }
  async transform(params) {
    return this.rpcClient.call("H5_FILES_TRANSFORM", params, -1);
  }
  async exportToCloudinary(params) {
    return this.rpcClient.call("H5_FILES_EXPORT_CLOUDINARY", params, -1);
  }
  async getCompletedJobs() {
    return this.rpcClient.call("H5_POLL_COMPLETED_JOBS", { type: "files" });
  }
};
var MockFilesApi = class {
  async upload(_params) {
    console.warn("[RUN] Files API not available in mock mode");
    throw new Error("Files API requires backend connection");
  }
  async confirmUpload(_key, _options) {
    throw new Error("Files API requires backend connection");
  }
  async batchUpload(_params) {
    throw new Error("Files API requires backend connection");
  }
  async batchCopy(_params) {
    throw new Error("Files API requires backend connection");
  }
  async batchConfirm(_keys, _options) {
    throw new Error("Files API requires backend connection");
  }
  async getUrl(_params) {
    throw new Error("Files API requires backend connection");
  }
  async getUrls(_params) {
    throw new Error("Files API requires backend connection");
  }
  async getMetadata(_params) {
    throw new Error("Files API requires backend connection");
  }
  async exists(_params) {
    return false;
  }
  async batchGetMetadata(_params) {
    return {
      entries: {},
      ttlMs: 0
    };
  }
  async batchExists(params) {
    const results = {};
    for (const key of params.keys) results[key] = false;
    return { results };
  }
  async delete(_key) {
    throw new Error("Files API requires backend connection");
  }
  async list(_params) {
    return { files: [] };
  }
  async getQuota() {
    return {
      usedBytes: 0,
      capBytes: 0,
      availableBytes: 0,
      maxFileBytes: 0,
      maxArchiveBytes: 0,
      tier: "free"
    };
  }
  async hasStorageAvailable(_sizeBytes, _contentType) {
    return false;
  }
  async setVisibility(_key, _visibility) {
    throw new Error("Files API requires backend connection");
  }
  async transform(_params) {
    throw new Error("Files API requires backend connection");
  }
  async exportToCloudinary(_params) {
    throw new Error("Files API requires backend connection");
  }
  async getCompletedJobs() {
    return [];
  }
};
var MockClipsApi = class {
  async isSupportedAsync() {
    return {
      canRecord: false,
      canUseMicrophone: false,
      canUseCamera: false,
      reason: "mock host"
    };
  }
  async getCaptureConsentAsync() {
    return {
      status: "granted",
      canAskAgain: true
    };
  }
  async requestCaptureConsentAsync(_opts) {
    return {
      status: "granted",
      canAskAgain: true
    };
  }
  useGameAudio(_node) {
  }
  async startRecordingAsync(_options) {
    console.warn("[RUN:mock] clips.startRecordingAsync is a no-op");
  }
  captureFrame() {
  }
  async stopRecordingAsync(_persist) {
    throw new Error("[RUN:mock] clips recording is not available in the mock host");
  }
  async cancelRecordingAsync() {
  }
  async publishClipAsync(_ugcId) {
    throw new Error("[RUN:mock] clips.publishClipAsync is not available in the mock host");
  }
};
var RpcThreeDGenApi = class {
  constructor(rpcClient) {
    this.rpcClient = rpcClient;
  }
  async generate(params) {
    return mapCreditsExhaustion(this.rpcClient.call("H5_THREE_D_GEN_GENERATE", params, -1));
  }
  async remesh(params) {
    return mapCreditsExhaustion(this.rpcClient.call("H5_THREE_D_GEN_REMESH", params, -1));
  }
  async rig(params) {
    return mapCreditsExhaustion(this.rpcClient.call("H5_THREE_D_GEN_RIG", params, -1));
  }
  async animate(params) {
    return mapCreditsExhaustion(this.rpcClient.call("H5_THREE_D_GEN_ANIMATE", params, -1));
  }
  async getCompletedJobs() {
    return this.rpcClient.call("H5_POLL_COMPLETED_JOBS", { type: "threeDGen" });
  }
};
var MockThreeDGenApi = class {
  async generate(_params) {
    console.warn("[RUN] 3D generation API not available in mock mode");
    throw new Error("3D generation API requires backend connection");
  }
  async remesh(_params) {
    console.warn("[RUN] 3D remesh API not available in mock mode");
    throw new Error("3D remesh API requires backend connection");
  }
  async rig(_params) {
    console.warn("[RUN] 3D rig API not available in mock mode");
    throw new Error("3D rig API requires backend connection");
  }
  async animate(_params) {
    console.warn("[RUN] 3D animate API not available in mock mode");
    throw new Error("3D animate API requires backend connection");
  }
  async getCompletedJobs() {
    return [];
  }
};
var RpcChoicesApi = class {
  constructor(rpcClient) {
    _defineProperty(this, "rpcClient", void 0);
    this.rpcClient = rpcClient;
  }
  async getBalance() {
    return this.rpcClient.call("H5_CHOICES_GET_BALANCE", {});
  }
  async spend(request) {
    return this.rpcClient.call("H5_CHOICES_SPEND", { ...request });
  }
};
var TAG2 = "Mock Choices";
var INITIAL_BALANCE = 5e3;
var MockChoicesApi = class {
  constructor(initialBalance = INITIAL_BALANCE) {
    _defineProperty(this, "balance", void 0);
    _defineProperty(this, "seenRequests", void 0);
    this.balance = initialBalance;
    this.seenRequests = /* @__PURE__ */ new Map();
  }
  async getBalance() {
    mockLog(TAG2, `getBalance() \u2192 ${this.balance}`);
    return { diamonds: this.balance };
  }
  async spend(request) {
    const { amount, reason, clientRequestId } = request;
    if (!clientRequestId || typeof clientRequestId !== "string") throw new RundotApiError("MALFORMED_REQUEST", "clientRequestId is required", 400);
    if (!reason || typeof reason !== "string") throw new RundotApiError("MALFORMED_REQUEST", "reason is required", 400);
    if (typeof amount !== "number" || !Number.isInteger(amount) || amount < 1) throw new RundotApiError("INVALID_AMOUNT", "amount must be a positive integer", 400);
    const prior = this.seenRequests.get(clientRequestId);
    if (prior) {
      mockLog(TAG2, `spend() replay for ${clientRequestId}`);
      return {
        ...prior,
        alreadyProcessed: true
      };
    }
    if (this.balance < amount) throw new RundotApiError("INSUFFICIENT_FUNDS", `balance ${this.balance} < amount ${amount}`, 402);
    this.balance -= amount;
    const result = {
      newDiamonds: this.balance,
      amountDebited: amount,
      transactionRef: generateId(),
      alreadyProcessed: false
    };
    this.seenRequests.set(clientRequestId, result);
    mockLog(TAG2, `spend(${amount}, "${reason}") \u2192 ${this.balance}`);
    return result;
  }
};
function initializeChoices(rundotGameApiInstance, host) {
  rundotGameApiInstance.choices = host.choices;
}
var RpcAccessGateApi = class {
  constructor(rpcClient, rundotGameApi) {
    this.rpcClient = rpcClient;
    this.rundotGameApi = rundotGameApi;
    _defineProperty(this, "autoPromptLogin", true);
    _defineProperty(this, "inFlightLogin", null);
  }
  getAccessTier() {
    const profile = this.rundotGameApi._profileData;
    if (!profile || profile.isAnonymous) return "anonymous";
    return "authenticated_18plus";
  }
  isAnonymous() {
    return this.getAccessTier() === "anonymous";
  }
  /**
  * `applyAccessGates` replaces this method on every host it wires, because
  * only it knows the gated calls and the per-game guest opt-in. A call that
  * reaches this method means the host was not wired, so it throws.
  */
  requiresSignIn(call) {
    throw new Error(`requiresSignIn("${call}"): applyAccessGates did not wire this host`);
  }
  async promptLogin(options) {
    if (this.inFlightLogin) return this.inFlightLogin;
    this.inFlightLogin = this.doPromptLogin(options).finally(() => {
      this.inFlightLogin = null;
    });
    return this.inFlightLogin;
  }
  async doPromptLogin(options) {
    const result = await this.rpcClient.call("H5_PROMPT_LOGIN", (options === null || options === void 0 ? void 0 : options.feature) ? { feature: options.feature } : {}, -1);
    if (result.success && result.profile) this.rundotGameApi._profileData = sanitizeProfile(result.profile);
    return result;
  }
};
var RpcVideoApi = class {
  constructor(rpcClient) {
    this.rpcClient = rpcClient;
  }
  async requestPiPAsync(input) {
    return await this.rpcClient.call("H5_VIDEO_REQUEST_PIP", input);
  }
  async readyForPlaybackResumeAsync(input) {
    await this.rpcClient.call("H5_VIDEO_WEB_READY", input);
  }
  async resumeAckAsync(input) {
    await this.rpcClient.call("H5_VIDEO_RESUME_ACK", input);
  }
  async abortResumeAsync(input) {
    await this.rpcClient.call("H5_VIDEO_ABORT_RESUME", input);
  }
  onResumeFromNativePlayback(callback) {
    return this.rpcClient.onNotification("H5_VIDEO_RESUME_FROM_NATIVE_PLAYBACK", callback);
  }
  onNativePlaybackError(callback) {
    return this.rpcClient.onNotification("H5_VIDEO_NATIVE_PLAYBACK_ERROR", callback);
  }
};
function initializeVideo(rundotGameApi, host) {
  rundotGameApi.video = host.video;
}
var RpcAdminUgcApi = class {
  constructor(rpcClient) {
    _defineProperty(this, "rpcClient", void 0);
    this.rpcClient = rpcClient;
  }
  async browse(params) {
    return this.rpcClient.call("H5_APP_ADMIN_UGC_BROWSE", params !== null && params !== void 0 ? params : {});
  }
  async removeEntry(entryId) {
    await this.rpcClient.call("H5_APP_ADMIN_UGC_REMOVE_ENTRY", { entryId });
  }
  async listReports(params) {
    return this.rpcClient.call("H5_APP_ADMIN_UGC_LIST_REPORTS", params !== null && params !== void 0 ? params : {});
  }
  async resolveReport(reportId, action) {
    await this.rpcClient.call("H5_APP_ADMIN_UGC_RESOLVE_REPORT", {
      reportId,
      action
    });
  }
};
var INPUT_EVENTS = [
  "pointerdown",
  "touchstart",
  "keydown",
  "wheel",
  "pointermove",
  "touchmove"
];
var LISTENER_OPTIONS = {
  capture: true,
  passive: true
};
function attachInputEngagement(report, win = typeof window === "undefined" ? void 0 : window, doc = typeof document === "undefined" ? void 0 : document) {
  if (!win || !doc) return () => {
  };
  if (!(typeof win.ReactNativeWebView !== "undefined") && win.parent === win) return () => {
  };
  const onInput = (event) => {
    if (!event.isTrusted) return;
    if (event.type === "pointermove" && !event.buttons) return;
    report();
  };
  for (const type of INPUT_EVENTS) doc.addEventListener(type, onInput, LISTENER_OPTIONS);
  return () => {
    for (const type of INPUT_EVENTS) doc.removeEventListener(type, onInput, { capture: true });
  };
}
var RpcAppApi = class {
  constructor(rpcClient) {
    _defineProperty(this, "rpcClient", void 0);
    _defineProperty(this, "adminUgc", void 0);
    _defineProperty(this, "adminImageGen", void 0);
    _defineProperty(this, "adminVideoGen", void 0);
    _defineProperty(this, "adminSpriteGen", void 0);
    _defineProperty(this, "adminAudioGen", void 0);
    _defineProperty(this, "adminThreeDGen", void 0);
    _defineProperty(this, "lastReportedEngagementMs", 0);
    _defineProperty(this, "lastReportedInputEngagementMs", 0);
    this.rpcClient = rpcClient;
    this.adminUgc = new RpcAdminUgcApi(rpcClient);
    this.adminImageGen = createRpcAdminGenApi(rpcClient, {
      browse: "H5_APP_ADMIN_IMAGEGEN_BROWSE",
      removeEntry: "H5_APP_ADMIN_IMAGEGEN_REMOVE_ENTRY",
      listReports: "H5_APP_ADMIN_IMAGEGEN_LIST_REPORTS",
      resolveReport: "H5_APP_ADMIN_IMAGEGEN_RESOLVE_REPORT"
    });
    this.adminVideoGen = createRpcAdminGenApi(rpcClient, {
      browse: "H5_APP_ADMIN_VIDEOGEN_BROWSE",
      removeEntry: "H5_APP_ADMIN_VIDEOGEN_REMOVE_ENTRY",
      listReports: "H5_APP_ADMIN_VIDEOGEN_LIST_REPORTS",
      resolveReport: "H5_APP_ADMIN_VIDEOGEN_RESOLVE_REPORT"
    });
    this.adminSpriteGen = createRpcAdminGenApi(rpcClient, {
      browse: "H5_APP_ADMIN_SPRITEGEN_BROWSE",
      removeEntry: "H5_APP_ADMIN_SPRITEGEN_REMOVE_ENTRY",
      listReports: "H5_APP_ADMIN_SPRITEGEN_LIST_REPORTS",
      resolveReport: "H5_APP_ADMIN_SPRITEGEN_RESOLVE_REPORT"
    });
    this.adminAudioGen = createRpcAdminGenApi(rpcClient, {
      browse: "H5_APP_ADMIN_AUDIOGEN_BROWSE",
      removeEntry: "H5_APP_ADMIN_AUDIOGEN_REMOVE_ENTRY",
      listReports: "H5_APP_ADMIN_AUDIOGEN_LIST_REPORTS",
      resolveReport: "H5_APP_ADMIN_AUDIOGEN_RESOLVE_REPORT"
    });
    this.adminThreeDGen = createRpcAdminGenApi(rpcClient, {
      browse: "H5_APP_ADMIN_THREEDGEN_BROWSE",
      removeEntry: "H5_APP_ADMIN_THREEDGEN_REMOVE_ENTRY",
      listReports: "H5_APP_ADMIN_THREEDGEN_LIST_REPORTS",
      resolveReport: "H5_APP_ADMIN_THREEDGEN_RESOLVE_REPORT"
    });
    attachInputEngagement(() => this.reportInputEngagement());
  }
  async getMyRole() {
    return (await this.rpcClient.call("H5_APP_GET_MY_ROLE", {})).role;
  }
  async resolveLaunchIntent(options) {
    return this.rpcClient.call("H5_RESOLVE_LAUNCH_INTENT", { maxWaitMs: options === null || options === void 0 ? void 0 : options.maxWaitMs });
  }
  async getReleaseNotesAsync() {
    return (await this.rpcClient.call("H5_GET_RELEASE_NOTES")).releaseNotes;
  }
  async openReleaseNotesAsync() {
    await this.rpcClient.call("H5_OPEN_RELEASE_NOTES");
  }
  reportEngagement() {
    const now = Date.now();
    if (now - this.lastReportedEngagementMs < 1e3) return;
    this.lastReportedEngagementMs = now;
    this.sendEngagementPulse("game");
  }
  /**
  * The SDK's own input listener. Marked `input` so the host can tell player
  * input from a game's reportEngagement() during passive watching, and
  * throttled apart from it so a game pulsing every second cannot hide input.
  */
  reportInputEngagement() {
    const now = Date.now();
    if (now - this.lastReportedInputEngagementMs < 1e3) return;
    this.lastReportedInputEngagementMs = now;
    this.sendEngagementPulse("input");
  }
  sendEngagementPulse(source) {
    try {
      this.rpcClient.notify("H5_ENGAGEMENT_PULSE", { source });
    } catch {
    }
  }
};
function initializeApp(rundotGameApiInstance, host) {
  rundotGameApiInstance.app = host.app;
}
var RpcAttributionApi = class {
  constructor(rpcClient) {
    this.rpcClient = rpcClient;
  }
  async getAttributionParams() {
    return this.rpcClient.call("H5_GET_ATTRIBUTION_PARAMS", {});
  }
};
var RpcPlayableApi = class {
  constructor(rpcClient, rundotGameApi) {
    _defineProperty(this, "rpcClient", void 0);
    _defineProperty(this, "rundotGameApi", void 0);
    _defineProperty(this, "preSaveHooks", /* @__PURE__ */ new Set());
    this.rpcClient = rpcClient;
    this.rundotGameApi = rundotGameApi;
    this.rpcClient.onNotification("HOST_FLUSH_STATE", async () => {
      try {
        for (const hook of this.preSaveHooks) await hook();
      } catch (error) {
        console.error("[RUN:playable] Error running preSave hook:", error);
      } finally {
        this.rpcClient.notify("H5_FLUSH_STATE_ACK", {
          success: true,
          timestamp: Date.now()
        });
      }
    });
  }
  isPlayable() {
    const env = this.rundotGameApi._environmentData;
    if (!env) return false;
    return env.executionMode === "playable";
  }
  async cta(options) {
    try {
      return await this.rpcClient.call("H5_PLAYABLE_CTA", options !== null && options !== void 0 ? options : {});
    } catch {
      return { completed: false };
    }
  }
  async complete(outcome) {
    try {
      await this.rpcClient.call("H5_PLAYABLE_COMPLETE", outcome !== null && outcome !== void 0 ? outcome : {});
    } catch {
    }
  }
  milestone(name, params) {
    this.rpcClient.notify("H5_PLAYABLE_MILESTONE", {
      name,
      params: params !== null && params !== void 0 ? params : {},
      timestamp: Date.now()
    });
  }
  onPreSave(hook) {
    this.preSaveHooks.add(hook);
    return () => {
      this.preSaveHooks.delete(hook);
    };
  }
};
function initializePlayable(rundotGameApiInstance, host) {
  rundotGameApiInstance.playable = host.playable;
}
var SIMULATION_UNAVAILABLE_MESSAGE = "[RUN] Simulation API is only available when running inside the RUN.world host environment.";
function createUnavailableSimulationApi() {
  const simulationUnavailableError = () => /* @__PURE__ */ new Error(SIMULATION_UNAVAILABLE_MESSAGE);
  return {
    isEnabled() {
      return false;
    },
    async getStateAsync() {
      throw simulationUnavailableError();
    },
    async getConfigAsync() {
      throw simulationUnavailableError();
    },
    async executeRecipeAsync() {
      throw simulationUnavailableError();
    },
    async getActiveRunsAsync() {
      throw simulationUnavailableError();
    },
    async collectRecipeAsync() {
      throw simulationUnavailableError();
    },
    async executeScopedRecipeAsync() {
      throw simulationUnavailableError();
    },
    async triggerRecipeChainAsync() {
      throw simulationUnavailableError();
    },
    async getAvailableRecipesAsync() {
      throw simulationUnavailableError();
    },
    async getRecipeRequirementsAsync() {
      throw simulationUnavailableError();
    },
    async getBatchRecipeRequirementsAsync() {
      throw simulationUnavailableError();
    },
    async resolveFieldValueAsync() {
      throw simulationUnavailableError();
    },
    async getEntityMetadataAsync() {
      throw simulationUnavailableError();
    },
    async getSlotContainersAsync() {
      throw simulationUnavailableError();
    },
    async getSlotAssignmentsAsync() {
      throw simulationUnavailableError();
    },
    async assignItemToSlotAsync() {
      throw simulationUnavailableError();
    },
    async removeItemFromSlotAsync() {
      throw simulationUnavailableError();
    },
    async getAvailableItemsAsync() {
      throw simulationUnavailableError();
    },
    async calculatePowerPreviewAsync() {
      throw simulationUnavailableError();
    },
    async validateSlotAssignmentAsync() {
      throw simulationUnavailableError();
    },
    async executeBatchOperationsAsync() {
      throw simulationUnavailableError();
    },
    async subscribeAsync() {
      throw simulationUnavailableError();
    },
    async resetStateAsync() {
      throw simulationUnavailableError();
    }
  };
}
var MockHost = class {
  get isInitialized() {
    return this._isInitialized;
  }
  constructor(rundotGameApi) {
    _defineProperty(this, "ads", void 0);
    _defineProperty(this, "analytics", void 0);
    _defineProperty(this, "deviceCache", void 0);
    _defineProperty(this, "appStorage", void 0);
    _defineProperty(this, "ownerStorage", void 0);
    _defineProperty(this, "sharedStorage", void 0);
    _defineProperty(this, "avatar3d", void 0);
    _defineProperty(this, "navigation", void 0);
    _defineProperty(this, "notifications", void 0);
    _defineProperty(this, "popups", void 0);
    _defineProperty(this, "profile", void 0);
    _defineProperty(this, "system", void 0);
    _defineProperty(this, "cdn", void 0);
    _defineProperty(this, "time", void 0);
    _defineProperty(this, "ai", void 0);
    _defineProperty(this, "textGen", void 0);
    _defineProperty(this, "haptics", void 0);
    _defineProperty(this, "gamepad", void 0);
    _defineProperty(this, "features", void 0);
    _defineProperty(this, "liveops", void 0);
    _defineProperty(this, "lifecycle", void 0);
    _defineProperty(this, "simulation", void 0);
    _defineProperty(this, "logging", void 0);
    _defineProperty(this, "iap", void 0);
    _defineProperty(this, "credits", void 0);
    _defineProperty(this, "leaderboard", void 0);
    _defineProperty(this, "teamLeaderboard", void 0);
    _defineProperty(this, "ugc", void 0);
    _defineProperty(this, "preloader", void 0);
    _defineProperty(this, "social", void 0);
    _defineProperty(this, "imageGen", void 0);
    _defineProperty(this, "audioGen", void 0);
    _defineProperty(this, "videoGen", void 0);
    _defineProperty(this, "files", void 0);
    _defineProperty(this, "clips", void 0);
    _defineProperty(this, "spriteGen", void 0);
    _defineProperty(this, "threeDGen", void 0);
    _defineProperty(this, "entitlements", void 0);
    _defineProperty(this, "currency", void 0);
    _defineProperty(this, "rewards", void 0);
    _defineProperty(this, "choices", void 0);
    _defineProperty(this, "stats", void 0);
    _defineProperty(this, "collectibles", void 0);
    _defineProperty(this, "shop", void 0);
    _defineProperty(this, "subscriptions", void 0);
    _defineProperty(this, "accessGate", void 0);
    _defineProperty(this, "multiplayer", void 0);
    _defineProperty(this, "video", void 0);
    _defineProperty(this, "activity", void 0);
    _defineProperty(this, "app", void 0);
    _defineProperty(this, "attribution", void 0);
    _defineProperty(this, "assetLibrary", void 0);
    _defineProperty(this, "playable", void 0);
    _defineProperty(this, "context", void 0);
    _defineProperty(this, "instanceId", "mock");
    _defineProperty(this, "state", 0);
    _defineProperty(this, "rundotGameApi", void 0);
    _defineProperty(this, "_isInitialized", false);
    _defineProperty(this, "_overlay", void 0);
    _defineProperty(this, "_mockLifecyclesApi", void 0);
    _defineProperty(this, "_mockAdsApi", void 0);
    this.rundotGameApi = rundotGameApi;
    this._overlay = this.createOverlay();
    this._mockAdsApi = new MockAdsApi(this._overlay);
    this._mockLifecyclesApi = new MockLifecycleApi();
    this.ads = this._mockAdsApi;
    this.analytics = new MockAnalyticsApi();
    const appUrl = typeof window !== "undefined" ? window.location.href : "";
    this.deviceCache = createMockStorageApi("deviceCache", appUrl);
    this.appStorage = createMockStorageApi("appStorage", appUrl);
    this.ownerStorage = createMockStorageApi("ownerStorage", appUrl);
    this.sharedStorage = {
      open: ({ appId, namespace }) => {
        if (appId === "") throw new Error("sharedStorage.open: appId must be a non-empty string or omitted");
        return createMockStorageApi("appStorage", `mock#shared/${appId !== null && appId !== void 0 ? appId : "mock-app"}/${namespace}`);
      },
      read: ({ appId }) => {
        if (appId === "") throw new Error("sharedStorage.read: appId must be a non-empty string or omitted");
        return {
          listSources: async () => [],
          getAllFromSource: async () => ({}),
          get: async () => null,
          getAllForKey: async () => []
        };
      }
    };
    this.simulation = createUnavailableSimulationApi();
    this.leaderboard = new MockLeaderboardApi();
    this.teamLeaderboard = new MockTeamLeaderboardApi();
    this.ugc = new MockUgcApi();
    this.avatar3d = new MockAvatarApi(rundotGameApi);
    this.navigation = new MockNavigationApi(rundotGameApi);
    this.notifications = new MockNotificationsApi(rundotGameApi);
    this.popups = new MockPopupsApi(this._overlay);
    this.profile = new MockProfileApi(rundotGameApi);
    const deviceApi = new MockDeviceApi(rundotGameApi);
    const environmentApi = new MockEnvironmentApi(rundotGameApi);
    this.system = new MockSystemApi(deviceApi, environmentApi, rundotGameApi);
    this.cdn = new MockCdnApi(rundotGameApi);
    this.time = new MockTimeApi(rundotGameApi);
    this.ai = new MockAiApi();
    this.textGen = this.ai;
    this.haptics = new MockHapticsApi(rundotGameApi);
    this.gamepad = new MockGamepadApi();
    this.features = new MockFeaturesApi();
    this.liveops = new MockLiveOpsApi(() => {
      var _rundotGameApi$_mock;
      return (_rundotGameApi$_mock = rundotGameApi._mock) === null || _rundotGameApi$_mock === void 0 || (_rundotGameApi$_mock = _rundotGameApi$_mock.liveops) === null || _rundotGameApi$_mock === void 0 ? void 0 : _rundotGameApi$_mock.client;
    }, {
      getUnitId: () => {
        var _rundotGameApi$_profi;
        return (_rundotGameApi$_profi = rundotGameApi._profileData) === null || _rundotGameApi$_profi === void 0 ? void 0 : _rundotGameApi$_profi.id;
      },
      onExposure: (assignment, configVersion) => {
        this.analytics.recordCustomEvent("liveops_experiment_exposure", {
          experiment_id: assignment.experimentId,
          variant_id: assignment.variantId,
          variant_weight: assignment.variantWeight,
          total_weight: assignment.totalWeight,
          config_version: configVersion
        }).catch(() => {
        });
      }
    });
    this.lifecycle = this._mockLifecyclesApi;
    this.logging = new MockLoggingApi();
    this.iap = new MockIapApi();
    this.credits = new MockCreditsApi();
    this.social = new MockSocialApi();
    this.imageGen = new MockImageGenApi();
    this.audioGen = new MockAudioGenApi();
    this.videoGen = new MockVideoGenApi();
    this.files = new MockFilesApi();
    this.clips = new MockClipsApi();
    this.spriteGen = new MockSpriteGenApi();
    this.threeDGen = new MockThreeDGenApi();
    const economy = new MockEconomyState(() => {
      var _rundotGameApi$_mock2;
      return (_rundotGameApi$_mock2 = rundotGameApi._mock) === null || _rundotGameApi$_mock2 === void 0 ? void 0 : _rundotGameApi$_mock2.currencies;
    });
    this.entitlements = new MockEntitlementApi(economy);
    this.currency = new MockCurrencyApi(economy);
    this.rewards = new MockRewardsApi(economy, { getRewards: () => {
      var _rundotGameApi$_mock3;
      return (_rundotGameApi$_mock3 = rundotGameApi._mock) === null || _rundotGameApi$_mock3 === void 0 ? void 0 : _rundotGameApi$_mock3.rewards;
    } });
    this.choices = new MockChoicesApi();
    this.stats = new MockStatsApi();
    this.collectibles = new MockCollectiblesApi();
    this.shop = new MockShopApi(economy);
    this.subscriptions = new MockSubsApi();
    this.video = new MockVideoApi();
    this.activity = new MockActivityApi();
    this.app = new MockAppApi(rundotGameApi);
    this.attribution = new MockAttributionApi();
    this.assetLibrary = new MockAssetLibraryApi(rundotGameApi);
    this.playable = new MockPlayableApi(rundotGameApi);
    this.preloader = new MockPreloaderApi();
    rundotGameApi.isMock = () => true;
    this.rundotGameApi.sharedAssets = this.assetLibrary;
    this.accessGate = new MockAccessGateApi(rundotGameApi);
    this.multiplayer = createLocalMultiplayerApi({ getProfile: () => rundotGameApi.getProfile() });
    applyAccessGates(this);
  }
  initialize(options) {
    var _this$rundotGameApi$_, _this$rundotGameApi$_2;
    this._isInitialized = true;
    this.rundotGameApi._profileData = this.profile.getCurrentProfile();
    this.rundotGameApi._deviceData = this.system.getDevice();
    this.rundotGameApi._environmentData = this.system.getEnvironment();
    this.rundotGameApi._localeData = ((_this$rundotGameApi$_ = this.rundotGameApi._mock) === null || _this$rundotGameApi$_ === void 0 ? void 0 : _this$rundotGameApi$_.locale) || "en-US";
    this.rundotGameApi._languageCodeData = ((_this$rundotGameApi$_2 = this.rundotGameApi._mock) === null || _this$rundotGameApi$_2 === void 0 ? void 0 : _this$rundotGameApi$_2.languageCode) || "en";
    applySafeAreaUpdate(this.rundotGameApi, this.rundotGameApi._safeAreaData || {
      top: 0,
      right: 0,
      bottom: 0,
      left: 0
    });
    if (typeof window !== "undefined") window.addEventListener("resize", () => {
      const newDevice = this.system.getDevice();
      this.rundotGameApi._deviceData = newDevice;
      this._mockLifecyclesApi.triggerDeviceChanged(newDevice);
    });
    this.context = {
      initializeAsleep: false,
      safeArea: this.rundotGameApi._safeAreaData,
      launchParams: (options === null || options === void 0 ? void 0 : options.launchParams) || { "MOCK_LAUNCH_PARAMS_KEY": "MOCK_LAUNCH_PARAMS_VALUE" },
      shareParams: (options === null || options === void 0 ? void 0 : options.shareParams) || { "MOCK_SHARE_PARAMS_KEY": "MOCK_SHARE_PARAMS_VALUE" },
      notificationParams: {},
      shareLinkId: (options === null || options === void 0 ? void 0 : options.shareParams) ? "mock-share-id" : void 0
    };
    return Promise.resolve(this.context);
  }
  onNotificationParamsUpdate(_callback) {
    return () => {
    };
  }
  createOverlay() {
    const overlayContainer = document.createElement("div");
    overlayContainer.id = "rundot-game-mock-overlay";
    overlayContainer.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 10000;
    `;
    document.body.appendChild(overlayContainer);
    const adOverlay = this.setupAdOverlay();
    return {
      container: overlayContainer,
      elements: {},
      appVisibilityState: "visible",
      actionSheetOverlay: this.setupActionSheetOverlay(),
      adOverlay,
      showAdOverlay: (adType) => {
        return this.showAdOverlay(adType);
      },
      showActionSheet: (items, options) => {
        return this.showActionSheetOverlay(items, options);
      }
    };
  }
  tryAwake() {
    if (this.state === 2) {
      this.triggerLifecycleEvent("AWAKE");
      this.state = 1;
    }
  }
  trySleep() {
    if (this.state === 1) {
      this.triggerLifecycleEvent("SLEEP");
      this.state = 2;
    }
  }
  tryPlay() {
    if (this.state === 3) {
      this.triggerLifecycleEvent("AWAKE");
      this.state = 1;
      this.triggerLifecycleEvent("RESUME");
      this.state = 0;
    }
  }
  tryQuit() {
    if (this.state === 0) {
      this.triggerLifecycleEvent("PAUSE");
      this.state = 1;
    }
    if (this.state === 1) {
      this.triggerLifecycleEvent("SLEEP");
      this.state = 2;
    }
    if (this.state === 2) {
      this.triggerLifecycleEvent("QUIT");
      this.state = 3;
    }
  }
  tryResume() {
    if (this.state === 1) {
      this.triggerLifecycleEvent("RESUME");
      this.state = 0;
    }
  }
  async showAdOverlay(type) {
    return new Promise((resolve, reject2) => {
      const overlay = this._overlay;
      const adOverlay = overlay.adOverlay;
      overlay.adOverlay.innerHTML = "";
      const heading = document.createElement("h1");
      heading.style.cssText = `
        font-size: 24px;
        margin-bottom: 20px;
        text-align: center;
      `;
      heading.innerText = type === "interstitial" ? "INTERSTITIAL AD" : "REWARDED VIDEO AD";
      overlay.adOverlay.appendChild(heading);
      const content = document.createElement("div");
      content.style.cssText = `
        width: 300px;
        height: 250px;
        background-color: #1e40af;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-bottom: 20px;
        border-radius: 8px;
      `;
      content.innerText = "Mock Ad Content";
      adOverlay.appendChild(content);
      const timer = document.createElement("p");
      timer.style.cssText = `
        margin-bottom: 20px;
        font-size: 16px;
      `;
      timer.innerText = "Normally ads would have a timer...";
      adOverlay.appendChild(timer);
      const okButton = document.createElement("button");
      okButton.style.cssText = `
        padding: 10px 40px;
        background-color: #2563eb;
        color: white;
        border: none;
        border-radius: 4px;
        font-size: 16px;
        cursor: pointer;
      `;
      okButton.innerText = "Close Ad";
      adOverlay.appendChild(okButton);
      adOverlay.style.display = "flex";
      okButton.onclick = () => {
        this.hideAdOverlay();
        resolve(true);
      };
    });
  }
  hideAdOverlay() {
    const overlay = this._overlay;
    if (overlay.adOverlay) overlay.adOverlay.style.display = "none";
  }
  setupActionSheetOverlay() {
    const actionSheetOverlay = document.createElement("div");
    actionSheetOverlay.id = "rundot-game-action-sheet-overlay";
    actionSheetOverlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10600;
        font-family: sans-serif;
        display: none;
      `;
    document.body.appendChild(actionSheetOverlay);
    return actionSheetOverlay;
  }
  createOverlayButton(id, text, position, onClick, background, color) {
    const button = document.createElement("button");
    button.id = `rundot-game-mock-${id}-button`;
    button.innerText = text;
    button.style.cssText = `
      position: absolute;
      left: ${position.x}px;
      top: ${position.y}px;
      width: ${position.width}px;
      min-width: ${position.width}px;
      height: ${position.height}px;
      background: ${background};
      color: ${color};
      border: none;
      border-radius: 8px;
      font-family: sans-serif;
      font-weight: bold;
      font-size: ${Math.min(position.width, position.height) / 3}px;
      cursor: pointer;
      pointer-events: auto;
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0.9;
      transition: opacity 0.2s;
    `;
    button.addEventListener("click", onClick);
    button.addEventListener("mouseover", () => {
      button.style.opacity = "1";
    });
    button.addEventListener("mouseout", () => {
      button.style.opacity = "0.9";
    });
    return button;
  }
  triggerLifecycleEvent(name) {
    if (name == "PAUSE") this._mockLifecyclesApi.triggerPauseCallbacks();
    else if (name == "RESUME") this._mockLifecyclesApi.triggerResumeCallbacks();
    else if (name == "QUIT") this._mockLifecyclesApi.triggerQuitCallbacks();
    else if (name == "AWAKE") this._mockLifecyclesApi.triggerAwakeCallbacks();
    else if (name == "SLEEP") this._mockLifecyclesApi.triggerSleepCallbacks();
  }
  setupAdOverlay() {
    const adOverlay = document.createElement("div");
    adOverlay.id = "rundot-game-ad-overlay";
    adOverlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(37, 99, 235, 0.9);
        color: white;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        z-index: 10500;
        font-family: sans-serif;
        display: none;
      `;
    document.body.appendChild(adOverlay);
    return adOverlay;
  }
  showActionSheetOverlay(items, options) {
    return new Promise((resolve, reject2) => {
      const overlay = this._overlay;
      overlay.actionSheetOverlay.innerHTML = "";
      overlay.actionSheetOverlay.style.display = "flex";
      const actionSheet = document.createElement("div");
      actionSheet.className = "rundot-game-action-sheet";
      actionSheet.style.cssText = `
        background-color: white;
        border-radius: 8px;
        width: 80%;
        max-width: 400px;
        max-height: 80%;
        display: flex;
        flex-direction: column;
        overflow: hidden;
        color: black;
      `;
      if (options === null || options === void 0 ? void 0 : options.title) {
        const titleContainer = document.createElement("div");
        titleContainer.style.cssText = `
          padding: 16px;
          border-bottom: 1px solid #eaeaea;
          font-weight: bold;
          font-size: 18px;
          text-align: center;
          color: black;
        `;
        titleContainer.innerText = options.title;
        actionSheet.appendChild(titleContainer);
      }
      if (options === null || options === void 0 ? void 0 : options.message) {
        const messageContainer = document.createElement("div");
        messageContainer.style.cssText = `
          padding: 8px 16px;
          color: #666;
          font-size: 14px;
          text-align: center;
        `;
        messageContainer.innerText = options.message;
        actionSheet.appendChild(messageContainer);
      }
      const optionsContainer = document.createElement("div");
      optionsContainer.style.cssText = `
        overflow-y: auto;
        max-height: 300px;
      `;
      items.forEach((item, index) => {
        const optionItem = document.createElement("div");
        optionItem.style.cssText = `
          padding: 12px 16px;
          border-bottom: 1px solid #eaeaea;
          cursor: pointer;
          display: flex;
          align-items: center;
          transition: background-color 0.2s;
          color: black;
        `;
        optionItem.addEventListener("mouseover", () => {
          optionItem.style.backgroundColor = "#f5f5f5";
        });
        optionItem.addEventListener("mouseout", () => {
          optionItem.style.backgroundColor = "white";
        });
        if (item.icon) {
          const iconSpan = document.createElement("span");
          iconSpan.style.cssText = `
          margin-right: 12px;
          font-size: 16px;
        `;
          iconSpan.innerText = item.icon;
          optionItem.appendChild(iconSpan);
        }
        const labelSpan = document.createElement("span");
        labelSpan.style.cssText = `
        color: black;
      `;
        labelSpan.innerText = item.label;
        optionItem.appendChild(labelSpan);
        optionItem.addEventListener("click", () => {
          this.hideActionSheetOverlay();
          resolve(item.id !== void 0 ? item.id : index);
        });
        optionsContainer.appendChild(optionItem);
      });
      actionSheet.appendChild(optionsContainer);
      if (!(options === null || options === void 0 ? void 0 : options.disableCancel)) {
        const cancelButton = document.createElement("div");
        cancelButton.style.cssText = `
        padding: 14px 16px;
        text-align: center;
        font-weight: bold;
        cursor: pointer;
        color: #3b82f6;
        border-top: 1px solid #eaeaea;
      `;
        cancelButton.innerText = (options === null || options === void 0 ? void 0 : options.cancelButtonText) || "Cancel";
        cancelButton.addEventListener("click", () => {
          this.hideActionSheetOverlay();
          resolve(null);
        });
        actionSheet.appendChild(cancelButton);
      }
      if (!(options === null || options === void 0 ? void 0 : options.disableCancel)) {
        const closeButton = document.createElement("div");
        closeButton.style.cssText = `
          position: absolute;
          top: 8px;
          right: 8px;
          width: 24px;
          height: 24px;
          border-radius: 12px;
          background-color: rgba(0,0,0,0.1);
          color: #666;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          font-size: 14px;
        `;
        closeButton.innerText = "\u2715";
        closeButton.addEventListener("click", () => {
          this.hideActionSheetOverlay();
          resolve(null);
        });
        actionSheet.appendChild(closeButton);
        overlay.actionSheetOverlay.appendChild(actionSheet);
      }
    });
  }
  hideActionSheetOverlay() {
    const overlay = this._overlay;
    if (overlay.actionSheetOverlay) overlay.actionSheetOverlay.style.display = "none";
  }
};
function attachRpcSuspensionMonitor(rpcClient, lifecycle, win, doc) {
  const targetWin = win !== null && win !== void 0 ? win : typeof window !== "undefined" ? window : void 0;
  const targetDoc = doc !== null && doc !== void 0 ? doc : typeof document !== "undefined" ? document : void 0;
  let disposed = false;
  let documentHidden = targetDoc ? targetDoc.visibilityState !== "visible" : false;
  let hostSleeping = false;
  let hostPaused = false;
  const sync = () => {
    if (disposed) return;
    rpcClient.setSuspended(documentHidden || hostSleeping || hostPaused);
  };
  const onVisibilityChange = () => {
    documentHidden = targetDoc ? targetDoc.visibilityState !== "visible" : false;
    sync();
  };
  const onFreeze = () => {
    documentHidden = true;
    sync();
  };
  const onDocumentResume = () => {
    documentHidden = targetDoc ? targetDoc.visibilityState !== "visible" : false;
    sync();
  };
  const onPageHide = () => {
    documentHidden = true;
    sync();
  };
  const onPageShow = () => {
    documentHidden = targetDoc ? targetDoc.visibilityState !== "visible" : false;
    sync();
  };
  const onPointerDown = (event) => {
    if (!event.isTrusted) return;
    if ((documentHidden || hostSleeping || hostPaused) && (!targetDoc || targetDoc.visibilityState === "visible")) {
      documentHidden = false;
      hostSleeping = false;
      hostPaused = false;
      sync();
    }
  };
  if (targetDoc) {
    targetDoc.addEventListener("visibilitychange", onVisibilityChange);
    targetDoc.addEventListener("freeze", onFreeze);
    targetDoc.addEventListener("resume", onDocumentResume);
  }
  if (targetWin) {
    targetWin.addEventListener("pagehide", onPageHide);
    targetWin.addEventListener("pageshow", onPageShow);
    targetWin.addEventListener("pointerdown", onPointerDown, {
      capture: true,
      passive: true
    });
  }
  const sleepSub = lifecycle.onSleep(() => {
    hostSleeping = true;
    sync();
  });
  const awakeSub = lifecycle.onAwake(() => {
    hostSleeping = false;
    if (targetDoc && targetDoc.visibilityState === "visible") documentHidden = false;
    sync();
  });
  const pauseSub = lifecycle.onPause(() => {
    hostPaused = true;
    sync();
  });
  const resumeSub = lifecycle.onResume(() => {
    hostPaused = false;
    hostSleeping = false;
    if (targetDoc && targetDoc.visibilityState === "visible") documentHidden = false;
    sync();
  });
  const dispose = () => {
    if (disposed) return;
    disposed = true;
    if (targetDoc) {
      targetDoc.removeEventListener("visibilitychange", onVisibilityChange);
      targetDoc.removeEventListener("freeze", onFreeze);
      targetDoc.removeEventListener("resume", onDocumentResume);
    }
    if (targetWin) {
      targetWin.removeEventListener("pagehide", onPageHide);
      targetWin.removeEventListener("pageshow", onPageShow);
      targetWin.removeEventListener("pointerdown", onPointerDown, true);
    }
    sleepSub.unsubscribe();
    awakeSub.unsubscribe();
    pauseSub.unsubscribe();
    resumeSub.unsubscribe();
    quitSub.unsubscribe();
    rpcClient.setSuspended(false);
  };
  const quitSub = lifecycle.onQuit(dispose);
  sync();
  return { unsubscribe: dispose };
}
var NOOP_SUBSCRIPTION = { unsubscribe: () => {
} };
function attachBrowserLifecycleResumeRecovery(lifecycle, win = typeof window === "undefined" ? void 0 : window, doc = typeof document === "undefined" ? void 0 : document) {
  if (!win || !doc) return NOOP_SUBSCRIPTION;
  if (!(typeof win.ReactNativeWebView !== "undefined") && win.parent === win) return NOOP_SUBSCRIPTION;
  let disposed = false;
  let quitSubscription = null;
  const isVisible = () => !disposed && doc.visibilityState === "visible";
  const onForeground = () => {
    if (isVisible()) lifecycle.scheduleResumeRecovery(isVisible, {
      cause: "foreground",
      at: Date.now()
    });
  };
  const onVisibilityChange = () => {
    if (isVisible()) lifecycle.scheduleResumeRecovery(isVisible, {
      cause: "foreground",
      at: Date.now()
    });
    else lifecycle.cancelResumeRecovery();
  };
  const onPointerDown = (event) => {
    var _win$performance;
    if (!isVisible()) return;
    const perf = (_win$performance = win.performance) !== null && _win$performance !== void 0 ? _win$performance : typeof performance !== "undefined" ? performance : void 0;
    const timeOrigin = perf === null || perf === void 0 ? void 0 : perf.timeOrigin;
    const timeStamp = event.timeStamp;
    const at = Number.isFinite(timeOrigin) && Number.isFinite(timeStamp) ? timeOrigin + timeStamp : Date.now();
    lifecycle.scheduleResumeRecovery(isVisible, {
      cause: "pointer",
      at
    });
  };
  const onBackground = () => {
    lifecycle.cancelResumeRecovery();
  };
  const dispose = () => {
    if (disposed) return;
    disposed = true;
    lifecycle.cancelResumeRecovery();
    doc.removeEventListener("visibilitychange", onVisibilityChange);
    doc.removeEventListener("resume", onForeground);
    doc.removeEventListener("pointerdown", onPointerDown, { capture: true });
    win.removeEventListener("pageshow", onForeground);
    win.removeEventListener("pointerdown", onPointerDown, { capture: true });
    win.removeEventListener("pagehide", onBackground);
    quitSubscription === null || quitSubscription === void 0 || quitSubscription.unsubscribe();
    quitSubscription = null;
  };
  doc.addEventListener("visibilitychange", onVisibilityChange);
  doc.addEventListener("resume", onForeground);
  doc.addEventListener("pointerdown", onPointerDown, { capture: true });
  win.addEventListener("pageshow", onForeground);
  win.addEventListener("pointerdown", onPointerDown, { capture: true });
  win.addEventListener("pagehide", onBackground);
  quitSubscription = lifecycle.onQuit(dispose);
  return { unsubscribe: dispose };
}
function buildInitSdkArgs() {
  return { sdkVersion: SDK_VERSION };
}
var INSTALLED_FLAG = "__rundotRuntimeErrorReporting";
var REPORTED_ERRORS_KEY = /* @__PURE__ */ Symbol.for("rundot.reportedRuntimeErrors.v1");
var REPORTED_FINGERPRINTS_KEY = /* @__PURE__ */ Symbol.for("rundot.reportedRuntimeErrorFingerprints.v1");
function reportedRuntimeErrors() {
  const host = globalThis;
  const existing = host[REPORTED_ERRORS_KEY];
  if (existing instanceof WeakSet) return existing;
  const registry = /* @__PURE__ */ new WeakSet();
  try {
    Object.defineProperty(host, REPORTED_ERRORS_KEY, {
      configurable: true,
      value: registry
    });
  } catch {
    try {
      host[REPORTED_ERRORS_KEY] = registry;
    } catch {
    }
  }
  return registry;
}
function isClaimable(value) {
  return typeof value === "object" && value !== null || typeof value === "function";
}
function reportedRuntimeErrorFingerprints() {
  const host = globalThis;
  const existing = host[REPORTED_FINGERPRINTS_KEY];
  if (existing instanceof Map) return existing;
  const registry = /* @__PURE__ */ new Map();
  try {
    Object.defineProperty(host, REPORTED_FINGERPRINTS_KEY, {
      configurable: true,
      value: registry
    });
  } catch {
    try {
      host[REPORTED_FINGERPRINTS_KEY] = registry;
    } catch {
    }
  }
  return registry;
}
function bridgeFingerprint(message, stack) {
  return `${message}|${firstStackFrame(stack)}`;
}
function pruneBridgeFingerprints(registry, now) {
  for (const [key, seenAt] of registry) if (now - seenAt >= 6e4) registry.delete(key);
  while (registry.size > 64) {
    const oldest = registry.keys().next().value;
    if (oldest === void 0) break;
    registry.delete(oldest);
  }
}
function hasRecentBridgeFingerprint(fingerprint, now) {
  return bridgeFingerprintClaimedAt(fingerprint, now) !== void 0;
}
function bridgeFingerprintClaimedAt(fingerprint, now) {
  try {
    const registry = reportedRuntimeErrorFingerprints();
    pruneBridgeFingerprints(registry, now);
    return registry.get(fingerprint);
  } catch {
    return;
  }
}
function recordBridgeFingerprint(fingerprint, now) {
  try {
    const registry = reportedRuntimeErrorFingerprints();
    pruneBridgeFingerprints(registry, now);
    registry.set(fingerprint, now);
    pruneBridgeFingerprints(registry, now);
  } catch {
  }
}
function bridgeFingerprintForValue(value) {
  try {
    if (value instanceof Error) return bridgeFingerprint(value.message || String(value), value.stack);
    if (isClaimable(value)) {
      const candidate = value;
      if (typeof candidate.message === "string" && candidate.message.length > 0) return bridgeFingerprint(candidate.message, typeof candidate.stack === "string" ? candidate.stack : void 0);
    }
  } catch {
    return;
  }
}
function claimRuntimeErrorReport(value) {
  if (!isClaimable(value)) return true;
  try {
    const registry = reportedRuntimeErrors();
    if (registry.has(value)) return false;
    const fingerprint = bridgeFingerprintForValue(value);
    const now = Date.now();
    const fingerprintClaimed = fingerprint !== void 0 && hasRecentBridgeFingerprint(fingerprint, now);
    registry.add(value);
    if (fingerprintClaimed) return false;
    if (fingerprint !== void 0) recordBridgeFingerprint(fingerprint, now);
    return true;
  } catch {
    return true;
  }
}
function hasClaimedIdentity(value) {
  if (!isClaimable(value)) return false;
  try {
    return reportedRuntimeErrors().has(value);
  } catch {
    return false;
  }
}
function toByteCount(value) {
  return typeof value === "number" && Number.isFinite(value) && value >= 0 ? value : void 0;
}
function toPosition(value) {
  return typeof value === "number" && Number.isFinite(value) && value >= 0 ? value : void 0;
}
function readMemory() {
  return readMemorySnapshot(globalThis.performance);
}
function readMemorySnapshot(perf) {
  try {
    const mem = perf === null || perf === void 0 ? void 0 : perf.memory;
    if (!mem || typeof mem !== "object") return null;
    const fields = mem;
    const used = toByteCount(fields.usedJSHeapSize);
    const total = toByteCount(fields.totalJSHeapSize);
    const limit = toByteCount(fields.jsHeapSizeLimit);
    if (used === void 0 || total === void 0 || limit === void 0) return null;
    return {
      usedJSHeapSize: used,
      totalJSHeapSize: total,
      jsHeapSizeLimit: limit
    };
  } catch {
    return null;
  }
}
function toReportUrl(href) {
  if (!href) return "";
  try {
    const url = new URL(href);
    return url.origin === "null" ? url.pathname : url.origin + url.pathname;
  } catch {
    return "";
  }
}
function firstStackFrame(stack) {
  if (!stack) return "";
  for (const rawLine of stack.split("\n")) {
    const line = rawLine.trim();
    if (line.startsWith("at ")) return line;
    if (/^(?:[^@:\s][^@:]*)?@[^\s]+:\d+(?::\d+)?$/.test(line)) return line;
  }
  return "";
}
function runtimeErrorFingerprint(context, message, stack, where) {
  const key = [
    context,
    message,
    where.filename || "",
    where.lineno || 0,
    where.colno || 0,
    firstStackFrame(stack)
  ].join("|");
  let hash = 2166136261;
  for (let index = 0; index < key.length; index++) {
    hash ^= key.charCodeAt(index);
    hash = Math.imul(hash, 16777619) >>> 0;
  }
  return {
    key,
    hash: hash.toString(16).padStart(8, "0")
  };
}
function describe(value) {
  if (value instanceof Error) return {
    message: value.message || String(value),
    stack: value.stack
  };
  if (typeof value === "string") return { message: value };
  try {
    var _JSON$stringify;
    return { message: (_JSON$stringify = JSON.stringify(value)) !== null && _JSON$stringify !== void 0 ? _JSON$stringify : String(value) };
  } catch {
    return { message: String(value) };
  }
}
function installRuntimeErrorReporting(send, win = typeof window !== "undefined" ? window : void 0) {
  if (!win || typeof win.addEventListener !== "function") return () => {
  };
  if (win.ReactNativeWebView || win[INSTALLED_FLAG]) return () => {
  };
  win[INSTALLED_FLAG] = true;
  let errorCount = 0;
  const fingerprints = /* @__PURE__ */ new Map();
  const emissionTimes = [];
  const pruneEmissions = (now) => {
    while (emissionTimes.length > 0 && now - emissionTimes[0] >= 6e4) emissionTimes.shift();
  };
  const fingerprintEntry = (key, now) => {
    const existing = fingerprints.get(key);
    if (existing) return existing;
    if (fingerprints.size >= 64) {
      let oldestKey;
      let oldestSeenAt = Number.POSITIVE_INFINITY;
      for (const [candidateKey, candidate] of fingerprints) if (candidate.lastSeenAt < oldestSeenAt) {
        oldestSeenAt = candidate.lastSeenAt;
        oldestKey = candidateKey;
      }
      if (oldestKey !== void 0) fingerprints.delete(oldestKey);
    }
    const entry = {
      firstSeenAt: now,
      lastSeenAt: now,
      suppressedCount: 0
    };
    fingerprints.set(key, entry);
    return entry;
  };
  const report = (value, context, where = {}) => {
    try {
      if (hasClaimedIdentity(value)) return;
      const now = Date.now();
      const { message, stack } = describe(value);
      const bridgeFp = bridgeFingerprint(message, stack);
      const fingerprint = runtimeErrorFingerprint(context, message, stack, where);
      const existingEntry = fingerprints.get(fingerprint.key);
      if ((existingEntry === null || existingEntry === void 0 ? void 0 : existingEntry.lastEmittedAt) !== void 0 && now - existingEntry.lastEmittedAt < 6e4) {
        existingEntry.lastSeenAt = now;
        existingEntry.suppressedCount++;
        return;
      }
      const bridgeClaimedAt = bridgeFingerprintClaimedAt(bridgeFp, now);
      if (bridgeClaimedAt !== void 0) {
        let claimedUnderOtherKey = false;
        for (const [candidateKey, candidate] of fingerprints) if (candidate.bridgeFingerprint === bridgeFp && candidate.lastEmittedAt !== void 0 && now - candidate.lastEmittedAt < 6e4) {
          claimedUnderOtherKey = candidateKey !== fingerprint.key;
          break;
        }
        if (!claimedUnderOtherKey) {
          const claimed = fingerprintEntry(fingerprint.key, now);
          claimed.lastSeenAt = now;
          claimed.lastEmittedAt = bridgeClaimedAt;
          claimed.bridgeFingerprint = bridgeFp;
          claimed.suppressedCount++;
          return;
        }
      }
      const entry = fingerprintEntry(fingerprint.key, now);
      entry.lastSeenAt = now;
      pruneEmissions(now);
      if (emissionTimes.length >= 10) {
        entry.suppressedCount++;
        return;
      }
      const suppressedCount = entry.suppressedCount;
      entry.suppressedCount = 0;
      entry.lastEmittedAt = now;
      entry.bridgeFingerprint = bridgeFp;
      emissionTimes.push(now);
      errorCount++;
      claimRuntimeErrorReport(value);
      recordBridgeFingerprint(bridgeFp, now);
      try {
        var _win$location$href, _win$location;
        send({
          message,
          stack: stack || "No stack trace available",
          errorType: "runtime",
          filename: where.filename || void 0,
          lineno: where.lineno || 0,
          colno: where.colno || 0,
          memory: readMemory(),
          context,
          url: toReportUrl((_win$location$href = (_win$location = win.location) === null || _win$location === void 0 ? void 0 : _win$location.href) !== null && _win$location$href !== void 0 ? _win$location$href : ""),
          errorCount,
          fingerprint: fingerprint.hash,
          suppressedCount,
          timestamp: now
        });
      } catch {
      }
    } catch {
    }
  };
  const onError = (event) => {
    try {
      var _event$error;
      if (!event || event.error == null && !event.message) return;
      report((_event$error = event.error) !== null && _event$error !== void 0 ? _event$error : event.message, "global-error", {
        filename: typeof event.filename === "string" ? event.filename : void 0,
        lineno: toPosition(event.lineno),
        colno: toPosition(event.colno)
      });
    } catch {
    }
  };
  const onRejection = (event) => {
    try {
      report(event === null || event === void 0 ? void 0 : event.reason, "unhandled-rejection");
    } catch {
    }
  };
  win.addEventListener("error", onError);
  win.addEventListener("unhandledrejection", onRejection);
  return () => {
    win.removeEventListener("error", onError);
    win.removeEventListener("unhandledrejection", onRejection);
    win[INSTALLED_FLAG] = false;
  };
}
var RpcSocialApi = class {
  constructor(rpcClient) {
    this.rpcClient = rpcClient;
    _defineProperty(this, "lastSentShareIntent", null);
  }
  async setShareIntentAsync(options) {
    var _options$metadata;
    validateShareIntentParams(options.shareParams);
    validateShareMetadata(options.metadata);
    validateShareTarget(options.target);
    const payload = {
      shareParams: options.shareParams,
      metadata: (_options$metadata = options.metadata) !== null && _options$metadata !== void 0 ? _options$metadata : {},
      slug: options.slug,
      target: options.target
    };
    const snapshot = JSON.stringify(payload);
    if (snapshot === this.lastSentShareIntent) return;
    this.lastSentShareIntent = snapshot;
    try {
      await this.rpcClient.call("H5_SHARE_SET_INTENT", payload);
    } catch (error) {
      if (this.lastSentShareIntent === snapshot) this.lastSentShareIntent = null;
      throw error;
    }
  }
  async clearShareIntentAsync() {
    const previous = this.lastSentShareIntent;
    this.lastSentShareIntent = null;
    try {
      await this.rpcClient.call("H5_SHARE_CLEAR_INTENT", {});
    } catch (error) {
      if (this.lastSentShareIntent === null) this.lastSentShareIntent = previous;
      throw error;
    }
  }
  async shareLinkAsync(options) {
    var _options$metadata2;
    validateShareTarget(options.target);
    const result = await this.rpcClient.call("H5_SHARE_LINK", {
      shareParams: options.shareParams,
      metadata: (_options$metadata2 = options.metadata) !== null && _options$metadata2 !== void 0 ? _options$metadata2 : {},
      slug: options.slug,
      target: options.target
    });
    return {
      shareUrl: result.shareUrl,
      shareLinkId: result.shareLinkId
    };
  }
  async createQRCodeAsync(options) {
    var _options$metadata3, _options$qrOptions;
    validateShareTarget(options.target);
    const result = await this.rpcClient.call("H5_CREATE_SHARE_QRCODE", {
      shareParams: options.shareParams,
      metadata: (_options$metadata3 = options.metadata) !== null && _options$metadata3 !== void 0 ? _options$metadata3 : {},
      qrOptions: (_options$qrOptions = options.qrOptions) !== null && _options$qrOptions !== void 0 ? _options$qrOptions : {},
      slug: options.slug,
      target: options.target
    });
    return {
      shareUrl: result.shareUrl,
      qrCode: result.qrCode,
      shareLinkId: result.shareLinkId
    };
  }
  async addShareClickDataAsync(options) {
    await this.rpcClient.call("H5_SHARE_ADD_CLICK_DATA", {
      shareLinkId: options.shareLinkId,
      metadata: options.metadata
    });
  }
  async getShareClicksAsync(options) {
    return await this.rpcClient.call("H5_SHARE_GET_CLICKS", { shareLinkId: options.shareLinkId });
  }
  async getMyShareClickDataAsync(options) {
    return await this.rpcClient.call("H5_SHARE_GET_MY_CLICK_DATA", { shareLinkId: options.shareLinkId });
  }
  async shareFileAsync(options) {
    const { data, filename, mimeType, title, text } = options;
    if (!SHARE_FILE_ALLOWED_MIME_TYPES.includes(mimeType)) throw new Error(`unsupported MIME type "${mimeType}". Allowed: ${SHARE_FILE_ALLOWED_MIME_TYPES.join(", ")}`);
    const rawSize = data instanceof Blob ? data.size : data instanceof ArrayBuffer ? data.byteLength : void 0;
    if (rawSize !== void 0 && rawSize > 10485760) throw new Error(`file size (${rawSize} bytes) exceeds max allowed (${SHARE_FILE_MAX_SIZE_BYTES} bytes)`);
    const base64 = await this.toBase64(data);
    if (rawSize === void 0) {
      const len = base64.length;
      const paddingChars = (base64[len - 1] === "=" ? 1 : 0) + (base64[len - 2] === "=" ? 1 : 0);
      const sizeBytes = Math.floor(len * 3 / 4) - paddingChars;
      if (sizeBytes > 10485760) throw new Error(`file size (${sizeBytes} bytes) exceeds max allowed (${SHARE_FILE_MAX_SIZE_BYTES} bytes)`);
    }
    return { cancelled: (await this.rpcClient.call("H5_SHARE_FILE", {
      base64,
      filename,
      mimeType,
      title,
      text
    }, -1)).cancelled };
  }
  async canShareFileAsync() {
    return { supported: (await this.rpcClient.call("H5_CAN_SHARE_FILE", {})).supported };
  }
  async composeSocialPostAsync(options) {
    var _options$text, _options$metadata4;
    const text = stripComposeControlChars((_options$text = options.text) !== null && _options$text !== void 0 ? _options$text : "");
    const title = options.title === void 0 ? void 0 : stripComposeControlChars(options.title);
    validateComposePost({
      text,
      title,
      subreddit: options.subreddit
    });
    let media;
    if (options.media) {
      validateShareFile(options.media);
      media = {
        base64: await this.toBase64(options.media.data),
        filename: options.media.filename,
        mimeType: options.media.mimeType
      };
    }
    const result = await this.rpcClient.call("H5_SHARE_COMPOSE_POST", {
      text,
      title,
      subreddit: options.subreddit,
      platform: options.platform,
      shareParams: options.shareParams,
      metadata: (_options$metadata4 = options.metadata) !== null && _options$metadata4 !== void 0 ? _options$metadata4 : {},
      media
    }, -1);
    return {
      completed: result.completed,
      destination: result.destination
    };
  }
  async openXFollowMeLinkAsync() {
    return this.openFollowMeLink("x");
  }
  async openInstagramFollowMeLinkAsync() {
    return this.openFollowMeLink("instagram");
  }
  async openTikTokFollowMeLinkAsync() {
    return this.openFollowMeLink("tiktok");
  }
  async openDiscordFollowMeLinkAsync() {
    return this.openFollowMeLink("discord");
  }
  async getConfiguredFollowMePlatformsAsync() {
    return (await this.rpcClient.call("H5_SHARE_GET_FOLLOW_ME_PLATFORMS", {})).platforms;
  }
  async openFollowMeLink(platform) {
    const result = await this.rpcClient.call("H5_SHARE_OPEN_FOLLOW_ME", { platform }, -1);
    return {
      completed: result.completed,
      reason: result.reason
    };
  }
  async toBase64(data) {
    if (typeof data === "string") return data;
    const blob = data instanceof Blob ? data : new Blob([data]);
    return new Promise((resolve, reject2) => {
      const reader = new FileReader();
      reader.onload = () => {
        const dataUrl = reader.result;
        const commaIdx = dataUrl.indexOf(",");
        resolve(commaIdx >= 0 ? dataUrl.slice(commaIdx + 1) : dataUrl);
      };
      reader.onerror = () => reject2(reader.error);
      reader.readAsDataURL(blob);
    });
  }
};
var RpcCaptureConsent = class {
  constructor(rpcClient) {
    this.rpcClient = rpcClient;
  }
  get() {
    return this.rpcClient.call("H5_CLIPS_GET_CAPTURE_CONSENT");
  }
  request(opts) {
    return this.rpcClient.call("H5_CLIPS_REQUEST_CAPTURE_CONSENT", opts, -1);
  }
  set(status) {
    return this.rpcClient.call("H5_CLIPS_SET_CAPTURE_CONSENT", { status });
  }
};
var GATED_IAP_METHODS = {
  getHardCurrencyBalance: "ungated",
  spendCurrency: "purchases",
  openStore: "purchases",
  getCurrencyIcon: "ungated",
  getSubscriptions: "ungated",
  purchaseSubscription: "subscriptions",
  isUserSubscribed: "ungated",
  hasUserMadePurchase: "ungated",
  listDirectPurchaseSkus: "ungated"
};
var GATED_SHOP_METHODS = {
  getCatalog: "ungated",
  getItemDetail: "ungated",
  purchase: "purchases",
  purchaseCollectionItem: "purchases",
  getOrder: "ungated",
  getOrderHistory: "ungated",
  requestRefund: "ungated"
};
var GATED_ADS_METHODS = {
  isRewardedAdReadyAsync: "ads",
  showRewardedAdAsync: "ads",
  isInterstitialAdReadyAsync: "ads",
  showInterstitialAd: "ads"
};
var GATED_SUBS_METHODS = {
  getOffer: "ungated",
  getStatus: "ungated",
  onStatusChange: "ungated",
  subscribe: "subscriptions",
  openManage: "ungated"
};
var capabilityDisabled = () => new RundotApiError("CAPABILITY_DISABLED", "This capability is disabled on this platform.");
var IAP_DISABLED_OUTCOMES = {
  spendCurrency: async () => ({
    success: false,
    error: "CAPABILITY_DISABLED"
  }),
  openStore: async () => {
    throw capabilityDisabled();
  },
  purchaseSubscription: async () => ({
    success: false,
    error: "CAPABILITY_DISABLED"
  })
};
var SHOP_DISABLED_OUTCOMES = {
  purchase: async () => {
    throw capabilityDisabled();
  },
  purchaseCollectionItem: async () => {
    throw capabilityDisabled();
  }
};
var ADS_DISABLED_OUTCOMES = {
  isRewardedAdReadyAsync: async () => false,
  showRewardedAdAsync: async () => false,
  isInterstitialAdReadyAsync: async () => false,
  showInterstitialAd: async () => false
};
var SUBS_DISABLED_OUTCOMES = { subscribe: async () => {
  throw capabilityDisabled();
} };
function assertOutcomes(table, outcomes, api2) {
  for (const [method, capability] of Object.entries(table)) if (capability !== "ungated" && !outcomes[method]) throw new Error(`[capability-gate] ${api2}.${method} is gated but has no disabled outcome`);
}
assertOutcomes(GATED_IAP_METHODS, IAP_DISABLED_OUTCOMES, "iap");
assertOutcomes(GATED_SHOP_METHODS, SHOP_DISABLED_OUTCOMES, "shop");
assertOutcomes(GATED_ADS_METHODS, ADS_DISABLED_OUTCOMES, "ads");
assertOutcomes(GATED_SUBS_METHODS, SUBS_DISABLED_OUTCOMES, "subscriptions");
function isCapabilityDisabled(capability, readCapabilities2) {
  try {
    var _readCapabilities;
    return ((_readCapabilities = readCapabilities2()) === null || _readCapabilities === void 0 ? void 0 : _readCapabilities[capability]) === false;
  } catch {
    return false;
  }
}
function gateApi(api2, table, outcomes, readCapabilities2) {
  return new Proxy(api2, { get(target, prop, receiver) {
    const value = Reflect.get(target, prop, receiver);
    if (typeof value !== "function") return value;
    const capability = typeof prop === "string" ? table[prop] : void 0;
    const outcome = typeof prop === "string" ? outcomes[prop] : void 0;
    if (!capability || capability === "ungated" || !outcome) return value.bind(target);
    return function gated(...args) {
      if (isCapabilityDisabled(capability, readCapabilities2)) return outcome();
      return value.apply(target, args);
    };
  } });
}
function gateCapabilities(apis, readCapabilities2) {
  return {
    ads: gateApi(apis.ads, GATED_ADS_METHODS, ADS_DISABLED_OUTCOMES, readCapabilities2),
    iap: gateApi(apis.iap, GATED_IAP_METHODS, IAP_DISABLED_OUTCOMES, readCapabilities2),
    shop: gateApi(apis.shop, GATED_SHOP_METHODS, SHOP_DISABLED_OUTCOMES, readCapabilities2),
    subscriptions: gateApi(apis.subscriptions, GATED_SUBS_METHODS, SUBS_DISABLED_OUTCOMES, readCapabilities2)
  };
}
var RpcJoinTicketProvider = class {
  constructor(rpcClient) {
    this.rpcClient = rpcClient;
  }
  requestTicket(req, options) {
    return this.rpcClient.call("H5_REQUEST_JOIN_TICKET", req, void 0, options === null || options === void 0 ? void 0 : options.signal);
  }
};
var MAX_REPORTED_RPC_TIMEOUTS = 20;
var RemoteHost = class {
  get isInitialized() {
    return this._isInitialized;
  }
  constructor(rundotGameApi) {
    _defineProperty(this, "ads", void 0);
    _defineProperty(this, "analytics", void 0);
    _defineProperty(this, "deviceCache", void 0);
    _defineProperty(this, "appStorage", void 0);
    _defineProperty(this, "ownerStorage", void 0);
    _defineProperty(this, "sharedStorage", void 0);
    _defineProperty(this, "avatar3d", void 0);
    _defineProperty(this, "navigation", void 0);
    _defineProperty(this, "notifications", void 0);
    _defineProperty(this, "popups", void 0);
    _defineProperty(this, "profile", void 0);
    _defineProperty(this, "system", void 0);
    _defineProperty(this, "cdn", void 0);
    _defineProperty(this, "time", void 0);
    _defineProperty(this, "ai", void 0);
    _defineProperty(this, "textGen", void 0);
    _defineProperty(this, "haptics", void 0);
    _defineProperty(this, "gamepad", void 0);
    _defineProperty(this, "features", void 0);
    _defineProperty(this, "liveops", void 0);
    _defineProperty(this, "lifecycle", void 0);
    _defineProperty(this, "simulation", void 0);
    _defineProperty(this, "logging", void 0);
    _defineProperty(this, "iap", void 0);
    _defineProperty(this, "credits", void 0);
    _defineProperty(this, "leaderboard", void 0);
    _defineProperty(this, "teamLeaderboard", void 0);
    _defineProperty(this, "ugc", void 0);
    _defineProperty(this, "preloader", void 0);
    _defineProperty(this, "social", void 0);
    _defineProperty(this, "imageGen", void 0);
    _defineProperty(this, "audioGen", void 0);
    _defineProperty(this, "videoGen", void 0);
    _defineProperty(this, "files", void 0);
    _defineProperty(this, "clips", void 0);
    _defineProperty(this, "spriteGen", void 0);
    _defineProperty(this, "threeDGen", void 0);
    _defineProperty(this, "entitlements", void 0);
    _defineProperty(this, "currency", void 0);
    _defineProperty(this, "rewards", void 0);
    _defineProperty(this, "choices", void 0);
    _defineProperty(this, "stats", void 0);
    _defineProperty(this, "collectibles", void 0);
    _defineProperty(this, "shop", void 0);
    _defineProperty(this, "subscriptions", void 0);
    _defineProperty(this, "accessGate", void 0);
    _defineProperty(this, "multiplayer", void 0);
    _defineProperty(this, "video", void 0);
    _defineProperty(this, "activity", void 0);
    _defineProperty(this, "app", void 0);
    _defineProperty(this, "attribution", void 0);
    _defineProperty(this, "assetLibrary", void 0);
    _defineProperty(this, "playable", void 0);
    _defineProperty(this, "guestCalls", void 0);
    _defineProperty(this, "context", void 0);
    _defineProperty(this, "instanceId", "unknown");
    _defineProperty(this, "rundotGameApi", void 0);
    _defineProperty(this, "rpcClient", void 0);
    _defineProperty(this, "_isInitialized", false);
    _defineProperty(this, "_roomServerUrl", "");
    _defineProperty(this, "_guestCalls", void 0);
    _defineProperty(this, "lifecycleRecoverySubscription", null);
    _defineProperty(this, "rpcSuspensionSubscription", null);
    this.rundotGameApi = rundotGameApi;
    const rpcClient = new RpcClient();
    this.rpcClient = rpcClient;
    const baseAds = new RpcAdsApi(rpcClient);
    this.analytics = new RpcAnalyticsApi(rpcClient);
    this.deviceCache = new RpcStorageApi(rpcClient, {
      clear: "H5_DEVICE_CACHE_CLEAR",
      getItem: "H5_DEVICE_CACHE_GET_ITEM",
      getKey: "H5_DEVICE_CACHE_KEY",
      length: "H5_DEVICE_CACHE_LENGTH",
      removeItem: "H5_DEVICE_CACHE_REMOVE_ITEM",
      setItem: "H5_DEVICE_CACHE_SET_ITEM"
    });
    this.appStorage = new ValidatingStorageApi(new RpcStorageApi(rpcClient, {
      clear: "H5_APP_STORAGE_CLEAR",
      getItem: "H5_APP_STORAGE_GET_ITEM",
      getKey: "H5_APP_STORAGE_KEY",
      length: "H5_APP_STORAGE_LENGTH",
      removeItem: "H5_APP_STORAGE_REMOVE_ITEM",
      setItem: "H5_APP_STORAGE_SET_ITEM",
      getAllItems: "H5_APP_STORAGE_GET_ALL_ITEMS",
      getAllData: "H5_APP_STORAGE_GET_ALL_DATA",
      setMultipleItems: "H5_APP_STORAGE_SET_MULTIPLE_ITEMS",
      removeMultipleItems: "H5_APP_STORAGE_REMOVE_MULTIPLE_ITEMS",
      compareAndSwap: "H5_APP_STORAGE_COMPARE_AND_SWAP",
      getMultipleItems: "H5_APP_STORAGE_GET_MULTIPLE_ITEMS"
    }));
    this.ownerStorage = new ValidatingStorageApi(new RpcStorageApi(rpcClient, {
      clear: "H5_OWNER_STORAGE_CLEAR",
      getItem: "H5_OWNER_STORAGE_GET_ITEM",
      getKey: "H5_OWNER_STORAGE_KEY",
      length: "H5_OWNER_STORAGE_LENGTH",
      removeItem: "H5_OWNER_STORAGE_REMOVE_ITEM",
      setItem: "H5_OWNER_STORAGE_SET_ITEM",
      getAllItems: "H5_OWNER_STORAGE_GET_ALL_ITEMS",
      getAllData: "H5_OWNER_STORAGE_GET_ALL_DATA",
      setMultipleItems: "H5_OWNER_STORAGE_SET_MULTIPLE_ITEMS",
      removeMultipleItems: "H5_OWNER_STORAGE_REMOVE_MULTIPLE_ITEMS"
    }));
    this.sharedStorage = {
      open: ({ appId, namespace }) => {
        if (appId === "") throw new Error("sharedStorage.open: appId must be a non-empty string or omitted");
        return new ValidatingStorageApi(new DualEmitStorageApi(rpcClient, {
          clear: "H5_SHARED_STORAGE_CLEAR",
          getItem: "H5_SHARED_STORAGE_GET_ITEM",
          getKey: "H5_SHARED_STORAGE_KEY",
          length: "H5_SHARED_STORAGE_LENGTH",
          removeItem: "H5_SHARED_STORAGE_REMOVE_ITEM",
          setItem: "H5_SHARED_STORAGE_SET_ITEM",
          getAllItems: "H5_SHARED_STORAGE_GET_ALL_ITEMS",
          getAllData: "H5_SHARED_STORAGE_GET_ALL_DATA",
          setMultipleItems: "H5_SHARED_STORAGE_SET_MULTIPLE_ITEMS",
          removeMultipleItems: "H5_SHARED_STORAGE_REMOVE_MULTIPLE_ITEMS"
        }, {
          targetAppId: appId,
          namespace
        }, {
          clear: "H5_GLOBAL_STORAGE_CLEAR",
          getItem: "H5_GLOBAL_STORAGE_GET_ITEM",
          getKey: "H5_GLOBAL_STORAGE_KEY",
          length: "H5_GLOBAL_STORAGE_LENGTH",
          removeItem: "H5_GLOBAL_STORAGE_REMOVE_ITEM",
          setItem: "H5_GLOBAL_STORAGE_SET_ITEM",
          getAllItems: "H5_GLOBAL_STORAGE_GET_ALL_ITEMS",
          setMultipleItems: "H5_GLOBAL_STORAGE_SET_MULTIPLE_ITEMS",
          removeMultipleItems: "H5_GLOBAL_STORAGE_REMOVE_MULTIPLE_ITEMS"
        }));
      },
      read: ({ appId, namespace }) => {
        if (appId === "") throw new Error("sharedStorage.read: appId must be a non-empty string or omitted");
        return new RpcInboundStorageApi(rpcClient, {
          listSources: "H5_SHARED_STORAGE_INBOUND_LIST_SOURCES",
          get: "H5_SHARED_STORAGE_INBOUND_GET",
          getAllFromSource: "H5_SHARED_STORAGE_INBOUND_GET_ALL_FROM_SOURCE",
          getAllForKey: "H5_SHARED_STORAGE_INBOUND_GET_ALL_FOR_KEY"
        }, {
          targetAppId: appId,
          namespace
        });
      }
    };
    this.avatar3d = new RpcAvatarApi(rpcClient, rundotGameApi);
    this.navigation = new RpcNavigationApi(rpcClient, rundotGameApi);
    this.notifications = new RpcNotificationsApi(rpcClient, { recordDeprecationEvent: (eventName) => {
      this.analytics.recordCustomEvent(eventName, {});
    } });
    this.popups = new RpcPopupsApi(rpcClient);
    this.profile = new HostProfileApi(rundotGameApi);
    const deviceApi = new HostDeviceApi(rundotGameApi);
    const environmentApi = new HostEnvironmentApi(rundotGameApi);
    this.system = new HostSystemApi(deviceApi, environmentApi, rundotGameApi, rpcClient);
    this.cdn = new HostCdnApi(rpcClient);
    this.time = new HostTimeApi(rpcClient, rundotGameApi);
    this.ai = new RpcAiApi(rpcClient);
    this.textGen = this.ai;
    this.haptics = new RpcHapticsApi(rpcClient);
    this.gamepad = new RpcGamepadApi(rpcClient, { autoSubscribe: false });
    this.features = new RpcFeaturesApi(rpcClient);
    this.liveops = new RpcLiveOpsApi(rpcClient, {
      getUnitId: () => {
        var _this$rundotGameApi$_;
        return (_this$rundotGameApi$_ = this.rundotGameApi._profileData) === null || _this$rundotGameApi$_ === void 0 ? void 0 : _this$rundotGameApi$_.id;
      },
      onExposure: (assignment, configVersion) => {
        this.analytics.recordCustomEvent("liveops_experiment_exposure", {
          experiment_id: assignment.experimentId,
          variant_id: assignment.variantId,
          variant_weight: assignment.variantWeight,
          total_weight: assignment.totalWeight,
          config_version: configVersion
        }).catch(() => {
        });
      }
    });
    this.lifecycle = new RpcLifecycleApi(rpcClient);
    this.simulation = new RpcSimulationApi(rpcClient);
    this.logging = new RpcLoggingApi(this, rpcClient);
    const baseIap = new RpcIapApi(rpcClient);
    this.credits = new RpcCreditsApi(rpcClient);
    this.leaderboard = new RpcLeaderboardApi(rpcClient);
    this.teamLeaderboard = new RpcTeamLeaderboardApi(rpcClient);
    this.ugc = new RpcUgcApi(rpcClient);
    this.preloader = new RpcPreloaderApi(rpcClient);
    this.social = new RpcSocialApi(rpcClient);
    this.imageGen = new RpcImageGenApi(rpcClient);
    this.audioGen = new RpcAudioGenApi(rpcClient);
    this.videoGen = new RpcVideoGenApi(rpcClient);
    this.files = new RpcFilesApi(rpcClient);
    this.clips = new ClipsApiImpl({
      files: this.files,
      ugc: this.ugc,
      captureConsent: new RpcCaptureConsent(rpcClient)
    });
    this.spriteGen = new RpcSpriteGenApi(rpcClient);
    this.threeDGen = new RpcThreeDGenApi(rpcClient);
    this.entitlements = new RpcEntitlementApi(rpcClient);
    this.currency = new RpcCurrencyApi(rpcClient, this.entitlements);
    this.rewards = new RpcRewardsApi(rpcClient);
    this.choices = new RpcChoicesApi(rpcClient);
    this.stats = new RpcStatsApi(rpcClient);
    this.collectibles = new RpcCollectiblesApi(rpcClient);
    const baseShop = new RpcShopApi(rpcClient);
    const baseSubscriptions = new RpcSubsApi(rpcClient);
    this.video = new RpcVideoApi(rpcClient);
    this.activity = new RpcActivityApi(rpcClient);
    this.app = new RpcAppApi(rpcClient);
    this.attribution = new RpcAttributionApi(rpcClient);
    this.assetLibrary = new RpcAssetLibraryApi(rpcClient, rundotGameApi);
    this.playable = new RpcPlayableApi(rpcClient, rundotGameApi);
    rundotGameApi.isMock = () => false;
    this.rundotGameApi.sharedAssets = this.assetLibrary;
    this.accessGate = new RpcAccessGateApi(rpcClient, rundotGameApi);
    this.multiplayer = new WsMultiplayerApi({
      serverUrl: () => this._roomServerUrl,
      ticketProvider: new RpcJoinTicketProvider(rpcClient),
      listUserRooms: async (options) => {
        var _options$includeSleep;
        return (await rpcClient.call("H5_LIST_USER_REALTIME_ROOMS", {
          ...options,
          includeSleeping: (_options$includeSleep = options === null || options === void 0 ? void 0 : options.includeSleeping) !== null && _options$includeSleep !== void 0 ? _options$includeSleep : true
        })).rooms;
      },
      listPublicRooms: async (options) => {
        try {
          return (await rpcClient.call("H5_LIST_PUBLIC_ROOMS", {
            ...(options === null || options === void 0 ? void 0 : options.roomType) !== void 0 ? { roomType: options.roomType } : {},
            ...(options === null || options === void 0 ? void 0 : options.limit) !== void 0 ? { limit: options.limit } : {}
          })).rooms;
        } catch (err) {
          var _code;
          const errCode = typeof err === "object" && err !== null ? (_code = err.code) !== null && _code !== void 0 ? _code : err.errorCode : void 0;
          if (isUnsupportedMessageError(err) || errCode === "not-supported") throw Object.assign(/* @__PURE__ */ new Error("PUBLIC_ROOMS_UNSUPPORTED: This host version does not support listing public rooms."), { code: "PUBLIC_ROOMS_UNSUPPORTED" });
          throw err;
        }
      },
      inviteToRoom: async (roomId, recipientProfileIds, opts) => {
        return rpcClient.call("H5_INVITE_TO_ROOM", {
          roomId,
          recipientProfileIds,
          ...opts !== null && opts !== void 0 ? opts : {}
        });
      },
      stagedAdmission: /* @__PURE__ */ (() => {
        const callStaged = async (messageId, payload) => {
          try {
            return await rpcClient.call(messageId, payload);
          } catch (err) {
            var _code2;
            const errCode = typeof err === "object" && err !== null ? (_code2 = err.code) !== null && _code2 !== void 0 ? _code2 : err.errorCode : void 0;
            if (isUnsupportedMessageError(err) || errCode === "not-supported") throw Object.assign(/* @__PURE__ */ new Error("STAGED_ADMISSION_UNSUPPORTED: This host version does not support staged squad admission."), { code: "STAGED_ADMISSION_UNSUPPORTED" });
            throw err;
          }
        };
        return {
          createLobby: (req) => callStaged("H5_CREATE_STAGED_LOBBY", { ...req }),
          commitLobby: (req) => callStaged("H5_COMMIT_STAGED_LOBBY", { ...req }),
          transferLobby: (req) => callStaged("H5_TRANSFER_STAGED_LOBBY", { ...req }),
          cancelLobby: (req) => callStaged("H5_CANCEL_STAGED_LOBBY", { ...req })
        };
      })()
    });
    this.guestCalls = () => this._guestCalls;
    const gatedApis = gateCapabilities({
      ads: baseAds,
      iap: baseIap,
      shop: baseShop,
      subscriptions: baseSubscriptions
    }, () => this.system.getEnvironment().capabilities);
    this.ads = gatedApis.ads;
    this.iap = gatedApis.iap;
    this.shop = gatedApis.shop;
    this.subscriptions = gatedApis.subscriptions;
    applyAccessGates(this);
  }
  async initialize(options) {
    var _this$rpcSuspensionSu, _response$roomServerU, _this$lifecycleRecove, _response$launchParam;
    const transport = new RundotGameTransport();
    transport.start();
    this.rpcClient.start(transport);
    (_this$rpcSuspensionSu = this.rpcSuspensionSubscription) === null || _this$rpcSuspensionSu === void 0 || _this$rpcSuspensionSu.unsubscribe();
    this.rpcSuspensionSubscription = attachRpcSuspensionMonitor(this.rpcClient, this.lifecycle);
    installRuntimeErrorReporting((report) => this.rpcClient.notify("H5_JS_RUNTIME_ERROR", report));
    let reportedTimeouts = 0;
    this.rpcClient.setTimeoutReporter((report) => {
      if (reportedTimeouts >= MAX_REPORTED_RPC_TIMEOUTS) return;
      reportedTimeouts++;
      this.rpcClient.notify("H5_RPC_TIMEOUT", report);
    });
    wireIdentityReplica(this.rpcClient, this.rundotGameApi);
    wireViewportReplica(this.rpcClient, this.rundotGameApi);
    this.lifecycle.wireNotificationReplay();
    const response = await this.rpcClient.call("INITIALIZE_SDK", buildInitSdkArgs(), -1);
    transport.instanceId = response.instanceId;
    this.instanceId = response.instanceId;
    this._roomServerUrl = (_response$roomServerU = response.roomServerUrl) !== null && _response$roomServerU !== void 0 ? _response$roomServerU : "";
    this._guestCalls = Array.isArray(response.guestCalls) ? new Set(response.guestCalls) : void 0;
    this.rundotGameApi._profileData = sanitizeProfile(response.profile);
    this.rundotGameApi._deviceData = response.device;
    this.rundotGameApi._environmentData = response.environment;
    this.rundotGameApi._localeData = response.locale;
    this.rundotGameApi._languageCodeData = response.languageCode;
    applySafeAreaUpdate(this.rundotGameApi, response.safeArea);
    this._isInitialized = true;
    await this.rpcClient.call("READY", {});
    (_this$lifecycleRecove = this.lifecycleRecoverySubscription) === null || _this$lifecycleRecove === void 0 || _this$lifecycleRecove.unsubscribe();
    this.lifecycleRecoverySubscription = attachBrowserLifecycleResumeRecovery(this.lifecycle);
    this.gamepad.subscribe();
    const { g2gLaunch, g2gReturn, ...launchParams } = (_response$launchParam = response.launchParams) !== null && _response$launchParam !== void 0 ? _response$launchParam : {};
    this.context = buildInitializationContext({
      safeArea: this.rundotGameApi._safeAreaData,
      initializeAsleep: response.initializeAsleep,
      launchParams,
      shareParams: response.shareParams,
      notificationParams: response.notificationParams,
      shareLinkId: response.shareLinkId,
      g2gLaunch,
      g2gReturn
    }, (field) => {
      this.analytics.recordCustomEvent("sdk_deprecated_context_read", { field });
    });
    return this.context;
  }
  /** @internal */
  disposeLifecycleRecovery() {
    var _this$lifecycleRecove2, _this$rpcSuspensionSu2;
    (_this$lifecycleRecove2 = this.lifecycleRecoverySubscription) === null || _this$lifecycleRecove2 === void 0 || _this$lifecycleRecove2.unsubscribe();
    this.lifecycleRecoverySubscription = null;
    (_this$rpcSuspensionSu2 = this.rpcSuspensionSubscription) === null || _this$rpcSuspensionSu2 === void 0 || _this$rpcSuspensionSu2.unsubscribe();
    this.rpcSuspensionSubscription = null;
  }
  onNotificationParamsUpdate(callback) {
    const subscription = this.rpcClient.onNotification("NOTIFICATION_PARAMS_UPDATE", callback);
    return () => subscription.unsubscribe();
  }
  notifyNotificationParamsSubscribeReady() {
    this.rpcClient.notify("NOTIFICATION_PARAMS_SUBSCRIBE_READY");
  }
};
function buildInitializationContext(snapshot, onDeprecatedRead) {
  const context = {
    safeArea: snapshot.safeArea,
    initializeAsleep: snapshot.initializeAsleep,
    g2gLaunch: snapshot.g2gLaunch,
    g2gReturn: snapshot.g2gReturn
  };
  const warned2 = /* @__PURE__ */ new Set();
  const defineDeprecatedIntentField = (field, value) => {
    Object.defineProperty(context, field, {
      enumerable: true,
      configurable: true,
      get() {
        if (!warned2.has(field)) {
          warned2.add(field);
          console.warn(`RundotGameAPI.context.${field} is deprecated; use RundotGameAPI.app.resolveLaunchIntent(). Removed in v6.0.0.`);
          onDeprecatedRead === null || onDeprecatedRead === void 0 || onDeprecatedRead(field);
        }
        return value;
      },
      set: field === "notificationParams" ? (nextValue) => {
        value = nextValue;
      } : void 0
    });
  };
  defineDeprecatedIntentField("launchParams", snapshot.launchParams);
  defineDeprecatedIntentField("shareParams", snapshot.shareParams);
  defineDeprecatedIntentField("notificationParams", snapshot.notificationParams);
  defineDeprecatedIntentField("shareLinkId", snapshot.shareLinkId);
  return context;
}
function createHostSync(rundotGameApi, isMock) {
  if (isMock) {
    var _getPlaygroundConfig;
    const factory = globalThis.__RUNDOT_PLAYGROUND_HOST_FACTORY__;
    if (factory) return factory(rundotGameApi);
    if ((_getPlaygroundConfig = getPlaygroundConfig()) === null || _getPlaygroundConfig === void 0 ? void 0 : _getPlaygroundConfig.sandboxedOrigin) throw new Error("[RUN] Playground runtime did not load, and this preview has no mock fallback. Reload the preview.");
    return new MockHost(rundotGameApi);
  }
  return new RemoteHost(rundotGameApi);
}
function initializeSocial(rundotGameApi, host) {
  rundotGameApi.social = host.social;
}
function initializeClips(rundotGameApi, host) {
  rundotGameApi.clips = host.clips;
}

// node_modules/@series-inc/rundot-game-sdk/dist/rundot-game-api/index.js
function initializeAudioGen(rundotGameApi, host) {
  rundotGameApi.audioGen = host.audioGen;
}
function initializeVideoGen(rundotGameApi, host) {
  rundotGameApi.videoGen = host.videoGen;
}
function initializeFiles(rundotGameApi, host) {
  rundotGameApi.files = host.files;
}
function initializeThreeDGen(rundotGameApi, host) {
  rundotGameApi.threeDGen = host.threeDGen;
}
function initializeAttribution(rundotGameApiInstance, host) {
  rundotGameApiInstance.attribution = host.attribution;
}
var HEARTBEAT_INTERVAL_MS = 1e4;
var BYTES_PER_MB = 1048576;
var LIFECYCLE_PAUSE_TYPES = /* @__PURE__ */ new Set(["SLEEP", "PAUSE"]);
var LIFECYCLE_RESUME_TYPES = /* @__PURE__ */ new Set(["AWAKE", "RESUME"]);
function emptyInputCounts() {
  return {
    touch: 0,
    mouse: 0,
    pen: 0,
    key: 0
  };
}
var INPUT_LISTENER_OPTIONS = {
  capture: true,
  passive: true
};
function getPerformanceMemory() {
  if (typeof performance !== "undefined" && "memory" in performance && performance.memory != null) return performance.memory;
  return null;
}
function bytesToMB(bytes) {
  return Math.round(bytes / BYTES_PER_MB * 100) / 100;
}
function getDomNodeCount() {
  if (typeof document !== "undefined") return document.getElementsByTagName("*").length;
  return null;
}
var PostMessageHeartbeatTransport = class {
  constructor(instanceId) {
    _defineProperty(this, "instanceId", void 0);
    this.instanceId = instanceId;
  }
  sendHeartbeat(payload) {
    const cfg = getMountConfig();
    const nonce = cfg && cfg.nonce || "";
    const parentOrigin = cfg && cfg.parentOrigin || "*";
    const message = JSON.stringify({
      type: "H5_HEARTBEAT",
      direction: "H5_TO_APP",
      data: payload,
      instanceId: this.instanceId,
      timestamp: Date.now(),
      ...nonce ? { nonce } : {}
    });
    try {
      const rn = window.ReactNativeWebView;
      if (rn) rn.postMessage(message);
      else window.parent.postMessage(message, parentOrigin);
    } catch (_2) {
    }
  }
};
var HeartbeatService = class {
  constructor(transport) {
    _defineProperty(this, "transport", void 0);
    _defineProperty(this, "startTime", Date.now());
    _defineProperty(this, "intervalId", null);
    _defineProperty(this, "rafId", null);
    _defineProperty(this, "frameCount", 0);
    _defineProperty(this, "lastTickTime", Date.now());
    _defineProperty(this, "running", false);
    _defineProperty(this, "inputs", emptyInputCounts());
    _defineProperty(this, "inputListenersAttached", false);
    _defineProperty(this, "onMessage", void 0);
    _defineProperty(this, "onPointerDown", (event) => {
      if (!event.isTrusted) return;
      const kind = event.pointerType;
      if (kind === "touch" || kind === "mouse" || kind === "pen") this.inputs[kind]++;
    });
    _defineProperty(this, "onKeyDown", (event) => {
      if (!event.isTrusted || event.repeat) return;
      this.inputs.key++;
    });
    this.transport = transport;
    this.onMessage = (event) => {
      const cfg = getMountConfig();
      const expectedParentOrigin = cfg && cfg.parentOrigin || "";
      const expectedNonce = cfg && cfg.nonce || "";
      if (!(event.origin === "" && event.source == null)) {
        if (expectedParentOrigin && event.origin !== expectedParentOrigin) return;
        if (typeof window !== "undefined" && event.source !== window.parent) return;
      }
      let type;
      let nonce;
      try {
        const data = typeof event.data === "string" ? JSON.parse(event.data) : event.data;
        type = data === null || data === void 0 ? void 0 : data.type;
        nonce = data === null || data === void 0 ? void 0 : data.nonce;
      } catch {
        return;
      }
      if (!type) return;
      if (expectedNonce && nonce !== expectedNonce) return;
      if (LIFECYCLE_PAUSE_TYPES.has(type)) this.pause();
      else if (LIFECYCLE_RESUME_TYPES.has(type)) this.resume();
      else if (type === "QUIT") this.stop();
    };
  }
  attach() {
    if (typeof window !== "undefined") window.addEventListener("message", this.onMessage);
    if (typeof document !== "undefined" && !this.inputListenersAttached) {
      document.addEventListener("pointerdown", this.onPointerDown, INPUT_LISTENER_OPTIONS);
      document.addEventListener("keydown", this.onKeyDown, INPUT_LISTENER_OPTIONS);
      this.inputListenersAttached = true;
    }
  }
  start() {
    if (this.running) return;
    this.running = true;
    this.lastTickTime = Date.now();
    this.frameCount = 0;
    this.startRafLoop();
    this.intervalId = setInterval(() => this.tick(), HEARTBEAT_INTERVAL_MS);
  }
  stop() {
    this.running = false;
    this.stopInterval();
    this.stopRafLoop();
    if (typeof window !== "undefined") window.removeEventListener("message", this.onMessage);
    if (typeof document !== "undefined" && this.inputListenersAttached) {
      document.removeEventListener("pointerdown", this.onPointerDown, { capture: true });
      document.removeEventListener("keydown", this.onKeyDown, { capture: true });
      this.inputListenersAttached = false;
    }
  }
  isRunning() {
    return this.running;
  }
  collect() {
    const now = Date.now();
    const elapsedSinceLastTick = now - this.lastTickTime;
    let fps = null;
    if (elapsedSinceLastTick > 0 && this.frameCount > 0) fps = Math.round(this.frameCount / (elapsedSinceLastTick / 1e3) * 10) / 10;
    const mem = getPerformanceMemory();
    return {
      uptimeMs: now - this.startTime,
      heapUsedMB: mem ? bytesToMB(mem.usedJSHeapSize) : null,
      heapTotalMB: mem ? bytesToMB(mem.totalJSHeapSize) : null,
      heapLimitMB: mem ? bytesToMB(mem.jsHeapSizeLimit) : null,
      fps,
      domNodeCount: getDomNodeCount(),
      touchInputs: this.inputs.touch,
      mouseInputs: this.inputs.mouse,
      penInputs: this.inputs.pen,
      keyInputs: this.inputs.key
    };
  }
  tick() {
    const payload = this.collect();
    this.frameCount = 0;
    this.inputs = emptyInputCounts();
    this.lastTickTime = Date.now();
    try {
      this.transport.sendHeartbeat(payload);
    } catch (_2) {
    }
  }
  pause() {
    this.stopInterval();
    this.stopRafLoop();
  }
  resume() {
    if (this.running) {
      this.lastTickTime = Date.now();
      this.frameCount = 0;
      this.inputs = emptyInputCounts();
      this.startRafLoop();
      if (this.intervalId == null) this.intervalId = setInterval(() => this.tick(), HEARTBEAT_INTERVAL_MS);
    } else this.start();
  }
  startRafLoop() {
    if (this.rafId != null) return;
    if (typeof requestAnimationFrame === "undefined") return;
    const loop = () => {
      this.frameCount++;
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  }
  stopRafLoop() {
    if (this.rafId != null && typeof cancelAnimationFrame !== "undefined") cancelAnimationFrame(this.rafId);
    this.rafId = null;
  }
  stopInterval() {
    if (this.intervalId != null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }
};
var RundotGameAssetLoader = class {
  constructor() {
    this.cache = /* @__PURE__ */ new Map();
    this.blobUrls = /* @__PURE__ */ new Map();
    this.isWebView = false;
    this.rundotGameAPI = null;
  }
  setRundotGameAPI(api2) {
    this.rundotGameAPI = api2;
    this.isWebView = typeof window !== "undefined" && typeof window.ReactNativeWebView !== "undefined";
  }
  /**
  * Load any asset with automatic optimization
  * @param {string} url - Asset URL
  * @param {Object} options - Loading options
  * @returns {Promise<string>} - URL to use (original, blob, or object URL)
  */
  async loadAsset(url, options = {}) {
    const { type = "auto", cache = true, timeout = 3e4, isOptional = false } = options;
    const resolvedUrl = await this.rundotGameAPI.cdn.resolveAssetUrl(url);
    if (cache && this.cache.has(resolvedUrl)) return this.cache.get(resolvedUrl);
    const assetType = type === "auto" ? this._detectType(resolvedUrl) : type;
    try {
      let resultUrl = resolvedUrl;
      if (assetType === "text" || assetType === "json") {
        const content = await this._fetchText(resolvedUrl, timeout);
        this.cache.set(resolvedUrl, content);
        return content;
      }
      const isMockMode = this.rundotGameAPI && this.rundotGameAPI.isMock && this.rundotGameAPI.isMock();
      if (this.isWebView && !isMockMode && [
        "image",
        "audio",
        "video"
      ].includes(assetType)) {
        if (assetType === "video") {
          resultUrl = await this._loadAsBlob(resolvedUrl, assetType);
          if (cache) this.cache.set(resolvedUrl, resultUrl);
          return resultUrl;
        } else if (assetType === "audio") resultUrl = await this._loadAsBlob(resolvedUrl, assetType);
        else resultUrl = await this._loadAsBlob(resolvedUrl, assetType);
      }
      if (!(this.isWebView && !isMockMode && assetType === "video")) await this._verifyAsset(resultUrl, assetType);
      if (cache) this.cache.set(resolvedUrl, resultUrl);
      return resultUrl;
    } catch (error) {
      if (!isOptional) console.error(`[RUN:assets] Failed to load ${resolvedUrl}:`, error);
      throw error;
    }
  }
  async _fetchText(url, timeout) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);
    try {
      const response = await fetch(url, { signal: controller.signal });
      clearTimeout(timeoutId);
      if (!response.ok) throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      return await response.text();
    } catch (error) {
      clearTimeout(timeoutId);
      throw error;
    }
  }
  async _loadAsBlob(url, type) {
    if (this.blobUrls.has(url)) return this.blobUrls.get(url);
    const mimeType = {
      image: "image/*",
      audio: "audio/*",
      video: "video/*"
    }[type] || "*/*";
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3e4);
    try {
      const response = await fetch(url, {
        mode: "cors",
        credentials: "omit",
        headers: { Accept: mimeType },
        signal: controller.signal
      });
      clearTimeout(timeoutId);
      if (!response.ok) throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      this.blobUrls.set(url, blobUrl);
      return blobUrl;
    } catch (error) {
      clearTimeout(timeoutId);
      throw error;
    }
  }
  async _checkStreamingSupport(url) {
    try {
      const response = await fetch(url, { method: "HEAD" });
      const acceptRanges = response.headers.get("Accept-Ranges") === "bytes";
      const contentLength = response.headers.get("Content-Length");
      return acceptRanges && !!contentLength;
    } catch {
      return false;
    }
  }
  async _verifyAsset(url, type) {
    return new Promise((resolve, reject2) => {
      const timeout = setTimeout(() => {
        reject2(/* @__PURE__ */ new Error(`Verification timeout for ${type} asset`));
      }, 1e4);
      if (type === "image") {
        const img = new Image();
        img.onload = () => {
          clearTimeout(timeout);
          resolve();
        };
        img.onerror = (error) => {
          clearTimeout(timeout);
          reject2(/* @__PURE__ */ new Error("Failed to load image"));
        };
        img.src = url;
      } else if (type === "audio") {
        const audio = new Audio();
        audio.oncanplaythrough = () => {
          clearTimeout(timeout);
          resolve();
        };
        audio.onerror = () => {
          clearTimeout(timeout);
          reject2(/* @__PURE__ */ new Error("Failed to load audio"));
        };
        audio.src = url;
        audio.load();
      } else if (type === "video") {
        const video = document.createElement("video");
        video.onloadedmetadata = () => {
          clearTimeout(timeout);
          video.src = "";
          resolve();
        };
        video.onerror = () => {
          clearTimeout(timeout);
          reject2(/* @__PURE__ */ new Error("Failed to load video"));
        };
        video.src = url;
      } else {
        clearTimeout(timeout);
        resolve();
      }
    });
  }
  _detectType(url) {
    var _cleanPath$split$pop;
    if (typeof url === "string" && /^data:/i.test(url)) {
      const commaIdx = url.indexOf(",");
      const mime = url.slice(5, commaIdx >= 0 ? commaIdx : url.length).split(";")[0].trim().toLowerCase();
      if (mime.startsWith("image/")) return "image";
      if (mime.startsWith("audio/")) return "audio";
      if (mime.startsWith("video/")) return "video";
      if (mime === "application/json" || mime.endsWith("+json")) return "json";
      return "text";
    }
    const ext = (_cleanPath$split$pop = (typeof url === "string" ? url.split("#")[0].split("?")[0] : "").split(".").pop()) === null || _cleanPath$split$pop === void 0 ? void 0 : _cleanPath$split$pop.toLowerCase();
    if ([
      "jpg",
      "jpeg",
      "png",
      "gif",
      "webp",
      "svg"
    ].includes(ext)) return "image";
    if ([
      "mp3",
      "wav",
      "ogg",
      "m4a",
      "aac"
    ].includes(ext)) return "audio";
    if ([
      "mp4",
      "webm",
      "mov",
      "m4v"
    ].includes(ext)) return "video";
    if (["json"].includes(ext)) return "json";
    return "text";
  }
  /**
  * Preload multiple assets in parallel
  * @param {(string|{url: string, isOptional?: boolean})[]} urls - Array of URLs or URL objects with optional metadata
  * @param {Object} options - Loading options
  */
  async preloadAssets(urls, options = {}) {
    const { onProgress } = options;
    let loaded = 0;
    const total = urls.length;
    const normalizedUrls = urls.map((item) => {
      if (typeof item === "string") return {
        url: item,
        isOptional: false
      };
      return {
        url: item.url,
        isOptional: item.isOptional || false
      };
    });
    const results = await settleAll(normalizedUrls.map(async (item) => {
      try {
        const result = await this.loadAsset(item.url, {
          ...options,
          isOptional: item.isOptional
        });
        loaded++;
        if (onProgress) onProgress(loaded / total, {
          loaded,
          total,
          current: item.url
        });
        return {
          url: item.url,
          result,
          success: true,
          isOptional: item.isOptional
        };
      } catch (error) {
        loaded++;
        if (onProgress) onProgress(loaded / total, {
          loaded,
          total,
          current: item.url,
          error
        });
        return {
          url: item.url,
          error,
          success: false,
          isOptional: item.isOptional
        };
      }
    }));
    const failedRequired = results.filter((r2) => {
      var _r$value, _r$value2;
      return (r2.status === "rejected" || !((_r$value = r2.value) === null || _r$value === void 0 ? void 0 : _r$value.success)) && !((_r$value2 = r2.value) === null || _r$value2 === void 0 ? void 0 : _r$value2.isOptional);
    });
    if (failedRequired.length > 0) {
      console.warn(`[RUN:assets] ${failedRequired.length} required assets failed to load`);
      failedRequired.forEach((r2) => {
        var _r$value3;
        console.warn(`[RUN:assets] Failed required asset: ${(_r$value3 = r2.value) === null || _r$value3 === void 0 ? void 0 : _r$value3.url}`);
      });
    }
    return results.map((r2) => r2.value);
  }
  /**
  * Clean up blob URLs to prevent memory leaks
  */
  cleanup() {
    for (const blobUrl of this.blobUrls.values()) URL.revokeObjectURL(blobUrl);
    this.blobUrls.clear();
    this.cache.clear();
  }
  /**
  * Get a cached asset URL if available
  */
  async getCached(url) {
    const resolvedUrl = await this.rundotGameAPI.cdn.resolveAssetUrl(url);
    return this.cache.get(resolvedUrl);
  }
};
if (typeof RundotGameAPI !== "undefined") {
  RundotGameAPI.assetLoader = new RundotGameAssetLoader();
  RundotGameAPI.loadAsset = (url, options) => RundotGameAPI.assetLoader.loadAsset(url, options);
  RundotGameAPI.preloadAssets = (urls, options) => RundotGameAPI.assetLoader.preloadAssets(urls, options);
  RundotGameAPI.cleanupAssets = () => RundotGameAPI.assetLoader.cleanup();
}
function initializeAssetLoader(rundotGameApi, createProxiedMethod2) {
  const assetLoader = new RundotGameAssetLoader();
  assetLoader.setRundotGameAPI(rundotGameApi);
  rundotGameApi._assetLoader = assetLoader;
  rundotGameApi.assetLoader = assetLoader;
  if (createProxiedMethod2) {
    rundotGameApi.loadAsset = createProxiedMethod2("loadAsset", function(url, options) {
      return assetLoader.loadAsset(url, options);
    });
    rundotGameApi.preloadAssets = createProxiedMethod2("preloadAssets", function(urls, options) {
      return assetLoader.preloadAssets(urls, options);
    });
    rundotGameApi.cleanupAssets = createProxiedMethod2("cleanupAssets", function() {
      return assetLoader.cleanup();
    });
  } else {
    rundotGameApi.loadAsset = function(url, options) {
      return assetLoader.loadAsset(url, options);
    };
    rundotGameApi.preloadAssets = function(urls, options) {
      return assetLoader.preloadAssets(urls, options);
    };
    rundotGameApi.cleanupAssets = function() {
      return assetLoader.cleanup();
    };
  }
  if (typeof window !== "undefined" && window.RundotGameAPI) {
    window.RundotGameAPI.loadAsset = rundotGameApi.loadAsset;
    window.RundotGameAPI.preloadAssets = rundotGameApi.preloadAssets;
    window.RundotGameAPI.cleanupAssets = rundotGameApi.cleanupAssets;
  }
}
function se(r2, n) {
  if (!(r2 instanceof n)) throw new TypeError("Cannot call a class as a function");
}
function le(r2, n) {
  for (var e = 0; e < n.length; e++) {
    var t = n[e];
    t.enumerable = t.enumerable || false, t.configurable = true, "value" in t && (t.writable = true), Object.defineProperty(r2, t.key, t);
  }
}
function ue(r2, n, e) {
  return n && le(r2.prototype, n), e && le(r2, e), Object.defineProperty(r2, "prototype", { writable: false }), r2;
}
var me = (function() {
  function r2(n) {
    se(this, r2), this.map = /* @__PURE__ */ new Map(), this.first = void 0, this.last = void 0, this.maxSize = n;
  }
  return ue(r2, [
    {
      key: "size",
      get: function() {
        return this.map.size;
      }
    },
    {
      key: "get",
      value: function(e) {
        var t = this.map.get(e);
        if (t !== void 0) return t !== this.first && (t === this.last ? (this.last = t.prev, this.last.next = void 0) : (t.prev.next = t.next, t.next.prev = t.prev), t.next = this.first, this.first.prev = t, this.first = t), t.value;
      }
    },
    {
      key: "set",
      value: function(e, t) {
        if (!(this.maxSize < 1)) {
          if (this.map.has(e)) throw new Error("Cannot update existing keys in the cache");
          var i = new ge(e, t);
          for (this.first === void 0 ? (this.first = i, this.last = i) : (i.next = this.first, this.first.prev = i, this.first = i), this.map.set(e, i); this.map.size > this.maxSize; ) {
            var a = this.last;
            this.map.delete(a.key), this.last = a.prev, this.last.next = void 0;
          }
        }
      }
    }
  ]), r2;
})();
var ge = ue(function r(n, e) {
  se(this, r), this.next = void 0, this.prev = void 0, this.key = n, this.value = e;
});
var ne = 17;
var T = 9e15;
var ce = Math.log10(9e15);
var $ = 1 / 9e15;
var ve = 308;
var ye = -324;
var fe = 5;
var de = 1023;
var Ne = (function() {
  for (var r2 = [], n = ye + 1; n <= ve; n++) r2.push(+("1e" + n));
  var e = 323;
  return function(t) {
    return r2[t + e];
  };
})();
var _ = [
  2,
  Math.E,
  3,
  4,
  5,
  6,
  7,
  8,
  9,
  10
];
var be = [
  [
    1,
    1.0891180521811203,
    1.1789767925673957,
    1.2701455431742086,
    1.3632090180450092,
    1.4587818160364217,
    1.5575237916251419,
    1.6601571006859253,
    1.767485818836978,
    1.8804192098842727,
    2
  ],
  [
    1,
    1.1121114330934079,
    1.231038924931609,
    1.3583836963111375,
    1.4960519303993531,
    1.6463542337511945,
    1.8121385357018724,
    1.996971324618307,
    2.2053895545527546,
    2.4432574483385254,
    Math.E
  ],
  [
    1,
    1.1187738849693603,
    1.2464963939368214,
    1.38527004705667,
    1.5376664685821402,
    1.7068895236551784,
    1.897001227148399,
    2.1132403089001035,
    2.362480153784171,
    2.6539010333870774,
    3
  ],
  [
    1,
    1.1367350847096405,
    1.2889510672956703,
    1.4606478703324786,
    1.6570295196661111,
    1.8850062585672889,
    2.1539465047453485,
    2.476829779693097,
    2.872061932789197,
    3.3664204535587183,
    4
  ],
  [
    1,
    1.1494592900767588,
    1.319708228183931,
    1.5166291280087583,
    1.748171114438024,
    2.0253263297298045,
    2.3636668498288547,
    2.7858359149579424,
    3.3257226212448145,
    4.035730287722532,
    5
  ],
  [
    1,
    1.159225940787673,
    1.343712473580932,
    1.5611293155111927,
    1.8221199554561318,
    2.14183924486326,
    2.542468319282638,
    3.0574682501653316,
    3.7390572020926873,
    4.6719550537360774,
    6
  ],
  [
    1,
    1.1670905356972596,
    1.3632807444991446,
    1.5979222279405536,
    1.8842640123816674,
    2.2416069644878687,
    2.69893426559423,
    3.3012632110403577,
    4.121250340630164,
    5.281493033448316,
    7
  ],
  [
    1,
    1.1736630594087796,
    1.379783782386201,
    1.6292821855668218,
    1.9378971836180754,
    2.3289975651071977,
    2.8384347394720835,
    3.5232708454565906,
    4.478242031114584,
    5.868592169644505,
    8
  ],
  [
    1,
    1.1793017514670474,
    1.394054150657457,
    1.65664127441059,
    1.985170999970283,
    2.4069682290577457,
    2.9647310119960752,
    3.7278665320924946,
    4.814462547283592,
    6.436522247411611,
    9
  ],
  [
    1,
    1.1840100246247336,
    1.4061375836156955,
    1.6802272208863964,
    2.026757028388619,
    2.4770056063449646,
    3.080525271755482,
    3.9191964192627284,
    5.135152840833187,
    6.989961179534715,
    10
  ]
];
var we = [
  [
    -1,
    -0.9194161097107025,
    -0.8335625019330468,
    -0.7425599821143978,
    -0.6466611521029437,
    -0.5462617907227869,
    -0.4419033816638769,
    -0.3342645487554494,
    -0.224140440909962,
    -0.11241087890006762,
    0
  ],
  [
    -1,
    -0.90603157029014,
    -0.80786507256596,
    -0.7064666939634,
    -0.60294836853664,
    -0.49849837513117,
    -0.39430303318768,
    -0.29147201034755,
    -0.19097820800866,
    -0.09361896280296,
    0
  ],
  [
    -1,
    -0.9021579584316141,
    -0.8005762598234203,
    -0.6964780623319391,
    -0.5911906810998454,
    -0.486050182576545,
    -0.3823089430815083,
    -0.28106046722897615,
    -0.1831906535795894,
    -0.08935809204418144,
    0
  ],
  [
    -1,
    -0.8917227442365535,
    -0.781258746326964,
    -0.6705130326902455,
    -0.5612813129406509,
    -0.4551067709033134,
    -0.35319256652135966,
    -0.2563741554088552,
    -0.1651412821106526,
    -0.0796919581982668,
    0
  ],
  [
    -1,
    -0.8843387974366064,
    -0.7678744063886243,
    -0.6529563724510552,
    -0.5415870994657841,
    -0.4352842206588936,
    -0.33504449124791424,
    -0.24138853420685147,
    -0.15445285440944467,
    -0.07409659641336663,
    0
  ],
  [
    -1,
    -0.8786709358426346,
    -0.7577735191184886,
    -0.6399546189952064,
    -0.527284921869926,
    -0.4211627631006314,
    -0.3223479611761232,
    -0.23107655627789858,
    -0.1472057700818259,
    -0.07035171210706326,
    0
  ],
  [
    -1,
    -0.8740862815291583,
    -0.7497032990976209,
    -0.6297119746181752,
    -0.5161838335958787,
    -0.41036238255751956,
    -0.31277212146489963,
    -0.2233976621705518,
    -0.1418697367979619,
    -0.06762117662323441,
    0
  ],
  [
    -1,
    -0.8702632331800649,
    -0.7430366914122081,
    -0.6213373075161548,
    -0.5072025698095242,
    -0.40171437727184167,
    -0.30517930701410456,
    -0.21736343968190863,
    -0.137710238299109,
    -0.06550774483471955,
    0
  ],
  [
    -1,
    -0.8670016295947213,
    -0.7373984232432306,
    -0.6143173985094293,
    -0.49973884395492807,
    -0.394584953527678,
    -0.2989649949848695,
    -0.21245647317021688,
    -0.13434688362382652,
    -0.0638072667348083,
    0
  ],
  [
    -1,
    -0.8641642839543857,
    -0.732534623168535,
    -0.6083127477059322,
    -0.4934049257184696,
    -0.3885773075899922,
    -0.29376029055315767,
    -0.2083678561173622,
    -0.13155653399373268,
    -0.062401588652553186,
    0
  ]
];
var s = function(n) {
  return k.fromValue_noAlloc(n);
};
var m = function(n, e, t) {
  return k.fromComponents(n, e, t);
};
var c = function(n, e, t) {
  return k.fromComponents_noNormalize(n, e, t);
};
var K = function(n, e) {
  var t = e + 1, i = Math.ceil(Math.log10(Math.abs(n))), a = Math.round(n * Math.pow(10, t - i)) * Math.pow(10, i - t);
  return parseFloat(a.toFixed(Math.max(t - i, 0)));
};
var ie = function(n) {
  return Math.sign(n) * Math.log10(Math.abs(n));
};
var ke = function(n) {
  if (!isFinite(n)) return n;
  if (n < -50) return n === Math.trunc(n) ? Number.NEGATIVE_INFINITY : 0;
  for (var e = 1; n < 10; ) e = e * n, ++n;
  n -= 1;
  var t = 0.9189385332046727;
  t = t + (n + 0.5) * Math.log(n), t = t - n;
  var i = n * n, a = n;
  return t = t + 1 / (12 * a), a = a * i, t = t - 1 / (360 * a), a = a * i, t = t + 1 / (1260 * a), a = a * i, t = t - 1 / (1680 * a), a = a * i, t = t + 1 / (1188 * a), a = a * i, t = t - 691 / (360360 * a), a = a * i, t = t + 7 / (1092 * a), a = a * i, t = t - 3617 / (122400 * a), Math.exp(t) / e;
};
var Me = 0.36787944117144233;
var oe = 0.5671432904097838;
var ae = function(n) {
  var e = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 1e-10, t = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : true, i, a;
  if (!Number.isFinite(n)) return n;
  if (t) {
    if (n === 0) return n;
    if (n === 1) return oe;
    n < 10 ? i = 0 : i = Math.log(n) - Math.log(Math.log(n));
  } else {
    if (n === 0) return -1 / 0;
    n <= -0.1 ? i = -2 : i = Math.log(-n) - Math.log(-Math.log(-n));
  }
  for (var l = 0; l < 100; ++l) {
    if (a = (n * Math.exp(-i) + i * i) / (i + 1), Math.abs(a - i) < e * Math.abs(a)) return a;
    i = a;
  }
  throw Error("Iteration failed to converge: ".concat(n.toString()));
};
function he(r2) {
  var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 1e-10, e = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : true, t, i, a, l;
  if (!Number.isFinite(r2.mag)) return new k(r2);
  if (e) {
    if (r2.eq(k.dZero)) return c(0, 0, 0);
    if (r2.eq(k.dOne)) return k.fromNumber(oe);
    t = k.ln(r2);
  } else {
    if (r2.eq(k.dZero)) return new k(k.dNegInf);
    t = k.ln(r2.neg());
  }
  for (var f = 0; f < 100; ++f) {
    if (i = t.neg().exp(), a = t.sub(r2.mul(i)), l = t.sub(a.div(t.add(1).sub(t.add(2).mul(a).div(k.mul(2, t).add(2))))), k.abs(l.sub(t)).lt(k.abs(l).mul(n))) return l;
    t = l;
  }
  throw Error("Iteration failed to converge: ".concat(r2.toString()));
}
var k = (function() {
  function r2(n) {
    se(this, r2), this.sign = 0, this.mag = 0, this.layer = 0, n instanceof r2 ? this.fromDecimal(n) : typeof n == "number" ? this.fromNumber(n) : typeof n == "string" && this.fromString(n);
  }
  return ue(r2, [
    {
      key: "m",
      get: function() {
        if (this.sign === 0) return 0;
        if (this.layer === 0) {
          var e = Math.floor(Math.log10(this.mag)), t;
          return this.mag === 5e-324 ? t = 5 : t = this.mag / Ne(e), this.sign * t;
        } else if (this.layer === 1) {
          var i = this.mag - Math.floor(this.mag);
          return this.sign * Math.pow(10, i);
        } else return this.sign;
      },
      set: function(e) {
        this.layer <= 2 ? this.fromMantissaExponent(e, this.e) : (this.sign = Math.sign(e), this.sign === 0 && (this.layer = 0, this.exponent = 0));
      }
    },
    {
      key: "e",
      get: function() {
        return this.sign === 0 ? 0 : this.layer === 0 ? Math.floor(Math.log10(this.mag)) : this.layer === 1 ? Math.floor(this.mag) : this.layer === 2 ? Math.floor(Math.sign(this.mag) * Math.pow(10, Math.abs(this.mag))) : this.mag * Number.POSITIVE_INFINITY;
      },
      set: function(e) {
        this.fromMantissaExponent(this.m, e);
      }
    },
    {
      key: "s",
      get: function() {
        return this.sign;
      },
      set: function(e) {
        e === 0 ? (this.sign = 0, this.layer = 0, this.mag = 0) : this.sign = e;
      }
    },
    {
      key: "mantissa",
      get: function() {
        return this.m;
      },
      set: function(e) {
        this.m = e;
      }
    },
    {
      key: "exponent",
      get: function() {
        return this.e;
      },
      set: function(e) {
        this.e = e;
      }
    },
    {
      key: "normalize",
      value: function() {
        if (this.sign === 0 || this.mag === 0 && this.layer === 0 || this.mag === Number.NEGATIVE_INFINITY && this.layer > 0 && Number.isFinite(this.layer)) return this.sign = 0, this.mag = 0, this.layer = 0, this;
        if (this.layer === 0 && this.mag < 0 && (this.mag = -this.mag, this.sign = -this.sign), this.mag === Number.POSITIVE_INFINITY || this.layer === Number.POSITIVE_INFINITY || this.mag === Number.NEGATIVE_INFINITY || this.layer === Number.NEGATIVE_INFINITY) return this.mag = Number.POSITIVE_INFINITY, this.layer = Number.POSITIVE_INFINITY, this;
        if (this.layer === 0 && this.mag < $) return this.layer += 1, this.mag = Math.log10(this.mag), this;
        var e = Math.abs(this.mag), t = Math.sign(this.mag);
        if (e >= T) return this.layer += 1, this.mag = t * Math.log10(e), this;
        for (; e < ce && this.layer > 0; ) this.layer -= 1, this.layer === 0 ? this.mag = Math.pow(10, this.mag) : (this.mag = t * Math.pow(10, e), e = Math.abs(this.mag), t = Math.sign(this.mag));
        return this.layer === 0 && (this.mag < 0 ? (this.mag = -this.mag, this.sign = -this.sign) : this.mag === 0 && (this.sign = 0)), (Number.isNaN(this.sign) || Number.isNaN(this.layer) || Number.isNaN(this.mag)) && (this.sign = NaN, this.layer = NaN, this.mag = NaN), this;
      }
    },
    {
      key: "fromComponents",
      value: function(e, t, i) {
        return this.sign = e, this.layer = t, this.mag = i, this.normalize(), this;
      }
    },
    {
      key: "fromComponents_noNormalize",
      value: function(e, t, i) {
        return this.sign = e, this.layer = t, this.mag = i, this;
      }
    },
    {
      key: "fromMantissaExponent",
      value: function(e, t) {
        return this.layer = 1, this.sign = Math.sign(e), e = Math.abs(e), this.mag = t + Math.log10(e), this.normalize(), this;
      }
    },
    {
      key: "fromMantissaExponent_noNormalize",
      value: function(e, t) {
        return this.fromMantissaExponent(e, t), this;
      }
    },
    {
      key: "fromDecimal",
      value: function(e) {
        return this.sign = e.sign, this.layer = e.layer, this.mag = e.mag, this;
      }
    },
    {
      key: "fromNumber",
      value: function(e) {
        return this.mag = Math.abs(e), this.sign = Math.sign(e), this.layer = 0, this.normalize(), this;
      }
    },
    {
      key: "fromString",
      value: function(e) {
        var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : false, i = e, a = r2.fromStringCache.get(i);
        if (a !== void 0) return this.fromDecimal(a);
        e = e.replace(",", "");
        var l = e.split("^^^");
        if (l.length === 2) {
          var f = parseFloat(l[0]), g = parseFloat(l[1]), h = l[1].split(";"), v = 1;
          if (h.length === 2 && (v = parseFloat(h[1]), isFinite(v) || (v = 1)), isFinite(f) && isFinite(g)) {
            var u = r2.pentate(f, g, v, t);
            return this.sign = u.sign, this.layer = u.layer, this.mag = u.mag, r2.fromStringCache.maxSize >= 1 && r2.fromStringCache.set(i, r2.fromDecimal(this)), this;
          }
        }
        var M = e.split("^^");
        if (M.length === 2) {
          var x = parseFloat(M[0]), w = parseFloat(M[1]), o = M[1].split(";"), F = 1;
          if (o.length === 2 && (F = parseFloat(o[1]), isFinite(F) || (F = 1)), isFinite(x) && isFinite(w)) {
            var A = r2.tetrate(x, w, F, t);
            return this.sign = A.sign, this.layer = A.layer, this.mag = A.mag, r2.fromStringCache.maxSize >= 1 && r2.fromStringCache.set(i, r2.fromDecimal(this)), this;
          }
        }
        var d = e.split("^");
        if (d.length === 2) {
          var S = parseFloat(d[0]), p = parseFloat(d[1]);
          if (isFinite(S) && isFinite(p)) {
            var q = r2.pow(S, p);
            return this.sign = q.sign, this.layer = q.layer, this.mag = q.mag, r2.fromStringCache.maxSize >= 1 && r2.fromStringCache.set(i, r2.fromDecimal(this)), this;
          }
        }
        e = e.trim().toLowerCase();
        var I, N, y = e.split("pt");
        if (y.length === 2) {
          I = 10;
          var V = false;
          y[0][0] == "-" && (V = true, y[0] = y[0].slice(1)), N = parseFloat(y[0]), y[1] = y[1].replace("(", ""), y[1] = y[1].replace(")", "");
          var C = parseFloat(y[1]);
          if (isFinite(C) || (C = 1), isFinite(I) && isFinite(N)) {
            var D = r2.tetrate(I, N, C, t);
            return this.sign = D.sign, this.layer = D.layer, this.mag = D.mag, r2.fromStringCache.maxSize >= 1 && r2.fromStringCache.set(i, r2.fromDecimal(this)), V && (this.sign *= -1), this;
          }
        }
        if (y = e.split("p"), y.length === 2) {
          I = 10;
          var Y = false;
          y[0][0] == "-" && (Y = true, y[0] = y[0].slice(1)), N = parseFloat(y[0]), y[1] = y[1].replace("(", ""), y[1] = y[1].replace(")", "");
          var L = parseFloat(y[1]);
          if (isFinite(L) || (L = 1), isFinite(I) && isFinite(N)) {
            var G = r2.tetrate(I, N, L, t);
            return this.sign = G.sign, this.layer = G.layer, this.mag = G.mag, r2.fromStringCache.maxSize >= 1 && r2.fromStringCache.set(i, r2.fromDecimal(this)), Y && (this.sign *= -1), this;
          }
        }
        if (y = e.split("f"), y.length === 2) {
          I = 10;
          var E = false;
          y[0][0] == "-" && (E = true, y[0] = y[0].slice(1)), y[0] = y[0].replace("(", ""), y[0] = y[0].replace(")", "");
          var X = parseFloat(y[0]);
          if (y[1] = y[1].replace("(", ""), y[1] = y[1].replace(")", ""), N = parseFloat(y[1]), isFinite(X) || (X = 1), isFinite(I) && isFinite(N)) {
            var Q = r2.tetrate(I, N, X, t);
            return this.sign = Q.sign, this.layer = Q.layer, this.mag = Q.mag, r2.fromStringCache.maxSize >= 1 && r2.fromStringCache.set(i, r2.fromDecimal(this)), E && (this.sign *= -1), this;
          }
        }
        var J = e.split("e"), Z = J.length - 1;
        if (Z === 0) {
          var re = parseFloat(e);
          if (isFinite(re)) return this.fromNumber(re), r2.fromStringCache.size >= 1 && r2.fromStringCache.set(i, r2.fromDecimal(this)), this;
        } else if (Z === 1) {
          var W = parseFloat(e);
          if (isFinite(W) && Math.abs(W) > 1e-307) return this.fromNumber(W), r2.fromStringCache.maxSize >= 1 && r2.fromStringCache.set(i, r2.fromDecimal(this)), this;
        }
        var H = e.split("e^");
        if (H.length === 2) {
          this.sign = 1, H[0].charAt(0) == "-" && (this.sign = -1);
          for (var te = "", U = 0; U < H[1].length; ++U) {
            var P = H[1].charCodeAt(U);
            if (P >= 43 && P <= 57 || P === 101) te += H[1].charAt(U);
            else {
              if (this.layer = parseFloat(te), this.mag = parseFloat(H[1].substr(U + 1)), this.layer < 0 || this.layer % 1 != 0) {
                var B = r2.tetrate(10, this.layer, this.mag, t);
                this.sign = B.sign, this.layer = B.layer, this.mag = B.mag;
              }
              return this.normalize(), r2.fromStringCache.maxSize >= 1 && r2.fromStringCache.set(i, r2.fromDecimal(this)), this;
            }
          }
        }
        if (Z < 1) return this.sign = 0, this.layer = 0, this.mag = 0, r2.fromStringCache.maxSize >= 1 && r2.fromStringCache.set(i, r2.fromDecimal(this)), this;
        var z = parseFloat(J[0]);
        if (z === 0) return this.sign = 0, this.layer = 0, this.mag = 0, r2.fromStringCache.maxSize >= 1 && r2.fromStringCache.set(i, r2.fromDecimal(this)), this;
        var R = parseFloat(J[J.length - 1]);
        if (Z >= 2) {
          var ee = parseFloat(J[J.length - 2]);
          isFinite(ee) && (R *= Math.sign(ee), R += ie(ee));
        }
        if (!isFinite(z)) this.sign = J[0] === "-" ? -1 : 1, this.layer = Z, this.mag = R;
        else if (Z === 1) this.sign = Math.sign(z), this.layer = 1, this.mag = R + Math.log10(Math.abs(z));
        else if (this.sign = Math.sign(z), this.layer = Z, Z === 2) {
          var j = r2.mul(m(1, 2, R), s(z));
          return this.sign = j.sign, this.layer = j.layer, this.mag = j.mag, r2.fromStringCache.maxSize >= 1 && r2.fromStringCache.set(i, r2.fromDecimal(this)), this;
        } else this.mag = R;
        return this.normalize(), r2.fromStringCache.maxSize >= 1 && r2.fromStringCache.set(i, r2.fromDecimal(this)), this;
      }
    },
    {
      key: "fromValue",
      value: function(e) {
        return e instanceof r2 ? this.fromDecimal(e) : typeof e == "number" ? this.fromNumber(e) : typeof e == "string" ? this.fromString(e) : (this.sign = 0, this.layer = 0, this.mag = 0, this);
      }
    },
    {
      key: "toNumber",
      value: function() {
        return this.mag === Number.POSITIVE_INFINITY && this.layer === Number.POSITIVE_INFINITY && this.sign === 1 ? Number.POSITIVE_INFINITY : this.mag === Number.POSITIVE_INFINITY && this.layer === Number.POSITIVE_INFINITY && this.sign === -1 ? Number.NEGATIVE_INFINITY : Number.isFinite(this.layer) ? this.layer === 0 ? this.sign * this.mag : this.layer === 1 ? this.sign * Math.pow(10, this.mag) : this.mag > 0 ? this.sign > 0 ? Number.POSITIVE_INFINITY : Number.NEGATIVE_INFINITY : 0 : NaN;
      }
    },
    {
      key: "mantissaWithDecimalPlaces",
      value: function(e) {
        return isNaN(this.m) ? NaN : this.m === 0 ? 0 : K(this.m, e);
      }
    },
    {
      key: "magnitudeWithDecimalPlaces",
      value: function(e) {
        return isNaN(this.mag) ? NaN : this.mag === 0 ? 0 : K(this.mag, e);
      }
    },
    {
      key: "toString",
      value: function() {
        return isNaN(this.layer) || isNaN(this.sign) || isNaN(this.mag) ? "NaN" : this.mag === Number.POSITIVE_INFINITY || this.layer === Number.POSITIVE_INFINITY ? this.sign === 1 ? "Infinity" : "-Infinity" : this.layer === 0 ? this.mag < 1e21 && this.mag > 1e-7 || this.mag === 0 ? (this.sign * this.mag).toString() : this.m + "e" + this.e : this.layer === 1 ? this.m + "e" + this.e : this.layer <= fe ? (this.sign === -1 ? "-" : "") + "e".repeat(this.layer) + this.mag : (this.sign === -1 ? "-" : "") + "(e^" + this.layer + ")" + this.mag;
      }
    },
    {
      key: "toExponential",
      value: function(e) {
        return this.layer === 0 ? (this.sign * this.mag).toExponential(e) : this.toStringWithDecimalPlaces(e);
      }
    },
    {
      key: "toFixed",
      value: function(e) {
        return this.layer === 0 ? (this.sign * this.mag).toFixed(e) : this.toStringWithDecimalPlaces(e);
      }
    },
    {
      key: "toPrecision",
      value: function(e) {
        return this.e <= -7 ? this.toExponential(e - 1) : e > this.e ? this.toFixed(e - this.exponent - 1) : this.toExponential(e - 1);
      }
    },
    {
      key: "valueOf",
      value: function() {
        return this.toString();
      }
    },
    {
      key: "toJSON",
      value: function() {
        return this.toString();
      }
    },
    {
      key: "toStringWithDecimalPlaces",
      value: function(e) {
        return this.layer === 0 ? this.mag < 1e21 && this.mag > 1e-7 || this.mag === 0 ? (this.sign * this.mag).toFixed(e) : K(this.m, e) + "e" + K(this.e, e) : this.layer === 1 ? K(this.m, e) + "e" + K(this.e, e) : this.layer <= fe ? (this.sign === -1 ? "-" : "") + "e".repeat(this.layer) + K(this.mag, e) : (this.sign === -1 ? "-" : "") + "(e^" + this.layer + ")" + K(this.mag, e);
      }
    },
    {
      key: "abs",
      value: function() {
        return c(this.sign === 0 ? 0 : 1, this.layer, this.mag);
      }
    },
    {
      key: "neg",
      value: function() {
        return c(-this.sign, this.layer, this.mag);
      }
    },
    {
      key: "negate",
      value: function() {
        return this.neg();
      }
    },
    {
      key: "negated",
      value: function() {
        return this.neg();
      }
    },
    {
      key: "sgn",
      value: function() {
        return this.sign;
      }
    },
    {
      key: "round",
      value: function() {
        return this.mag < 0 ? c(0, 0, 0) : this.layer === 0 ? m(this.sign, 0, Math.round(this.mag)) : new r2(this);
      }
    },
    {
      key: "floor",
      value: function() {
        return this.mag < 0 ? this.sign === -1 ? c(-1, 0, 1) : c(0, 0, 0) : this.sign === -1 ? this.neg().ceil().neg() : this.layer === 0 ? m(this.sign, 0, Math.floor(this.mag)) : new r2(this);
      }
    },
    {
      key: "ceil",
      value: function() {
        return this.mag < 0 ? this.sign === 1 ? c(1, 0, 1) : c(0, 0, 0) : this.sign === -1 ? this.neg().floor().neg() : this.layer === 0 ? m(this.sign, 0, Math.ceil(this.mag)) : new r2(this);
      }
    },
    {
      key: "trunc",
      value: function() {
        return this.mag < 0 ? c(0, 0, 0) : this.layer === 0 ? m(this.sign, 0, Math.trunc(this.mag)) : new r2(this);
      }
    },
    {
      key: "add",
      value: function(e) {
        var t = s(e);
        if (this.eq(r2.dInf) && t.eq(r2.dNegInf) || this.eq(r2.dNegInf) && t.eq(r2.dInf)) return new r2(r2.dNaN);
        if (!Number.isFinite(this.layer)) return new r2(this);
        if (!Number.isFinite(t.layer)) return new r2(t);
        if (this.sign === 0) return new r2(t);
        if (t.sign === 0) return new r2(this);
        if (this.sign === -t.sign && this.layer === t.layer && this.mag === t.mag) return c(0, 0, 0);
        var i, a;
        if (this.layer >= 2 || t.layer >= 2) return this.maxabs(t);
        if (r2.cmpabs(this, t) > 0 ? (i = new r2(this), a = new r2(t)) : (i = new r2(t), a = new r2(this)), i.layer === 0 && a.layer === 0) return r2.fromNumber(i.sign * i.mag + a.sign * a.mag);
        var l = i.layer * Math.sign(i.mag), f = a.layer * Math.sign(a.mag);
        if (l - f >= 2) return i;
        if (l === 0 && f === -1) {
          if (Math.abs(a.mag - Math.log10(i.mag)) > ne) return i;
          var g = Math.pow(10, Math.log10(i.mag) - a.mag), h = a.sign + i.sign * g;
          return m(Math.sign(h), 1, a.mag + Math.log10(Math.abs(h)));
        }
        if (l === 1 && f === 0) {
          if (Math.abs(i.mag - Math.log10(a.mag)) > ne) return i;
          var v = Math.pow(10, i.mag - Math.log10(a.mag)), u = a.sign + i.sign * v;
          return m(Math.sign(u), 1, Math.log10(a.mag) + Math.log10(Math.abs(u)));
        }
        if (Math.abs(i.mag - a.mag) > ne) return i;
        var M = Math.pow(10, i.mag - a.mag), x = a.sign + i.sign * M;
        return m(Math.sign(x), 1, a.mag + Math.log10(Math.abs(x)));
      }
    },
    {
      key: "plus",
      value: function(e) {
        return this.add(e);
      }
    },
    {
      key: "sub",
      value: function(e) {
        return this.add(s(e).neg());
      }
    },
    {
      key: "subtract",
      value: function(e) {
        return this.sub(e);
      }
    },
    {
      key: "minus",
      value: function(e) {
        return this.sub(e);
      }
    },
    {
      key: "mul",
      value: function(e) {
        var t = s(e);
        if (this.eq(r2.dInf) && t.eq(r2.dNegInf) || this.eq(r2.dNegInf) && t.eq(r2.dInf)) return new r2(r2.dNegInf);
        if (this.mag == Number.POSITIVE_INFINITY && t.eq(r2.dZero) || this.eq(r2.dZero) && this.mag == Number.POSITIVE_INFINITY) return new r2(r2.dNaN);
        if (this.eq(r2.dNegInf) && t.eq(r2.dNegInf)) return new r2(r2.dInf);
        if (!Number.isFinite(this.layer)) return new r2(this);
        if (!Number.isFinite(t.layer)) return new r2(t);
        if (this.sign === 0 || t.sign === 0) return c(0, 0, 0);
        if (this.layer === t.layer && this.mag === -t.mag) return c(this.sign * t.sign, 0, 1);
        var i, a;
        if (this.layer > t.layer || this.layer == t.layer && Math.abs(this.mag) > Math.abs(t.mag) ? (i = new r2(this), a = new r2(t)) : (i = new r2(t), a = new r2(this)), i.layer === 0 && a.layer === 0) return r2.fromNumber(i.sign * a.sign * i.mag * a.mag);
        if (i.layer >= 3 || i.layer - a.layer >= 2) return m(i.sign * a.sign, i.layer, i.mag);
        if (i.layer === 1 && a.layer === 0) return m(i.sign * a.sign, 1, i.mag + Math.log10(a.mag));
        if (i.layer === 1 && a.layer === 1) return m(i.sign * a.sign, 1, i.mag + a.mag);
        if (i.layer === 2 && a.layer === 1) {
          var l = m(Math.sign(i.mag), i.layer - 1, Math.abs(i.mag)).add(m(Math.sign(a.mag), a.layer - 1, Math.abs(a.mag)));
          return m(i.sign * a.sign, l.layer + 1, l.sign * l.mag);
        }
        if (i.layer === 2 && a.layer === 2) {
          var f = m(Math.sign(i.mag), i.layer - 1, Math.abs(i.mag)).add(m(Math.sign(a.mag), a.layer - 1, Math.abs(a.mag)));
          return m(i.sign * a.sign, f.layer + 1, f.sign * f.mag);
        }
        throw Error("Bad arguments to mul: " + this + ", " + e);
      }
    },
    {
      key: "multiply",
      value: function(e) {
        return this.mul(e);
      }
    },
    {
      key: "times",
      value: function(e) {
        return this.mul(e);
      }
    },
    {
      key: "div",
      value: function(e) {
        var t = s(e);
        return this.mul(t.recip());
      }
    },
    {
      key: "divide",
      value: function(e) {
        return this.div(e);
      }
    },
    {
      key: "divideBy",
      value: function(e) {
        return this.div(e);
      }
    },
    {
      key: "dividedBy",
      value: function(e) {
        return this.div(e);
      }
    },
    {
      key: "recip",
      value: function() {
        return this.mag === 0 ? new r2(r2.dNaN) : this.mag === Number.POSITIVE_INFINITY ? c(0, 0, 0) : this.layer === 0 ? m(this.sign, 0, 1 / this.mag) : m(this.sign, this.layer, -this.mag);
      }
    },
    {
      key: "reciprocal",
      value: function() {
        return this.recip();
      }
    },
    {
      key: "reciprocate",
      value: function() {
        return this.recip();
      }
    },
    {
      key: "mod",
      value: function(e) {
        var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : false, i = s(e), a = i.abs();
        if (this.eq(r2.dZero) || a.eq(r2.dZero)) return c(0, 0, 0);
        if (t) {
          var l = this.abs().mod(a);
          return this.sign == -1 != (i.sign == -1) && (l = i.abs().sub(l)), l.mul(i.sign);
        }
        var f = this.toNumber(), g = a.toNumber();
        return isFinite(f) && isFinite(g) && f != 0 && g != 0 ? new r2(f % g) : this.sub(a).eq(this) ? c(0, 0, 0) : a.sub(this).eq(a) ? new r2(this) : this.sign == -1 ? this.abs().mod(a).neg() : this.sub(this.div(a).floor().mul(a));
      }
    },
    {
      key: "modulo",
      value: function(e) {
        var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : false;
        return this.mod(e, t);
      }
    },
    {
      key: "modular",
      value: function(e) {
        var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : false;
        return this.mod(e, t);
      }
    },
    {
      key: "cmp",
      value: function(e) {
        var t = s(e);
        return this.sign > t.sign ? 1 : this.sign < t.sign ? -1 : this.sign * this.cmpabs(e);
      }
    },
    {
      key: "cmpabs",
      value: function(e) {
        var t = s(e), i = this.mag > 0 ? this.layer : -this.layer, a = t.mag > 0 ? t.layer : -t.layer;
        return i > a ? 1 : i < a ? -1 : this.mag > t.mag ? 1 : this.mag < t.mag ? -1 : 0;
      }
    },
    {
      key: "compare",
      value: function(e) {
        return this.cmp(e);
      }
    },
    {
      key: "isNan",
      value: function() {
        return isNaN(this.sign) || isNaN(this.layer) || isNaN(this.mag);
      }
    },
    {
      key: "isFinite",
      value: (function(n) {
        function e() {
          return n.apply(this, arguments);
        }
        return e.toString = function() {
          return n.toString();
        }, e;
      })(function() {
        return isFinite(this.sign) && isFinite(this.layer) && isFinite(this.mag);
      })
    },
    {
      key: "eq",
      value: function(e) {
        var t = s(e);
        return this.sign === t.sign && this.layer === t.layer && this.mag === t.mag;
      }
    },
    {
      key: "equals",
      value: function(e) {
        return this.eq(e);
      }
    },
    {
      key: "neq",
      value: function(e) {
        return !this.eq(e);
      }
    },
    {
      key: "notEquals",
      value: function(e) {
        return this.neq(e);
      }
    },
    {
      key: "lt",
      value: function(e) {
        return this.cmp(e) === -1;
      }
    },
    {
      key: "lte",
      value: function(e) {
        return !this.gt(e);
      }
    },
    {
      key: "gt",
      value: function(e) {
        return this.cmp(e) === 1;
      }
    },
    {
      key: "gte",
      value: function(e) {
        return !this.lt(e);
      }
    },
    {
      key: "max",
      value: function(e) {
        var t = s(e);
        return this.lt(t) ? new r2(t) : new r2(this);
      }
    },
    {
      key: "min",
      value: function(e) {
        var t = s(e);
        return this.gt(t) ? new r2(t) : new r2(this);
      }
    },
    {
      key: "maxabs",
      value: function(e) {
        var t = s(e);
        return this.cmpabs(t) < 0 ? new r2(t) : new r2(this);
      }
    },
    {
      key: "minabs",
      value: function(e) {
        var t = s(e);
        return this.cmpabs(t) > 0 ? new r2(t) : new r2(this);
      }
    },
    {
      key: "clamp",
      value: function(e, t) {
        return this.max(e).min(t);
      }
    },
    {
      key: "clampMin",
      value: function(e) {
        return this.max(e);
      }
    },
    {
      key: "clampMax",
      value: function(e) {
        return this.min(e);
      }
    },
    {
      key: "cmp_tolerance",
      value: function(e, t) {
        var i = s(e);
        return this.eq_tolerance(i, t) ? 0 : this.cmp(i);
      }
    },
    {
      key: "compare_tolerance",
      value: function(e, t) {
        return this.cmp_tolerance(e, t);
      }
    },
    {
      key: "eq_tolerance",
      value: function(e, t) {
        var i = s(e);
        if (t == null && (t = 1e-7), this.sign !== i.sign || Math.abs(this.layer - i.layer) > 1) return false;
        var a = this.mag, l = i.mag;
        return this.layer > i.layer && (l = ie(l)), this.layer < i.layer && (a = ie(a)), Math.abs(a - l) <= t * Math.max(Math.abs(a), Math.abs(l));
      }
    },
    {
      key: "equals_tolerance",
      value: function(e, t) {
        return this.eq_tolerance(e, t);
      }
    },
    {
      key: "neq_tolerance",
      value: function(e, t) {
        return !this.eq_tolerance(e, t);
      }
    },
    {
      key: "notEquals_tolerance",
      value: function(e, t) {
        return this.neq_tolerance(e, t);
      }
    },
    {
      key: "lt_tolerance",
      value: function(e, t) {
        var i = s(e);
        return !this.eq_tolerance(i, t) && this.lt(i);
      }
    },
    {
      key: "lte_tolerance",
      value: function(e, t) {
        var i = s(e);
        return this.eq_tolerance(i, t) || this.lt(i);
      }
    },
    {
      key: "gt_tolerance",
      value: function(e, t) {
        var i = s(e);
        return !this.eq_tolerance(i, t) && this.gt(i);
      }
    },
    {
      key: "gte_tolerance",
      value: function(e, t) {
        var i = s(e);
        return this.eq_tolerance(i, t) || this.gt(i);
      }
    },
    {
      key: "pLog10",
      value: function() {
        return this.lt(r2.dZero) ? c(0, 0, 0) : this.log10();
      }
    },
    {
      key: "absLog10",
      value: function() {
        return this.sign === 0 ? new r2(r2.dNaN) : this.layer > 0 ? m(Math.sign(this.mag), this.layer - 1, Math.abs(this.mag)) : m(1, 0, Math.log10(this.mag));
      }
    },
    {
      key: "log10",
      value: function() {
        return this.sign <= 0 ? new r2(r2.dNaN) : this.layer > 0 ? m(Math.sign(this.mag), this.layer - 1, Math.abs(this.mag)) : m(this.sign, 0, Math.log10(this.mag));
      }
    },
    {
      key: "log",
      value: function(e) {
        return e = s(e), this.sign <= 0 ? new r2(r2.dNaN) : e.sign <= 0 ? new r2(r2.dNaN) : e.sign === 1 && e.layer === 0 && e.mag === 1 ? new r2(r2.dNaN) : this.layer === 0 && e.layer === 0 ? m(this.sign, 0, Math.log(this.mag) / Math.log(e.mag)) : r2.div(this.log10(), e.log10());
      }
    },
    {
      key: "log2",
      value: function() {
        return this.sign <= 0 ? new r2(r2.dNaN) : this.layer === 0 ? m(this.sign, 0, Math.log2(this.mag)) : this.layer === 1 ? m(Math.sign(this.mag), 0, Math.abs(this.mag) * 3.321928094887362) : this.layer === 2 ? m(Math.sign(this.mag), 1, Math.abs(this.mag) + 0.5213902276543247) : m(Math.sign(this.mag), this.layer - 1, Math.abs(this.mag));
      }
    },
    {
      key: "ln",
      value: function() {
        return this.sign <= 0 ? new r2(r2.dNaN) : this.layer === 0 ? m(this.sign, 0, Math.log(this.mag)) : this.layer === 1 ? m(Math.sign(this.mag), 0, Math.abs(this.mag) * 2.302585092994046) : this.layer === 2 ? m(Math.sign(this.mag), 1, Math.abs(this.mag) + 0.36221568869946325) : m(Math.sign(this.mag), this.layer - 1, Math.abs(this.mag));
      }
    },
    {
      key: "logarithm",
      value: function(e) {
        return this.log(e);
      }
    },
    {
      key: "pow",
      value: function(e) {
        var t = s(e), i = new r2(this), a = new r2(t);
        if (i.sign === 0) return a.eq(0) ? c(1, 0, 1) : i;
        if (i.sign === 1 && i.layer === 0 && i.mag === 1) return i;
        if (a.sign === 0) return c(1, 0, 1);
        if (a.sign === 1 && a.layer === 0 && a.mag === 1) return i;
        var l = i.absLog10().mul(a).pow10();
        return this.sign === -1 ? Math.abs(a.toNumber() % 2) % 2 === 1 ? l.neg() : Math.abs(a.toNumber() % 2) % 2 === 0 ? l : new r2(r2.dNaN) : l;
      }
    },
    {
      key: "pow10",
      value: function() {
        if (this.eq(r2.dInf)) return new r2(r2.dInf);
        if (this.eq(r2.dNegInf)) return c(0, 0, 0);
        if (!Number.isFinite(this.layer) || !Number.isFinite(this.mag)) return new r2(r2.dNaN);
        var e = new r2(this);
        if (e.layer === 0) {
          var t = Math.pow(10, e.sign * e.mag);
          if (Number.isFinite(t) && Math.abs(t) >= 0.1) return m(1, 0, t);
          if (e.sign === 0) return c(1, 0, 1);
          e = c(e.sign, e.layer + 1, Math.log10(e.mag));
        }
        return e.sign > 0 && e.mag >= 0 ? m(e.sign, e.layer + 1, e.mag) : e.sign < 0 && e.mag >= 0 ? m(-e.sign, e.layer + 1, -e.mag) : c(1, 0, 1);
      }
    },
    {
      key: "pow_base",
      value: function(e) {
        return s(e).pow(this);
      }
    },
    {
      key: "root",
      value: function(e) {
        var t = s(e);
        return this.lt(0) && t.mod(2, true).eq(1) ? this.neg().root(t).neg() : this.pow(t.recip());
      }
    },
    {
      key: "factorial",
      value: function() {
        return this.mag < 0 ? this.add(1).gamma() : this.layer === 0 ? this.add(1).gamma() : this.layer === 1 ? r2.exp(r2.mul(this, r2.ln(this).sub(1))) : r2.exp(this);
      }
    },
    {
      key: "gamma",
      value: function() {
        if (this.mag < 0) return this.recip();
        if (this.layer === 0) {
          if (this.lt(c(1, 0, 24))) return r2.fromNumber(ke(this.sign * this.mag));
          var e = this.mag - 1, t = 0.9189385332046727;
          t = t + (e + 0.5) * Math.log(e), t = t - e;
          var i = e * e, a = e, l = 12 * a, f = 1 / l, g = t + f;
          if (g === t || (t = g, a = a * i, l = 360 * a, f = 1 / l, g = t - f, g === t)) return r2.exp(t);
          t = g, a = a * i, l = 1260 * a;
          var h = 1 / l;
          return t = t + h, a = a * i, l = 1680 * a, h = 1 / l, t = t - h, r2.exp(t);
        } else return this.layer === 1 ? r2.exp(r2.mul(this, r2.ln(this).sub(1))) : r2.exp(this);
      }
    },
    {
      key: "lngamma",
      value: function() {
        return this.gamma().ln();
      }
    },
    {
      key: "exp",
      value: function() {
        return this.mag < 0 ? c(1, 0, 1) : this.layer === 0 && this.mag <= 709.7 ? r2.fromNumber(Math.exp(this.sign * this.mag)) : this.layer === 0 ? m(1, 1, this.sign * Math.log10(Math.E) * this.mag) : this.layer === 1 ? m(1, 2, this.sign * (Math.log10(0.4342944819032518) + this.mag)) : m(1, this.layer + 1, this.sign * this.mag);
      }
    },
    {
      key: "sqr",
      value: function() {
        return this.pow(2);
      }
    },
    {
      key: "sqrt",
      value: function() {
        if (this.layer === 0) return r2.fromNumber(Math.sqrt(this.sign * this.mag));
        if (this.layer === 1) return m(1, 2, Math.log10(this.mag) - 0.3010299956639812);
        var e = r2.div(c(this.sign, this.layer - 1, this.mag), c(1, 0, 2));
        return e.layer += 1, e.normalize(), e;
      }
    },
    {
      key: "cube",
      value: function() {
        return this.pow(3);
      }
    },
    {
      key: "cbrt",
      value: function() {
        return this.lt(0) ? this.neg().pow(1 / 3).neg() : this.pow(1 / 3);
      }
    },
    {
      key: "tetrate",
      value: function() {
        var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 2, t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : c(1, 0, 1), i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false;
        if (e === 1) return r2.pow(this, t);
        if (e === 0) return new r2(t);
        if (this.eq(r2.dOne)) return c(1, 0, 1);
        if (this.eq(-1)) return r2.pow(this, t);
        if (e === Number.POSITIVE_INFINITY) {
          var a = this.toNumber();
          if (a <= 1.444667861009766 && a >= 0.06598803584531254) {
            var l = r2.ln(this).neg(), f = l.lambertw().div(l);
            if (a < 1) return f;
            var g = l.lambertw(false).div(l);
            return a > 1.444667861009099 && (f = g = r2.fromNumber(Math.E)), t = s(t), t.eq(g) ? g : t.lt(g) ? f : new r2(r2.dInf);
          } else return a > 1.444667861009766 ? new r2(r2.dInf) : new r2(r2.dNaN);
        }
        if (this.eq(r2.dZero)) {
          var h = Math.abs((e + 1) % 2);
          return h > 1 && (h = 2 - h), r2.fromNumber(h);
        }
        if (e < 0) return r2.iteratedlog(t, this, -e, i);
        t = new r2(t);
        var v = e;
        e = Math.trunc(e);
        var u = v - e;
        if (this.gt(r2.dZero) && (this.lt(1) || this.lte(1.444667861009766) && t.lte(r2.ln(this).neg().lambertw(false).div(r2.ln(this).neg()))) && (v > 1e4 || !i)) {
          var M = Math.min(1e4, e);
          t.eq(r2.dOne) ? t = this.pow(u) : this.lt(1) ? t = t.pow(1 - u).mul(this.pow(t).pow(u)) : t = t.layeradd(u, this);
          for (var x = 0; x < M; ++x) {
            var w = t;
            if (t = this.pow(t), w.eq(t)) return t;
          }
          return v > 1e4 && Math.ceil(v) % 2 == 1 ? this.pow(t) : t;
        }
        u !== 0 && (t.eq(r2.dOne) ? this.gt(10) || i ? t = this.pow(u) : (t = r2.fromNumber(r2.tetrate_critical(this.toNumber(), u)), this.lt(2) && (t = t.sub(1).mul(this.minus(1)).plus(1))) : this.eq(10) ? t = t.layeradd10(u, i) : this.lt(1) ? t = t.pow(1 - u).mul(this.pow(t).pow(u)) : t = t.layeradd(u, this, i));
        for (var o = 0; o < e; ++o) {
          if (t = this.pow(t), !isFinite(t.layer) || !isFinite(t.mag)) return t.normalize();
          if (t.layer - this.layer > 3) return c(t.sign, t.layer + (e - o - 1), t.mag);
          if (o > 1e4) return t;
        }
        return t;
      }
    },
    {
      key: "iteratedexp",
      value: function() {
        var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 2, t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : c(1, 0, 1), i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false;
        return this.tetrate(e, t, i);
      }
    },
    {
      key: "iteratedlog",
      value: function() {
        var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 10, t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 1, i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false;
        if (t < 0) return r2.tetrate(e, -t, this, i);
        e = s(e);
        var a = r2.fromDecimal(this), l = t;
        t = Math.trunc(t);
        var f = l - t;
        if (a.layer - e.layer > 3) {
          var g = Math.min(t, a.layer - e.layer - 3);
          t -= g, a.layer -= g;
        }
        for (var h = 0; h < t; ++h) {
          if (a = a.log(e), !isFinite(a.layer) || !isFinite(a.mag)) return a.normalize();
          if (h > 1e4) return a;
        }
        return f > 0 && f < 1 && (e.eq(10) ? a = a.layeradd10(-f, i) : a = a.layeradd(-f, e, i)), a;
      }
    },
    {
      key: "slog",
      value: function() {
        for (var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 10, t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 100, i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false, a = 1e-3, l = false, f = false, g = this.slog_internal(e, i).toNumber(), h = 1; h < t; ++h) {
          var u = new r2(e).tetrate(g, r2.dOne, i).gt(this);
          if (h > 1 && f != u && (l = true), f = u, l ? a /= 2 : a *= 2, a = Math.abs(a) * (u ? -1 : 1), g += a, a === 0) break;
        }
        return r2.fromNumber(g);
      }
    },
    {
      key: "slog_internal",
      value: function() {
        var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 10, t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : false;
        if (e = s(e), e.lte(r2.dZero)) return new r2(r2.dNaN);
        if (e.eq(r2.dOne)) return new r2(r2.dNaN);
        if (e.lt(r2.dOne)) return this.eq(r2.dOne) ? c(0, 0, 0) : this.eq(r2.dZero) ? c(-1, 0, 1) : new r2(r2.dNaN);
        if (this.mag < 0 || this.eq(r2.dZero)) return c(-1, 0, 1);
        if (e.lt(1.444667861009766)) {
          var i = r2.ln(e).neg(), a = i.lambertw().div(i);
          if (this.eq(a)) return new r2(r2.dInf);
          if (this.gt(a)) return new r2(r2.dNaN);
        }
        var l = 0, f = r2.fromDecimal(this);
        if (f.layer - e.layer > 3) {
          var g = f.layer - e.layer - 3;
          l += g, f.layer -= g;
        }
        for (var h = 0; h < 100; ++h) if (f.lt(r2.dZero)) f = r2.pow(e, f), l -= 1;
        else {
          if (f.lte(r2.dOne)) return t ? r2.fromNumber(l + f.toNumber() - 1) : r2.fromNumber(l + r2.slog_critical(e.toNumber(), f.toNumber()));
          l += 1, f = r2.log(f, e);
        }
        return r2.fromNumber(l);
      }
    },
    {
      key: "layeradd10",
      value: function(e) {
        var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : false;
        e = r2.fromValue_noAlloc(e).toNumber();
        var i = r2.fromDecimal(this);
        if (e >= 1) {
          i.mag < 0 && i.layer > 0 ? (i.sign = 0, i.mag = 0, i.layer = 0) : i.sign === -1 && i.layer == 0 && (i.sign = 1, i.mag = -i.mag);
          var a = Math.trunc(e);
          e -= a, i.layer += a;
        }
        if (e <= -1) {
          var l = Math.trunc(e);
          if (e -= l, i.layer += l, i.layer < 0) for (var f = 0; f < 100; ++f) {
            if (i.layer++, i.mag = Math.log10(i.mag), !isFinite(i.mag)) return i.sign === 0 && (i.sign = 1), i.layer < 0 && (i.layer = 0), i.normalize();
            if (i.layer >= 0) break;
          }
        }
        for (; i.layer < 0; ) i.layer++, i.mag = Math.log10(i.mag);
        return i.sign === 0 && (i.sign = 1, i.mag === 0 && i.layer >= 1 && (i.layer -= 1, i.mag = 1)), i.normalize(), e !== 0 ? i.layeradd(e, 10, t) : i;
      }
    },
    {
      key: "layeradd",
      value: function(e, t) {
        var i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false, a = s(t);
        if (a.gt(1) && a.lte(1.444667861009766)) {
          var l = r2.excess_slog(this, t, i), f = l[0].toNumber(), g = l[1], h = f + e, v = r2.ln(t).neg(), u = v.lambertw().div(v), M = v.lambertw(false).div(v), x = r2.dOne;
          g == 1 ? x = u.mul(M).sqrt() : g == 2 && (x = M.mul(2));
          var w = a.pow(x), o = Math.floor(h), F = h - o, A = x.pow(1 - F).mul(w.pow(F));
          return r2.tetrate(a, o, A, i);
        }
        var S = this.slog(t, 100, i).toNumber() + e;
        return S >= 0 ? r2.tetrate(t, S, r2.dOne, i) : Number.isFinite(S) ? S >= -1 ? r2.log(r2.tetrate(t, S + 1, r2.dOne, i), t) : r2.log(r2.log(r2.tetrate(t, S + 2, r2.dOne, i), t), t) : new r2(r2.dNaN);
      }
    },
    {
      key: "lambertw",
      value: function() {
        var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : true;
        return this.lt(-0.3678794411710499) ? new r2(r2.dNaN) : e ? this.abs().lt("1e-300") ? new r2(this) : this.mag < 0 ? r2.fromNumber(ae(this.toNumber())) : this.layer === 0 ? r2.fromNumber(ae(this.sign * this.mag)) : this.lt("eee15") ? he(this) : this.ln() : this.sign === 1 ? new r2(r2.dNaN) : this.layer === 0 ? r2.fromNumber(ae(this.sign * this.mag, 1e-10, false)) : this.layer == 1 ? he(this, 1e-10, false) : this.neg().recip().lambertw().neg();
      }
    },
    {
      key: "ssqrt",
      value: function() {
        return this.linear_sroot(2);
      }
    },
    {
      key: "linear_sroot",
      value: function(e) {
        if (e == 1) return this;
        if (this.eq(r2.dInf)) return new r2(r2.dInf);
        if (!this.isFinite()) return new r2(r2.dNaN);
        if (e > 0 && e < 1) return this.root(e);
        if (e > -2 && e < -1) return r2.fromNumber(e).add(2).pow(this.recip());
        if (e <= 0) return new r2(r2.dNaN);
        if (e == Number.POSITIVE_INFINITY) {
          var t = this.toNumber();
          return t < Math.E && t > Me ? this.pow(this.recip()) : new r2(r2.dNaN);
        }
        if (this.eq(1)) return c(1, 0, 1);
        if (this.lt(0)) return new r2(r2.dNaN);
        if (this.lte("1ee-16")) return e % 2 == 1 ? new r2(this) : new r2(r2.dNaN);
        if (this.gt(1)) {
          var i = r2.dTen;
          this.gte(r2.tetrate(10, e, 1, true)) && (i = this.iteratedlog(10, e - 1, true)), e <= 1 && (i = this.root(e));
          for (var a = r2.dZero, l = i.layer, f = i.iteratedlog(10, l, true), g = f, h = f.div(2), v = true; v; ) h = a.add(f).div(2), r2.iteratedexp(10, l, h, true).tetrate(e, 1, true).gt(this) ? f = h : a = h, h.eq(g) ? v = false : g = h;
          return r2.iteratedexp(10, l, h, true);
        } else {
          for (var u = 1, M = m(1, 10, 1), x = m(1, 10, 1), w = m(1, 10, 1), o = m(1, 1, -16), F = r2.dZero, A = m(1, 10, 1), d = o.pow10().recip(), S = r2.dZero, p = d, q = d, I = Math.ceil(e) % 2 == 0, N = 0, y = m(1, 10, 1), V = false, C = r2.dZero, D = false; u < 4; ) {
            if (u == 2) {
              if (I) break;
              w = m(1, 10, 1), o = M, u = 3, A = m(1, 10, 1), y = m(1, 10, 1);
            }
            for (V = false; o.neq(w); ) {
              if (C = o, o.pow10().recip().tetrate(e, 1, true).eq(1) && o.pow10().recip().lt(0.4)) d = o.pow10().recip(), p = o.pow10().recip(), q = o.pow10().recip(), S = r2.dZero, N = -1, u == 3 && (y = o);
              else if (o.pow10().recip().tetrate(e, 1, true).eq(o.pow10().recip()) && !I && o.pow10().recip().lt(0.4)) d = o.pow10().recip(), p = o.pow10().recip(), q = o.pow10().recip(), S = r2.dZero, N = 0;
              else if (o.pow10().recip().tetrate(e, 1, true).eq(o.pow10().recip().mul(2).tetrate(e, 1, true))) d = o.pow10().recip(), p = r2.dZero, q = d.mul(2), S = d, I ? N = -1 : N = 0;
              else {
                for (F = o.mul(12e-17), d = o.pow10().recip(), p = o.add(F).pow10().recip(), S = d.sub(p), q = d.add(S); p.tetrate(e, 1, true).eq(d.tetrate(e, 1, true)) || q.tetrate(e, 1, true).eq(d.tetrate(e, 1, true)) || p.gte(d) || q.lte(d); ) F = F.mul(2), p = o.add(F).pow10().recip(), S = d.sub(p), q = d.add(S);
                if ((u == 1 && q.tetrate(e, 1, true).gt(d.tetrate(e, 1, true)) && p.tetrate(e, 1, true).gt(d.tetrate(e, 1, true)) || u == 3 && q.tetrate(e, 1, true).lt(d.tetrate(e, 1, true)) && p.tetrate(e, 1, true).lt(d.tetrate(e, 1, true))) && (y = o), q.tetrate(e, 1, true).lt(d.tetrate(e, 1, true))) N = -1;
                else if (I) N = 1;
                else if (u == 3 && o.gt_tolerance(M, 1e-8)) N = 0;
                else {
                  for (; p.tetrate(e, 1, true).eq_tolerance(d.tetrate(e, 1, true), 1e-8) || q.tetrate(e, 1, true).eq_tolerance(d.tetrate(e, 1, true), 1e-8) || p.gte(d) || q.lte(d); ) F = F.mul(2), p = o.add(F).pow10().recip(), S = d.sub(p), q = d.add(S);
                  q.tetrate(e, 1, true).sub(d.tetrate(e, 1, true)).lt(d.tetrate(e, 1, true).sub(p.tetrate(e, 1, true))) ? N = 0 : N = 1;
                }
              }
              if (N == -1 && (D = true), u == 1 && N == 1 || u == 3 && N != 0) if (w.eq(m(1, 10, 1))) o = o.mul(2);
              else {
                var Y = false;
                if (V && (N == 1 && u == 1 || N == -1 && u == 3) && (Y = true), o = o.add(w).div(2), Y) break;
              }
              else if (w.eq(m(1, 10, 1))) w = o, o = o.div(2);
              else {
                var L = false;
                if (V && (N == 1 && u == 1 || N == -1 && u == 3) && (L = true), w = w.sub(A), o = o.sub(A), L) break;
              }
              if (w.sub(o).div(2).abs().gt(A.mul(1.5)) && (V = true), A = w.sub(o).div(2).abs(), o.gt("1e18") || o.eq(C)) break;
            }
            if (o.gt("1e18") || !D || y == m(1, 10, 1)) break;
            u == 1 ? M = y : u == 3 && (x = y), u++;
          }
          w = M, o = m(1, 1, -18);
          for (var G = o, E = r2.dZero, X = true; X; ) if (w.eq(m(1, 10, 1)) ? E = o.mul(2) : E = w.add(o).div(2), r2.pow(10, E).recip().tetrate(e, 1, true).gt(this) ? o = E : w = E, E.eq(G) ? X = false : G = E, o.gt("1e18")) return new r2(r2.dNaN);
          if (E.eq_tolerance(M, 1e-15)) {
            if (x.eq(m(1, 10, 1))) return new r2(r2.dNaN);
            for (w = m(1, 10, 1), o = x, G = o, E = r2.dZero, X = true; X; ) if (w.eq(m(1, 10, 1)) ? E = o.mul(2) : E = w.add(o).div(2), r2.pow(10, E).recip().tetrate(e, 1, true).gt(this) ? o = E : w = E, E.eq(G) ? X = false : G = E, o.gt("1e18")) return new r2(r2.dNaN);
            return E.pow10().recip();
          } else return E.pow10().recip();
        }
      }
    },
    {
      key: "pentate",
      value: function() {
        var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 2, t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : c(1, 0, 1), i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false;
        t = new r2(t);
        var a = e;
        e = Math.floor(e);
        var l = a - e, f = r2.dZero, g = r2.dZero;
        if (l !== 0) if (t.eq(r2.dOne)) ++e, t = r2.fromNumber(l);
        else return this.pentate(t.penta_log(this, void 0, i).plus(a).toNumber(), 1, i);
        if (e > 0) for (var h = 0; h < e; ) {
          if (g = f, f = t, t = this.tetrate(t.toNumber(), r2.dOne, i), ++h, this.gt(0) && this.lte(1) && t.gt(0) && t.lte(1)) return this.tetrate(e - h, t, i);
          if (t.eq(f) || t.eq(g) && h % 2 == e % 2 || !isFinite(t.layer) || !isFinite(t.mag)) return t.normalize();
          if (h > 1e4) return t;
        }
        else for (var v = 0; v < -e; ++v) {
          if (f = t, t = t.slog(this, void 0, i), t.eq(f) || !isFinite(t.layer) || !isFinite(t.mag)) return t.normalize();
          if (v > 100) return t;
        }
        return t;
      }
    },
    {
      key: "penta_log",
      value: function() {
        var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 10, t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 100, i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false;
        if (e = new r2(e), e.lte(1)) return new r2(r2.dNaN);
        if (this.eq(1)) return c(0, 0, 0);
        if (this.eq(r2.dInf)) return new r2(r2.dInf);
        var a = new r2(1), l = 0, f = 1;
        if (this.lt(-1)) {
          if (this.lte(-2)) return new r2(r2.dNaN);
          var g = e.tetrate(this.toNumber(), 1, i);
          if (this.eq(g)) return new r2(r2.dNegInf);
          if (this.gt(g)) return new r2(r2.dNaN);
        }
        if (this.gt(1)) {
          for (; a.lt(this); ) if (l++, a = r2.tetrate(e, a.toNumber(), 1, i), l > 1e3) return new r2(r2.dNaN);
        } else for (; a.gt(this); ) if (l--, a = r2.slog(a, e, i), l > 100) return new r2(r2.dNaN);
        for (var h = 1; h < t; ++h) {
          var v = e.pentate(l, r2.dOne, i);
          if (v.eq(this)) break;
          var u = v.gt(this);
          if (f = Math.abs(f) * (u ? -1 : 1), l += f, f /= 2, f === 0) break;
        }
        return r2.fromNumber(l);
      }
    },
    {
      key: "linear_penta_root",
      value: function(e) {
        return e == 1 ? this : e < 0 ? new r2(r2.dNaN) : this.eq(r2.dInf) ? new r2(r2.dInf) : this.isFinite() ? e > 0 && e < 1 ? this.root(e) : this.eq(1) ? c(1, 0, 1) : this.lt(0) ? new r2(r2.dNaN) : this.lt(1) ? this.linear_sroot(e) : r2.increasingInverse(function(t) {
          return r2.pentate(t, e, 1, true);
        })(this) : new r2(r2.dNaN);
      }
    },
    {
      key: "sin",
      value: function() {
        return this.mag < 0 ? new r2(this) : this.layer === 0 ? r2.fromNumber(Math.sin(this.sign * this.mag)) : c(0, 0, 0);
      }
    },
    {
      key: "cos",
      value: function() {
        return this.mag < 0 ? c(1, 0, 1) : this.layer === 0 ? r2.fromNumber(Math.cos(this.sign * this.mag)) : c(0, 0, 0);
      }
    },
    {
      key: "tan",
      value: function() {
        return this.mag < 0 ? new r2(this) : this.layer === 0 ? r2.fromNumber(Math.tan(this.sign * this.mag)) : c(0, 0, 0);
      }
    },
    {
      key: "asin",
      value: function() {
        return this.mag < 0 ? new r2(this) : this.layer === 0 ? r2.fromNumber(Math.asin(this.sign * this.mag)) : new r2(r2.dNaN);
      }
    },
    {
      key: "acos",
      value: function() {
        return this.mag < 0 ? r2.fromNumber(Math.acos(this.toNumber())) : this.layer === 0 ? r2.fromNumber(Math.acos(this.sign * this.mag)) : new r2(r2.dNaN);
      }
    },
    {
      key: "atan",
      value: function() {
        return this.mag < 0 ? new r2(this) : this.layer === 0 ? r2.fromNumber(Math.atan(this.sign * this.mag)) : r2.fromNumber(Math.atan(this.sign * (1 / 0)));
      }
    },
    {
      key: "sinh",
      value: function() {
        return this.exp().sub(this.negate().exp()).div(2);
      }
    },
    {
      key: "cosh",
      value: function() {
        return this.exp().add(this.negate().exp()).div(2);
      }
    },
    {
      key: "tanh",
      value: function() {
        return this.sinh().div(this.cosh());
      }
    },
    {
      key: "asinh",
      value: function() {
        return r2.ln(this.add(this.sqr().add(1).sqrt()));
      }
    },
    {
      key: "acosh",
      value: function() {
        return r2.ln(this.add(this.sqr().sub(1).sqrt()));
      }
    },
    {
      key: "atanh",
      value: function() {
        return this.abs().gte(1) ? new r2(r2.dNaN) : r2.ln(this.add(1).div(r2.fromNumber(1).sub(this))).div(2);
      }
    },
    {
      key: "ascensionPenalty",
      value: function(e) {
        return e === 0 ? new r2(this) : this.root(r2.pow(10, e));
      }
    },
    {
      key: "egg",
      value: function() {
        return this.add(9);
      }
    },
    {
      key: "lessThanOrEqualTo",
      value: function(e) {
        return this.cmp(e) < 1;
      }
    },
    {
      key: "lessThan",
      value: function(e) {
        return this.cmp(e) < 0;
      }
    },
    {
      key: "greaterThanOrEqualTo",
      value: function(e) {
        return this.cmp(e) > -1;
      }
    },
    {
      key: "greaterThan",
      value: function(e) {
        return this.cmp(e) > 0;
      }
    }
  ], [
    {
      key: "fromComponents",
      value: function(e, t, i) {
        return new r2().fromComponents(e, t, i);
      }
    },
    {
      key: "fromComponents_noNormalize",
      value: function(e, t, i) {
        return new r2().fromComponents_noNormalize(e, t, i);
      }
    },
    {
      key: "fromMantissaExponent",
      value: function(e, t) {
        return new r2().fromMantissaExponent(e, t);
      }
    },
    {
      key: "fromMantissaExponent_noNormalize",
      value: function(e, t) {
        return new r2().fromMantissaExponent_noNormalize(e, t);
      }
    },
    {
      key: "fromDecimal",
      value: function(e) {
        return new r2().fromDecimal(e);
      }
    },
    {
      key: "fromNumber",
      value: function(e) {
        return new r2().fromNumber(e);
      }
    },
    {
      key: "fromString",
      value: function(e) {
        var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : false;
        return new r2().fromString(e, t);
      }
    },
    {
      key: "fromValue",
      value: function(e) {
        return new r2().fromValue(e);
      }
    },
    {
      key: "fromValue_noAlloc",
      value: function(e) {
        if (e instanceof r2) return e;
        if (typeof e == "string") {
          var t = r2.fromStringCache.get(e);
          return t !== void 0 ? t : r2.fromString(e);
        } else return typeof e == "number" ? r2.fromNumber(e) : c(0, 0, 0);
      }
    },
    {
      key: "abs",
      value: function(e) {
        return s(e).abs();
      }
    },
    {
      key: "neg",
      value: function(e) {
        return s(e).neg();
      }
    },
    {
      key: "negate",
      value: function(e) {
        return s(e).neg();
      }
    },
    {
      key: "negated",
      value: function(e) {
        return s(e).neg();
      }
    },
    {
      key: "sign",
      value: function(e) {
        return s(e).sign;
      }
    },
    {
      key: "sgn",
      value: function(e) {
        return s(e).sign;
      }
    },
    {
      key: "round",
      value: function(e) {
        return s(e).round();
      }
    },
    {
      key: "floor",
      value: function(e) {
        return s(e).floor();
      }
    },
    {
      key: "ceil",
      value: function(e) {
        return s(e).ceil();
      }
    },
    {
      key: "trunc",
      value: function(e) {
        return s(e).trunc();
      }
    },
    {
      key: "add",
      value: function(e, t) {
        return s(e).add(t);
      }
    },
    {
      key: "plus",
      value: function(e, t) {
        return s(e).add(t);
      }
    },
    {
      key: "sub",
      value: function(e, t) {
        return s(e).sub(t);
      }
    },
    {
      key: "subtract",
      value: function(e, t) {
        return s(e).sub(t);
      }
    },
    {
      key: "minus",
      value: function(e, t) {
        return s(e).sub(t);
      }
    },
    {
      key: "mul",
      value: function(e, t) {
        return s(e).mul(t);
      }
    },
    {
      key: "multiply",
      value: function(e, t) {
        return s(e).mul(t);
      }
    },
    {
      key: "times",
      value: function(e, t) {
        return s(e).mul(t);
      }
    },
    {
      key: "div",
      value: function(e, t) {
        return s(e).div(t);
      }
    },
    {
      key: "divide",
      value: function(e, t) {
        return s(e).div(t);
      }
    },
    {
      key: "recip",
      value: function(e) {
        return s(e).recip();
      }
    },
    {
      key: "reciprocal",
      value: function(e) {
        return s(e).recip();
      }
    },
    {
      key: "reciprocate",
      value: function(e) {
        return s(e).reciprocate();
      }
    },
    {
      key: "mod",
      value: function(e, t) {
        var i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false;
        return s(e).mod(t, i);
      }
    },
    {
      key: "modulo",
      value: function(e, t) {
        var i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false;
        return s(e).modulo(t, i);
      }
    },
    {
      key: "modular",
      value: function(e, t) {
        var i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false;
        return s(e).modular(t, i);
      }
    },
    {
      key: "cmp",
      value: function(e, t) {
        return s(e).cmp(t);
      }
    },
    {
      key: "cmpabs",
      value: function(e, t) {
        return s(e).cmpabs(t);
      }
    },
    {
      key: "compare",
      value: function(e, t) {
        return s(e).cmp(t);
      }
    },
    {
      key: "isNaN",
      value: (function(n) {
        function e(t) {
          return n.apply(this, arguments);
        }
        return e.toString = function() {
          return n.toString();
        }, e;
      })(function(n) {
        return n = s(n), isNaN(n.sign) || isNaN(n.layer) || isNaN(n.mag);
      })
    },
    {
      key: "isFinite",
      value: (function(n) {
        function e(t) {
          return n.apply(this, arguments);
        }
        return e.toString = function() {
          return n.toString();
        }, e;
      })(function(n) {
        return n = s(n), isFinite(n.sign) && isFinite(n.layer) && isFinite(n.mag);
      })
    },
    {
      key: "eq",
      value: function(e, t) {
        return s(e).eq(t);
      }
    },
    {
      key: "equals",
      value: function(e, t) {
        return s(e).eq(t);
      }
    },
    {
      key: "neq",
      value: function(e, t) {
        return s(e).neq(t);
      }
    },
    {
      key: "notEquals",
      value: function(e, t) {
        return s(e).notEquals(t);
      }
    },
    {
      key: "lt",
      value: function(e, t) {
        return s(e).lt(t);
      }
    },
    {
      key: "lte",
      value: function(e, t) {
        return s(e).lte(t);
      }
    },
    {
      key: "gt",
      value: function(e, t) {
        return s(e).gt(t);
      }
    },
    {
      key: "gte",
      value: function(e, t) {
        return s(e).gte(t);
      }
    },
    {
      key: "max",
      value: function(e, t) {
        return s(e).max(t);
      }
    },
    {
      key: "min",
      value: function(e, t) {
        return s(e).min(t);
      }
    },
    {
      key: "minabs",
      value: function(e, t) {
        return s(e).minabs(t);
      }
    },
    {
      key: "maxabs",
      value: function(e, t) {
        return s(e).maxabs(t);
      }
    },
    {
      key: "clamp",
      value: function(e, t, i) {
        return s(e).clamp(t, i);
      }
    },
    {
      key: "clampMin",
      value: function(e, t) {
        return s(e).clampMin(t);
      }
    },
    {
      key: "clampMax",
      value: function(e, t) {
        return s(e).clampMax(t);
      }
    },
    {
      key: "cmp_tolerance",
      value: function(e, t, i) {
        return s(e).cmp_tolerance(t, i);
      }
    },
    {
      key: "compare_tolerance",
      value: function(e, t, i) {
        return s(e).cmp_tolerance(t, i);
      }
    },
    {
      key: "eq_tolerance",
      value: function(e, t, i) {
        return s(e).eq_tolerance(t, i);
      }
    },
    {
      key: "equals_tolerance",
      value: function(e, t, i) {
        return s(e).eq_tolerance(t, i);
      }
    },
    {
      key: "neq_tolerance",
      value: function(e, t, i) {
        return s(e).neq_tolerance(t, i);
      }
    },
    {
      key: "notEquals_tolerance",
      value: function(e, t, i) {
        return s(e).notEquals_tolerance(t, i);
      }
    },
    {
      key: "lt_tolerance",
      value: function(e, t, i) {
        return s(e).lt_tolerance(t, i);
      }
    },
    {
      key: "lte_tolerance",
      value: function(e, t, i) {
        return s(e).lte_tolerance(t, i);
      }
    },
    {
      key: "gt_tolerance",
      value: function(e, t, i) {
        return s(e).gt_tolerance(t, i);
      }
    },
    {
      key: "gte_tolerance",
      value: function(e, t, i) {
        return s(e).gte_tolerance(t, i);
      }
    },
    {
      key: "pLog10",
      value: function(e) {
        return s(e).pLog10();
      }
    },
    {
      key: "absLog10",
      value: function(e) {
        return s(e).absLog10();
      }
    },
    {
      key: "log10",
      value: function(e) {
        return s(e).log10();
      }
    },
    {
      key: "log",
      value: function(e, t) {
        return s(e).log(t);
      }
    },
    {
      key: "log2",
      value: function(e) {
        return s(e).log2();
      }
    },
    {
      key: "ln",
      value: function(e) {
        return s(e).ln();
      }
    },
    {
      key: "logarithm",
      value: function(e, t) {
        return s(e).logarithm(t);
      }
    },
    {
      key: "pow",
      value: function(e, t) {
        return s(e).pow(t);
      }
    },
    {
      key: "pow10",
      value: function(e) {
        return s(e).pow10();
      }
    },
    {
      key: "root",
      value: function(e, t) {
        return s(e).root(t);
      }
    },
    {
      key: "factorial",
      value: function(e, t) {
        return s(e).factorial();
      }
    },
    {
      key: "gamma",
      value: function(e, t) {
        return s(e).gamma();
      }
    },
    {
      key: "lngamma",
      value: function(e, t) {
        return s(e).lngamma();
      }
    },
    {
      key: "exp",
      value: function(e) {
        return s(e).exp();
      }
    },
    {
      key: "sqr",
      value: function(e) {
        return s(e).sqr();
      }
    },
    {
      key: "sqrt",
      value: function(e) {
        return s(e).sqrt();
      }
    },
    {
      key: "cube",
      value: function(e) {
        return s(e).cube();
      }
    },
    {
      key: "cbrt",
      value: function(e) {
        return s(e).cbrt();
      }
    },
    {
      key: "tetrate",
      value: function(e) {
        var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 2, i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : c(1, 0, 1), a = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : false;
        return s(e).tetrate(t, i, a);
      }
    },
    {
      key: "iteratedexp",
      value: function(e) {
        var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 2, i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : c(1, 0, 1), a = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : false;
        return s(e).iteratedexp(t, i, a);
      }
    },
    {
      key: "iteratedlog",
      value: function(e) {
        var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 10, i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 1, a = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : false;
        return s(e).iteratedlog(t, i, a);
      }
    },
    {
      key: "layeradd10",
      value: function(e, t) {
        var i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false;
        return s(e).layeradd10(t, i);
      }
    },
    {
      key: "layeradd",
      value: function(e, t) {
        var i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 10, a = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : false;
        return s(e).layeradd(t, i, a);
      }
    },
    {
      key: "slog",
      value: function(e) {
        var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 10, i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false;
        return s(e).slog(t, 100, i);
      }
    },
    {
      key: "lambertw",
      value: function(e, t) {
        return s(e).lambertw(t);
      }
    },
    {
      key: "ssqrt",
      value: function(e) {
        return s(e).ssqrt();
      }
    },
    {
      key: "linear_sroot",
      value: function(e, t) {
        return s(e).linear_sroot(t);
      }
    },
    {
      key: "pentate",
      value: function(e) {
        var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 2, i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : c(1, 0, 1), a = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : false;
        return s(e).pentate(t, i, a);
      }
    },
    {
      key: "penta_log",
      value: function(e) {
        var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 10, i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false;
        return s(e).penta_log(t, 100, i);
      }
    },
    {
      key: "linear_penta_root",
      value: function(e, t) {
        return s(e).linear_penta_root(t);
      }
    },
    {
      key: "sin",
      value: function(e) {
        return s(e).sin();
      }
    },
    {
      key: "cos",
      value: function(e) {
        return s(e).cos();
      }
    },
    {
      key: "tan",
      value: function(e) {
        return s(e).tan();
      }
    },
    {
      key: "asin",
      value: function(e) {
        return s(e).asin();
      }
    },
    {
      key: "acos",
      value: function(e) {
        return s(e).acos();
      }
    },
    {
      key: "atan",
      value: function(e) {
        return s(e).atan();
      }
    },
    {
      key: "sinh",
      value: function(e) {
        return s(e).sinh();
      }
    },
    {
      key: "cosh",
      value: function(e) {
        return s(e).cosh();
      }
    },
    {
      key: "tanh",
      value: function(e) {
        return s(e).tanh();
      }
    },
    {
      key: "asinh",
      value: function(e) {
        return s(e).asinh();
      }
    },
    {
      key: "acosh",
      value: function(e) {
        return s(e).acosh();
      }
    },
    {
      key: "atanh",
      value: function(e) {
        return s(e).atanh();
      }
    },
    {
      key: "affordGeometricSeries",
      value: function(e, t, i, a) {
        return this.affordGeometricSeries_core(s(e), s(t), s(i), a);
      }
    },
    {
      key: "sumGeometricSeries",
      value: function(e, t, i, a) {
        return this.sumGeometricSeries_core(e, s(t), s(i), a);
      }
    },
    {
      key: "affordArithmeticSeries",
      value: function(e, t, i, a) {
        return this.affordArithmeticSeries_core(s(e), s(t), s(i), s(a));
      }
    },
    {
      key: "sumArithmeticSeries",
      value: function(e, t, i, a) {
        return this.sumArithmeticSeries_core(s(e), s(t), s(i), s(a));
      }
    },
    {
      key: "efficiencyOfPurchase",
      value: function(e, t, i) {
        return this.efficiencyOfPurchase_core(s(e), s(t), s(i));
      }
    },
    {
      key: "randomDecimalForTesting",
      value: function(e) {
        if (Math.random() * 20 < 1) return c(0, 0, 0);
        var t = Math.random() > 0.5 ? 1 : -1;
        if (Math.random() * 20 < 1) return c(t, 0, 1);
        var i = Math.floor(Math.random() * (e + 1)), a = i === 0 ? Math.random() * 616 - 308 : Math.random() * 16;
        Math.random() > 0.9 && (a = Math.trunc(a));
        var l = Math.pow(10, a);
        return Math.random() > 0.9 && (l = Math.trunc(l)), m(t, i, l);
      }
    },
    {
      key: "affordGeometricSeries_core",
      value: function(e, t, i, a) {
        var l = t.mul(i.pow(a));
        return r2.floor(e.div(l).mul(i.sub(1)).add(1).log10().div(i.log10()));
      }
    },
    {
      key: "sumGeometricSeries_core",
      value: function(e, t, i, a) {
        return t.mul(i.pow(a)).mul(r2.sub(1, i.pow(e))).div(r2.sub(1, i));
      }
    },
    {
      key: "affordArithmeticSeries_core",
      value: function(e, t, i, a) {
        var f = t.add(a.mul(i)).sub(i.div(2)), g = f.pow(2);
        return f.neg().add(g.add(i.mul(e).mul(2)).sqrt()).div(i).floor();
      }
    },
    {
      key: "sumArithmeticSeries_core",
      value: function(e, t, i, a) {
        var l = t.add(a.mul(i));
        return e.div(2).mul(l.mul(2).plus(e.sub(1).mul(i)));
      }
    },
    {
      key: "efficiencyOfPurchase_core",
      value: function(e, t, i) {
        return e.div(t).add(e.div(i));
      }
    },
    {
      key: "slog_critical",
      value: function(e, t) {
        return e > 10 ? t - 1 : r2.critical_section(e, t, we);
      }
    },
    {
      key: "tetrate_critical",
      value: function(e, t) {
        return r2.critical_section(e, t, be);
      }
    },
    {
      key: "critical_section",
      value: function(e, t, i) {
        t *= 10, t < 0 && (t = 0), t > 10 && (t = 10), e < 2 && (e = 2), e > 10 && (e = 10);
        for (var a = 0, l = 0, f = 0; f < _.length; ++f) if (_[f] == e) {
          a = i[f][Math.floor(t)], l = i[f][Math.ceil(t)];
          break;
        } else if (_[f] < e && _[f + 1] > e) {
          var g = (e - _[f]) / (_[f + 1] - _[f]);
          a = i[f][Math.floor(t)] * (1 - g) + i[f + 1][Math.floor(t)] * g, l = i[f][Math.ceil(t)] * (1 - g) + i[f + 1][Math.ceil(t)] * g;
          break;
        }
        var h = t - Math.floor(t);
        return a <= 0 || l <= 0 ? a * (1 - h) + l * h : Math.pow(e, Math.log(a) / Math.log(e) * (1 - h) + Math.log(l) / Math.log(e) * h);
      }
    },
    {
      key: "excess_slog",
      value: function(e, t) {
        var i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false;
        e = s(e), t = s(t);
        var a = t;
        if (t = t.toNumber(), t == 1 || t <= 0) return [new r2(r2.dNaN), 0];
        if (t > 1.444667861009766) return [e.slog(t, 100, i), 0];
        var l = r2.ln(t).neg(), f = l.lambertw().div(l), g = r2.dInf;
        if (t > 1 && (g = l.lambertw(false).div(l)), t > 1.444667861009099 && (f = g = r2.fromNumber(Math.E)), e.lt(f)) return [e.slog(t, 100, i), 0];
        if (e.eq(f)) return [new r2(r2.dInf), 0];
        if (e.eq(g)) return [new r2(r2.dNegInf), 2];
        if (e.gt(g)) {
          var h = g.mul(2), v = a.pow(h), u = 0;
          if (e.gte(h) && e.lt(v)) u = 0;
          else if (e.gte(v)) {
            var M = v;
            for (u = 1; M.lt(e); ) if (M = a.pow(M), u = u + 1, M.layer > 3) {
              var x = Math.floor(e.layer - M.layer + 1);
              M = a.iteratedexp(x, M, i), u = u + x;
            }
            M.gt(e) && (M = M.log(t), u = u - 1);
          } else if (e.lt(h)) {
            var w = h;
            for (u = 0; w.gt(e); ) w = w.log(t), u = u - 1;
          }
          for (var o = 0, F = 0, A = 0.5, d = h, S = r2.dZero; A > 1e-16; ) {
            if (F = o + A, d = h.pow(1 - F).mul(v.pow(F)), S = r2.iteratedexp(t, u, d), S.eq(e)) return [new r2(u + F), 2];
            S.lt(e) && (o += A), A /= 2;
          }
          return S.neq_tolerance(e, 1e-7) ? [new r2(r2.dNaN), 0] : [new r2(u + o), 2];
        }
        if (e.lt(g) && e.gt(f)) {
          var p = f.mul(g).sqrt(), q = a.pow(p), I = 0;
          if (e.lte(p) && e.gt(q)) I = 0;
          else if (e.lte(q)) {
            var N = q;
            for (I = 1; N.gt(e); ) N = a.pow(N), I = I + 1;
            N.lt(e) && (N = N.log(t), I = I - 1);
          } else if (e.gt(p)) {
            var y = p;
            for (I = 0; y.lt(e); ) y = y.log(t), I = I - 1;
          }
          for (var V = 0, C = 0, D = 0.5, Y = p, L = r2.dZero; D > 1e-16; ) {
            if (C = V + D, Y = p.pow(1 - C).mul(q.pow(C)), L = r2.iteratedexp(t, I, Y), L.eq(e)) return [new r2(I + C), 1];
            L.gt(e) && (V += D), D /= 2;
          }
          return L.neq_tolerance(e, 1e-7) ? [new r2(r2.dNaN), 0] : [new r2(I + V), 1];
        }
        throw new Error("Unhandled behavior in excess_slog");
      }
    },
    {
      key: "increasingInverse",
      value: function(e) {
        var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : false, i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 120, a = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : r2.dLayerMax.neg(), l = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : r2.dLayerMax, f = arguments.length > 5 && arguments[5] !== void 0 ? arguments[5] : r2.dLayerMax.neg(), g = arguments.length > 6 && arguments[6] !== void 0 ? arguments[6] : r2.dLayerMax;
        return function(h) {
          if (h = new r2(h), a = new r2(a), l = new r2(l), f = new r2(f), g = new r2(g), h.isNan() || l.lt(a) || h.lt(f) || h.gt(g)) return new r2(r2.dNaN);
          var v = function(b) {
            return new r2(b);
          }, u = true;
          if (l.lt(0)) u = false;
          else if (a.gt(0)) u = true;
          else {
            var M = e(r2.dZero);
            if (M.eq(h)) return c(0, 0, 0);
            u = h.gt(M), t && (u = !u);
          }
          var x = u, w;
          if (u) {
            if (l.lt($)) u = true;
            else if (a.gt($)) u = false;
            else {
              var o = e(new r2($));
              u = h.lt(o), t && (u = !u);
            }
            if (u) {
              w = true;
              var F = r2.pow(10, T).recip();
              if (l.lt(F)) u = false;
              else if (a.gt(F)) u = true;
              else {
                var A = e(new r2(F));
                u = h.gt(A), t && (u = !u);
              }
              if (u) v = function(b) {
                return r2.pow(10, b).recip();
              };
              else {
                var d = r2.tetrate(10, T);
                if (l.lt(d)) u = false;
                else if (a.gt(d)) u = true;
                else {
                  var S = e(new r2(d));
                  u = h.gt(S), t && (u = !u);
                }
                u ? v = function(b) {
                  return r2.tetrate(10, new r2(b).toNumber()).recip();
                } : v = function(b) {
                  return new r2(b).gt(Math.log10(Number.MAX_VALUE)) ? r2.dZero : r2.tetrate(10, r2.pow(10, b).toNumber()).recip();
                };
              }
            } else {
              if (w = false, l.lt(T)) u = true;
              else if (a.gt(T)) u = false;
              else {
                var p = e(new r2(T));
                u = h.lt(p), t && (u = !u);
              }
              if (u) v = function(b) {
                return new r2(b);
              };
              else {
                var q = r2.pow(10, T);
                if (l.lt(q)) u = true;
                else if (a.gt(q)) u = false;
                else {
                  var I = e(new r2(q));
                  u = h.lt(I), t && (u = !u);
                }
                if (u) v = function(b) {
                  return r2.pow(10, b);
                };
                else {
                  var N = r2.tetrate(10, T);
                  if (l.lt(N)) u = true;
                  else if (a.gt(N)) u = false;
                  else {
                    var y = e(new r2(N));
                    u = h.lt(y), t && (u = !u);
                  }
                  u ? v = function(b) {
                    return r2.tetrate(10, new r2(b).toNumber());
                  } : v = function(b) {
                    return new r2(b).gt(Math.log10(Number.MAX_VALUE)) ? r2.dInf : r2.tetrate(10, r2.pow(10, b).toNumber());
                  };
                }
              }
            }
          } else {
            if (w = true, l.lt(-$)) u = false;
            else if (a.gt(-$)) u = true;
            else {
              var V = e(new r2(-$));
              u = h.gt(V), t && (u = !u);
            }
            if (u) {
              var C = r2.pow(10, T).recip().neg();
              if (l.lt(C)) u = true;
              else if (a.gt(C)) u = false;
              else {
                var D = e(new r2(C));
                u = h.lt(D), t && (u = !u);
              }
              if (u) v = function(b) {
                return r2.pow(10, b).recip().neg();
              };
              else {
                var Y = r2.tetrate(10, T).neg();
                if (l.lt(Y)) u = true;
                else if (a.gt(Y)) u = false;
                else {
                  var L = e(new r2(Y));
                  u = h.lt(L), t && (u = !u);
                }
                u ? v = function(b) {
                  return r2.tetrate(10, new r2(b).toNumber()).recip().neg();
                } : v = function(b) {
                  return new r2(b).gt(Math.log10(Number.MAX_VALUE)) ? r2.dZero : r2.tetrate(10, r2.pow(10, b).toNumber()).recip().neg();
                };
              }
            } else {
              if (w = false, l.lt(-T)) u = false;
              else if (a.gt(-T)) u = true;
              else {
                var G = e(new r2(-T));
                u = h.gt(G), t && (u = !u);
              }
              if (u) v = function(b) {
                return r2.neg(b);
              };
              else {
                var E = r2.pow(10, T).neg();
                if (l.lt(E)) u = false;
                else if (a.gt(E)) u = true;
                else {
                  var X = e(new r2(E));
                  u = h.gt(X), t && (u = !u);
                }
                if (u) v = function(b) {
                  return r2.pow(10, b).neg();
                };
                else {
                  var Q = r2.tetrate(10, T).neg();
                  if (l.lt(Q)) u = false;
                  else if (a.gt(Q)) u = true;
                  else {
                    var J = e(new r2(Q));
                    u = h.gt(J), t && (u = !u);
                  }
                  u ? v = function(b) {
                    return r2.tetrate(10, new r2(b).toNumber()).neg();
                  } : v = function(b) {
                    return new r2(b).gt(Math.log10(Number.MAX_VALUE)) ? r2.dNegInf : r2.tetrate(10, r2.pow(10, b).toNumber()).neg();
                  };
                }
              }
            }
          }
          for (var Z = x != w != t, re = Z ? function(O, b) {
            return r2.gt(O, b);
          } : function(O, b) {
            return r2.lt(O, b);
          }, W = 1e-3, H = false, te = false, U = 1, P = r2.dOne, B = 0, z = false, R = 1; R < i; ++R) {
            z = false, B = U, P = v(U), P.gt(l) && (P = l, z = true), P.lt(a) && (P = a, z = true);
            var ee = e(P);
            if (ee.eq(h) && !z) break;
            var j = re(ee, h);
            if (R > 1 && te != j && (H = true), te = j, H ? W /= 2 : W *= 2, j != Z && P.eq(l) || j == Z && P.eq(a)) return new r2(r2.dNaN);
            if (W = Math.abs(W) * (j ? -1 : 1), U += W, W === 0 || B == U) break;
          }
          return v(U);
        };
      }
    }
  ]), r2;
})();
k.dZero = c(0, 0, 0);
k.dOne = c(1, 0, 1);
k.dNegOne = c(-1, 0, 1);
k.dTwo = c(1, 0, 2);
k.dTen = c(1, 0, 10);
k.dNaN = c(NaN, NaN, NaN);
k.dInf = c(1, Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY);
k.dNegInf = c(-1, Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY);
k.dNumberMax = m(1, 0, Number.MAX_VALUE);
k.dNumberMin = m(1, 0, Number.MIN_VALUE);
k.dLayerSafeMax = m(1, Number.MAX_SAFE_INTEGER, T - 1);
k.dLayerSafeMin = m(1, Number.MAX_SAFE_INTEGER, -(T - 1));
k.dLayerMax = m(1, Number.MAX_VALUE, T - 1);
k.dLayerMin = m(1, Number.MAX_VALUE, -(T - 1));
k.fromStringCache = new me(de);
s = k.fromValue_noAlloc;
m = k.fromComponents;
c = k.fromComponents_noNormalize;
k.fromMantissaExponent;
k.fromMantissaExponent_noNormalize;
function createNumbersAPI() {
  const numbersAPI = {
    isBigNumber: (value) => {
      if (typeof value === "string" && value.startsWith("BE:")) return true;
      if (value instanceof k) return true;
      if (typeof value === "number" && (value > Number.MAX_SAFE_INTEGER || value < Number.MIN_SAFE_INTEGER)) return true;
      return false;
    },
    normalize: (value) => {
      if (value instanceof k) return value;
      if (typeof value === "string" && value.startsWith("BE:")) return new k(value.slice(3));
      return new k(value);
    },
    format: { incremental: (value) => {
      const decimal = value instanceof k ? value : new k(value);
      const suffixes = [
        "",
        "K",
        "M",
        "B",
        "T",
        "Qa",
        "Qi",
        "Sx",
        "Sp",
        "Oc",
        "No",
        "Dc"
      ];
      if (decimal.lt(1e3)) return decimal.toFixed(0);
      const log = decimal.log10();
      const suffixIndex = Math.floor(log / 3);
      if (suffixIndex < suffixes.length) {
        const divisor = k.pow(1e3, suffixIndex);
        return `${decimal.div(divisor).toFixed(2)}${suffixes[suffixIndex]}`;
      }
      return decimal.toExponential(2);
    } },
    calculateGeometricSeriesCost: (baseCost, multiplier, currentQuantity, purchaseAmount) => {
      try {
        const base = new k(baseCost);
        const r2 = new k(multiplier);
        const q = new k(currentQuantity);
        const n = new k(purchaseAmount);
        if (r2.eq(1)) return base.mul(n);
        const numerator = base.mul(r2.pow(q)).mul(r2.pow(n).sub(1));
        const denominator = r2.sub(1);
        return numerator.div(denominator);
      } catch (error) {
        console.error("[RUN] Decimal calculation failed, falling back to regular math:", error);
        const base = Number(baseCost);
        const r2 = Number(multiplier);
        if (r2 === 1) return base * purchaseAmount;
        return base * Math.pow(r2, currentQuantity) * (Math.pow(r2, purchaseAmount) - 1) / (r2 - 1);
      }
    },
    calculateMaxAffordableDecimal: (availableCash, baseCost, multiplier, currentQuantity) => {
      try {
        const cash = new k(availableCash);
        const costOne = numbersAPI.calculateGeometricSeriesCost(baseCost, multiplier, currentQuantity, 1);
        if (cash.lt(costOne)) return 0;
        let low = 1;
        let high = 1;
        while (high < 1e6) {
          if (numbersAPI.calculateGeometricSeriesCost(baseCost, multiplier, currentQuantity, high).gt(cash)) break;
          low = high;
          high *= 2;
        }
        while (low < high) {
          const mid = Math.floor((low + high + 1) / 2);
          if (numbersAPI.calculateGeometricSeriesCost(baseCost, multiplier, currentQuantity, mid).lte(cash)) low = mid;
          else high = mid - 1;
        }
        return low;
      } catch (error) {
        console.error("[RUN] Decimal max affordable calculation failed:", error);
        return Math.floor(Number(availableCash) / Number(baseCost));
      }
    },
    formatDecimalCurrency: (decimalValue) => {
      try {
        if (numbersAPI.isBigNumber(decimalValue)) return `$${numbersAPI.format.incremental(decimalValue)}`;
        return `$${numbersAPI.format.incremental(decimalValue)}`;
      } catch (error) {
        console.error("[RUN] Decimal formatting failed:", error);
        return `$${Number(decimalValue).toLocaleString()}`;
      }
    }
  };
  return numbersAPI;
}
function initializeNumbers(rundotGameApiInstance) {
  const numbersAPI = createNumbersAPI();
  rundotGameApiInstance.numbers = createProxiedObject.call(rundotGameApiInstance, "numbers", {
    isBigNumber: numbersAPI.isBigNumber,
    normalize: numbersAPI.normalize,
    format: { incremental: numbersAPI.format.incremental },
    calculateGeometricSeriesCost: numbersAPI.calculateGeometricSeriesCost,
    calculateMaxAffordableDecimal: numbersAPI.calculateMaxAffordableDecimal,
    formatDecimalCurrency: numbersAPI.formatDecimalCurrency,
    Decimal: k
  });
}
function initializeContext(rundotGameApi, host) {
  var _host$onNotificationP, _host$notifyNotificat;
  rundotGameApi.context = host.context || {
    initializeAsleep: false,
    launchParams: {},
    shareParams: {},
    notificationParams: {}
  };
  (_host$onNotificationP = host.onNotificationParamsUpdate) === null || _host$onNotificationP === void 0 || _host$onNotificationP.call(host, (params) => {
    if (rundotGameApi.context) rundotGameApi.context.notificationParams = params;
  });
  (_host$notifyNotificat = host.notifyNotificationParamsSubscribeReady) === null || _host$notifyNotificat === void 0 || _host$notifyNotificat.call(host);
}
function initializeMultiplayerApi(rundotGameApi, host) {
  rundotGameApi.realtime = host.multiplayer;
}
var HapticStyle = {
  LIGHT: "light",
  MEDIUM: "medium",
  HEAVY: "heavy",
  SUCCESS: "success",
  WARNING: "warning",
  ERROR: "error"
};
var RundotGameAPI$1 = class {
  constructor(deps) {
    this._deps = deps;
    this._shared = {
      initialized: false,
      initPromise: null
    };
    this._bootstrap = {
      apiInjected: false,
      apiInjectionTimeout: null,
      rundotGame: null,
      isInsideHostedEnvironment: false,
      _localHandlers: {},
      _pendingMessages: []
    };
    const deterministicInstanceId = this._generateDeterministicInstanceId();
    const hasWindow = typeof window !== "undefined";
    const hasNavigator = typeof navigator !== "undefined";
    const userAgent = hasNavigator ? navigator.userAgent : "";
    const innerWidth = hasWindow ? window.innerWidth : 400;
    const innerHeight = hasWindow ? window.innerHeight : 800;
    const pixelRatio = hasWindow ? window.devicePixelRatio || 1 : 1;
    this._mock = {
      appId: "mock-app",
      mode: "preview",
      instanceId: deterministicInstanceId,
      appUrl: "mock-app/index.html",
      safeAreaInsets: {
        top: 10,
        right: 0,
        bottom: 10,
        left: 0
      },
      environment: {
        isDevelopment: true,
        platform: "web",
        platformVersion: "mock-1.0",
        browserInfo: {
          browser: "MockBrowser",
          userAgent,
          isMobile: /Mobi|Android/i.test(userAgent),
          isTablet: /iPad|Tablet|Pad/i.test(userAgent),
          language: hasNavigator && navigator.language || "en-US"
        }
      },
      device: {
        screenSize: {
          width: innerWidth,
          height: innerHeight
        },
        viewportSize: {
          width: innerWidth - 20,
          height: innerHeight - 20
        },
        orientation: innerWidth > innerHeight ? "landscape" : "portrait",
        pixelRatio,
        fontScale: 1,
        deviceType: innerWidth > 768 ? "tablet" : "phone",
        platform: "web",
        isWeb: true,
        isMobile: /Mobi|Android/i.test(userAgent),
        hapticsEnabled: false,
        haptics: {
          supported: false,
          enabled: false
        }
      },
      context: {
        postData: void 0,
        stack: {
          isInStack: false,
          stackPosition: 0,
          parentInstanceId: void 0
        }
      },
      handlers: {
        onPlay: null,
        onPause: null,
        onResume: null,
        onQuit: null,
        onHide: null,
        onShow: null
      },
      platformOverrides: {
        isMobile: true,
        isWeb: false
      }
    };
    if (hasWindow && window.__RUNDOT_GAME_MOCK__) Object.assign(this._mock, window.__RUNDOT_GAME_MOCK__);
    this._detectHostedEnvironment();
    this.config = createProxiedObject.call(this, "config", {});
    const originalConfig = this.config;
    this.config = new Proxy(originalConfig, {
      get(target, prop) {
        if (prop === "locale") throw new Error("Use RundotGameAPI.getLocale() instead.");
        if (prop === "languageCode") throw new Error("Use RundotGameAPI.getLanguageCode() instead.");
        if (prop === "user") throw new Error("Use RundotGameAPI.getLocale() and RundotGameAPI.getLanguageCode() instead.");
        if (prop === "device") throw new Error("Use RundotGameAPI.system.getDevice() instead.");
        if (prop === "environment") throw new Error("Use RundotGameAPI.system.getEnvironment() instead.");
        if (prop === "profile") throw new Error("Use RundotGameAPI.getProfile() instead.");
        if (prop === "rooms") throw new Error("Rooms configuration is internal. Realtime (RundotGameAPI.realtime) is the supported multiplayer API.");
        if (prop === "ui") return new Proxy({}, { get(uiTarget, uiProp) {
          if (uiProp === "safeArea") throw new Error("Use RundotGameAPI.system.getSafeArea() instead.");
          if (uiProp === "hudInsets") throw new Error("Use RundotGameAPI.system.getSafeArea() instead.");
          if (uiProp === "controls") throw new Error("UI controls are no longer supported.");
          throw new Error(`RundotGameAPI.config.ui.${String(uiProp)} is not supported.`);
        } });
        return target[prop];
      },
      set(target, prop, value) {
        if (prop === "locale" || prop === "languageCode" || prop === "user" || prop === "device" || prop === "environment" || prop === "profile") throw new Error(`RundotGameAPI.config.${String(prop)} cannot be set. Configuration is read-only.`);
        if (prop === "ui") {
          console.warn("[RUN] Cannot set config.ui");
          return true;
        }
        target[prop] = value;
        return true;
      },
      has(target, prop) {
        if (prop === "ui") return false;
        return prop in target;
      },
      ownKeys(target) {
        return Reflect.ownKeys(target).filter((key) => key !== "ui");
      },
      getOwnPropertyDescriptor(target, prop) {
        if (prop === "ui") return;
        return Reflect.getOwnPropertyDescriptor(target, prop);
      }
    });
    try {
      this.host = this._createHost();
      this._hostPromise = Promise.resolve(this.host);
    } catch (err) {
      this.host = null;
      this._hostPromise = Promise.reject(err);
      this._hostPromise.catch(() => {
      });
    }
    initializeAssetLoader(this, createProxiedMethod);
    this.getLocale = () => {
      if (this._localeData) return this._localeData;
      if (typeof navigator !== "undefined" && navigator.language) return navigator.language;
      return "en-US";
    };
    this.getLanguageCode = () => {
      if (this._languageCodeData) return this._languageCodeData;
      return this.getLocale().split("-")[0];
    };
  }
  _generateDeterministicInstanceId() {
    try {
      var _window$location;
      let normalizedUrl = (typeof window !== "undefined" && ((_window$location = window.location) === null || _window$location === void 0 ? void 0 : _window$location.href) || "").replace(/^https?:\/\/[^/]+/, "");
      normalizedUrl = normalizedUrl.split("?")[0].split("#")[0].trim();
      if (!normalizedUrl.startsWith("/H5/") && !normalizedUrl.startsWith("H5/")) {
        if (!normalizedUrl.includes("/")) normalizedUrl = `/H5/${normalizedUrl}/index.html`;
        else if (!normalizedUrl.startsWith("/")) normalizedUrl = `/${normalizedUrl}`;
      }
      let hash = 0;
      for (let i = 0; i < normalizedUrl.length; i++) {
        const char = normalizedUrl.charCodeAt(i);
        hash = (hash << 5) - hash + char;
        hash = hash & hash;
      }
      return `app-${Math.abs(hash).toString(36).substring(0, 8).padEnd(8, "0")}`;
    } catch (error) {
      console.error("[RUN] Error generating deterministic ID, falling back to random:", error);
      return "app-" + Math.random().toString(36).substr(2, 8);
    }
  }
  _detectHostedEnvironment() {
    this._bootstrap.isInsideHostedEnvironment = this._deps.detectHostedEnvironment ? this._deps.detectHostedEnvironment(typeof window !== "undefined" ? window : void 0) : false;
  }
  _createHost() {
    const isInsideHostedEnv = this._bootstrap.isInsideHostedEnvironment;
    const host = this._deps.createHostSync(this, !isInsideHostedEnv);
    this.host = host;
    initializeStorage(this, host);
    initializeAds(this, host);
    initializePopups(this, host);
    initializeAnalytics(this, host);
    initializeIap(this, host);
    initializeCredits(this, host);
    initializeLeaderboard(this, host);
    initializeTeamLeaderboard(this, host);
    initializeUgc(this, host);
    initializeLocalNotifications(this, host);
    initializePreloader(this, host);
    initializeTime(this, host);
    initializeLifecycleApi(this, host);
    initializeHaptics(this, host);
    initializeGamepad(this, host);
    initializeCdn(this, host);
    initializeFeaturesApi(this, host);
    initializeLoggingApi(this, host);
    const isAvatar3dDisabled = typeof window !== "undefined" && window.location.search.includes("EXPO_PUBLIC_DISABLE_3D_AVATARS=true");
    initializeProfile(this, host);
    initializeSystem(this, host);
    if (!isAvatar3dDisabled) initializeAvatar3d(this, host);
    initializeStackNavigation(this, host);
    initializeTextGen(this, host);
    initializeAi(this, host);
    initializeImageGen(this, host);
    initializeAudioGen(this, host);
    initializeVideoGen(this, host);
    initializeFiles(this, host);
    initializeClips(this, host);
    initializeSpriteGen(this, host);
    initializeThreeDGen(this, host);
    initializeSimulation(this, host);
    initializeLiveOps(this, host);
    initializeSocial(this, host);
    initializeEntitlements(this, host);
    initializeCurrency(this, host);
    initializeRewards(this, host);
    initializeChoices(this, host);
    initializeStats(this, host);
    initializeCollectibles(this, host);
    initializeShop(this, host);
    initializeSubscriptions(this, host);
    initializeAccessGate(this, host);
    initializeMultiplayerApi(this, host);
    initializeVideo(this, host);
    initializeActivity(this, host);
    initializeApp(this, host);
    initializeAttribution(this, host);
    initializeAssetLibrary(this, host);
    initializePlayable(this, host);
    if (host.context) initializeContext(this, host);
    return host;
  }
  async _initialize() {
    if (this._shared.initialized) return Promise.resolve(this.host.context);
    if (this._shared.initPromise) return this._shared.initPromise;
    this._shared.initPromise = new Promise(async (resolve, reject2) => {
      try {
        await this._hostPromise;
        const result = await this.host.initialize();
        initializeContext(this, this.host);
        if (this._deps.onInitialized) this._deps.onInitialized(this.host, result);
        this._shared.initialized = true;
        resolve(result);
      } catch (err) {
        reject2(err);
      }
    });
    return this._shared.initPromise;
  }
  /**
  * Resolves once SDK host initialization completes.
  * Projects using `rundotGameLibrariesPlugin` have HTML entry modules gated
  * automatically; non-plugin builds and non-HTML entry scripts should await
  * this before reading synchronous host caches (`context`, `getProfile()`,
  * `system.getDevice()`, `system.getEnvironment()`, `system.getSafeArea()`).
  */
  async initializeAsync() {
    return this._initialize();
  }
};
function bootstrapRundotGameApi(deps) {
  const instance2 = new RundotGameAPI$1(deps);
  if (typeof window !== "undefined") window.RundotGameAPI = instance2;
  instance2.HapticStyle = HapticStyle;
  instance2.isAvailable = function() {
    try {
      return !!(typeof window !== "undefined" && window.RundotGameAPI) || !!this;
    } catch {
      return false;
    }
  };
  try {
    initializeNumbers(instance2);
  } catch (error) {
    console.error("[RUN] Failed to initialize numbers system:", error);
  }
  instance2._initialize().then(() => {
    instance2.log(`[RUN] v${SDK_VERSION} initialized.`);
  }).catch((error) => {
    console.error("[RUN] Failed to initialize RUN.world SDK:", error);
  });
  return instance2;
}
var instance = bootstrapRundotGameApi({
  createHostSync,
  detectHostedEnvironment: isInsideHostedEnvironment,
  onInitialized(host, result) {
    const heartbeat = new HeartbeatService(new PostMessageHeartbeatTransport(host.instanceId));
    heartbeat.attach();
    if (!result.initializeAsleep) heartbeat.start();
  }
});

// scripts/rundot-ads-entry.mjs
var state = {
  hosted: false,
  // inside a real RUN host (not MockHost)
  ready: false,
  // init finished (success or not)
  ads: false,
  // capabilities.ads
  haptics: false,
  // device haptics supported + enabled
  steam: false,
  // isSteamDesktop || isSteamDeck
  platform: "",
  rewards: null
  // null = unknown, true/false after rewards.list()
};
function hostedSignal() {
  try {
    if (typeof window === "undefined") return false;
    let params = null;
    try {
      params = new URLSearchParams(window.location.search || "");
    } catch (_2) {
    }
    if (params && params.get("forceLocal") === "true") return false;
    return typeof window.ReactNativeWebView !== "undefined" || (params ? params.has("_pid") : false);
  } catch (_2) {
    return false;
  }
}
function settle(p, ms, fallback) {
  return Promise.race([
    Promise.resolve().then(() => p).catch(() => fallback),
    new Promise((r2) => setTimeout(() => r2(fallback), ms))
  ]);
}
function quiet(p) {
  try {
    if (p && typeof p.catch === "function") p.catch(() => {
    });
  } catch (_2) {
  }
  return p;
}
async function init() {
  try {
    if (!hostedSignal()) return;
    if (typeof instance.initializeAsync === "function") {
      await settle(instance.initializeAsync(), 8e3, null);
    }
    if (typeof instance.isMock === "function" && instance.isMock() === true) return;
    state.hosted = true;
    try {
      const env = instance.system.getEnvironment();
      state.ads = !!(env && env.capabilities && env.capabilities.ads === true);
      state.steam = !!(env && (env.isSteamDesktop || env.isSteamDeck));
      state.platform = env && env.platform || "";
    } catch (_2) {
      state.ads = false;
    }
    try {
      const dev = instance.system.getDevice();
      state.haptics = !!(dev && dev.haptics && dev.haptics.supported && dev.haptics.enabled);
    } catch (_2) {
      state.haptics = false;
    }
  } catch (_2) {
    state.hosted = false;
  } finally {
    state.ready = true;
    try {
      window.dispatchEvent(new CustomEvent("paperrun:ready", { detail: { hosted: state.hosted } }));
    } catch (_2) {
    }
  }
}
var readyPromise = init();
function api(name) {
  if (!state.hosted) return null;
  try {
    return instance[name] || null;
  } catch (_2) {
    return null;
  }
}
var PaperRun = {
  version: "1.1.0",
  ready: readyPromise,
  state,
  hosted() {
    return state.hosted;
  },
  /** Steam rule: the ONLY gate for showing any rewarded-ad control. */
  adsAvailable() {
    return state.hosted && state.ads === true;
  },
  hapticsAvailable() {
    return state.hosted && state.haptics;
  },
  onSteam() {
    return state.steam;
  },
  /* ---------- ads ---------- */
  async isRewardedReady() {
    if (!PaperRun.adsAvailable()) return false;
    const ads = api("ads");
    if (!ads) return false;
    return !!await settle(ads.isRewardedAdReadyAsync(), 4e3, false);
  },
  /** Call only from a player's tap on a Watch Ad control. */
  async showRewarded(options) {
    if (!PaperRun.adsAvailable()) return false;
    const ads = api("ads");
    if (!ads) return false;
    try {
      const ready = await settle(ads.isRewardedAdReadyAsync(), 4e3, false);
      if (!ready) return false;
      return !!await ads.showRewardedAdAsync(options || { adDisplayId: "rewarded", adDisplayName: "Rewarded" });
    } catch (_2) {
      return false;
    }
  },
  async showInterstitial(options) {
    if (!state.hosted) return false;
    const ads = api("ads");
    if (!ads) return false;
    try {
      if (typeof ads.isInterstitialAdReadyAsync === "function") {
        const ready = await settle(ads.isInterstitialAdReadyAsync(), 4e3, false);
        if (!ready) return false;
      }
      return !!await ads.showInterstitialAd(options || { adDisplayId: "siege_break", adDisplayName: "Siege Break" });
    } catch (_2) {
      return false;
    }
  },
  /* ---------- cloud save (appStorage). Rejections are passed through on purpose: a failed read is NOT an empty save. ---------- */
  async cloudGet(key) {
    const s2 = api("appStorage");
    if (!s2) throw Object.assign(new Error("no cloud"), { code: "NO_CLOUD" });
    return await s2.getItem(key);
  },
  async cloudSet(key, value) {
    const s2 = api("appStorage");
    if (!s2) throw Object.assign(new Error("no cloud"), { code: "NO_CLOUD" });
    await s2.setItem(key, value);
    return true;
  },
  /* ---------- currency + rewards (beta) ---------- */
  async rewardsList() {
    const r2 = api("rewards");
    if (!r2) {
      state.rewards = false;
      return null;
    }
    try {
      const list = await settle(r2.list(), 8e3, null);
      state.rewards = Array.isArray(list);
      return list;
    } catch (_2) {
      state.rewards = false;
      return null;
    }
  },
  /** Resolves { ok:true, result } or { ok:false, code, nextClaimAt }. Never rejects. */
  async rewardsClaim(id, entryId) {
    const r2 = api("rewards");
    if (!r2) return { ok: false, code: "rewards_unavailable", nextClaimAt: null };
    try {
      const result = entryId ? await r2.claim(id, entryId) : await r2.claim(id);
      return { ok: true, result };
    } catch (e) {
      return { ok: false, code: e && e.code || "error", nextClaimAt: e && e.nextClaimAt || null };
    }
  },
  async currencyBalance(id) {
    const c2 = api("currency");
    if (!c2) return null;
    try {
      return await settle(c2.getBalance(id), 8e3, null);
    } catch (_2) {
      return null;
    }
  },
  /** Spend server currency. Resolves true only when the server confirmed. */
  async currencySpend(id, amount, key) {
    const c2 = api("currency");
    if (!c2) return false;
    try {
      await c2.spend(id, amount, key);
      return true;
    } catch (_2) {
      return false;
    }
  },
  /* ---------- leaderboards ---------- */
  async lbSubmit(params) {
    const l = api("leaderboard");
    if (!l) return null;
    try {
      return await settle(l.submitScore(params), 1e4, null);
    } catch (_2) {
      return null;
    }
  },
  async lbPodium(opts) {
    const l = api("leaderboard");
    if (!l) return null;
    try {
      return await settle(l.getPodiumScores(opts), 1e4, null);
    } catch (_2) {
      return null;
    }
  },
  /* ---------- sharing ("beat my score") ---------- */
  async share(opts) {
    const s2 = api("social");
    if (!s2) return null;
    try {
      return await s2.shareLinkAsync(opts);
    } catch (_2) {
      return null;
    }
  },
  async launchIntent() {
    const a = api("app");
    if (!a || typeof a.resolveLaunchIntent !== "function") return null;
    try {
      return await settle(a.resolveLaunchIntent({ maxWaitMs: 800 }), 3e3, null);
    } catch (_2) {
      return null;
    }
  },
  /* ---------- haptics ---------- */
  haptic(style) {
    if (!PaperRun.hapticsAvailable()) return;
    try {
      quiet(instance.triggerHapticAsync(style));
    } catch (_2) {
    }
  },
  /* ---------- notifications (opt-in Daily Siege reminder) ---------- */
  async notifPermission() {
    const n = api("notifications");
    if (!n || typeof n.getPermissionStatusAsync !== "function") return "unknown";
    try {
      return await settle(n.getPermissionStatusAsync(), 4e3, "unknown");
    } catch (_2) {
      return "unknown";
    }
  },
  async notifRequest() {
    const n = api("notifications");
    if (!n || typeof n.requestPermissionAsync !== "function") return null;
    try {
      return await n.requestPermissionAsync();
    } catch (_2) {
      return null;
    }
  },
  async notifSchedule(input) {
    const n = api("notifications");
    if (!n) return null;
    try {
      return await n.submitMessageAsync(input);
    } catch (_2) {
      return null;
    }
  },
  async notifCancel(id) {
    const n = api("notifications");
    if (!n) return false;
    try {
      await n.cancelNotification(id);
      return true;
    } catch (_2) {
      return false;
    }
  },
  /* ---------- controller (normalized across web, Steam Deck / Steam Input, Backbone) ---------- */
  pads() {
    const g = api("gamepad");
    if (!g) return null;
    try {
      if (typeof g.isSupported === "function" && !g.isSupported()) return null;
      return g.getGamepads();
    } catch (_2) {
      return null;
    }
  },
  /* ---------- lifecycle ---------- */
  onPause(cb) {
    const lc = api("lifecycles");
    if (!lc) return;
    try {
      lc.onPause(() => {
        try {
          cb();
        } catch (_2) {
        }
      });
    } catch (_2) {
    }
    try {
      lc.onQuit && lc.onQuit(() => {
        try {
          cb();
        } catch (_2) {
        }
      });
    } catch (_2) {
    }
  },
  /* ---------- analytics ---------- */
  track(name, payload) {
    const a = api("analytics");
    if (!a || typeof a.recordCustomEvent !== "function") return;
    try {
      quiet(a.recordCustomEvent(name, payload || {}));
    } catch (_2) {
    }
  }
};
var PaperAds = {
  available: true,
  isRunHost: () => state.hosted,
  adsAvailable: () => PaperRun.adsAvailable(),
  isRewardedReady: () => PaperRun.isRewardedReady(),
  showRewarded: (o) => PaperRun.showRewarded(o),
  showInterstitial: (o) => PaperRun.showInterstitial(o)
};
var PaperAnalytics = {
  available: true,
  isRunHost: () => state.hosted,
  recordCustomEvent: (n, p) => PaperRun.track(n, p),
  trackFunnelStep() {
  }
};
try {
  window.PaperRun = PaperRun;
  window.PaperAds = PaperAds;
  window.PaperAnalytics = PaperAnalytics;
} catch (_2) {
}
var rundot_ads_entry_default = PaperRun;
export {
  rundot_ads_entry_default as default
};
/*! Bundled license information:

@series-inc/rundot-game-sdk/dist/dist-DxOnYUkS.js:
  (*! Bundled license information:
  
  react/cjs/react.production.min.js:
  (**
  * @license React
  * react.production.min.js
  *
  * Copyright (c) Facebook, Inc. and its affiliates.
  *
  * This source code is licensed under the MIT license found in the
  * LICENSE file in the root directory of this source tree.
  *)
  
  react/cjs/react.development.js:
  (**
  * @license React
  * react.development.js
  *
  * Copyright (c) Facebook, Inc. and its affiliates.
  *
  * This source code is licensed under the MIT license found in the
  * LICENSE file in the root directory of this source tree.
  *)
  *)
*/
