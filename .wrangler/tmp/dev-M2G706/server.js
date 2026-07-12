var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
var __esm = (fn, res, err) => function __init() {
  if (err) throw err[0];
  try {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  } catch (e) {
    throw err = [e], e;
  }
};
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// wrangler-modules-watch:wrangler:modules-watch
var init_wrangler_modules_watch = __esm({
  "wrangler-modules-watch:wrangler:modules-watch"() {
    init_modules_watch_stub();
  }
});

// node_modules/wrangler/templates/modules-watch-stub.js
var init_modules_watch_stub = __esm({
  "node_modules/wrangler/templates/modules-watch-stub.js"() {
    init_wrangler_modules_watch();
  }
});

// node_modules/es-errors/type.js
var require_type = __commonJS({
  "node_modules/es-errors/type.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    module.exports = TypeError;
  }
});

// (disabled):node_modules/object-inspect/util.inspect
var require_util = __commonJS({
  "(disabled):node_modules/object-inspect/util.inspect"() {
    init_modules_watch_stub();
  }
});

// node_modules/object-inspect/index.js
var require_object_inspect = __commonJS({
  "node_modules/object-inspect/index.js"(exports, module) {
    init_modules_watch_stub();
    var hasMap = typeof Map === "function" && Map.prototype;
    var mapSizeDescriptor = Object.getOwnPropertyDescriptor && hasMap ? Object.getOwnPropertyDescriptor(Map.prototype, "size") : null;
    var mapSize = hasMap && mapSizeDescriptor && typeof mapSizeDescriptor.get === "function" ? mapSizeDescriptor.get : null;
    var mapForEach = hasMap && Map.prototype.forEach;
    var hasSet = typeof Set === "function" && Set.prototype;
    var setSizeDescriptor = Object.getOwnPropertyDescriptor && hasSet ? Object.getOwnPropertyDescriptor(Set.prototype, "size") : null;
    var setSize = hasSet && setSizeDescriptor && typeof setSizeDescriptor.get === "function" ? setSizeDescriptor.get : null;
    var setForEach = hasSet && Set.prototype.forEach;
    var hasWeakMap = typeof WeakMap === "function" && WeakMap.prototype;
    var weakMapHas = hasWeakMap ? WeakMap.prototype.has : null;
    var hasWeakSet = typeof WeakSet === "function" && WeakSet.prototype;
    var weakSetHas = hasWeakSet ? WeakSet.prototype.has : null;
    var hasWeakRef = typeof WeakRef === "function" && WeakRef.prototype;
    var weakRefDeref = hasWeakRef ? WeakRef.prototype.deref : null;
    var booleanValueOf = Boolean.prototype.valueOf;
    var objectToString = Object.prototype.toString;
    var functionToString = Function.prototype.toString;
    var $match = String.prototype.match;
    var $slice = String.prototype.slice;
    var $replace = String.prototype.replace;
    var $toUpperCase = String.prototype.toUpperCase;
    var $toLowerCase = String.prototype.toLowerCase;
    var $test = RegExp.prototype.test;
    var $concat = Array.prototype.concat;
    var $join = Array.prototype.join;
    var $arrSlice = Array.prototype.slice;
    var $floor = Math.floor;
    var bigIntValueOf = typeof BigInt === "function" ? BigInt.prototype.valueOf : null;
    var gOPS = Object.getOwnPropertySymbols;
    var symToString = typeof Symbol === "function" && typeof Symbol.iterator === "symbol" ? Symbol.prototype.toString : null;
    var hasShammedSymbols = typeof Symbol === "function" && typeof Symbol.iterator === "object";
    var toStringTag = typeof Symbol === "function" && Symbol.toStringTag && (typeof Symbol.toStringTag === hasShammedSymbols ? "object" : "symbol") ? Symbol.toStringTag : null;
    var isEnumerable = Object.prototype.propertyIsEnumerable;
    var gPO = (typeof Reflect === "function" ? Reflect.getPrototypeOf : Object.getPrototypeOf) || ([].__proto__ === Array.prototype ? function(O) {
      return O.__proto__;
    } : null);
    function addNumericSeparator(num, str) {
      if (num === Infinity || num === -Infinity || num !== num || num && num > -1e3 && num < 1e3 || $test.call(/e/, str)) {
        return str;
      }
      var sepRegex = /[0-9](?=(?:[0-9]{3})+(?![0-9]))/g;
      if (typeof num === "number") {
        var int = num < 0 ? -$floor(-num) : $floor(num);
        if (int !== num) {
          var intStr = String(int);
          var dec = $slice.call(str, intStr.length + 1);
          return $replace.call(intStr, sepRegex, "$&_") + "." + $replace.call($replace.call(dec, /([0-9]{3})/g, "$&_"), /_$/, "");
        }
      }
      return $replace.call(str, sepRegex, "$&_");
    }
    __name(addNumericSeparator, "addNumericSeparator");
    var utilInspect = require_util();
    var inspectCustom = utilInspect.custom;
    var inspectSymbol = isSymbol(inspectCustom) ? inspectCustom : null;
    var quotes = {
      __proto__: null,
      "double": '"',
      single: "'"
    };
    var quoteREs = {
      __proto__: null,
      "double": /(["\\])/g,
      single: /(['\\])/g
    };
    module.exports = /* @__PURE__ */ __name(function inspect_(obj, options, depth, seen) {
      var opts = options || {};
      if (has(opts, "quoteStyle") && !has(quotes, opts.quoteStyle)) {
        throw new TypeError('option "quoteStyle" must be "single" or "double"');
      }
      if (has(opts, "maxStringLength") && (typeof opts.maxStringLength === "number" ? opts.maxStringLength < 0 && opts.maxStringLength !== Infinity : opts.maxStringLength !== null)) {
        throw new TypeError('option "maxStringLength", if provided, must be a positive integer, Infinity, or `null`');
      }
      var customInspect = has(opts, "customInspect") ? opts.customInspect : true;
      if (typeof customInspect !== "boolean" && customInspect !== "symbol") {
        throw new TypeError("option \"customInspect\", if provided, must be `true`, `false`, or `'symbol'`");
      }
      if (has(opts, "indent") && opts.indent !== null && opts.indent !== "	" && !(parseInt(opts.indent, 10) === opts.indent && opts.indent > 0)) {
        throw new TypeError('option "indent" must be "\\t", an integer > 0, or `null`');
      }
      if (has(opts, "numericSeparator") && typeof opts.numericSeparator !== "boolean") {
        throw new TypeError('option "numericSeparator", if provided, must be `true` or `false`');
      }
      var numericSeparator = opts.numericSeparator;
      if (typeof obj === "undefined") {
        return "undefined";
      }
      if (obj === null) {
        return "null";
      }
      if (typeof obj === "boolean") {
        return obj ? "true" : "false";
      }
      if (typeof obj === "string") {
        return inspectString(obj, opts);
      }
      if (typeof obj === "number") {
        if (obj === 0) {
          return Infinity / obj > 0 ? "0" : "-0";
        }
        var str = String(obj);
        return numericSeparator ? addNumericSeparator(obj, str) : str;
      }
      if (typeof obj === "bigint") {
        var bigIntStr = String(obj) + "n";
        return numericSeparator ? addNumericSeparator(obj, bigIntStr) : bigIntStr;
      }
      var maxDepth = typeof opts.depth === "undefined" ? 5 : opts.depth;
      if (typeof depth === "undefined") {
        depth = 0;
      }
      if (depth >= maxDepth && maxDepth > 0 && typeof obj === "object") {
        return isArray(obj) ? "[Array]" : "[Object]";
      }
      var indent = getIndent(opts, depth);
      if (typeof seen === "undefined") {
        seen = [];
      } else if (indexOf(seen, obj) >= 0) {
        return "[Circular]";
      }
      function inspect(value, from, noIndent) {
        if (from) {
          seen = $arrSlice.call(seen);
          seen.push(from);
        }
        if (noIndent) {
          var newOpts = {
            depth: opts.depth
          };
          if (has(opts, "quoteStyle")) {
            newOpts.quoteStyle = opts.quoteStyle;
          }
          return inspect_(value, newOpts, depth + 1, seen);
        }
        return inspect_(value, opts, depth + 1, seen);
      }
      __name(inspect, "inspect");
      if (typeof obj === "function" && !isRegExp(obj)) {
        var name = nameOf(obj);
        var keys = arrObjKeys(obj, inspect);
        return "[Function" + (name ? ": " + name : " (anonymous)") + "]" + (keys.length > 0 ? " { " + $join.call(keys, ", ") + " }" : "");
      }
      if (isSymbol(obj)) {
        var symString = hasShammedSymbols ? $replace.call(String(obj), /^(Symbol\(.*\))_[^)]*$/, "$1") : symToString.call(obj);
        return typeof obj === "object" && !hasShammedSymbols ? markBoxed(symString) : symString;
      }
      if (isElement(obj)) {
        var s = "<" + $toLowerCase.call(String(obj.nodeName));
        var attrs = obj.attributes || [];
        for (var i = 0; i < attrs.length; i++) {
          s += " " + attrs[i].name + "=" + wrapQuotes(quote(attrs[i].value), "double", opts);
        }
        s += ">";
        if (obj.childNodes && obj.childNodes.length) {
          s += "...";
        }
        s += "</" + $toLowerCase.call(String(obj.nodeName)) + ">";
        return s;
      }
      if (isArray(obj)) {
        if (obj.length === 0) {
          return "[]";
        }
        var xs = arrObjKeys(obj, inspect);
        if (indent && !singleLineValues(xs)) {
          return "[" + indentedJoin(xs, indent) + "]";
        }
        return "[ " + $join.call(xs, ", ") + " ]";
      }
      if (isError(obj)) {
        var parts = arrObjKeys(obj, inspect);
        if (!("cause" in Error.prototype) && "cause" in obj && !isEnumerable.call(obj, "cause")) {
          return "{ [" + String(obj) + "] " + $join.call($concat.call("[cause]: " + inspect(obj.cause), parts), ", ") + " }";
        }
        if (parts.length === 0) {
          return "[" + String(obj) + "]";
        }
        return "{ [" + String(obj) + "] " + $join.call(parts, ", ") + " }";
      }
      if (typeof obj === "object" && customInspect) {
        if (inspectSymbol && typeof obj[inspectSymbol] === "function" && utilInspect) {
          return utilInspect(obj, { depth: maxDepth - depth });
        } else if (customInspect !== "symbol" && typeof obj.inspect === "function") {
          return obj.inspect();
        }
      }
      if (isMap(obj)) {
        var mapParts = [];
        if (mapForEach) {
          mapForEach.call(obj, function(value, key) {
            mapParts.push(inspect(key, obj, true) + " => " + inspect(value, obj));
          });
        }
        return collectionOf("Map", mapSize.call(obj), mapParts, indent);
      }
      if (isSet(obj)) {
        var setParts = [];
        if (setForEach) {
          setForEach.call(obj, function(value) {
            setParts.push(inspect(value, obj));
          });
        }
        return collectionOf("Set", setSize.call(obj), setParts, indent);
      }
      if (isWeakMap(obj)) {
        return weakCollectionOf("WeakMap");
      }
      if (isWeakSet(obj)) {
        return weakCollectionOf("WeakSet");
      }
      if (isWeakRef(obj)) {
        return weakCollectionOf("WeakRef");
      }
      if (isNumber(obj)) {
        return markBoxed(inspect(Number(obj)));
      }
      if (isBigInt(obj)) {
        return markBoxed(inspect(bigIntValueOf.call(obj)));
      }
      if (isBoolean(obj)) {
        return markBoxed(booleanValueOf.call(obj));
      }
      if (isString(obj)) {
        return markBoxed(inspect(String(obj)));
      }
      if (typeof window !== "undefined" && obj === window) {
        return "{ [object Window] }";
      }
      if (typeof globalThis !== "undefined" && obj === globalThis || typeof global !== "undefined" && obj === global) {
        return "{ [object globalThis] }";
      }
      if (!isDate(obj) && !isRegExp(obj)) {
        var ys = arrObjKeys(obj, inspect);
        var isPlainObject = gPO ? gPO(obj) === Object.prototype : obj instanceof Object || obj.constructor === Object;
        var protoTag = obj instanceof Object ? "" : "null prototype";
        var stringTag = !isPlainObject && toStringTag && Object(obj) === obj && toStringTag in obj ? $slice.call(toStr(obj), 8, -1) : protoTag ? "Object" : "";
        var constructorTag = isPlainObject || typeof obj.constructor !== "function" ? "" : obj.constructor.name ? obj.constructor.name + " " : "";
        var tag = constructorTag + (stringTag || protoTag ? "[" + $join.call($concat.call([], stringTag || [], protoTag || []), ": ") + "] " : "");
        if (ys.length === 0) {
          return tag + "{}";
        }
        if (indent) {
          return tag + "{" + indentedJoin(ys, indent) + "}";
        }
        return tag + "{ " + $join.call(ys, ", ") + " }";
      }
      return String(obj);
    }, "inspect_");
    function wrapQuotes(s, defaultStyle, opts) {
      var style = opts.quoteStyle || defaultStyle;
      var quoteChar = quotes[style];
      return quoteChar + s + quoteChar;
    }
    __name(wrapQuotes, "wrapQuotes");
    function quote(s) {
      return $replace.call(String(s), /"/g, "&quot;");
    }
    __name(quote, "quote");
    function canTrustToString(obj) {
      return !toStringTag || !(typeof obj === "object" && (toStringTag in obj || typeof obj[toStringTag] !== "undefined"));
    }
    __name(canTrustToString, "canTrustToString");
    function isArray(obj) {
      return toStr(obj) === "[object Array]" && canTrustToString(obj);
    }
    __name(isArray, "isArray");
    function isDate(obj) {
      return toStr(obj) === "[object Date]" && canTrustToString(obj);
    }
    __name(isDate, "isDate");
    function isRegExp(obj) {
      return toStr(obj) === "[object RegExp]" && canTrustToString(obj);
    }
    __name(isRegExp, "isRegExp");
    function isError(obj) {
      return toStr(obj) === "[object Error]" && canTrustToString(obj);
    }
    __name(isError, "isError");
    function isString(obj) {
      return toStr(obj) === "[object String]" && canTrustToString(obj);
    }
    __name(isString, "isString");
    function isNumber(obj) {
      return toStr(obj) === "[object Number]" && canTrustToString(obj);
    }
    __name(isNumber, "isNumber");
    function isBoolean(obj) {
      return toStr(obj) === "[object Boolean]" && canTrustToString(obj);
    }
    __name(isBoolean, "isBoolean");
    function isSymbol(obj) {
      if (hasShammedSymbols) {
        return obj && typeof obj === "object" && obj instanceof Symbol;
      }
      if (typeof obj === "symbol") {
        return true;
      }
      if (!obj || typeof obj !== "object" || !symToString) {
        return false;
      }
      try {
        symToString.call(obj);
        return true;
      } catch (e) {
      }
      return false;
    }
    __name(isSymbol, "isSymbol");
    function isBigInt(obj) {
      if (!obj || typeof obj !== "object" || !bigIntValueOf) {
        return false;
      }
      try {
        bigIntValueOf.call(obj);
        return true;
      } catch (e) {
      }
      return false;
    }
    __name(isBigInt, "isBigInt");
    var hasOwn = Object.prototype.hasOwnProperty || function(key) {
      return key in this;
    };
    function has(obj, key) {
      return hasOwn.call(obj, key);
    }
    __name(has, "has");
    function toStr(obj) {
      return objectToString.call(obj);
    }
    __name(toStr, "toStr");
    function nameOf(f) {
      if (f.name) {
        return f.name;
      }
      var m = $match.call(functionToString.call(f), /^function\s*([\w$]+)/);
      if (m) {
        return m[1];
      }
      return null;
    }
    __name(nameOf, "nameOf");
    function indexOf(xs, x) {
      if (xs.indexOf) {
        return xs.indexOf(x);
      }
      for (var i = 0, l = xs.length; i < l; i++) {
        if (xs[i] === x) {
          return i;
        }
      }
      return -1;
    }
    __name(indexOf, "indexOf");
    function isMap(x) {
      if (!mapSize || !x || typeof x !== "object") {
        return false;
      }
      try {
        mapSize.call(x);
        try {
          setSize.call(x);
        } catch (s) {
          return true;
        }
        return x instanceof Map;
      } catch (e) {
      }
      return false;
    }
    __name(isMap, "isMap");
    function isWeakMap(x) {
      if (!weakMapHas || !x || typeof x !== "object") {
        return false;
      }
      try {
        weakMapHas.call(x, weakMapHas);
        try {
          weakSetHas.call(x, weakSetHas);
        } catch (s) {
          return true;
        }
        return x instanceof WeakMap;
      } catch (e) {
      }
      return false;
    }
    __name(isWeakMap, "isWeakMap");
    function isWeakRef(x) {
      if (!weakRefDeref || !x || typeof x !== "object") {
        return false;
      }
      try {
        weakRefDeref.call(x);
        return true;
      } catch (e) {
      }
      return false;
    }
    __name(isWeakRef, "isWeakRef");
    function isSet(x) {
      if (!setSize || !x || typeof x !== "object") {
        return false;
      }
      try {
        setSize.call(x);
        try {
          mapSize.call(x);
        } catch (m) {
          return true;
        }
        return x instanceof Set;
      } catch (e) {
      }
      return false;
    }
    __name(isSet, "isSet");
    function isWeakSet(x) {
      if (!weakSetHas || !x || typeof x !== "object") {
        return false;
      }
      try {
        weakSetHas.call(x, weakSetHas);
        try {
          weakMapHas.call(x, weakMapHas);
        } catch (s) {
          return true;
        }
        return x instanceof WeakSet;
      } catch (e) {
      }
      return false;
    }
    __name(isWeakSet, "isWeakSet");
    function isElement(x) {
      if (!x || typeof x !== "object") {
        return false;
      }
      if (typeof HTMLElement !== "undefined" && x instanceof HTMLElement) {
        return true;
      }
      return typeof x.nodeName === "string" && typeof x.getAttribute === "function";
    }
    __name(isElement, "isElement");
    function inspectString(str, opts) {
      if (str.length > opts.maxStringLength) {
        var remaining = str.length - opts.maxStringLength;
        var trailer = "... " + remaining + " more character" + (remaining > 1 ? "s" : "");
        return inspectString($slice.call(str, 0, opts.maxStringLength), opts) + trailer;
      }
      var quoteRE = quoteREs[opts.quoteStyle || "single"];
      quoteRE.lastIndex = 0;
      var s = $replace.call($replace.call(str, quoteRE, "\\$1"), /[\x00-\x1f]/g, lowbyte);
      return wrapQuotes(s, "single", opts);
    }
    __name(inspectString, "inspectString");
    function lowbyte(c) {
      var n = c.charCodeAt(0);
      var x = {
        8: "b",
        9: "t",
        10: "n",
        12: "f",
        13: "r"
      }[n];
      if (x) {
        return "\\" + x;
      }
      return "\\x" + (n < 16 ? "0" : "") + $toUpperCase.call(n.toString(16));
    }
    __name(lowbyte, "lowbyte");
    function markBoxed(str) {
      return "Object(" + str + ")";
    }
    __name(markBoxed, "markBoxed");
    function weakCollectionOf(type) {
      return type + " { ? }";
    }
    __name(weakCollectionOf, "weakCollectionOf");
    function collectionOf(type, size, entries, indent) {
      var joinedEntries = indent ? indentedJoin(entries, indent) : $join.call(entries, ", ");
      return type + " (" + size + ") {" + joinedEntries + "}";
    }
    __name(collectionOf, "collectionOf");
    function singleLineValues(xs) {
      for (var i = 0; i < xs.length; i++) {
        if (indexOf(xs[i], "\n") >= 0) {
          return false;
        }
      }
      return true;
    }
    __name(singleLineValues, "singleLineValues");
    function getIndent(opts, depth) {
      var baseIndent;
      if (opts.indent === "	") {
        baseIndent = "	";
      } else if (typeof opts.indent === "number" && opts.indent > 0) {
        baseIndent = $join.call(Array(opts.indent + 1), " ");
      } else {
        return null;
      }
      return {
        base: baseIndent,
        prev: $join.call(Array(depth + 1), baseIndent)
      };
    }
    __name(getIndent, "getIndent");
    function indentedJoin(xs, indent) {
      if (xs.length === 0) {
        return "";
      }
      var lineJoiner = "\n" + indent.prev + indent.base;
      return lineJoiner + $join.call(xs, "," + lineJoiner) + "\n" + indent.prev;
    }
    __name(indentedJoin, "indentedJoin");
    function arrObjKeys(obj, inspect) {
      var isArr = isArray(obj);
      var xs = [];
      if (isArr) {
        xs.length = obj.length;
        for (var i = 0; i < obj.length; i++) {
          xs[i] = has(obj, i) ? inspect(obj[i], obj) : "";
        }
      }
      var syms = typeof gOPS === "function" ? gOPS(obj) : [];
      var symMap;
      if (hasShammedSymbols) {
        symMap = {};
        for (var k = 0; k < syms.length; k++) {
          symMap["$" + syms[k]] = syms[k];
        }
      }
      for (var key in obj) {
        if (!has(obj, key)) {
          continue;
        }
        if (isArr && String(Number(key)) === key && key < obj.length) {
          continue;
        }
        if (hasShammedSymbols && symMap["$" + key] instanceof Symbol) {
          continue;
        } else if ($test.call(/[^\w$]/, key)) {
          xs.push(inspect(key, obj) + ": " + inspect(obj[key], obj));
        } else {
          xs.push(key + ": " + inspect(obj[key], obj));
        }
      }
      if (typeof gOPS === "function") {
        for (var j = 0; j < syms.length; j++) {
          if (isEnumerable.call(obj, syms[j])) {
            xs.push("[" + inspect(syms[j]) + "]: " + inspect(obj[syms[j]], obj));
          }
        }
      }
      return xs;
    }
    __name(arrObjKeys, "arrObjKeys");
  }
});

// node_modules/side-channel-list/index.js
var require_side_channel_list = __commonJS({
  "node_modules/side-channel-list/index.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    var inspect = require_object_inspect();
    var $TypeError = require_type();
    var listGetNode = /* @__PURE__ */ __name(function(list, key, isDelete) {
      var prev = list;
      var curr;
      for (; (curr = prev.next) != null; prev = curr) {
        if (curr.key === key) {
          prev.next = curr.next;
          if (!isDelete) {
            curr.next = /** @type {NonNullable<typeof list.next>} */
            list.next;
            list.next = curr;
          }
          return curr;
        }
      }
    }, "listGetNode");
    var listGet = /* @__PURE__ */ __name(function(objects, key) {
      if (!objects) {
        return void 0;
      }
      var node = listGetNode(objects, key);
      return node && node.value;
    }, "listGet");
    var listSet = /* @__PURE__ */ __name(function(objects, key, value) {
      var node = listGetNode(objects, key);
      if (node) {
        node.value = value;
      } else {
        objects.next = /** @type {import('./list.d.ts').ListNode<typeof value, typeof key>} */
        {
          // eslint-disable-line no-param-reassign, no-extra-parens
          key,
          next: objects.next,
          value
        };
      }
    }, "listSet");
    var listHas = /* @__PURE__ */ __name(function(objects, key) {
      if (!objects) {
        return false;
      }
      return !!listGetNode(objects, key);
    }, "listHas");
    var listDelete = /* @__PURE__ */ __name(function(objects, key) {
      if (objects) {
        return listGetNode(objects, key, true);
      }
    }, "listDelete");
    module.exports = /* @__PURE__ */ __name(function getSideChannelList() {
      var $o;
      var channel = {
        assert: /* @__PURE__ */ __name(function(key) {
          if (!channel.has(key)) {
            throw new $TypeError("Side channel does not contain " + inspect(key));
          }
        }, "assert"),
        "delete": /* @__PURE__ */ __name(function(key) {
          var deletedNode = listDelete($o, key);
          if (deletedNode && $o && !$o.next) {
            $o = void 0;
          }
          return !!deletedNode;
        }, "delete"),
        get: /* @__PURE__ */ __name(function(key) {
          return listGet($o, key);
        }, "get"),
        has: /* @__PURE__ */ __name(function(key) {
          return listHas($o, key);
        }, "has"),
        set: /* @__PURE__ */ __name(function(key, value) {
          if (!$o) {
            $o = {
              next: void 0
            };
          }
          listSet(
            /** @type {NonNullable<typeof $o>} */
            $o,
            key,
            value
          );
        }, "set")
      };
      return channel;
    }, "getSideChannelList");
  }
});

// node_modules/es-object-atoms/index.js
var require_es_object_atoms = __commonJS({
  "node_modules/es-object-atoms/index.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    module.exports = Object;
  }
});

// node_modules/es-errors/index.js
var require_es_errors = __commonJS({
  "node_modules/es-errors/index.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    module.exports = Error;
  }
});

// node_modules/es-errors/eval.js
var require_eval = __commonJS({
  "node_modules/es-errors/eval.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    module.exports = EvalError;
  }
});

// node_modules/es-errors/range.js
var require_range = __commonJS({
  "node_modules/es-errors/range.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    module.exports = RangeError;
  }
});

// node_modules/es-errors/ref.js
var require_ref = __commonJS({
  "node_modules/es-errors/ref.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    module.exports = ReferenceError;
  }
});

// node_modules/es-errors/syntax.js
var require_syntax = __commonJS({
  "node_modules/es-errors/syntax.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    module.exports = SyntaxError;
  }
});

// node_modules/es-errors/uri.js
var require_uri = __commonJS({
  "node_modules/es-errors/uri.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    module.exports = URIError;
  }
});

// node_modules/math-intrinsics/abs.js
var require_abs = __commonJS({
  "node_modules/math-intrinsics/abs.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    module.exports = Math.abs;
  }
});

// node_modules/math-intrinsics/floor.js
var require_floor = __commonJS({
  "node_modules/math-intrinsics/floor.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    module.exports = Math.floor;
  }
});

// node_modules/math-intrinsics/max.js
var require_max = __commonJS({
  "node_modules/math-intrinsics/max.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    module.exports = Math.max;
  }
});

// node_modules/math-intrinsics/min.js
var require_min = __commonJS({
  "node_modules/math-intrinsics/min.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    module.exports = Math.min;
  }
});

// node_modules/math-intrinsics/pow.js
var require_pow = __commonJS({
  "node_modules/math-intrinsics/pow.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    module.exports = Math.pow;
  }
});

// node_modules/math-intrinsics/round.js
var require_round = __commonJS({
  "node_modules/math-intrinsics/round.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    module.exports = Math.round;
  }
});

// node_modules/math-intrinsics/isNaN.js
var require_isNaN = __commonJS({
  "node_modules/math-intrinsics/isNaN.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    module.exports = Number.isNaN || /* @__PURE__ */ __name(function isNaN2(a) {
      return a !== a;
    }, "isNaN");
  }
});

// node_modules/math-intrinsics/sign.js
var require_sign = __commonJS({
  "node_modules/math-intrinsics/sign.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    var $isNaN = require_isNaN();
    module.exports = /* @__PURE__ */ __name(function sign(number) {
      if ($isNaN(number) || number === 0) {
        return number;
      }
      return number < 0 ? -1 : 1;
    }, "sign");
  }
});

// node_modules/gopd/gOPD.js
var require_gOPD = __commonJS({
  "node_modules/gopd/gOPD.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    module.exports = Object.getOwnPropertyDescriptor;
  }
});

// node_modules/gopd/index.js
var require_gopd = __commonJS({
  "node_modules/gopd/index.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    var $gOPD = require_gOPD();
    if ($gOPD) {
      try {
        $gOPD([], "length");
      } catch (e) {
        $gOPD = null;
      }
    }
    module.exports = $gOPD;
  }
});

// node_modules/es-define-property/index.js
var require_es_define_property = __commonJS({
  "node_modules/es-define-property/index.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    var $defineProperty = Object.defineProperty || false;
    if ($defineProperty) {
      try {
        $defineProperty({}, "a", { value: 1 });
      } catch (e) {
        $defineProperty = false;
      }
    }
    module.exports = $defineProperty;
  }
});

// node_modules/has-symbols/shams.js
var require_shams = __commonJS({
  "node_modules/has-symbols/shams.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    module.exports = /* @__PURE__ */ __name(function hasSymbols() {
      if (typeof Symbol !== "function" || typeof Object.getOwnPropertySymbols !== "function") {
        return false;
      }
      if (typeof Symbol.iterator === "symbol") {
        return true;
      }
      var obj = {};
      var sym = /* @__PURE__ */ Symbol("test");
      var symObj = Object(sym);
      if (typeof sym === "string") {
        return false;
      }
      if (Object.prototype.toString.call(sym) !== "[object Symbol]") {
        return false;
      }
      if (Object.prototype.toString.call(symObj) !== "[object Symbol]") {
        return false;
      }
      var symVal = 42;
      obj[sym] = symVal;
      for (var _ in obj) {
        return false;
      }
      if (typeof Object.keys === "function" && Object.keys(obj).length !== 0) {
        return false;
      }
      if (typeof Object.getOwnPropertyNames === "function" && Object.getOwnPropertyNames(obj).length !== 0) {
        return false;
      }
      var syms = Object.getOwnPropertySymbols(obj);
      if (syms.length !== 1 || syms[0] !== sym) {
        return false;
      }
      if (!Object.prototype.propertyIsEnumerable.call(obj, sym)) {
        return false;
      }
      if (typeof Object.getOwnPropertyDescriptor === "function") {
        var descriptor = (
          /** @type {PropertyDescriptor} */
          Object.getOwnPropertyDescriptor(obj, sym)
        );
        if (descriptor.value !== symVal || descriptor.enumerable !== true) {
          return false;
        }
      }
      return true;
    }, "hasSymbols");
  }
});

// node_modules/has-symbols/index.js
var require_has_symbols = __commonJS({
  "node_modules/has-symbols/index.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    var origSymbol = typeof Symbol !== "undefined" && Symbol;
    var hasSymbolSham = require_shams();
    module.exports = /* @__PURE__ */ __name(function hasNativeSymbols() {
      if (typeof origSymbol !== "function") {
        return false;
      }
      if (typeof Symbol !== "function") {
        return false;
      }
      if (typeof origSymbol("foo") !== "symbol") {
        return false;
      }
      if (typeof /* @__PURE__ */ Symbol("bar") !== "symbol") {
        return false;
      }
      return hasSymbolSham();
    }, "hasNativeSymbols");
  }
});

// node_modules/get-proto/Reflect.getPrototypeOf.js
var require_Reflect_getPrototypeOf = __commonJS({
  "node_modules/get-proto/Reflect.getPrototypeOf.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    module.exports = typeof Reflect !== "undefined" && Reflect.getPrototypeOf || null;
  }
});

// node_modules/get-proto/Object.getPrototypeOf.js
var require_Object_getPrototypeOf = __commonJS({
  "node_modules/get-proto/Object.getPrototypeOf.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    var $Object = require_es_object_atoms();
    module.exports = $Object.getPrototypeOf || null;
  }
});

// node_modules/function-bind/implementation.js
var require_implementation = __commonJS({
  "node_modules/function-bind/implementation.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    var ERROR_MESSAGE = "Function.prototype.bind called on incompatible ";
    var toStr = Object.prototype.toString;
    var max = Math.max;
    var funcType = "[object Function]";
    var concatty = /* @__PURE__ */ __name(function concatty2(a, b) {
      var arr = [];
      for (var i = 0; i < a.length; i += 1) {
        arr[i] = a[i];
      }
      for (var j = 0; j < b.length; j += 1) {
        arr[j + a.length] = b[j];
      }
      return arr;
    }, "concatty");
    var slicy = /* @__PURE__ */ __name(function slicy2(arrLike, offset) {
      var arr = [];
      for (var i = offset || 0, j = 0; i < arrLike.length; i += 1, j += 1) {
        arr[j] = arrLike[i];
      }
      return arr;
    }, "slicy");
    var joiny = /* @__PURE__ */ __name(function(arr, joiner) {
      var str = "";
      for (var i = 0; i < arr.length; i += 1) {
        str += arr[i];
        if (i + 1 < arr.length) {
          str += joiner;
        }
      }
      return str;
    }, "joiny");
    module.exports = /* @__PURE__ */ __name(function bind(that) {
      var target = this;
      if (typeof target !== "function" || toStr.apply(target) !== funcType) {
        throw new TypeError(ERROR_MESSAGE + target);
      }
      var args = slicy(arguments, 1);
      var bound;
      var binder = /* @__PURE__ */ __name(function() {
        if (this instanceof bound) {
          var result = target.apply(
            this,
            concatty(args, arguments)
          );
          if (Object(result) === result) {
            return result;
          }
          return this;
        }
        return target.apply(
          that,
          concatty(args, arguments)
        );
      }, "binder");
      var boundLength = max(0, target.length - args.length);
      var boundArgs = [];
      for (var i = 0; i < boundLength; i++) {
        boundArgs[i] = "$" + i;
      }
      bound = Function("binder", "return function (" + joiny(boundArgs, ",") + "){ return binder.apply(this,arguments); }")(binder);
      if (target.prototype) {
        var Empty = /* @__PURE__ */ __name(function Empty2() {
        }, "Empty");
        Empty.prototype = target.prototype;
        bound.prototype = new Empty();
        Empty.prototype = null;
      }
      return bound;
    }, "bind");
  }
});

// node_modules/function-bind/index.js
var require_function_bind = __commonJS({
  "node_modules/function-bind/index.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    var implementation = require_implementation();
    module.exports = Function.prototype.bind || implementation;
  }
});

// node_modules/call-bind-apply-helpers/functionCall.js
var require_functionCall = __commonJS({
  "node_modules/call-bind-apply-helpers/functionCall.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    module.exports = Function.prototype.call;
  }
});

// node_modules/call-bind-apply-helpers/functionApply.js
var require_functionApply = __commonJS({
  "node_modules/call-bind-apply-helpers/functionApply.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    module.exports = Function.prototype.apply;
  }
});

// node_modules/call-bind-apply-helpers/reflectApply.js
var require_reflectApply = __commonJS({
  "node_modules/call-bind-apply-helpers/reflectApply.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    module.exports = typeof Reflect !== "undefined" && Reflect && Reflect.apply;
  }
});

// node_modules/call-bind-apply-helpers/actualApply.js
var require_actualApply = __commonJS({
  "node_modules/call-bind-apply-helpers/actualApply.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    var bind = require_function_bind();
    var $apply = require_functionApply();
    var $call = require_functionCall();
    var $reflectApply = require_reflectApply();
    module.exports = $reflectApply || bind.call($call, $apply);
  }
});

// node_modules/call-bind-apply-helpers/index.js
var require_call_bind_apply_helpers = __commonJS({
  "node_modules/call-bind-apply-helpers/index.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    var bind = require_function_bind();
    var $TypeError = require_type();
    var $call = require_functionCall();
    var $actualApply = require_actualApply();
    module.exports = /* @__PURE__ */ __name(function callBindBasic(args) {
      if (args.length < 1 || typeof args[0] !== "function") {
        throw new $TypeError("a function is required");
      }
      return $actualApply(bind, $call, args);
    }, "callBindBasic");
  }
});

// node_modules/dunder-proto/get.js
var require_get = __commonJS({
  "node_modules/dunder-proto/get.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    var callBind = require_call_bind_apply_helpers();
    var gOPD = require_gopd();
    var hasProtoAccessor;
    try {
      hasProtoAccessor = /** @type {{ __proto__?: typeof Array.prototype }} */
      [].__proto__ === Array.prototype;
    } catch (e) {
      if (!e || typeof e !== "object" || !("code" in e) || e.code !== "ERR_PROTO_ACCESS") {
        throw e;
      }
    }
    var desc = !!hasProtoAccessor && gOPD && gOPD(
      Object.prototype,
      /** @type {keyof typeof Object.prototype} */
      "__proto__"
    );
    var $Object = Object;
    var $getPrototypeOf = $Object.getPrototypeOf;
    module.exports = desc && typeof desc.get === "function" ? callBind([desc.get]) : typeof $getPrototypeOf === "function" ? (
      /** @type {import('./get')} */
      /* @__PURE__ */ __name(function getDunder(value) {
        return $getPrototypeOf(value == null ? value : $Object(value));
      }, "getDunder")
    ) : false;
  }
});

// node_modules/get-proto/index.js
var require_get_proto = __commonJS({
  "node_modules/get-proto/index.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    var reflectGetProto = require_Reflect_getPrototypeOf();
    var originalGetProto = require_Object_getPrototypeOf();
    var getDunderProto = require_get();
    module.exports = reflectGetProto ? /* @__PURE__ */ __name(function getProto(O) {
      return reflectGetProto(O);
    }, "getProto") : originalGetProto ? /* @__PURE__ */ __name(function getProto(O) {
      if (!O || typeof O !== "object" && typeof O !== "function") {
        throw new TypeError("getProto: not an object");
      }
      return originalGetProto(O);
    }, "getProto") : getDunderProto ? /* @__PURE__ */ __name(function getProto(O) {
      return getDunderProto(O);
    }, "getProto") : null;
  }
});

// node_modules/hasown/index.js
var require_hasown = __commonJS({
  "node_modules/hasown/index.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    var call = Function.prototype.call;
    var $hasOwn = Object.prototype.hasOwnProperty;
    var bind = require_function_bind();
    module.exports = bind.call(call, $hasOwn);
  }
});

// node_modules/get-intrinsic/index.js
var require_get_intrinsic = __commonJS({
  "node_modules/get-intrinsic/index.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    var undefined2;
    var $Object = require_es_object_atoms();
    var $Error = require_es_errors();
    var $EvalError = require_eval();
    var $RangeError = require_range();
    var $ReferenceError = require_ref();
    var $SyntaxError = require_syntax();
    var $TypeError = require_type();
    var $URIError = require_uri();
    var abs = require_abs();
    var floor = require_floor();
    var max = require_max();
    var min = require_min();
    var pow = require_pow();
    var round = require_round();
    var sign = require_sign();
    var $Function = Function;
    var getEvalledConstructor = /* @__PURE__ */ __name(function(expressionSyntax) {
      try {
        return $Function('"use strict"; return (' + expressionSyntax + ").constructor;")();
      } catch (e) {
      }
    }, "getEvalledConstructor");
    var $gOPD = require_gopd();
    var $defineProperty = require_es_define_property();
    var throwTypeError = /* @__PURE__ */ __name(function() {
      throw new $TypeError();
    }, "throwTypeError");
    var ThrowTypeError = $gOPD ? (function() {
      try {
        arguments.callee;
        return throwTypeError;
      } catch (calleeThrows) {
        try {
          return $gOPD(arguments, "callee").get;
        } catch (gOPDthrows) {
          return throwTypeError;
        }
      }
    })() : throwTypeError;
    var hasSymbols = require_has_symbols()();
    var getProto = require_get_proto();
    var $ObjectGPO = require_Object_getPrototypeOf();
    var $ReflectGPO = require_Reflect_getPrototypeOf();
    var $apply = require_functionApply();
    var $call = require_functionCall();
    var needsEval = {};
    var TypedArray = typeof Uint8Array === "undefined" || !getProto ? undefined2 : getProto(Uint8Array);
    var INTRINSICS = {
      __proto__: null,
      "%AggregateError%": typeof AggregateError === "undefined" ? undefined2 : AggregateError,
      "%Array%": Array,
      "%ArrayBuffer%": typeof ArrayBuffer === "undefined" ? undefined2 : ArrayBuffer,
      "%ArrayIteratorPrototype%": hasSymbols && getProto ? getProto([][Symbol.iterator]()) : undefined2,
      "%AsyncFromSyncIteratorPrototype%": undefined2,
      "%AsyncFunction%": needsEval,
      "%AsyncGenerator%": needsEval,
      "%AsyncGeneratorFunction%": needsEval,
      "%AsyncIteratorPrototype%": needsEval,
      "%Atomics%": typeof Atomics === "undefined" ? undefined2 : Atomics,
      "%BigInt%": typeof BigInt === "undefined" ? undefined2 : BigInt,
      "%BigInt64Array%": typeof BigInt64Array === "undefined" ? undefined2 : BigInt64Array,
      "%BigUint64Array%": typeof BigUint64Array === "undefined" ? undefined2 : BigUint64Array,
      "%Boolean%": Boolean,
      "%DataView%": typeof DataView === "undefined" ? undefined2 : DataView,
      "%Date%": Date,
      "%decodeURI%": decodeURI,
      "%decodeURIComponent%": decodeURIComponent,
      "%encodeURI%": encodeURI,
      "%encodeURIComponent%": encodeURIComponent,
      "%Error%": $Error,
      "%eval%": eval,
      // eslint-disable-line no-eval
      "%EvalError%": $EvalError,
      "%Float16Array%": typeof Float16Array === "undefined" ? undefined2 : Float16Array,
      "%Float32Array%": typeof Float32Array === "undefined" ? undefined2 : Float32Array,
      "%Float64Array%": typeof Float64Array === "undefined" ? undefined2 : Float64Array,
      "%FinalizationRegistry%": typeof FinalizationRegistry === "undefined" ? undefined2 : FinalizationRegistry,
      "%Function%": $Function,
      "%GeneratorFunction%": needsEval,
      "%Int8Array%": typeof Int8Array === "undefined" ? undefined2 : Int8Array,
      "%Int16Array%": typeof Int16Array === "undefined" ? undefined2 : Int16Array,
      "%Int32Array%": typeof Int32Array === "undefined" ? undefined2 : Int32Array,
      "%isFinite%": isFinite,
      "%isNaN%": isNaN,
      "%IteratorPrototype%": hasSymbols && getProto ? getProto(getProto([][Symbol.iterator]())) : undefined2,
      "%JSON%": typeof JSON === "object" ? JSON : undefined2,
      "%Map%": typeof Map === "undefined" ? undefined2 : Map,
      "%MapIteratorPrototype%": typeof Map === "undefined" || !hasSymbols || !getProto ? undefined2 : getProto((/* @__PURE__ */ new Map())[Symbol.iterator]()),
      "%Math%": Math,
      "%Number%": Number,
      "%Object%": $Object,
      "%Object.getOwnPropertyDescriptor%": $gOPD,
      "%parseFloat%": parseFloat,
      "%parseInt%": parseInt,
      "%Promise%": typeof Promise === "undefined" ? undefined2 : Promise,
      "%Proxy%": typeof Proxy === "undefined" ? undefined2 : Proxy,
      "%RangeError%": $RangeError,
      "%ReferenceError%": $ReferenceError,
      "%Reflect%": typeof Reflect === "undefined" ? undefined2 : Reflect,
      "%RegExp%": RegExp,
      "%Set%": typeof Set === "undefined" ? undefined2 : Set,
      "%SetIteratorPrototype%": typeof Set === "undefined" || !hasSymbols || !getProto ? undefined2 : getProto((/* @__PURE__ */ new Set())[Symbol.iterator]()),
      "%SharedArrayBuffer%": typeof SharedArrayBuffer === "undefined" ? undefined2 : SharedArrayBuffer,
      "%String%": String,
      "%StringIteratorPrototype%": hasSymbols && getProto ? getProto(""[Symbol.iterator]()) : undefined2,
      "%Symbol%": hasSymbols ? Symbol : undefined2,
      "%SyntaxError%": $SyntaxError,
      "%ThrowTypeError%": ThrowTypeError,
      "%TypedArray%": TypedArray,
      "%TypeError%": $TypeError,
      "%Uint8Array%": typeof Uint8Array === "undefined" ? undefined2 : Uint8Array,
      "%Uint8ClampedArray%": typeof Uint8ClampedArray === "undefined" ? undefined2 : Uint8ClampedArray,
      "%Uint16Array%": typeof Uint16Array === "undefined" ? undefined2 : Uint16Array,
      "%Uint32Array%": typeof Uint32Array === "undefined" ? undefined2 : Uint32Array,
      "%URIError%": $URIError,
      "%WeakMap%": typeof WeakMap === "undefined" ? undefined2 : WeakMap,
      "%WeakRef%": typeof WeakRef === "undefined" ? undefined2 : WeakRef,
      "%WeakSet%": typeof WeakSet === "undefined" ? undefined2 : WeakSet,
      "%Function.prototype.call%": $call,
      "%Function.prototype.apply%": $apply,
      "%Object.defineProperty%": $defineProperty,
      "%Object.getPrototypeOf%": $ObjectGPO,
      "%Math.abs%": abs,
      "%Math.floor%": floor,
      "%Math.max%": max,
      "%Math.min%": min,
      "%Math.pow%": pow,
      "%Math.round%": round,
      "%Math.sign%": sign,
      "%Reflect.getPrototypeOf%": $ReflectGPO
    };
    if (getProto) {
      try {
        null.error;
      } catch (e) {
        errorProto = getProto(getProto(e));
        INTRINSICS["%Error.prototype%"] = errorProto;
      }
    }
    var errorProto;
    var doEval = /* @__PURE__ */ __name(function doEval2(name) {
      var value;
      if (name === "%AsyncFunction%") {
        value = getEvalledConstructor("async function () {}");
      } else if (name === "%GeneratorFunction%") {
        value = getEvalledConstructor("function* () {}");
      } else if (name === "%AsyncGeneratorFunction%") {
        value = getEvalledConstructor("async function* () {}");
      } else if (name === "%AsyncGenerator%") {
        var fn = doEval2("%AsyncGeneratorFunction%");
        if (fn) {
          value = fn.prototype;
        }
      } else if (name === "%AsyncIteratorPrototype%") {
        var gen = doEval2("%AsyncGenerator%");
        if (gen && getProto) {
          value = getProto(gen.prototype);
        }
      }
      INTRINSICS[name] = value;
      return value;
    }, "doEval");
    var LEGACY_ALIASES = {
      __proto__: null,
      "%ArrayBufferPrototype%": ["ArrayBuffer", "prototype"],
      "%ArrayPrototype%": ["Array", "prototype"],
      "%ArrayProto_entries%": ["Array", "prototype", "entries"],
      "%ArrayProto_forEach%": ["Array", "prototype", "forEach"],
      "%ArrayProto_keys%": ["Array", "prototype", "keys"],
      "%ArrayProto_values%": ["Array", "prototype", "values"],
      "%AsyncFunctionPrototype%": ["AsyncFunction", "prototype"],
      "%AsyncGenerator%": ["AsyncGeneratorFunction", "prototype"],
      "%AsyncGeneratorPrototype%": ["AsyncGeneratorFunction", "prototype", "prototype"],
      "%BooleanPrototype%": ["Boolean", "prototype"],
      "%DataViewPrototype%": ["DataView", "prototype"],
      "%DatePrototype%": ["Date", "prototype"],
      "%ErrorPrototype%": ["Error", "prototype"],
      "%EvalErrorPrototype%": ["EvalError", "prototype"],
      "%Float32ArrayPrototype%": ["Float32Array", "prototype"],
      "%Float64ArrayPrototype%": ["Float64Array", "prototype"],
      "%FunctionPrototype%": ["Function", "prototype"],
      "%Generator%": ["GeneratorFunction", "prototype"],
      "%GeneratorPrototype%": ["GeneratorFunction", "prototype", "prototype"],
      "%Int8ArrayPrototype%": ["Int8Array", "prototype"],
      "%Int16ArrayPrototype%": ["Int16Array", "prototype"],
      "%Int32ArrayPrototype%": ["Int32Array", "prototype"],
      "%JSONParse%": ["JSON", "parse"],
      "%JSONStringify%": ["JSON", "stringify"],
      "%MapPrototype%": ["Map", "prototype"],
      "%NumberPrototype%": ["Number", "prototype"],
      "%ObjectPrototype%": ["Object", "prototype"],
      "%ObjProto_toString%": ["Object", "prototype", "toString"],
      "%ObjProto_valueOf%": ["Object", "prototype", "valueOf"],
      "%PromisePrototype%": ["Promise", "prototype"],
      "%PromiseProto_then%": ["Promise", "prototype", "then"],
      "%Promise_all%": ["Promise", "all"],
      "%Promise_reject%": ["Promise", "reject"],
      "%Promise_resolve%": ["Promise", "resolve"],
      "%RangeErrorPrototype%": ["RangeError", "prototype"],
      "%ReferenceErrorPrototype%": ["ReferenceError", "prototype"],
      "%RegExpPrototype%": ["RegExp", "prototype"],
      "%SetPrototype%": ["Set", "prototype"],
      "%SharedArrayBufferPrototype%": ["SharedArrayBuffer", "prototype"],
      "%StringPrototype%": ["String", "prototype"],
      "%SymbolPrototype%": ["Symbol", "prototype"],
      "%SyntaxErrorPrototype%": ["SyntaxError", "prototype"],
      "%TypedArrayPrototype%": ["TypedArray", "prototype"],
      "%TypeErrorPrototype%": ["TypeError", "prototype"],
      "%Uint8ArrayPrototype%": ["Uint8Array", "prototype"],
      "%Uint8ClampedArrayPrototype%": ["Uint8ClampedArray", "prototype"],
      "%Uint16ArrayPrototype%": ["Uint16Array", "prototype"],
      "%Uint32ArrayPrototype%": ["Uint32Array", "prototype"],
      "%URIErrorPrototype%": ["URIError", "prototype"],
      "%WeakMapPrototype%": ["WeakMap", "prototype"],
      "%WeakSetPrototype%": ["WeakSet", "prototype"]
    };
    var bind = require_function_bind();
    var hasOwn = require_hasown();
    var $concat = bind.call($call, Array.prototype.concat);
    var $spliceApply = bind.call($apply, Array.prototype.splice);
    var $replace = bind.call($call, String.prototype.replace);
    var $strSlice = bind.call($call, String.prototype.slice);
    var $exec = bind.call($call, RegExp.prototype.exec);
    var rePropName = /[^%.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|%$))/g;
    var reEscapeChar = /\\(\\)?/g;
    var stringToPath = /* @__PURE__ */ __name(function stringToPath2(string) {
      var first = $strSlice(string, 0, 1);
      var last = $strSlice(string, -1);
      if (first === "%" && last !== "%") {
        throw new $SyntaxError("invalid intrinsic syntax, expected closing `%`");
      } else if (last === "%" && first !== "%") {
        throw new $SyntaxError("invalid intrinsic syntax, expected opening `%`");
      }
      var result = [];
      $replace(string, rePropName, function(match, number, quote, subString) {
        result[result.length] = quote ? $replace(subString, reEscapeChar, "$1") : number || match;
      });
      return result;
    }, "stringToPath");
    var getBaseIntrinsic = /* @__PURE__ */ __name(function getBaseIntrinsic2(name, allowMissing) {
      var intrinsicName = name;
      var alias;
      if (hasOwn(LEGACY_ALIASES, intrinsicName)) {
        alias = LEGACY_ALIASES[intrinsicName];
        intrinsicName = "%" + alias[0] + "%";
      }
      if (hasOwn(INTRINSICS, intrinsicName)) {
        var value = INTRINSICS[intrinsicName];
        if (value === needsEval) {
          value = doEval(intrinsicName);
        }
        if (typeof value === "undefined" && !allowMissing) {
          throw new $TypeError("intrinsic " + name + " exists, but is not available. Please file an issue!");
        }
        return {
          alias,
          name: intrinsicName,
          value
        };
      }
      throw new $SyntaxError("intrinsic " + name + " does not exist!");
    }, "getBaseIntrinsic");
    module.exports = /* @__PURE__ */ __name(function GetIntrinsic(name, allowMissing) {
      if (typeof name !== "string" || name.length === 0) {
        throw new $TypeError("intrinsic name must be a non-empty string");
      }
      if (arguments.length > 1 && typeof allowMissing !== "boolean") {
        throw new $TypeError('"allowMissing" argument must be a boolean');
      }
      if ($exec(/^%?[^%]*%?$/, name) === null) {
        throw new $SyntaxError("`%` may not be present anywhere but at the beginning and end of the intrinsic name");
      }
      var parts = stringToPath(name);
      var intrinsicBaseName = parts.length > 0 ? parts[0] : "";
      var intrinsic = getBaseIntrinsic("%" + intrinsicBaseName + "%", allowMissing);
      var intrinsicRealName = intrinsic.name;
      var value = intrinsic.value;
      var skipFurtherCaching = false;
      var alias = intrinsic.alias;
      if (alias) {
        intrinsicBaseName = alias[0];
        $spliceApply(parts, $concat([0, 1], alias));
      }
      for (var i = 1, isOwn = true; i < parts.length; i += 1) {
        var part = parts[i];
        var first = $strSlice(part, 0, 1);
        var last = $strSlice(part, -1);
        if ((first === '"' || first === "'" || first === "`" || (last === '"' || last === "'" || last === "`")) && first !== last) {
          throw new $SyntaxError("property names with quotes must have matching quotes");
        }
        if (part === "constructor" || !isOwn) {
          skipFurtherCaching = true;
        }
        intrinsicBaseName += "." + part;
        intrinsicRealName = "%" + intrinsicBaseName + "%";
        if (hasOwn(INTRINSICS, intrinsicRealName)) {
          value = INTRINSICS[intrinsicRealName];
        } else if (value != null) {
          if (!(part in value)) {
            if (!allowMissing) {
              throw new $TypeError("base intrinsic for " + name + " exists, but the property is not available.");
            }
            return void undefined2;
          }
          if ($gOPD && i + 1 >= parts.length) {
            var desc = $gOPD(value, part);
            isOwn = !!desc;
            if (isOwn && "get" in desc && !("originalValue" in desc.get)) {
              value = desc.get;
            } else {
              value = value[part];
            }
          } else {
            isOwn = hasOwn(value, part);
            value = value[part];
          }
          if (isOwn && !skipFurtherCaching) {
            INTRINSICS[intrinsicRealName] = value;
          }
        }
      }
      return value;
    }, "GetIntrinsic");
  }
});

// node_modules/call-bound/index.js
var require_call_bound = __commonJS({
  "node_modules/call-bound/index.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    var GetIntrinsic = require_get_intrinsic();
    var callBindBasic = require_call_bind_apply_helpers();
    var $indexOf = callBindBasic([GetIntrinsic("%String.prototype.indexOf%")]);
    module.exports = /* @__PURE__ */ __name(function callBoundIntrinsic(name, allowMissing) {
      var intrinsic = (
        /** @type {(this: unknown, ...args: unknown[]) => unknown} */
        GetIntrinsic(name, !!allowMissing)
      );
      if (typeof intrinsic === "function" && $indexOf(name, ".prototype.") > -1) {
        return callBindBasic(
          /** @type {const} */
          [intrinsic]
        );
      }
      return intrinsic;
    }, "callBoundIntrinsic");
  }
});

// node_modules/side-channel-map/index.js
var require_side_channel_map = __commonJS({
  "node_modules/side-channel-map/index.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    var GetIntrinsic = require_get_intrinsic();
    var callBound = require_call_bound();
    var inspect = require_object_inspect();
    var $TypeError = require_type();
    var $Map = GetIntrinsic("%Map%", true);
    var $mapGet = callBound("Map.prototype.get", true);
    var $mapSet = callBound("Map.prototype.set", true);
    var $mapHas = callBound("Map.prototype.has", true);
    var $mapDelete = callBound("Map.prototype.delete", true);
    var $mapSize = callBound("Map.prototype.size", true);
    module.exports = !!$Map && /** @type {Exclude<import('.'), false>} */
    /* @__PURE__ */ __name(function getSideChannelMap() {
      var $m;
      var channel = {
        assert: /* @__PURE__ */ __name(function(key) {
          if (!channel.has(key)) {
            throw new $TypeError("Side channel does not contain " + inspect(key));
          }
        }, "assert"),
        "delete": /* @__PURE__ */ __name(function(key) {
          if ($m) {
            var result = $mapDelete($m, key);
            if ($mapSize($m) === 0) {
              $m = void 0;
            }
            return result;
          }
          return false;
        }, "delete"),
        get: /* @__PURE__ */ __name(function(key) {
          if ($m) {
            return $mapGet($m, key);
          }
        }, "get"),
        has: /* @__PURE__ */ __name(function(key) {
          if ($m) {
            return $mapHas($m, key);
          }
          return false;
        }, "has"),
        set: /* @__PURE__ */ __name(function(key, value) {
          if (!$m) {
            $m = new $Map();
          }
          $mapSet($m, key, value);
        }, "set")
      };
      return channel;
    }, "getSideChannelMap");
  }
});

// node_modules/side-channel-weakmap/index.js
var require_side_channel_weakmap = __commonJS({
  "node_modules/side-channel-weakmap/index.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    var GetIntrinsic = require_get_intrinsic();
    var callBound = require_call_bound();
    var inspect = require_object_inspect();
    var getSideChannelMap = require_side_channel_map();
    var $TypeError = require_type();
    var $WeakMap = GetIntrinsic("%WeakMap%", true);
    var $weakMapGet = callBound("WeakMap.prototype.get", true);
    var $weakMapSet = callBound("WeakMap.prototype.set", true);
    var $weakMapHas = callBound("WeakMap.prototype.has", true);
    var $weakMapDelete = callBound("WeakMap.prototype.delete", true);
    module.exports = $WeakMap ? (
      /** @type {Exclude<import('.'), false>} */
      /* @__PURE__ */ __name(function getSideChannelWeakMap() {
        var $wm;
        var $m;
        var channel = {
          assert: /* @__PURE__ */ __name(function(key) {
            if (!channel.has(key)) {
              throw new $TypeError("Side channel does not contain " + inspect(key));
            }
          }, "assert"),
          "delete": /* @__PURE__ */ __name(function(key) {
            if ($WeakMap && key && (typeof key === "object" || typeof key === "function")) {
              if ($wm) {
                return $weakMapDelete($wm, key);
              }
            } else if (getSideChannelMap) {
              if ($m) {
                return $m["delete"](key);
              }
            }
            return false;
          }, "delete"),
          get: /* @__PURE__ */ __name(function(key) {
            if ($WeakMap && key && (typeof key === "object" || typeof key === "function")) {
              if ($wm) {
                return $weakMapGet($wm, key);
              }
            }
            return $m && $m.get(key);
          }, "get"),
          has: /* @__PURE__ */ __name(function(key) {
            if ($WeakMap && key && (typeof key === "object" || typeof key === "function")) {
              if ($wm) {
                return $weakMapHas($wm, key);
              }
            }
            return !!$m && $m.has(key);
          }, "has"),
          set: /* @__PURE__ */ __name(function(key, value) {
            if ($WeakMap && key && (typeof key === "object" || typeof key === "function")) {
              if (!$wm) {
                $wm = new $WeakMap();
              }
              $weakMapSet($wm, key, value);
            } else if (getSideChannelMap) {
              if (!$m) {
                $m = getSideChannelMap();
              }
              $m.set(key, value);
            }
          }, "set")
        };
        return channel;
      }, "getSideChannelWeakMap")
    ) : getSideChannelMap;
  }
});

// node_modules/side-channel/index.js
var require_side_channel = __commonJS({
  "node_modules/side-channel/index.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    var $TypeError = require_type();
    var inspect = require_object_inspect();
    var getSideChannelList = require_side_channel_list();
    var getSideChannelMap = require_side_channel_map();
    var getSideChannelWeakMap = require_side_channel_weakmap();
    var makeChannel = getSideChannelWeakMap || getSideChannelMap || getSideChannelList;
    module.exports = /* @__PURE__ */ __name(function getSideChannel() {
      var $channelData;
      var channel = {
        assert: /* @__PURE__ */ __name(function(key) {
          if (!channel.has(key)) {
            var keyDesc = key && Object(key) === key ? "the given object key" : inspect(key);
            throw new $TypeError("Side channel does not contain " + keyDesc);
          }
        }, "assert"),
        "delete": /* @__PURE__ */ __name(function(key) {
          return !!$channelData && $channelData["delete"](key);
        }, "delete"),
        get: /* @__PURE__ */ __name(function(key) {
          return $channelData && $channelData.get(key);
        }, "get"),
        has: /* @__PURE__ */ __name(function(key) {
          return !!$channelData && $channelData.has(key);
        }, "has"),
        set: /* @__PURE__ */ __name(function(key, value) {
          if (!$channelData) {
            $channelData = makeChannel();
          }
          $channelData.set(key, value);
        }, "set")
      };
      return channel;
    }, "getSideChannel");
  }
});

// node_modules/qs/lib/formats.js
var require_formats = __commonJS({
  "node_modules/qs/lib/formats.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    var replace = String.prototype.replace;
    var percentTwenties = /%20/g;
    var Format = {
      RFC1738: "RFC1738",
      RFC3986: "RFC3986"
    };
    module.exports = {
      "default": Format.RFC3986,
      formatters: {
        RFC1738: /* @__PURE__ */ __name(function(value) {
          return replace.call(value, percentTwenties, "+");
        }, "RFC1738"),
        RFC3986: /* @__PURE__ */ __name(function(value) {
          return String(value);
        }, "RFC3986")
      },
      RFC1738: Format.RFC1738,
      RFC3986: Format.RFC3986
    };
  }
});

// node_modules/qs/lib/utils.js
var require_utils = __commonJS({
  "node_modules/qs/lib/utils.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    var formats = require_formats();
    var getSideChannel = require_side_channel();
    var defineProperty = require_es_define_property();
    var has = Object.prototype.hasOwnProperty;
    var isArray = Array.isArray;
    var overflowChannel = getSideChannel();
    var markOverflow = /* @__PURE__ */ __name(function markOverflow2(obj, maxIndex) {
      overflowChannel.set(obj, maxIndex);
      return obj;
    }, "markOverflow");
    var isOverflow = /* @__PURE__ */ __name(function isOverflow2(obj) {
      return overflowChannel.has(obj);
    }, "isOverflow");
    var getMaxIndex = /* @__PURE__ */ __name(function getMaxIndex2(obj) {
      return overflowChannel.get(obj);
    }, "getMaxIndex");
    var setMaxIndex = /* @__PURE__ */ __name(function setMaxIndex2(obj, maxIndex) {
      overflowChannel.set(obj, maxIndex);
    }, "setMaxIndex");
    var hexTable = (function() {
      var array = [];
      for (var i = 0; i < 256; ++i) {
        array[array.length] = "%" + ((i < 16 ? "0" : "") + i.toString(16)).toUpperCase();
      }
      return array;
    })();
    var compactQueue = /* @__PURE__ */ __name(function compactQueue2(queue) {
      while (queue.length > 1) {
        var item = queue.pop();
        var obj = item.obj[item.prop];
        if (isArray(obj)) {
          var compacted = [];
          for (var j = 0; j < obj.length; ++j) {
            if (typeof obj[j] !== "undefined") {
              compacted[compacted.length] = obj[j];
            }
          }
          item.obj[item.prop] = compacted;
        }
      }
    }, "compactQueue");
    var arrayToObject = /* @__PURE__ */ __name(function arrayToObject2(source, options) {
      var obj = options && options.plainObjects ? { __proto__: null } : {};
      for (var i = 0; i < source.length; ++i) {
        if (typeof source[i] !== "undefined") {
          obj[i] = source[i];
        }
      }
      return obj;
    }, "arrayToObject");
    var setProperty = /* @__PURE__ */ __name(function setProperty2(obj, key, value) {
      if (key === "__proto__" && defineProperty) {
        defineProperty(obj, key, {
          configurable: true,
          enumerable: true,
          value,
          writable: true
        });
      } else {
        obj[key] = value;
      }
    }, "setProperty");
    var merge = /* @__PURE__ */ __name(function merge2(target, source, options) {
      if (!source) {
        return target;
      }
      if (typeof source !== "object" && typeof source !== "function") {
        if (isArray(target)) {
          var nextIndex = target.length;
          if (options && typeof options.arrayLimit === "number" && nextIndex >= options.arrayLimit) {
            if (options.throwOnLimitExceeded) {
              throw new RangeError("Array limit exceeded. Only " + options.arrayLimit + " element" + (options.arrayLimit === 1 ? "" : "s") + " allowed in an array.");
            }
            return markOverflow(arrayToObject(target.concat(source), options), nextIndex);
          }
          target[nextIndex] = source;
        } else if (target && typeof target === "object") {
          if (isOverflow(target)) {
            var newIndex = getMaxIndex(target) + 1;
            target[newIndex] = source;
            setMaxIndex(target, newIndex);
          } else if (options && options.strictMerge) {
            return [target, source];
          } else if (options && (options.plainObjects || options.allowPrototypes) || !has.call(Object.prototype, source)) {
            target[source] = true;
          }
        } else {
          return [target, source];
        }
        return target;
      }
      if (!target || typeof target !== "object") {
        if (isOverflow(source)) {
          var sourceKeys = Object.keys(source);
          var result = options && options.plainObjects ? { __proto__: null, 0: target } : { 0: target };
          for (var m = 0; m < sourceKeys.length; m++) {
            var oldKey = parseInt(sourceKeys[m], 10);
            result[oldKey + 1] = source[sourceKeys[m]];
          }
          return markOverflow(result, getMaxIndex(source) + 1);
        }
        var combined = [target].concat(source);
        if (options && typeof options.arrayLimit === "number" && combined.length > options.arrayLimit) {
          if (options.throwOnLimitExceeded) {
            throw new RangeError("Array limit exceeded. Only " + options.arrayLimit + " element" + (options.arrayLimit === 1 ? "" : "s") + " allowed in an array.");
          }
          return markOverflow(arrayToObject(combined, options), combined.length - 1);
        }
        return combined;
      }
      var mergeTarget = target;
      if (isArray(target) && !isArray(source)) {
        mergeTarget = arrayToObject(target, options);
      }
      if (isArray(target) && isArray(source)) {
        source.forEach(function(item, i) {
          if (has.call(target, i)) {
            var targetItem = target[i];
            if (targetItem && typeof targetItem === "object" && item && typeof item === "object") {
              target[i] = merge2(targetItem, item, options);
            } else {
              target[target.length] = item;
            }
          } else {
            target[i] = item;
          }
        });
        if (options && typeof options.arrayLimit === "number" && target.length > options.arrayLimit) {
          if (options.throwOnLimitExceeded) {
            throw new RangeError("Array limit exceeded. Only " + options.arrayLimit + " element" + (options.arrayLimit === 1 ? "" : "s") + " allowed in an array.");
          }
          return markOverflow(arrayToObject(target, options), target.length - 1);
        }
        return target;
      }
      return Object.keys(source).reduce(function(acc, key) {
        var value = source[key];
        if (has.call(acc, key)) {
          setProperty(acc, key, merge2(acc[key], value, options));
        } else {
          setProperty(acc, key, value);
        }
        if (isOverflow(source) && !isOverflow(acc)) {
          markOverflow(acc, getMaxIndex(source));
        }
        if (isOverflow(acc)) {
          var keyNum = parseInt(key, 10);
          if (String(keyNum) === key && keyNum >= 0 && keyNum > getMaxIndex(acc)) {
            setMaxIndex(acc, keyNum);
          }
        }
        return acc;
      }, mergeTarget);
    }, "merge");
    var assign = /* @__PURE__ */ __name(function assignSingleSource(target, source) {
      return Object.keys(source).reduce(function(acc, key) {
        setProperty(acc, key, source[key]);
        return acc;
      }, target);
    }, "assignSingleSource");
    var decode = /* @__PURE__ */ __name(function(str, defaultDecoder, charset) {
      var strWithoutPlus = str.replace(/\+/g, " ");
      if (charset === "iso-8859-1") {
        return strWithoutPlus.replace(/%[0-9a-f]{2}/gi, unescape);
      }
      try {
        return decodeURIComponent(strWithoutPlus);
      } catch (e) {
        return strWithoutPlus;
      }
    }, "decode");
    var limit = 1024;
    var encode = /* @__PURE__ */ __name(function encode2(str, defaultEncoder, charset, kind, format) {
      if (str.length === 0) {
        return str;
      }
      var string = str;
      if (typeof str === "symbol") {
        string = Symbol.prototype.toString.call(str);
      } else if (typeof str !== "string") {
        string = String(str);
      }
      if (charset === "iso-8859-1") {
        return escape(string).replace(/%u[0-9a-f]{4}/gi, function($0) {
          return "%26%23" + parseInt($0.slice(2), 16) + "%3B";
        });
      }
      var out = "";
      for (var j = 0; j < string.length; j += limit) {
        var segment = string.length >= limit ? string.slice(j, j + limit) : string;
        if (j + limit < string.length) {
          var last = segment.charCodeAt(segment.length - 1);
          if (last >= 55296 && last <= 56319) {
            segment = segment.slice(0, -1);
            j -= 1;
          }
        }
        var arr = [];
        for (var i = 0; i < segment.length; ++i) {
          var c = segment.charCodeAt(i);
          if (c === 45 || c === 46 || c === 95 || c === 126 || c >= 48 && c <= 57 || c >= 65 && c <= 90 || c >= 97 && c <= 122 || format === formats.RFC1738 && (c === 40 || c === 41)) {
            arr[arr.length] = segment.charAt(i);
            continue;
          }
          if (c < 128) {
            arr[arr.length] = hexTable[c];
            continue;
          }
          if (c < 2048) {
            arr[arr.length] = hexTable[192 | c >> 6] + hexTable[128 | c & 63];
            continue;
          }
          if (c < 55296 || c >= 57344) {
            arr[arr.length] = hexTable[224 | c >> 12] + hexTable[128 | c >> 6 & 63] + hexTable[128 | c & 63];
            continue;
          }
          i += 1;
          c = 65536 + ((c & 1023) << 10 | segment.charCodeAt(i) & 1023);
          arr[arr.length] = hexTable[240 | c >> 18] + hexTable[128 | c >> 12 & 63] + hexTable[128 | c >> 6 & 63] + hexTable[128 | c & 63];
        }
        out += arr.join("");
      }
      return out;
    }, "encode");
    var compact = /* @__PURE__ */ __name(function compact2(value) {
      var queue = [{ obj: { o: value }, prop: "o" }];
      var refs = getSideChannel();
      for (var i = 0; i < queue.length; ++i) {
        var item = queue[i];
        var obj = item.obj[item.prop];
        var keys = Object.keys(obj);
        for (var j = 0; j < keys.length; ++j) {
          var key = keys[j];
          var val = obj[key];
          if (typeof val === "object" && val !== null && !refs.has(val)) {
            queue[queue.length] = { obj, prop: key };
            refs.set(val, true);
          }
        }
      }
      compactQueue(queue);
      return value;
    }, "compact");
    var isRegExp = /* @__PURE__ */ __name(function isRegExp2(obj) {
      return Object.prototype.toString.call(obj) === "[object RegExp]";
    }, "isRegExp");
    var isBuffer = /* @__PURE__ */ __name(function isBuffer2(obj) {
      if (!obj || typeof obj !== "object") {
        return false;
      }
      return !!(obj.constructor && obj.constructor.isBuffer && obj.constructor.isBuffer(obj));
    }, "isBuffer");
    var combine = /* @__PURE__ */ __name(function combine2(a, b, arrayLimit, plainObjects, throwOnLimitExceeded) {
      if (isOverflow(a)) {
        if (throwOnLimitExceeded) {
          throw new RangeError("Array limit exceeded. Only " + arrayLimit + " element" + (arrayLimit === 1 ? "" : "s") + " allowed in an array.");
        }
        var newIndex = getMaxIndex(a) + 1;
        a[newIndex] = b;
        setMaxIndex(a, newIndex);
        return a;
      }
      var result = [].concat(a, b);
      if (result.length > arrayLimit) {
        if (throwOnLimitExceeded) {
          throw new RangeError("Array limit exceeded. Only " + arrayLimit + " element" + (arrayLimit === 1 ? "" : "s") + " allowed in an array.");
        }
        return markOverflow(arrayToObject(result, { plainObjects }), result.length - 1);
      }
      return result;
    }, "combine");
    var maybeMap = /* @__PURE__ */ __name(function maybeMap2(val, fn) {
      if (isArray(val)) {
        var mapped = [];
        for (var i = 0; i < val.length; i += 1) {
          mapped[mapped.length] = fn(val[i]);
        }
        return mapped;
      }
      return fn(val);
    }, "maybeMap");
    module.exports = {
      arrayToObject,
      assign,
      combine,
      compact,
      decode,
      encode,
      isBuffer,
      isOverflow,
      isRegExp,
      markOverflow,
      maybeMap,
      merge
    };
  }
});

// node_modules/qs/lib/stringify.js
var require_stringify = __commonJS({
  "node_modules/qs/lib/stringify.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    var getSideChannel = require_side_channel();
    var utils = require_utils();
    var formats = require_formats();
    var has = Object.prototype.hasOwnProperty;
    var arrayPrefixGenerators = {
      brackets: /* @__PURE__ */ __name(function brackets(prefix) {
        return prefix + "[]";
      }, "brackets"),
      comma: "comma",
      indices: /* @__PURE__ */ __name(function indices(prefix, key) {
        return prefix + "[" + key + "]";
      }, "indices"),
      repeat: /* @__PURE__ */ __name(function repeat(prefix) {
        return prefix;
      }, "repeat")
    };
    var isArray = Array.isArray;
    var push = Array.prototype.push;
    var pushToArray = /* @__PURE__ */ __name(function(arr, valueOrArray) {
      push.apply(arr, isArray(valueOrArray) ? valueOrArray : [valueOrArray]);
    }, "pushToArray");
    var toISO = Date.prototype.toISOString;
    var defaultFormat = formats["default"];
    var defaults = {
      addQueryPrefix: false,
      allowDots: false,
      allowEmptyArrays: false,
      arrayFormat: "indices",
      charset: "utf-8",
      charsetSentinel: false,
      commaRoundTrip: false,
      delimiter: "&",
      encode: true,
      encodeDotInKeys: false,
      encoder: utils.encode,
      encodeValuesOnly: false,
      filter: void 0,
      format: defaultFormat,
      formatter: formats.formatters[defaultFormat],
      // deprecated
      indices: false,
      serializeDate: /* @__PURE__ */ __name(function serializeDate(date) {
        return toISO.call(date);
      }, "serializeDate"),
      skipNulls: false,
      strictNullHandling: false
    };
    var isNonNullishPrimitive = /* @__PURE__ */ __name(function isNonNullishPrimitive2(v) {
      return typeof v === "string" || typeof v === "number" || typeof v === "boolean" || typeof v === "symbol" || typeof v === "bigint";
    }, "isNonNullishPrimitive");
    var sentinel = {};
    var stringify2 = /* @__PURE__ */ __name(function stringify3(object, prefix, generateArrayPrefix, commaRoundTrip, allowEmptyArrays, strictNullHandling, skipNulls, encodeDotInKeys, encoder, filter, sort, allowDots, serializeDate, format, formatter, encodeValuesOnly, charset, sideChannel) {
      var obj = object;
      var tmpSc = sideChannel;
      var step = 0;
      var findFlag = false;
      while ((tmpSc = tmpSc.get(sentinel)) !== void 0 && !findFlag) {
        var pos = tmpSc.get(object);
        step += 1;
        if (typeof pos !== "undefined") {
          if (pos === step) {
            throw new RangeError("Cyclic object value");
          } else {
            findFlag = true;
          }
        }
        if (typeof tmpSc.get(sentinel) === "undefined") {
          step = 0;
        }
      }
      if (typeof filter === "function") {
        obj = filter(prefix, obj);
      } else if (obj instanceof Date) {
        obj = serializeDate(obj);
      } else if (generateArrayPrefix === "comma" && isArray(obj)) {
        obj = utils.maybeMap(obj, function(value2) {
          if (value2 instanceof Date) {
            return serializeDate(value2);
          }
          return value2;
        });
      }
      if (obj === null) {
        if (strictNullHandling) {
          return formatter(encoder && !encodeValuesOnly ? encoder(prefix, defaults.encoder, charset, "key", format) : prefix);
        }
        obj = "";
      }
      if (isNonNullishPrimitive(obj) || utils.isBuffer(obj)) {
        if (encoder) {
          var keyValue = encodeValuesOnly ? prefix : encoder(prefix, defaults.encoder, charset, "key", format);
          return [formatter(keyValue) + "=" + formatter(encoder(obj, defaults.encoder, charset, "value", format))];
        }
        return [formatter(prefix) + "=" + formatter(String(obj))];
      }
      var values = [];
      if (typeof obj === "undefined") {
        return values;
      }
      var objKeys;
      if (generateArrayPrefix === "comma" && isArray(obj)) {
        if (encodeValuesOnly && encoder) {
          obj = utils.maybeMap(obj, function(v) {
            return v == null ? v : encoder(v);
          });
        }
        objKeys = [{ value: obj.length > 0 ? obj.join(",") || null : void 0 }];
      } else if (isArray(filter)) {
        objKeys = filter;
      } else {
        var keys = Object.keys(obj);
        objKeys = sort ? keys.sort(sort) : keys;
      }
      var encodedPrefix = encodeDotInKeys ? String(prefix).replace(/\./g, "%2E") : String(prefix);
      var adjustedPrefix = commaRoundTrip && isArray(obj) && obj.length === 1 ? encodedPrefix + "[]" : encodedPrefix;
      if (allowEmptyArrays && isArray(obj) && obj.length === 0) {
        return adjustedPrefix + "[]";
      }
      for (var j = 0; j < objKeys.length; ++j) {
        var key = objKeys[j];
        var value = typeof key === "object" && key && typeof key.value !== "undefined" ? key.value : obj[key];
        if (skipNulls && value === null) {
          continue;
        }
        var encodedKey = allowDots && encodeDotInKeys ? String(key).replace(/\./g, "%2E") : String(key);
        var keyPrefix = isArray(obj) ? typeof generateArrayPrefix === "function" ? generateArrayPrefix(adjustedPrefix, encodedKey) : adjustedPrefix : adjustedPrefix + (allowDots ? "." + encodedKey : "[" + encodedKey + "]");
        sideChannel.set(object, step);
        var valueSideChannel = getSideChannel();
        valueSideChannel.set(sentinel, sideChannel);
        pushToArray(values, stringify3(
          value,
          keyPrefix,
          generateArrayPrefix,
          commaRoundTrip,
          allowEmptyArrays,
          strictNullHandling,
          skipNulls,
          encodeDotInKeys,
          generateArrayPrefix === "comma" && encodeValuesOnly && isArray(obj) ? null : encoder,
          filter,
          sort,
          allowDots,
          serializeDate,
          format,
          formatter,
          encodeValuesOnly,
          charset,
          valueSideChannel
        ));
      }
      return values;
    }, "stringify");
    var normalizeStringifyOptions = /* @__PURE__ */ __name(function normalizeStringifyOptions2(opts) {
      if (!opts) {
        return defaults;
      }
      if (typeof opts.allowEmptyArrays !== "undefined" && typeof opts.allowEmptyArrays !== "boolean") {
        throw new TypeError("`allowEmptyArrays` option can only be `true` or `false`, when provided");
      }
      if (typeof opts.encodeDotInKeys !== "undefined" && typeof opts.encodeDotInKeys !== "boolean") {
        throw new TypeError("`encodeDotInKeys` option can only be `true` or `false`, when provided");
      }
      if (opts.encoder !== null && typeof opts.encoder !== "undefined" && typeof opts.encoder !== "function") {
        throw new TypeError("Encoder has to be a function.");
      }
      var charset = opts.charset || defaults.charset;
      if (typeof opts.charset !== "undefined" && opts.charset !== "utf-8" && opts.charset !== "iso-8859-1") {
        throw new TypeError("The charset option must be either utf-8, iso-8859-1, or undefined");
      }
      var format = formats["default"];
      if (typeof opts.format !== "undefined") {
        if (!has.call(formats.formatters, opts.format)) {
          throw new TypeError("Unknown format option provided.");
        }
        format = opts.format;
      }
      var formatter = formats.formatters[format];
      var filter = defaults.filter;
      if (typeof opts.filter === "function" || isArray(opts.filter)) {
        filter = opts.filter;
      }
      var arrayFormat;
      if (opts.arrayFormat in arrayPrefixGenerators) {
        arrayFormat = opts.arrayFormat;
      } else if ("indices" in opts) {
        arrayFormat = opts.indices ? "indices" : "repeat";
      } else {
        arrayFormat = defaults.arrayFormat;
      }
      if ("commaRoundTrip" in opts && typeof opts.commaRoundTrip !== "boolean") {
        throw new TypeError("`commaRoundTrip` must be a boolean, or absent");
      }
      var allowDots = typeof opts.allowDots === "undefined" ? opts.encodeDotInKeys === true ? true : defaults.allowDots : !!opts.allowDots;
      return {
        addQueryPrefix: typeof opts.addQueryPrefix === "boolean" ? opts.addQueryPrefix : defaults.addQueryPrefix,
        allowDots,
        allowEmptyArrays: typeof opts.allowEmptyArrays === "boolean" ? !!opts.allowEmptyArrays : defaults.allowEmptyArrays,
        arrayFormat,
        charset,
        charsetSentinel: typeof opts.charsetSentinel === "boolean" ? opts.charsetSentinel : defaults.charsetSentinel,
        commaRoundTrip: !!opts.commaRoundTrip,
        delimiter: typeof opts.delimiter === "undefined" ? defaults.delimiter : opts.delimiter,
        encode: typeof opts.encode === "boolean" ? opts.encode : defaults.encode,
        encodeDotInKeys: typeof opts.encodeDotInKeys === "boolean" ? opts.encodeDotInKeys : defaults.encodeDotInKeys,
        encoder: typeof opts.encoder === "function" ? opts.encoder : defaults.encoder,
        encodeValuesOnly: typeof opts.encodeValuesOnly === "boolean" ? opts.encodeValuesOnly : defaults.encodeValuesOnly,
        filter,
        format,
        formatter,
        serializeDate: typeof opts.serializeDate === "function" ? opts.serializeDate : defaults.serializeDate,
        skipNulls: typeof opts.skipNulls === "boolean" ? opts.skipNulls : defaults.skipNulls,
        sort: typeof opts.sort === "function" ? opts.sort : null,
        strictNullHandling: typeof opts.strictNullHandling === "boolean" ? opts.strictNullHandling : defaults.strictNullHandling
      };
    }, "normalizeStringifyOptions");
    module.exports = function(object, opts) {
      var obj = object;
      var options = normalizeStringifyOptions(opts);
      var objKeys;
      var filter;
      if (typeof options.filter === "function") {
        filter = options.filter;
        obj = filter("", obj);
      } else if (isArray(options.filter)) {
        filter = options.filter;
        objKeys = filter;
      }
      var keys = [];
      if (typeof obj !== "object" || obj === null) {
        return "";
      }
      var generateArrayPrefix = arrayPrefixGenerators[options.arrayFormat];
      var commaRoundTrip = generateArrayPrefix === "comma" && options.commaRoundTrip;
      if (!objKeys) {
        objKeys = Object.keys(obj);
      }
      if (options.sort) {
        objKeys.sort(options.sort);
      }
      var sideChannel = getSideChannel();
      for (var i = 0; i < objKeys.length; ++i) {
        var key = objKeys[i];
        if (typeof key === "undefined" || key === null) {
          continue;
        }
        var value = obj[key];
        if (options.skipNulls && value === null) {
          continue;
        }
        pushToArray(keys, stringify2(
          value,
          key,
          generateArrayPrefix,
          commaRoundTrip,
          options.allowEmptyArrays,
          options.strictNullHandling,
          options.skipNulls,
          options.encodeDotInKeys,
          options.encode ? options.encoder : null,
          options.filter,
          options.sort,
          options.allowDots,
          options.serializeDate,
          options.format,
          options.formatter,
          options.encodeValuesOnly,
          options.charset,
          sideChannel
        ));
      }
      var joined = keys.join(options.delimiter);
      var prefix = options.addQueryPrefix === true ? "?" : "";
      if (options.charsetSentinel) {
        if (options.charset === "iso-8859-1") {
          prefix += "utf8=%26%2310003%3B" + options.delimiter;
        } else {
          prefix += "utf8=%E2%9C%93" + options.delimiter;
        }
      }
      return joined.length > 0 ? prefix + joined : "";
    };
  }
});

// node_modules/qs/lib/parse.js
var require_parse = __commonJS({
  "node_modules/qs/lib/parse.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    var utils = require_utils();
    var has = Object.prototype.hasOwnProperty;
    var isArray = Array.isArray;
    var defaults = {
      allowDots: false,
      allowEmptyArrays: false,
      allowPrototypes: false,
      allowSparse: false,
      arrayLimit: 20,
      charset: "utf-8",
      charsetSentinel: false,
      comma: false,
      decodeDotInKeys: false,
      decoder: utils.decode,
      delimiter: "&",
      depth: 5,
      duplicates: "combine",
      ignoreQueryPrefix: false,
      interpretNumericEntities: false,
      parameterLimit: 1e3,
      parseArrays: true,
      plainObjects: false,
      strictDepth: false,
      strictMerge: true,
      strictNullHandling: false,
      throwOnLimitExceeded: false
    };
    var interpretNumericEntities = /* @__PURE__ */ __name(function(str) {
      return str.replace(/&#(\d+);/g, function($0, numberStr) {
        return String.fromCharCode(parseInt(numberStr, 10));
      });
    }, "interpretNumericEntities");
    var parseArrayValue = /* @__PURE__ */ __name(function(val, options, currentArrayLength, isFlatArrayValue) {
      if (val && typeof val === "string" && options.comma && val.indexOf(",") > -1) {
        if (isFlatArrayValue && options.throwOnLimitExceeded) {
          var commaCount = 0;
          var commaIndex = val.indexOf(",");
          while (commaIndex > -1) {
            commaCount += 1;
            if (commaCount >= options.arrayLimit) {
              throw new RangeError("Array limit exceeded. Only " + options.arrayLimit + " element" + (options.arrayLimit === 1 ? "" : "s") + " allowed in an array.");
            }
            commaIndex = val.indexOf(",", commaIndex + 1);
          }
        }
        return val.split(",");
      }
      if (options.throwOnLimitExceeded && currentArrayLength >= options.arrayLimit) {
        throw new RangeError("Array limit exceeded. Only " + options.arrayLimit + " element" + (options.arrayLimit === 1 ? "" : "s") + " allowed in an array.");
      }
      return val;
    }, "parseArrayValue");
    var isoSentinel = "utf8=%26%2310003%3B";
    var charsetSentinel = "utf8=%E2%9C%93";
    var parseValues = /* @__PURE__ */ __name(function parseQueryStringValues(str, options) {
      var obj = { __proto__: null };
      var cleanStr = options.ignoreQueryPrefix ? str.replace(/^\?/, "") : str;
      cleanStr = cleanStr.replace(/%5B/gi, "[").replace(/%5D/gi, "]");
      var limit = options.parameterLimit === Infinity ? void 0 : options.parameterLimit;
      var parts = cleanStr.split(
        options.delimiter,
        options.throwOnLimitExceeded && typeof limit !== "undefined" ? limit + 1 : limit
      );
      if (options.throwOnLimitExceeded && typeof limit !== "undefined" && parts.length > limit) {
        throw new RangeError("Parameter limit exceeded. Only " + limit + " parameter" + (limit === 1 ? "" : "s") + " allowed.");
      }
      var skipIndex = -1;
      var i;
      var charset = options.charset;
      if (options.charsetSentinel) {
        for (i = 0; i < parts.length; ++i) {
          if (parts[i].indexOf("utf8=") === 0) {
            if (parts[i] === charsetSentinel) {
              charset = "utf-8";
            } else if (parts[i] === isoSentinel) {
              charset = "iso-8859-1";
            }
            skipIndex = i;
            i = parts.length;
          }
        }
      }
      for (i = 0; i < parts.length; ++i) {
        if (i === skipIndex) {
          continue;
        }
        var part = parts[i];
        var bracketEqualsPos = part.indexOf("]=");
        var pos = bracketEqualsPos === -1 ? part.indexOf("=") : bracketEqualsPos + 1;
        var key;
        var val;
        if (pos === -1) {
          key = options.decoder(part, defaults.decoder, charset, "key");
          val = options.strictNullHandling ? null : "";
        } else {
          key = options.decoder(part.slice(0, pos), defaults.decoder, charset, "key");
          if (key !== null) {
            val = utils.maybeMap(
              parseArrayValue(
                part.slice(pos + 1),
                options,
                isArray(obj[key]) ? obj[key].length : 0,
                part.indexOf("[]=") === -1
              ),
              function(encodedVal) {
                return options.decoder(encodedVal, defaults.decoder, charset, "value");
              }
            );
          }
        }
        if (val && options.interpretNumericEntities && charset === "iso-8859-1") {
          val = interpretNumericEntities(String(val));
        }
        if (part.indexOf("[]=") > -1) {
          val = isArray(val) ? [val] : val;
        }
        if (options.comma && isArray(val) && val.length > options.arrayLimit) {
          val = utils.combine([], val, options.arrayLimit, options.plainObjects, options.throwOnLimitExceeded);
        }
        if (key !== null) {
          var existing = has.call(obj, key);
          if (existing && (options.duplicates === "combine" || part.indexOf("[]=") > -1)) {
            obj[key] = utils.combine(
              obj[key],
              val,
              options.arrayLimit,
              options.plainObjects,
              options.throwOnLimitExceeded
            );
          } else if (!existing || options.duplicates === "last") {
            obj[key] = val;
          }
        }
      }
      return obj;
    }, "parseQueryStringValues");
    var parseObject = /* @__PURE__ */ __name(function(chain, val, options, valuesParsed) {
      var currentArrayLength = 0;
      if (chain.length > 0 && chain[chain.length - 1] === "[]") {
        var parentKey = chain.slice(0, -1).join("");
        currentArrayLength = Array.isArray(val) && val[parentKey] ? val[parentKey].length : 0;
      }
      var leaf = valuesParsed ? val : parseArrayValue(val, options, currentArrayLength);
      for (var i = chain.length - 1; i >= 0; --i) {
        var obj;
        var root = chain[i];
        if (root === "[]" && options.parseArrays) {
          if (utils.isOverflow(leaf)) {
            obj = leaf;
          } else {
            obj = options.allowEmptyArrays && (leaf === "" || options.strictNullHandling && leaf === null) ? [] : utils.combine(
              [],
              leaf,
              options.arrayLimit,
              options.plainObjects,
              options.throwOnLimitExceeded
            );
          }
        } else {
          obj = options.plainObjects ? { __proto__: null } : {};
          var cleanRoot = root.charAt(0) === "[" && root.charAt(root.length - 1) === "]" ? root.slice(1, -1) : root;
          var decodedRoot = options.decodeDotInKeys ? cleanRoot.replace(/%2E/g, ".") : cleanRoot;
          var index = parseInt(decodedRoot, 10);
          var isValidArrayIndex = !isNaN(index) && root !== decodedRoot && String(index) === decodedRoot && index >= 0 && options.parseArrays;
          if (!options.parseArrays && decodedRoot === "") {
            obj = { 0: leaf };
          } else if (isValidArrayIndex && index < options.arrayLimit) {
            obj = [];
            obj[index] = leaf;
          } else if (isValidArrayIndex && options.throwOnLimitExceeded) {
            throw new RangeError("Array limit exceeded. Only " + options.arrayLimit + " element" + (options.arrayLimit === 1 ? "" : "s") + " allowed in an array.");
          } else if (isValidArrayIndex) {
            obj[index] = leaf;
            utils.markOverflow(obj, index);
          } else if (decodedRoot !== "__proto__") {
            obj[decodedRoot] = leaf;
          }
        }
        leaf = obj;
      }
      return leaf;
    }, "parseObject");
    var splitKeyIntoSegments = /* @__PURE__ */ __name(function splitKeyIntoSegments2(originalKey, options) {
      var key = options.allowDots ? originalKey.replace(/\.([^.[]+)/g, "[$1]") : originalKey;
      if (options.depth <= 0) {
        if (!options.plainObjects && has.call(Object.prototype, key)) {
          if (!options.allowPrototypes) {
            return;
          }
        }
        return [key];
      }
      var segments = [];
      var first = key.indexOf("[");
      var parent = first >= 0 ? key.slice(0, first) : key;
      if (parent) {
        if (!options.plainObjects && has.call(Object.prototype, parent)) {
          if (!options.allowPrototypes) {
            return;
          }
        }
        segments[segments.length] = parent;
      }
      var n = key.length;
      var open = first;
      var collected = 0;
      while (open >= 0 && collected < options.depth) {
        var level = 1;
        var i = open + 1;
        var close = -1;
        while (i < n && close < 0) {
          var cu = key.charCodeAt(i);
          if (cu === 91) {
            level += 1;
          } else if (cu === 93) {
            level -= 1;
            if (level === 0) {
              close = i;
            }
          }
          i += 1;
        }
        if (close < 0) {
          segments[segments.length] = "[" + key.slice(open) + "]";
          return segments;
        }
        var seg = key.slice(open, close + 1);
        var content = seg.slice(1, -1);
        if (!options.plainObjects && has.call(Object.prototype, content) && !options.allowPrototypes) {
          return;
        }
        segments[segments.length] = seg;
        collected += 1;
        open = key.indexOf("[", close + 1);
      }
      if (open >= 0) {
        if (options.strictDepth === true) {
          throw new RangeError("Input depth exceeded depth option of " + options.depth + " and strictDepth is true");
        }
        segments[segments.length] = "[" + key.slice(open) + "]";
      }
      return segments;
    }, "splitKeyIntoSegments");
    var parseKeys = /* @__PURE__ */ __name(function parseQueryStringKeys(givenKey, val, options, valuesParsed) {
      if (!givenKey) {
        return;
      }
      var keys = splitKeyIntoSegments(givenKey, options);
      if (!keys) {
        return;
      }
      return parseObject(keys, val, options, valuesParsed);
    }, "parseQueryStringKeys");
    var normalizeParseOptions = /* @__PURE__ */ __name(function normalizeParseOptions2(opts) {
      if (!opts) {
        return defaults;
      }
      if (typeof opts.allowEmptyArrays !== "undefined" && typeof opts.allowEmptyArrays !== "boolean") {
        throw new TypeError("`allowEmptyArrays` option can only be `true` or `false`, when provided");
      }
      if (typeof opts.decodeDotInKeys !== "undefined" && typeof opts.decodeDotInKeys !== "boolean") {
        throw new TypeError("`decodeDotInKeys` option can only be `true` or `false`, when provided");
      }
      if (opts.decoder !== null && typeof opts.decoder !== "undefined" && typeof opts.decoder !== "function") {
        throw new TypeError("Decoder has to be a function.");
      }
      if (typeof opts.charset !== "undefined" && opts.charset !== "utf-8" && opts.charset !== "iso-8859-1") {
        throw new TypeError("The charset option must be either utf-8, iso-8859-1, or undefined");
      }
      if (typeof opts.throwOnLimitExceeded !== "undefined" && typeof opts.throwOnLimitExceeded !== "boolean") {
        throw new TypeError("`throwOnLimitExceeded` option must be a boolean");
      }
      var charset = typeof opts.charset === "undefined" ? defaults.charset : opts.charset;
      var duplicates = typeof opts.duplicates === "undefined" ? defaults.duplicates : opts.duplicates;
      if (duplicates !== "combine" && duplicates !== "first" && duplicates !== "last") {
        throw new TypeError("The duplicates option must be either combine, first, or last");
      }
      var allowDots = typeof opts.allowDots === "undefined" ? opts.decodeDotInKeys === true ? true : defaults.allowDots : !!opts.allowDots;
      return {
        allowDots,
        allowEmptyArrays: typeof opts.allowEmptyArrays === "boolean" ? !!opts.allowEmptyArrays : defaults.allowEmptyArrays,
        allowPrototypes: typeof opts.allowPrototypes === "boolean" ? opts.allowPrototypes : defaults.allowPrototypes,
        allowSparse: typeof opts.allowSparse === "boolean" ? opts.allowSparse : defaults.allowSparse,
        arrayLimit: typeof opts.arrayLimit === "number" ? opts.arrayLimit : defaults.arrayLimit,
        charset,
        charsetSentinel: typeof opts.charsetSentinel === "boolean" ? opts.charsetSentinel : defaults.charsetSentinel,
        comma: typeof opts.comma === "boolean" ? opts.comma : defaults.comma,
        decodeDotInKeys: typeof opts.decodeDotInKeys === "boolean" ? opts.decodeDotInKeys : defaults.decodeDotInKeys,
        decoder: typeof opts.decoder === "function" ? opts.decoder : defaults.decoder,
        delimiter: typeof opts.delimiter === "string" || utils.isRegExp(opts.delimiter) ? opts.delimiter : defaults.delimiter,
        // eslint-disable-next-line no-implicit-coercion, no-extra-parens
        depth: typeof opts.depth === "number" || opts.depth === false ? +opts.depth : defaults.depth,
        duplicates,
        ignoreQueryPrefix: opts.ignoreQueryPrefix === true,
        interpretNumericEntities: typeof opts.interpretNumericEntities === "boolean" ? opts.interpretNumericEntities : defaults.interpretNumericEntities,
        parameterLimit: typeof opts.parameterLimit === "number" ? opts.parameterLimit : defaults.parameterLimit,
        parseArrays: opts.parseArrays !== false,
        plainObjects: typeof opts.plainObjects === "boolean" ? opts.plainObjects : defaults.plainObjects,
        strictDepth: typeof opts.strictDepth === "boolean" ? !!opts.strictDepth : defaults.strictDepth,
        strictMerge: typeof opts.strictMerge === "boolean" ? !!opts.strictMerge : defaults.strictMerge,
        strictNullHandling: typeof opts.strictNullHandling === "boolean" ? opts.strictNullHandling : defaults.strictNullHandling,
        throwOnLimitExceeded: typeof opts.throwOnLimitExceeded === "boolean" ? opts.throwOnLimitExceeded : false
      };
    }, "normalizeParseOptions");
    module.exports = function(str, opts) {
      var options = normalizeParseOptions(opts);
      if (str === "" || str === null || typeof str === "undefined") {
        return options.plainObjects ? { __proto__: null } : {};
      }
      var tempObj = typeof str === "string" ? parseValues(str, options) : str;
      var obj = options.plainObjects ? { __proto__: null } : {};
      var keys = Object.keys(tempObj);
      for (var i = 0; i < keys.length; ++i) {
        var key = keys[i];
        var newObj = parseKeys(key, tempObj[key], options, typeof str === "string");
        obj = utils.merge(obj, newObj, options);
      }
      if (options.allowSparse === true) {
        return obj;
      }
      return utils.compact(obj);
    };
  }
});

// node_modules/qs/lib/index.js
var require_lib = __commonJS({
  "node_modules/qs/lib/index.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    var stringify2 = require_stringify();
    var parse = require_parse();
    var formats = require_formats();
    module.exports = {
      formats,
      parse,
      stringify: stringify2
    };
  }
});

// .wrangler/tmp/bundle-7Swc3N/middleware-loader.entry.ts
init_modules_watch_stub();

// .wrangler/tmp/bundle-7Swc3N/middleware-insertion-facade.js
init_modules_watch_stub();

// server.js
init_modules_watch_stub();

// node_modules/stripe/esm/stripe.esm.worker.js
init_modules_watch_stub();

// node_modules/stripe/esm/platform/WebPlatformFunctions.js
init_modules_watch_stub();

// node_modules/stripe/esm/platform/PlatformFunctions.js
init_modules_watch_stub();

// node_modules/stripe/esm/net/FetchHttpClient.js
init_modules_watch_stub();

// node_modules/stripe/esm/net/HttpClient.js
init_modules_watch_stub();
var HttpClient = class _HttpClient {
  static {
    __name(this, "HttpClient");
  }
  /** The client name used for diagnostics. */
  getClientName() {
    throw new Error("getClientName not implemented.");
  }
  makeRequest(host, port, path, method, headers, requestData, protocol, timeout) {
    throw new Error("makeRequest not implemented.");
  }
  /** Helper to make a consistent timeout error across implementations. */
  static makeTimeoutError() {
    const timeoutErr = new TypeError(_HttpClient.TIMEOUT_ERROR_CODE);
    timeoutErr.code = _HttpClient.TIMEOUT_ERROR_CODE;
    return timeoutErr;
  }
};
HttpClient.CONNECTION_CLOSED_ERROR_CODES = ["ECONNRESET", "EPIPE"];
HttpClient.TIMEOUT_ERROR_CODE = "ETIMEDOUT";
var HttpClientResponse = class {
  static {
    __name(this, "HttpClientResponse");
  }
  constructor(statusCode, headers) {
    this._statusCode = statusCode;
    this._headers = headers;
  }
  getStatusCode() {
    return this._statusCode;
  }
  getHeaders() {
    return this._headers;
  }
  getRawResponse() {
    throw new Error("getRawResponse not implemented.");
  }
  toStream(streamCompleteCallback) {
    throw new Error("toStream not implemented.");
  }
  toJSON() {
    throw new Error("toJSON not implemented.");
  }
};

// node_modules/stripe/esm/net/FetchHttpClient.js
var FetchHttpClient = class extends HttpClient {
  static {
    __name(this, "FetchHttpClient");
  }
  constructor(fetchFn) {
    super();
    this._fetchFn = fetchFn;
  }
  /** @override. */
  getClientName() {
    return "fetch";
  }
  makeRequest(host, port, path, method, headers, requestData, protocol, timeout) {
    const isInsecureConnection = protocol === "http";
    const url = new URL(path, `${isInsecureConnection ? "http" : "https"}://${host}`);
    url.port = port;
    const methodHasPayload = method == "POST" || method == "PUT" || method == "PATCH";
    const body = requestData || (methodHasPayload ? "" : void 0);
    const fetchFn = this._fetchFn || fetch;
    const fetchPromise = fetchFn(url.toString(), {
      method,
      // @ts-ignore
      headers,
      // @ts-ignore
      body
    });
    let pendingTimeoutId;
    const timeoutPromise = new Promise((_, reject) => {
      pendingTimeoutId = setTimeout(() => {
        pendingTimeoutId = null;
        reject(HttpClient.makeTimeoutError());
      }, timeout);
    });
    return Promise.race([fetchPromise, timeoutPromise]).then((res) => {
      return new FetchHttpClientResponse(res);
    }).finally(() => {
      if (pendingTimeoutId) {
        clearTimeout(pendingTimeoutId);
      }
    });
  }
};
var FetchHttpClientResponse = class _FetchHttpClientResponse extends HttpClientResponse {
  static {
    __name(this, "FetchHttpClientResponse");
  }
  constructor(res) {
    super(res.status, _FetchHttpClientResponse._transformHeadersToObject(res.headers));
    this._res = res;
  }
  getRawResponse() {
    return this._res;
  }
  toStream(streamCompleteCallback) {
    streamCompleteCallback();
    return this._res.body;
  }
  toJSON() {
    return this._res.json();
  }
  static _transformHeadersToObject(headers) {
    const headersObj = {};
    for (const entry of headers) {
      if (!Array.isArray(entry) || entry.length != 2) {
        throw new Error("Response objects produced by the fetch function given to FetchHttpClient do not have an iterable headers map. Response#headers should be an iterable object.");
      }
      headersObj[entry[0]] = entry[1];
    }
    return headersObj;
  }
};

// node_modules/stripe/esm/crypto/SubtleCryptoProvider.js
init_modules_watch_stub();

// node_modules/stripe/esm/crypto/CryptoProvider.js
init_modules_watch_stub();
var CryptoProvider = class {
  static {
    __name(this, "CryptoProvider");
  }
  /**
   * Computes a SHA-256 HMAC given a secret and a payload (encoded in UTF-8).
   * The output HMAC should be encoded in hexadecimal.
   *
   * Sample values for implementations:
   * - computeHMACSignature('', 'test_secret') => 'f7f9bd47fb987337b5796fdc1fdb9ba221d0d5396814bfcaf9521f43fd8927fd'
   * - computeHMACSignature('\ud83d\ude00', 'test_secret') => '837da296d05c4fe31f61d5d7ead035099d9585a5bcde87de952012a78f0b0c43
   */
  computeHMACSignature(payload, secret) {
    throw new Error("computeHMACSignature not implemented.");
  }
  /**
   * Asynchronous version of `computeHMACSignature`. Some implementations may
   * only allow support async signature computation.
   *
   * Computes a SHA-256 HMAC given a secret and a payload (encoded in UTF-8).
   * The output HMAC should be encoded in hexadecimal.
   *
   * Sample values for implementations:
   * - computeHMACSignature('', 'test_secret') => 'f7f9bd47fb987337b5796fdc1fdb9ba221d0d5396814bfcaf9521f43fd8927fd'
   * - computeHMACSignature('\ud83d\ude00', 'test_secret') => '837da296d05c4fe31f61d5d7ead035099d9585a5bcde87de952012a78f0b0c43
   */
  computeHMACSignatureAsync(payload, secret) {
    throw new Error("computeHMACSignatureAsync not implemented.");
  }
};
var CryptoProviderOnlySupportsAsyncError = class extends Error {
  static {
    __name(this, "CryptoProviderOnlySupportsAsyncError");
  }
};

// node_modules/stripe/esm/crypto/SubtleCryptoProvider.js
var SubtleCryptoProvider = class extends CryptoProvider {
  static {
    __name(this, "SubtleCryptoProvider");
  }
  constructor(subtleCrypto) {
    super();
    this.subtleCrypto = subtleCrypto || crypto.subtle;
  }
  /** @override */
  computeHMACSignature(payload, secret) {
    throw new CryptoProviderOnlySupportsAsyncError("SubtleCryptoProvider cannot be used in a synchronous context.");
  }
  /** @override */
  async computeHMACSignatureAsync(payload, secret) {
    const encoder = new TextEncoder();
    const key = await this.subtleCrypto.importKey("raw", encoder.encode(secret), {
      name: "HMAC",
      hash: { name: "SHA-256" }
    }, false, ["sign"]);
    const signatureBuffer = await this.subtleCrypto.sign("hmac", key, encoder.encode(payload));
    const signatureBytes = new Uint8Array(signatureBuffer);
    const signatureHexCodes = new Array(signatureBytes.length);
    for (let i = 0; i < signatureBytes.length; i++) {
      signatureHexCodes[i] = byteHexMapping[signatureBytes[i]];
    }
    return signatureHexCodes.join("");
  }
};
var byteHexMapping = new Array(256);
for (let i = 0; i < byteHexMapping.length; i++) {
  byteHexMapping[i] = i.toString(16).padStart(2, "0");
}

// node_modules/stripe/esm/platform/PlatformFunctions.js
var PlatformFunctions = class {
  static {
    __name(this, "PlatformFunctions");
  }
  constructor() {
    this._fetchFn = null;
    this._agent = null;
  }
  /**
   * Gets uname with Node's built-in `exec` function, if available.
   */
  getUname() {
    throw new Error("getUname not implemented.");
  }
  /**
   * Generates a v4 UUID. See https://stackoverflow.com/a/2117523
   */
  uuid4() {
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
      const r = Math.random() * 16 | 0;
      const v = c === "x" ? r : r & 3 | 8;
      return v.toString(16);
    });
  }
  /**
   * Compares strings in constant time.
   */
  secureCompare(a, b) {
    if (a.length !== b.length) {
      return false;
    }
    const len = a.length;
    let result = 0;
    for (let i = 0; i < len; ++i) {
      result |= a.charCodeAt(i) ^ b.charCodeAt(i);
    }
    return result === 0;
  }
  /**
   * Creates an event emitter.
   */
  createEmitter() {
    throw new Error("createEmitter not implemented.");
  }
  /**
   * Checks if the request data is a stream. If so, read the entire stream
   * to a buffer and return the buffer.
   */
  tryBufferData(data) {
    throw new Error("tryBufferData not implemented.");
  }
  /**
   * Creates an HTTP client which uses the Node `http` and `https` packages
   * to issue requests.
   */
  createNodeHttpClient(agent) {
    throw new Error("createNodeHttpClient not implemented.");
  }
  /**
   * Creates an HTTP client for issuing Stripe API requests which uses the Web
   * Fetch API.
   *
   * A fetch function can optionally be passed in as a parameter. If none is
   * passed, will default to the default `fetch` function in the global scope.
   */
  createFetchHttpClient(fetchFn) {
    return new FetchHttpClient(fetchFn);
  }
  /**
   * Creates an HTTP client using runtime-specific APIs.
   */
  createDefaultHttpClient() {
    throw new Error("createDefaultHttpClient not implemented.");
  }
  /**
   * Creates a CryptoProvider which uses the Node `crypto` package for its computations.
   */
  createNodeCryptoProvider() {
    throw new Error("createNodeCryptoProvider not implemented.");
  }
  /**
   * Creates a CryptoProvider which uses the SubtleCrypto interface of the Web Crypto API.
   */
  createSubtleCryptoProvider(subtleCrypto) {
    return new SubtleCryptoProvider(subtleCrypto);
  }
  createDefaultCryptoProvider() {
    throw new Error("createDefaultCryptoProvider not implemented.");
  }
};

// node_modules/stripe/esm/StripeEmitter.js
init_modules_watch_stub();
var _StripeEvent = class extends Event {
  static {
    __name(this, "_StripeEvent");
  }
  constructor(eventName, data) {
    super(eventName);
    this.data = data;
  }
};
var StripeEmitter = class {
  static {
    __name(this, "StripeEmitter");
  }
  constructor() {
    this.eventTarget = new EventTarget();
    this.listenerMapping = /* @__PURE__ */ new Map();
  }
  on(eventName, listener) {
    const listenerWrapper = /* @__PURE__ */ __name((event) => {
      listener(event.data);
    }, "listenerWrapper");
    this.listenerMapping.set(listener, listenerWrapper);
    return this.eventTarget.addEventListener(eventName, listenerWrapper);
  }
  removeListener(eventName, listener) {
    const listenerWrapper = this.listenerMapping.get(listener);
    this.listenerMapping.delete(listener);
    return this.eventTarget.removeEventListener(eventName, listenerWrapper);
  }
  once(eventName, listener) {
    const listenerWrapper = /* @__PURE__ */ __name((event) => {
      listener(event.data);
    }, "listenerWrapper");
    this.listenerMapping.set(listener, listenerWrapper);
    return this.eventTarget.addEventListener(eventName, listenerWrapper, {
      once: true
    });
  }
  emit(eventName, data) {
    return this.eventTarget.dispatchEvent(new _StripeEvent(eventName, data));
  }
};

// node_modules/stripe/esm/platform/WebPlatformFunctions.js
var WebPlatformFunctions = class extends PlatformFunctions {
  static {
    __name(this, "WebPlatformFunctions");
  }
  /** @override */
  getUname() {
    return Promise.resolve(null);
  }
  /** @override */
  createEmitter() {
    return new StripeEmitter();
  }
  /** @override */
  tryBufferData(data) {
    if (data.file.data instanceof ReadableStream) {
      throw new Error("Uploading a file as a stream is not supported in non-Node environments. Please open or upvote an issue at github.com/stripe/stripe-node if you use this, detailing your use-case.");
    }
    return Promise.resolve(data);
  }
  /** @override */
  createNodeHttpClient() {
    throw new Error("Stripe: `createNodeHttpClient()` is not available in non-Node environments. Please use `createFetchHttpClient()` instead.");
  }
  /** @override */
  createDefaultHttpClient() {
    return super.createFetchHttpClient();
  }
  /** @override */
  createNodeCryptoProvider() {
    throw new Error("Stripe: `createNodeCryptoProvider()` is not available in non-Node environments. Please use `createSubtleCryptoProvider()` instead.");
  }
  /** @override */
  createDefaultCryptoProvider() {
    return this.createSubtleCryptoProvider();
  }
};

// node_modules/stripe/esm/stripe.core.js
init_modules_watch_stub();

// node_modules/stripe/esm/Error.js
var Error_exports = {};
__export(Error_exports, {
  StripeAPIError: () => StripeAPIError,
  StripeAuthenticationError: () => StripeAuthenticationError,
  StripeCardError: () => StripeCardError,
  StripeConnectionError: () => StripeConnectionError,
  StripeError: () => StripeError,
  StripeIdempotencyError: () => StripeIdempotencyError,
  StripeInvalidGrantError: () => StripeInvalidGrantError,
  StripeInvalidRequestError: () => StripeInvalidRequestError,
  StripePermissionError: () => StripePermissionError,
  StripeRateLimitError: () => StripeRateLimitError,
  StripeSignatureVerificationError: () => StripeSignatureVerificationError,
  StripeUnknownError: () => StripeUnknownError,
  generate: () => generate
});
init_modules_watch_stub();
var generate = /* @__PURE__ */ __name((rawStripeError) => {
  switch (rawStripeError.type) {
    case "card_error":
      return new StripeCardError(rawStripeError);
    case "invalid_request_error":
      return new StripeInvalidRequestError(rawStripeError);
    case "api_error":
      return new StripeAPIError(rawStripeError);
    case "authentication_error":
      return new StripeAuthenticationError(rawStripeError);
    case "rate_limit_error":
      return new StripeRateLimitError(rawStripeError);
    case "idempotency_error":
      return new StripeIdempotencyError(rawStripeError);
    case "invalid_grant":
      return new StripeInvalidGrantError(rawStripeError);
    default:
      return new StripeUnknownError(rawStripeError);
  }
}, "generate");
var StripeError = class extends Error {
  static {
    __name(this, "StripeError");
  }
  constructor(raw = {}) {
    super(raw.message);
    this.type = this.constructor.name;
    this.raw = raw;
    this.rawType = raw.type;
    this.code = raw.code;
    this.doc_url = raw.doc_url;
    this.param = raw.param;
    this.detail = raw.detail;
    this.headers = raw.headers;
    this.requestId = raw.requestId;
    this.statusCode = raw.statusCode;
    this.message = raw.message;
    this.charge = raw.charge;
    this.decline_code = raw.decline_code;
    this.payment_intent = raw.payment_intent;
    this.payment_method = raw.payment_method;
    this.payment_method_type = raw.payment_method_type;
    this.setup_intent = raw.setup_intent;
    this.source = raw.source;
  }
};
StripeError.generate = generate;
var StripeCardError = class extends StripeError {
  static {
    __name(this, "StripeCardError");
  }
};
var StripeInvalidRequestError = class extends StripeError {
  static {
    __name(this, "StripeInvalidRequestError");
  }
};
var StripeAPIError = class extends StripeError {
  static {
    __name(this, "StripeAPIError");
  }
};
var StripeAuthenticationError = class extends StripeError {
  static {
    __name(this, "StripeAuthenticationError");
  }
};
var StripePermissionError = class extends StripeError {
  static {
    __name(this, "StripePermissionError");
  }
};
var StripeRateLimitError = class extends StripeError {
  static {
    __name(this, "StripeRateLimitError");
  }
};
var StripeConnectionError = class extends StripeError {
  static {
    __name(this, "StripeConnectionError");
  }
};
var StripeSignatureVerificationError = class extends StripeError {
  static {
    __name(this, "StripeSignatureVerificationError");
  }
  constructor(header, payload, raw = {}) {
    super(raw);
    this.header = header;
    this.payload = payload;
  }
};
var StripeIdempotencyError = class extends StripeError {
  static {
    __name(this, "StripeIdempotencyError");
  }
};
var StripeInvalidGrantError = class extends StripeError {
  static {
    __name(this, "StripeInvalidGrantError");
  }
};
var StripeUnknownError = class extends StripeError {
  static {
    __name(this, "StripeUnknownError");
  }
};

// node_modules/stripe/esm/apiVersion.js
init_modules_watch_stub();
var ApiVersion = "2022-11-15";

// node_modules/stripe/esm/resources.js
var resources_exports = {};
__export(resources_exports, {
  Account: () => Accounts2,
  AccountLinks: () => AccountLinks,
  Accounts: () => Accounts2,
  ApplePayDomains: () => ApplePayDomains,
  ApplicationFees: () => ApplicationFees,
  Apps: () => Apps,
  Balance: () => Balance,
  BalanceTransactions: () => BalanceTransactions,
  BillingPortal: () => BillingPortal,
  Charges: () => Charges,
  Checkout: () => Checkout,
  CountrySpecs: () => CountrySpecs,
  Coupons: () => Coupons,
  CreditNotes: () => CreditNotes,
  Customers: () => Customers2,
  Disputes: () => Disputes2,
  EphemeralKeys: () => EphemeralKeys,
  Events: () => Events,
  ExchangeRates: () => ExchangeRates,
  FileLinks: () => FileLinks,
  Files: () => Files,
  FinancialConnections: () => FinancialConnections,
  Identity: () => Identity,
  InvoiceItems: () => InvoiceItems,
  Invoices: () => Invoices,
  Issuing: () => Issuing,
  Mandates: () => Mandates,
  OAuth: () => OAuth,
  PaymentIntents: () => PaymentIntents,
  PaymentLinks: () => PaymentLinks,
  PaymentMethods: () => PaymentMethods,
  Payouts: () => Payouts,
  Plans: () => Plans,
  Prices: () => Prices,
  Products: () => Products,
  PromotionCodes: () => PromotionCodes,
  Quotes: () => Quotes,
  Radar: () => Radar,
  Refunds: () => Refunds2,
  Reporting: () => Reporting,
  Reviews: () => Reviews,
  SetupAttempts: () => SetupAttempts,
  SetupIntents: () => SetupIntents,
  ShippingRates: () => ShippingRates,
  Sigma: () => Sigma,
  Sources: () => Sources,
  SubscriptionItems: () => SubscriptionItems,
  SubscriptionSchedules: () => SubscriptionSchedules,
  Subscriptions: () => Subscriptions,
  Tax: () => Tax,
  TaxCodes: () => TaxCodes,
  TaxRates: () => TaxRates,
  Terminal: () => Terminal,
  TestHelpers: () => TestHelpers,
  Tokens: () => Tokens,
  Topups: () => Topups,
  Transfers: () => Transfers,
  Treasury: () => Treasury,
  WebhookEndpoints: () => WebhookEndpoints
});
init_modules_watch_stub();

// node_modules/stripe/esm/ResourceNamespace.js
init_modules_watch_stub();
function ResourceNamespace(stripe, resources) {
  for (const name in resources) {
    const camelCaseName = name[0].toLowerCase() + name.substring(1);
    const resource = new resources[name](stripe);
    this[camelCaseName] = resource;
  }
}
__name(ResourceNamespace, "ResourceNamespace");
function resourceNamespace(namespace, resources) {
  return function(stripe) {
    return new ResourceNamespace(stripe, resources);
  };
}
__name(resourceNamespace, "resourceNamespace");

// node_modules/stripe/esm/resources/FinancialConnections/Accounts.js
init_modules_watch_stub();

// node_modules/stripe/esm/StripeResource.js
init_modules_watch_stub();

// node_modules/stripe/esm/utils.js
init_modules_watch_stub();
var qs = __toESM(require_lib(), 1);
var OPTIONS_KEYS = [
  "apiKey",
  "idempotencyKey",
  "stripeAccount",
  "apiVersion",
  "maxNetworkRetries",
  "timeout",
  "host"
];
function isOptionsHash(o) {
  return o && typeof o === "object" && OPTIONS_KEYS.some((prop) => Object.prototype.hasOwnProperty.call(o, prop));
}
__name(isOptionsHash, "isOptionsHash");
function stringifyRequestData(data) {
  return qs.stringify(data, {
    serializeDate: /* @__PURE__ */ __name((d) => Math.floor(d.getTime() / 1e3).toString(), "serializeDate")
  }).replace(/%5B/g, "[").replace(/%5D/g, "]");
}
__name(stringifyRequestData, "stringifyRequestData");
var makeURLInterpolator = /* @__PURE__ */ (() => {
  const rc = {
    "\n": "\\n",
    '"': '\\"',
    "\u2028": "\\u2028",
    "\u2029": "\\u2029"
  };
  return (str) => {
    const cleanString = str.replace(/["\n\r\u2028\u2029]/g, ($0) => rc[$0]);
    return (outputs) => {
      return cleanString.replace(/\{([\s\S]+?)\}/g, ($0, $1) => (
        // @ts-ignore
        encodeURIComponent(outputs[$1] || "")
      ));
    };
  };
})();
function extractUrlParams(path) {
  const params = path.match(/\{\w+\}/g);
  if (!params) {
    return [];
  }
  return params.map((param) => param.replace(/[{}]/g, ""));
}
__name(extractUrlParams, "extractUrlParams");
function getDataFromArgs(args) {
  if (!Array.isArray(args) || !args[0] || typeof args[0] !== "object") {
    return {};
  }
  if (!isOptionsHash(args[0])) {
    return args.shift();
  }
  const argKeys = Object.keys(args[0]);
  const optionKeysInArgs = argKeys.filter((key) => OPTIONS_KEYS.includes(key));
  if (optionKeysInArgs.length > 0 && optionKeysInArgs.length !== argKeys.length) {
    emitWarning(`Options found in arguments (${optionKeysInArgs.join(", ")}). Did you mean to pass an options object? See https://github.com/stripe/stripe-node/wiki/Passing-Options.`);
  }
  return {};
}
__name(getDataFromArgs, "getDataFromArgs");
function getOptionsFromArgs(args) {
  const opts = {
    auth: null,
    host: null,
    headers: {},
    settings: {}
  };
  if (args.length > 0) {
    const arg = args[args.length - 1];
    if (typeof arg === "string") {
      opts.auth = args.pop();
    } else if (isOptionsHash(arg)) {
      const params = Object.assign({}, args.pop());
      const extraKeys = Object.keys(params).filter((key) => !OPTIONS_KEYS.includes(key));
      if (extraKeys.length) {
        emitWarning(`Invalid options found (${extraKeys.join(", ")}); ignoring.`);
      }
      if (params.apiKey) {
        opts.auth = params.apiKey;
      }
      if (params.idempotencyKey) {
        opts.headers["Idempotency-Key"] = params.idempotencyKey;
      }
      if (params.stripeAccount) {
        opts.headers["Stripe-Account"] = params.stripeAccount;
      }
      if (params.apiVersion) {
        opts.headers["Stripe-Version"] = params.apiVersion;
      }
      if (Number.isInteger(params.maxNetworkRetries)) {
        opts.settings.maxNetworkRetries = params.maxNetworkRetries;
      }
      if (Number.isInteger(params.timeout)) {
        opts.settings.timeout = params.timeout;
      }
      if (params.host) {
        opts.host = params.host;
      }
    }
  }
  return opts;
}
__name(getOptionsFromArgs, "getOptionsFromArgs");
function protoExtend(sub) {
  const Super = this;
  const Constructor = Object.prototype.hasOwnProperty.call(sub, "constructor") ? sub.constructor : function(...args) {
    Super.apply(this, args);
  };
  Object.assign(Constructor, Super);
  Constructor.prototype = Object.create(Super.prototype);
  Object.assign(Constructor.prototype, sub);
  return Constructor;
}
__name(protoExtend, "protoExtend");
function removeNullish(obj) {
  if (typeof obj !== "object") {
    throw new Error("Argument must be an object");
  }
  return Object.keys(obj).reduce((result, key) => {
    if (obj[key] != null) {
      result[key] = obj[key];
    }
    return result;
  }, {});
}
__name(removeNullish, "removeNullish");
function normalizeHeaders(obj) {
  if (!(obj && typeof obj === "object")) {
    return obj;
  }
  return Object.keys(obj).reduce((result, header) => {
    result[normalizeHeader(header)] = obj[header];
    return result;
  }, {});
}
__name(normalizeHeaders, "normalizeHeaders");
function normalizeHeader(header) {
  return header.split("-").map((text) => text.charAt(0).toUpperCase() + text.substr(1).toLowerCase()).join("-");
}
__name(normalizeHeader, "normalizeHeader");
function callbackifyPromiseWithTimeout(promise, callback) {
  if (callback) {
    return promise.then((res) => {
      setTimeout(() => {
        callback(null, res);
      }, 0);
    }, (err) => {
      setTimeout(() => {
        callback(err, null);
      }, 0);
    });
  }
  return promise;
}
__name(callbackifyPromiseWithTimeout, "callbackifyPromiseWithTimeout");
function pascalToCamelCase(name) {
  if (name === "OAuth") {
    return "oauth";
  } else {
    return name[0].toLowerCase() + name.substring(1);
  }
}
__name(pascalToCamelCase, "pascalToCamelCase");
function emitWarning(warning) {
  if (typeof process.emitWarning !== "function") {
    return console.warn(`Stripe: ${warning}`);
  }
  return process.emitWarning(warning, "Stripe");
}
__name(emitWarning, "emitWarning");
function isObject(obj) {
  const type = typeof obj;
  return (type === "function" || type === "object") && !!obj;
}
__name(isObject, "isObject");
function flattenAndStringify(data) {
  const result = {};
  const step = /* @__PURE__ */ __name((obj, prevKey) => {
    Object.keys(obj).forEach((key) => {
      const value = obj[key];
      const newKey = prevKey ? `${prevKey}[${key}]` : key;
      if (isObject(value)) {
        if (!(value instanceof Uint8Array) && !Object.prototype.hasOwnProperty.call(value, "data")) {
          return step(value, newKey);
        } else {
          result[newKey] = value;
        }
      } else {
        result[newKey] = String(value);
      }
    });
  }, "step");
  step(data, null);
  return result;
}
__name(flattenAndStringify, "flattenAndStringify");
function validateInteger(name, n, defaultVal) {
  if (!Number.isInteger(n)) {
    if (defaultVal !== void 0) {
      return defaultVal;
    } else {
      throw new Error(`${name} must be an integer`);
    }
  }
  return n;
}
__name(validateInteger, "validateInteger");
function determineProcessUserAgentProperties() {
  return typeof process === "undefined" ? {} : {
    lang_version: process.version,
    platform: process.platform
  };
}
__name(determineProcessUserAgentProperties, "determineProcessUserAgentProperties");

// node_modules/stripe/esm/StripeMethod.js
init_modules_watch_stub();

// node_modules/stripe/esm/autoPagination.js
init_modules_watch_stub();
var StripeIterator = class {
  static {
    __name(this, "StripeIterator");
  }
  constructor(firstPagePromise, requestArgs, spec, stripeResource) {
    this.index = 0;
    this.pagePromise = firstPagePromise;
    this.promiseCache = { currentPromise: null };
    this.requestArgs = requestArgs;
    this.spec = spec;
    this.stripeResource = stripeResource;
  }
  async iterate(pageResult) {
    if (!(pageResult && pageResult.data && typeof pageResult.data.length === "number")) {
      throw Error("Unexpected: Stripe API response does not have a well-formed `data` array.");
    }
    const reverseIteration = isReverseIteration(this.requestArgs);
    if (this.index < pageResult.data.length) {
      const idx = reverseIteration ? pageResult.data.length - 1 - this.index : this.index;
      const value = pageResult.data[idx];
      this.index += 1;
      return { value, done: false };
    } else if (pageResult.has_more) {
      this.index = 0;
      this.pagePromise = this.getNextPage(pageResult);
      const nextPageResult = await this.pagePromise;
      return this.iterate(nextPageResult);
    }
    return { done: true, value: void 0 };
  }
  /** @abstract */
  getNextPage(_pageResult) {
    throw new Error("Unimplemented");
  }
  async _next() {
    return this.iterate(await this.pagePromise);
  }
  next() {
    if (this.promiseCache.currentPromise) {
      return this.promiseCache.currentPromise;
    }
    const nextPromise = (async () => {
      const ret = await this._next();
      this.promiseCache.currentPromise = null;
      return ret;
    })();
    this.promiseCache.currentPromise = nextPromise;
    return nextPromise;
  }
};
var ListIterator = class extends StripeIterator {
  static {
    __name(this, "ListIterator");
  }
  getNextPage(pageResult) {
    const reverseIteration = isReverseIteration(this.requestArgs);
    const lastId = getLastId(pageResult, reverseIteration);
    return this.stripeResource._makeRequest(this.requestArgs, this.spec, {
      [reverseIteration ? "ending_before" : "starting_after"]: lastId
    });
  }
};
var SearchIterator = class extends StripeIterator {
  static {
    __name(this, "SearchIterator");
  }
  getNextPage(pageResult) {
    if (!pageResult.next_page) {
      throw Error("Unexpected: Stripe API response does not have a well-formed `next_page` field, but `has_more` was true.");
    }
    return this.stripeResource._makeRequest(this.requestArgs, this.spec, {
      page: pageResult.next_page
    });
  }
};
var makeAutoPaginationMethods = /* @__PURE__ */ __name((stripeResource, requestArgs, spec, firstPagePromise) => {
  if (spec.methodType === "search") {
    return makeAutoPaginationMethodsFromIterator(new SearchIterator(firstPagePromise, requestArgs, spec, stripeResource));
  }
  if (spec.methodType === "list") {
    return makeAutoPaginationMethodsFromIterator(new ListIterator(firstPagePromise, requestArgs, spec, stripeResource));
  }
  return null;
}, "makeAutoPaginationMethods");
var makeAutoPaginationMethodsFromIterator = /* @__PURE__ */ __name((iterator) => {
  const autoPagingEach = makeAutoPagingEach((...args) => iterator.next(...args));
  const autoPagingToArray = makeAutoPagingToArray(autoPagingEach);
  const autoPaginationMethods = {
    autoPagingEach,
    autoPagingToArray,
    // Async iterator functions:
    next: /* @__PURE__ */ __name(() => iterator.next(), "next"),
    return: /* @__PURE__ */ __name(() => {
      return {};
    }, "return"),
    [getAsyncIteratorSymbol()]: () => {
      return autoPaginationMethods;
    }
  };
  return autoPaginationMethods;
}, "makeAutoPaginationMethodsFromIterator");
function getAsyncIteratorSymbol() {
  if (typeof Symbol !== "undefined" && Symbol.asyncIterator) {
    return Symbol.asyncIterator;
  }
  return "@@asyncIterator";
}
__name(getAsyncIteratorSymbol, "getAsyncIteratorSymbol");
function getDoneCallback(args) {
  if (args.length < 2) {
    return null;
  }
  const onDone = args[1];
  if (typeof onDone !== "function") {
    throw Error(`The second argument to autoPagingEach, if present, must be a callback function; received ${typeof onDone}`);
  }
  return onDone;
}
__name(getDoneCallback, "getDoneCallback");
function getItemCallback(args) {
  if (args.length === 0) {
    return void 0;
  }
  const onItem = args[0];
  if (typeof onItem !== "function") {
    throw Error(`The first argument to autoPagingEach, if present, must be a callback function; received ${typeof onItem}`);
  }
  if (onItem.length === 2) {
    return onItem;
  }
  if (onItem.length > 2) {
    throw Error(`The \`onItem\` callback function passed to autoPagingEach must accept at most two arguments; got ${onItem}`);
  }
  return /* @__PURE__ */ __name(function _onItem(item, next) {
    const shouldContinue = onItem(item);
    next(shouldContinue);
  }, "_onItem");
}
__name(getItemCallback, "getItemCallback");
function getLastId(listResult, reverseIteration) {
  const lastIdx = reverseIteration ? 0 : listResult.data.length - 1;
  const lastItem = listResult.data[lastIdx];
  const lastId = lastItem && lastItem.id;
  if (!lastId) {
    throw Error("Unexpected: No `id` found on the last item while auto-paging a list.");
  }
  return lastId;
}
__name(getLastId, "getLastId");
function makeAutoPagingEach(asyncIteratorNext) {
  return /* @__PURE__ */ __name(function autoPagingEach() {
    const args = [].slice.call(arguments);
    const onItem = getItemCallback(args);
    const onDone = getDoneCallback(args);
    if (args.length > 2) {
      throw Error(`autoPagingEach takes up to two arguments; received ${args}`);
    }
    const autoPagePromise = wrapAsyncIteratorWithCallback(
      asyncIteratorNext,
      // @ts-ignore we might need a null check
      onItem
    );
    return callbackifyPromiseWithTimeout(autoPagePromise, onDone);
  }, "autoPagingEach");
}
__name(makeAutoPagingEach, "makeAutoPagingEach");
function makeAutoPagingToArray(autoPagingEach) {
  return /* @__PURE__ */ __name(function autoPagingToArray(opts, onDone) {
    const limit = opts && opts.limit;
    if (!limit) {
      throw Error("You must pass a `limit` option to autoPagingToArray, e.g., `autoPagingToArray({limit: 1000});`.");
    }
    if (limit > 1e4) {
      throw Error("You cannot specify a limit of more than 10,000 items to fetch in `autoPagingToArray`; use `autoPagingEach` to iterate through longer lists.");
    }
    const promise = new Promise((resolve, reject) => {
      const items = [];
      autoPagingEach((item) => {
        items.push(item);
        if (items.length >= limit) {
          return false;
        }
      }).then(() => {
        resolve(items);
      }).catch(reject);
    });
    return callbackifyPromiseWithTimeout(promise, onDone);
  }, "autoPagingToArray");
}
__name(makeAutoPagingToArray, "makeAutoPagingToArray");
function wrapAsyncIteratorWithCallback(asyncIteratorNext, onItem) {
  return new Promise((resolve, reject) => {
    function handleIteration(iterResult) {
      if (iterResult.done) {
        resolve();
        return;
      }
      const item = iterResult.value;
      return new Promise((next) => {
        onItem(item, next);
      }).then((shouldContinue) => {
        if (shouldContinue === false) {
          return handleIteration({ done: true, value: void 0 });
        } else {
          return asyncIteratorNext().then(handleIteration);
        }
      });
    }
    __name(handleIteration, "handleIteration");
    asyncIteratorNext().then(handleIteration).catch(reject);
  });
}
__name(wrapAsyncIteratorWithCallback, "wrapAsyncIteratorWithCallback");
function isReverseIteration(requestArgs) {
  const args = [].slice.call(requestArgs);
  const dataFromArgs = getDataFromArgs(args);
  return !!dataFromArgs.ending_before;
}
__name(isReverseIteration, "isReverseIteration");

// node_modules/stripe/esm/StripeMethod.js
function stripeMethod(spec) {
  if (spec.path !== void 0 && spec.fullPath !== void 0) {
    throw new Error(`Method spec specified both a 'path' (${spec.path}) and a 'fullPath' (${spec.fullPath}).`);
  }
  return function(...args) {
    const callback = typeof args[args.length - 1] == "function" && args.pop();
    spec.urlParams = extractUrlParams(spec.fullPath || this.createResourcePathWithSymbols(spec.path || ""));
    const requestPromise = callbackifyPromiseWithTimeout(this._makeRequest(args, spec, {}), callback);
    Object.assign(requestPromise, makeAutoPaginationMethods(this, args, spec, requestPromise));
    return requestPromise;
  };
}
__name(stripeMethod, "stripeMethod");

// node_modules/stripe/esm/StripeResource.js
StripeResource.extend = protoExtend;
StripeResource.method = stripeMethod;
StripeResource.MAX_BUFFERED_REQUEST_METRICS = 100;
function StripeResource(stripe, deprecatedUrlData) {
  this._stripe = stripe;
  if (deprecatedUrlData) {
    throw new Error("Support for curried url params was dropped in stripe-node v7.0.0. Instead, pass two ids.");
  }
  this.basePath = makeURLInterpolator(
    // @ts-ignore changing type of basePath
    this.basePath || stripe.getApiField("basePath")
  );
  this.resourcePath = this.path;
  this.path = makeURLInterpolator(this.path);
  this.initialize(...arguments);
}
__name(StripeResource, "StripeResource");
StripeResource.prototype = {
  _stripe: null,
  // @ts-ignore the type of path changes in ctor
  path: "",
  resourcePath: "",
  // Methods that don't use the API's default '/v1' path can override it with this setting.
  basePath: null,
  initialize() {
  },
  // Function to override the default data processor. This allows full control
  // over how a StripeResource's request data will get converted into an HTTP
  // body. This is useful for non-standard HTTP requests. The function should
  // take method name, data, and headers as arguments.
  requestDataProcessor: null,
  // Function to add a validation checks before sending the request, errors should
  // be thrown, and they will be passed to the callback/promise.
  validateRequest: null,
  createFullPath(commandPath, urlData) {
    const urlParts = [this.basePath(urlData), this.path(urlData)];
    if (typeof commandPath === "function") {
      const computedCommandPath = commandPath(urlData);
      if (computedCommandPath) {
        urlParts.push(computedCommandPath);
      }
    } else {
      urlParts.push(commandPath);
    }
    return this._joinUrlParts(urlParts);
  },
  // Creates a relative resource path with symbols left in (unlike
  // createFullPath which takes some data to replace them with). For example it
  // might produce: /invoices/{id}
  createResourcePathWithSymbols(pathWithSymbols) {
    if (pathWithSymbols) {
      return `/${this._joinUrlParts([this.resourcePath, pathWithSymbols])}`;
    } else {
      return `/${this.resourcePath}`;
    }
  },
  _joinUrlParts(parts) {
    return parts.join("/").replace(/\/{2,}/g, "/");
  },
  _getRequestOpts(requestArgs, spec, overrideData) {
    const requestMethod = (spec.method || "GET").toUpperCase();
    const urlParams = spec.urlParams || [];
    const encode = spec.encode || ((data2) => data2);
    const isUsingFullPath = !!spec.fullPath;
    const commandPath = makeURLInterpolator(isUsingFullPath ? spec.fullPath : spec.path || "");
    const path = isUsingFullPath ? spec.fullPath : this.createResourcePathWithSymbols(spec.path);
    const args = [].slice.call(requestArgs);
    const urlData = urlParams.reduce((urlData2, param) => {
      const arg = args.shift();
      if (typeof arg !== "string") {
        throw new Error(`Stripe: Argument "${param}" must be a string, but got: ${arg} (on API request to \`${requestMethod} ${path}\`)`);
      }
      urlData2[param] = arg;
      return urlData2;
    }, {});
    const dataFromArgs = getDataFromArgs(args);
    const data = encode(Object.assign({}, dataFromArgs, overrideData));
    const options = getOptionsFromArgs(args);
    const host = options.host || spec.host;
    const streaming = !!spec.streaming;
    if (args.filter((x) => x != null).length) {
      throw new Error(`Stripe: Unknown arguments (${args}). Did you mean to pass an options object? See https://github.com/stripe/stripe-node/wiki/Passing-Options. (on API request to ${requestMethod} \`${path}\`)`);
    }
    const requestPath = isUsingFullPath ? commandPath(urlData) : this.createFullPath(commandPath, urlData);
    const headers = Object.assign(options.headers, spec.headers);
    if (spec.validator) {
      spec.validator(data, { headers });
    }
    const dataInQuery = spec.method === "GET" || spec.method === "DELETE";
    const bodyData = dataInQuery ? {} : data;
    const queryData = dataInQuery ? data : {};
    return {
      requestMethod,
      requestPath,
      bodyData,
      queryData,
      auth: options.auth,
      headers,
      host: host !== null && host !== void 0 ? host : null,
      streaming,
      settings: options.settings
    };
  },
  _makeRequest(requestArgs, spec, overrideData) {
    return new Promise((resolve, reject) => {
      var _a;
      let opts;
      try {
        opts = this._getRequestOpts(requestArgs, spec, overrideData);
      } catch (err) {
        reject(err);
        return;
      }
      function requestCallback(err, response) {
        if (err) {
          reject(err);
        } else {
          resolve(spec.transformResponseData ? spec.transformResponseData(response) : response);
        }
      }
      __name(requestCallback, "requestCallback");
      const emptyQuery = Object.keys(opts.queryData).length === 0;
      const path = [
        opts.requestPath,
        emptyQuery ? "" : "?",
        stringifyRequestData(opts.queryData)
      ].join("");
      const { headers, settings } = opts;
      this._stripe._requestSender._request(opts.requestMethod, opts.host, path, opts.bodyData, opts.auth, { headers, settings, streaming: opts.streaming }, requestCallback, (_a = this.requestDataProcessor) === null || _a === void 0 ? void 0 : _a.bind(this));
    });
  }
};

// node_modules/stripe/esm/resources/FinancialConnections/Accounts.js
var stripeMethod2 = StripeResource.method;
var Accounts = StripeResource.extend({
  retrieve: stripeMethod2({
    method: "GET",
    fullPath: "/v1/financial_connections/accounts/{account}"
  }),
  list: stripeMethod2({
    method: "GET",
    fullPath: "/v1/financial_connections/accounts",
    methodType: "list"
  }),
  disconnect: stripeMethod2({
    method: "POST",
    fullPath: "/v1/financial_connections/accounts/{account}/disconnect"
  }),
  listOwners: stripeMethod2({
    method: "GET",
    fullPath: "/v1/financial_connections/accounts/{account}/owners",
    methodType: "list"
  }),
  refresh: stripeMethod2({
    method: "POST",
    fullPath: "/v1/financial_connections/accounts/{account}/refresh"
  })
});

// node_modules/stripe/esm/resources/Issuing/Authorizations.js
init_modules_watch_stub();
var stripeMethod3 = StripeResource.method;
var Authorizations = StripeResource.extend({
  retrieve: stripeMethod3({
    method: "GET",
    fullPath: "/v1/issuing/authorizations/{authorization}"
  }),
  update: stripeMethod3({
    method: "POST",
    fullPath: "/v1/issuing/authorizations/{authorization}"
  }),
  list: stripeMethod3({
    method: "GET",
    fullPath: "/v1/issuing/authorizations",
    methodType: "list"
  }),
  approve: stripeMethod3({
    method: "POST",
    fullPath: "/v1/issuing/authorizations/{authorization}/approve"
  }),
  decline: stripeMethod3({
    method: "POST",
    fullPath: "/v1/issuing/authorizations/{authorization}/decline"
  })
});

// node_modules/stripe/esm/resources/Tax/Calculations.js
init_modules_watch_stub();
var stripeMethod4 = StripeResource.method;
var Calculations = StripeResource.extend({
  create: stripeMethod4({ method: "POST", fullPath: "/v1/tax/calculations" }),
  listLineItems: stripeMethod4({
    method: "GET",
    fullPath: "/v1/tax/calculations/{calculation}/line_items",
    methodType: "list"
  })
});

// node_modules/stripe/esm/resources/Issuing/Cardholders.js
init_modules_watch_stub();
var stripeMethod5 = StripeResource.method;
var Cardholders = StripeResource.extend({
  create: stripeMethod5({ method: "POST", fullPath: "/v1/issuing/cardholders" }),
  retrieve: stripeMethod5({
    method: "GET",
    fullPath: "/v1/issuing/cardholders/{cardholder}"
  }),
  update: stripeMethod5({
    method: "POST",
    fullPath: "/v1/issuing/cardholders/{cardholder}"
  }),
  list: stripeMethod5({
    method: "GET",
    fullPath: "/v1/issuing/cardholders",
    methodType: "list"
  })
});

// node_modules/stripe/esm/resources/TestHelpers/Issuing/Cards.js
init_modules_watch_stub();
var stripeMethod6 = StripeResource.method;
var Cards = StripeResource.extend({
  deliverCard: stripeMethod6({
    method: "POST",
    fullPath: "/v1/test_helpers/issuing/cards/{card}/shipping/deliver"
  }),
  failCard: stripeMethod6({
    method: "POST",
    fullPath: "/v1/test_helpers/issuing/cards/{card}/shipping/fail"
  }),
  returnCard: stripeMethod6({
    method: "POST",
    fullPath: "/v1/test_helpers/issuing/cards/{card}/shipping/return"
  }),
  shipCard: stripeMethod6({
    method: "POST",
    fullPath: "/v1/test_helpers/issuing/cards/{card}/shipping/ship"
  })
});

// node_modules/stripe/esm/resources/Issuing/Cards.js
init_modules_watch_stub();
var stripeMethod7 = StripeResource.method;
var Cards2 = StripeResource.extend({
  create: stripeMethod7({ method: "POST", fullPath: "/v1/issuing/cards" }),
  retrieve: stripeMethod7({ method: "GET", fullPath: "/v1/issuing/cards/{card}" }),
  update: stripeMethod7({ method: "POST", fullPath: "/v1/issuing/cards/{card}" }),
  list: stripeMethod7({
    method: "GET",
    fullPath: "/v1/issuing/cards",
    methodType: "list"
  })
});

// node_modules/stripe/esm/resources/BillingPortal/Configurations.js
init_modules_watch_stub();
var stripeMethod8 = StripeResource.method;
var Configurations = StripeResource.extend({
  create: stripeMethod8({
    method: "POST",
    fullPath: "/v1/billing_portal/configurations"
  }),
  retrieve: stripeMethod8({
    method: "GET",
    fullPath: "/v1/billing_portal/configurations/{configuration}"
  }),
  update: stripeMethod8({
    method: "POST",
    fullPath: "/v1/billing_portal/configurations/{configuration}"
  }),
  list: stripeMethod8({
    method: "GET",
    fullPath: "/v1/billing_portal/configurations",
    methodType: "list"
  })
});

// node_modules/stripe/esm/resources/Terminal/Configurations.js
init_modules_watch_stub();
var stripeMethod9 = StripeResource.method;
var Configurations2 = StripeResource.extend({
  create: stripeMethod9({
    method: "POST",
    fullPath: "/v1/terminal/configurations"
  }),
  retrieve: stripeMethod9({
    method: "GET",
    fullPath: "/v1/terminal/configurations/{configuration}"
  }),
  update: stripeMethod9({
    method: "POST",
    fullPath: "/v1/terminal/configurations/{configuration}"
  }),
  list: stripeMethod9({
    method: "GET",
    fullPath: "/v1/terminal/configurations",
    methodType: "list"
  }),
  del: stripeMethod9({
    method: "DELETE",
    fullPath: "/v1/terminal/configurations/{configuration}"
  })
});

// node_modules/stripe/esm/resources/Terminal/ConnectionTokens.js
init_modules_watch_stub();
var stripeMethod10 = StripeResource.method;
var ConnectionTokens = StripeResource.extend({
  create: stripeMethod10({
    method: "POST",
    fullPath: "/v1/terminal/connection_tokens"
  })
});

// node_modules/stripe/esm/resources/Treasury/CreditReversals.js
init_modules_watch_stub();
var stripeMethod11 = StripeResource.method;
var CreditReversals = StripeResource.extend({
  create: stripeMethod11({
    method: "POST",
    fullPath: "/v1/treasury/credit_reversals"
  }),
  retrieve: stripeMethod11({
    method: "GET",
    fullPath: "/v1/treasury/credit_reversals/{credit_reversal}"
  }),
  list: stripeMethod11({
    method: "GET",
    fullPath: "/v1/treasury/credit_reversals",
    methodType: "list"
  })
});

// node_modules/stripe/esm/resources/TestHelpers/Customers.js
init_modules_watch_stub();
var stripeMethod12 = StripeResource.method;
var Customers = StripeResource.extend({
  fundCashBalance: stripeMethod12({
    method: "POST",
    fullPath: "/v1/test_helpers/customers/{customer}/fund_cash_balance"
  })
});

// node_modules/stripe/esm/resources/Treasury/DebitReversals.js
init_modules_watch_stub();
var stripeMethod13 = StripeResource.method;
var DebitReversals = StripeResource.extend({
  create: stripeMethod13({
    method: "POST",
    fullPath: "/v1/treasury/debit_reversals"
  }),
  retrieve: stripeMethod13({
    method: "GET",
    fullPath: "/v1/treasury/debit_reversals/{debit_reversal}"
  }),
  list: stripeMethod13({
    method: "GET",
    fullPath: "/v1/treasury/debit_reversals",
    methodType: "list"
  })
});

// node_modules/stripe/esm/resources/Issuing/Disputes.js
init_modules_watch_stub();
var stripeMethod14 = StripeResource.method;
var Disputes = StripeResource.extend({
  create: stripeMethod14({ method: "POST", fullPath: "/v1/issuing/disputes" }),
  retrieve: stripeMethod14({
    method: "GET",
    fullPath: "/v1/issuing/disputes/{dispute}"
  }),
  update: stripeMethod14({
    method: "POST",
    fullPath: "/v1/issuing/disputes/{dispute}"
  }),
  list: stripeMethod14({
    method: "GET",
    fullPath: "/v1/issuing/disputes",
    methodType: "list"
  }),
  submit: stripeMethod14({
    method: "POST",
    fullPath: "/v1/issuing/disputes/{dispute}/submit"
  })
});

// node_modules/stripe/esm/resources/Radar/EarlyFraudWarnings.js
init_modules_watch_stub();
var stripeMethod15 = StripeResource.method;
var EarlyFraudWarnings = StripeResource.extend({
  retrieve: stripeMethod15({
    method: "GET",
    fullPath: "/v1/radar/early_fraud_warnings/{early_fraud_warning}"
  }),
  list: stripeMethod15({
    method: "GET",
    fullPath: "/v1/radar/early_fraud_warnings",
    methodType: "list"
  })
});

// node_modules/stripe/esm/resources/Treasury/FinancialAccounts.js
init_modules_watch_stub();
var stripeMethod16 = StripeResource.method;
var FinancialAccounts = StripeResource.extend({
  create: stripeMethod16({
    method: "POST",
    fullPath: "/v1/treasury/financial_accounts"
  }),
  retrieve: stripeMethod16({
    method: "GET",
    fullPath: "/v1/treasury/financial_accounts/{financial_account}"
  }),
  update: stripeMethod16({
    method: "POST",
    fullPath: "/v1/treasury/financial_accounts/{financial_account}"
  }),
  list: stripeMethod16({
    method: "GET",
    fullPath: "/v1/treasury/financial_accounts",
    methodType: "list"
  }),
  retrieveFeatures: stripeMethod16({
    method: "GET",
    fullPath: "/v1/treasury/financial_accounts/{financial_account}/features"
  }),
  updateFeatures: stripeMethod16({
    method: "POST",
    fullPath: "/v1/treasury/financial_accounts/{financial_account}/features"
  })
});

// node_modules/stripe/esm/resources/TestHelpers/Treasury/InboundTransfers.js
init_modules_watch_stub();
var stripeMethod17 = StripeResource.method;
var InboundTransfers = StripeResource.extend({
  fail: stripeMethod17({
    method: "POST",
    fullPath: "/v1/test_helpers/treasury/inbound_transfers/{id}/fail"
  }),
  returnInboundTransfer: stripeMethod17({
    method: "POST",
    fullPath: "/v1/test_helpers/treasury/inbound_transfers/{id}/return"
  }),
  succeed: stripeMethod17({
    method: "POST",
    fullPath: "/v1/test_helpers/treasury/inbound_transfers/{id}/succeed"
  })
});

// node_modules/stripe/esm/resources/Treasury/InboundTransfers.js
init_modules_watch_stub();
var stripeMethod18 = StripeResource.method;
var InboundTransfers2 = StripeResource.extend({
  create: stripeMethod18({
    method: "POST",
    fullPath: "/v1/treasury/inbound_transfers"
  }),
  retrieve: stripeMethod18({
    method: "GET",
    fullPath: "/v1/treasury/inbound_transfers/{id}"
  }),
  list: stripeMethod18({
    method: "GET",
    fullPath: "/v1/treasury/inbound_transfers",
    methodType: "list"
  }),
  cancel: stripeMethod18({
    method: "POST",
    fullPath: "/v1/treasury/inbound_transfers/{inbound_transfer}/cancel"
  })
});

// node_modules/stripe/esm/resources/Terminal/Locations.js
init_modules_watch_stub();
var stripeMethod19 = StripeResource.method;
var Locations = StripeResource.extend({
  create: stripeMethod19({ method: "POST", fullPath: "/v1/terminal/locations" }),
  retrieve: stripeMethod19({
    method: "GET",
    fullPath: "/v1/terminal/locations/{location}"
  }),
  update: stripeMethod19({
    method: "POST",
    fullPath: "/v1/terminal/locations/{location}"
  }),
  list: stripeMethod19({
    method: "GET",
    fullPath: "/v1/terminal/locations",
    methodType: "list"
  }),
  del: stripeMethod19({
    method: "DELETE",
    fullPath: "/v1/terminal/locations/{location}"
  })
});

// node_modules/stripe/esm/resources/TestHelpers/Treasury/OutboundPayments.js
init_modules_watch_stub();
var stripeMethod20 = StripeResource.method;
var OutboundPayments = StripeResource.extend({
  fail: stripeMethod20({
    method: "POST",
    fullPath: "/v1/test_helpers/treasury/outbound_payments/{id}/fail"
  }),
  post: stripeMethod20({
    method: "POST",
    fullPath: "/v1/test_helpers/treasury/outbound_payments/{id}/post"
  }),
  returnOutboundPayment: stripeMethod20({
    method: "POST",
    fullPath: "/v1/test_helpers/treasury/outbound_payments/{id}/return"
  })
});

// node_modules/stripe/esm/resources/Treasury/OutboundPayments.js
init_modules_watch_stub();
var stripeMethod21 = StripeResource.method;
var OutboundPayments2 = StripeResource.extend({
  create: stripeMethod21({
    method: "POST",
    fullPath: "/v1/treasury/outbound_payments"
  }),
  retrieve: stripeMethod21({
    method: "GET",
    fullPath: "/v1/treasury/outbound_payments/{id}"
  }),
  list: stripeMethod21({
    method: "GET",
    fullPath: "/v1/treasury/outbound_payments",
    methodType: "list"
  }),
  cancel: stripeMethod21({
    method: "POST",
    fullPath: "/v1/treasury/outbound_payments/{id}/cancel"
  })
});

// node_modules/stripe/esm/resources/TestHelpers/Treasury/OutboundTransfers.js
init_modules_watch_stub();
var stripeMethod22 = StripeResource.method;
var OutboundTransfers = StripeResource.extend({
  fail: stripeMethod22({
    method: "POST",
    fullPath: "/v1/test_helpers/treasury/outbound_transfers/{outbound_transfer}/fail"
  }),
  post: stripeMethod22({
    method: "POST",
    fullPath: "/v1/test_helpers/treasury/outbound_transfers/{outbound_transfer}/post"
  }),
  returnOutboundTransfer: stripeMethod22({
    method: "POST",
    fullPath: "/v1/test_helpers/treasury/outbound_transfers/{outbound_transfer}/return"
  })
});

// node_modules/stripe/esm/resources/Treasury/OutboundTransfers.js
init_modules_watch_stub();
var stripeMethod23 = StripeResource.method;
var OutboundTransfers2 = StripeResource.extend({
  create: stripeMethod23({
    method: "POST",
    fullPath: "/v1/treasury/outbound_transfers"
  }),
  retrieve: stripeMethod23({
    method: "GET",
    fullPath: "/v1/treasury/outbound_transfers/{outbound_transfer}"
  }),
  list: stripeMethod23({
    method: "GET",
    fullPath: "/v1/treasury/outbound_transfers",
    methodType: "list"
  }),
  cancel: stripeMethod23({
    method: "POST",
    fullPath: "/v1/treasury/outbound_transfers/{outbound_transfer}/cancel"
  })
});

// node_modules/stripe/esm/resources/TestHelpers/Terminal/Readers.js
init_modules_watch_stub();
var stripeMethod24 = StripeResource.method;
var Readers = StripeResource.extend({
  presentPaymentMethod: stripeMethod24({
    method: "POST",
    fullPath: "/v1/test_helpers/terminal/readers/{reader}/present_payment_method"
  })
});

// node_modules/stripe/esm/resources/Terminal/Readers.js
init_modules_watch_stub();
var stripeMethod25 = StripeResource.method;
var Readers2 = StripeResource.extend({
  create: stripeMethod25({ method: "POST", fullPath: "/v1/terminal/readers" }),
  retrieve: stripeMethod25({
    method: "GET",
    fullPath: "/v1/terminal/readers/{reader}"
  }),
  update: stripeMethod25({
    method: "POST",
    fullPath: "/v1/terminal/readers/{reader}"
  }),
  list: stripeMethod25({
    method: "GET",
    fullPath: "/v1/terminal/readers",
    methodType: "list"
  }),
  del: stripeMethod25({
    method: "DELETE",
    fullPath: "/v1/terminal/readers/{reader}"
  }),
  cancelAction: stripeMethod25({
    method: "POST",
    fullPath: "/v1/terminal/readers/{reader}/cancel_action"
  }),
  processPaymentIntent: stripeMethod25({
    method: "POST",
    fullPath: "/v1/terminal/readers/{reader}/process_payment_intent"
  }),
  processSetupIntent: stripeMethod25({
    method: "POST",
    fullPath: "/v1/terminal/readers/{reader}/process_setup_intent"
  }),
  refundPayment: stripeMethod25({
    method: "POST",
    fullPath: "/v1/terminal/readers/{reader}/refund_payment"
  }),
  setReaderDisplay: stripeMethod25({
    method: "POST",
    fullPath: "/v1/terminal/readers/{reader}/set_reader_display"
  })
});

// node_modules/stripe/esm/resources/TestHelpers/Treasury/ReceivedCredits.js
init_modules_watch_stub();
var stripeMethod26 = StripeResource.method;
var ReceivedCredits = StripeResource.extend({
  create: stripeMethod26({
    method: "POST",
    fullPath: "/v1/test_helpers/treasury/received_credits"
  })
});

// node_modules/stripe/esm/resources/Treasury/ReceivedCredits.js
init_modules_watch_stub();
var stripeMethod27 = StripeResource.method;
var ReceivedCredits2 = StripeResource.extend({
  retrieve: stripeMethod27({
    method: "GET",
    fullPath: "/v1/treasury/received_credits/{id}"
  }),
  list: stripeMethod27({
    method: "GET",
    fullPath: "/v1/treasury/received_credits",
    methodType: "list"
  })
});

// node_modules/stripe/esm/resources/TestHelpers/Treasury/ReceivedDebits.js
init_modules_watch_stub();
var stripeMethod28 = StripeResource.method;
var ReceivedDebits = StripeResource.extend({
  create: stripeMethod28({
    method: "POST",
    fullPath: "/v1/test_helpers/treasury/received_debits"
  })
});

// node_modules/stripe/esm/resources/Treasury/ReceivedDebits.js
init_modules_watch_stub();
var stripeMethod29 = StripeResource.method;
var ReceivedDebits2 = StripeResource.extend({
  retrieve: stripeMethod29({
    method: "GET",
    fullPath: "/v1/treasury/received_debits/{id}"
  }),
  list: stripeMethod29({
    method: "GET",
    fullPath: "/v1/treasury/received_debits",
    methodType: "list"
  })
});

// node_modules/stripe/esm/resources/TestHelpers/Refunds.js
init_modules_watch_stub();
var stripeMethod30 = StripeResource.method;
var Refunds = StripeResource.extend({
  expire: stripeMethod30({
    method: "POST",
    fullPath: "/v1/test_helpers/refunds/{refund}/expire"
  })
});

// node_modules/stripe/esm/resources/Reporting/ReportRuns.js
init_modules_watch_stub();
var stripeMethod31 = StripeResource.method;
var ReportRuns = StripeResource.extend({
  create: stripeMethod31({ method: "POST", fullPath: "/v1/reporting/report_runs" }),
  retrieve: stripeMethod31({
    method: "GET",
    fullPath: "/v1/reporting/report_runs/{report_run}"
  }),
  list: stripeMethod31({
    method: "GET",
    fullPath: "/v1/reporting/report_runs",
    methodType: "list"
  })
});

// node_modules/stripe/esm/resources/Reporting/ReportTypes.js
init_modules_watch_stub();
var stripeMethod32 = StripeResource.method;
var ReportTypes = StripeResource.extend({
  retrieve: stripeMethod32({
    method: "GET",
    fullPath: "/v1/reporting/report_types/{report_type}"
  }),
  list: stripeMethod32({
    method: "GET",
    fullPath: "/v1/reporting/report_types",
    methodType: "list"
  })
});

// node_modules/stripe/esm/resources/Sigma/ScheduledQueryRuns.js
init_modules_watch_stub();
var stripeMethod33 = StripeResource.method;
var ScheduledQueryRuns = StripeResource.extend({
  retrieve: stripeMethod33({
    method: "GET",
    fullPath: "/v1/sigma/scheduled_query_runs/{scheduled_query_run}"
  }),
  list: stripeMethod33({
    method: "GET",
    fullPath: "/v1/sigma/scheduled_query_runs",
    methodType: "list"
  })
});

// node_modules/stripe/esm/resources/Apps/Secrets.js
init_modules_watch_stub();
var stripeMethod34 = StripeResource.method;
var Secrets = StripeResource.extend({
  create: stripeMethod34({ method: "POST", fullPath: "/v1/apps/secrets" }),
  list: stripeMethod34({
    method: "GET",
    fullPath: "/v1/apps/secrets",
    methodType: "list"
  }),
  deleteWhere: stripeMethod34({
    method: "POST",
    fullPath: "/v1/apps/secrets/delete"
  }),
  find: stripeMethod34({ method: "GET", fullPath: "/v1/apps/secrets/find" })
});

// node_modules/stripe/esm/resources/BillingPortal/Sessions.js
init_modules_watch_stub();
var stripeMethod35 = StripeResource.method;
var Sessions = StripeResource.extend({
  create: stripeMethod35({
    method: "POST",
    fullPath: "/v1/billing_portal/sessions"
  })
});

// node_modules/stripe/esm/resources/Checkout/Sessions.js
init_modules_watch_stub();
var stripeMethod36 = StripeResource.method;
var Sessions2 = StripeResource.extend({
  create: stripeMethod36({ method: "POST", fullPath: "/v1/checkout/sessions" }),
  retrieve: stripeMethod36({
    method: "GET",
    fullPath: "/v1/checkout/sessions/{session}"
  }),
  list: stripeMethod36({
    method: "GET",
    fullPath: "/v1/checkout/sessions",
    methodType: "list"
  }),
  expire: stripeMethod36({
    method: "POST",
    fullPath: "/v1/checkout/sessions/{session}/expire"
  }),
  listLineItems: stripeMethod36({
    method: "GET",
    fullPath: "/v1/checkout/sessions/{session}/line_items",
    methodType: "list"
  })
});

// node_modules/stripe/esm/resources/FinancialConnections/Sessions.js
init_modules_watch_stub();
var stripeMethod37 = StripeResource.method;
var Sessions3 = StripeResource.extend({
  create: stripeMethod37({
    method: "POST",
    fullPath: "/v1/financial_connections/sessions"
  }),
  retrieve: stripeMethod37({
    method: "GET",
    fullPath: "/v1/financial_connections/sessions/{session}"
  })
});

// node_modules/stripe/esm/resources/TestHelpers/TestClocks.js
init_modules_watch_stub();
var stripeMethod38 = StripeResource.method;
var TestClocks = StripeResource.extend({
  create: stripeMethod38({
    method: "POST",
    fullPath: "/v1/test_helpers/test_clocks"
  }),
  retrieve: stripeMethod38({
    method: "GET",
    fullPath: "/v1/test_helpers/test_clocks/{test_clock}"
  }),
  list: stripeMethod38({
    method: "GET",
    fullPath: "/v1/test_helpers/test_clocks",
    methodType: "list"
  }),
  del: stripeMethod38({
    method: "DELETE",
    fullPath: "/v1/test_helpers/test_clocks/{test_clock}"
  }),
  advance: stripeMethod38({
    method: "POST",
    fullPath: "/v1/test_helpers/test_clocks/{test_clock}/advance"
  })
});

// node_modules/stripe/esm/resources/Treasury/TransactionEntries.js
init_modules_watch_stub();
var stripeMethod39 = StripeResource.method;
var TransactionEntries = StripeResource.extend({
  retrieve: stripeMethod39({
    method: "GET",
    fullPath: "/v1/treasury/transaction_entries/{id}"
  }),
  list: stripeMethod39({
    method: "GET",
    fullPath: "/v1/treasury/transaction_entries",
    methodType: "list"
  })
});

// node_modules/stripe/esm/resources/Issuing/Transactions.js
init_modules_watch_stub();
var stripeMethod40 = StripeResource.method;
var Transactions = StripeResource.extend({
  retrieve: stripeMethod40({
    method: "GET",
    fullPath: "/v1/issuing/transactions/{transaction}"
  }),
  update: stripeMethod40({
    method: "POST",
    fullPath: "/v1/issuing/transactions/{transaction}"
  }),
  list: stripeMethod40({
    method: "GET",
    fullPath: "/v1/issuing/transactions",
    methodType: "list"
  })
});

// node_modules/stripe/esm/resources/Tax/Transactions.js
init_modules_watch_stub();
var stripeMethod41 = StripeResource.method;
var Transactions2 = StripeResource.extend({
  retrieve: stripeMethod41({
    method: "GET",
    fullPath: "/v1/tax/transactions/{transaction}"
  }),
  createFromCalculation: stripeMethod41({
    method: "POST",
    fullPath: "/v1/tax/transactions/create_from_calculation"
  }),
  createReversal: stripeMethod41({
    method: "POST",
    fullPath: "/v1/tax/transactions/create_reversal"
  }),
  listLineItems: stripeMethod41({
    method: "GET",
    fullPath: "/v1/tax/transactions/{transaction}/line_items",
    methodType: "list"
  })
});

// node_modules/stripe/esm/resources/Treasury/Transactions.js
init_modules_watch_stub();
var stripeMethod42 = StripeResource.method;
var Transactions3 = StripeResource.extend({
  retrieve: stripeMethod42({
    method: "GET",
    fullPath: "/v1/treasury/transactions/{id}"
  }),
  list: stripeMethod42({
    method: "GET",
    fullPath: "/v1/treasury/transactions",
    methodType: "list"
  })
});

// node_modules/stripe/esm/resources/Radar/ValueListItems.js
init_modules_watch_stub();
var stripeMethod43 = StripeResource.method;
var ValueListItems = StripeResource.extend({
  create: stripeMethod43({
    method: "POST",
    fullPath: "/v1/radar/value_list_items"
  }),
  retrieve: stripeMethod43({
    method: "GET",
    fullPath: "/v1/radar/value_list_items/{item}"
  }),
  list: stripeMethod43({
    method: "GET",
    fullPath: "/v1/radar/value_list_items",
    methodType: "list"
  }),
  del: stripeMethod43({
    method: "DELETE",
    fullPath: "/v1/radar/value_list_items/{item}"
  })
});

// node_modules/stripe/esm/resources/Radar/ValueLists.js
init_modules_watch_stub();
var stripeMethod44 = StripeResource.method;
var ValueLists = StripeResource.extend({
  create: stripeMethod44({ method: "POST", fullPath: "/v1/radar/value_lists" }),
  retrieve: stripeMethod44({
    method: "GET",
    fullPath: "/v1/radar/value_lists/{value_list}"
  }),
  update: stripeMethod44({
    method: "POST",
    fullPath: "/v1/radar/value_lists/{value_list}"
  }),
  list: stripeMethod44({
    method: "GET",
    fullPath: "/v1/radar/value_lists",
    methodType: "list"
  }),
  del: stripeMethod44({
    method: "DELETE",
    fullPath: "/v1/radar/value_lists/{value_list}"
  })
});

// node_modules/stripe/esm/resources/Identity/VerificationReports.js
init_modules_watch_stub();
var stripeMethod45 = StripeResource.method;
var VerificationReports = StripeResource.extend({
  retrieve: stripeMethod45({
    method: "GET",
    fullPath: "/v1/identity/verification_reports/{report}"
  }),
  list: stripeMethod45({
    method: "GET",
    fullPath: "/v1/identity/verification_reports",
    methodType: "list"
  })
});

// node_modules/stripe/esm/resources/Identity/VerificationSessions.js
init_modules_watch_stub();
var stripeMethod46 = StripeResource.method;
var VerificationSessions = StripeResource.extend({
  create: stripeMethod46({
    method: "POST",
    fullPath: "/v1/identity/verification_sessions"
  }),
  retrieve: stripeMethod46({
    method: "GET",
    fullPath: "/v1/identity/verification_sessions/{session}"
  }),
  update: stripeMethod46({
    method: "POST",
    fullPath: "/v1/identity/verification_sessions/{session}"
  }),
  list: stripeMethod46({
    method: "GET",
    fullPath: "/v1/identity/verification_sessions",
    methodType: "list"
  }),
  cancel: stripeMethod46({
    method: "POST",
    fullPath: "/v1/identity/verification_sessions/{session}/cancel"
  }),
  redact: stripeMethod46({
    method: "POST",
    fullPath: "/v1/identity/verification_sessions/{session}/redact"
  })
});

// node_modules/stripe/esm/resources/Accounts.js
init_modules_watch_stub();
var stripeMethod47 = StripeResource.method;
var Accounts2 = StripeResource.extend({
  create: stripeMethod47({ method: "POST", fullPath: "/v1/accounts" }),
  retrieve(id, ...args) {
    if (typeof id === "string") {
      return stripeMethod47({
        method: "GET",
        fullPath: "/v1/accounts/{id}"
      }).apply(this, [id, ...args]);
    } else {
      if (id === null || id === void 0) {
        [].shift.apply([id, ...args]);
      }
      return stripeMethod47({
        method: "GET",
        fullPath: "/v1/account"
      }).apply(this, [id, ...args]);
    }
  },
  update: stripeMethod47({ method: "POST", fullPath: "/v1/accounts/{account}" }),
  list: stripeMethod47({
    method: "GET",
    fullPath: "/v1/accounts",
    methodType: "list"
  }),
  del: stripeMethod47({ method: "DELETE", fullPath: "/v1/accounts/{account}" }),
  createExternalAccount: stripeMethod47({
    method: "POST",
    fullPath: "/v1/accounts/{account}/external_accounts"
  }),
  createLoginLink: stripeMethod47({
    method: "POST",
    fullPath: "/v1/accounts/{account}/login_links"
  }),
  createPerson: stripeMethod47({
    method: "POST",
    fullPath: "/v1/accounts/{account}/persons"
  }),
  deleteExternalAccount: stripeMethod47({
    method: "DELETE",
    fullPath: "/v1/accounts/{account}/external_accounts/{id}"
  }),
  deletePerson: stripeMethod47({
    method: "DELETE",
    fullPath: "/v1/accounts/{account}/persons/{person}"
  }),
  listCapabilities: stripeMethod47({
    method: "GET",
    fullPath: "/v1/accounts/{account}/capabilities",
    methodType: "list"
  }),
  listExternalAccounts: stripeMethod47({
    method: "GET",
    fullPath: "/v1/accounts/{account}/external_accounts",
    methodType: "list"
  }),
  listPersons: stripeMethod47({
    method: "GET",
    fullPath: "/v1/accounts/{account}/persons",
    methodType: "list"
  }),
  reject: stripeMethod47({
    method: "POST",
    fullPath: "/v1/accounts/{account}/reject"
  }),
  retrieveCapability: stripeMethod47({
    method: "GET",
    fullPath: "/v1/accounts/{account}/capabilities/{capability}"
  }),
  retrieveExternalAccount: stripeMethod47({
    method: "GET",
    fullPath: "/v1/accounts/{account}/external_accounts/{id}"
  }),
  retrievePerson: stripeMethod47({
    method: "GET",
    fullPath: "/v1/accounts/{account}/persons/{person}"
  }),
  updateCapability: stripeMethod47({
    method: "POST",
    fullPath: "/v1/accounts/{account}/capabilities/{capability}"
  }),
  updateExternalAccount: stripeMethod47({
    method: "POST",
    fullPath: "/v1/accounts/{account}/external_accounts/{id}"
  }),
  updatePerson: stripeMethod47({
    method: "POST",
    fullPath: "/v1/accounts/{account}/persons/{person}"
  })
});

// node_modules/stripe/esm/resources/AccountLinks.js
init_modules_watch_stub();
var stripeMethod48 = StripeResource.method;
var AccountLinks = StripeResource.extend({
  create: stripeMethod48({ method: "POST", fullPath: "/v1/account_links" })
});

// node_modules/stripe/esm/resources/ApplePayDomains.js
init_modules_watch_stub();
var stripeMethod49 = StripeResource.method;
var ApplePayDomains = StripeResource.extend({
  create: stripeMethod49({ method: "POST", fullPath: "/v1/apple_pay/domains" }),
  retrieve: stripeMethod49({
    method: "GET",
    fullPath: "/v1/apple_pay/domains/{domain}"
  }),
  list: stripeMethod49({
    method: "GET",
    fullPath: "/v1/apple_pay/domains",
    methodType: "list"
  }),
  del: stripeMethod49({
    method: "DELETE",
    fullPath: "/v1/apple_pay/domains/{domain}"
  })
});

// node_modules/stripe/esm/resources/ApplicationFees.js
init_modules_watch_stub();
var stripeMethod50 = StripeResource.method;
var ApplicationFees = StripeResource.extend({
  retrieve: stripeMethod50({
    method: "GET",
    fullPath: "/v1/application_fees/{id}"
  }),
  list: stripeMethod50({
    method: "GET",
    fullPath: "/v1/application_fees",
    methodType: "list"
  }),
  createRefund: stripeMethod50({
    method: "POST",
    fullPath: "/v1/application_fees/{id}/refunds"
  }),
  listRefunds: stripeMethod50({
    method: "GET",
    fullPath: "/v1/application_fees/{id}/refunds",
    methodType: "list"
  }),
  retrieveRefund: stripeMethod50({
    method: "GET",
    fullPath: "/v1/application_fees/{fee}/refunds/{id}"
  }),
  updateRefund: stripeMethod50({
    method: "POST",
    fullPath: "/v1/application_fees/{fee}/refunds/{id}"
  })
});

// node_modules/stripe/esm/resources/Balance.js
init_modules_watch_stub();
var stripeMethod51 = StripeResource.method;
var Balance = StripeResource.extend({
  retrieve: stripeMethod51({ method: "GET", fullPath: "/v1/balance" })
});

// node_modules/stripe/esm/resources/BalanceTransactions.js
init_modules_watch_stub();
var stripeMethod52 = StripeResource.method;
var BalanceTransactions = StripeResource.extend({
  retrieve: stripeMethod52({
    method: "GET",
    fullPath: "/v1/balance_transactions/{id}"
  }),
  list: stripeMethod52({
    method: "GET",
    fullPath: "/v1/balance_transactions",
    methodType: "list"
  })
});

// node_modules/stripe/esm/resources/Charges.js
init_modules_watch_stub();
var stripeMethod53 = StripeResource.method;
var Charges = StripeResource.extend({
  create: stripeMethod53({ method: "POST", fullPath: "/v1/charges" }),
  retrieve: stripeMethod53({ method: "GET", fullPath: "/v1/charges/{charge}" }),
  update: stripeMethod53({ method: "POST", fullPath: "/v1/charges/{charge}" }),
  list: stripeMethod53({
    method: "GET",
    fullPath: "/v1/charges",
    methodType: "list"
  }),
  capture: stripeMethod53({
    method: "POST",
    fullPath: "/v1/charges/{charge}/capture"
  }),
  search: stripeMethod53({
    method: "GET",
    fullPath: "/v1/charges/search",
    methodType: "search"
  })
});

// node_modules/stripe/esm/resources/CountrySpecs.js
init_modules_watch_stub();
var stripeMethod54 = StripeResource.method;
var CountrySpecs = StripeResource.extend({
  retrieve: stripeMethod54({
    method: "GET",
    fullPath: "/v1/country_specs/{country}"
  }),
  list: stripeMethod54({
    method: "GET",
    fullPath: "/v1/country_specs",
    methodType: "list"
  })
});

// node_modules/stripe/esm/resources/Coupons.js
init_modules_watch_stub();
var stripeMethod55 = StripeResource.method;
var Coupons = StripeResource.extend({
  create: stripeMethod55({ method: "POST", fullPath: "/v1/coupons" }),
  retrieve: stripeMethod55({ method: "GET", fullPath: "/v1/coupons/{coupon}" }),
  update: stripeMethod55({ method: "POST", fullPath: "/v1/coupons/{coupon}" }),
  list: stripeMethod55({
    method: "GET",
    fullPath: "/v1/coupons",
    methodType: "list"
  }),
  del: stripeMethod55({ method: "DELETE", fullPath: "/v1/coupons/{coupon}" })
});

// node_modules/stripe/esm/resources/CreditNotes.js
init_modules_watch_stub();
var stripeMethod56 = StripeResource.method;
var CreditNotes = StripeResource.extend({
  create: stripeMethod56({ method: "POST", fullPath: "/v1/credit_notes" }),
  retrieve: stripeMethod56({ method: "GET", fullPath: "/v1/credit_notes/{id}" }),
  update: stripeMethod56({ method: "POST", fullPath: "/v1/credit_notes/{id}" }),
  list: stripeMethod56({
    method: "GET",
    fullPath: "/v1/credit_notes",
    methodType: "list"
  }),
  listLineItems: stripeMethod56({
    method: "GET",
    fullPath: "/v1/credit_notes/{credit_note}/lines",
    methodType: "list"
  }),
  listPreviewLineItems: stripeMethod56({
    method: "GET",
    fullPath: "/v1/credit_notes/preview/lines",
    methodType: "list"
  }),
  preview: stripeMethod56({ method: "GET", fullPath: "/v1/credit_notes/preview" }),
  voidCreditNote: stripeMethod56({
    method: "POST",
    fullPath: "/v1/credit_notes/{id}/void"
  })
});

// node_modules/stripe/esm/resources/Customers.js
init_modules_watch_stub();
var stripeMethod57 = StripeResource.method;
var Customers2 = StripeResource.extend({
  create: stripeMethod57({ method: "POST", fullPath: "/v1/customers" }),
  retrieve: stripeMethod57({ method: "GET", fullPath: "/v1/customers/{customer}" }),
  update: stripeMethod57({ method: "POST", fullPath: "/v1/customers/{customer}" }),
  list: stripeMethod57({
    method: "GET",
    fullPath: "/v1/customers",
    methodType: "list"
  }),
  del: stripeMethod57({ method: "DELETE", fullPath: "/v1/customers/{customer}" }),
  createFundingInstructions: stripeMethod57({
    method: "POST",
    fullPath: "/v1/customers/{customer}/funding_instructions"
  }),
  createBalanceTransaction: stripeMethod57({
    method: "POST",
    fullPath: "/v1/customers/{customer}/balance_transactions"
  }),
  createSource: stripeMethod57({
    method: "POST",
    fullPath: "/v1/customers/{customer}/sources"
  }),
  createTaxId: stripeMethod57({
    method: "POST",
    fullPath: "/v1/customers/{customer}/tax_ids"
  }),
  deleteDiscount: stripeMethod57({
    method: "DELETE",
    fullPath: "/v1/customers/{customer}/discount"
  }),
  deleteSource: stripeMethod57({
    method: "DELETE",
    fullPath: "/v1/customers/{customer}/sources/{id}"
  }),
  deleteTaxId: stripeMethod57({
    method: "DELETE",
    fullPath: "/v1/customers/{customer}/tax_ids/{id}"
  }),
  listPaymentMethods: stripeMethod57({
    method: "GET",
    fullPath: "/v1/customers/{customer}/payment_methods",
    methodType: "list"
  }),
  listBalanceTransactions: stripeMethod57({
    method: "GET",
    fullPath: "/v1/customers/{customer}/balance_transactions",
    methodType: "list"
  }),
  listCashBalanceTransactions: stripeMethod57({
    method: "GET",
    fullPath: "/v1/customers/{customer}/cash_balance_transactions",
    methodType: "list"
  }),
  listSources: stripeMethod57({
    method: "GET",
    fullPath: "/v1/customers/{customer}/sources",
    methodType: "list"
  }),
  listTaxIds: stripeMethod57({
    method: "GET",
    fullPath: "/v1/customers/{customer}/tax_ids",
    methodType: "list"
  }),
  retrievePaymentMethod: stripeMethod57({
    method: "GET",
    fullPath: "/v1/customers/{customer}/payment_methods/{payment_method}"
  }),
  retrieveBalanceTransaction: stripeMethod57({
    method: "GET",
    fullPath: "/v1/customers/{customer}/balance_transactions/{transaction}"
  }),
  retrieveCashBalance: stripeMethod57({
    method: "GET",
    fullPath: "/v1/customers/{customer}/cash_balance"
  }),
  retrieveCashBalanceTransaction: stripeMethod57({
    method: "GET",
    fullPath: "/v1/customers/{customer}/cash_balance_transactions/{transaction}"
  }),
  retrieveSource: stripeMethod57({
    method: "GET",
    fullPath: "/v1/customers/{customer}/sources/{id}"
  }),
  retrieveTaxId: stripeMethod57({
    method: "GET",
    fullPath: "/v1/customers/{customer}/tax_ids/{id}"
  }),
  search: stripeMethod57({
    method: "GET",
    fullPath: "/v1/customers/search",
    methodType: "search"
  }),
  updateBalanceTransaction: stripeMethod57({
    method: "POST",
    fullPath: "/v1/customers/{customer}/balance_transactions/{transaction}"
  }),
  updateCashBalance: stripeMethod57({
    method: "POST",
    fullPath: "/v1/customers/{customer}/cash_balance"
  }),
  updateSource: stripeMethod57({
    method: "POST",
    fullPath: "/v1/customers/{customer}/sources/{id}"
  }),
  verifySource: stripeMethod57({
    method: "POST",
    fullPath: "/v1/customers/{customer}/sources/{id}/verify"
  })
});

// node_modules/stripe/esm/resources/Disputes.js
init_modules_watch_stub();
var stripeMethod58 = StripeResource.method;
var Disputes2 = StripeResource.extend({
  retrieve: stripeMethod58({ method: "GET", fullPath: "/v1/disputes/{dispute}" }),
  update: stripeMethod58({ method: "POST", fullPath: "/v1/disputes/{dispute}" }),
  list: stripeMethod58({
    method: "GET",
    fullPath: "/v1/disputes",
    methodType: "list"
  }),
  close: stripeMethod58({
    method: "POST",
    fullPath: "/v1/disputes/{dispute}/close"
  })
});

// node_modules/stripe/esm/resources/EphemeralKeys.js
init_modules_watch_stub();
var stripeMethod59 = StripeResource.method;
var EphemeralKeys = StripeResource.extend({
  create: stripeMethod59({
    method: "POST",
    fullPath: "/v1/ephemeral_keys",
    validator: /* @__PURE__ */ __name((data, options) => {
      if (!options.headers || !options.headers["Stripe-Version"]) {
        throw new Error("Passing apiVersion in a separate options hash is required to create an ephemeral key. See https://stripe.com/docs/api/versioning?lang=node");
      }
    }, "validator")
  }),
  del: stripeMethod59({ method: "DELETE", fullPath: "/v1/ephemeral_keys/{key}" })
});

// node_modules/stripe/esm/resources/Events.js
init_modules_watch_stub();
var stripeMethod60 = StripeResource.method;
var Events = StripeResource.extend({
  retrieve: stripeMethod60({ method: "GET", fullPath: "/v1/events/{id}" }),
  list: stripeMethod60({
    method: "GET",
    fullPath: "/v1/events",
    methodType: "list"
  })
});

// node_modules/stripe/esm/resources/ExchangeRates.js
init_modules_watch_stub();
var stripeMethod61 = StripeResource.method;
var ExchangeRates = StripeResource.extend({
  retrieve: stripeMethod61({
    method: "GET",
    fullPath: "/v1/exchange_rates/{rate_id}"
  }),
  list: stripeMethod61({
    method: "GET",
    fullPath: "/v1/exchange_rates",
    methodType: "list"
  })
});

// node_modules/stripe/esm/resources/FileLinks.js
init_modules_watch_stub();
var stripeMethod62 = StripeResource.method;
var FileLinks = StripeResource.extend({
  create: stripeMethod62({ method: "POST", fullPath: "/v1/file_links" }),
  retrieve: stripeMethod62({ method: "GET", fullPath: "/v1/file_links/{link}" }),
  update: stripeMethod62({ method: "POST", fullPath: "/v1/file_links/{link}" }),
  list: stripeMethod62({
    method: "GET",
    fullPath: "/v1/file_links",
    methodType: "list"
  })
});

// node_modules/stripe/esm/resources/Files.js
init_modules_watch_stub();

// node_modules/stripe/esm/multipart.js
init_modules_watch_stub();
var multipartDataGenerator = /* @__PURE__ */ __name((method, data, headers) => {
  const segno = (Math.round(Math.random() * 1e16) + Math.round(Math.random() * 1e16)).toString();
  headers["Content-Type"] = `multipart/form-data; boundary=${segno}`;
  const textEncoder = new TextEncoder();
  let buffer = new Uint8Array(0);
  const endBuffer = textEncoder.encode("\r\n");
  function push(l) {
    const prevBuffer = buffer;
    const newBuffer = l instanceof Uint8Array ? l : new Uint8Array(textEncoder.encode(l));
    buffer = new Uint8Array(prevBuffer.length + newBuffer.length + 2);
    buffer.set(prevBuffer);
    buffer.set(newBuffer, prevBuffer.length);
    buffer.set(endBuffer, buffer.length - 2);
  }
  __name(push, "push");
  function q(s) {
    return `"${s.replace(/"|"/g, "%22").replace(/\r\n|\r|\n/g, " ")}"`;
  }
  __name(q, "q");
  const flattenedData = flattenAndStringify(data);
  for (const k in flattenedData) {
    const v = flattenedData[k];
    push(`--${segno}`);
    if (Object.prototype.hasOwnProperty.call(v, "data")) {
      const typedEntry = v;
      push(`Content-Disposition: form-data; name=${q(k)}; filename=${q(typedEntry.name || "blob")}`);
      push(`Content-Type: ${typedEntry.type || "application/octet-stream"}`);
      push("");
      push(typedEntry.data);
    } else {
      push(`Content-Disposition: form-data; name=${q(k)}`);
      push("");
      push(v);
    }
  }
  push(`--${segno}--`);
  return buffer;
}, "multipartDataGenerator");
function multipartRequestDataProcessor(method, data, headers, callback) {
  data = data || {};
  if (method !== "POST") {
    return callback(null, stringifyRequestData(data));
  }
  this._stripe._platformFunctions.tryBufferData(data).then((bufferedData) => {
    const buffer = multipartDataGenerator(method, bufferedData, headers);
    return callback(null, buffer);
  }).catch((err) => callback(err, null));
}
__name(multipartRequestDataProcessor, "multipartRequestDataProcessor");

// node_modules/stripe/esm/resources/Files.js
var stripeMethod63 = StripeResource.method;
var Files = StripeResource.extend({
  create: stripeMethod63({
    method: "POST",
    fullPath: "/v1/files",
    headers: {
      "Content-Type": "multipart/form-data"
    },
    host: "files.stripe.com"
  }),
  retrieve: stripeMethod63({ method: "GET", fullPath: "/v1/files/{file}" }),
  list: stripeMethod63({
    method: "GET",
    fullPath: "/v1/files",
    methodType: "list"
  }),
  requestDataProcessor: multipartRequestDataProcessor
});

// node_modules/stripe/esm/resources/InvoiceItems.js
init_modules_watch_stub();
var stripeMethod64 = StripeResource.method;
var InvoiceItems = StripeResource.extend({
  create: stripeMethod64({ method: "POST", fullPath: "/v1/invoiceitems" }),
  retrieve: stripeMethod64({
    method: "GET",
    fullPath: "/v1/invoiceitems/{invoiceitem}"
  }),
  update: stripeMethod64({
    method: "POST",
    fullPath: "/v1/invoiceitems/{invoiceitem}"
  }),
  list: stripeMethod64({
    method: "GET",
    fullPath: "/v1/invoiceitems",
    methodType: "list"
  }),
  del: stripeMethod64({
    method: "DELETE",
    fullPath: "/v1/invoiceitems/{invoiceitem}"
  })
});

// node_modules/stripe/esm/resources/Invoices.js
init_modules_watch_stub();
var stripeMethod65 = StripeResource.method;
var Invoices = StripeResource.extend({
  create: stripeMethod65({ method: "POST", fullPath: "/v1/invoices" }),
  retrieve: stripeMethod65({ method: "GET", fullPath: "/v1/invoices/{invoice}" }),
  update: stripeMethod65({ method: "POST", fullPath: "/v1/invoices/{invoice}" }),
  list: stripeMethod65({
    method: "GET",
    fullPath: "/v1/invoices",
    methodType: "list"
  }),
  del: stripeMethod65({ method: "DELETE", fullPath: "/v1/invoices/{invoice}" }),
  finalizeInvoice: stripeMethod65({
    method: "POST",
    fullPath: "/v1/invoices/{invoice}/finalize"
  }),
  listLineItems: stripeMethod65({
    method: "GET",
    fullPath: "/v1/invoices/{invoice}/lines",
    methodType: "list"
  }),
  listUpcomingLines: stripeMethod65({
    method: "GET",
    fullPath: "/v1/invoices/upcoming/lines",
    methodType: "list"
  }),
  markUncollectible: stripeMethod65({
    method: "POST",
    fullPath: "/v1/invoices/{invoice}/mark_uncollectible"
  }),
  pay: stripeMethod65({ method: "POST", fullPath: "/v1/invoices/{invoice}/pay" }),
  retrieveUpcoming: stripeMethod65({
    method: "GET",
    fullPath: "/v1/invoices/upcoming"
  }),
  search: stripeMethod65({
    method: "GET",
    fullPath: "/v1/invoices/search",
    methodType: "search"
  }),
  sendInvoice: stripeMethod65({
    method: "POST",
    fullPath: "/v1/invoices/{invoice}/send"
  }),
  voidInvoice: stripeMethod65({
    method: "POST",
    fullPath: "/v1/invoices/{invoice}/void"
  })
});

// node_modules/stripe/esm/resources/Mandates.js
init_modules_watch_stub();
var stripeMethod66 = StripeResource.method;
var Mandates = StripeResource.extend({
  retrieve: stripeMethod66({ method: "GET", fullPath: "/v1/mandates/{mandate}" })
});

// node_modules/stripe/esm/resources/OAuth.js
init_modules_watch_stub();
var stripeMethod67 = StripeResource.method;
var oAuthHost = "connect.stripe.com";
var OAuth = StripeResource.extend({
  basePath: "/",
  authorizeUrl(params, options) {
    params = params || {};
    options = options || {};
    let path = "oauth/authorize";
    if (options.express) {
      path = `express/${path}`;
    }
    if (!params.response_type) {
      params.response_type = "code";
    }
    if (!params.client_id) {
      params.client_id = this._stripe.getClientId();
    }
    if (!params.scope) {
      params.scope = "read_write";
    }
    return `https://${oAuthHost}/${path}?${stringifyRequestData(params)}`;
  },
  token: stripeMethod67({
    method: "POST",
    path: "oauth/token",
    host: oAuthHost
  }),
  deauthorize(spec, ...args) {
    if (!spec.client_id) {
      spec.client_id = this._stripe.getClientId();
    }
    return stripeMethod67({
      method: "POST",
      path: "oauth/deauthorize",
      host: oAuthHost
    }).apply(this, [spec, ...args]);
  }
});

// node_modules/stripe/esm/resources/PaymentIntents.js
init_modules_watch_stub();
var stripeMethod68 = StripeResource.method;
var PaymentIntents = StripeResource.extend({
  create: stripeMethod68({ method: "POST", fullPath: "/v1/payment_intents" }),
  retrieve: stripeMethod68({
    method: "GET",
    fullPath: "/v1/payment_intents/{intent}"
  }),
  update: stripeMethod68({
    method: "POST",
    fullPath: "/v1/payment_intents/{intent}"
  }),
  list: stripeMethod68({
    method: "GET",
    fullPath: "/v1/payment_intents",
    methodType: "list"
  }),
  applyCustomerBalance: stripeMethod68({
    method: "POST",
    fullPath: "/v1/payment_intents/{intent}/apply_customer_balance"
  }),
  cancel: stripeMethod68({
    method: "POST",
    fullPath: "/v1/payment_intents/{intent}/cancel"
  }),
  capture: stripeMethod68({
    method: "POST",
    fullPath: "/v1/payment_intents/{intent}/capture"
  }),
  confirm: stripeMethod68({
    method: "POST",
    fullPath: "/v1/payment_intents/{intent}/confirm"
  }),
  incrementAuthorization: stripeMethod68({
    method: "POST",
    fullPath: "/v1/payment_intents/{intent}/increment_authorization"
  }),
  search: stripeMethod68({
    method: "GET",
    fullPath: "/v1/payment_intents/search",
    methodType: "search"
  }),
  verifyMicrodeposits: stripeMethod68({
    method: "POST",
    fullPath: "/v1/payment_intents/{intent}/verify_microdeposits"
  })
});

// node_modules/stripe/esm/resources/PaymentLinks.js
init_modules_watch_stub();
var stripeMethod69 = StripeResource.method;
var PaymentLinks = StripeResource.extend({
  create: stripeMethod69({ method: "POST", fullPath: "/v1/payment_links" }),
  retrieve: stripeMethod69({
    method: "GET",
    fullPath: "/v1/payment_links/{payment_link}"
  }),
  update: stripeMethod69({
    method: "POST",
    fullPath: "/v1/payment_links/{payment_link}"
  }),
  list: stripeMethod69({
    method: "GET",
    fullPath: "/v1/payment_links",
    methodType: "list"
  }),
  listLineItems: stripeMethod69({
    method: "GET",
    fullPath: "/v1/payment_links/{payment_link}/line_items",
    methodType: "list"
  })
});

// node_modules/stripe/esm/resources/PaymentMethods.js
init_modules_watch_stub();
var stripeMethod70 = StripeResource.method;
var PaymentMethods = StripeResource.extend({
  create: stripeMethod70({ method: "POST", fullPath: "/v1/payment_methods" }),
  retrieve: stripeMethod70({
    method: "GET",
    fullPath: "/v1/payment_methods/{payment_method}"
  }),
  update: stripeMethod70({
    method: "POST",
    fullPath: "/v1/payment_methods/{payment_method}"
  }),
  list: stripeMethod70({
    method: "GET",
    fullPath: "/v1/payment_methods",
    methodType: "list"
  }),
  attach: stripeMethod70({
    method: "POST",
    fullPath: "/v1/payment_methods/{payment_method}/attach"
  }),
  detach: stripeMethod70({
    method: "POST",
    fullPath: "/v1/payment_methods/{payment_method}/detach"
  })
});

// node_modules/stripe/esm/resources/Payouts.js
init_modules_watch_stub();
var stripeMethod71 = StripeResource.method;
var Payouts = StripeResource.extend({
  create: stripeMethod71({ method: "POST", fullPath: "/v1/payouts" }),
  retrieve: stripeMethod71({ method: "GET", fullPath: "/v1/payouts/{payout}" }),
  update: stripeMethod71({ method: "POST", fullPath: "/v1/payouts/{payout}" }),
  list: stripeMethod71({
    method: "GET",
    fullPath: "/v1/payouts",
    methodType: "list"
  }),
  cancel: stripeMethod71({
    method: "POST",
    fullPath: "/v1/payouts/{payout}/cancel"
  }),
  reverse: stripeMethod71({
    method: "POST",
    fullPath: "/v1/payouts/{payout}/reverse"
  })
});

// node_modules/stripe/esm/resources/Plans.js
init_modules_watch_stub();
var stripeMethod72 = StripeResource.method;
var Plans = StripeResource.extend({
  create: stripeMethod72({ method: "POST", fullPath: "/v1/plans" }),
  retrieve: stripeMethod72({ method: "GET", fullPath: "/v1/plans/{plan}" }),
  update: stripeMethod72({ method: "POST", fullPath: "/v1/plans/{plan}" }),
  list: stripeMethod72({
    method: "GET",
    fullPath: "/v1/plans",
    methodType: "list"
  }),
  del: stripeMethod72({ method: "DELETE", fullPath: "/v1/plans/{plan}" })
});

// node_modules/stripe/esm/resources/Prices.js
init_modules_watch_stub();
var stripeMethod73 = StripeResource.method;
var Prices = StripeResource.extend({
  create: stripeMethod73({ method: "POST", fullPath: "/v1/prices" }),
  retrieve: stripeMethod73({ method: "GET", fullPath: "/v1/prices/{price}" }),
  update: stripeMethod73({ method: "POST", fullPath: "/v1/prices/{price}" }),
  list: stripeMethod73({
    method: "GET",
    fullPath: "/v1/prices",
    methodType: "list"
  }),
  search: stripeMethod73({
    method: "GET",
    fullPath: "/v1/prices/search",
    methodType: "search"
  })
});

// node_modules/stripe/esm/resources/Products.js
init_modules_watch_stub();
var stripeMethod74 = StripeResource.method;
var Products = StripeResource.extend({
  create: stripeMethod74({ method: "POST", fullPath: "/v1/products" }),
  retrieve: stripeMethod74({ method: "GET", fullPath: "/v1/products/{id}" }),
  update: stripeMethod74({ method: "POST", fullPath: "/v1/products/{id}" }),
  list: stripeMethod74({
    method: "GET",
    fullPath: "/v1/products",
    methodType: "list"
  }),
  del: stripeMethod74({ method: "DELETE", fullPath: "/v1/products/{id}" }),
  search: stripeMethod74({
    method: "GET",
    fullPath: "/v1/products/search",
    methodType: "search"
  })
});

// node_modules/stripe/esm/resources/PromotionCodes.js
init_modules_watch_stub();
var stripeMethod75 = StripeResource.method;
var PromotionCodes = StripeResource.extend({
  create: stripeMethod75({ method: "POST", fullPath: "/v1/promotion_codes" }),
  retrieve: stripeMethod75({
    method: "GET",
    fullPath: "/v1/promotion_codes/{promotion_code}"
  }),
  update: stripeMethod75({
    method: "POST",
    fullPath: "/v1/promotion_codes/{promotion_code}"
  }),
  list: stripeMethod75({
    method: "GET",
    fullPath: "/v1/promotion_codes",
    methodType: "list"
  })
});

// node_modules/stripe/esm/resources/Quotes.js
init_modules_watch_stub();
var stripeMethod76 = StripeResource.method;
var Quotes = StripeResource.extend({
  create: stripeMethod76({ method: "POST", fullPath: "/v1/quotes" }),
  retrieve: stripeMethod76({ method: "GET", fullPath: "/v1/quotes/{quote}" }),
  update: stripeMethod76({ method: "POST", fullPath: "/v1/quotes/{quote}" }),
  list: stripeMethod76({
    method: "GET",
    fullPath: "/v1/quotes",
    methodType: "list"
  }),
  accept: stripeMethod76({ method: "POST", fullPath: "/v1/quotes/{quote}/accept" }),
  cancel: stripeMethod76({ method: "POST", fullPath: "/v1/quotes/{quote}/cancel" }),
  finalizeQuote: stripeMethod76({
    method: "POST",
    fullPath: "/v1/quotes/{quote}/finalize"
  }),
  listComputedUpfrontLineItems: stripeMethod76({
    method: "GET",
    fullPath: "/v1/quotes/{quote}/computed_upfront_line_items",
    methodType: "list"
  }),
  listLineItems: stripeMethod76({
    method: "GET",
    fullPath: "/v1/quotes/{quote}/line_items",
    methodType: "list"
  }),
  pdf: stripeMethod76({
    host: "files.stripe.com",
    method: "GET",
    fullPath: "/v1/quotes/{quote}/pdf",
    streaming: true
  })
});

// node_modules/stripe/esm/resources/Refunds.js
init_modules_watch_stub();
var stripeMethod77 = StripeResource.method;
var Refunds2 = StripeResource.extend({
  create: stripeMethod77({ method: "POST", fullPath: "/v1/refunds" }),
  retrieve: stripeMethod77({ method: "GET", fullPath: "/v1/refunds/{refund}" }),
  update: stripeMethod77({ method: "POST", fullPath: "/v1/refunds/{refund}" }),
  list: stripeMethod77({
    method: "GET",
    fullPath: "/v1/refunds",
    methodType: "list"
  }),
  cancel: stripeMethod77({
    method: "POST",
    fullPath: "/v1/refunds/{refund}/cancel"
  })
});

// node_modules/stripe/esm/resources/Reviews.js
init_modules_watch_stub();
var stripeMethod78 = StripeResource.method;
var Reviews = StripeResource.extend({
  retrieve: stripeMethod78({ method: "GET", fullPath: "/v1/reviews/{review}" }),
  list: stripeMethod78({
    method: "GET",
    fullPath: "/v1/reviews",
    methodType: "list"
  }),
  approve: stripeMethod78({
    method: "POST",
    fullPath: "/v1/reviews/{review}/approve"
  })
});

// node_modules/stripe/esm/resources/SetupAttempts.js
init_modules_watch_stub();
var stripeMethod79 = StripeResource.method;
var SetupAttempts = StripeResource.extend({
  list: stripeMethod79({
    method: "GET",
    fullPath: "/v1/setup_attempts",
    methodType: "list"
  })
});

// node_modules/stripe/esm/resources/SetupIntents.js
init_modules_watch_stub();
var stripeMethod80 = StripeResource.method;
var SetupIntents = StripeResource.extend({
  create: stripeMethod80({ method: "POST", fullPath: "/v1/setup_intents" }),
  retrieve: stripeMethod80({
    method: "GET",
    fullPath: "/v1/setup_intents/{intent}"
  }),
  update: stripeMethod80({
    method: "POST",
    fullPath: "/v1/setup_intents/{intent}"
  }),
  list: stripeMethod80({
    method: "GET",
    fullPath: "/v1/setup_intents",
    methodType: "list"
  }),
  cancel: stripeMethod80({
    method: "POST",
    fullPath: "/v1/setup_intents/{intent}/cancel"
  }),
  confirm: stripeMethod80({
    method: "POST",
    fullPath: "/v1/setup_intents/{intent}/confirm"
  }),
  verifyMicrodeposits: stripeMethod80({
    method: "POST",
    fullPath: "/v1/setup_intents/{intent}/verify_microdeposits"
  })
});

// node_modules/stripe/esm/resources/ShippingRates.js
init_modules_watch_stub();
var stripeMethod81 = StripeResource.method;
var ShippingRates = StripeResource.extend({
  create: stripeMethod81({ method: "POST", fullPath: "/v1/shipping_rates" }),
  retrieve: stripeMethod81({
    method: "GET",
    fullPath: "/v1/shipping_rates/{shipping_rate_token}"
  }),
  update: stripeMethod81({
    method: "POST",
    fullPath: "/v1/shipping_rates/{shipping_rate_token}"
  }),
  list: stripeMethod81({
    method: "GET",
    fullPath: "/v1/shipping_rates",
    methodType: "list"
  })
});

// node_modules/stripe/esm/resources/Sources.js
init_modules_watch_stub();
var stripeMethod82 = StripeResource.method;
var Sources = StripeResource.extend({
  create: stripeMethod82({ method: "POST", fullPath: "/v1/sources" }),
  retrieve: stripeMethod82({ method: "GET", fullPath: "/v1/sources/{source}" }),
  update: stripeMethod82({ method: "POST", fullPath: "/v1/sources/{source}" }),
  listSourceTransactions: stripeMethod82({
    method: "GET",
    fullPath: "/v1/sources/{source}/source_transactions",
    methodType: "list"
  }),
  verify: stripeMethod82({
    method: "POST",
    fullPath: "/v1/sources/{source}/verify"
  })
});

// node_modules/stripe/esm/resources/SubscriptionItems.js
init_modules_watch_stub();
var stripeMethod83 = StripeResource.method;
var SubscriptionItems = StripeResource.extend({
  create: stripeMethod83({ method: "POST", fullPath: "/v1/subscription_items" }),
  retrieve: stripeMethod83({
    method: "GET",
    fullPath: "/v1/subscription_items/{item}"
  }),
  update: stripeMethod83({
    method: "POST",
    fullPath: "/v1/subscription_items/{item}"
  }),
  list: stripeMethod83({
    method: "GET",
    fullPath: "/v1/subscription_items",
    methodType: "list"
  }),
  del: stripeMethod83({
    method: "DELETE",
    fullPath: "/v1/subscription_items/{item}"
  }),
  createUsageRecord: stripeMethod83({
    method: "POST",
    fullPath: "/v1/subscription_items/{subscription_item}/usage_records"
  }),
  listUsageRecordSummaries: stripeMethod83({
    method: "GET",
    fullPath: "/v1/subscription_items/{subscription_item}/usage_record_summaries",
    methodType: "list"
  })
});

// node_modules/stripe/esm/resources/SubscriptionSchedules.js
init_modules_watch_stub();
var stripeMethod84 = StripeResource.method;
var SubscriptionSchedules = StripeResource.extend({
  create: stripeMethod84({
    method: "POST",
    fullPath: "/v1/subscription_schedules"
  }),
  retrieve: stripeMethod84({
    method: "GET",
    fullPath: "/v1/subscription_schedules/{schedule}"
  }),
  update: stripeMethod84({
    method: "POST",
    fullPath: "/v1/subscription_schedules/{schedule}"
  }),
  list: stripeMethod84({
    method: "GET",
    fullPath: "/v1/subscription_schedules",
    methodType: "list"
  }),
  cancel: stripeMethod84({
    method: "POST",
    fullPath: "/v1/subscription_schedules/{schedule}/cancel"
  }),
  release: stripeMethod84({
    method: "POST",
    fullPath: "/v1/subscription_schedules/{schedule}/release"
  })
});

// node_modules/stripe/esm/resources/Subscriptions.js
init_modules_watch_stub();
var stripeMethod85 = StripeResource.method;
var Subscriptions = StripeResource.extend({
  create: stripeMethod85({ method: "POST", fullPath: "/v1/subscriptions" }),
  retrieve: stripeMethod85({
    method: "GET",
    fullPath: "/v1/subscriptions/{subscription_exposed_id}"
  }),
  update: stripeMethod85({
    method: "POST",
    fullPath: "/v1/subscriptions/{subscription_exposed_id}"
  }),
  list: stripeMethod85({
    method: "GET",
    fullPath: "/v1/subscriptions",
    methodType: "list"
  }),
  cancel: stripeMethod85({
    method: "DELETE",
    fullPath: "/v1/subscriptions/{subscription_exposed_id}"
  }),
  del: stripeMethod85({
    method: "DELETE",
    fullPath: "/v1/subscriptions/{subscription_exposed_id}"
  }),
  deleteDiscount: stripeMethod85({
    method: "DELETE",
    fullPath: "/v1/subscriptions/{subscription_exposed_id}/discount"
  }),
  resume: stripeMethod85({
    method: "POST",
    fullPath: "/v1/subscriptions/{subscription}/resume"
  }),
  search: stripeMethod85({
    method: "GET",
    fullPath: "/v1/subscriptions/search",
    methodType: "search"
  })
});

// node_modules/stripe/esm/resources/TaxCodes.js
init_modules_watch_stub();
var stripeMethod86 = StripeResource.method;
var TaxCodes = StripeResource.extend({
  retrieve: stripeMethod86({ method: "GET", fullPath: "/v1/tax_codes/{id}" }),
  list: stripeMethod86({
    method: "GET",
    fullPath: "/v1/tax_codes",
    methodType: "list"
  })
});

// node_modules/stripe/esm/resources/TaxRates.js
init_modules_watch_stub();
var stripeMethod87 = StripeResource.method;
var TaxRates = StripeResource.extend({
  create: stripeMethod87({ method: "POST", fullPath: "/v1/tax_rates" }),
  retrieve: stripeMethod87({ method: "GET", fullPath: "/v1/tax_rates/{tax_rate}" }),
  update: stripeMethod87({ method: "POST", fullPath: "/v1/tax_rates/{tax_rate}" }),
  list: stripeMethod87({
    method: "GET",
    fullPath: "/v1/tax_rates",
    methodType: "list"
  })
});

// node_modules/stripe/esm/resources/Tokens.js
init_modules_watch_stub();
var stripeMethod88 = StripeResource.method;
var Tokens = StripeResource.extend({
  create: stripeMethod88({ method: "POST", fullPath: "/v1/tokens" }),
  retrieve: stripeMethod88({ method: "GET", fullPath: "/v1/tokens/{token}" })
});

// node_modules/stripe/esm/resources/Topups.js
init_modules_watch_stub();
var stripeMethod89 = StripeResource.method;
var Topups = StripeResource.extend({
  create: stripeMethod89({ method: "POST", fullPath: "/v1/topups" }),
  retrieve: stripeMethod89({ method: "GET", fullPath: "/v1/topups/{topup}" }),
  update: stripeMethod89({ method: "POST", fullPath: "/v1/topups/{topup}" }),
  list: stripeMethod89({
    method: "GET",
    fullPath: "/v1/topups",
    methodType: "list"
  }),
  cancel: stripeMethod89({ method: "POST", fullPath: "/v1/topups/{topup}/cancel" })
});

// node_modules/stripe/esm/resources/Transfers.js
init_modules_watch_stub();
var stripeMethod90 = StripeResource.method;
var Transfers = StripeResource.extend({
  create: stripeMethod90({ method: "POST", fullPath: "/v1/transfers" }),
  retrieve: stripeMethod90({ method: "GET", fullPath: "/v1/transfers/{transfer}" }),
  update: stripeMethod90({ method: "POST", fullPath: "/v1/transfers/{transfer}" }),
  list: stripeMethod90({
    method: "GET",
    fullPath: "/v1/transfers",
    methodType: "list"
  }),
  createReversal: stripeMethod90({
    method: "POST",
    fullPath: "/v1/transfers/{id}/reversals"
  }),
  listReversals: stripeMethod90({
    method: "GET",
    fullPath: "/v1/transfers/{id}/reversals",
    methodType: "list"
  }),
  retrieveReversal: stripeMethod90({
    method: "GET",
    fullPath: "/v1/transfers/{transfer}/reversals/{id}"
  }),
  updateReversal: stripeMethod90({
    method: "POST",
    fullPath: "/v1/transfers/{transfer}/reversals/{id}"
  })
});

// node_modules/stripe/esm/resources/WebhookEndpoints.js
init_modules_watch_stub();
var stripeMethod91 = StripeResource.method;
var WebhookEndpoints = StripeResource.extend({
  create: stripeMethod91({ method: "POST", fullPath: "/v1/webhook_endpoints" }),
  retrieve: stripeMethod91({
    method: "GET",
    fullPath: "/v1/webhook_endpoints/{webhook_endpoint}"
  }),
  update: stripeMethod91({
    method: "POST",
    fullPath: "/v1/webhook_endpoints/{webhook_endpoint}"
  }),
  list: stripeMethod91({
    method: "GET",
    fullPath: "/v1/webhook_endpoints",
    methodType: "list"
  }),
  del: stripeMethod91({
    method: "DELETE",
    fullPath: "/v1/webhook_endpoints/{webhook_endpoint}"
  })
});

// node_modules/stripe/esm/resources.js
var Apps = resourceNamespace("apps", { Secrets });
var BillingPortal = resourceNamespace("billingPortal", {
  Configurations,
  Sessions
});
var Checkout = resourceNamespace("checkout", {
  Sessions: Sessions2
});
var FinancialConnections = resourceNamespace("financialConnections", {
  Accounts,
  Sessions: Sessions3
});
var Identity = resourceNamespace("identity", {
  VerificationReports,
  VerificationSessions
});
var Issuing = resourceNamespace("issuing", {
  Authorizations,
  Cardholders,
  Cards: Cards2,
  Disputes,
  Transactions
});
var Radar = resourceNamespace("radar", {
  EarlyFraudWarnings,
  ValueListItems,
  ValueLists
});
var Reporting = resourceNamespace("reporting", {
  ReportRuns,
  ReportTypes
});
var Sigma = resourceNamespace("sigma", {
  ScheduledQueryRuns
});
var Tax = resourceNamespace("tax", {
  Calculations,
  Transactions: Transactions2
});
var Terminal = resourceNamespace("terminal", {
  Configurations: Configurations2,
  ConnectionTokens,
  Locations,
  Readers: Readers2
});
var TestHelpers = resourceNamespace("testHelpers", {
  Customers,
  Refunds,
  TestClocks,
  Issuing: resourceNamespace("issuing", { Cards }),
  Terminal: resourceNamespace("terminal", {
    Readers
  }),
  Treasury: resourceNamespace("treasury", {
    InboundTransfers,
    OutboundPayments,
    OutboundTransfers,
    ReceivedCredits,
    ReceivedDebits
  })
});
var Treasury = resourceNamespace("treasury", {
  CreditReversals,
  DebitReversals,
  FinancialAccounts,
  InboundTransfers: InboundTransfers2,
  OutboundPayments: OutboundPayments2,
  OutboundTransfers: OutboundTransfers2,
  ReceivedCredits: ReceivedCredits2,
  ReceivedDebits: ReceivedDebits2,
  TransactionEntries,
  Transactions: Transactions3
});

// node_modules/stripe/esm/RequestSender.js
init_modules_watch_stub();
var MAX_RETRY_AFTER_WAIT = 60;
var RequestSender = class _RequestSender {
  static {
    __name(this, "RequestSender");
  }
  constructor(stripe, maxBufferedRequestMetric) {
    this._stripe = stripe;
    this._maxBufferedRequestMetric = maxBufferedRequestMetric;
  }
  _addHeadersDirectlyToObject(obj, headers) {
    obj.requestId = headers["request-id"];
    obj.stripeAccount = obj.stripeAccount || headers["stripe-account"];
    obj.apiVersion = obj.apiVersion || headers["stripe-version"];
    obj.idempotencyKey = obj.idempotencyKey || headers["idempotency-key"];
  }
  _makeResponseEvent(requestEvent, statusCode, headers) {
    const requestEndTime = Date.now();
    const requestDurationMs = requestEndTime - requestEvent.request_start_time;
    return removeNullish({
      api_version: headers["stripe-version"],
      account: headers["stripe-account"],
      idempotency_key: headers["idempotency-key"],
      method: requestEvent.method,
      path: requestEvent.path,
      status: statusCode,
      request_id: this._getRequestId(headers),
      elapsed: requestDurationMs,
      request_start_time: requestEvent.request_start_time,
      request_end_time: requestEndTime
    });
  }
  _getRequestId(headers) {
    return headers["request-id"];
  }
  /**
   * Used by methods with spec.streaming === true. For these methods, we do not
   * buffer successful responses into memory or do parse them into stripe
   * objects, we delegate that all of that to the user and pass back the raw
   * http.Response object to the callback.
   *
   * (Unsuccessful responses shouldn't make it here, they should
   * still be buffered/parsed and handled by _jsonResponseHandler -- see
   * makeRequest)
   */
  _streamingResponseHandler(requestEvent, callback) {
    return (res) => {
      const headers = res.getHeaders();
      const streamCompleteCallback = /* @__PURE__ */ __name(() => {
        const responseEvent = this._makeResponseEvent(requestEvent, res.getStatusCode(), headers);
        this._stripe._emitter.emit("response", responseEvent);
        this._recordRequestMetrics(this._getRequestId(headers), responseEvent.elapsed);
      }, "streamCompleteCallback");
      const stream = res.toStream(streamCompleteCallback);
      this._addHeadersDirectlyToObject(stream, headers);
      return callback(null, stream);
    };
  }
  /**
   * Default handler for Stripe responses. Buffers the response into memory,
   * parses the JSON and returns it (i.e. passes it to the callback) if there
   * is no "error" field. Otherwise constructs/passes an appropriate Error.
   */
  _jsonResponseHandler(requestEvent, callback) {
    return (res) => {
      const headers = res.getHeaders();
      const requestId = this._getRequestId(headers);
      const statusCode = res.getStatusCode();
      const responseEvent = this._makeResponseEvent(requestEvent, statusCode, headers);
      this._stripe._emitter.emit("response", responseEvent);
      res.toJSON().then((jsonResponse) => {
        if (jsonResponse.error) {
          let err;
          if (typeof jsonResponse.error === "string") {
            jsonResponse.error = {
              type: jsonResponse.error,
              message: jsonResponse.error_description
            };
          }
          jsonResponse.error.headers = headers;
          jsonResponse.error.statusCode = statusCode;
          jsonResponse.error.requestId = requestId;
          if (statusCode === 401) {
            err = new StripeAuthenticationError(jsonResponse.error);
          } else if (statusCode === 403) {
            err = new StripePermissionError(jsonResponse.error);
          } else if (statusCode === 429) {
            err = new StripeRateLimitError(jsonResponse.error);
          } else {
            err = StripeError.generate(jsonResponse.error);
          }
          throw err;
        }
        return jsonResponse;
      }, (e) => {
        throw new StripeAPIError({
          message: "Invalid JSON received from the Stripe API",
          exception: e,
          requestId: headers["request-id"]
        });
      }).then((jsonResponse) => {
        this._recordRequestMetrics(requestId, responseEvent.elapsed);
        const rawResponse = res.getRawResponse();
        this._addHeadersDirectlyToObject(rawResponse, headers);
        Object.defineProperty(jsonResponse, "lastResponse", {
          enumerable: false,
          writable: false,
          value: rawResponse
        });
        callback(null, jsonResponse);
      }, (e) => callback(e, null));
    };
  }
  static _generateConnectionErrorMessage(requestRetries) {
    return `An error occurred with our connection to Stripe.${requestRetries > 0 ? ` Request was retried ${requestRetries} times.` : ""}`;
  }
  // For more on when and how to retry API requests, see https://stripe.com/docs/error-handling#safely-retrying-requests-with-idempotency
  static _shouldRetry(res, numRetries, maxRetries, error) {
    if (error && numRetries === 0 && HttpClient.CONNECTION_CLOSED_ERROR_CODES.includes(error.code)) {
      return true;
    }
    if (numRetries >= maxRetries) {
      return false;
    }
    if (!res) {
      return true;
    }
    if (res.getHeaders()["stripe-should-retry"] === "false") {
      return false;
    }
    if (res.getHeaders()["stripe-should-retry"] === "true") {
      return true;
    }
    if (res.getStatusCode() === 409) {
      return true;
    }
    if (res.getStatusCode() >= 500) {
      return true;
    }
    return false;
  }
  _getSleepTimeInMS(numRetries, retryAfter = null) {
    const initialNetworkRetryDelay = this._stripe.getInitialNetworkRetryDelay();
    const maxNetworkRetryDelay = this._stripe.getMaxNetworkRetryDelay();
    let sleepSeconds = Math.min(initialNetworkRetryDelay * Math.pow(numRetries - 1, 2), maxNetworkRetryDelay);
    sleepSeconds *= 0.5 * (1 + Math.random());
    sleepSeconds = Math.max(initialNetworkRetryDelay, sleepSeconds);
    if (Number.isInteger(retryAfter) && retryAfter <= MAX_RETRY_AFTER_WAIT) {
      sleepSeconds = Math.max(sleepSeconds, retryAfter);
    }
    return sleepSeconds * 1e3;
  }
  // Max retries can be set on a per request basis. Favor those over the global setting
  _getMaxNetworkRetries(settings = {}) {
    return settings.maxNetworkRetries && Number.isInteger(settings.maxNetworkRetries) ? settings.maxNetworkRetries : this._stripe.getMaxNetworkRetries();
  }
  _defaultIdempotencyKey(method, settings) {
    const maxRetries = this._getMaxNetworkRetries(settings);
    if (method === "POST" && maxRetries > 0) {
      return `stripe-node-retry-${this._stripe._platformFunctions.uuid4()}`;
    }
    return null;
  }
  _makeHeaders(auth, contentLength, apiVersion, clientUserAgent, method, userSuppliedHeaders, userSuppliedSettings) {
    const defaultHeaders = {
      // Use specified auth token or use default from this stripe instance:
      Authorization: auth ? `Bearer ${auth}` : this._stripe.getApiField("auth"),
      Accept: "application/json",
      "Content-Type": "application/x-www-form-urlencoded",
      "User-Agent": this._getUserAgentString(),
      "X-Stripe-Client-User-Agent": clientUserAgent,
      "X-Stripe-Client-Telemetry": this._getTelemetryHeader(),
      "Stripe-Version": apiVersion,
      "Stripe-Account": this._stripe.getApiField("stripeAccount"),
      "Idempotency-Key": this._defaultIdempotencyKey(method, userSuppliedSettings)
    };
    const methodHasPayload = method == "POST" || method == "PUT" || method == "PATCH";
    if (methodHasPayload || contentLength) {
      if (!methodHasPayload) {
        emitWarning(`${method} method had non-zero contentLength but no payload is expected for this verb`);
      }
      defaultHeaders["Content-Length"] = contentLength;
    }
    return Object.assign(
      removeNullish(defaultHeaders),
      // If the user supplied, say 'idempotency-key', override instead of appending by ensuring caps are the same.
      normalizeHeaders(userSuppliedHeaders)
    );
  }
  _getUserAgentString() {
    const packageVersion = this._stripe.getConstant("PACKAGE_VERSION");
    const appInfo = this._stripe._appInfo ? this._stripe.getAppInfoAsString() : "";
    return `Stripe/v1 NodeBindings/${packageVersion} ${appInfo}`.trim();
  }
  _getTelemetryHeader() {
    if (this._stripe.getTelemetryEnabled() && this._stripe._prevRequestMetrics.length > 0) {
      const metrics = this._stripe._prevRequestMetrics.shift();
      return JSON.stringify({
        last_request_metrics: metrics
      });
    }
  }
  _recordRequestMetrics(requestId, requestDurationMs) {
    if (this._stripe.getTelemetryEnabled() && requestId) {
      if (this._stripe._prevRequestMetrics.length > this._maxBufferedRequestMetric) {
        emitWarning("Request metrics buffer is full, dropping telemetry message.");
      } else {
        this._stripe._prevRequestMetrics.push({
          request_id: requestId,
          request_duration_ms: requestDurationMs
        });
      }
    }
  }
  _request(method, host, path, data, auth, options = {}, callback, requestDataProcessor = null) {
    let requestData;
    const retryRequest = /* @__PURE__ */ __name((requestFn, apiVersion, headers, requestRetries, retryAfter) => {
      return setTimeout(requestFn, this._getSleepTimeInMS(requestRetries, retryAfter), apiVersion, headers, requestRetries + 1);
    }, "retryRequest");
    const makeRequest = /* @__PURE__ */ __name((apiVersion, headers, numRetries) => {
      const timeout = options.settings && options.settings.timeout && Number.isInteger(options.settings.timeout) && options.settings.timeout >= 0 ? options.settings.timeout : this._stripe.getApiField("timeout");
      const req = this._stripe.getApiField("httpClient").makeRequest(host || this._stripe.getApiField("host"), this._stripe.getApiField("port"), path, method, headers, requestData, this._stripe.getApiField("protocol"), timeout);
      const requestStartTime = Date.now();
      const requestEvent = removeNullish({
        api_version: apiVersion,
        account: headers["Stripe-Account"],
        idempotency_key: headers["Idempotency-Key"],
        method,
        path,
        request_start_time: requestStartTime
      });
      const requestRetries = numRetries || 0;
      const maxRetries = this._getMaxNetworkRetries(options.settings || {});
      this._stripe._emitter.emit("request", requestEvent);
      req.then((res) => {
        if (_RequestSender._shouldRetry(res, requestRetries, maxRetries)) {
          return retryRequest(
            makeRequest,
            apiVersion,
            headers,
            requestRetries,
            // @ts-ignore
            res.getHeaders()["retry-after"]
          );
        } else if (options.streaming && res.getStatusCode() < 400) {
          return this._streamingResponseHandler(requestEvent, callback)(res);
        } else {
          return this._jsonResponseHandler(requestEvent, callback)(res);
        }
      }).catch((error) => {
        if (_RequestSender._shouldRetry(null, requestRetries, maxRetries, error)) {
          return retryRequest(makeRequest, apiVersion, headers, requestRetries, null);
        } else {
          const isTimeoutError = error.code && error.code === HttpClient.TIMEOUT_ERROR_CODE;
          return callback(new StripeConnectionError({
            message: isTimeoutError ? `Request aborted due to timeout being reached (${timeout}ms)` : _RequestSender._generateConnectionErrorMessage(requestRetries),
            // @ts-ignore
            detail: error
          }));
        }
      });
    }, "makeRequest");
    const prepareAndMakeRequest = /* @__PURE__ */ __name((error, data2) => {
      if (error) {
        return callback(error);
      }
      requestData = data2;
      this._stripe.getClientUserAgent((clientUserAgent) => {
        var _a, _b;
        const apiVersion = this._stripe.getApiField("version");
        const headers = this._makeHeaders(auth, requestData.length, apiVersion, clientUserAgent, method, (_a = options.headers) !== null && _a !== void 0 ? _a : null, (_b = options.settings) !== null && _b !== void 0 ? _b : {});
        makeRequest(apiVersion, headers, 0);
      });
    }, "prepareAndMakeRequest");
    if (requestDataProcessor) {
      requestDataProcessor(method, data, options.headers, prepareAndMakeRequest);
    } else {
      prepareAndMakeRequest(null, stringifyRequestData(data || {}));
    }
  }
};

// node_modules/stripe/esm/Webhooks.js
init_modules_watch_stub();
function createWebhooks(platformFunctions) {
  const Webhook = {
    DEFAULT_TOLERANCE: 300,
    // @ts-ignore
    signature: null,
    constructEvent(payload, header, secret, tolerance, cryptoProvider, receivedAt) {
      try {
        this.signature.verifyHeader(payload, header, secret, tolerance || Webhook.DEFAULT_TOLERANCE, cryptoProvider, receivedAt);
      } catch (e) {
        if (e instanceof CryptoProviderOnlySupportsAsyncError) {
          e.message += "\nUse `await constructEventAsync(...)` instead of `constructEvent(...)`";
        }
        throw e;
      }
      const jsonPayload = payload instanceof Uint8Array ? JSON.parse(new TextDecoder("utf8").decode(payload)) : JSON.parse(payload);
      return jsonPayload;
    },
    async constructEventAsync(payload, header, secret, tolerance, cryptoProvider, receivedAt) {
      await this.signature.verifyHeaderAsync(payload, header, secret, tolerance || Webhook.DEFAULT_TOLERANCE, cryptoProvider, receivedAt);
      const jsonPayload = payload instanceof Uint8Array ? JSON.parse(new TextDecoder("utf8").decode(payload)) : JSON.parse(payload);
      return jsonPayload;
    },
    /**
     * Generates a header to be used for webhook mocking
     *
     * @typedef {object} opts
     * @property {number} timestamp - Timestamp of the header. Defaults to Date.now()
     * @property {string} payload - JSON stringified payload object, containing the 'id' and 'object' parameters
     * @property {string} secret - Stripe webhook secret 'whsec_...'
     * @property {string} scheme - Version of API to hit. Defaults to 'v1'.
     * @property {string} signature - Computed webhook signature
     * @property {CryptoProvider} cryptoProvider - Crypto provider to use for computing the signature if none was provided. Defaults to NodeCryptoProvider.
     */
    generateTestHeaderString: /* @__PURE__ */ __name(function(opts) {
      if (!opts) {
        throw new StripeError({
          message: "Options are required"
        });
      }
      opts.timestamp = Math.floor(opts.timestamp) || Math.floor(Date.now() / 1e3);
      opts.scheme = opts.scheme || signature.EXPECTED_SCHEME;
      opts.cryptoProvider = opts.cryptoProvider || getCryptoProvider();
      opts.signature = opts.signature || opts.cryptoProvider.computeHMACSignature(opts.timestamp + "." + opts.payload, opts.secret);
      const generatedHeader = [
        "t=" + opts.timestamp,
        opts.scheme + "=" + opts.signature
      ].join(",");
      return generatedHeader;
    }, "generateTestHeaderString")
  };
  const signature = {
    EXPECTED_SCHEME: "v1",
    verifyHeader(encodedPayload, encodedHeader, secret, tolerance, cryptoProvider, receivedAt) {
      const { decodedHeader: header, decodedPayload: payload, details, suspectPayloadType } = parseEventDetails(encodedPayload, encodedHeader, this.EXPECTED_SCHEME);
      const secretContainsWhitespace = /\s/.test(secret);
      cryptoProvider = cryptoProvider || getCryptoProvider();
      const expectedSignature = cryptoProvider.computeHMACSignature(makeHMACContent(payload, details), secret);
      validateComputedSignature(payload, header, details, expectedSignature, tolerance, suspectPayloadType, secretContainsWhitespace, receivedAt);
      return true;
    },
    async verifyHeaderAsync(encodedPayload, encodedHeader, secret, tolerance, cryptoProvider, receivedAt) {
      const { decodedHeader: header, decodedPayload: payload, details, suspectPayloadType } = parseEventDetails(encodedPayload, encodedHeader, this.EXPECTED_SCHEME);
      const secretContainsWhitespace = /\s/.test(secret);
      cryptoProvider = cryptoProvider || getCryptoProvider();
      const expectedSignature = await cryptoProvider.computeHMACSignatureAsync(makeHMACContent(payload, details), secret);
      return validateComputedSignature(payload, header, details, expectedSignature, tolerance, suspectPayloadType, secretContainsWhitespace, receivedAt);
    }
  };
  function makeHMACContent(payload, details) {
    return `${details.timestamp}.${payload}`;
  }
  __name(makeHMACContent, "makeHMACContent");
  function parseEventDetails(encodedPayload, encodedHeader, expectedScheme) {
    if (!encodedPayload) {
      throw new StripeSignatureVerificationError(encodedHeader, encodedPayload, {
        message: "No webhook payload was provided."
      });
    }
    const suspectPayloadType = typeof encodedPayload != "string" && !(encodedPayload instanceof Uint8Array);
    const textDecoder = new TextDecoder("utf8");
    const decodedPayload = encodedPayload instanceof Uint8Array ? textDecoder.decode(encodedPayload) : encodedPayload;
    if (Array.isArray(encodedHeader)) {
      throw new Error("Unexpected: An array was passed as a header, which should not be possible for the stripe-signature header.");
    }
    if (encodedHeader == null || encodedHeader == "") {
      throw new StripeSignatureVerificationError(encodedHeader, encodedPayload, {
        message: "No stripe-signature header value was provided."
      });
    }
    const decodedHeader = encodedHeader instanceof Uint8Array ? textDecoder.decode(encodedHeader) : encodedHeader;
    const details = parseHeader(decodedHeader, expectedScheme);
    if (!details || details.timestamp === -1) {
      throw new StripeSignatureVerificationError(decodedHeader, decodedPayload, {
        message: "Unable to extract timestamp and signatures from header"
      });
    }
    if (!details.signatures.length) {
      throw new StripeSignatureVerificationError(decodedHeader, decodedPayload, {
        message: "No signatures found with expected scheme"
      });
    }
    return {
      decodedPayload,
      decodedHeader,
      details,
      suspectPayloadType
    };
  }
  __name(parseEventDetails, "parseEventDetails");
  function validateComputedSignature(payload, header, details, expectedSignature, tolerance, suspectPayloadType, secretContainsWhitespace, receivedAt) {
    const signatureFound = !!details.signatures.filter(platformFunctions.secureCompare.bind(platformFunctions, expectedSignature)).length;
    const docsLocation = "\nLearn more about webhook signing and explore webhook integration examples for various frameworks at https://github.com/stripe/stripe-node#webhook-signing";
    const whitespaceMessage = secretContainsWhitespace ? "\n\nNote: The provided signing secret contains whitespace. This often indicates an extra newline or space is in the value" : "";
    if (!signatureFound) {
      if (suspectPayloadType) {
        throw new StripeSignatureVerificationError(header, payload, {
          message: "Webhook payload must be provided as a string or a Buffer (https://nodejs.org/api/buffer.html) instance representing the _raw_ request body.Payload was provided as a parsed JavaScript object instead. \nSignature verification is impossible without access to the original signed material. \n" + docsLocation + "\n" + whitespaceMessage
        });
      }
      throw new StripeSignatureVerificationError(header, payload, {
        message: "No signatures found matching the expected signature for payload. Are you passing the raw request body you received from Stripe? \n" + docsLocation + "\n" + whitespaceMessage
      });
    }
    const timestampAge = Math.floor((typeof receivedAt === "number" ? receivedAt : Date.now()) / 1e3) - details.timestamp;
    if (tolerance > 0 && timestampAge > tolerance) {
      throw new StripeSignatureVerificationError(header, payload, {
        message: "Timestamp outside the tolerance zone"
      });
    }
    return true;
  }
  __name(validateComputedSignature, "validateComputedSignature");
  function parseHeader(header, scheme) {
    if (typeof header !== "string") {
      return null;
    }
    return header.split(",").reduce((accum, item) => {
      const kv = item.split("=");
      if (kv[0] === "t") {
        accum.timestamp = parseInt(kv[1], 10);
      }
      if (kv[0] === scheme) {
        accum.signatures.push(kv[1]);
      }
      return accum;
    }, {
      timestamp: -1,
      signatures: []
    });
  }
  __name(parseHeader, "parseHeader");
  let webhooksCryptoProviderInstance = null;
  function getCryptoProvider() {
    if (!webhooksCryptoProviderInstance) {
      webhooksCryptoProviderInstance = platformFunctions.createDefaultCryptoProvider();
    }
    return webhooksCryptoProviderInstance;
  }
  __name(getCryptoProvider, "getCryptoProvider");
  Webhook.signature = signature;
  return Webhook;
}
__name(createWebhooks, "createWebhooks");

// node_modules/stripe/esm/stripe.core.js
var DEFAULT_HOST = "api.stripe.com";
var DEFAULT_PORT = "443";
var DEFAULT_BASE_PATH = "/v1/";
var DEFAULT_API_VERSION = ApiVersion;
var DEFAULT_TIMEOUT = 8e4;
var MAX_NETWORK_RETRY_DELAY_SEC = 2;
var INITIAL_NETWORK_RETRY_DELAY_SEC = 0.5;
var APP_INFO_PROPERTIES = ["name", "version", "url", "partner_id"];
var ALLOWED_CONFIG_PROPERTIES = [
  "apiVersion",
  "typescript",
  "maxNetworkRetries",
  "httpAgent",
  "httpClient",
  "timeout",
  "host",
  "port",
  "protocol",
  "telemetry",
  "appInfo",
  "stripeAccount"
];
var defaultRequestSenderFactory = /* @__PURE__ */ __name((stripe) => new RequestSender(stripe, StripeResource.MAX_BUFFERED_REQUEST_METRICS), "defaultRequestSenderFactory");
function createStripe(platformFunctions, requestSender = defaultRequestSenderFactory) {
  Stripe2.PACKAGE_VERSION = "12.12.0";
  Stripe2.USER_AGENT = Object.assign({ bindings_version: Stripe2.PACKAGE_VERSION, lang: "node", publisher: "stripe", uname: null, typescript: false }, determineProcessUserAgentProperties());
  Stripe2.StripeResource = StripeResource;
  Stripe2.resources = resources_exports;
  Stripe2.HttpClient = HttpClient;
  Stripe2.HttpClientResponse = HttpClientResponse;
  Stripe2.CryptoProvider = CryptoProvider;
  function Stripe2(key, config = {}) {
    if (!(this instanceof Stripe2)) {
      return new Stripe2(key, config);
    }
    const props = this._getPropsFromConfig(config);
    this._platformFunctions = platformFunctions;
    Object.defineProperty(this, "_emitter", {
      value: this._platformFunctions.createEmitter(),
      enumerable: false,
      configurable: false,
      writable: false
    });
    this.VERSION = Stripe2.PACKAGE_VERSION;
    this.on = this._emitter.on.bind(this._emitter);
    this.once = this._emitter.once.bind(this._emitter);
    this.off = this._emitter.removeListener.bind(this._emitter);
    if (props.protocol && props.protocol !== "https" && (!props.host || /\.stripe\.com$/.test(props.host))) {
      throw new Error("The `https` protocol must be used when sending requests to `*.stripe.com`");
    }
    const agent = props.httpAgent || null;
    this._api = {
      auth: null,
      host: props.host || DEFAULT_HOST,
      port: props.port || DEFAULT_PORT,
      protocol: props.protocol || "https",
      basePath: DEFAULT_BASE_PATH,
      version: props.apiVersion || DEFAULT_API_VERSION,
      timeout: validateInteger("timeout", props.timeout, DEFAULT_TIMEOUT),
      maxNetworkRetries: validateInteger("maxNetworkRetries", props.maxNetworkRetries, 0),
      agent,
      httpClient: props.httpClient || (agent ? this._platformFunctions.createNodeHttpClient(agent) : this._platformFunctions.createDefaultHttpClient()),
      dev: false,
      stripeAccount: props.stripeAccount || null
    };
    const typescript = props.typescript || false;
    if (typescript !== Stripe2.USER_AGENT.typescript) {
      Stripe2.USER_AGENT.typescript = typescript;
    }
    if (props.appInfo) {
      this._setAppInfo(props.appInfo);
    }
    this._prepResources();
    this._setApiKey(key);
    this.errors = Error_exports;
    this.webhooks = createWebhooks(platformFunctions);
    this._prevRequestMetrics = [];
    this._enableTelemetry = props.telemetry !== false;
    this._requestSender = requestSender(this);
    this.StripeResource = Stripe2.StripeResource;
  }
  __name(Stripe2, "Stripe");
  Stripe2.errors = Error_exports;
  Stripe2.webhooks = createWebhooks;
  Stripe2.createNodeHttpClient = platformFunctions.createNodeHttpClient;
  Stripe2.createFetchHttpClient = platformFunctions.createFetchHttpClient;
  Stripe2.createNodeCryptoProvider = platformFunctions.createNodeCryptoProvider;
  Stripe2.createSubtleCryptoProvider = platformFunctions.createSubtleCryptoProvider;
  Stripe2.prototype = {
    // Properties are set in the constructor above
    _appInfo: void 0,
    on: null,
    off: null,
    once: null,
    VERSION: null,
    StripeResource: null,
    webhooks: null,
    errors: null,
    _api: null,
    _prevRequestMetrics: null,
    _emitter: null,
    _enableTelemetry: null,
    _requestSender: null,
    _platformFunctions: null,
    /**
     * @private
     */
    _setApiKey(key) {
      if (key) {
        this._setApiField("auth", `Bearer ${key}`);
      }
    },
    /**
     * @private
     * This may be removed in the future.
     */
    _setAppInfo(info) {
      if (info && typeof info !== "object") {
        throw new Error("AppInfo must be an object.");
      }
      if (info && !info.name) {
        throw new Error("AppInfo.name is required");
      }
      info = info || {};
      this._appInfo = APP_INFO_PROPERTIES.reduce(
        (accum, prop) => {
          if (typeof info[prop] == "string") {
            accum = accum || {};
            accum[prop] = info[prop];
          }
          return accum;
        },
        // @ts-ignore
        void 0
      );
    },
    /**
     * @private
     * This may be removed in the future.
     */
    _setApiField(key, value) {
      this._api[key] = value;
    },
    /**
     * @private
     * Please open or upvote an issue at github.com/stripe/stripe-node
     * if you use this, detailing your use-case.
     *
     * It may be deprecated and removed in the future.
     */
    getApiField(key) {
      return this._api[key];
    },
    setClientId(clientId) {
      this._clientId = clientId;
    },
    getClientId() {
      return this._clientId;
    },
    /**
     * @private
     * Please open or upvote an issue at github.com/stripe/stripe-node
     * if you use this, detailing your use-case.
     *
     * It may be deprecated and removed in the future.
     */
    getConstant: /* @__PURE__ */ __name((c) => {
      switch (c) {
        case "DEFAULT_HOST":
          return DEFAULT_HOST;
        case "DEFAULT_PORT":
          return DEFAULT_PORT;
        case "DEFAULT_BASE_PATH":
          return DEFAULT_BASE_PATH;
        case "DEFAULT_API_VERSION":
          return DEFAULT_API_VERSION;
        case "DEFAULT_TIMEOUT":
          return DEFAULT_TIMEOUT;
        case "MAX_NETWORK_RETRY_DELAY_SEC":
          return MAX_NETWORK_RETRY_DELAY_SEC;
        case "INITIAL_NETWORK_RETRY_DELAY_SEC":
          return INITIAL_NETWORK_RETRY_DELAY_SEC;
      }
      return Stripe2[c];
    }, "getConstant"),
    getMaxNetworkRetries() {
      return this.getApiField("maxNetworkRetries");
    },
    /**
     * @private
     * This may be removed in the future.
     */
    _setApiNumberField(prop, n, defaultVal) {
      const val = validateInteger(prop, n, defaultVal);
      this._setApiField(prop, val);
    },
    getMaxNetworkRetryDelay() {
      return MAX_NETWORK_RETRY_DELAY_SEC;
    },
    getInitialNetworkRetryDelay() {
      return INITIAL_NETWORK_RETRY_DELAY_SEC;
    },
    /**
     * @private
     * Please open or upvote an issue at github.com/stripe/stripe-node
     * if you use this, detailing your use-case.
     *
     * It may be deprecated and removed in the future.
     *
     * Gets a JSON version of a User-Agent and uses a cached version for a slight
     * speed advantage.
     */
    getClientUserAgent(cb) {
      return this.getClientUserAgentSeeded(Stripe2.USER_AGENT, cb);
    },
    /**
     * @private
     * Please open or upvote an issue at github.com/stripe/stripe-node
     * if you use this, detailing your use-case.
     *
     * It may be deprecated and removed in the future.
     *
     * Gets a JSON version of a User-Agent by encoding a seeded object and
     * fetching a uname from the system.
     */
    getClientUserAgentSeeded(seed, cb) {
      this._platformFunctions.getUname().then((uname) => {
        var _a;
        const userAgent = {};
        for (const field in seed) {
          userAgent[field] = encodeURIComponent((_a = seed[field]) !== null && _a !== void 0 ? _a : "null");
        }
        userAgent.uname = encodeURIComponent(uname || "UNKNOWN");
        const client = this.getApiField("httpClient");
        if (client) {
          userAgent.httplib = encodeURIComponent(client.getClientName());
        }
        if (this._appInfo) {
          userAgent.application = this._appInfo;
        }
        cb(JSON.stringify(userAgent));
      });
    },
    /**
     * @private
     * Please open or upvote an issue at github.com/stripe/stripe-node
     * if you use this, detailing your use-case.
     *
     * It may be deprecated and removed in the future.
     */
    getAppInfoAsString() {
      if (!this._appInfo) {
        return "";
      }
      let formatted = this._appInfo.name;
      if (this._appInfo.version) {
        formatted += `/${this._appInfo.version}`;
      }
      if (this._appInfo.url) {
        formatted += ` (${this._appInfo.url})`;
      }
      return formatted;
    },
    getTelemetryEnabled() {
      return this._enableTelemetry;
    },
    /**
     * @private
     * This may be removed in the future.
     */
    _prepResources() {
      for (const name in resources_exports) {
        this[pascalToCamelCase(name)] = new resources_exports[name](this);
      }
    },
    /**
     * @private
     * This may be removed in the future.
     */
    _getPropsFromConfig(config) {
      if (!config) {
        return {};
      }
      const isString = typeof config === "string";
      const isObject2 = config === Object(config) && !Array.isArray(config);
      if (!isObject2 && !isString) {
        throw new Error("Config must either be an object or a string");
      }
      if (isString) {
        return {
          apiVersion: config
        };
      }
      const values = Object.keys(config).filter((value) => !ALLOWED_CONFIG_PROPERTIES.includes(value));
      if (values.length > 0) {
        throw new Error(`Config object may only contain the following: ${ALLOWED_CONFIG_PROPERTIES.join(", ")}`);
      }
      return config;
    }
  };
  return Stripe2;
}
__name(createStripe, "createStripe");

// node_modules/stripe/esm/stripe.esm.worker.js
var Stripe = createStripe(new WebPlatformFunctions());
var stripe_esm_worker_default = Stripe;

// src/services/shippingService.js
init_modules_watch_stub();
var SHIPPO_BASE = "https://api.goshippo.com";
var DEFAULT_ORIGIN = {
  name: "MU Commerce",
  street1: "123 Main St",
  city: "New York",
  state: "NY",
  zip: "10001",
  country: "US"
};
function shippoHeaders(apiKey) {
  return {
    "Authorization": `ShippoToken ${apiKey}`,
    "Content-Type": "application/json"
  };
}
__name(shippoHeaders, "shippoHeaders");
async function getShippingRates(params, apiKey, aramexCredentials = null) {
  const {
    cartItems = [],
    toZip = "10001",
    toCountry = "US",
    toCity = "New York",
    toState = "NY",
    weight = 32,
    street1
  } = params;
  const totalWeightOz = cartItems.reduce((sum, item) => {
    const itemWeight = item.weight || 16;
    return sum + itemWeight * (item.quantity || 1);
  }, 0);
  const weightLbs = Math.max(0.5, (totalWeightOz || weight) / 16);
  const origin = {
    street1: DEFAULT_ORIGIN.street1,
    city: DEFAULT_ORIGIN.city,
    state: DEFAULT_ORIGIN.state,
    zip: DEFAULT_ORIGIN.zip,
    country: DEFAULT_ORIGIN.country
  };
  const destination = {
    street1: street1 || "456 Customer Ave",
    city: toCity,
    state: toState,
    zip: toZip,
    country: toCountry
  };
  const [shippoResult, aramexRates] = await Promise.all([
    apiKey ? getShippoRatesInternal({ cartItems, toZip, toCountry, toCity, toState, weight, street1 }, apiKey) : Promise.resolve({ rates: generateFallbackRates({ weight, toCountry }) }),
    getAramexRates(origin, destination, weightLbs, aramexCredentials)
  ]);
  const finalAramexRates = aramexRates.length > 0 ? aramexRates : generateFallbackRates({ weight: weightLbs, toCountry }).filter((r) => r.provider === "Aramex");
  const allRates = [...shippoResult.rates || [], ...finalAramexRates];
  return { rates: allRates, error: shippoResult.error || null };
}
__name(getShippingRates, "getShippingRates");
async function getShippoRatesInternal(params, apiKey) {
  const {
    cartItems = [],
    toZip = "10001",
    toCountry = "US",
    toCity = "New York",
    toState = "NY",
    weight = 32,
    street1
  } = params;
  if (!apiKey) {
    return { rates: generateFallbackRates({ weight, toCountry }), source: "fallback" };
  }
  try {
    const totalWeightOz = cartItems.reduce((sum, item) => {
      const itemWeight = item.weight || 16;
      return sum + itemWeight * (item.quantity || 1);
    }, 0);
    const weightLbs = Math.max(0.5, (totalWeightOz || weight) / 16);
    const shipmentBody = {
      address_from: {
        name: DEFAULT_ORIGIN.name,
        street1: DEFAULT_ORIGIN.street1,
        city: DEFAULT_ORIGIN.city,
        state: DEFAULT_ORIGIN.state,
        zip: DEFAULT_ORIGIN.zip,
        country: DEFAULT_ORIGIN.country
      },
      address_to: {
        name: "Customer",
        street1: street1 || "456 Customer Ave",
        city: toCity,
        state: toState,
        zip: toZip,
        country: toCountry
      },
      parcels: [{
        length: 12,
        width: 10,
        height: 4,
        weight: weightLbs,
        mass_unit: "lb",
        distance_unit: "in"
      }],
      async: false
    };
    const res = await fetch(`${SHIPPO_BASE}/shipments/`, {
      method: "POST",
      headers: shippoHeaders(apiKey),
      body: JSON.stringify(shipmentBody)
    });
    if (!res.ok) {
      const err = await res.text();
      console.error("Shippo shipment error:", res.status, err);
      return { rates: generateFallbackRates({ weight, toCountry }), error: `Shippo API ${res.status}: ${err}` };
    }
    const shipment = await res.json();
    console.log("Shippo shipment status:", shipment.status, "rates count:", (shipment.rates || []).length);
    const rates = (shipment.rates || []).map((r) => ({
      id: r.object_id,
      shippoRateId: r.object_id,
      carrier: r.carrier || r.provider || "Unknown",
      service: r.servicelevel?.name || r.servicelevel?.token || "Standard",
      serviceLevel: r.servicelevel?.token || "standard",
      estimatedDays: r.estimated_days || null,
      estimatedDelivery: r.estimated_delivery_date || calculateDeliveryDate(r.estimated_days),
      price: parseFloat(r.amount),
      currency: r.currency || "USD",
      amount: parseFloat(r.amount),
      durationTerms: r.duration_terms || null,
      zone: toCountry === "US" ? "domestic" : "international",
      provider: r.provider || r.carrier || "Unknown",
      terms: r.terms || null
    }));
    if (rates.length === 0) {
      return { rates: generateFallbackRates({ weight, toCountry }), error: "No successful Shippo rates" };
    }
    return { rates };
  } catch (error) {
    console.error("Shippo API error:", error);
    return { rates: generateFallbackRates({ weight, toCountry }), error: String(error) };
  }
}
__name(getShippoRatesInternal, "getShippoRatesInternal");
async function getShippoRates(params, apiKey, aramexCredentials = null) {
  return getShippingRates(params, apiKey, aramexCredentials);
}
__name(getShippoRates, "getShippoRates");
async function createShipment(orderData, apiKey) {
  const {
    orderId,
    orderNumber,
    toAddress,
    fromAddress,
    carrier,
    service,
    weight,
    rateId
  } = orderData;
  if (!apiKey) {
    return createMockShipment(orderData);
  }
  try {
    const rate = await fetch(`${SHIPPO_BASE}/rates/${rateId}/`, {
      method: "GET",
      headers: shippoHeaders(apiKey)
    });
    if (!rate.ok) {
      console.error("Failed to fetch rate:", await rate.text());
      return createMockShipment(orderData);
    }
    const transactionBody = {
      rate: rateId,
      label_file_type: "PDF",
      async: false
    };
    const res = await fetch(`${SHIPPO_BASE}/transactions/`, {
      method: "POST",
      headers: shippoHeaders(apiKey),
      body: JSON.stringify(transactionBody)
    });
    if (!res.ok) {
      const err = await res.text();
      console.error("Shippo transaction error:", err);
      return createMockShipment(orderData);
    }
    const transaction = await res.json();
    if (transaction.status === "SUCCESS") {
      return {
        id: transaction.object_id,
        orderId,
        orderNumber,
        status: "pending",
        carrier: transaction.rate?.provider || carrier || "Unknown",
        service: transaction.rate?.servicelevel?.name || service || "Standard",
        trackingNumber: transaction.tracking_number || null,
        labelUrl: transaction.label_url || null,
        eta: transaction.rate?.estimated_delivery_date || calculateDeliveryDate(transaction.rate?.estimated_days),
        estimatedDelivery: transaction.rate?.estimated_delivery_date || calculateDeliveryDate(transaction.rate?.estimated_days),
        cost: transaction.rate?.amount || 0,
        currency: transaction.rate?.currency || "USD",
        fromAddress: transaction.address_from,
        toAddress: transaction.address_to
      };
    }
    console.error("Shippo transaction failed:", transaction.messages);
    return createMockShipment(orderData);
  } catch (error) {
    console.error("Shippo createShipment error:", error);
    return createMockShipment(orderData);
  }
}
__name(createShipment, "createShipment");
async function trackShipment(trackingNumber, carrier, apiKey, aramexCredentials = null) {
  if (!trackingNumber) {
    return {
      trackingNumber,
      carrier,
      status: "unknown",
      currentLocation: null,
      estimatedDelivery: null,
      events: []
    };
  }
  const isAramex = (carrier || "").toLowerCase().includes("aramex");
  if (isAramex && aramexCredentials) {
    return trackWithAramex([trackingNumber], aramexCredentials);
  }
  if (!apiKey) {
    return {
      trackingNumber,
      carrier,
      status: "unknown",
      currentLocation: null,
      estimatedDelivery: null,
      events: []
    };
  }
  try {
    const carrierSlug = normalizeCarrierSlug(carrier);
    const res = await fetch(`${SHIPPO_BASE}/tracks/${carrierSlug}/${trackingNumber}/`, {
      method: "GET",
      headers: shippoHeaders(apiKey)
    });
    if (!res.ok) {
      return {
        trackingNumber,
        carrier,
        status: "unknown",
        currentLocation: null,
        estimatedDelivery: null,
        events: []
      };
    }
    const track = await res.json();
    return {
      trackingNumber: track.tracking_number || trackingNumber,
      carrier: track.carrier || carrier,
      status: mapShippoStatus(track.status),
      currentLocation: track.location || null,
      estimatedDelivery: track.eta || null,
      originalStatus: track.status,
      events: (track.tracking_history || []).map((evt) => ({
        timestamp: evt.status_date || evt.timestamp,
        status: evt.status || "unknown",
        location: evt.location || null,
        details: evt.message || null
      }))
    };
  } catch (error) {
    console.error("Shippo tracking error:", error);
    return {
      trackingNumber,
      carrier,
      status: "unknown",
      currentLocation: null,
      estimatedDelivery: null,
      events: []
    };
  }
}
__name(trackShipment, "trackShipment");
async function validateAddress(address, apiKey) {
  if (!apiKey) {
    return { valid: true, address, message: "Address validation skipped (no API key)" };
  }
  try {
    const res = await fetch(`${SHIPPO_BASE}/addresses/`, {
      method: "POST",
      headers: shippoHeaders(apiKey),
      body: JSON.stringify({
        name: address.name || "Customer",
        street1: address.street1 || address.street || "",
        street2: address.street2 || "",
        city: address.city,
        state: address.state,
        zip: address.zip || address.postalCode,
        country: address.country || "US"
      })
    });
    if (!res.ok) {
      return { valid: false, address, message: "Address validation failed" };
    }
    const result = await res.json();
    return {
      valid: result.validation_results?.is_valid !== false,
      address: {
        ...address,
        shippoId: result.object_id,
        validated: true
      },
      validation: result.validation_results,
      messages: result.messages || []
    };
  } catch (error) {
    console.error("Shippo address validation error:", error);
    return { valid: true, address, message: "Address validation skipped (API error)" };
  }
}
__name(validateAddress, "validateAddress");
var ARAMEX_TRACKING_URL = "http://ws.aramex.net/shippingapi/tracking/service_1_0.svc";
function buildAramexTrackSoap(waybillNumbers, credentials) {
  const {
    userName,
    password,
    version,
    accountNumber,
    accountPin,
    accountEntity,
    accountCountryCode
  } = credentials;
  const shipmentsXml = waybillNumbers.map((w) => `<soap:ArrayOfstring><soap:string>${escapeXml(w)}</soap:string></soap:ArrayOfstring>`).join("");
  return `<?xml version="1.0" encoding="UTF-8"?>
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/"
  xmlns:tns="http://ws.aramex.net/ShippingAPI/v1/"
  xmlns:arr="http://schemas.microsoft.com/2003/10/Serialization/Arrays">
  <soap:Body>
    <tns:ShipmentTrackingRequest>
      <tns:ClientInfo>
        <tns:UserName>${escapeXml(userName)}</tns:UserName>
        <tns:Password>${escapeXml(password)}</tns:Password>
        <tns:Version>${escapeXml(version || "v1.0")}</tns:Version>
        <tns:AccountNumber>${escapeXml(accountNumber)}</tns:AccountNumber>
        <tns:AccountPin>${escapeXml(accountPin)}</tns:AccountPin>
        <tns:AccountEntity>${escapeXml(accountEntity)}</tns:AccountEntity>
        <tns:AccountCountryCode>${escapeXml(accountCountryCode)}</tns:AccountCountryCode>
      </tns:ClientInfo>
      <tns:Transaction>
        <tns:Reference1>mu-commerce-track</tns:Reference1>
        <tns:Reference2></tns:Reference2>
        <tns:Reference3></tns:Reference3>
        <tns:Reference4></tns:Reference4>
        <tns:Reference5></tns:Reference5>
      </tns:Transaction>
      <tns:Shipments>
        ${waybillNumbers.map((w) => `<tns:string>${escapeXml(w)}</tns:string>`).join("\n        ")}
      </tns:Shipments>
      <tns:GetLastTrackingUpdateOnly>false</tns:GetLastTrackingUpdateOnly>
    </tns:ShipmentTrackingRequest>
  </soap:Body>
</soap:Envelope>`;
}
__name(buildAramexTrackSoap, "buildAramexTrackSoap");
function escapeXml(str) {
  if (!str) return "";
  return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
__name(escapeXml, "escapeXml");
function extractXmlTag(xml, tag) {
  const regex = new RegExp(`<[^:]*:${tag}[^>]*>([^<]*)<\\/[^:]*:${tag}>`, "i");
  const match = xml.match(regex);
  return match ? match[1].trim() : null;
}
__name(extractXmlTag, "extractXmlTag");
function parseAramexTrackResponse(xml) {
  const hasErrors = extractXmlTag(xml, "HasErrors");
  if (hasErrors === "true") {
    const msg = extractXmlTag(xml, "Message") || "Aramex returned an error";
    return { error: msg, events: [] };
  }
  const events = [];
  const resultBlocks = xml.split(/<[^:]*:TrackingResult[^>]*>/i).slice(1);
  for (const block of resultBlocks) {
    const waybill = extractXmlTag(block, "WaybillNumber");
    const code = extractXmlTag(block, "UpdateCode");
    const description = extractXmlTag(block, "UpdateDescription");
    const dateTime = extractXmlTag(block, "UpdateDateTime");
    const location = extractXmlTag(block, "UpdateLocation");
    const comments = extractXmlTag(block, "Comments");
    const problemCode = extractXmlTag(block, "ProblemCode");
    if (description || code) {
      events.push({
        timestamp: dateTime || (/* @__PURE__ */ new Date()).toISOString(),
        status: mapAramexStatus(code, description),
        location: location || null,
        details: [description, comments].filter(Boolean).join(" | "),
        code,
        problemCode
      });
    }
  }
  events.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  let status = "unknown";
  let currentLocation = null;
  if (events.length > 0) {
    status = events[0].status;
    currentLocation = events[0].location;
  }
  return {
    trackingNumber: extractXmlTag(xml, "WaybillNumber") || events[0]?.code || null,
    carrier: "Aramex",
    status,
    currentLocation,
    estimatedDelivery: null,
    events
  };
}
__name(parseAramexTrackResponse, "parseAramexTrackResponse");
function mapAramexStatus(code, description) {
  const c = (code || "").toLowerCase();
  const d = (description || "").toLowerCase();
  if (d.includes("delivered") || c === "dl") return "delivered";
  if (d.includes("out for delivery") || d.includes("with delivery")) return "out_for_delivery";
  if (d.includes("in transit") || d.includes("received at") || d.includes("departed")) return "in_transit";
  if (d.includes("picked up") || d.includes("collected")) return "picked_up";
  if (d.includes("hold") || d.includes("customs")) return "in_transit";
  if (d.includes("created") || d.includes("registered") || d.includes("shipment alert")) return "pending";
  if (d.includes("return") || d.includes("rtn")) return "returned";
  if (d.includes("failed") || d.includes("not delivered") || d.includes("unsuccessful")) return "failed";
  return "in_transit";
}
__name(mapAramexStatus, "mapAramexStatus");
async function trackWithAramex(trackingNumbers, credentials) {
  if (!credentials || !credentials.userName || !trackingNumbers || trackingNumbers.length === 0) {
    return { events: [], error: "Missing Aramex credentials or tracking numbers" };
  }
  try {
    const xml = buildAramexTrackSoap(trackingNumbers, credentials);
    const res = await fetch(ARAMEX_TRACKING_URL, {
      method: "POST",
      headers: {
        "Content-Type": "text/xml; charset=utf-8",
        "SOAPAction": "http://ws.aramex.net/ShippingAPI/v1/Service_1_0/TrackShipments"
      },
      body: xml
    });
    if (!res.ok) {
      const err = await res.text();
      console.error("Aramex SOAP error:", res.status, err);
      return { events: [], error: `Aramex API ${res.status}` };
    }
    const responseXml = await res.text();
    return parseAramexTrackResponse(responseXml);
  } catch (error) {
    console.error("Aramex tracking error:", error);
    return { events: [], error: String(error) };
  }
}
__name(trackWithAramex, "trackWithAramex");
var ARAMEX_RATE_URL = "http://ws.aramex.net/shippingapi/ratecalculator/service_1_0.svc";
function buildAramexRateSoap(origin, destination, details, credentials) {
  const { userName, password, version, accountNumber, accountPin, accountEntity, accountCountryCode } = credentials;
  return `<?xml version="1.0" encoding="UTF-8"?>
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/"
  xmlns:tns="http://ws.dev.aramex.net/ShippingAPI/v1/">
  <soap:Body>
    <tns:RateCalculatorRequest>
      <tns:ClientInfo>
        <tns:UserName>${escapeXml(userName)}</tns:UserName>
        <tns:Password>${escapeXml(password)}</tns:Password>
        <tns:Version>${escapeXml(version || "v1.0")}</tns:Version>
        <tns:AccountNumber>${escapeXml(accountNumber)}</tns:AccountNumber>
        <tns:AccountPin>${escapeXml(accountPin)}</tns:AccountPin>
        <tns:AccountEntity>${escapeXml(accountEntity)}</tns:AccountEntity>
        <tns:AccountCountryCode>${escapeXml(accountCountryCode)}</tns:AccountCountryCode>
      </tns:ClientInfo>
      <tns:Transaction>
        <tns:Reference1>mu-commerce-rate</tns:Reference1>
        <tns:Reference2></tns:Reference2>
        <tns:Reference3></tns:Reference3>
        <tns:Reference4></tns:Reference4>
        <tns:Reference5></tns:Reference5>
      </tns:Transaction>
      <tns:OriginAddress>
        <tns:Line1>${escapeXml(origin.street1 || "")}</tns:Line1>
        <tns:City>${escapeXml(origin.city || "")}</tns:City>
        <tns:StateOrProvinceCode>${escapeXml(origin.state || "")}</tns:StateOrProvinceCode>
        <tns:PostCode>${escapeXml(origin.zip || "")}</tns:PostCode>
        <tns:CountryCode>${escapeXml(origin.country || "US")}</tns:CountryCode>
      </tns:OriginAddress>
      <tns:DestinationAddress>
        <tns:Line1>${escapeXml(destination.street1 || "")}</tns:Line1>
        <tns:City>${escapeXml(destination.city || "")}</tns:City>
        <tns:StateOrProvinceCode>${escapeXml(destination.state || "")}</tns:StateOrProvinceCode>
        <tns:PostCode>${escapeXml(destination.zip || "")}</tns:PostCode>
        <tns:CountryCode>${escapeXml(destination.country || "US")}</tns:CountryCode>
      </tns:DestinationAddress>
      <tns:ShipmentDetails>
        <tns:Dimensions>
          <tns:Length>${details.length || 12}</tns:Length>
          <tns:Width>${details.width || 10}</tns:Width>
          <tns:Height>${details.height || 4}</tns:Height>
          <tns:Unit>in</tns:Unit>
        </tns:Dimensions>
        <tns:ActualWeight>
          <tns:Unit>lb</tns:Unit>
          <tns:Value>${details.weight || 1}</tns:Value>
        </tns:ActualWeight>
        <tns:ChargeableWeight>
          <tns:Unit>lb</tns:Unit>
          <tns:Value>${details.weight || 1}</tns:Value>
        </tns:ChargeableWeight>
        <tns:DescriptionOfGoods>${escapeXml(details.description || "E-commerce order")}</tns:DescriptionOfGoods>
        <tns:GoodsOriginCountry>${escapeXml(origin.country || "US")}</tns:GoodsOriginCountry>
        <tns:NumberOfPieces>${details.pieces || 1}</tns:NumberOfPieces>
        <tns:ProductGroup>${escapeXml(details.productGroup || "EXP")}</tns:ProductGroup>
        <tns:ProductType>${escapeXml(details.productType || "PDX")}</tns:ProductType>
        <tns:PaymentType>P</tns:PaymentType>
        <tns:PaymentOptions></tns:PaymentOptions>
      </tns:ShipmentDetails>
    </tns:RateCalculatorRequest>
  </soap:Body>
</soap:Envelope>`;
}
__name(buildAramexRateSoap, "buildAramexRateSoap");
function parseAramexRateResponse(xml) {
  const hasErrors = extractXmlTag(xml, "HasErrors");
  if (hasErrors === "true") {
    const msg = extractXmlTag(xml, "Message") || "Aramex rate calculation failed";
    return { error: msg, amount: null };
  }
  const currencyCode = extractXmlTag(xml, "CurrencyCode");
  const value = extractXmlTag(xml, "TotalAmount");
  const amount = value ? parseFloat(value) : null;
  return { amount, currency: currencyCode || "USD", error: null };
}
__name(parseAramexRateResponse, "parseAramexRateResponse");
async function getAramexRates(origin, destination, weightLbs, credentials) {
  if (!credentials || !credentials.userName) return [];
  const productTypes = [
    { productGroup: "DOM", productType: "PDX", service: "Priority", label: "Aramex Priority" },
    { productGroup: "DOM", productType: "NDX", service: "Economy", label: "Aramex Economy" },
    { productGroup: "EXP", productType: "PPX", service: "Express", label: "Aramex Express" }
  ];
  const isDomestic = (destination.country || "US") === (origin.country || "US");
  const typesToQuery = isDomestic ? productTypes.filter((p) => p.productGroup === "DOM") : productTypes.filter((p) => p.productGroup === "EXP");
  const results = await Promise.allSettled(
    typesToQuery.map(async (pt) => {
      const xml = buildAramexRateSoap(origin, destination, {
        weight: weightLbs,
        pieces: 1,
        productGroup: pt.productGroup,
        productType: pt.productType
      }, credentials);
      const res = await fetch(ARAMEX_RATE_URL, {
        method: "POST",
        headers: {
          "Content-Type": "text/xml; charset=utf-8",
          "SOAPAction": "http://ws.aramex.net/ShippingAPI/v1/Service_1_0/CalculateRate"
        },
        body: xml,
        signal: AbortSignal.timeout(1e4)
      });
      if (!res.ok) throw new Error(`Aramex API ${res.status}`);
      const responseXml = await res.text();
      const parsed = parseAramexRateResponse(responseXml);
      if (parsed.error || parsed.amount === null) throw new Error(parsed.error);
      return {
        id: `aramex_${pt.productType.toLowerCase()}`,
        carrier: "Aramex",
        service: pt.label,
        serviceLevel: pt.service.toLowerCase(),
        estimatedDays: isDomestic ? 3 : 5,
        estimatedDelivery: calculateDeliveryDate(isDomestic ? 3 : 5),
        price: parsed.amount,
        amount: parsed.amount,
        currency: parsed.currency,
        zone: isDomestic ? "domestic" : "international",
        provider: "Aramex",
        aramexProductType: pt.productType,
        aramexProductGroup: pt.productGroup
      };
    })
  );
  return results.filter((r) => r.status === "fulfilled").map((r) => r.value);
}
__name(getAramexRates, "getAramexRates");
function calculateDeliveryDate(estimatedDays) {
  if (!estimatedDays) {
    const d2 = /* @__PURE__ */ new Date();
    d2.setDate(d2.getDate() + 5);
    return d2.toISOString().split("T")[0];
  }
  const d = /* @__PURE__ */ new Date();
  d.setDate(d.getDate() + Number(estimatedDays));
  return d.toISOString().split("T")[0];
}
__name(calculateDeliveryDate, "calculateDeliveryDate");
function normalizeCarrierSlug(carrier) {
  if (!carrier) return "usps";
  const c = carrier.toLowerCase();
  if (c.includes("usps")) return "usps";
  if (c.includes("ups")) return "ups";
  if (c.includes("fedex")) return "fedex";
  if (c.includes("dhl")) return "dhl_express";
  return c;
}
__name(normalizeCarrierSlug, "normalizeCarrierSlug");
function mapShippoStatus(status) {
  if (!status) return "unknown";
  const s = status.toLowerCase();
  if (s === "delivered") return "delivered";
  if (s === "transit" || s === "in_transit") return "in_transit";
  if (s === "pickup") return "picked_up";
  if (s === "return" || s === "return_to_sender") return "returned";
  if (s === "failure" || s === "dead") return "failed";
  if (s === "cancelled") return "cancelled";
  if (s === "pending") return "pending";
  return "unknown";
}
__name(mapShippoStatus, "mapShippoStatus");
function createMockShipment(orderData) {
  const { orderId, orderNumber, carrier, service } = orderData;
  return {
    id: `ship_${Date.now()}`,
    orderId,
    orderNumber,
    status: "pending",
    carrier: carrier || "USPS",
    service: service || "Priority Mail",
    trackingNumber: `${(carrier || "USP").substring(0, 3).toUpperCase()}${Math.random().toString(36).substring(2, 11).toUpperCase()}`,
    labelUrl: null,
    estimatedDelivery: calculateDeliveryDate(3),
    eta: calculateDeliveryDate(3),
    cost: 0,
    currency: "USD"
  };
}
__name(createMockShipment, "createMockShipment");
function generateFallbackRates({ weight, toCountry }) {
  const isDomestic = toCountry === "US";
  const weightMultiplier = Math.max(1, Math.ceil((weight || 32) / 32));
  const domestic = [
    { id: "usps_priority_fb", carrier: "USPS", service: "Priority Mail", serviceLevel: "priority", estimatedDays: 3, estimatedDelivery: calculateDeliveryDate(3), price: 8.99 * weightMultiplier, amount: 8.99 * weightMultiplier, currency: "USD", zone: "domestic", provider: "USPS" },
    { id: "usps_express_fb", carrier: "USPS", service: "Priority Mail Express", serviceLevel: "express", estimatedDays: 2, estimatedDelivery: calculateDeliveryDate(2), price: 24.99 * weightMultiplier, amount: 24.99 * weightMultiplier, currency: "USD", zone: "domestic", provider: "USPS" },
    { id: "ups_ground_fb", carrier: "UPS", service: "Ground", serviceLevel: "ground", estimatedDays: 5, estimatedDelivery: calculateDeliveryDate(5), price: 12.5 * weightMultiplier, amount: 12.5 * weightMultiplier, currency: "USD", zone: "domestic", provider: "UPS" },
    { id: "fedex_ground_fb", carrier: "FedEx", service: "Ground", serviceLevel: "ground", estimatedDays: 5, estimatedDelivery: calculateDeliveryDate(5), price: 13.99 * weightMultiplier, amount: 13.99 * weightMultiplier, currency: "USD", zone: "domestic", provider: "FedEx" },
    { id: "fedex_overnight_fb", carrier: "FedEx", service: "Overnight", serviceLevel: "overnight", estimatedDays: 1, estimatedDelivery: calculateDeliveryDate(1), price: 49.99 * weightMultiplier, amount: 49.99 * weightMultiplier, currency: "USD", zone: "domestic", provider: "FedEx" },
    { id: "aramex_priority_fb", carrier: "Aramex", service: "Priority Domestic", serviceLevel: "priority", estimatedDays: 3, estimatedDelivery: calculateDeliveryDate(3), price: 9.5 * weightMultiplier, amount: 9.5 * weightMultiplier, currency: "USD", zone: "domestic", provider: "Aramex", aramexProductType: "PDX", aramexProductGroup: "DOM" },
    { id: "aramex_economy_fb", carrier: "Aramex", service: "Economy Domestic", serviceLevel: "economy", estimatedDays: 5, estimatedDelivery: calculateDeliveryDate(5), price: 7.25 * weightMultiplier, amount: 7.25 * weightMultiplier, currency: "USD", zone: "domestic", provider: "Aramex", aramexProductType: "NDX", aramexProductGroup: "DOM" }
  ];
  const international = [
    { id: "usps_intl_fb", carrier: "USPS", service: "International First-Class", serviceLevel: "international_first", estimatedDays: 10, estimatedDelivery: calculateDeliveryDate(10), price: 45.99 * weightMultiplier, amount: 45.99 * weightMultiplier, currency: "USD", zone: "international", provider: "USPS" },
    { id: "fedex_intl_fb", carrier: "FedEx", service: "International Priority", serviceLevel: "international_priority", estimatedDays: 4, estimatedDelivery: calculateDeliveryDate(4), price: 89.99 * weightMultiplier, amount: 89.99 * weightMultiplier, currency: "USD", zone: "international", provider: "FedEx" },
    { id: "aramex_intl_fb", carrier: "Aramex", service: "Express International", serviceLevel: "express", estimatedDays: 5, estimatedDelivery: calculateDeliveryDate(5), price: 55 * weightMultiplier, amount: 55 * weightMultiplier, currency: "USD", zone: "international", provider: "Aramex", aramexProductType: "PPX", aramexProductGroup: "EXP" }
  ];
  return isDomestic ? domestic : international;
}
__name(generateFallbackRates, "generateFallbackRates");

// src/services/adminService.js
init_modules_watch_stub();
async function getDashboardMetrics(db) {
  try {
    const customersResult = await db.get(
      "SELECT COUNT(DISTINCT id) as total FROM users WHERE role = ?",
      "customer"
    );
    const totalCustomers = customersResult?.total || 0;
    const ordersResult = await db.get(
      "SELECT COUNT(*) as total FROM orders"
    );
    const totalOrders = ordersResult?.total || 0;
    const revenueResult = await db.get(
      "SELECT SUM(total) as revenue FROM orders WHERE status IN (?, ?)",
      "paid",
      "shipped"
    );
    const totalRevenue = revenueResult?.revenue || 0;
    const avgOrderResult = await db.get(
      "SELECT AVG(total) as average FROM orders WHERE status IN (?, ?)",
      "paid",
      "shipped"
    );
    const avgOrderValue = avgOrderResult?.average || 0;
    const pendingResult = await db.get(
      "SELECT COUNT(*) as total FROM orders WHERE status = ?",
      "pending"
    );
    const pendingOrders = pendingResult?.total || 0;
    const shippedResult = await db.get(
      "SELECT COUNT(*) as total FROM orders WHERE status = ?",
      "shipped"
    );
    const shippedOrders = shippedResult?.total || 0;
    const productsResult = await db.get(
      "SELECT COUNT(*) as total FROM products"
    );
    const totalProducts = productsResult?.total || 0;
    return {
      metrics: {
        totalCustomers,
        totalOrders,
        totalRevenue: parseFloat(totalRevenue.toFixed(2)),
        avgOrderValue: parseFloat(avgOrderValue.toFixed(2)),
        pendingOrders,
        shippedOrders,
        totalProducts
      },
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    };
  } catch (error) {
    console.error("Error getting dashboard metrics:", error);
    throw error;
  }
}
__name(getDashboardMetrics, "getDashboardMetrics");
async function getRecentOrders(db, limit = 10) {
  try {
    const orders = await db.all(
      `SELECT * FROM orders 
       ORDER BY createdAt DESC 
       LIMIT ?`,
      limit
    );
    return Promise.all(orders.map(async (order) => {
      const shipment = await db.get(
        "SELECT * FROM shipments WHERE orderId = ? ORDER BY createdAt DESC LIMIT 1",
        order.id
      );
      const user = await db.get("SELECT email, name FROM users WHERE id = ?", order.userId);
      return {
        ...order,
        items: JSON.parse(order.items),
        userEmail: user?.email || "Guest",
        userName: user?.name || "Guest",
        shipment: shipment || null
      };
    }));
  } catch (error) {
    console.error("Error getting recent orders:", error);
    throw error;
  }
}
__name(getRecentOrders, "getRecentOrders");
async function getProductPerformance(db) {
  try {
    const products = await db.all(`
      SELECT 
        id,
        name,
        price,
        category,
        rating,
        reviews as review_count,
        isNew,
        isBestseller,
        isTrending
      FROM products
      ORDER BY reviews DESC
      LIMIT 20
    `);
    return products.map((p) => ({
      ...p,
      isNew: Boolean(p.isNew),
      isBestseller: Boolean(p.isBestseller),
      isTrending: Boolean(p.isTrending)
    }));
  } catch (error) {
    console.error("Error getting product performance:", error);
    throw error;
  }
}
__name(getProductPerformance, "getProductPerformance");
async function getSalesTrends(db) {
  try {
    const trends = await db.all(`
      SELECT 
        DATE(createdAt) as date,
        COUNT(*) as orders,
        SUM(total) as revenue
      FROM orders
      WHERE createdAt >= datetime('now', '-7 days')
      GROUP BY DATE(createdAt)
      ORDER BY date DESC
    `);
    return trends.map((t) => ({
      date: t.date,
      orders: t.orders,
      revenue: parseFloat(t.revenue.toFixed(2))
    }));
  } catch (error) {
    console.error("Error getting sales trends:", error);
    throw error;
  }
}
__name(getSalesTrends, "getSalesTrends");
async function getCustomerMetrics(db) {
  try {
    const totalCustomers = await db.get(
      "SELECT COUNT(*) as count FROM users WHERE role = ?",
      "customer"
    );
    const customersWithOrders = await db.get(
      "SELECT COUNT(DISTINCT userId) as count FROM orders"
    );
    const avgOrders = await db.get(`
      SELECT AVG(order_count) as average FROM (
        SELECT COUNT(*) as order_count
        FROM orders
        GROUP BY userId
      )
    `);
    const topCustomers = await db.all(`
      SELECT 
        u.id,
        u.name,
        u.email,
        COUNT(o.id) as order_count,
        SUM(o.total) as total_spent
      FROM users u
      LEFT JOIN orders o ON u.id = o.userId
      WHERE u.role = ?
      GROUP BY u.id
      ORDER BY total_spent DESC
      LIMIT 10
    `, "customer");
    return {
      totalCustomers: totalCustomers?.count || 0,
      customersWithOrders: customersWithOrders?.count || 0,
      avgOrdersPerCustomer: avgOrders?.average || 0,
      topCustomers: topCustomers.map((c) => ({
        id: c.id,
        name: c.name,
        email: c.email,
        orderCount: c.order_count,
        totalSpent: parseFloat(c.total_spent.toFixed(2))
      }))
    };
  } catch (error) {
    console.error("Error getting customer metrics:", error);
    throw error;
  }
}
__name(getCustomerMetrics, "getCustomerMetrics");
async function getOrderStatusBreakdown(db) {
  try {
    const statuses = await db.all(`
      SELECT 
        status,
        COUNT(*) as count
      FROM orders
      GROUP BY status
    `);
    const breakdown = {};
    statuses.forEach((s) => {
      breakdown[s.status] = s.count;
    });
    return breakdown;
  } catch (error) {
    console.error("Error getting order status breakdown:", error);
    throw error;
  }
}
__name(getOrderStatusBreakdown, "getOrderStatusBreakdown");
async function getRevenueMetrics(db) {
  try {
    const totalRevenue = await db.get(
      "SELECT SUM(total) as total FROM orders WHERE status IN (?, ?)",
      "paid",
      "shipped"
    );
    const todayRevenue = await db.get(`
      SELECT SUM(total) as total 
      FROM orders 
      WHERE status IN (?, ?) 
      AND DATE(createdAt) = DATE('now')
    `, "paid", "shipped");
    const monthRevenue = await db.get(`
      SELECT SUM(total) as total 
      FROM orders 
      WHERE status IN (?, ?) 
      AND strftime('%Y-%m', createdAt) = strftime('%Y-%m', 'now')
    `, "paid", "shipped");
    const byStatus = await db.all(`
      SELECT 
        status,
        COUNT(*) as count,
        SUM(total) as revenue
      FROM orders
      GROUP BY status
    `);
    return {
      total: parseFloat((totalRevenue?.total || 0).toFixed(2)),
      today: parseFloat((todayRevenue?.total || 0).toFixed(2)),
      thisMonth: parseFloat((monthRevenue?.total || 0).toFixed(2)),
      byStatus: byStatus.map((b) => ({
        status: b.status,
        count: b.count,
        revenue: parseFloat(b.revenue.toFixed(2))
      }))
    };
  } catch (error) {
    console.error("Error getting revenue metrics:", error);
    throw error;
  }
}
__name(getRevenueMetrics, "getRevenueMetrics");
async function getShippingMetrics(db) {
  try {
    const totalShipments = await db.get("SELECT COUNT(*) as count FROM shipments");
    const byStatus = await db.all("SELECT status, COUNT(*) as count FROM shipments GROUP BY status");
    const avgShipping = await db.get("SELECT AVG(shipping) as average FROM orders WHERE shipping > 0");
    const topCarriers = await db.all("SELECT carrier, COUNT(*) as count FROM shipments GROUP BY carrier ORDER BY count DESC");
    const pendingShipments = await db.get("SELECT COUNT(*) as count FROM shipments WHERE status = 'pending'");
    const inTransit = await db.get("SELECT COUNT(*) as count FROM shipments WHERE status = 'in_transit'");
    const delivered = await db.get("SELECT COUNT(*) as count FROM shipments WHERE status = 'delivered'");
    const withTracking = await db.get("SELECT COUNT(*) as count FROM shipments WHERE trackingNumber IS NOT NULL");
    const avgDeliveryDays = await db.get(`
      SELECT AVG(julianday(actualDelivery) - julianday(createdAt)) as avg_days
      FROM shipments WHERE actualDelivery IS NOT NULL
    `);
    const onTimeRate = await db.get(`
      SELECT 
        COUNT(CASE WHEN actualDelivery <= estimatedDelivery THEN 1 END) * 100.0 / 
        NULLIF(COUNT(CASE WHEN actualDelivery IS NOT NULL AND estimatedDelivery IS NOT NULL THEN 1 END), 0) as rate
      FROM shipments
    `);
    return {
      totalShipments: totalShipments?.count || 0,
      byStatus,
      avgShippingCost: parseFloat((avgShipping?.average || 0).toFixed(2)),
      topCarriers,
      pendingShipments: pendingShipments?.count || 0,
      inTransit: inTransit?.count || 0,
      delivered: delivered?.count || 0,
      withTracking: withTracking?.count || 0,
      avgDeliveryDays: parseFloat((avgDeliveryDays?.avg_days || 0).toFixed(1)),
      onTimeRate: parseFloat((onTimeRate?.rate || 0).toFixed(1))
    };
  } catch (error) {
    console.error("Error getting shipping metrics:", error);
    throw error;
  }
}
__name(getShippingMetrics, "getShippingMetrics");

// src/services/userService.js
init_modules_watch_stub();
async function getUserOrders(db, userId) {
  try {
    const orders = await db.all(
      `SELECT * FROM orders WHERE userId = ? ORDER BY createdAt DESC`,
      userId
    );
    const ordersWithShipping = await Promise.all(
      orders.map(async (order) => {
        const shipment = await db.get(
          `SELECT * FROM shipments WHERE orderId = ?`,
          order.id
        );
        const tracking = [];
        if (shipment) {
          const events = await db.all(
            `SELECT * FROM tracking_events WHERE shipmentId = ? ORDER BY timestamp DESC`,
            shipment.id
          );
          tracking.push(...events);
        }
        return {
          ...order,
          items: JSON.parse(order.items),
          shipment: shipment ? {
            ...shipment,
            events: tracking
          } : null
        };
      })
    );
    return ordersWithShipping;
  } catch (error) {
    console.error("Error getting user orders:", error);
    throw error;
  }
}
__name(getUserOrders, "getUserOrders");
async function getOrderWithTracking(db, orderId, userId) {
  try {
    const order = await db.get(
      `SELECT * FROM orders WHERE id = ? AND userId = ?`,
      orderId,
      userId
    );
    if (!order) {
      return null;
    }
    const shipment = await db.get(
      `SELECT * FROM shipments WHERE orderId = ?`,
      orderId
    );
    let events = [];
    if (shipment) {
      events = await db.all(
        `SELECT * FROM tracking_events WHERE shipmentId = ? ORDER BY timestamp DESC`,
        shipment.id
      );
    }
    return {
      ...order,
      items: JSON.parse(order.items),
      shipment: shipment ? {
        ...shipment,
        events
      } : null
    };
  } catch (error) {
    console.error("Error getting order with tracking:", error);
    throw error;
  }
}
__name(getOrderWithTracking, "getOrderWithTracking");
async function getUserOrderStats(db, userId) {
  try {
    const totalOrders = await db.get(
      `SELECT COUNT(*) as count FROM orders WHERE userId = ?`,
      userId
    );
    const totalSpent = await db.get(
      `SELECT SUM(total) as total FROM orders WHERE userId = ? AND status IN (?, ?)`,
      userId,
      "paid",
      "shipped"
    );
    const avgOrder = await db.get(
      `SELECT AVG(total) as average FROM orders WHERE userId = ? AND status IN (?, ?)`,
      userId,
      "paid",
      "shipped"
    );
    const pendingOrders = await db.get(
      `SELECT COUNT(*) as count FROM orders WHERE userId = ? AND status = ?`,
      userId,
      "pending"
    );
    const shippedOrders = await db.get(
      `SELECT COUNT(*) as count FROM orders WHERE userId = ? AND status = ?`,
      userId,
      "shipped"
    );
    const deliveredOrders = await db.get(
      `SELECT COUNT(*) as count FROM orders WHERE userId = ? AND status = ?`,
      userId,
      "delivered"
    );
    return {
      totalOrders: totalOrders?.count || 0,
      totalSpent: parseFloat((totalSpent?.total || 0).toFixed(2)),
      avgOrderValue: parseFloat((avgOrder?.average || 0).toFixed(2)),
      pendingOrders: pendingOrders?.count || 0,
      shippedOrders: shippedOrders?.count || 0,
      deliveredOrders: deliveredOrders?.count || 0
    };
  } catch (error) {
    console.error("Error getting user order stats:", error);
    throw error;
  }
}
__name(getUserOrderStats, "getUserOrderStats");
async function getTrackingTimeline(db, orderId) {
  try {
    const shipment = await db.get(
      `SELECT * FROM shipments WHERE orderId = ?`,
      orderId
    );
    if (!shipment) {
      return {
        status: "pending",
        events: [],
        estimatedDelivery: null
      };
    }
    const events = await db.all(
      `SELECT * FROM tracking_events WHERE shipmentId = ? ORDER BY timestamp ASC`,
      shipment.id
    );
    return {
      status: shipment.status,
      carrier: shipment.carrier,
      service: shipment.service,
      trackingNumber: shipment.trackingNumber,
      labelUrl: shipment.labelUrl,
      estimatedDelivery: shipment.estimatedDelivery,
      actualDelivery: shipment.actualDelivery,
      events
    };
  } catch (error) {
    console.error("Error getting tracking timeline:", error);
    throw error;
  }
}
__name(getTrackingTimeline, "getTrackingTimeline");
async function getRecentlyShippedOrders(db, userId, limit = 5) {
  try {
    const orders = await db.all(
      `SELECT o.* FROM orders o
       INNER JOIN shipments s ON o.id = s.orderId
       WHERE o.userId = ? AND (s.status = 'purchased' OR s.status = 'in_transit')
       ORDER BY o.createdAt DESC
       LIMIT ?`,
      userId,
      limit
    );
    return orders.map((order) => ({
      ...order,
      items: JSON.parse(order.items)
    }));
  } catch (error) {
    console.error("Error getting recently shipped orders:", error);
    throw error;
  }
}
__name(getRecentlyShippedOrders, "getRecentlyShippedOrders");
async function getUserWishlist(db, userId) {
  try {
    const user = await db.get(
      `SELECT wishlist FROM users WHERE id = ?`,
      userId
    );
    if (!user) {
      return [];
    }
    const wishlistIds = JSON.parse(user.wishlist);
    if (wishlistIds.length === 0) {
      return [];
    }
    const placeholders = wishlistIds.map(() => "?").join(",");
    const products = await db.all(
      `SELECT * FROM products WHERE id IN (${placeholders})`,
      ...wishlistIds
    );
    return products.map((p) => ({
      ...p,
      isNew: Boolean(p.isNew),
      isBestseller: Boolean(p.isBestseller),
      isTrending: Boolean(p.isTrending),
      colors: JSON.parse(p.colors),
      sizes: JSON.parse(p.sizes)
    }));
  } catch (error) {
    console.error("Error getting wishlist:", error);
    throw error;
  }
}
__name(getUserWishlist, "getUserWishlist");
async function getUserActivityTimeline(db, userId, limit = 20) {
  try {
    const activities = [];
    const orders = await db.all(
      `SELECT id, orderNumber, status, total, createdAt FROM orders WHERE userId = ? ORDER BY createdAt DESC LIMIT ?`,
      userId,
      limit
    );
    activities.push(
      ...orders.map((o) => ({
        type: "order",
        title: `Order ${o.orderNumber}`,
        description: `Total: $${o.total} - Status: ${o.status}`,
        timestamp: o.createdAt,
        icon: "package"
      }))
    );
    activities.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    return activities.slice(0, limit);
  } catch (error) {
    console.error("Error getting user activity timeline:", error);
    throw error;
  }
}
__name(getUserActivityTimeline, "getUserActivityTimeline");
async function checkReturnEligibility(db, orderId, userId) {
  try {
    const order = await db.get(
      `SELECT * FROM orders WHERE id = ? AND userId = ?`,
      orderId,
      userId
    );
    if (!order) {
      return { eligible: false, reason: "Order not found" };
    }
    const shipment = await db.get(
      `SELECT * FROM shipments WHERE orderId = ?`,
      orderId
    );
    if (!shipment || shipment.status !== "delivered") {
      return { eligible: false, reason: "Order not yet delivered" };
    }
    const orderDate = new Date(order.createdAt);
    const now = /* @__PURE__ */ new Date();
    const daysElapsed = Math.floor((now - orderDate) / (1e3 * 60 * 60 * 24));
    if (daysElapsed > 30) {
      return { eligible: false, reason: `Return window closed (${daysElapsed} days)` };
    }
    return {
      eligible: true,
      daysRemaining: 30 - daysElapsed,
      reason: "Eligible for return"
    };
  } catch (error) {
    console.error("Error checking return eligibility:", error);
    throw error;
  }
}
__name(checkReturnEligibility, "checkReturnEligibility");

// server.js
function createDb(d1) {
  return {
    get: /* @__PURE__ */ __name(async (sql, ...params) => {
      const stmt = d1.prepare(sql);
      return params.length ? await stmt.bind(...params).first() : await stmt.first();
    }, "get"),
    all: /* @__PURE__ */ __name(async (sql, ...params) => {
      const stmt = d1.prepare(sql);
      const result = params.length ? await stmt.bind(...params).all() : await stmt.all();
      return result.results || [];
    }, "all"),
    run: /* @__PURE__ */ __name(async (sql, ...params) => {
      const stmt = d1.prepare(sql);
      const result = params.length ? await stmt.bind(...params).run() : await stmt.run();
      return { lastID: result.meta?.last_row_id, changes: result.meta?.changes };
    }, "run")
  };
}
__name(createDb, "createDb");
async function hashPassword(password) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const saltHex = [...salt].map((b) => b.toString(16).padStart(2, "0")).join("");
  const encoder = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    encoder.encode(password),
    { name: "PBKDF2" },
    false,
    ["deriveBits"]
  );
  const derivedBits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt, iterations: 1e5, hash: "SHA-256" },
    keyMaterial,
    256
  );
  const keyHex = [...new Uint8Array(derivedBits)].map((b) => b.toString(16).padStart(2, "0")).join("");
  return `${saltHex}:${keyHex}`;
}
__name(hashPassword, "hashPassword");
async function verifyPassword(password, stored) {
  if (!stored) return false;
  const [saltHex, keyHex] = stored.split(":");
  if (!saltHex || !keyHex) return false;
  const salt = new Uint8Array(saltHex.match(/.{2}/g).map((b) => parseInt(b, 16)));
  const encoder = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    encoder.encode(password),
    { name: "PBKDF2" },
    false,
    ["deriveBits"]
  );
  const derivedBits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt, iterations: 1e5, hash: "SHA-256" },
    keyMaterial,
    256
  );
  const derivedHex = [...new Uint8Array(derivedBits)].map((b) => b.toString(16).padStart(2, "0")).join("");
  if (derivedHex.length !== keyHex.length) return false;
  let result = 0;
  for (let i = 0; i < derivedHex.length; i++) {
    result |= derivedHex.charCodeAt(i) ^ keyHex.charCodeAt(i);
  }
  return result === 0;
}
__name(verifyPassword, "verifyPassword");
function getAramexCredentials(env) {
  return {
    userName: env.ARAMEX_USER_NAME,
    password: env.ARAMEX_PASSWORD,
    version: env.ARAMEX_VERSION || "v1.0",
    accountNumber: env.ARAMEX_ACCOUNT_NUMBER,
    accountPin: env.ARAMEX_ACCOUNT_PIN,
    accountEntity: env.ARAMEX_ACCOUNT_ENTITY,
    accountCountryCode: env.ARAMEX_ACCOUNT_COUNTRY_CODE
  };
}
__name(getAramexCredentials, "getAramexCredentials");
function createSessionToken() {
  return [...crypto.getRandomValues(new Uint8Array(32))].map((b) => b.toString(16).padStart(2, "0")).join("");
}
__name(createSessionToken, "createSessionToken");
async function getSessionUser(request, env) {
  const authHeader = request.headers.get("Authorization");
  if (!authHeader?.startsWith("Bearer ")) return null;
  const token = authHeader.replace("Bearer ", "").trim();
  const userId = await env.SESSION_KV.get(`session:${token}`);
  if (!userId) return null;
  const db = createDb(env.DB);
  const row = await db.get("SELECT * FROM users WHERE id = ?", Number(userId));
  return row ? normalizeUser(row) : null;
}
__name(getSessionUser, "getSessionUser");
async function requireAdmin(request, env) {
  const user = await getSessionUser(request, env);
  if (!user) return { error: "Unauthorized", status: 401 };
  if (user.role !== "admin") return { error: "Forbidden", status: 403 };
  return { user };
}
__name(requireAdmin, "requireAdmin");
function normalizeProduct(row) {
  let images = [];
  try {
    images = row.images ? JSON.parse(row.images) : [];
  } catch {
    images = [];
  }
  if (!images.length && row.image) images = [row.image, row.image, row.image, row.image];
  return {
    ...row,
    isNew: Boolean(row.isNew),
    isBestseller: Boolean(row.isBestseller),
    isTrending: Boolean(row.isTrending),
    colors: JSON.parse(row.colors),
    sizes: JSON.parse(row.sizes),
    images
  };
}
__name(normalizeProduct, "normalizeProduct");
function normalizeReview(row) {
  return { ...row, verified: Boolean(row.verified) };
}
__name(normalizeReview, "normalizeReview");
function normalizeUser(row) {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    wishlist: JSON.parse(row.wishlist),
    notifyDeals: Boolean(row.notifyDeals),
    role: row.role || "customer"
  };
}
__name(normalizeUser, "normalizeUser");
function normalizeOrder(row) {
  return {
    ...row,
    items: JSON.parse(row.items),
    shippingMethod: row.shippingMethod || "standard",
    shippingMethodName: row.shippingMethodName || "Standard Shipping"
  };
}
__name(normalizeOrder, "normalizeOrder");
function normalizeDeal(row) {
  return { ...row, active: Boolean(row.active) };
}
__name(normalizeDeal, "normalizeDeal");
var SEED_PRODUCTS = [
  { id: 1, name: "Structured Linen Blazer", price: 485, image: "https://images.unsplash.com/photo-1629511565591-a1d494ad6c58?w=600&h=800&fit=crop&auto=format", category: "Blazers", gender: "Women", isNew: 1, isBestseller: 0, isTrending: 1, rating: 4.8, reviews: 127, colors: '["#111111","#D4C5B0","#8B7355"]', sizes: '["XS","S","M","L","XL"]', description: "A modern take on the classic blazer, crafted from premium European linen with a relaxed yet structured silhouette.", material: "100% European Linen", originalPrice: null },
  { id: 2, name: "Cashmere Ribbed Turtleneck", price: 320, image: "https://images.unsplash.com/photo-1613915617430-8ab0fd7c6baf?w=600&h=800&fit=crop&auto=format", category: "Knitwear", gender: "Women", isNew: 0, isBestseller: 1, isTrending: 0, rating: 4.9, reviews: 89, colors: '["#F5F3F0","#111111","#C4A882"]', sizes: '["XS","S","M","L","XL"]', description: "Luxuriously soft Grade-A Mongolian cashmere in a timeless ribbed construction.", material: "100% Grade-A Mongolian Cashmere", originalPrice: null },
  { id: 3, name: "Wide-Leg Wool Trousers", price: 275, image: "https://images.unsplash.com/photo-1659522761084-79196b64abe4?w=600&h=800&fit=crop&auto=format", category: "Trousers", gender: "Women", isNew: 0, isBestseller: 1, isTrending: 0, rating: 4.7, reviews: 54, colors: '["#111111","#6B6B6B","#D4C5B0"]', sizes: '["XS","S","M","L","XL"]', description: "Impeccably tailored wide-leg trousers in a premium Italian wool blend.", material: "72% Wool, 28% Polyester", originalPrice: 395 },
  { id: 4, name: "Silk Slip Midi Dress", price: 595, image: "https://images.unsplash.com/photo-1662532577856-e8ee8b138a8b?w=600&h=800&fit=crop&auto=format", category: "Dresses", gender: "Women", isNew: 1, isBestseller: 0, isTrending: 1, rating: 4.9, reviews: 203, colors: '["#8B0000","#111111","#F5F3F0"]', sizes: '["XS","S","M","L"]', description: "Fluid 100% mulberry silk charmeuse with an adjustable spaghetti-strap silhouette.", material: "100% Mulberry Silk", originalPrice: null },
  { id: 5, name: "Vegetable-Tanned Leather Tote", price: 445, image: "https://images.unsplash.com/photo-1589363463135-e811e08d8ace?w=600&h=800&fit=crop&auto=format", category: "Bags", gender: "Unisex", isNew: 1, isBestseller: 0, isTrending: 0, rating: 4.6, reviews: 312, colors: '["#D4C5B0","#111111","#8B7355"]', sizes: '["One Size"]', description: "Handcrafted from full-grain Italian vegetable-tanned leather that develops a rich patina over time.", material: "Full-Grain Italian Leather", originalPrice: null },
  { id: 6, name: "Leather Chelsea Boots", price: 720, image: "https://images.unsplash.com/photo-1479064555552-3ef4979f8908?w=600&h=800&fit=crop&auto=format", category: "Footwear", gender: "Unisex", isNew: 1, isBestseller: 0, isTrending: 1, rating: 4.8, reviews: 176, colors: '["#111111","#8B7355"]', sizes: '["36","37","38","39","40","41","42","43"]', description: "Handcrafted in Portugal from premium calfskin leather.", material: "Premium Calfskin Leather, Leather Sole", originalPrice: null },
  { id: 7, name: "Gold Minimalist Watch", price: 890, image: "https://images.unsplash.com/photo-1576053139778-7e32f2ae3cfd?w=600&h=800&fit=crop&auto=format", category: "Watches", gender: "Unisex", isNew: 0, isBestseller: 1, isTrending: 0, rating: 4.9, reviews: 98, colors: '["#D4AF37","#C0C0C0"]', sizes: '["36mm","40mm"]', description: "Swiss-movement automatic timepiece with a 36-hour power reserve.", material: "316L Stainless Steel, Sapphire Crystal", originalPrice: null },
  { id: 8, name: "Tortoise Frame Sunglasses", price: 195, image: "https://images.unsplash.com/photo-1537832816519-689ad163238b?w=600&h=800&fit=crop&auto=format", category: "Eyewear", gender: "Unisex", isNew: 0, isBestseller: 0, isTrending: 0, rating: 4.5, reviews: 67, colors: '["#8B6914","#111111"]', sizes: '["One Size"]', description: "Handcrafted Italian acetate frames with premium CR-39 polarized lenses.", material: "Italian Acetate, CR-39 Polarized Lenses", originalPrice: 265 }
];
var SEED_CATEGORIES = [
  { name: "Women", count: 284, image: "https://images.unsplash.com/photo-1659522761084-79196b64abe4?w=600&h=800&fit=crop&auto=format", alt: "Elegant woman in white dress" },
  { name: "Men", count: 196, image: "https://images.unsplash.com/photo-1603189343302-e603f7add05a?w=600&h=800&fit=crop&auto=format", alt: "Man in tailored black suit" },
  { name: "New Arrivals", count: 48, image: "https://images.unsplash.com/photo-1629511565591-a1d494ad6c58?w=600&h=800&fit=crop&auto=format", alt: "Fashion editorial woman in blazer" },
  { name: "Accessories", count: 127, image: "https://images.unsplash.com/photo-1537832816519-689ad163238b?w=600&h=800&fit=crop&auto=format", alt: "Luxury fashion accessories" },
  { name: "Footwear", count: 89, image: "https://images.unsplash.com/photo-1479064555552-3ef4979f8908?w=600&h=800&fit=crop&auto=format", alt: "Premium leather boots" },
  { name: "Collections", count: 12, image: "https://images.unsplash.com/photo-1662532577856-e8ee8b138a8b?w=600&h=800&fit=crop&auto=format", alt: "Fashion collection editorial" }
];
var SEED_REVIEWS = [
  { id: 1, name: "Isabelle M.", location: "Paris, France", rating: 5, date: "March 2026", text: "The Structured Linen Blazer is absolutely impeccable.", product: "Structured Linen Blazer", verified: 1, avatar: "IM" },
  { id: 2, name: "Camille A.", location: "New York, USA", rating: 5, date: "February 2026", text: "I was hesitant to spend this much on a turtleneck, but the cashmere quality is genuinely remarkable.", product: "Cashmere Ribbed Turtleneck", verified: 1, avatar: "CA" },
  { id: 3, name: "Marcus T.", location: "London, UK", rating: 5, date: "January 2026", text: "MU-Commerce has become my go-to for investment pieces.", product: "Vegetable-Tanned Leather Tote", verified: 1, avatar: "MT" }
];
var SEED_USERS = [
  { id: 1, name: "Jane Doe", email: "jane.doe@email.com", wishlist: "[1,4,8]", notifyDeals: 1, role: "customer", password: "password" }
];
var SEED_ORDERS = [
  { id: 1, orderNumber: "#MU-2847", userId: 1, status: "Delivered", total: 805, shipping: 0, shippingMethod: null, shippingMethodName: null, items: JSON.stringify([{ product: { id: 1, name: "Structured Linen Blazer", image: "https://images.unsplash.com/photo-1629511565591-a1d494ad6c58?w=600&h=800&fit=crop&auto=format", price: 485 }, quantity: 1 }, { product: { id: 2, name: "Cashmere Ribbed Turtleneck", image: "https://images.unsplash.com/photo-1613915617430-8ab0fd7c6baf?w=600&h=800&fit=crop&auto=format", price: 320 }, quantity: 1 }]), createdAt: "2026-03-12" },
  { id: 2, orderNumber: "#MU-2641", userId: 1, status: "Delivered", total: 595, shipping: 0, shippingMethod: null, shippingMethodName: null, items: JSON.stringify([{ product: { id: 4, name: "Silk Slip Midi Dress", image: "https://images.unsplash.com/photo-1662532577856-e8ee8b138a8b?w=600&h=800&fit=crop&auto=format", price: 595 }, quantity: 1 }]), createdAt: "2026-02-03" },
  { id: 3, orderNumber: "#MU-2390", userId: 1, status: "Delivered", total: 1360, shipping: 0, shippingMethod: null, shippingMethodName: null, items: JSON.stringify([{ product: { id: 6, name: "Leather Chelsea Boots", image: "https://images.unsplash.com/photo-1479064555552-3ef4979f8908?w=600&h=800&fit=crop&auto=format", price: 720 }, quantity: 1 }, { product: { id: 7, name: "Gold Minimalist Watch", image: "https://images.unsplash.com/photo-1576053139778-7e32f2ae3cfd?w=600&h=800&fit=crop&auto=format", price: 890 }, quantity: 1 }]), createdAt: "2026-01-18" }
];
var SEED_DEALS = [
  { id: 1, title: "Summer launch bonus", description: "Get 10% off selected new arrivals for a limited time.", active: 1, createdAt: "2026-06-01T08:00:00.000Z" }
];
async function seedDatabase(db, env) {
  const hasProducts = await db.get("SELECT COUNT(*) AS count FROM products");
  const hasUsers = await db.get("SELECT COUNT(*) AS count FROM users");
  if (!hasProducts || !hasProducts.count) {
    for (const p of SEED_PRODUCTS) {
      await db.run(
        "INSERT OR IGNORE INTO products (id,name,price,originalPrice,image,category,gender,isNew,isBestseller,isTrending,rating,reviews,colors,sizes,description,material) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
        p.id,
        p.name,
        p.price,
        p.originalPrice,
        p.image,
        p.category,
        p.gender,
        p.isNew,
        p.isBestseller,
        p.isTrending,
        p.rating,
        p.reviews,
        p.colors,
        p.sizes,
        p.description,
        p.material
      );
    }
    for (const c of SEED_CATEGORIES) {
      await db.run("INSERT OR IGNORE INTO categories (name,count,image,alt) VALUES (?,?,?,?)", c.name, c.count, c.image, c.alt);
    }
    for (const r of SEED_REVIEWS) {
      await db.run("INSERT OR IGNORE INTO reviews (id,name,location,rating,date,text,product,verified,avatar) VALUES (?,?,?,?,?,?,?,?,?)", r.id, r.name, r.location, r.rating, r.date, r.text, r.product, r.verified, r.avatar);
    }
  }
  if (!hasUsers || !hasUsers.count) {
    for (const u of SEED_USERS) {
      const hashedPw = await hashPassword(u.password);
      await db.run("INSERT OR IGNORE INTO users (id,name,email,wishlist,notifyDeals,password,role) VALUES (?,?,?,?,?,?,?)", u.id, u.name, u.email, u.wishlist, u.notifyDeals, hashedPw, u.role);
    }
    const adminEmail = env.ADMIN_EMAIL || "admin@mu-commerce.com";
    const adminPassword = env.ADMIN_PASSWORD || "admin123";
    const adminExists = await db.get("SELECT id FROM users WHERE role = ? LIMIT 1", "admin");
    if (!adminExists) {
      const hashedPw = await hashPassword(adminPassword);
      await db.run("INSERT INTO users (name,email,wishlist,notifyDeals,password,role) VALUES (?,?,?,?,?,?)", "Admin", adminEmail, "[]", 1, hashedPw, "admin");
    }
  }
  const hasOrders = await db.get("SELECT COUNT(*) AS count FROM orders");
  if (!hasOrders || !hasOrders.count) {
    for (const o of SEED_ORDERS) {
      await db.run("INSERT OR IGNORE INTO orders (id,orderNumber,userId,status,total,shipping,shippingMethod,shippingMethodName,items,createdAt) VALUES (?,?,?,?,?,?,?,?,?,?)", o.id, o.orderNumber, o.userId, o.status, o.total, o.shipping, o.shippingMethod, o.shippingMethodName, o.items, o.createdAt);
    }
  }
  const hasDeals = await db.get("SELECT COUNT(*) AS count FROM deals");
  if (!hasDeals || !hasDeals.count) {
    for (const d of SEED_DEALS) {
      await db.run("INSERT OR IGNORE INTO deals (id,title,description,active,createdAt) VALUES (?,?,?,?,?)", d.id, d.title, d.description, d.active, d.createdAt);
    }
  }
}
__name(seedDatabase, "seedDatabase");
var schemaReady = false;
async function ensureSchema(d1) {
  if (schemaReady) return;
  const createTables = [
    "CREATE TABLE IF NOT EXISTS products (id INTEGER PRIMARY KEY,name TEXT NOT NULL,price REAL NOT NULL,originalPrice REAL,image TEXT NOT NULL,category TEXT NOT NULL,gender TEXT NOT NULL,isNew INTEGER NOT NULL DEFAULT 0,isBestseller INTEGER NOT NULL DEFAULT 0,isTrending INTEGER NOT NULL DEFAULT 0,rating REAL NOT NULL,reviews INTEGER NOT NULL,colors TEXT NOT NULL,sizes TEXT NOT NULL,description TEXT NOT NULL,material TEXT NOT NULL)",
    "CREATE TABLE IF NOT EXISTS categories (name TEXT PRIMARY KEY,count INTEGER NOT NULL,image TEXT NOT NULL,alt TEXT NOT NULL)",
    "CREATE TABLE IF NOT EXISTS reviews (id INTEGER PRIMARY KEY,name TEXT NOT NULL,location TEXT NOT NULL,rating INTEGER NOT NULL,date TEXT NOT NULL,text TEXT NOT NULL,product TEXT NOT NULL,verified INTEGER NOT NULL,avatar TEXT NOT NULL)",
    `CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY,name TEXT NOT NULL,email TEXT NOT NULL UNIQUE,wishlist TEXT NOT NULL,notifyDeals INTEGER NOT NULL DEFAULT 1,password TEXT NOT NULL,role TEXT NOT NULL DEFAULT 'customer')`,
    "CREATE TABLE IF NOT EXISTS carts (id INTEGER PRIMARY KEY,userId INTEGER NOT NULL,items TEXT NOT NULL,updatedAt TEXT NOT NULL,UNIQUE(userId))",
    "CREATE TABLE IF NOT EXISTS orders (id INTEGER PRIMARY KEY,orderNumber TEXT NOT NULL,userId INTEGER NOT NULL,status TEXT NOT NULL,total REAL NOT NULL,shipping REAL NOT NULL,shippingMethod TEXT,shippingMethodName TEXT,items TEXT NOT NULL,createdAt TEXT NOT NULL)",
    "CREATE TABLE IF NOT EXISTS deals (id INTEGER PRIMARY KEY,title TEXT NOT NULL,description TEXT NOT NULL,active INTEGER NOT NULL DEFAULT 1,createdAt TEXT NOT NULL)",
    `CREATE TABLE IF NOT EXISTS shipments (id INTEGER PRIMARY KEY,orderId INTEGER NOT NULL,orderNumber TEXT NOT NULL,status TEXT NOT NULL DEFAULT 'pending',carrier TEXT NOT NULL,service TEXT NOT NULL,trackingNumber TEXT,labelUrl TEXT,estimatedDelivery TEXT,actualDelivery TEXT,weight REAL,createdAt TEXT NOT NULL,updatedAt TEXT NOT NULL,FOREIGN KEY(orderId) REFERENCES orders(id))`,
    `CREATE TABLE IF NOT EXISTS tracking_events (id INTEGER PRIMARY KEY,shipmentId INTEGER NOT NULL,timestamp TEXT NOT NULL,status TEXT NOT NULL,location TEXT,details TEXT,createdAt TEXT NOT NULL,FOREIGN KEY(shipmentId) REFERENCES shipments(id))`,
    `CREATE TABLE IF NOT EXISTS addresses (id INTEGER PRIMARY KEY,userId INTEGER NOT NULL,name TEXT NOT NULL,street1 TEXT NOT NULL,street2 TEXT,city TEXT NOT NULL,state TEXT NOT NULL,zip TEXT NOT NULL,country TEXT NOT NULL DEFAULT 'US',isDefault INTEGER NOT NULL DEFAULT 0,createdAt TEXT NOT NULL,FOREIGN KEY(userId) REFERENCES users(id))`,
    `CREATE TABLE IF NOT EXISTS returns (id INTEGER PRIMARY KEY,orderId INTEGER NOT NULL,userId INTEGER NOT NULL,reason TEXT NOT NULL,status TEXT NOT NULL DEFAULT 'pending',createdAt TEXT NOT NULL,FOREIGN KEY(orderId) REFERENCES orders(id),FOREIGN KEY(userId) REFERENCES users(id))`,
    "CREATE TABLE IF NOT EXISTS refunds (id INTEGER PRIMARY KEY,orderId INTEGER NOT NULL,amount REAL NOT NULL,status TEXT NOT NULL DEFAULT 'pending',createdAt TEXT NOT NULL,FOREIGN KEY(orderId) REFERENCES orders(id))",
    "CREATE TABLE IF NOT EXISTS audit_logs (id INTEGER PRIMARY KEY,action TEXT NOT NULL,userId INTEGER,target TEXT,changes TEXT,createdAt TEXT NOT NULL)",
    "CREATE TABLE IF NOT EXISTS coupons (id INTEGER PRIMARY KEY,code TEXT NOT NULL UNIQUE,type TEXT NOT NULL DEFAULT 'percentage',value REAL NOT NULL,minOrder REAL DEFAULT 0,maxUses INTEGER DEFAULT 0,usedCount INTEGER DEFAULT 0,expiresAt TEXT,active INTEGER NOT NULL DEFAULT 1,createdAt TEXT NOT NULL)",
    "CREATE TABLE IF NOT EXISTS notifications (id INTEGER PRIMARY KEY,type TEXT NOT NULL,title TEXT NOT NULL,message TEXT NOT NULL,read INTEGER NOT NULL DEFAULT 0,link TEXT,createdAt TEXT NOT NULL)",
    "CREATE TABLE IF NOT EXISTS store_settings (key TEXT PRIMARY KEY,value TEXT NOT NULL,updatedAt TEXT NOT NULL)"
  ];
  for (const sql of createTables) {
    try {
      await d1.exec(sql);
    } catch (e) {
      console.error("Schema:", e.message);
    }
  }
  try {
    await d1.exec("ALTER TABLE products ADD COLUMN stockQuantity INTEGER DEFAULT 50");
  } catch (e) {
  }
  try {
    await d1.exec("ALTER TABLE products ADD COLUMN sku TEXT DEFAULT ''");
  } catch (e) {
  }
  try {
    await d1.exec("ALTER TABLE products ADD COLUMN barcode TEXT DEFAULT ''");
  } catch (e) {
  }
  schemaReady = true;
}
__name(ensureSchema, "ensureSchema");
function corsHeaders(env) {
  return {
    "Access-Control-Allow-Origin": env.CORS_ORIGIN || "*",
    "Access-Control-Allow-Methods": "GET,POST,PUT,DELETE,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type,Authorization",
    "Access-Control-Max-Age": "86400"
  };
}
__name(corsHeaders, "corsHeaders");
function json(data, status = 200, env) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json", ...corsHeaders(env) }
  });
}
__name(json, "json");
async function readBody(request) {
  try {
    return await request.json();
  } catch {
    return {};
  }
}
__name(readBody, "readBody");
function calculateDateOffset(days) {
  const d = /* @__PURE__ */ new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split("T")[0];
}
__name(calculateDateOffset, "calculateDateOffset");
var DEFAULT_ORIGIN2 = {
  name: "MU Commerce",
  street1: "123 Main St",
  city: "New York",
  state: "NY",
  zip: "10001",
  country: "US"
};
function matchRoute(method, url, pattern, reqMethod) {
  if (method !== reqMethod && method !== "ANY") return null;
  const routeParts = pattern.split("/");
  const urlParts = url.split("/");
  if (routeParts.length !== urlParts.length) return null;
  const params = {};
  for (let i = 0; i < routeParts.length; i++) {
    if (routeParts[i].startsWith(":")) {
      params[routeParts[i].slice(1)] = urlParts[i];
    } else if (routeParts[i] !== urlParts[i]) {
      return null;
    }
  }
  return params;
}
__name(matchRoute, "matchRoute");
var server_default = {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname;
    const method = request.method;
    if (method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders(env) });
    }
    try {
      const db = createDb(env.DB);
      const initialized = await env.SESSION_KV.get("db:initialized");
      if (!initialized) {
        await ensureSchema(env.DB);
        await seedDatabase(db, env);
        await env.SESSION_KV.put("db:initialized", "true");
      }
      const stripe = new stripe_esm_worker_default(env.STRIPE_SECRET_KEY || "", { apiVersion: "2026-06-24.dahlia" });
      if (path === "/api/products" && method === "GET") {
        const filters = [];
        const params = [];
        const gender = url.searchParams.get("gender");
        const category = url.searchParams.get("category");
        if (gender) {
          filters.push("gender = ?");
          params.push(gender);
        }
        if (category) {
          filters.push("category = ?");
          params.push(category);
        }
        const where = filters.length ? ` WHERE ${filters.join(" AND ")}` : "";
        const rows = await db.all(`SELECT * FROM products${where} ORDER BY id`, ...params);
        return json(rows.map(normalizeProduct), 200, env);
      }
      {
        const m = matchRoute("GET", path, "/api/products/:id", method);
        if (m) {
          const row = await db.get("SELECT * FROM products WHERE id = ?", Number(m.id));
          if (!row) return json({ error: "Product not found" }, 404, env);
          return json(normalizeProduct(row), 200, env);
        }
      }
      if (path === "/api/products" && method === "POST") {
        const admin = await requireAdmin(request, env);
        if (admin.error) return json({ error: admin.error }, admin.status, env);
        const body = await readBody(request);
        const { name, price, originalPrice, image, category, gender, isNew, isBestseller, isTrending, rating, reviews, colors, sizes, description, material, images } = body;
        if (!name || !price || !image || !category || !gender) {
          return json({ error: "Name, price, image, category, and gender are required" }, 400, env);
        }
        const productImages = images && images.length ? JSON.stringify(images) : JSON.stringify([image, image, image, image]);
        const result = await db.run(
          `INSERT INTO products (name, price, originalPrice, image, category, gender, isNew, isBestseller, isTrending, rating, reviews, colors, sizes, description, material, images) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
          name,
          Number(price),
          originalPrice ? Number(originalPrice) : null,
          image,
          category,
          gender,
          isNew ? 1 : 0,
          isBestseller ? 1 : 0,
          isTrending ? 1 : 0,
          Number(rating) || 0,
          Number(reviews) || 0,
          JSON.stringify(colors || []),
          JSON.stringify(sizes || []),
          description || "",
          material || "",
          productImages
        );
        const created = await db.get("SELECT * FROM products WHERE id = ?", result.lastID);
        return json(normalizeProduct(created), 201, env);
      }
      {
        const m = matchRoute("PUT", path, "/api/products/:id", method);
        if (m) {
          const admin = await requireAdmin(request, env);
          if (admin.error) return json({ error: admin.error }, admin.status, env);
          const body = await readBody(request);
          const existing = await db.get("SELECT * FROM products WHERE id = ?", Number(m.id));
          if (!existing) return json({ error: "Product not found" }, 404, env);
          const { name, price, originalPrice, image, category, gender, isNew, isBestseller, isTrending, rating, reviews, colors, sizes, description, material, images } = body;
          const existingImages = existing.images ? JSON.parse(existing.images) : [existing.image, existing.image, existing.image, existing.image];
          const updatedImages = images && images.length ? JSON.stringify(images) : JSON.stringify(existingImages);
          await db.run(
            `UPDATE products SET name=?, price=?, originalPrice=?, image=?, category=?, gender=?, isNew=?, isBestseller=?, isTrending=?, rating=?, reviews=?, colors=?, sizes=?, description=?, material=?, images=? WHERE id=?`,
            name ?? existing.name,
            price ? Number(price) : existing.price,
            originalPrice !== void 0 ? originalPrice ? Number(originalPrice) : null : existing.originalPrice,
            image ?? existing.image,
            category ?? existing.category,
            gender ?? existing.gender,
            isNew !== void 0 ? isNew ? 1 : 0 : existing.isNew,
            isBestseller !== void 0 ? isBestseller ? 1 : 0 : existing.isBestseller,
            isTrending !== void 0 ? isTrending ? 1 : 0 : existing.isTrending,
            rating !== void 0 ? Number(rating) : existing.rating,
            reviews !== void 0 ? Number(reviews) : existing.reviews,
            colors ? JSON.stringify(colors) : existing.colors,
            sizes ? JSON.stringify(sizes) : existing.sizes,
            description ?? existing.description,
            material ?? existing.material,
            updatedImages,
            Number(m.id)
          );
          const updated = await db.get("SELECT * FROM products WHERE id = ?", Number(m.id));
          return json(normalizeProduct(updated), 200, env);
        }
      }
      {
        const m = matchRoute("DELETE", path, "/api/products/:id", method);
        if (m) {
          const admin = await requireAdmin(request, env);
          if (admin.error) return json({ error: admin.error }, admin.status, env);
          const existing = await db.get("SELECT * FROM products WHERE id = ?", Number(m.id));
          if (!existing) return json({ error: "Product not found" }, 404, env);
          await db.run("DELETE FROM products WHERE id = ?", Number(m.id));
          return json({ success: true, message: "Product deleted" }, 200, env);
        }
      }
      if (path === "/api/categories" && method === "GET") {
        const rows = await db.all("SELECT * FROM categories ORDER BY name");
        return json(rows, 200, env);
      }
      {
        const m = matchRoute("GET", path, "/api/products/:id/reviews", method);
        if (m) {
          const rows = await db.all("SELECT * FROM product_reviews WHERE productId = ? ORDER BY createdAt DESC", Number(m.id));
          return json(rows.map((r) => ({ ...r, verified: Boolean(r.verified) })), 200, env);
        }
      }
      {
        const m = matchRoute("POST", path, "/api/products/:id/reviews", method);
        if (m) {
          const body = await readBody(request);
          const { userName, rating, text } = body;
          if (!userName || !rating || !text) {
            return json({ error: "userName, rating, and text are required" }, 400, env);
          }
          let userId = null;
          let verified = 0;
          const sessionUser = await getSessionUser(request, env);
          if (sessionUser) {
            userId = sessionUser.id;
            verified = 1;
          }
          const result = await db.run(
            `INSERT INTO product_reviews (productId, userId, userName, rating, text, verified, createdAt) VALUES (?,?,?,?,?,?,?)`,
            Number(m.id),
            userId,
            userName,
            Number(rating),
            text,
            verified,
            (/* @__PURE__ */ new Date()).toISOString()
          );
          return json({ id: result.lastID, message: "Review submitted" }, 201, env);
        }
      }
      {
        const m = matchRoute("DELETE", path, "/api/admin/product-reviews/:id", method);
        if (m) {
          const admin = await requireAdmin(request, env);
          if (admin.error) return json({ error: admin.error }, admin.status, env);
          const existing = await db.get("SELECT * FROM product_reviews WHERE id = ?", Number(m.id));
          if (!existing) return json({ error: "Review not found" }, 404, env);
          await db.run("DELETE FROM product_reviews WHERE id = ?", Number(m.id));
          return json({ success: true, message: "Review deleted" }, 200, env);
        }
      }
      if (path === "/api/reviews" && method === "GET") {
        const rows = await db.all("SELECT * FROM reviews ORDER BY id");
        return json(rows.map(normalizeReview), 200, env);
      }
      if (path === "/api/deals" && method === "GET") {
        const rows = await db.all("SELECT * FROM deals WHERE active = 1 ORDER BY createdAt DESC");
        return json(rows.map(normalizeDeal), 200, env);
      }
      if ((path === "/product-api" || path === "/api/product-api") && method === "GET") {
        const rows = await db.all("SELECT * FROM products ORDER BY id");
        return json(rows.map(normalizeProduct), 200, env);
      }
      if ((path === "/shipping-methods" || path === "/api/shipping-methods") && method === "GET") {
        return json([
          { id: "standard", name: "Standard Shipping", price: 5.99, estimatedDays: "3-5 business days", description: "Standard ground shipping", freeThreshold: 100 },
          { id: "express", name: "Express Shipping", price: 12.99, estimatedDays: "1-2 business days", description: "Expedited shipping" },
          { id: "overnight", name: "Overnight Shipping", price: 24.99, estimatedDays: "Next business day", description: "Overnight delivery", available: true },
          { id: "priority", name: "Priority Shipping", price: 8.99, estimatedDays: "2-3 business days", description: "Priority mail with tracking", includesTracking: true }
        ], 200, env);
      }
      if (path === "/api/auth/register" && method === "POST") {
        const { name, email, password } = await readBody(request);
        if (!name || !email || !password) return json({ error: "Name, email, and password are required" }, 400, env);
        const existing = await db.get("SELECT * FROM users WHERE email = ?", email);
        if (existing) return json({ error: "Email already in use" }, 409, env);
        const hashedPw = await hashPassword(password);
        const result = await db.run("INSERT INTO users (name,email,wishlist,notifyDeals,password,role) VALUES (?,?,?,?,?,?)", name, email, "[]", 1, hashedPw, "customer");
        const newUser = await db.get("SELECT * FROM users WHERE id = ?", result.lastID);
        const token = createSessionToken();
        await env.SESSION_KV.put(`session:${token}`, String(newUser.id), { expirationTtl: 86400 * 30 });
        return json({ token, user: normalizeUser(newUser) }, 201, env);
      }
      if (path === "/api/auth/login" && method === "POST") {
        const { email, password } = await readBody(request);
        if (!email || !password) return json({ error: "Email and password are required" }, 400, env);
        const row = await db.get("SELECT * FROM users WHERE email = ?", email);
        if (!row || !await verifyPassword(password, row.password)) {
          return json({ error: "Invalid email or password" }, 401, env);
        }
        const token = createSessionToken();
        await env.SESSION_KV.put(`session:${token}`, String(row.id), { expirationTtl: 86400 * 30 });
        return json({ token, user: normalizeUser(row) }, 200, env);
      }
      if (path === "/api/auth/me" && method === "GET") {
        const user = await getSessionUser(request, env);
        if (!user) return json({ error: "Not authenticated" }, 401, env);
        return json(user, 200, env);
      }
      if (path === "/api/user" && method === "GET") {
        const user = await getSessionUser(request, env);
        if (!user) return json({ error: "Not authenticated" }, 401, env);
        return json(user, 200, env);
      }
      if (path === "/api/user/preferences" && method === "PUT") {
        const user = await getSessionUser(request, env);
        if (!user) return json({ error: "Not authenticated" }, 401, env);
        const { notifyDeals } = await readBody(request);
        if (typeof notifyDeals !== "boolean") return json({ error: "notifyDeals must be a boolean" }, 400, env);
        await db.run("UPDATE users SET notifyDeals = ? WHERE id = ?", notifyDeals ? 1 : 0, user.id);
        const row = await db.get("SELECT * FROM users WHERE id = ?", user.id);
        return json(normalizeUser(row), 200, env);
      }
      if (path === "/api/cart" && method === "GET") {
        const user = await getSessionUser(request, env);
        if (!user) return json({ error: "Not authenticated" }, 401, env);
        const row = await db.get("SELECT * FROM carts WHERE userId = ?", user.id);
        if (!row) {
          await db.run("INSERT INTO carts (userId,items,updatedAt) VALUES (?,?,?)", user.id, "[]", (/* @__PURE__ */ new Date()).toISOString());
          return json({ items: [] }, 200, env);
        }
        return json({ items: JSON.parse(row.items) }, 200, env);
      }
      if (path === "/api/cart" && method === "PUT") {
        const user = await getSessionUser(request, env);
        if (!user) return json({ error: "Not authenticated" }, 401, env);
        const { items } = await readBody(request);
        if (!Array.isArray(items)) return json({ error: "Items must be an array" }, 400, env);
        for (const item of items) {
          if (!item.product || !item.quantity || !item.size || !item.color) {
            return json({ error: "Invalid cart item structure" }, 400, env);
          }
        }
        const now = (/* @__PURE__ */ new Date()).toISOString();
        await db.run("INSERT OR REPLACE INTO carts (userId,items,updatedAt) VALUES (?,?,?)", user.id, JSON.stringify(items), now);
        return json({ success: true, updatedAt: now }, 200, env);
      }
      if (path === "/api/wishlist" && method === "GET") {
        const user = await getSessionUser(request, env);
        if (!user) return json({ error: "Not authenticated" }, 401, env);
        const row = await db.get("SELECT wishlist FROM users WHERE id = ?", user.id);
        if (!row) return json({ error: "User not found" }, 404, env);
        return json({ wishlist: JSON.parse(row.wishlist) }, 200, env);
      }
      if (path === "/api/wishlist" && method === "PUT") {
        const user = await getSessionUser(request, env);
        if (!user) return json({ error: "Not authenticated" }, 401, env);
        const { wishlist } = await readBody(request);
        if (!Array.isArray(wishlist)) return json({ error: "Wishlist must be an array" }, 400, env);
        for (const item of wishlist) {
          if (typeof item !== "number") return json({ error: "Wishlist must contain only product IDs" }, 400, env);
        }
        await db.run("UPDATE users SET wishlist = ? WHERE id = ?", JSON.stringify(wishlist), user.id);
        return json({ success: true, wishlist }, 200, env);
      }
      if (path === "/api/orders" && method === "GET") {
        const user = await getSessionUser(request, env);
        if (!user) return json({ error: "Not authenticated" }, 401, env);
        const rows = await db.all("SELECT * FROM orders WHERE userId = ? ORDER BY createdAt DESC", user.id);
        return json(rows.map(normalizeOrder), 200, env);
      }
      {
        const m = matchRoute("GET", path, "/api/order/:id/status", method);
        if (m) {
          const order = await db.get("SELECT * FROM orders WHERE id = ?", m.id);
          if (!order) return json({ error: "Order not found" }, 404, env);
          return json({
            id: order.id,
            orderNumber: order.orderNumber,
            status: order.status,
            shippingMethod: order.shippingMethod,
            shippingMethodName: order.shippingMethodName,
            total: order.total,
            shipping: order.shipping,
            createdAt: order.createdAt
          }, 200, env);
        }
      }
      if (path === "/api/checkout" && method === "POST") {
        const { items, shippingMethodId, shippingAddress, shippingRate } = await readBody(request);
        if (!Array.isArray(items) || items.length === 0) return json({ error: "Cart is empty" }, 400, env);
        if (!shippingMethodId) return json({ error: "Shipping method is required" }, 400, env);
        if (!shippingAddress || !shippingAddress.country) return json({ error: "Shipping address is required" }, 400, env);
        if (!env.STRIPE_SECRET_KEY || env.STRIPE_SECRET_KEY.trim() === "") {
          return json({ error: "Stripe is not configured." }, 500, env);
        }
        const user = await getSessionUser(request, env);
        if (!user) return json({ error: "Not authenticated" }, 401, env);
        const cartTotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
        const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
        let shippingCost = 0;
        let shippingMethodName = "";
        let estimatedDelivery = null;
        let shippoRateId = null;
        let carrierName = null;
        if (shippingRate && shippingRate.amount) {
          shippingCost = shippingRate.amount;
          shippingMethodName = shippingRate.service ? `${shippingRate.provider || shippingRate.carrier} ${shippingRate.service}` : shippingMethodId;
          estimatedDelivery = shippingRate.estimatedDelivery || shippingRate.estimated_delivery_date || null;
          shippoRateId = shippingRate.shippoRateId || shippingRate.id || null;
          carrierName = shippingRate.provider || shippingRate.carrier || null;
        } else {
          switch (shippingMethodId) {
            case "standard":
              shippingCost = cartTotal >= 100 ? 0 : cartTotal >= 50 ? 3.99 : 5.99;
              shippingMethodName = "Standard Shipping (3-5 business days)";
              estimatedDelivery = calculateDateOffset(5);
              break;
            case "express":
              shippingCost = shippingAddress.country !== "US" ? 24.99 : 12.99;
              if (itemCount > 5) shippingCost += 5;
              shippingMethodName = "Express Shipping (1-2 business days)";
              estimatedDelivery = calculateDateOffset(2);
              break;
            case "overnight":
              shippingCost = shippingAddress.postalCode && shippingAddress.postalCode.startsWith("9") ? 19.99 : 24.99;
              shippingMethodName = "Overnight Shipping (Next business day)";
              estimatedDelivery = calculateDateOffset(1);
              break;
            case "priority":
              shippingCost = 8.99;
              shippingMethodName = "Priority Shipping (2-3 business days)";
              estimatedDelivery = calculateDateOffset(3);
              break;
            default:
              return json({ error: "Invalid shipping method" }, 400, env);
          }
        }
        const totalWithShipping = cartTotal + shippingCost;
        const orderNumber = `MU-${Date.now()}-${Math.floor(Math.random() * 1e3)}`;
        const orderResult = await db.run(
          "INSERT INTO orders (orderNumber,userId,status,total,shipping,shippingMethod,shippingMethodName,items,createdAt) VALUES (?,?,?,?,?,?,?,?,?)",
          orderNumber,
          user.id,
          "pending",
          totalWithShipping,
          shippingCost,
          shippingMethodId,
          shippingMethodName,
          JSON.stringify(items),
          (/* @__PURE__ */ new Date()).toISOString()
        );
        const orderId = orderResult.lastID;
        if (shippoRateId && env.SHIPPO_API_KEY) {
          try {
            const shipment = await createShipment({
              orderId,
              orderNumber,
              toAddress: {
                name: shippingAddress.name || "Customer",
                street1: shippingAddress.street || shippingAddress.street1 || "",
                city: shippingAddress.city,
                state: shippingAddress.state,
                zip: shippingAddress.postalCode || shippingAddress.zip,
                country: shippingAddress.country || "US"
              },
              fromAddress: DEFAULT_ORIGIN2,
              carrier: carrierName,
              service: shippingMethodName,
              weight: 32,
              rateId: shippoRateId
            }, env.SHIPPO_API_KEY);
            if (shipment) {
              await db.run(
                "INSERT INTO shipments (orderId,orderNumber,status,carrier,service,trackingNumber,labelUrl,estimatedDelivery,weight,createdAt,updatedAt) VALUES (?,?,?,?,?,?,?,?,?,?,?)",
                orderId,
                orderNumber,
                shipment.status || "pending",
                shipment.carrier || carrierName || "Unknown",
                shipment.service || shippingMethodName,
                shipment.trackingNumber || null,
                shipment.labelUrl || null,
                shipment.estimatedDelivery || estimatedDelivery || null,
                shipment.weight || null,
                (/* @__PURE__ */ new Date()).toISOString(),
                (/* @__PURE__ */ new Date()).toISOString()
              );
            }
          } catch (shipErr) {
            console.error("Shippo shipment creation failed:", shipErr);
          }
        }
        const line_items = items.map((item) => ({
          price_data: {
            currency: "usd",
            product_data: { name: item.product.name, images: [item.product.image] },
            unit_amount: Math.round(item.product.price * 100)
          },
          quantity: item.quantity
        }));
        if (shippingCost > 0) {
          line_items.push({
            price_data: {
              currency: "usd",
              product_data: { name: shippingMethodName },
              unit_amount: Math.round(shippingCost * 100)
            },
            quantity: 1
          });
        }
        try {
          const session = await stripe.checkout.sessions.create({
            payment_method_types: ["card"],
            line_items,
            mode: "payment",
            success_url: `${url.origin}/?success=1&orderId=${orderId}`,
            cancel_url: `${url.origin}/?canceled=1&orderId=${orderId}`,
            metadata: { orderId: String(orderId), orderNumber, shippingMethod: shippingMethodId, shippingMethodName, userId: String(user.id), estimatedDelivery: estimatedDelivery || "" }
          });
          await db.run("UPDATE orders SET status = ? WHERE id = ?", "processing", orderId);
          return json({
            url: session.url,
            orderId,
            orderNumber,
            shipping: { method: shippingMethodId, name: shippingMethodName, cost: shippingCost, estimatedDelivery, carrier: carrierName, shippoRateId },
            totals: { subtotal: cartTotal, shipping: shippingCost, total: totalWithShipping }
          }, 200, env);
        } catch (error) {
          let errorMessage = "Unable to create checkout session";
          if (error.type === "StripeAuthenticationError") errorMessage = "Stripe authentication failed.";
          else if (error.message) errorMessage = `Payment error: ${error.message}`;
          return json({ error: errorMessage }, 500, env);
        }
      }
      if (path === "/api/shipping/rates" && method === "POST") {
        try {
          const { cartItems, toZip = "10001", toCity = "New York", toState = "NY", toCountry = "US", weight = 32, street1 } = await readBody(request);
          if (!toZip || !toCountry) return json({ error: "Destination ZIP and country are required" }, 400, env);
          const shippoKey = env.SHIPPO_API_KEY || null;
          const aramexCreds = getAramexCredentials(env);
          const result = await getShippingRates({ cartItems, toZip, toCountry, toCity, toState, weight, street1 }, shippoKey, aramexCreds);
          const rates = result.rates || result;
          return json({ rates, source: shippoKey ? "shippo" : "fallback", error: result.error || null }, 200, env);
        } catch (error) {
          return json({ error: error.message || "Failed to fetch shipping rates" }, 500, env);
        }
      }
      if (path === "/api/shipping/rates/shippo" && method === "POST") {
        try {
          const { cartItems, toZip, toCity, toState, toCountry, weight, street1 } = await readBody(request);
          const shippoKey = env.SHIPPO_API_KEY || null;
          const aramexCreds = getAramexCredentials(env);
          const result = await getShippoRates({ cartItems, toZip, toCountry, toCity, toState, weight, street1 }, shippoKey, aramexCreds);
          const rates = result.rates || result;
          return json({ rates, source: shippoKey ? "shippo" : "fallback", error: result.error || null }, 200, env);
        } catch (error) {
          return json({ error: error.message || "Failed to fetch Shippo rates" }, 500, env);
        }
      }
      if (path === "/api/shipping/validate-address" && method === "POST") {
        try {
          const { address } = await readBody(request);
          if (!address || !address.zip || !address.country) return json({ error: "Address, ZIP, and country are required" }, 400, env);
          const result = await validateAddress(address);
          return json(result, 200, env);
        } catch (error) {
          return json({ error: error.message || "Failed to validate address" }, 500, env);
        }
      }
      if (path === "/api/shipping/calculate" && method === "POST") {
        try {
          const { cartItems, country, postalCode } = await readBody(request);
          if (!Array.isArray(cartItems) || !country) return json({ error: "Cart items and country are required" }, 400, env);
          const cartTotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
          const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
          const shippingMethods = [];
          let standardPrice = cartTotal >= 100 ? 0 : cartTotal >= 50 ? 3.99 : 5.99;
          shippingMethods.push({ id: "standard", name: "Standard Shipping", price: standardPrice, estimatedDays: "3-5 business days", description: "Standard ground shipping", freeThreshold: 100, isFree: cartTotal >= 100 });
          let expressPrice = country !== "US" ? 24.99 : 12.99;
          if (itemCount > 5) expressPrice += 5;
          shippingMethods.push({ id: "express", name: "Express Shipping", price: expressPrice, estimatedDays: "1-2 business days", description: "Expedited shipping", international: country !== "US" });
          if (country === "US") {
            let overnightPrice = postalCode && postalCode.startsWith("9") ? 19.99 : 24.99;
            shippingMethods.push({ id: "overnight", name: "Overnight Shipping", price: overnightPrice, estimatedDays: "Next business day", description: "Overnight delivery", available: true });
          }
          shippingMethods.push({ id: "priority", name: "Priority Shipping", price: 8.99, estimatedDays: "2-3 business days", description: "Priority mail with tracking", includesTracking: true });
          return json({ shippingMethods, cartTotal, itemCount, country, calculatedAt: (/* @__PURE__ */ new Date()).toISOString() }, 200, env);
        } catch (error) {
          return json({ error: "Unable to calculate shipping" }, 500, env);
        }
      }
      if (path === "/api/shipping/create-label" && method === "POST") {
        try {
          const user = await getSessionUser(request, env);
          if (!user) return json({ error: "Not authenticated" }, 401, env);
          const { orderId, carrier, service, toAddress, weight, rateId } = await readBody(request);
          if (!orderId) return json({ error: "Order ID is required" }, 400, env);
          const order = await db.get("SELECT * FROM orders WHERE id = ?", orderId);
          if (!order) return json({ error: "Order not found" }, 404, env);
          const shippoKey = env.SHIPPO_API_KEY || null;
          const shipment = await createShipment({
            orderId,
            orderNumber: order.orderNumber,
            toAddress: toAddress || {
              name: "Customer",
              street1: "456 Customer Ave",
              city: "New York",
              state: "NY",
              zip: "10001",
              country: "US"
            },
            fromAddress: DEFAULT_ORIGIN2,
            carrier: carrier || "USPS",
            service: service || "Standard",
            weight: weight || 32,
            rateId: rateId || null
          }, shippoKey);
          const estimatedDelivery = shipment.estimatedDelivery || calculateDateOffset(3);
          await db.run(
            "INSERT INTO shipments (orderId,orderNumber,status,carrier,service,trackingNumber,labelUrl,estimatedDelivery,weight,createdAt,updatedAt) VALUES (?,?,?,?,?,?,?,?,?,?,?)",
            orderId,
            order.orderNumber,
            shipment.status || "pending",
            shipment.carrier || carrier || "Unknown",
            shipment.service || service || "Standard",
            shipment.trackingNumber || null,
            shipment.labelUrl || null,
            estimatedDelivery,
            weight || null,
            (/* @__PURE__ */ new Date()).toISOString(),
            (/* @__PURE__ */ new Date()).toISOString()
          );
          await db.run("UPDATE orders SET status = ? WHERE id = ?", "shipped", orderId);
          return json({
            ...shipment,
            estimatedDelivery,
            message: "Label created and order marked as shipped"
          }, 200, env);
        } catch (error) {
          return json({ error: error.message || "Failed to create shipment" }, 500, env);
        }
      }
      {
        const m = matchRoute("GET", path, "/api/shipping/track/:trackingNumber", method);
        if (m) {
          try {
            const carrier = url.searchParams.get("carrier");
            if (!m.trackingNumber || !carrier) return json({ error: "Tracking number and carrier are required" }, 400, env);
            const shippoKey = env.SHIPPO_API_KEY || null;
            const aramexCreds = getAramexCredentials(env);
            const tracking = await trackShipment(m.trackingNumber, carrier, shippoKey, aramexCreds);
            const shipment = await db.get(
              "SELECT * FROM shipments WHERE trackingNumber = ?",
              m.trackingNumber
            );
            if (shipment && tracking.status !== "unknown") {
              await db.run(
                "UPDATE shipments SET status = ?, updatedAt = ? WHERE id = ?",
                tracking.status,
                (/* @__PURE__ */ new Date()).toISOString(),
                shipment.id
              );
              if (tracking.status === "delivered") {
                await db.run("UPDATE orders SET status = ? WHERE id = ?", "delivered", shipment.orderId);
              }
              if (tracking.events && tracking.events.length > 0) {
                for (const evt of tracking.events) {
                  const existingEvent = await db.get(
                    "SELECT id FROM tracking_events WHERE shipmentId = ? AND timestamp = ?",
                    shipment.id,
                    evt.timestamp
                  );
                  if (!existingEvent) {
                    await db.run(
                      "INSERT INTO tracking_events (shipmentId, timestamp, status, location, details, createdAt) VALUES (?,?,?,?,?,?)",
                      shipment.id,
                      evt.timestamp,
                      evt.status,
                      evt.location,
                      evt.details,
                      (/* @__PURE__ */ new Date()).toISOString()
                    );
                  }
                }
              }
            }
            return json(tracking, 200, env);
          } catch (error) {
            return json({ error: error.message || "Failed to track shipment" }, 500, env);
          }
        }
      }
      {
        const m = matchRoute("GET", path, "/api/orders/:orderId/shipment", method);
        if (m) {
          try {
            const user = await getSessionUser(request, env);
            if (!user) return json({ error: "Not authenticated" }, 401, env);
            const shipment = await db.get(
              "SELECT s.*, o.orderNumber FROM shipments s JOIN orders o ON s.orderId = o.id WHERE s.orderId = ? AND o.userId = ?",
              m.orderId,
              user.id
            );
            if (!shipment) return json({ error: "Shipment not found" }, 404, env);
            const events = await db.all("SELECT * FROM tracking_events WHERE shipmentId = ? ORDER BY timestamp DESC", shipment.id);
            return json({ ...shipment, events }, 200, env);
          } catch (error) {
            return json({ error: error.message || "Failed to fetch shipment" }, 500, env);
          }
        }
      }
      if (path === "/api/addresses" && method === "GET") {
        const user = await getSessionUser(request, env);
        if (!user) return json({ error: "Not authenticated" }, 401, env);
        const addresses = await db.all("SELECT * FROM addresses WHERE userId = ? ORDER BY isDefault DESC, createdAt DESC", user.id);
        return json(addresses.map((a) => ({ ...a, isDefault: Boolean(a.isDefault) })), 200, env);
      }
      if (path === "/api/addresses" && method === "POST") {
        const user = await getSessionUser(request, env);
        if (!user) return json({ error: "Not authenticated" }, 401, env);
        const { name, street1, street2, city, state, zip, country = "US", isDefault = false } = await readBody(request);
        if (!name || !street1 || !city || !state || !zip) return json({ error: "Missing required address fields" }, 400, env);
        if (isDefault) await db.run("UPDATE addresses SET isDefault = 0 WHERE userId = ?", user.id);
        const result = await db.run(
          "INSERT INTO addresses (userId,name,street1,street2,city,state,zip,country,isDefault,createdAt) VALUES (?,?,?,?,?,?,?,?,?,?)",
          user.id,
          name,
          street1,
          street2 || null,
          city,
          state,
          zip,
          country,
          isDefault ? 1 : 0,
          (/* @__PURE__ */ new Date()).toISOString()
        );
        return json({ id: result.lastID, userId: user.id, name, street1, street2, city, state, zip, country, isDefault }, 201, env);
      }
      {
        const m = matchRoute("DELETE", path, "/api/addresses/:addressId", method);
        if (m) {
          const user = await getSessionUser(request, env);
          if (!user) return json({ error: "Not authenticated" }, 401, env);
          const address = await db.get("SELECT * FROM addresses WHERE id = ? AND userId = ?", m.addressId, user.id);
          if (!address) return json({ error: "Address not found" }, 404, env);
          await db.run("DELETE FROM addresses WHERE id = ?", m.addressId);
          return json({ success: true }, 200, env);
        }
      }
      if (path === "/api/admin/dashboard" && method === "GET") {
        const admin = await requireAdmin(request, env);
        if (admin.error) return json({ error: admin.error }, admin.status, env);
        const [metrics, recentOrders, statusBreakdown, revenue, shipping] = await Promise.all([
          getDashboardMetrics(db),
          getRecentOrders(db, 5),
          getOrderStatusBreakdown(db),
          getRevenueMetrics(db),
          getShippingMetrics(db)
        ]);
        const ordersWithShipments = await Promise.all(
          recentOrders.map(async (order) => {
            const shipment = await db.get(
              "SELECT * FROM shipments WHERE orderId = ? ORDER BY createdAt DESC LIMIT 1",
              order.id
            );
            const trackingEvents = shipment ? await db.all(
              "SELECT * FROM tracking_events WHERE shipmentId = ? ORDER BY timestamp DESC LIMIT 5",
              shipment.id
            ) : [];
            return { ...order, shipment: shipment || null, trackingEvents };
          })
        );
        return json({ metrics: metrics.metrics, recentOrders: ordersWithShipments, orderStatus: statusBreakdown, revenue, shipping, timestamp: (/* @__PURE__ */ new Date()).toISOString() }, 200, env);
      }
      if (path === "/api/admin/orders" && method === "GET") {
        const admin = await requireAdmin(request, env);
        if (admin.error) return json({ error: admin.error }, admin.status, env);
        const orders = await db.all("SELECT * FROM orders ORDER BY createdAt DESC LIMIT 50");
        const ordersWithShipments = await Promise.all(
          orders.map(async (order) => {
            const shipment = await db.get(
              "SELECT * FROM shipments WHERE orderId = ? ORDER BY createdAt DESC LIMIT 1",
              order.id
            );
            const user = await db.get("SELECT email, name FROM users WHERE id = ?", order.userId);
            return {
              ...order,
              items: JSON.parse(order.items),
              userEmail: user?.email || "Guest",
              userName: user?.name || "Guest",
              shipment: shipment || null
            };
          })
        );
        return json(ordersWithShipments, 200, env);
      }
      if (path === "/api/admin/products/performance" && method === "GET") {
        const admin = await requireAdmin(request, env);
        if (admin.error) return json({ error: admin.error }, admin.status, env);
        return json(await getProductPerformance(db), 200, env);
      }
      if (path === "/api/admin/sales/trends" && method === "GET") {
        const admin = await requireAdmin(request, env);
        if (admin.error) return json({ error: admin.error }, admin.status, env);
        return json(await getSalesTrends(db), 200, env);
      }
      if (path === "/api/admin/customers/metrics" && method === "GET") {
        const admin = await requireAdmin(request, env);
        if (admin.error) return json({ error: admin.error }, admin.status, env);
        return json(await getCustomerMetrics(db), 200, env);
      }
      if (path === "/api/admin/revenue" && method === "GET") {
        const admin = await requireAdmin(request, env);
        if (admin.error) return json({ error: admin.error }, admin.status, env);
        return json(await getRevenueMetrics(db), 200, env);
      }
      if (path === "/api/admin/shipping" && method === "GET") {
        const admin = await requireAdmin(request, env);
        if (admin.error) return json({ error: admin.error }, admin.status, env);
        return json(await getShippingMetrics(db), 200, env);
      }
      if (path === "/api/admin/users" && method === "GET") {
        const admin = await requireAdmin(request, env);
        if (admin.error) return json({ error: admin.error }, admin.status, env);
        const users = await db.all("SELECT id, name, email, role FROM users ORDER BY id DESC");
        return json(users, 200, env);
      }
      {
        const m = matchRoute("GET", path, "/api/admin/orders/:orderId/fulfill", method);
        if (m) {
          const admin = await requireAdmin(request, env);
          if (admin.error) return json({ error: admin.error }, admin.status, env);
          const order = await db.get("SELECT * FROM orders WHERE id = ?", m.orderId);
          if (!order) return json({ error: "Order not found" }, 404, env);
          const shipment = await db.get("SELECT * FROM shipments WHERE orderId = ? ORDER BY createdAt DESC LIMIT 1", m.orderId);
          const trackingEvents = shipment ? await db.all("SELECT * FROM tracking_events WHERE shipmentId = ? ORDER BY timestamp DESC", shipment.id) : [];
          return json({
            id: order.id,
            orderNumber: order.orderNumber,
            status: order.status,
            items: JSON.parse(order.items),
            total: order.total,
            shipping: order.shipping,
            shippingMethod: order.shippingMethod,
            shippingMethodName: order.shippingMethodName,
            createdAt: order.createdAt,
            shipment: shipment || null,
            trackingEvents
          }, 200, env);
        }
      }
      {
        const m = matchRoute("POST", path, "/api/admin/orders/:orderId/update-status", method);
        if (m) {
          const admin = await requireAdmin(request, env);
          if (admin.error) return json({ error: admin.error }, admin.status, env);
          const { status } = await readBody(request);
          const validStatuses = ["pending", "processing", "shipped", "delivered", "cancelled"];
          if (!validStatuses.includes(status)) return json({ error: "Invalid status" }, 400, env);
          await db.run("UPDATE orders SET status = ? WHERE id = ?", status, m.orderId);
          if (status === "delivered") {
            await db.run(
              "UPDATE shipments SET status = ?, actualDelivery = ?, updatedAt = ? WHERE orderId = ?",
              "delivered",
              (/* @__PURE__ */ new Date()).toISOString(),
              (/* @__PURE__ */ new Date()).toISOString(),
              m.orderId
            );
          }
          const order = await db.get("SELECT * FROM orders WHERE id = ?", m.orderId);
          return json({ success: true, order: { id: order.id, orderNumber: order.orderNumber, status: order.status } }, 200, env);
        }
      }
      if (path === "/api/admin/orders/ship" && method === "POST") {
        const admin = await requireAdmin(request, env);
        if (admin.error) return json({ error: admin.error }, admin.status, env);
        const { orderId, carrier, service, rateId } = await readBody(request);
        if (!orderId) return json({ error: "Order ID is required" }, 400, env);
        const order = await db.get("SELECT * FROM orders WHERE id = ?", orderId);
        if (!order) return json({ error: "Order not found" }, 404, env);
        const shippoKey = env.SHIPPO_API_KEY || null;
        const shipment = await createShipment({
          orderId,
          orderNumber: order.orderNumber,
          toAddress: {
            name: "Customer",
            street1: "456 Customer Ave",
            city: "New York",
            state: "NY",
            zip: "10001",
            country: "US"
          },
          fromAddress: DEFAULT_ORIGIN2,
          carrier: carrier || "USPS",
          service: service || "Standard",
          weight: 32,
          rateId: rateId || null
        }, shippoKey);
        const estimatedDelivery = shipment.estimatedDelivery || calculateDateOffset(3);
        await db.run(
          "INSERT INTO shipments (orderId,orderNumber,status,carrier,service,trackingNumber,labelUrl,estimatedDelivery,weight,createdAt,updatedAt) VALUES (?,?,?,?,?,?,?,?,?,?,?)",
          orderId,
          order.orderNumber,
          shipment.status || "pending",
          shipment.carrier || carrier || "Unknown",
          shipment.service || service || "Standard",
          shipment.trackingNumber || null,
          shipment.labelUrl || null,
          estimatedDelivery,
          null,
          (/* @__PURE__ */ new Date()).toISOString(),
          (/* @__PURE__ */ new Date()).toISOString()
        );
        await db.run("UPDATE orders SET status = ? WHERE id = ?", "shipped", orderId);
        return json({
          success: true,
          message: "Order shipped successfully",
          shipment: {
            carrier: shipment.carrier || carrier,
            service: shipment.service || service,
            trackingNumber: shipment.trackingNumber,
            estimatedDelivery,
            labelUrl: shipment.labelUrl
          }
        }, 200, env);
      }
      if (path === "/api/admin/shipping/track" && method === "POST") {
        const admin = await requireAdmin(request, env);
        if (admin.error) return json({ error: admin.error }, admin.status, env);
        const { trackingNumber, carrier } = await readBody(request);
        if (!trackingNumber || !carrier) return json({ error: "Tracking number and carrier are required" }, 400, env);
        const shippoKey = env.SHIPPO_API_KEY || null;
        const aramexCreds = getAramexCredentials(env);
        const tracking = await trackShipment(trackingNumber, carrier, shippoKey, aramexCreds);
        return json(tracking, 200, env);
      }
      if (path === "/api/admin/shipping/rates" && method === "POST") {
        const admin = await requireAdmin(request, env);
        if (admin.error) return json({ error: admin.error }, admin.status, env);
        const { toZip, toCity, toState, toCountry, weight, street1, items } = await readBody(request);
        const shippoKey = env.SHIPPO_API_KEY || null;
        const aramexCreds = getAramexCredentials(env);
        const result = await getShippingRates({
          cartItems: items || [],
          toZip: toZip || "10001",
          toCity: toCity || "New York",
          toState: toState || "NY",
          toCountry: toCountry || "US",
          weight: weight || 32,
          street1
        }, shippoKey, aramexCreds);
        const rates = result.rates || result;
        return json({ rates, source: shippoKey ? "shippo" : "fallback", error: result.error || null }, 200, env);
      }
      if (path === "/api/user/orders" && method === "GET") {
        const user = await getSessionUser(request, env);
        if (!user) return json({ error: "Not authenticated" }, 401, env);
        return json(await getUserOrders(db, user.id), 200, env);
      }
      {
        const m = matchRoute("GET", path, "/api/user/orders/:orderId", method);
        if (m) {
          const user = await getSessionUser(request, env);
          if (!user) return json({ error: "Not authenticated" }, 401, env);
          const order = await getOrderWithTracking(db, m.orderId, user.id);
          if (!order) return json({ error: "Order not found" }, 404, env);
          return json(order, 200, env);
        }
      }
      {
        const m = matchRoute("GET", path, "/api/user/orders/:orderId/tracking", method);
        if (m) {
          const user = await getSessionUser(request, env);
          if (!user) return json({ error: "Not authenticated" }, 401, env);
          const order = await db.get("SELECT id FROM orders WHERE id = ? AND userId = ?", m.orderId, user.id);
          if (!order) return json({ error: "Order not found" }, 404, env);
          return json(await getTrackingTimeline(db, m.orderId), 200, env);
        }
      }
      {
        const m = matchRoute("GET", path, "/api/user/orders/:orderId/return-eligibility", method);
        if (m) {
          const user = await getSessionUser(request, env);
          if (!user) return json({ error: "Not authenticated" }, 401, env);
          return json(await checkReturnEligibility(db, m.orderId, user.id), 200, env);
        }
      }
      if (path === "/api/user/stats" && method === "GET") {
        const user = await getSessionUser(request, env);
        if (!user) return json({ error: "Not authenticated" }, 401, env);
        return json(await getUserOrderStats(db, user.id), 200, env);
      }
      if (path === "/api/user/recently-shipped" && method === "GET") {
        const user = await getSessionUser(request, env);
        if (!user) return json({ error: "Not authenticated" }, 401, env);
        return json(await getRecentlyShippedOrders(db, user.id), 200, env);
      }
      if (path === "/api/user/activity" && method === "GET") {
        const user = await getSessionUser(request, env);
        if (!user) return json({ error: "Not authenticated" }, 401, env);
        return json(await getUserActivityTimeline(db, user.id), 200, env);
      }
      if (path === "/api/user/wishlist-items" && method === "GET") {
        const user = await getSessionUser(request, env);
        if (!user) return json({ error: "Not authenticated" }, 401, env);
        return json(await getUserWishlist(db, user.id), 200, env);
      }
      if (path === "/api/webhook/stripe" && method === "POST") {
        const sig = request.headers.get("stripe-signature");
        const body = await request.text();
        let event;
        try {
          event = stripe.webhooks.constructEvent(body, sig, env.STRIPE_WEBHOOK_SECRET || "whsec_test_secret");
        } catch (err) {
          return new Response(`Webhook Error: ${err.message}`, { status: 400 });
        }
        if (event.type === "checkout.session.completed") {
          const session = event.data.object;
          try {
            await db.run("UPDATE orders SET status = ? WHERE id = ?", "paid", session.metadata.orderId);
          } catch (error) {
            console.error("Error processing webhook:", error);
          }
        }
        return json({ received: true }, 200, env);
      }
      if (path === "/api/admin/reviews" && method === "GET") {
        const admin = await requireAdmin(request, env);
        if (admin.error) return json({ error: admin.error }, admin.status, env);
        const reviews = await db.all("SELECT * FROM reviews ORDER BY date DESC");
        return json({ reviews }, 200, env);
      }
      if (path === "/api/admin/reviews" && method === "POST") {
        const admin = await requireAdmin(request, env);
        if (admin.error) return json({ error: admin.error }, admin.status, env);
        const body = await readBody(request);
        const { name, location, rating, text, product, verified, avatar } = body;
        if (!name || !text || !product) return json({ error: "Name, text, and product are required" }, 400, env);
        const result = await db.run(
          "INSERT INTO reviews (name, location, rating, date, text, product, verified, avatar) VALUES (?,?,?,?,?,?,?,?)",
          name,
          location || "",
          rating || 5,
          (/* @__PURE__ */ new Date()).toISOString(),
          text,
          product,
          verified ? 1 : 0,
          avatar || ""
        );
        return json({ id: result.lastID, message: "Review created" }, 201, env);
      }
      {
        const m = matchRoute("DELETE", path, "/api/admin/reviews/:id", method);
        if (m) {
          const admin = await requireAdmin(request, env);
          if (admin.error) return json({ error: admin.error }, admin.status, env);
          await db.run("DELETE FROM reviews WHERE id = ?", m.id);
          return json({ message: "Review deleted" }, 200, env);
        }
      }
      {
        const m = matchRoute("PUT", path, "/api/admin/reviews/:id", method);
        if (m) {
          const admin = await requireAdmin(request, env);
          if (admin.error) return json({ error: admin.error }, admin.status, env);
          const body = await readBody(request);
          const { name, location, rating, text, product, verified, avatar } = body;
          const verifiedVal = verified !== void 0 ? verified ? 1 : 0 : null;
          await db.run(
            "UPDATE reviews SET name=COALESCE(?,name), location=COALESCE(?,location), rating=COALESCE(?,rating), text=COALESCE(?,text), product=COALESCE(?,product), verified=COALESCE(?,verified), avatar=COALESCE(?,avatar) WHERE id=?",
            name || null,
            location || null,
            rating || null,
            text || null,
            product || null,
            verifiedVal,
            avatar || null,
            m.id
          );
          return json({ message: "Review updated" }, 200, env);
        }
      }
      if (path === "/api/admin/returns" && method === "GET") {
        const admin = await requireAdmin(request, env);
        if (admin.error) return json({ error: admin.error }, admin.status, env);
        const returns = await db.all(`
          SELECT r.*, o.orderNumber, u.email as userEmail, u.name as userName
          FROM returns r
          LEFT JOIN orders o ON r.orderId = o.id
          LEFT JOIN users u ON r.userId = u.id
          ORDER BY r.createdAt DESC
        `);
        return json({ returns }, 200, env);
      }
      {
        const m = matchRoute("POST", path, "/api/admin/returns/:id/status", method);
        if (m) {
          const admin = await requireAdmin(request, env);
          if (admin.error) return json({ error: admin.error }, admin.status, env);
          const { status } = await readBody(request);
          if (!["approved", "rejected", "completed"].includes(status)) return json({ error: "Invalid status" }, 400, env);
          await db.run("UPDATE returns SET status = ? WHERE id = ?", status, m.id);
          return json({ message: "Return status updated" }, 200, env);
        }
      }
      if (path === "/api/admin/refunds" && method === "GET") {
        const admin = await requireAdmin(request, env);
        if (admin.error) return json({ error: admin.error }, admin.status, env);
        const refunds = await db.all(`
          SELECT rf.*, o.orderNumber, o.total as orderTotal
          FROM refunds rf
          LEFT JOIN orders o ON rf.orderId = o.id
          ORDER BY rf.createdAt DESC
        `);
        return json({ refunds }, 200, env);
      }
      if (path === "/api/admin/refunds" && method === "POST") {
        const admin = await requireAdmin(request, env);
        if (admin.error) return json({ error: admin.error }, admin.status, env);
        const { orderId, amount } = await readBody(request);
        if (!orderId || !amount) return json({ error: "Order ID and amount are required" }, 400, env);
        const order = await db.get("SELECT * FROM orders WHERE id = ?", orderId);
        if (!order) return json({ error: "Order not found" }, 404, env);
        const result = await db.run("INSERT INTO refunds (orderId, amount, status, createdAt) VALUES (?,?,?,?)", orderId, amount, "pending", (/* @__PURE__ */ new Date()).toISOString());
        await db.run("INSERT INTO audit_logs (action, userId, target, changes, createdAt) VALUES (?,?,?,?,?)", "refund_created", admin.user.id, `order:${orderId}`, JSON.stringify({ amount }), (/* @__PURE__ */ new Date()).toISOString());
        return json({ id: result.lastID, message: "Refund request created" }, 201, env);
      }
      {
        const m = matchRoute("POST", path, "/api/admin/refunds/:id/status", method);
        if (m) {
          const admin = await requireAdmin(request, env);
          if (admin.error) return json({ error: admin.error }, admin.status, env);
          const { status } = await readBody(request);
          if (!["approved", "rejected", "completed"].includes(status)) return json({ error: "Invalid status" }, 400, env);
          await db.run("UPDATE refunds SET status = ? WHERE id = ?", status, m.id);
          if (status === "completed") {
            const refund = await db.get("SELECT * FROM refunds WHERE id = ?", m.id);
            if (refund) await db.run("UPDATE orders SET status = ? WHERE id = ?", "refunded", refund.orderId);
          }
          return json({ message: "Refund status updated" }, 200, env);
        }
      }
      if (path === "/api/admin/coupons" && method === "GET") {
        const admin = await requireAdmin(request, env);
        if (admin.error) return json({ error: admin.error }, admin.status, env);
        const coupons = await db.all("SELECT * FROM coupons ORDER BY createdAt DESC");
        return json({ coupons }, 200, env);
      }
      if (path === "/api/admin/coupons" && method === "POST") {
        const admin = await requireAdmin(request, env);
        if (admin.error) return json({ error: admin.error }, admin.status, env);
        const { code, type, value, minOrder, maxUses, expiresAt } = await readBody(request);
        if (!code || !value) return json({ error: "Code and value are required" }, 400, env);
        const existing = await db.get("SELECT id FROM coupons WHERE code = ?", code.toUpperCase());
        if (existing) return json({ error: "Coupon code already exists" }, 409, env);
        const result = await db.run(
          "INSERT INTO coupons (code, type, value, minOrder, maxUses, expiresAt, createdAt) VALUES (?,?,?,?,?,?,?)",
          code.toUpperCase(),
          type || "percentage",
          value,
          minOrder || 0,
          maxUses || 0,
          expiresAt || null,
          (/* @__PURE__ */ new Date()).toISOString()
        );
        await db.run("INSERT INTO audit_logs (action, userId, target, changes, createdAt) VALUES (?,?,?,?,?)", "coupon_created", admin.user.id, `coupon:${result.lastID}`, JSON.stringify({ code: code.toUpperCase(), type, value }), (/* @__PURE__ */ new Date()).toISOString());
        return json({ id: result.lastID, message: "Coupon created" }, 201, env);
      }
      {
        const m = matchRoute("DELETE", path, "/api/admin/coupons/:id", method);
        if (m) {
          const admin = await requireAdmin(request, env);
          if (admin.error) return json({ error: admin.error }, admin.status, env);
          await db.run("DELETE FROM coupons WHERE id = ?", m.id);
          return json({ message: "Coupon deleted" }, 200, env);
        }
      }
      {
        const m = matchRoute("PUT", path, "/api/admin/coupons/:id", method);
        if (m) {
          const admin = await requireAdmin(request, env);
          if (admin.error) return json({ error: admin.error }, admin.status, env);
          const body = await readBody(request);
          const { code, type, value, minOrder, maxUses, expiresAt, active } = body;
          await db.run(
            "UPDATE coupons SET code=COALESCE(?,code), type=COALESCE(?,type), value=COALESCE(?,value), minOrder=COALESCE(?,minOrder), maxUses=COALESCE(?,maxUses), expiresAt=COALESCE(?,expiresAt), active=COALESCE(?,active) WHERE id=?",
            code,
            type,
            value,
            minOrder,
            maxUses,
            expiresAt,
            active !== void 0 ? active ? 1 : 0 : null,
            m.id
          );
          return json({ message: "Coupon updated" }, 200, env);
        }
      }
      if (path === "/api/coupons/validate" && method === "POST") {
        const { code, subtotal } = await readBody(request);
        if (!code) return json({ error: "Coupon code is required" }, 400, env);
        const coupon = await db.get("SELECT * FROM coupons WHERE code = ? AND active = 1", code.toUpperCase());
        if (!coupon) return json({ valid: false, error: "Invalid coupon code" }, 200, env);
        if (coupon.expiresAt && new Date(coupon.expiresAt) < /* @__PURE__ */ new Date()) return json({ valid: false, error: "Coupon has expired" }, 200, env);
        if (coupon.maxUses > 0 && coupon.usedCount >= coupon.maxUses) return json({ valid: false, error: "Coupon usage limit reached" }, 200, env);
        if (coupon.minOrder > 0 && subtotal < coupon.minOrder) return json({ valid: false, error: `Minimum order $${coupon.minOrder} required` }, 200, env);
        let discount = coupon.type === "percentage" ? subtotal * coupon.value / 100 : coupon.value;
        return json({ valid: true, coupon: { code: coupon.code, type: coupon.type, value: coupon.value, discount } }, 200, env);
      }
      if (path === "/api/admin/inventory" && method === "GET") {
        const admin = await requireAdmin(request, env);
        if (admin.error) return json({ error: admin.error }, admin.status, env);
        const products = await db.all("SELECT id, name, category, gender, price, stockQuantity, sku, barcode FROM products ORDER BY name");
        const totalProducts = products.length;
        const totalStock = products.reduce((s, p) => s + (p.stockQuantity || 0), 0);
        const lowStock = products.filter((p) => (p.stockQuantity || 0) <= 5 && (p.stockQuantity || 0) > 0);
        const outOfStock = products.filter((p) => (p.stockQuantity || 0) === 0);
        return json({ products, totalProducts, totalStock, lowStockCount: lowStock.length, outOfStockCount: outOfStock.length, lowStock, outOfStock }, 200, env);
      }
      {
        const m = matchRoute("PUT", path, "/api/admin/inventory/:id", method);
        if (m) {
          const admin = await requireAdmin(request, env);
          if (admin.error) return json({ error: admin.error }, admin.status, env);
          const { stockQuantity, sku, barcode } = await readBody(request);
          const product = await db.get("SELECT * FROM products WHERE id = ?", m.id);
          if (!product) return json({ error: "Product not found" }, 404, env);
          if (stockQuantity !== void 0) {
            await db.run("UPDATE products SET stockQuantity = ? WHERE id = ?", stockQuantity, m.id);
            await db.run("INSERT INTO audit_logs (action, userId, target, changes, createdAt) VALUES (?,?,?,?,?)", "inventory_updated", admin.user.id, `product:${m.id}`, JSON.stringify({ from: product.stockQuantity, to: stockQuantity }), (/* @__PURE__ */ new Date()).toISOString());
          }
          if (sku !== void 0) await db.run("UPDATE products SET sku = ? WHERE id = ?", sku, m.id);
          if (barcode !== void 0) await db.run("UPDATE products SET barcode = ? WHERE id = ?", barcode, m.id);
          return json({ message: "Inventory updated" }, 200, env);
        }
      }
      if (path === "/api/admin/audit-logs" && method === "GET") {
        const admin = await requireAdmin(request, env);
        if (admin.error) return json({ error: admin.error }, admin.status, env);
        const url2 = new URL(request.url);
        const limit = parseInt(url2.searchParams.get("limit") || "100");
        const logs = await db.all("SELECT * FROM audit_logs ORDER BY createdAt DESC LIMIT ?", limit);
        return json({ logs }, 200, env);
      }
      if (path === "/api/admin/notifications" && method === "GET") {
        const admin = await requireAdmin(request, env);
        if (admin.error) return json({ error: admin.error }, admin.status, env);
        const notifications = await db.all("SELECT * FROM notifications ORDER BY createdAt DESC LIMIT 50");
        const unread = await db.all("SELECT COUNT(*) as count FROM notifications WHERE read = 0");
        return json({ notifications, unreadCount: unread[0]?.count || 0 }, 200, env);
      }
      if (path === "/api/admin/notifications/read" && method === "POST") {
        const admin = await requireAdmin(request, env);
        if (admin.error) return json({ error: admin.error }, admin.status, env);
        const { ids } = await readBody(request);
        if (ids && ids.length > 0) {
          const placeholders = ids.map(() => "?").join(",");
          await db.run(`UPDATE notifications SET read = 1 WHERE id IN (${placeholders})`, ...ids);
        } else {
          await db.run("UPDATE notifications SET read = 1");
        }
        return json({ message: "Notifications marked as read" }, 200, env);
      }
      if (path === "/api/admin/settings" && method === "GET") {
        const admin = await requireAdmin(request, env);
        if (admin.error) return json({ error: admin.error }, admin.status, env);
        const rows = await db.all("SELECT * FROM store_settings");
        const settings = {};
        for (const row of rows) settings[row.key] = row.value;
        return json({ settings }, 200, env);
      }
      if (path === "/api/admin/settings" && method === "PUT") {
        const admin = await requireAdmin(request, env);
        if (admin.error) return json({ error: admin.error }, admin.status, env);
        const body = await readBody(request);
        const now = (/* @__PURE__ */ new Date()).toISOString();
        for (const [key, value] of Object.entries(body)) {
          const existing = await db.get("SELECT key FROM store_settings WHERE key = ?", key);
          if (existing) {
            await db.run("UPDATE store_settings SET value = ?, updatedAt = ? WHERE key = ?", String(value), now, key);
          } else {
            await db.run("INSERT INTO store_settings (key, value, updatedAt) VALUES (?,?,?)", key, String(value), now);
          }
        }
        return json({ message: "Settings updated" }, 200, env);
      }
      if (path === "/" || path === "") {
        return json({
          name: "MU-Commerce API",
          version: "1.0.0",
          status: "running",
          endpoints: [
            "/api/products",
            "/api/categories",
            "/api/deals",
            "/api/reviews",
            "/api/auth/login",
            "/api/auth/register",
            "/api/auth/me",
            "/api/cart",
            "/api/orders",
            "/api/addresses",
            "/api/user/stats",
            "/api/user/wishlist-items",
            "/api/shipping/rates",
            "/api/checkout/create-session",
            "/api/admin/dashboard",
            "/api/admin/users"
          ],
          frontend: "https://mu-commerce-frontend.pages.dev"
        }, 200, env);
      }
      if (path.startsWith("/api/")) {
        return json({ error: "Not found" }, 404, env);
      }
      return json({ error: "Not found" }, 404, env);
    } catch (error) {
      console.error("Worker error:", error);
      return json({ error: "Internal server error" }, 500, env);
    }
  }
};

// node_modules/wrangler/templates/middleware/middleware-ensure-req-body-drained.ts
init_modules_watch_stub();
var drainBody = /* @__PURE__ */ __name(async (request, env, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env);
  } finally {
    try {
      if (request.body !== null && !request.bodyUsed) {
        const reader = request.body.getReader();
        while (!(await reader.read()).done) {
        }
      }
    } catch (e) {
      console.error("Failed to drain the unused request body.", e);
    }
  }
}, "drainBody");
var middleware_ensure_req_body_drained_default = drainBody;

// node_modules/wrangler/templates/middleware/middleware-miniflare3-json-error.ts
init_modules_watch_stub();
function reduceError(e) {
  return {
    name: e?.name,
    message: e?.message ?? String(e),
    stack: e?.stack,
    cause: e?.cause === void 0 ? void 0 : reduceError(e.cause)
  };
}
__name(reduceError, "reduceError");
var jsonError = /* @__PURE__ */ __name(async (request, env, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env);
  } catch (e) {
    const error = reduceError(e);
    return Response.json(error, {
      status: 500,
      headers: { "MF-Experimental-Error-Stack": "true" }
    });
  }
}, "jsonError");
var middleware_miniflare3_json_error_default = jsonError;

// .wrangler/tmp/bundle-7Swc3N/middleware-insertion-facade.js
var __INTERNAL_WRANGLER_MIDDLEWARE__ = [
  middleware_ensure_req_body_drained_default,
  middleware_miniflare3_json_error_default
];
var middleware_insertion_facade_default = server_default;

// node_modules/wrangler/templates/middleware/common.ts
init_modules_watch_stub();
var __facade_middleware__ = [];
function __facade_register__(...args) {
  __facade_middleware__.push(...args.flat());
}
__name(__facade_register__, "__facade_register__");
function __facade_invokeChain__(request, env, ctx, dispatch, middlewareChain) {
  const [head, ...tail] = middlewareChain;
  const middlewareCtx = {
    dispatch,
    next(newRequest, newEnv) {
      return __facade_invokeChain__(newRequest, newEnv, ctx, dispatch, tail);
    }
  };
  return head(request, env, ctx, middlewareCtx);
}
__name(__facade_invokeChain__, "__facade_invokeChain__");
function __facade_invoke__(request, env, ctx, dispatch, finalMiddleware) {
  return __facade_invokeChain__(request, env, ctx, dispatch, [
    ...__facade_middleware__,
    finalMiddleware
  ]);
}
__name(__facade_invoke__, "__facade_invoke__");

// .wrangler/tmp/bundle-7Swc3N/middleware-loader.entry.ts
var __Facade_ScheduledController__ = class ___Facade_ScheduledController__ {
  constructor(scheduledTime, cron, noRetry) {
    this.scheduledTime = scheduledTime;
    this.cron = cron;
    this.#noRetry = noRetry;
  }
  scheduledTime;
  cron;
  static {
    __name(this, "__Facade_ScheduledController__");
  }
  #noRetry;
  noRetry() {
    if (!(this instanceof ___Facade_ScheduledController__)) {
      throw new TypeError("Illegal invocation");
    }
    this.#noRetry();
  }
};
function wrapExportedHandler(worker) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return worker;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  const fetchDispatcher = /* @__PURE__ */ __name(function(request, env, ctx) {
    if (worker.fetch === void 0) {
      throw new Error("Handler does not export a fetch() function.");
    }
    return worker.fetch(request, env, ctx);
  }, "fetchDispatcher");
  return {
    ...worker,
    fetch(request, env, ctx) {
      const dispatcher = /* @__PURE__ */ __name(function(type, init) {
        if (type === "scheduled" && worker.scheduled !== void 0) {
          const controller = new __Facade_ScheduledController__(
            Date.now(),
            init.cron ?? "",
            () => {
            }
          );
          return worker.scheduled(controller, env, ctx);
        }
      }, "dispatcher");
      return __facade_invoke__(request, env, ctx, dispatcher, fetchDispatcher);
    }
  };
}
__name(wrapExportedHandler, "wrapExportedHandler");
function wrapWorkerEntrypoint(klass) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return klass;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  return class extends klass {
    #fetchDispatcher = /* @__PURE__ */ __name((request, env, ctx) => {
      this.env = env;
      this.ctx = ctx;
      if (super.fetch === void 0) {
        throw new Error("Entrypoint class does not define a fetch() function.");
      }
      return super.fetch(request);
    }, "#fetchDispatcher");
    #dispatcher = /* @__PURE__ */ __name((type, init) => {
      if (type === "scheduled" && super.scheduled !== void 0) {
        const controller = new __Facade_ScheduledController__(
          Date.now(),
          init.cron ?? "",
          () => {
          }
        );
        return super.scheduled(controller);
      }
    }, "#dispatcher");
    fetch(request) {
      return __facade_invoke__(
        request,
        this.env,
        this.ctx,
        this.#dispatcher,
        this.#fetchDispatcher
      );
    }
  };
}
__name(wrapWorkerEntrypoint, "wrapWorkerEntrypoint");
var WRAPPED_ENTRY;
if (typeof middleware_insertion_facade_default === "object") {
  WRAPPED_ENTRY = wrapExportedHandler(middleware_insertion_facade_default);
} else if (typeof middleware_insertion_facade_default === "function") {
  WRAPPED_ENTRY = wrapWorkerEntrypoint(middleware_insertion_facade_default);
}
var middleware_loader_entry_default = WRAPPED_ENTRY;
export {
  __INTERNAL_WRANGLER_MIDDLEWARE__,
  middleware_loader_entry_default as default
};
//# sourceMappingURL=server.js.map
