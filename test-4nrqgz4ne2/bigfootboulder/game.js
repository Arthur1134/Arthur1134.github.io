/* Bigfoot Boulder Toss v0.1.0 - Made by Retrogamingdad (Arthur McConnell). Includes Matter.js (MIT License, (c) Liam Brummitt). */
(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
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

  // node_modules/matter-js/build/matter.js
  var require_matter = __commonJS({
    "node_modules/matter-js/build/matter.js"(exports, module) {
      /*!
       * matter-js 0.20.0 by @liabru
       * http://brm.io/matter-js/
       * License MIT
       * 
       * The MIT License (MIT)
       * 
       * Copyright (c) Liam Brummitt and contributors.
       * 
       * Permission is hereby granted, free of charge, to any person obtaining a copy
       * of this software and associated documentation files (the "Software"), to deal
       * in the Software without restriction, including without limitation the rights
       * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
       * copies of the Software, and to permit persons to whom the Software is
       * furnished to do so, subject to the following conditions:
       * 
       * The above copyright notice and this permission notice shall be included in
       * all copies or substantial portions of the Software.
       * 
       * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
       * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
       * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
       * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
       * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
       * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
       * THE SOFTWARE.
       */
      (function webpackUniversalModuleDefinition(root, factory) {
        if (typeof exports === "object" && typeof module === "object")
          module.exports = factory();
        else if (typeof define === "function" && define.amd)
          define("Matter", [], factory);
        else if (typeof exports === "object")
          exports["Matter"] = factory();
        else
          root["Matter"] = factory();
      })(exports, function() {
        return (
          /******/
          (function(modules) {
            var installedModules = {};
            function __webpack_require__(moduleId) {
              if (installedModules[moduleId]) {
                return installedModules[moduleId].exports;
              }
              var module2 = installedModules[moduleId] = {
                /******/
                i: moduleId,
                /******/
                l: false,
                /******/
                exports: {}
                /******/
              };
              modules[moduleId].call(module2.exports, module2, module2.exports, __webpack_require__);
              module2.l = true;
              return module2.exports;
            }
            __webpack_require__.m = modules;
            __webpack_require__.c = installedModules;
            __webpack_require__.d = function(exports2, name, getter) {
              if (!__webpack_require__.o(exports2, name)) {
                Object.defineProperty(exports2, name, { enumerable: true, get: getter });
              }
            };
            __webpack_require__.r = function(exports2) {
              if (typeof Symbol !== "undefined" && Symbol.toStringTag) {
                Object.defineProperty(exports2, Symbol.toStringTag, { value: "Module" });
              }
              Object.defineProperty(exports2, "__esModule", { value: true });
            };
            __webpack_require__.t = function(value, mode) {
              if (mode & 1) value = __webpack_require__(value);
              if (mode & 8) return value;
              if (mode & 4 && typeof value === "object" && value && value.__esModule) return value;
              var ns = /* @__PURE__ */ Object.create(null);
              __webpack_require__.r(ns);
              Object.defineProperty(ns, "default", { enumerable: true, value });
              if (mode & 2 && typeof value != "string") for (var key in value) __webpack_require__.d(ns, key, function(key2) {
                return value[key2];
              }.bind(null, key));
              return ns;
            };
            __webpack_require__.n = function(module2) {
              var getter = module2 && module2.__esModule ? (
                /******/
                function getDefault() {
                  return module2["default"];
                }
              ) : (
                /******/
                function getModuleExports() {
                  return module2;
                }
              );
              __webpack_require__.d(getter, "a", getter);
              return getter;
            };
            __webpack_require__.o = function(object, property) {
              return Object.prototype.hasOwnProperty.call(object, property);
            };
            __webpack_require__.p = "";
            return __webpack_require__(__webpack_require__.s = 20);
          })([
            /* 0 */
            /***/
            (function(module2, exports2) {
              var Common2 = {};
              module2.exports = Common2;
              (function() {
                Common2._baseDelta = 1e3 / 60;
                Common2._nextId = 0;
                Common2._seed = 0;
                Common2._nowStartTime = +/* @__PURE__ */ new Date();
                Common2._warnedOnce = {};
                Common2._decomp = null;
                Common2.extend = function(obj, deep) {
                  var argsStart, args, deepClone;
                  if (typeof deep === "boolean") {
                    argsStart = 2;
                    deepClone = deep;
                  } else {
                    argsStart = 1;
                    deepClone = true;
                  }
                  for (var i = argsStart; i < arguments.length; i++) {
                    var source = arguments[i];
                    if (source) {
                      for (var prop in source) {
                        if (deepClone && source[prop] && source[prop].constructor === Object) {
                          if (!obj[prop] || obj[prop].constructor === Object) {
                            obj[prop] = obj[prop] || {};
                            Common2.extend(obj[prop], deepClone, source[prop]);
                          } else {
                            obj[prop] = source[prop];
                          }
                        } else {
                          obj[prop] = source[prop];
                        }
                      }
                    }
                  }
                  return obj;
                };
                Common2.clone = function(obj, deep) {
                  return Common2.extend({}, deep, obj);
                };
                Common2.keys = function(obj) {
                  if (Object.keys)
                    return Object.keys(obj);
                  var keys = [];
                  for (var key in obj)
                    keys.push(key);
                  return keys;
                };
                Common2.values = function(obj) {
                  var values = [];
                  if (Object.keys) {
                    var keys = Object.keys(obj);
                    for (var i = 0; i < keys.length; i++) {
                      values.push(obj[keys[i]]);
                    }
                    return values;
                  }
                  for (var key in obj)
                    values.push(obj[key]);
                  return values;
                };
                Common2.get = function(obj, path, begin, end) {
                  path = path.split(".").slice(begin, end);
                  for (var i = 0; i < path.length; i += 1) {
                    obj = obj[path[i]];
                  }
                  return obj;
                };
                Common2.set = function(obj, path, val, begin, end) {
                  var parts = path.split(".").slice(begin, end);
                  Common2.get(obj, path, 0, -1)[parts[parts.length - 1]] = val;
                  return val;
                };
                Common2.shuffle = function(array) {
                  for (var i = array.length - 1; i > 0; i--) {
                    var j = Math.floor(Common2.random() * (i + 1));
                    var temp = array[i];
                    array[i] = array[j];
                    array[j] = temp;
                  }
                  return array;
                };
                Common2.choose = function(choices) {
                  return choices[Math.floor(Common2.random() * choices.length)];
                };
                Common2.isElement = function(obj) {
                  if (typeof HTMLElement !== "undefined") {
                    return obj instanceof HTMLElement;
                  }
                  return !!(obj && obj.nodeType && obj.nodeName);
                };
                Common2.isArray = function(obj) {
                  return Object.prototype.toString.call(obj) === "[object Array]";
                };
                Common2.isFunction = function(obj) {
                  return typeof obj === "function";
                };
                Common2.isPlainObject = function(obj) {
                  return typeof obj === "object" && obj.constructor === Object;
                };
                Common2.isString = function(obj) {
                  return toString.call(obj) === "[object String]";
                };
                Common2.clamp = function(value, min, max) {
                  if (value < min)
                    return min;
                  if (value > max)
                    return max;
                  return value;
                };
                Common2.sign = function(value) {
                  return value < 0 ? -1 : 1;
                };
                Common2.now = function() {
                  if (typeof window !== "undefined" && window.performance) {
                    if (window.performance.now) {
                      return window.performance.now();
                    } else if (window.performance.webkitNow) {
                      return window.performance.webkitNow();
                    }
                  }
                  if (Date.now) {
                    return Date.now();
                  }
                  return /* @__PURE__ */ new Date() - Common2._nowStartTime;
                };
                Common2.random = function(min, max) {
                  min = typeof min !== "undefined" ? min : 0;
                  max = typeof max !== "undefined" ? max : 1;
                  return min + _seededRandom() * (max - min);
                };
                var _seededRandom = function() {
                  Common2._seed = (Common2._seed * 9301 + 49297) % 233280;
                  return Common2._seed / 233280;
                };
                Common2.colorToNumber = function(colorString) {
                  colorString = colorString.replace("#", "");
                  if (colorString.length == 3) {
                    colorString = colorString.charAt(0) + colorString.charAt(0) + colorString.charAt(1) + colorString.charAt(1) + colorString.charAt(2) + colorString.charAt(2);
                  }
                  return parseInt(colorString, 16);
                };
                Common2.logLevel = 1;
                Common2.log = function() {
                  if (console && Common2.logLevel > 0 && Common2.logLevel <= 3) {
                    console.log.apply(console, ["matter-js:"].concat(Array.prototype.slice.call(arguments)));
                  }
                };
                Common2.info = function() {
                  if (console && Common2.logLevel > 0 && Common2.logLevel <= 2) {
                    console.info.apply(console, ["matter-js:"].concat(Array.prototype.slice.call(arguments)));
                  }
                };
                Common2.warn = function() {
                  if (console && Common2.logLevel > 0 && Common2.logLevel <= 3) {
                    console.warn.apply(console, ["matter-js:"].concat(Array.prototype.slice.call(arguments)));
                  }
                };
                Common2.warnOnce = function() {
                  var message = Array.prototype.slice.call(arguments).join(" ");
                  if (!Common2._warnedOnce[message]) {
                    Common2.warn(message);
                    Common2._warnedOnce[message] = true;
                  }
                };
                Common2.deprecated = function(obj, prop, warning) {
                  obj[prop] = Common2.chain(function() {
                    Common2.warnOnce("\u{1F505} deprecated \u{1F505}", warning);
                  }, obj[prop]);
                };
                Common2.nextId = function() {
                  return Common2._nextId++;
                };
                Common2.indexOf = function(haystack, needle) {
                  if (haystack.indexOf)
                    return haystack.indexOf(needle);
                  for (var i = 0; i < haystack.length; i++) {
                    if (haystack[i] === needle)
                      return i;
                  }
                  return -1;
                };
                Common2.map = function(list, func) {
                  if (list.map) {
                    return list.map(func);
                  }
                  var mapped = [];
                  for (var i = 0; i < list.length; i += 1) {
                    mapped.push(func(list[i]));
                  }
                  return mapped;
                };
                Common2.topologicalSort = function(graph) {
                  var result = [], visited = [], temp = [];
                  for (var node in graph) {
                    if (!visited[node] && !temp[node]) {
                      Common2._topologicalSort(node, visited, temp, graph, result);
                    }
                  }
                  return result;
                };
                Common2._topologicalSort = function(node, visited, temp, graph, result) {
                  var neighbors = graph[node] || [];
                  temp[node] = true;
                  for (var i = 0; i < neighbors.length; i += 1) {
                    var neighbor = neighbors[i];
                    if (temp[neighbor]) {
                      continue;
                    }
                    if (!visited[neighbor]) {
                      Common2._topologicalSort(neighbor, visited, temp, graph, result);
                    }
                  }
                  temp[node] = false;
                  visited[node] = true;
                  result.push(node);
                };
                Common2.chain = function() {
                  var funcs = [];
                  for (var i = 0; i < arguments.length; i += 1) {
                    var func = arguments[i];
                    if (func._chained) {
                      funcs.push.apply(funcs, func._chained);
                    } else {
                      funcs.push(func);
                    }
                  }
                  var chain = function() {
                    var lastResult, args = new Array(arguments.length);
                    for (var i2 = 0, l = arguments.length; i2 < l; i2++) {
                      args[i2] = arguments[i2];
                    }
                    for (i2 = 0; i2 < funcs.length; i2 += 1) {
                      var result = funcs[i2].apply(lastResult, args);
                      if (typeof result !== "undefined") {
                        lastResult = result;
                      }
                    }
                    return lastResult;
                  };
                  chain._chained = funcs;
                  return chain;
                };
                Common2.chainPathBefore = function(base, path, func) {
                  return Common2.set(base, path, Common2.chain(
                    func,
                    Common2.get(base, path)
                  ));
                };
                Common2.chainPathAfter = function(base, path, func) {
                  return Common2.set(base, path, Common2.chain(
                    Common2.get(base, path),
                    func
                  ));
                };
                Common2.setDecomp = function(decomp) {
                  Common2._decomp = decomp;
                };
                Common2.getDecomp = function() {
                  var decomp = Common2._decomp;
                  try {
                    if (!decomp && typeof window !== "undefined") {
                      decomp = window.decomp;
                    }
                    if (!decomp && typeof global !== "undefined") {
                      decomp = global.decomp;
                    }
                  } catch (e) {
                    decomp = null;
                  }
                  return decomp;
                };
              })();
            }),
            /* 1 */
            /***/
            (function(module2, exports2) {
              var Bounds = {};
              module2.exports = Bounds;
              (function() {
                Bounds.create = function(vertices) {
                  var bounds = {
                    min: { x: 0, y: 0 },
                    max: { x: 0, y: 0 }
                  };
                  if (vertices)
                    Bounds.update(bounds, vertices);
                  return bounds;
                };
                Bounds.update = function(bounds, vertices, velocity) {
                  bounds.min.x = Infinity;
                  bounds.max.x = -Infinity;
                  bounds.min.y = Infinity;
                  bounds.max.y = -Infinity;
                  for (var i = 0; i < vertices.length; i++) {
                    var vertex = vertices[i];
                    if (vertex.x > bounds.max.x) bounds.max.x = vertex.x;
                    if (vertex.x < bounds.min.x) bounds.min.x = vertex.x;
                    if (vertex.y > bounds.max.y) bounds.max.y = vertex.y;
                    if (vertex.y < bounds.min.y) bounds.min.y = vertex.y;
                  }
                  if (velocity) {
                    if (velocity.x > 0) {
                      bounds.max.x += velocity.x;
                    } else {
                      bounds.min.x += velocity.x;
                    }
                    if (velocity.y > 0) {
                      bounds.max.y += velocity.y;
                    } else {
                      bounds.min.y += velocity.y;
                    }
                  }
                };
                Bounds.contains = function(bounds, point) {
                  return point.x >= bounds.min.x && point.x <= bounds.max.x && point.y >= bounds.min.y && point.y <= bounds.max.y;
                };
                Bounds.overlaps = function(boundsA, boundsB) {
                  return boundsA.min.x <= boundsB.max.x && boundsA.max.x >= boundsB.min.x && boundsA.max.y >= boundsB.min.y && boundsA.min.y <= boundsB.max.y;
                };
                Bounds.translate = function(bounds, vector) {
                  bounds.min.x += vector.x;
                  bounds.max.x += vector.x;
                  bounds.min.y += vector.y;
                  bounds.max.y += vector.y;
                };
                Bounds.shift = function(bounds, position) {
                  var deltaX = bounds.max.x - bounds.min.x, deltaY = bounds.max.y - bounds.min.y;
                  bounds.min.x = position.x;
                  bounds.max.x = position.x + deltaX;
                  bounds.min.y = position.y;
                  bounds.max.y = position.y + deltaY;
                };
              })();
            }),
            /* 2 */
            /***/
            (function(module2, exports2) {
              var Vector2 = {};
              module2.exports = Vector2;
              (function() {
                Vector2.create = function(x, y) {
                  return { x: x || 0, y: y || 0 };
                };
                Vector2.clone = function(vector) {
                  return { x: vector.x, y: vector.y };
                };
                Vector2.magnitude = function(vector) {
                  return Math.sqrt(vector.x * vector.x + vector.y * vector.y);
                };
                Vector2.magnitudeSquared = function(vector) {
                  return vector.x * vector.x + vector.y * vector.y;
                };
                Vector2.rotate = function(vector, angle, output) {
                  var cos = Math.cos(angle), sin = Math.sin(angle);
                  if (!output) output = {};
                  var x = vector.x * cos - vector.y * sin;
                  output.y = vector.x * sin + vector.y * cos;
                  output.x = x;
                  return output;
                };
                Vector2.rotateAbout = function(vector, angle, point, output) {
                  var cos = Math.cos(angle), sin = Math.sin(angle);
                  if (!output) output = {};
                  var x = point.x + ((vector.x - point.x) * cos - (vector.y - point.y) * sin);
                  output.y = point.y + ((vector.x - point.x) * sin + (vector.y - point.y) * cos);
                  output.x = x;
                  return output;
                };
                Vector2.normalise = function(vector) {
                  var magnitude = Vector2.magnitude(vector);
                  if (magnitude === 0)
                    return { x: 0, y: 0 };
                  return { x: vector.x / magnitude, y: vector.y / magnitude };
                };
                Vector2.dot = function(vectorA, vectorB) {
                  return vectorA.x * vectorB.x + vectorA.y * vectorB.y;
                };
                Vector2.cross = function(vectorA, vectorB) {
                  return vectorA.x * vectorB.y - vectorA.y * vectorB.x;
                };
                Vector2.cross3 = function(vectorA, vectorB, vectorC) {
                  return (vectorB.x - vectorA.x) * (vectorC.y - vectorA.y) - (vectorB.y - vectorA.y) * (vectorC.x - vectorA.x);
                };
                Vector2.add = function(vectorA, vectorB, output) {
                  if (!output) output = {};
                  output.x = vectorA.x + vectorB.x;
                  output.y = vectorA.y + vectorB.y;
                  return output;
                };
                Vector2.sub = function(vectorA, vectorB, output) {
                  if (!output) output = {};
                  output.x = vectorA.x - vectorB.x;
                  output.y = vectorA.y - vectorB.y;
                  return output;
                };
                Vector2.mult = function(vector, scalar) {
                  return { x: vector.x * scalar, y: vector.y * scalar };
                };
                Vector2.div = function(vector, scalar) {
                  return { x: vector.x / scalar, y: vector.y / scalar };
                };
                Vector2.perp = function(vector, negate) {
                  negate = negate === true ? -1 : 1;
                  return { x: negate * -vector.y, y: negate * vector.x };
                };
                Vector2.neg = function(vector) {
                  return { x: -vector.x, y: -vector.y };
                };
                Vector2.angle = function(vectorA, vectorB) {
                  return Math.atan2(vectorB.y - vectorA.y, vectorB.x - vectorA.x);
                };
                Vector2._temp = [
                  Vector2.create(),
                  Vector2.create(),
                  Vector2.create(),
                  Vector2.create(),
                  Vector2.create(),
                  Vector2.create()
                ];
              })();
            }),
            /* 3 */
            /***/
            (function(module2, exports2, __webpack_require__) {
              var Vertices = {};
              module2.exports = Vertices;
              var Vector2 = __webpack_require__(2);
              var Common2 = __webpack_require__(0);
              (function() {
                Vertices.create = function(points, body) {
                  var vertices = [];
                  for (var i = 0; i < points.length; i++) {
                    var point = points[i], vertex = {
                      x: point.x,
                      y: point.y,
                      index: i,
                      body,
                      isInternal: false
                    };
                    vertices.push(vertex);
                  }
                  return vertices;
                };
                Vertices.fromPath = function(path, body) {
                  var pathPattern = /L?\s*([-\d.e]+)[\s,]*([-\d.e]+)*/ig, points = [];
                  path.replace(pathPattern, function(match, x, y) {
                    points.push({ x: parseFloat(x), y: parseFloat(y) });
                  });
                  return Vertices.create(points, body);
                };
                Vertices.centre = function(vertices) {
                  var area = Vertices.area(vertices, true), centre = { x: 0, y: 0 }, cross, temp, j;
                  for (var i = 0; i < vertices.length; i++) {
                    j = (i + 1) % vertices.length;
                    cross = Vector2.cross(vertices[i], vertices[j]);
                    temp = Vector2.mult(Vector2.add(vertices[i], vertices[j]), cross);
                    centre = Vector2.add(centre, temp);
                  }
                  return Vector2.div(centre, 6 * area);
                };
                Vertices.mean = function(vertices) {
                  var average = { x: 0, y: 0 };
                  for (var i = 0; i < vertices.length; i++) {
                    average.x += vertices[i].x;
                    average.y += vertices[i].y;
                  }
                  return Vector2.div(average, vertices.length);
                };
                Vertices.area = function(vertices, signed) {
                  var area = 0, j = vertices.length - 1;
                  for (var i = 0; i < vertices.length; i++) {
                    area += (vertices[j].x - vertices[i].x) * (vertices[j].y + vertices[i].y);
                    j = i;
                  }
                  if (signed)
                    return area / 2;
                  return Math.abs(area) / 2;
                };
                Vertices.inertia = function(vertices, mass) {
                  var numerator = 0, denominator = 0, v = vertices, cross, j;
                  for (var n = 0; n < v.length; n++) {
                    j = (n + 1) % v.length;
                    cross = Math.abs(Vector2.cross(v[j], v[n]));
                    numerator += cross * (Vector2.dot(v[j], v[j]) + Vector2.dot(v[j], v[n]) + Vector2.dot(v[n], v[n]));
                    denominator += cross;
                  }
                  return mass / 6 * (numerator / denominator);
                };
                Vertices.translate = function(vertices, vector, scalar) {
                  scalar = typeof scalar !== "undefined" ? scalar : 1;
                  var verticesLength = vertices.length, translateX = vector.x * scalar, translateY = vector.y * scalar, i;
                  for (i = 0; i < verticesLength; i++) {
                    vertices[i].x += translateX;
                    vertices[i].y += translateY;
                  }
                  return vertices;
                };
                Vertices.rotate = function(vertices, angle, point) {
                  if (angle === 0)
                    return;
                  var cos = Math.cos(angle), sin = Math.sin(angle), pointX = point.x, pointY = point.y, verticesLength = vertices.length, vertex, dx, dy, i;
                  for (i = 0; i < verticesLength; i++) {
                    vertex = vertices[i];
                    dx = vertex.x - pointX;
                    dy = vertex.y - pointY;
                    vertex.x = pointX + (dx * cos - dy * sin);
                    vertex.y = pointY + (dx * sin + dy * cos);
                  }
                  return vertices;
                };
                Vertices.contains = function(vertices, point) {
                  var pointX = point.x, pointY = point.y, verticesLength = vertices.length, vertex = vertices[verticesLength - 1], nextVertex;
                  for (var i = 0; i < verticesLength; i++) {
                    nextVertex = vertices[i];
                    if ((pointX - vertex.x) * (nextVertex.y - vertex.y) + (pointY - vertex.y) * (vertex.x - nextVertex.x) > 0) {
                      return false;
                    }
                    vertex = nextVertex;
                  }
                  return true;
                };
                Vertices.scale = function(vertices, scaleX, scaleY, point) {
                  if (scaleX === 1 && scaleY === 1)
                    return vertices;
                  point = point || Vertices.centre(vertices);
                  var vertex, delta;
                  for (var i = 0; i < vertices.length; i++) {
                    vertex = vertices[i];
                    delta = Vector2.sub(vertex, point);
                    vertices[i].x = point.x + delta.x * scaleX;
                    vertices[i].y = point.y + delta.y * scaleY;
                  }
                  return vertices;
                };
                Vertices.chamfer = function(vertices, radius, quality, qualityMin, qualityMax) {
                  if (typeof radius === "number") {
                    radius = [radius];
                  } else {
                    radius = radius || [8];
                  }
                  quality = typeof quality !== "undefined" ? quality : -1;
                  qualityMin = qualityMin || 2;
                  qualityMax = qualityMax || 14;
                  var newVertices = [];
                  for (var i = 0; i < vertices.length; i++) {
                    var prevVertex = vertices[i - 1 >= 0 ? i - 1 : vertices.length - 1], vertex = vertices[i], nextVertex = vertices[(i + 1) % vertices.length], currentRadius = radius[i < radius.length ? i : radius.length - 1];
                    if (currentRadius === 0) {
                      newVertices.push(vertex);
                      continue;
                    }
                    var prevNormal = Vector2.normalise({
                      x: vertex.y - prevVertex.y,
                      y: prevVertex.x - vertex.x
                    });
                    var nextNormal = Vector2.normalise({
                      x: nextVertex.y - vertex.y,
                      y: vertex.x - nextVertex.x
                    });
                    var diagonalRadius = Math.sqrt(2 * Math.pow(currentRadius, 2)), radiusVector = Vector2.mult(Common2.clone(prevNormal), currentRadius), midNormal = Vector2.normalise(Vector2.mult(Vector2.add(prevNormal, nextNormal), 0.5)), scaledVertex = Vector2.sub(vertex, Vector2.mult(midNormal, diagonalRadius));
                    var precision = quality;
                    if (quality === -1) {
                      precision = Math.pow(currentRadius, 0.32) * 1.75;
                    }
                    precision = Common2.clamp(precision, qualityMin, qualityMax);
                    if (precision % 2 === 1)
                      precision += 1;
                    var alpha = Math.acos(Vector2.dot(prevNormal, nextNormal)), theta = alpha / precision;
                    for (var j = 0; j < precision; j++) {
                      newVertices.push(Vector2.add(Vector2.rotate(radiusVector, theta * j), scaledVertex));
                    }
                  }
                  return newVertices;
                };
                Vertices.clockwiseSort = function(vertices) {
                  var centre = Vertices.mean(vertices);
                  vertices.sort(function(vertexA, vertexB) {
                    return Vector2.angle(centre, vertexA) - Vector2.angle(centre, vertexB);
                  });
                  return vertices;
                };
                Vertices.isConvex = function(vertices) {
                  var flag = 0, n = vertices.length, i, j, k, z;
                  if (n < 3)
                    return null;
                  for (i = 0; i < n; i++) {
                    j = (i + 1) % n;
                    k = (i + 2) % n;
                    z = (vertices[j].x - vertices[i].x) * (vertices[k].y - vertices[j].y);
                    z -= (vertices[j].y - vertices[i].y) * (vertices[k].x - vertices[j].x);
                    if (z < 0) {
                      flag |= 1;
                    } else if (z > 0) {
                      flag |= 2;
                    }
                    if (flag === 3) {
                      return false;
                    }
                  }
                  if (flag !== 0) {
                    return true;
                  } else {
                    return null;
                  }
                };
                Vertices.hull = function(vertices) {
                  var upper = [], lower = [], vertex, i;
                  vertices = vertices.slice(0);
                  vertices.sort(function(vertexA, vertexB) {
                    var dx = vertexA.x - vertexB.x;
                    return dx !== 0 ? dx : vertexA.y - vertexB.y;
                  });
                  for (i = 0; i < vertices.length; i += 1) {
                    vertex = vertices[i];
                    while (lower.length >= 2 && Vector2.cross3(lower[lower.length - 2], lower[lower.length - 1], vertex) <= 0) {
                      lower.pop();
                    }
                    lower.push(vertex);
                  }
                  for (i = vertices.length - 1; i >= 0; i -= 1) {
                    vertex = vertices[i];
                    while (upper.length >= 2 && Vector2.cross3(upper[upper.length - 2], upper[upper.length - 1], vertex) <= 0) {
                      upper.pop();
                    }
                    upper.push(vertex);
                  }
                  upper.pop();
                  lower.pop();
                  return upper.concat(lower);
                };
              })();
            }),
            /* 4 */
            /***/
            (function(module2, exports2, __webpack_require__) {
              var Body2 = {};
              module2.exports = Body2;
              var Vertices = __webpack_require__(3);
              var Vector2 = __webpack_require__(2);
              var Sleeping = __webpack_require__(7);
              var Common2 = __webpack_require__(0);
              var Bounds = __webpack_require__(1);
              var Axes = __webpack_require__(11);
              (function() {
                Body2._timeCorrection = true;
                Body2._inertiaScale = 4;
                Body2._nextCollidingGroupId = 1;
                Body2._nextNonCollidingGroupId = -1;
                Body2._nextCategory = 1;
                Body2._baseDelta = 1e3 / 60;
                Body2.create = function(options) {
                  var defaults = {
                    id: Common2.nextId(),
                    type: "body",
                    label: "Body",
                    parts: [],
                    plugin: {},
                    angle: 0,
                    vertices: Vertices.fromPath("L 0 0 L 40 0 L 40 40 L 0 40"),
                    position: { x: 0, y: 0 },
                    force: { x: 0, y: 0 },
                    torque: 0,
                    positionImpulse: { x: 0, y: 0 },
                    constraintImpulse: { x: 0, y: 0, angle: 0 },
                    totalContacts: 0,
                    speed: 0,
                    angularSpeed: 0,
                    velocity: { x: 0, y: 0 },
                    angularVelocity: 0,
                    isSensor: false,
                    isStatic: false,
                    isSleeping: false,
                    motion: 0,
                    sleepThreshold: 60,
                    density: 1e-3,
                    restitution: 0,
                    friction: 0.1,
                    frictionStatic: 0.5,
                    frictionAir: 0.01,
                    collisionFilter: {
                      category: 1,
                      mask: 4294967295,
                      group: 0
                    },
                    slop: 0.05,
                    timeScale: 1,
                    render: {
                      visible: true,
                      opacity: 1,
                      strokeStyle: null,
                      fillStyle: null,
                      lineWidth: null,
                      sprite: {
                        xScale: 1,
                        yScale: 1,
                        xOffset: 0,
                        yOffset: 0
                      }
                    },
                    events: null,
                    bounds: null,
                    chamfer: null,
                    circleRadius: 0,
                    positionPrev: null,
                    anglePrev: 0,
                    parent: null,
                    axes: null,
                    area: 0,
                    mass: 0,
                    inertia: 0,
                    deltaTime: 1e3 / 60,
                    _original: null
                  };
                  var body = Common2.extend(defaults, options);
                  _initProperties(body, options);
                  return body;
                };
                Body2.nextGroup = function(isNonColliding) {
                  if (isNonColliding)
                    return Body2._nextNonCollidingGroupId--;
                  return Body2._nextCollidingGroupId++;
                };
                Body2.nextCategory = function() {
                  Body2._nextCategory = Body2._nextCategory << 1;
                  return Body2._nextCategory;
                };
                var _initProperties = function(body, options) {
                  options = options || {};
                  Body2.set(body, {
                    bounds: body.bounds || Bounds.create(body.vertices),
                    positionPrev: body.positionPrev || Vector2.clone(body.position),
                    anglePrev: body.anglePrev || body.angle,
                    vertices: body.vertices,
                    parts: body.parts || [body],
                    isStatic: body.isStatic,
                    isSleeping: body.isSleeping,
                    parent: body.parent || body
                  });
                  Vertices.rotate(body.vertices, body.angle, body.position);
                  Axes.rotate(body.axes, body.angle);
                  Bounds.update(body.bounds, body.vertices, body.velocity);
                  Body2.set(body, {
                    axes: options.axes || body.axes,
                    area: options.area || body.area,
                    mass: options.mass || body.mass,
                    inertia: options.inertia || body.inertia
                  });
                  var defaultFillStyle = body.isStatic ? "#14151f" : Common2.choose(["#f19648", "#f5d259", "#f55a3c", "#063e7b", "#ececd1"]), defaultStrokeStyle = body.isStatic ? "#555" : "#ccc", defaultLineWidth = body.isStatic && body.render.fillStyle === null ? 1 : 0;
                  body.render.fillStyle = body.render.fillStyle || defaultFillStyle;
                  body.render.strokeStyle = body.render.strokeStyle || defaultStrokeStyle;
                  body.render.lineWidth = body.render.lineWidth || defaultLineWidth;
                  body.render.sprite.xOffset += -(body.bounds.min.x - body.position.x) / (body.bounds.max.x - body.bounds.min.x);
                  body.render.sprite.yOffset += -(body.bounds.min.y - body.position.y) / (body.bounds.max.y - body.bounds.min.y);
                };
                Body2.set = function(body, settings, value) {
                  var property;
                  if (typeof settings === "string") {
                    property = settings;
                    settings = {};
                    settings[property] = value;
                  }
                  for (property in settings) {
                    if (!Object.prototype.hasOwnProperty.call(settings, property))
                      continue;
                    value = settings[property];
                    switch (property) {
                      case "isStatic":
                        Body2.setStatic(body, value);
                        break;
                      case "isSleeping":
                        Sleeping.set(body, value);
                        break;
                      case "mass":
                        Body2.setMass(body, value);
                        break;
                      case "density":
                        Body2.setDensity(body, value);
                        break;
                      case "inertia":
                        Body2.setInertia(body, value);
                        break;
                      case "vertices":
                        Body2.setVertices(body, value);
                        break;
                      case "position":
                        Body2.setPosition(body, value);
                        break;
                      case "angle":
                        Body2.setAngle(body, value);
                        break;
                      case "velocity":
                        Body2.setVelocity(body, value);
                        break;
                      case "angularVelocity":
                        Body2.setAngularVelocity(body, value);
                        break;
                      case "speed":
                        Body2.setSpeed(body, value);
                        break;
                      case "angularSpeed":
                        Body2.setAngularSpeed(body, value);
                        break;
                      case "parts":
                        Body2.setParts(body, value);
                        break;
                      case "centre":
                        Body2.setCentre(body, value);
                        break;
                      default:
                        body[property] = value;
                    }
                  }
                };
                Body2.setStatic = function(body, isStatic) {
                  for (var i = 0; i < body.parts.length; i++) {
                    var part = body.parts[i];
                    if (isStatic) {
                      if (!part.isStatic) {
                        part._original = {
                          restitution: part.restitution,
                          friction: part.friction,
                          mass: part.mass,
                          inertia: part.inertia,
                          density: part.density,
                          inverseMass: part.inverseMass,
                          inverseInertia: part.inverseInertia
                        };
                      }
                      part.restitution = 0;
                      part.friction = 1;
                      part.mass = part.inertia = part.density = Infinity;
                      part.inverseMass = part.inverseInertia = 0;
                      part.positionPrev.x = part.position.x;
                      part.positionPrev.y = part.position.y;
                      part.anglePrev = part.angle;
                      part.angularVelocity = 0;
                      part.speed = 0;
                      part.angularSpeed = 0;
                      part.motion = 0;
                    } else if (part._original) {
                      part.restitution = part._original.restitution;
                      part.friction = part._original.friction;
                      part.mass = part._original.mass;
                      part.inertia = part._original.inertia;
                      part.density = part._original.density;
                      part.inverseMass = part._original.inverseMass;
                      part.inverseInertia = part._original.inverseInertia;
                      part._original = null;
                    }
                    part.isStatic = isStatic;
                  }
                };
                Body2.setMass = function(body, mass) {
                  var moment = body.inertia / (body.mass / 6);
                  body.inertia = moment * (mass / 6);
                  body.inverseInertia = 1 / body.inertia;
                  body.mass = mass;
                  body.inverseMass = 1 / body.mass;
                  body.density = body.mass / body.area;
                };
                Body2.setDensity = function(body, density) {
                  Body2.setMass(body, density * body.area);
                  body.density = density;
                };
                Body2.setInertia = function(body, inertia) {
                  body.inertia = inertia;
                  body.inverseInertia = 1 / body.inertia;
                };
                Body2.setVertices = function(body, vertices) {
                  if (vertices[0].body === body) {
                    body.vertices = vertices;
                  } else {
                    body.vertices = Vertices.create(vertices, body);
                  }
                  body.axes = Axes.fromVertices(body.vertices);
                  body.area = Vertices.area(body.vertices);
                  Body2.setMass(body, body.density * body.area);
                  var centre = Vertices.centre(body.vertices);
                  Vertices.translate(body.vertices, centre, -1);
                  Body2.setInertia(body, Body2._inertiaScale * Vertices.inertia(body.vertices, body.mass));
                  Vertices.translate(body.vertices, body.position);
                  Bounds.update(body.bounds, body.vertices, body.velocity);
                };
                Body2.setParts = function(body, parts, autoHull) {
                  var i;
                  parts = parts.slice(0);
                  body.parts.length = 0;
                  body.parts.push(body);
                  body.parent = body;
                  for (i = 0; i < parts.length; i++) {
                    var part = parts[i];
                    if (part !== body) {
                      part.parent = body;
                      body.parts.push(part);
                    }
                  }
                  if (body.parts.length === 1)
                    return;
                  autoHull = typeof autoHull !== "undefined" ? autoHull : true;
                  if (autoHull) {
                    var vertices = [];
                    for (i = 0; i < parts.length; i++) {
                      vertices = vertices.concat(parts[i].vertices);
                    }
                    Vertices.clockwiseSort(vertices);
                    var hull = Vertices.hull(vertices), hullCentre = Vertices.centre(hull);
                    Body2.setVertices(body, hull);
                    Vertices.translate(body.vertices, hullCentre);
                  }
                  var total = Body2._totalProperties(body);
                  body.area = total.area;
                  body.parent = body;
                  body.position.x = total.centre.x;
                  body.position.y = total.centre.y;
                  body.positionPrev.x = total.centre.x;
                  body.positionPrev.y = total.centre.y;
                  Body2.setMass(body, total.mass);
                  Body2.setInertia(body, total.inertia);
                  Body2.setPosition(body, total.centre);
                };
                Body2.setCentre = function(body, centre, relative) {
                  if (!relative) {
                    body.positionPrev.x = centre.x - (body.position.x - body.positionPrev.x);
                    body.positionPrev.y = centre.y - (body.position.y - body.positionPrev.y);
                    body.position.x = centre.x;
                    body.position.y = centre.y;
                  } else {
                    body.positionPrev.x += centre.x;
                    body.positionPrev.y += centre.y;
                    body.position.x += centre.x;
                    body.position.y += centre.y;
                  }
                };
                Body2.setPosition = function(body, position, updateVelocity) {
                  var delta = Vector2.sub(position, body.position);
                  if (updateVelocity) {
                    body.positionPrev.x = body.position.x;
                    body.positionPrev.y = body.position.y;
                    body.velocity.x = delta.x;
                    body.velocity.y = delta.y;
                    body.speed = Vector2.magnitude(delta);
                  } else {
                    body.positionPrev.x += delta.x;
                    body.positionPrev.y += delta.y;
                  }
                  for (var i = 0; i < body.parts.length; i++) {
                    var part = body.parts[i];
                    part.position.x += delta.x;
                    part.position.y += delta.y;
                    Vertices.translate(part.vertices, delta);
                    Bounds.update(part.bounds, part.vertices, body.velocity);
                  }
                };
                Body2.setAngle = function(body, angle, updateVelocity) {
                  var delta = angle - body.angle;
                  if (updateVelocity) {
                    body.anglePrev = body.angle;
                    body.angularVelocity = delta;
                    body.angularSpeed = Math.abs(delta);
                  } else {
                    body.anglePrev += delta;
                  }
                  for (var i = 0; i < body.parts.length; i++) {
                    var part = body.parts[i];
                    part.angle += delta;
                    Vertices.rotate(part.vertices, delta, body.position);
                    Axes.rotate(part.axes, delta);
                    Bounds.update(part.bounds, part.vertices, body.velocity);
                    if (i > 0) {
                      Vector2.rotateAbout(part.position, delta, body.position, part.position);
                    }
                  }
                };
                Body2.setVelocity = function(body, velocity) {
                  var timeScale = body.deltaTime / Body2._baseDelta;
                  body.positionPrev.x = body.position.x - velocity.x * timeScale;
                  body.positionPrev.y = body.position.y - velocity.y * timeScale;
                  body.velocity.x = (body.position.x - body.positionPrev.x) / timeScale;
                  body.velocity.y = (body.position.y - body.positionPrev.y) / timeScale;
                  body.speed = Vector2.magnitude(body.velocity);
                };
                Body2.getVelocity = function(body) {
                  var timeScale = Body2._baseDelta / body.deltaTime;
                  return {
                    x: (body.position.x - body.positionPrev.x) * timeScale,
                    y: (body.position.y - body.positionPrev.y) * timeScale
                  };
                };
                Body2.getSpeed = function(body) {
                  return Vector2.magnitude(Body2.getVelocity(body));
                };
                Body2.setSpeed = function(body, speed) {
                  Body2.setVelocity(body, Vector2.mult(Vector2.normalise(Body2.getVelocity(body)), speed));
                };
                Body2.setAngularVelocity = function(body, velocity) {
                  var timeScale = body.deltaTime / Body2._baseDelta;
                  body.anglePrev = body.angle - velocity * timeScale;
                  body.angularVelocity = (body.angle - body.anglePrev) / timeScale;
                  body.angularSpeed = Math.abs(body.angularVelocity);
                };
                Body2.getAngularVelocity = function(body) {
                  return (body.angle - body.anglePrev) * Body2._baseDelta / body.deltaTime;
                };
                Body2.getAngularSpeed = function(body) {
                  return Math.abs(Body2.getAngularVelocity(body));
                };
                Body2.setAngularSpeed = function(body, speed) {
                  Body2.setAngularVelocity(body, Common2.sign(Body2.getAngularVelocity(body)) * speed);
                };
                Body2.translate = function(body, translation, updateVelocity) {
                  Body2.setPosition(body, Vector2.add(body.position, translation), updateVelocity);
                };
                Body2.rotate = function(body, rotation, point, updateVelocity) {
                  if (!point) {
                    Body2.setAngle(body, body.angle + rotation, updateVelocity);
                  } else {
                    var cos = Math.cos(rotation), sin = Math.sin(rotation), dx = body.position.x - point.x, dy = body.position.y - point.y;
                    Body2.setPosition(body, {
                      x: point.x + (dx * cos - dy * sin),
                      y: point.y + (dx * sin + dy * cos)
                    }, updateVelocity);
                    Body2.setAngle(body, body.angle + rotation, updateVelocity);
                  }
                };
                Body2.scale = function(body, scaleX, scaleY, point) {
                  var totalArea = 0, totalInertia = 0;
                  point = point || body.position;
                  for (var i = 0; i < body.parts.length; i++) {
                    var part = body.parts[i];
                    Vertices.scale(part.vertices, scaleX, scaleY, point);
                    part.axes = Axes.fromVertices(part.vertices);
                    part.area = Vertices.area(part.vertices);
                    Body2.setMass(part, body.density * part.area);
                    Vertices.translate(part.vertices, { x: -part.position.x, y: -part.position.y });
                    Body2.setInertia(part, Body2._inertiaScale * Vertices.inertia(part.vertices, part.mass));
                    Vertices.translate(part.vertices, { x: part.position.x, y: part.position.y });
                    if (i > 0) {
                      totalArea += part.area;
                      totalInertia += part.inertia;
                    }
                    part.position.x = point.x + (part.position.x - point.x) * scaleX;
                    part.position.y = point.y + (part.position.y - point.y) * scaleY;
                    Bounds.update(part.bounds, part.vertices, body.velocity);
                  }
                  if (body.parts.length > 1) {
                    body.area = totalArea;
                    if (!body.isStatic) {
                      Body2.setMass(body, body.density * totalArea);
                      Body2.setInertia(body, totalInertia);
                    }
                  }
                  if (body.circleRadius) {
                    if (scaleX === scaleY) {
                      body.circleRadius *= scaleX;
                    } else {
                      body.circleRadius = null;
                    }
                  }
                };
                Body2.update = function(body, deltaTime) {
                  deltaTime = (typeof deltaTime !== "undefined" ? deltaTime : 1e3 / 60) * body.timeScale;
                  var deltaTimeSquared = deltaTime * deltaTime, correction = Body2._timeCorrection ? deltaTime / (body.deltaTime || deltaTime) : 1;
                  var frictionAir = 1 - body.frictionAir * (deltaTime / Common2._baseDelta), velocityPrevX = (body.position.x - body.positionPrev.x) * correction, velocityPrevY = (body.position.y - body.positionPrev.y) * correction;
                  body.velocity.x = velocityPrevX * frictionAir + body.force.x / body.mass * deltaTimeSquared;
                  body.velocity.y = velocityPrevY * frictionAir + body.force.y / body.mass * deltaTimeSquared;
                  body.positionPrev.x = body.position.x;
                  body.positionPrev.y = body.position.y;
                  body.position.x += body.velocity.x;
                  body.position.y += body.velocity.y;
                  body.deltaTime = deltaTime;
                  body.angularVelocity = (body.angle - body.anglePrev) * frictionAir * correction + body.torque / body.inertia * deltaTimeSquared;
                  body.anglePrev = body.angle;
                  body.angle += body.angularVelocity;
                  for (var i = 0; i < body.parts.length; i++) {
                    var part = body.parts[i];
                    Vertices.translate(part.vertices, body.velocity);
                    if (i > 0) {
                      part.position.x += body.velocity.x;
                      part.position.y += body.velocity.y;
                    }
                    if (body.angularVelocity !== 0) {
                      Vertices.rotate(part.vertices, body.angularVelocity, body.position);
                      Axes.rotate(part.axes, body.angularVelocity);
                      if (i > 0) {
                        Vector2.rotateAbout(part.position, body.angularVelocity, body.position, part.position);
                      }
                    }
                    Bounds.update(part.bounds, part.vertices, body.velocity);
                  }
                };
                Body2.updateVelocities = function(body) {
                  var timeScale = Body2._baseDelta / body.deltaTime, bodyVelocity = body.velocity;
                  bodyVelocity.x = (body.position.x - body.positionPrev.x) * timeScale;
                  bodyVelocity.y = (body.position.y - body.positionPrev.y) * timeScale;
                  body.speed = Math.sqrt(bodyVelocity.x * bodyVelocity.x + bodyVelocity.y * bodyVelocity.y);
                  body.angularVelocity = (body.angle - body.anglePrev) * timeScale;
                  body.angularSpeed = Math.abs(body.angularVelocity);
                };
                Body2.applyForce = function(body, position, force) {
                  var offset = { x: position.x - body.position.x, y: position.y - body.position.y };
                  body.force.x += force.x;
                  body.force.y += force.y;
                  body.torque += offset.x * force.y - offset.y * force.x;
                };
                Body2._totalProperties = function(body) {
                  var properties = {
                    mass: 0,
                    area: 0,
                    inertia: 0,
                    centre: { x: 0, y: 0 }
                  };
                  for (var i = body.parts.length === 1 ? 0 : 1; i < body.parts.length; i++) {
                    var part = body.parts[i], mass = part.mass !== Infinity ? part.mass : 1;
                    properties.mass += mass;
                    properties.area += part.area;
                    properties.inertia += part.inertia;
                    properties.centre = Vector2.add(properties.centre, Vector2.mult(part.position, mass));
                  }
                  properties.centre = Vector2.div(properties.centre, properties.mass);
                  return properties;
                };
              })();
            }),
            /* 5 */
            /***/
            (function(module2, exports2, __webpack_require__) {
              var Events2 = {};
              module2.exports = Events2;
              var Common2 = __webpack_require__(0);
              (function() {
                Events2.on = function(object, eventNames, callback) {
                  var names = eventNames.split(" "), name;
                  for (var i = 0; i < names.length; i++) {
                    name = names[i];
                    object.events = object.events || {};
                    object.events[name] = object.events[name] || [];
                    object.events[name].push(callback);
                  }
                  return callback;
                };
                Events2.off = function(object, eventNames, callback) {
                  if (!eventNames) {
                    object.events = {};
                    return;
                  }
                  if (typeof eventNames === "function") {
                    callback = eventNames;
                    eventNames = Common2.keys(object.events).join(" ");
                  }
                  var names = eventNames.split(" ");
                  for (var i = 0; i < names.length; i++) {
                    var callbacks = object.events[names[i]], newCallbacks = [];
                    if (callback && callbacks) {
                      for (var j = 0; j < callbacks.length; j++) {
                        if (callbacks[j] !== callback)
                          newCallbacks.push(callbacks[j]);
                      }
                    }
                    object.events[names[i]] = newCallbacks;
                  }
                };
                Events2.trigger = function(object, eventNames, event) {
                  var names, name, callbacks, eventClone;
                  var events = object.events;
                  if (events && Common2.keys(events).length > 0) {
                    if (!event)
                      event = {};
                    names = eventNames.split(" ");
                    for (var i = 0; i < names.length; i++) {
                      name = names[i];
                      callbacks = events[name];
                      if (callbacks) {
                        eventClone = Common2.clone(event, false);
                        eventClone.name = name;
                        eventClone.source = object;
                        for (var j = 0; j < callbacks.length; j++) {
                          callbacks[j].apply(object, [eventClone]);
                        }
                      }
                    }
                  }
                };
              })();
            }),
            /* 6 */
            /***/
            (function(module2, exports2, __webpack_require__) {
              var Composite2 = {};
              module2.exports = Composite2;
              var Events2 = __webpack_require__(5);
              var Common2 = __webpack_require__(0);
              var Bounds = __webpack_require__(1);
              var Body2 = __webpack_require__(4);
              (function() {
                Composite2.create = function(options) {
                  return Common2.extend({
                    id: Common2.nextId(),
                    type: "composite",
                    parent: null,
                    isModified: false,
                    bodies: [],
                    constraints: [],
                    composites: [],
                    label: "Composite",
                    plugin: {},
                    cache: {
                      allBodies: null,
                      allConstraints: null,
                      allComposites: null
                    }
                  }, options);
                };
                Composite2.setModified = function(composite, isModified, updateParents, updateChildren) {
                  composite.isModified = isModified;
                  if (isModified && composite.cache) {
                    composite.cache.allBodies = null;
                    composite.cache.allConstraints = null;
                    composite.cache.allComposites = null;
                  }
                  if (updateParents && composite.parent) {
                    Composite2.setModified(composite.parent, isModified, updateParents, updateChildren);
                  }
                  if (updateChildren) {
                    for (var i = 0; i < composite.composites.length; i++) {
                      var childComposite = composite.composites[i];
                      Composite2.setModified(childComposite, isModified, updateParents, updateChildren);
                    }
                  }
                };
                Composite2.add = function(composite, object) {
                  var objects = [].concat(object);
                  Events2.trigger(composite, "beforeAdd", { object });
                  for (var i = 0; i < objects.length; i++) {
                    var obj = objects[i];
                    switch (obj.type) {
                      case "body":
                        if (obj.parent !== obj) {
                          Common2.warn("Composite.add: skipped adding a compound body part (you must add its parent instead)");
                          break;
                        }
                        Composite2.addBody(composite, obj);
                        break;
                      case "constraint":
                        Composite2.addConstraint(composite, obj);
                        break;
                      case "composite":
                        Composite2.addComposite(composite, obj);
                        break;
                      case "mouseConstraint":
                        Composite2.addConstraint(composite, obj.constraint);
                        break;
                    }
                  }
                  Events2.trigger(composite, "afterAdd", { object });
                  return composite;
                };
                Composite2.remove = function(composite, object, deep) {
                  var objects = [].concat(object);
                  Events2.trigger(composite, "beforeRemove", { object });
                  for (var i = 0; i < objects.length; i++) {
                    var obj = objects[i];
                    switch (obj.type) {
                      case "body":
                        Composite2.removeBody(composite, obj, deep);
                        break;
                      case "constraint":
                        Composite2.removeConstraint(composite, obj, deep);
                        break;
                      case "composite":
                        Composite2.removeComposite(composite, obj, deep);
                        break;
                      case "mouseConstraint":
                        Composite2.removeConstraint(composite, obj.constraint);
                        break;
                    }
                  }
                  Events2.trigger(composite, "afterRemove", { object });
                  return composite;
                };
                Composite2.addComposite = function(compositeA, compositeB) {
                  compositeA.composites.push(compositeB);
                  compositeB.parent = compositeA;
                  Composite2.setModified(compositeA, true, true, false);
                  return compositeA;
                };
                Composite2.removeComposite = function(compositeA, compositeB, deep) {
                  var position = Common2.indexOf(compositeA.composites, compositeB);
                  if (position !== -1) {
                    var bodies = Composite2.allBodies(compositeB);
                    Composite2.removeCompositeAt(compositeA, position);
                    for (var i = 0; i < bodies.length; i++) {
                      bodies[i].sleepCounter = 0;
                    }
                  }
                  if (deep) {
                    for (var i = 0; i < compositeA.composites.length; i++) {
                      Composite2.removeComposite(compositeA.composites[i], compositeB, true);
                    }
                  }
                  return compositeA;
                };
                Composite2.removeCompositeAt = function(composite, position) {
                  composite.composites.splice(position, 1);
                  Composite2.setModified(composite, true, true, false);
                  return composite;
                };
                Composite2.addBody = function(composite, body) {
                  composite.bodies.push(body);
                  Composite2.setModified(composite, true, true, false);
                  return composite;
                };
                Composite2.removeBody = function(composite, body, deep) {
                  var position = Common2.indexOf(composite.bodies, body);
                  if (position !== -1) {
                    Composite2.removeBodyAt(composite, position);
                    body.sleepCounter = 0;
                  }
                  if (deep) {
                    for (var i = 0; i < composite.composites.length; i++) {
                      Composite2.removeBody(composite.composites[i], body, true);
                    }
                  }
                  return composite;
                };
                Composite2.removeBodyAt = function(composite, position) {
                  composite.bodies.splice(position, 1);
                  Composite2.setModified(composite, true, true, false);
                  return composite;
                };
                Composite2.addConstraint = function(composite, constraint) {
                  composite.constraints.push(constraint);
                  Composite2.setModified(composite, true, true, false);
                  return composite;
                };
                Composite2.removeConstraint = function(composite, constraint, deep) {
                  var position = Common2.indexOf(composite.constraints, constraint);
                  if (position !== -1) {
                    Composite2.removeConstraintAt(composite, position);
                  }
                  if (deep) {
                    for (var i = 0; i < composite.composites.length; i++) {
                      Composite2.removeConstraint(composite.composites[i], constraint, true);
                    }
                  }
                  return composite;
                };
                Composite2.removeConstraintAt = function(composite, position) {
                  composite.constraints.splice(position, 1);
                  Composite2.setModified(composite, true, true, false);
                  return composite;
                };
                Composite2.clear = function(composite, keepStatic, deep) {
                  if (deep) {
                    for (var i = 0; i < composite.composites.length; i++) {
                      Composite2.clear(composite.composites[i], keepStatic, true);
                    }
                  }
                  if (keepStatic) {
                    composite.bodies = composite.bodies.filter(function(body) {
                      return body.isStatic;
                    });
                  } else {
                    composite.bodies.length = 0;
                  }
                  composite.constraints.length = 0;
                  composite.composites.length = 0;
                  Composite2.setModified(composite, true, true, false);
                  return composite;
                };
                Composite2.allBodies = function(composite) {
                  if (composite.cache && composite.cache.allBodies) {
                    return composite.cache.allBodies;
                  }
                  var bodies = [].concat(composite.bodies);
                  for (var i = 0; i < composite.composites.length; i++)
                    bodies = bodies.concat(Composite2.allBodies(composite.composites[i]));
                  if (composite.cache) {
                    composite.cache.allBodies = bodies;
                  }
                  return bodies;
                };
                Composite2.allConstraints = function(composite) {
                  if (composite.cache && composite.cache.allConstraints) {
                    return composite.cache.allConstraints;
                  }
                  var constraints = [].concat(composite.constraints);
                  for (var i = 0; i < composite.composites.length; i++)
                    constraints = constraints.concat(Composite2.allConstraints(composite.composites[i]));
                  if (composite.cache) {
                    composite.cache.allConstraints = constraints;
                  }
                  return constraints;
                };
                Composite2.allComposites = function(composite) {
                  if (composite.cache && composite.cache.allComposites) {
                    return composite.cache.allComposites;
                  }
                  var composites = [].concat(composite.composites);
                  for (var i = 0; i < composite.composites.length; i++)
                    composites = composites.concat(Composite2.allComposites(composite.composites[i]));
                  if (composite.cache) {
                    composite.cache.allComposites = composites;
                  }
                  return composites;
                };
                Composite2.get = function(composite, id, type) {
                  var objects, object;
                  switch (type) {
                    case "body":
                      objects = Composite2.allBodies(composite);
                      break;
                    case "constraint":
                      objects = Composite2.allConstraints(composite);
                      break;
                    case "composite":
                      objects = Composite2.allComposites(composite).concat(composite);
                      break;
                  }
                  if (!objects)
                    return null;
                  object = objects.filter(function(object2) {
                    return object2.id.toString() === id.toString();
                  });
                  return object.length === 0 ? null : object[0];
                };
                Composite2.move = function(compositeA, objects, compositeB) {
                  Composite2.remove(compositeA, objects);
                  Composite2.add(compositeB, objects);
                  return compositeA;
                };
                Composite2.rebase = function(composite) {
                  var objects = Composite2.allBodies(composite).concat(Composite2.allConstraints(composite)).concat(Composite2.allComposites(composite));
                  for (var i = 0; i < objects.length; i++) {
                    objects[i].id = Common2.nextId();
                  }
                  return composite;
                };
                Composite2.translate = function(composite, translation, recursive) {
                  var bodies = recursive ? Composite2.allBodies(composite) : composite.bodies;
                  for (var i = 0; i < bodies.length; i++) {
                    Body2.translate(bodies[i], translation);
                  }
                  return composite;
                };
                Composite2.rotate = function(composite, rotation, point, recursive) {
                  var cos = Math.cos(rotation), sin = Math.sin(rotation), bodies = recursive ? Composite2.allBodies(composite) : composite.bodies;
                  for (var i = 0; i < bodies.length; i++) {
                    var body = bodies[i], dx = body.position.x - point.x, dy = body.position.y - point.y;
                    Body2.setPosition(body, {
                      x: point.x + (dx * cos - dy * sin),
                      y: point.y + (dx * sin + dy * cos)
                    });
                    Body2.rotate(body, rotation);
                  }
                  return composite;
                };
                Composite2.scale = function(composite, scaleX, scaleY, point, recursive) {
                  var bodies = recursive ? Composite2.allBodies(composite) : composite.bodies;
                  for (var i = 0; i < bodies.length; i++) {
                    var body = bodies[i], dx = body.position.x - point.x, dy = body.position.y - point.y;
                    Body2.setPosition(body, {
                      x: point.x + dx * scaleX,
                      y: point.y + dy * scaleY
                    });
                    Body2.scale(body, scaleX, scaleY);
                  }
                  return composite;
                };
                Composite2.bounds = function(composite) {
                  var bodies = Composite2.allBodies(composite), vertices = [];
                  for (var i = 0; i < bodies.length; i += 1) {
                    var body = bodies[i];
                    vertices.push(body.bounds.min, body.bounds.max);
                  }
                  return Bounds.create(vertices);
                };
              })();
            }),
            /* 7 */
            /***/
            (function(module2, exports2, __webpack_require__) {
              var Sleeping = {};
              module2.exports = Sleeping;
              var Body2 = __webpack_require__(4);
              var Events2 = __webpack_require__(5);
              var Common2 = __webpack_require__(0);
              (function() {
                Sleeping._motionWakeThreshold = 0.18;
                Sleeping._motionSleepThreshold = 0.08;
                Sleeping._minBias = 0.9;
                Sleeping.update = function(bodies, delta) {
                  var timeScale = delta / Common2._baseDelta, motionSleepThreshold = Sleeping._motionSleepThreshold;
                  for (var i = 0; i < bodies.length; i++) {
                    var body = bodies[i], speed = Body2.getSpeed(body), angularSpeed = Body2.getAngularSpeed(body), motion = speed * speed + angularSpeed * angularSpeed;
                    if (body.force.x !== 0 || body.force.y !== 0) {
                      Sleeping.set(body, false);
                      continue;
                    }
                    var minMotion = Math.min(body.motion, motion), maxMotion = Math.max(body.motion, motion);
                    body.motion = Sleeping._minBias * minMotion + (1 - Sleeping._minBias) * maxMotion;
                    if (body.sleepThreshold > 0 && body.motion < motionSleepThreshold) {
                      body.sleepCounter += 1;
                      if (body.sleepCounter >= body.sleepThreshold / timeScale) {
                        Sleeping.set(body, true);
                      }
                    } else if (body.sleepCounter > 0) {
                      body.sleepCounter -= 1;
                    }
                  }
                };
                Sleeping.afterCollisions = function(pairs) {
                  var motionSleepThreshold = Sleeping._motionSleepThreshold;
                  for (var i = 0; i < pairs.length; i++) {
                    var pair = pairs[i];
                    if (!pair.isActive)
                      continue;
                    var collision = pair.collision, bodyA = collision.bodyA.parent, bodyB = collision.bodyB.parent;
                    if (bodyA.isSleeping && bodyB.isSleeping || bodyA.isStatic || bodyB.isStatic)
                      continue;
                    if (bodyA.isSleeping || bodyB.isSleeping) {
                      var sleepingBody = bodyA.isSleeping && !bodyA.isStatic ? bodyA : bodyB, movingBody = sleepingBody === bodyA ? bodyB : bodyA;
                      if (!sleepingBody.isStatic && movingBody.motion > motionSleepThreshold) {
                        Sleeping.set(sleepingBody, false);
                      }
                    }
                  }
                };
                Sleeping.set = function(body, isSleeping) {
                  var wasSleeping = body.isSleeping;
                  if (isSleeping) {
                    body.isSleeping = true;
                    body.sleepCounter = body.sleepThreshold;
                    body.positionImpulse.x = 0;
                    body.positionImpulse.y = 0;
                    body.positionPrev.x = body.position.x;
                    body.positionPrev.y = body.position.y;
                    body.anglePrev = body.angle;
                    body.speed = 0;
                    body.angularSpeed = 0;
                    body.motion = 0;
                    if (!wasSleeping) {
                      Events2.trigger(body, "sleepStart");
                    }
                  } else {
                    body.isSleeping = false;
                    body.sleepCounter = 0;
                    if (wasSleeping) {
                      Events2.trigger(body, "sleepEnd");
                    }
                  }
                };
              })();
            }),
            /* 8 */
            /***/
            (function(module2, exports2, __webpack_require__) {
              var Collision = {};
              module2.exports = Collision;
              var Vertices = __webpack_require__(3);
              var Pair = __webpack_require__(9);
              (function() {
                var _supports = [];
                var _overlapAB = {
                  overlap: 0,
                  axis: null
                };
                var _overlapBA = {
                  overlap: 0,
                  axis: null
                };
                Collision.create = function(bodyA, bodyB) {
                  return {
                    pair: null,
                    collided: false,
                    bodyA,
                    bodyB,
                    parentA: bodyA.parent,
                    parentB: bodyB.parent,
                    depth: 0,
                    normal: { x: 0, y: 0 },
                    tangent: { x: 0, y: 0 },
                    penetration: { x: 0, y: 0 },
                    supports: [null, null],
                    supportCount: 0
                  };
                };
                Collision.collides = function(bodyA, bodyB, pairs) {
                  Collision._overlapAxes(_overlapAB, bodyA.vertices, bodyB.vertices, bodyA.axes);
                  if (_overlapAB.overlap <= 0) {
                    return null;
                  }
                  Collision._overlapAxes(_overlapBA, bodyB.vertices, bodyA.vertices, bodyB.axes);
                  if (_overlapBA.overlap <= 0) {
                    return null;
                  }
                  var pair = pairs && pairs.table[Pair.id(bodyA, bodyB)], collision;
                  if (!pair) {
                    collision = Collision.create(bodyA, bodyB);
                    collision.collided = true;
                    collision.bodyA = bodyA.id < bodyB.id ? bodyA : bodyB;
                    collision.bodyB = bodyA.id < bodyB.id ? bodyB : bodyA;
                    collision.parentA = collision.bodyA.parent;
                    collision.parentB = collision.bodyB.parent;
                  } else {
                    collision = pair.collision;
                  }
                  bodyA = collision.bodyA;
                  bodyB = collision.bodyB;
                  var minOverlap;
                  if (_overlapAB.overlap < _overlapBA.overlap) {
                    minOverlap = _overlapAB;
                  } else {
                    minOverlap = _overlapBA;
                  }
                  var normal = collision.normal, tangent = collision.tangent, penetration = collision.penetration, supports = collision.supports, depth = minOverlap.overlap, minAxis = minOverlap.axis, normalX = minAxis.x, normalY = minAxis.y, deltaX = bodyB.position.x - bodyA.position.x, deltaY = bodyB.position.y - bodyA.position.y;
                  if (normalX * deltaX + normalY * deltaY >= 0) {
                    normalX = -normalX;
                    normalY = -normalY;
                  }
                  normal.x = normalX;
                  normal.y = normalY;
                  tangent.x = -normalY;
                  tangent.y = normalX;
                  penetration.x = normalX * depth;
                  penetration.y = normalY * depth;
                  collision.depth = depth;
                  var supportsB = Collision._findSupports(bodyA, bodyB, normal, 1), supportCount = 0;
                  if (Vertices.contains(bodyA.vertices, supportsB[0])) {
                    supports[supportCount++] = supportsB[0];
                  }
                  if (Vertices.contains(bodyA.vertices, supportsB[1])) {
                    supports[supportCount++] = supportsB[1];
                  }
                  if (supportCount < 2) {
                    var supportsA = Collision._findSupports(bodyB, bodyA, normal, -1);
                    if (Vertices.contains(bodyB.vertices, supportsA[0])) {
                      supports[supportCount++] = supportsA[0];
                    }
                    if (supportCount < 2 && Vertices.contains(bodyB.vertices, supportsA[1])) {
                      supports[supportCount++] = supportsA[1];
                    }
                  }
                  if (supportCount === 0) {
                    supports[supportCount++] = supportsB[0];
                  }
                  collision.supportCount = supportCount;
                  return collision;
                };
                Collision._overlapAxes = function(result, verticesA, verticesB, axes) {
                  var verticesALength = verticesA.length, verticesBLength = verticesB.length, verticesAX = verticesA[0].x, verticesAY = verticesA[0].y, verticesBX = verticesB[0].x, verticesBY = verticesB[0].y, axesLength = axes.length, overlapMin = Number.MAX_VALUE, overlapAxisNumber = 0, overlap, overlapAB, overlapBA, dot, i, j;
                  for (i = 0; i < axesLength; i++) {
                    var axis = axes[i], axisX = axis.x, axisY = axis.y, minA = verticesAX * axisX + verticesAY * axisY, minB = verticesBX * axisX + verticesBY * axisY, maxA = minA, maxB = minB;
                    for (j = 1; j < verticesALength; j += 1) {
                      dot = verticesA[j].x * axisX + verticesA[j].y * axisY;
                      if (dot > maxA) {
                        maxA = dot;
                      } else if (dot < minA) {
                        minA = dot;
                      }
                    }
                    for (j = 1; j < verticesBLength; j += 1) {
                      dot = verticesB[j].x * axisX + verticesB[j].y * axisY;
                      if (dot > maxB) {
                        maxB = dot;
                      } else if (dot < minB) {
                        minB = dot;
                      }
                    }
                    overlapAB = maxA - minB;
                    overlapBA = maxB - minA;
                    overlap = overlapAB < overlapBA ? overlapAB : overlapBA;
                    if (overlap < overlapMin) {
                      overlapMin = overlap;
                      overlapAxisNumber = i;
                      if (overlap <= 0) {
                        break;
                      }
                    }
                  }
                  result.axis = axes[overlapAxisNumber];
                  result.overlap = overlapMin;
                };
                Collision._findSupports = function(bodyA, bodyB, normal, direction) {
                  var vertices = bodyB.vertices, verticesLength = vertices.length, bodyAPositionX = bodyA.position.x, bodyAPositionY = bodyA.position.y, normalX = normal.x * direction, normalY = normal.y * direction, vertexA = vertices[0], vertexB = vertexA, nearestDistance = normalX * (bodyAPositionX - vertexB.x) + normalY * (bodyAPositionY - vertexB.y), vertexC, distance, j;
                  for (j = 1; j < verticesLength; j += 1) {
                    vertexB = vertices[j];
                    distance = normalX * (bodyAPositionX - vertexB.x) + normalY * (bodyAPositionY - vertexB.y);
                    if (distance < nearestDistance) {
                      nearestDistance = distance;
                      vertexA = vertexB;
                    }
                  }
                  vertexC = vertices[(verticesLength + vertexA.index - 1) % verticesLength];
                  nearestDistance = normalX * (bodyAPositionX - vertexC.x) + normalY * (bodyAPositionY - vertexC.y);
                  vertexB = vertices[(vertexA.index + 1) % verticesLength];
                  if (normalX * (bodyAPositionX - vertexB.x) + normalY * (bodyAPositionY - vertexB.y) < nearestDistance) {
                    _supports[0] = vertexA;
                    _supports[1] = vertexB;
                    return _supports;
                  }
                  _supports[0] = vertexA;
                  _supports[1] = vertexC;
                  return _supports;
                };
              })();
            }),
            /* 9 */
            /***/
            (function(module2, exports2, __webpack_require__) {
              var Pair = {};
              module2.exports = Pair;
              var Contact = __webpack_require__(16);
              (function() {
                Pair.create = function(collision, timestamp) {
                  var bodyA = collision.bodyA, bodyB = collision.bodyB;
                  var pair = {
                    id: Pair.id(bodyA, bodyB),
                    bodyA,
                    bodyB,
                    collision,
                    contacts: [Contact.create(), Contact.create()],
                    contactCount: 0,
                    separation: 0,
                    isActive: true,
                    isSensor: bodyA.isSensor || bodyB.isSensor,
                    timeCreated: timestamp,
                    timeUpdated: timestamp,
                    inverseMass: 0,
                    friction: 0,
                    frictionStatic: 0,
                    restitution: 0,
                    slop: 0
                  };
                  Pair.update(pair, collision, timestamp);
                  return pair;
                };
                Pair.update = function(pair, collision, timestamp) {
                  var supports = collision.supports, supportCount = collision.supportCount, contacts = pair.contacts, parentA = collision.parentA, parentB = collision.parentB;
                  pair.isActive = true;
                  pair.timeUpdated = timestamp;
                  pair.collision = collision;
                  pair.separation = collision.depth;
                  pair.inverseMass = parentA.inverseMass + parentB.inverseMass;
                  pair.friction = parentA.friction < parentB.friction ? parentA.friction : parentB.friction;
                  pair.frictionStatic = parentA.frictionStatic > parentB.frictionStatic ? parentA.frictionStatic : parentB.frictionStatic;
                  pair.restitution = parentA.restitution > parentB.restitution ? parentA.restitution : parentB.restitution;
                  pair.slop = parentA.slop > parentB.slop ? parentA.slop : parentB.slop;
                  pair.contactCount = supportCount;
                  collision.pair = pair;
                  var supportA = supports[0], contactA = contacts[0], supportB = supports[1], contactB = contacts[1];
                  if (contactB.vertex === supportA || contactA.vertex === supportB) {
                    contacts[1] = contactA;
                    contacts[0] = contactA = contactB;
                    contactB = contacts[1];
                  }
                  contactA.vertex = supportA;
                  contactB.vertex = supportB;
                };
                Pair.setActive = function(pair, isActive, timestamp) {
                  if (isActive) {
                    pair.isActive = true;
                    pair.timeUpdated = timestamp;
                  } else {
                    pair.isActive = false;
                    pair.contactCount = 0;
                  }
                };
                Pair.id = function(bodyA, bodyB) {
                  return bodyA.id < bodyB.id ? bodyA.id.toString(36) + ":" + bodyB.id.toString(36) : bodyB.id.toString(36) + ":" + bodyA.id.toString(36);
                };
              })();
            }),
            /* 10 */
            /***/
            (function(module2, exports2, __webpack_require__) {
              var Constraint = {};
              module2.exports = Constraint;
              var Vertices = __webpack_require__(3);
              var Vector2 = __webpack_require__(2);
              var Sleeping = __webpack_require__(7);
              var Bounds = __webpack_require__(1);
              var Axes = __webpack_require__(11);
              var Common2 = __webpack_require__(0);
              (function() {
                Constraint._warming = 0.4;
                Constraint._torqueDampen = 1;
                Constraint._minLength = 1e-6;
                Constraint.create = function(options) {
                  var constraint = options;
                  if (constraint.bodyA && !constraint.pointA)
                    constraint.pointA = { x: 0, y: 0 };
                  if (constraint.bodyB && !constraint.pointB)
                    constraint.pointB = { x: 0, y: 0 };
                  var initialPointA = constraint.bodyA ? Vector2.add(constraint.bodyA.position, constraint.pointA) : constraint.pointA, initialPointB = constraint.bodyB ? Vector2.add(constraint.bodyB.position, constraint.pointB) : constraint.pointB, length = Vector2.magnitude(Vector2.sub(initialPointA, initialPointB));
                  constraint.length = typeof constraint.length !== "undefined" ? constraint.length : length;
                  constraint.id = constraint.id || Common2.nextId();
                  constraint.label = constraint.label || "Constraint";
                  constraint.type = "constraint";
                  constraint.stiffness = constraint.stiffness || (constraint.length > 0 ? 1 : 0.7);
                  constraint.damping = constraint.damping || 0;
                  constraint.angularStiffness = constraint.angularStiffness || 0;
                  constraint.angleA = constraint.bodyA ? constraint.bodyA.angle : constraint.angleA;
                  constraint.angleB = constraint.bodyB ? constraint.bodyB.angle : constraint.angleB;
                  constraint.plugin = {};
                  var render2 = {
                    visible: true,
                    lineWidth: 2,
                    strokeStyle: "#ffffff",
                    type: "line",
                    anchors: true
                  };
                  if (constraint.length === 0 && constraint.stiffness > 0.1) {
                    render2.type = "pin";
                    render2.anchors = false;
                  } else if (constraint.stiffness < 0.9) {
                    render2.type = "spring";
                  }
                  constraint.render = Common2.extend(render2, constraint.render);
                  return constraint;
                };
                Constraint.preSolveAll = function(bodies) {
                  for (var i = 0; i < bodies.length; i += 1) {
                    var body = bodies[i], impulse = body.constraintImpulse;
                    if (body.isStatic || impulse.x === 0 && impulse.y === 0 && impulse.angle === 0) {
                      continue;
                    }
                    body.position.x += impulse.x;
                    body.position.y += impulse.y;
                    body.angle += impulse.angle;
                  }
                };
                Constraint.solveAll = function(constraints, delta) {
                  var timeScale = Common2.clamp(delta / Common2._baseDelta, 0, 1);
                  for (var i = 0; i < constraints.length; i += 1) {
                    var constraint = constraints[i], fixedA = !constraint.bodyA || constraint.bodyA && constraint.bodyA.isStatic, fixedB = !constraint.bodyB || constraint.bodyB && constraint.bodyB.isStatic;
                    if (fixedA || fixedB) {
                      Constraint.solve(constraints[i], timeScale);
                    }
                  }
                  for (i = 0; i < constraints.length; i += 1) {
                    constraint = constraints[i];
                    fixedA = !constraint.bodyA || constraint.bodyA && constraint.bodyA.isStatic;
                    fixedB = !constraint.bodyB || constraint.bodyB && constraint.bodyB.isStatic;
                    if (!fixedA && !fixedB) {
                      Constraint.solve(constraints[i], timeScale);
                    }
                  }
                };
                Constraint.solve = function(constraint, timeScale) {
                  var bodyA = constraint.bodyA, bodyB = constraint.bodyB, pointA = constraint.pointA, pointB = constraint.pointB;
                  if (!bodyA && !bodyB)
                    return;
                  if (bodyA && !bodyA.isStatic) {
                    Vector2.rotate(pointA, bodyA.angle - constraint.angleA, pointA);
                    constraint.angleA = bodyA.angle;
                  }
                  if (bodyB && !bodyB.isStatic) {
                    Vector2.rotate(pointB, bodyB.angle - constraint.angleB, pointB);
                    constraint.angleB = bodyB.angle;
                  }
                  var pointAWorld = pointA, pointBWorld = pointB;
                  if (bodyA) pointAWorld = Vector2.add(bodyA.position, pointA);
                  if (bodyB) pointBWorld = Vector2.add(bodyB.position, pointB);
                  if (!pointAWorld || !pointBWorld)
                    return;
                  var delta = Vector2.sub(pointAWorld, pointBWorld), currentLength = Vector2.magnitude(delta);
                  if (currentLength < Constraint._minLength) {
                    currentLength = Constraint._minLength;
                  }
                  var difference = (currentLength - constraint.length) / currentLength, isRigid = constraint.stiffness >= 1 || constraint.length === 0, stiffness = isRigid ? constraint.stiffness * timeScale : constraint.stiffness * timeScale * timeScale, damping = constraint.damping * timeScale, force = Vector2.mult(delta, difference * stiffness), massTotal = (bodyA ? bodyA.inverseMass : 0) + (bodyB ? bodyB.inverseMass : 0), inertiaTotal = (bodyA ? bodyA.inverseInertia : 0) + (bodyB ? bodyB.inverseInertia : 0), resistanceTotal = massTotal + inertiaTotal, torque, share, normal, normalVelocity, relativeVelocity;
                  if (damping > 0) {
                    var zero = Vector2.create();
                    normal = Vector2.div(delta, currentLength);
                    relativeVelocity = Vector2.sub(
                      bodyB && Vector2.sub(bodyB.position, bodyB.positionPrev) || zero,
                      bodyA && Vector2.sub(bodyA.position, bodyA.positionPrev) || zero
                    );
                    normalVelocity = Vector2.dot(normal, relativeVelocity);
                  }
                  if (bodyA && !bodyA.isStatic) {
                    share = bodyA.inverseMass / massTotal;
                    bodyA.constraintImpulse.x -= force.x * share;
                    bodyA.constraintImpulse.y -= force.y * share;
                    bodyA.position.x -= force.x * share;
                    bodyA.position.y -= force.y * share;
                    if (damping > 0) {
                      bodyA.positionPrev.x -= damping * normal.x * normalVelocity * share;
                      bodyA.positionPrev.y -= damping * normal.y * normalVelocity * share;
                    }
                    torque = Vector2.cross(pointA, force) / resistanceTotal * Constraint._torqueDampen * bodyA.inverseInertia * (1 - constraint.angularStiffness);
                    bodyA.constraintImpulse.angle -= torque;
                    bodyA.angle -= torque;
                  }
                  if (bodyB && !bodyB.isStatic) {
                    share = bodyB.inverseMass / massTotal;
                    bodyB.constraintImpulse.x += force.x * share;
                    bodyB.constraintImpulse.y += force.y * share;
                    bodyB.position.x += force.x * share;
                    bodyB.position.y += force.y * share;
                    if (damping > 0) {
                      bodyB.positionPrev.x += damping * normal.x * normalVelocity * share;
                      bodyB.positionPrev.y += damping * normal.y * normalVelocity * share;
                    }
                    torque = Vector2.cross(pointB, force) / resistanceTotal * Constraint._torqueDampen * bodyB.inverseInertia * (1 - constraint.angularStiffness);
                    bodyB.constraintImpulse.angle += torque;
                    bodyB.angle += torque;
                  }
                };
                Constraint.postSolveAll = function(bodies) {
                  for (var i = 0; i < bodies.length; i++) {
                    var body = bodies[i], impulse = body.constraintImpulse;
                    if (body.isStatic || impulse.x === 0 && impulse.y === 0 && impulse.angle === 0) {
                      continue;
                    }
                    Sleeping.set(body, false);
                    for (var j = 0; j < body.parts.length; j++) {
                      var part = body.parts[j];
                      Vertices.translate(part.vertices, impulse);
                      if (j > 0) {
                        part.position.x += impulse.x;
                        part.position.y += impulse.y;
                      }
                      if (impulse.angle !== 0) {
                        Vertices.rotate(part.vertices, impulse.angle, body.position);
                        Axes.rotate(part.axes, impulse.angle);
                        if (j > 0) {
                          Vector2.rotateAbout(part.position, impulse.angle, body.position, part.position);
                        }
                      }
                      Bounds.update(part.bounds, part.vertices, body.velocity);
                    }
                    impulse.angle *= Constraint._warming;
                    impulse.x *= Constraint._warming;
                    impulse.y *= Constraint._warming;
                  }
                };
                Constraint.pointAWorld = function(constraint) {
                  return {
                    x: (constraint.bodyA ? constraint.bodyA.position.x : 0) + (constraint.pointA ? constraint.pointA.x : 0),
                    y: (constraint.bodyA ? constraint.bodyA.position.y : 0) + (constraint.pointA ? constraint.pointA.y : 0)
                  };
                };
                Constraint.pointBWorld = function(constraint) {
                  return {
                    x: (constraint.bodyB ? constraint.bodyB.position.x : 0) + (constraint.pointB ? constraint.pointB.x : 0),
                    y: (constraint.bodyB ? constraint.bodyB.position.y : 0) + (constraint.pointB ? constraint.pointB.y : 0)
                  };
                };
                Constraint.currentLength = function(constraint) {
                  var pointAX = (constraint.bodyA ? constraint.bodyA.position.x : 0) + (constraint.pointA ? constraint.pointA.x : 0);
                  var pointAY = (constraint.bodyA ? constraint.bodyA.position.y : 0) + (constraint.pointA ? constraint.pointA.y : 0);
                  var pointBX = (constraint.bodyB ? constraint.bodyB.position.x : 0) + (constraint.pointB ? constraint.pointB.x : 0);
                  var pointBY = (constraint.bodyB ? constraint.bodyB.position.y : 0) + (constraint.pointB ? constraint.pointB.y : 0);
                  var deltaX = pointAX - pointBX;
                  var deltaY = pointAY - pointBY;
                  return Math.sqrt(deltaX * deltaX + deltaY * deltaY);
                };
              })();
            }),
            /* 11 */
            /***/
            (function(module2, exports2, __webpack_require__) {
              var Axes = {};
              module2.exports = Axes;
              var Vector2 = __webpack_require__(2);
              var Common2 = __webpack_require__(0);
              (function() {
                Axes.fromVertices = function(vertices) {
                  var axes = {};
                  for (var i = 0; i < vertices.length; i++) {
                    var j = (i + 1) % vertices.length, normal = Vector2.normalise({
                      x: vertices[j].y - vertices[i].y,
                      y: vertices[i].x - vertices[j].x
                    }), gradient = normal.y === 0 ? Infinity : normal.x / normal.y;
                    gradient = gradient.toFixed(3).toString();
                    axes[gradient] = normal;
                  }
                  return Common2.values(axes);
                };
                Axes.rotate = function(axes, angle) {
                  if (angle === 0)
                    return;
                  var cos = Math.cos(angle), sin = Math.sin(angle);
                  for (var i = 0; i < axes.length; i++) {
                    var axis = axes[i], xx;
                    xx = axis.x * cos - axis.y * sin;
                    axis.y = axis.x * sin + axis.y * cos;
                    axis.x = xx;
                  }
                };
              })();
            }),
            /* 12 */
            /***/
            (function(module2, exports2, __webpack_require__) {
              var Bodies2 = {};
              module2.exports = Bodies2;
              var Vertices = __webpack_require__(3);
              var Common2 = __webpack_require__(0);
              var Body2 = __webpack_require__(4);
              var Bounds = __webpack_require__(1);
              var Vector2 = __webpack_require__(2);
              (function() {
                Bodies2.rectangle = function(x, y, width, height, options) {
                  options = options || {};
                  var rectangle = {
                    label: "Rectangle Body",
                    position: { x, y },
                    vertices: Vertices.fromPath("L 0 0 L " + width + " 0 L " + width + " " + height + " L 0 " + height)
                  };
                  if (options.chamfer) {
                    var chamfer = options.chamfer;
                    rectangle.vertices = Vertices.chamfer(
                      rectangle.vertices,
                      chamfer.radius,
                      chamfer.quality,
                      chamfer.qualityMin,
                      chamfer.qualityMax
                    );
                    delete options.chamfer;
                  }
                  return Body2.create(Common2.extend({}, rectangle, options));
                };
                Bodies2.trapezoid = function(x, y, width, height, slope, options) {
                  options = options || {};
                  if (slope >= 1) {
                    Common2.warn("Bodies.trapezoid: slope parameter must be < 1.");
                  }
                  slope *= 0.5;
                  var roof = (1 - slope * 2) * width;
                  var x1 = width * slope, x2 = x1 + roof, x3 = x2 + x1, verticesPath;
                  if (slope < 0.5) {
                    verticesPath = "L 0 0 L " + x1 + " " + -height + " L " + x2 + " " + -height + " L " + x3 + " 0";
                  } else {
                    verticesPath = "L 0 0 L " + x2 + " " + -height + " L " + x3 + " 0";
                  }
                  var trapezoid = {
                    label: "Trapezoid Body",
                    position: { x, y },
                    vertices: Vertices.fromPath(verticesPath)
                  };
                  if (options.chamfer) {
                    var chamfer = options.chamfer;
                    trapezoid.vertices = Vertices.chamfer(
                      trapezoid.vertices,
                      chamfer.radius,
                      chamfer.quality,
                      chamfer.qualityMin,
                      chamfer.qualityMax
                    );
                    delete options.chamfer;
                  }
                  return Body2.create(Common2.extend({}, trapezoid, options));
                };
                Bodies2.circle = function(x, y, radius, options, maxSides) {
                  options = options || {};
                  var circle = {
                    label: "Circle Body",
                    circleRadius: radius
                  };
                  maxSides = maxSides || 25;
                  var sides = Math.ceil(Math.max(10, Math.min(maxSides, radius)));
                  if (sides % 2 === 1)
                    sides += 1;
                  return Bodies2.polygon(x, y, sides, radius, Common2.extend({}, circle, options));
                };
                Bodies2.polygon = function(x, y, sides, radius, options) {
                  options = options || {};
                  if (sides < 3)
                    return Bodies2.circle(x, y, radius, options);
                  var theta = 2 * Math.PI / sides, path = "", offset = theta * 0.5;
                  for (var i = 0; i < sides; i += 1) {
                    var angle = offset + i * theta, xx = Math.cos(angle) * radius, yy = Math.sin(angle) * radius;
                    path += "L " + xx.toFixed(3) + " " + yy.toFixed(3) + " ";
                  }
                  var polygon = {
                    label: "Polygon Body",
                    position: { x, y },
                    vertices: Vertices.fromPath(path)
                  };
                  if (options.chamfer) {
                    var chamfer = options.chamfer;
                    polygon.vertices = Vertices.chamfer(
                      polygon.vertices,
                      chamfer.radius,
                      chamfer.quality,
                      chamfer.qualityMin,
                      chamfer.qualityMax
                    );
                    delete options.chamfer;
                  }
                  return Body2.create(Common2.extend({}, polygon, options));
                };
                Bodies2.fromVertices = function(x, y, vertexSets, options, flagInternal, removeCollinear, minimumArea, removeDuplicatePoints) {
                  var decomp = Common2.getDecomp(), canDecomp, body, parts, isConvex, isConcave, vertices, i, j, k, v, z;
                  canDecomp = Boolean(decomp && decomp.quickDecomp);
                  options = options || {};
                  parts = [];
                  flagInternal = typeof flagInternal !== "undefined" ? flagInternal : false;
                  removeCollinear = typeof removeCollinear !== "undefined" ? removeCollinear : 0.01;
                  minimumArea = typeof minimumArea !== "undefined" ? minimumArea : 10;
                  removeDuplicatePoints = typeof removeDuplicatePoints !== "undefined" ? removeDuplicatePoints : 0.01;
                  if (!Common2.isArray(vertexSets[0])) {
                    vertexSets = [vertexSets];
                  }
                  for (v = 0; v < vertexSets.length; v += 1) {
                    vertices = vertexSets[v];
                    isConvex = Vertices.isConvex(vertices);
                    isConcave = !isConvex;
                    if (isConcave && !canDecomp) {
                      Common2.warnOnce(
                        "Bodies.fromVertices: Install the 'poly-decomp' library and use Common.setDecomp or provide 'decomp' as a global to decompose concave vertices."
                      );
                    }
                    if (isConvex || !canDecomp) {
                      if (isConvex) {
                        vertices = Vertices.clockwiseSort(vertices);
                      } else {
                        vertices = Vertices.hull(vertices);
                      }
                      parts.push({
                        position: { x, y },
                        vertices
                      });
                    } else {
                      var concave = vertices.map(function(vertex) {
                        return [vertex.x, vertex.y];
                      });
                      decomp.makeCCW(concave);
                      if (removeCollinear !== false)
                        decomp.removeCollinearPoints(concave, removeCollinear);
                      if (removeDuplicatePoints !== false && decomp.removeDuplicatePoints)
                        decomp.removeDuplicatePoints(concave, removeDuplicatePoints);
                      var decomposed = decomp.quickDecomp(concave);
                      for (i = 0; i < decomposed.length; i++) {
                        var chunk = decomposed[i];
                        var chunkVertices = chunk.map(function(vertices2) {
                          return {
                            x: vertices2[0],
                            y: vertices2[1]
                          };
                        });
                        if (minimumArea > 0 && Vertices.area(chunkVertices) < minimumArea)
                          continue;
                        parts.push({
                          position: Vertices.centre(chunkVertices),
                          vertices: chunkVertices
                        });
                      }
                    }
                  }
                  for (i = 0; i < parts.length; i++) {
                    parts[i] = Body2.create(Common2.extend(parts[i], options));
                  }
                  if (flagInternal) {
                    var coincident_max_dist = 5;
                    for (i = 0; i < parts.length; i++) {
                      var partA = parts[i];
                      for (j = i + 1; j < parts.length; j++) {
                        var partB = parts[j];
                        if (Bounds.overlaps(partA.bounds, partB.bounds)) {
                          var pav = partA.vertices, pbv = partB.vertices;
                          for (k = 0; k < partA.vertices.length; k++) {
                            for (z = 0; z < partB.vertices.length; z++) {
                              var da = Vector2.magnitudeSquared(Vector2.sub(pav[(k + 1) % pav.length], pbv[z])), db = Vector2.magnitudeSquared(Vector2.sub(pav[k], pbv[(z + 1) % pbv.length]));
                              if (da < coincident_max_dist && db < coincident_max_dist) {
                                pav[k].isInternal = true;
                                pbv[z].isInternal = true;
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                  if (parts.length > 1) {
                    body = Body2.create(Common2.extend({ parts: parts.slice(0) }, options));
                    Body2.setPosition(body, { x, y });
                    return body;
                  } else {
                    return parts[0];
                  }
                };
              })();
            }),
            /* 13 */
            /***/
            (function(module2, exports2, __webpack_require__) {
              var Detector = {};
              module2.exports = Detector;
              var Common2 = __webpack_require__(0);
              var Collision = __webpack_require__(8);
              (function() {
                Detector.create = function(options) {
                  var defaults = {
                    bodies: [],
                    collisions: [],
                    pairs: null
                  };
                  return Common2.extend(defaults, options);
                };
                Detector.setBodies = function(detector, bodies) {
                  detector.bodies = bodies.slice(0);
                };
                Detector.clear = function(detector) {
                  detector.bodies = [];
                  detector.collisions = [];
                };
                Detector.collisions = function(detector) {
                  var pairs = detector.pairs, bodies = detector.bodies, bodiesLength = bodies.length, canCollide = Detector.canCollide, collides = Collision.collides, collisions = detector.collisions, collisionIndex = 0, i, j;
                  bodies.sort(Detector._compareBoundsX);
                  for (i = 0; i < bodiesLength; i++) {
                    var bodyA = bodies[i], boundsA = bodyA.bounds, boundXMax = bodyA.bounds.max.x, boundYMax = bodyA.bounds.max.y, boundYMin = bodyA.bounds.min.y, bodyAStatic = bodyA.isStatic || bodyA.isSleeping, partsALength = bodyA.parts.length, partsASingle = partsALength === 1;
                    for (j = i + 1; j < bodiesLength; j++) {
                      var bodyB = bodies[j], boundsB = bodyB.bounds;
                      if (boundsB.min.x > boundXMax) {
                        break;
                      }
                      if (boundYMax < boundsB.min.y || boundYMin > boundsB.max.y) {
                        continue;
                      }
                      if (bodyAStatic && (bodyB.isStatic || bodyB.isSleeping)) {
                        continue;
                      }
                      if (!canCollide(bodyA.collisionFilter, bodyB.collisionFilter)) {
                        continue;
                      }
                      var partsBLength = bodyB.parts.length;
                      if (partsASingle && partsBLength === 1) {
                        var collision = collides(bodyA, bodyB, pairs);
                        if (collision) {
                          collisions[collisionIndex++] = collision;
                        }
                      } else {
                        var partsAStart = partsALength > 1 ? 1 : 0, partsBStart = partsBLength > 1 ? 1 : 0;
                        for (var k = partsAStart; k < partsALength; k++) {
                          var partA = bodyA.parts[k], boundsA = partA.bounds;
                          for (var z = partsBStart; z < partsBLength; z++) {
                            var partB = bodyB.parts[z], boundsB = partB.bounds;
                            if (boundsA.min.x > boundsB.max.x || boundsA.max.x < boundsB.min.x || boundsA.max.y < boundsB.min.y || boundsA.min.y > boundsB.max.y) {
                              continue;
                            }
                            var collision = collides(partA, partB, pairs);
                            if (collision) {
                              collisions[collisionIndex++] = collision;
                            }
                          }
                        }
                      }
                    }
                  }
                  if (collisions.length !== collisionIndex) {
                    collisions.length = collisionIndex;
                  }
                  return collisions;
                };
                Detector.canCollide = function(filterA, filterB) {
                  if (filterA.group === filterB.group && filterA.group !== 0)
                    return filterA.group > 0;
                  return (filterA.mask & filterB.category) !== 0 && (filterB.mask & filterA.category) !== 0;
                };
                Detector._compareBoundsX = function(bodyA, bodyB) {
                  return bodyA.bounds.min.x - bodyB.bounds.min.x;
                };
              })();
            }),
            /* 14 */
            /***/
            (function(module2, exports2, __webpack_require__) {
              var Mouse = {};
              module2.exports = Mouse;
              var Common2 = __webpack_require__(0);
              (function() {
                Mouse.create = function(element) {
                  var mouse = {};
                  if (!element) {
                    Common2.log("Mouse.create: element was undefined, defaulting to document.body", "warn");
                  }
                  mouse.element = element || document.body;
                  mouse.absolute = { x: 0, y: 0 };
                  mouse.position = { x: 0, y: 0 };
                  mouse.mousedownPosition = { x: 0, y: 0 };
                  mouse.mouseupPosition = { x: 0, y: 0 };
                  mouse.offset = { x: 0, y: 0 };
                  mouse.scale = { x: 1, y: 1 };
                  mouse.wheelDelta = 0;
                  mouse.button = -1;
                  mouse.pixelRatio = parseInt(mouse.element.getAttribute("data-pixel-ratio"), 10) || 1;
                  mouse.sourceEvents = {
                    mousemove: null,
                    mousedown: null,
                    mouseup: null,
                    mousewheel: null
                  };
                  mouse.mousemove = function(event) {
                    var position = Mouse._getRelativeMousePosition(event, mouse.element, mouse.pixelRatio), touches = event.changedTouches;
                    if (touches) {
                      mouse.button = 0;
                      event.preventDefault();
                    }
                    mouse.absolute.x = position.x;
                    mouse.absolute.y = position.y;
                    mouse.position.x = mouse.absolute.x * mouse.scale.x + mouse.offset.x;
                    mouse.position.y = mouse.absolute.y * mouse.scale.y + mouse.offset.y;
                    mouse.sourceEvents.mousemove = event;
                  };
                  mouse.mousedown = function(event) {
                    var position = Mouse._getRelativeMousePosition(event, mouse.element, mouse.pixelRatio), touches = event.changedTouches;
                    if (touches) {
                      mouse.button = 0;
                      event.preventDefault();
                    } else {
                      mouse.button = event.button;
                    }
                    mouse.absolute.x = position.x;
                    mouse.absolute.y = position.y;
                    mouse.position.x = mouse.absolute.x * mouse.scale.x + mouse.offset.x;
                    mouse.position.y = mouse.absolute.y * mouse.scale.y + mouse.offset.y;
                    mouse.mousedownPosition.x = mouse.position.x;
                    mouse.mousedownPosition.y = mouse.position.y;
                    mouse.sourceEvents.mousedown = event;
                  };
                  mouse.mouseup = function(event) {
                    var position = Mouse._getRelativeMousePosition(event, mouse.element, mouse.pixelRatio), touches = event.changedTouches;
                    if (touches) {
                      event.preventDefault();
                    }
                    mouse.button = -1;
                    mouse.absolute.x = position.x;
                    mouse.absolute.y = position.y;
                    mouse.position.x = mouse.absolute.x * mouse.scale.x + mouse.offset.x;
                    mouse.position.y = mouse.absolute.y * mouse.scale.y + mouse.offset.y;
                    mouse.mouseupPosition.x = mouse.position.x;
                    mouse.mouseupPosition.y = mouse.position.y;
                    mouse.sourceEvents.mouseup = event;
                  };
                  mouse.mousewheel = function(event) {
                    mouse.wheelDelta = Math.max(-1, Math.min(1, event.wheelDelta || -event.detail));
                    event.preventDefault();
                    mouse.sourceEvents.mousewheel = event;
                  };
                  Mouse.setElement(mouse, mouse.element);
                  return mouse;
                };
                Mouse.setElement = function(mouse, element) {
                  mouse.element = element;
                  element.addEventListener("mousemove", mouse.mousemove, { passive: true });
                  element.addEventListener("mousedown", mouse.mousedown, { passive: true });
                  element.addEventListener("mouseup", mouse.mouseup, { passive: true });
                  element.addEventListener("wheel", mouse.mousewheel, { passive: false });
                  element.addEventListener("touchmove", mouse.mousemove, { passive: false });
                  element.addEventListener("touchstart", mouse.mousedown, { passive: false });
                  element.addEventListener("touchend", mouse.mouseup, { passive: false });
                };
                Mouse.clearSourceEvents = function(mouse) {
                  mouse.sourceEvents.mousemove = null;
                  mouse.sourceEvents.mousedown = null;
                  mouse.sourceEvents.mouseup = null;
                  mouse.sourceEvents.mousewheel = null;
                  mouse.wheelDelta = 0;
                };
                Mouse.setOffset = function(mouse, offset) {
                  mouse.offset.x = offset.x;
                  mouse.offset.y = offset.y;
                  mouse.position.x = mouse.absolute.x * mouse.scale.x + mouse.offset.x;
                  mouse.position.y = mouse.absolute.y * mouse.scale.y + mouse.offset.y;
                };
                Mouse.setScale = function(mouse, scale) {
                  mouse.scale.x = scale.x;
                  mouse.scale.y = scale.y;
                  mouse.position.x = mouse.absolute.x * mouse.scale.x + mouse.offset.x;
                  mouse.position.y = mouse.absolute.y * mouse.scale.y + mouse.offset.y;
                };
                Mouse._getRelativeMousePosition = function(event, element, pixelRatio) {
                  var elementBounds = element.getBoundingClientRect(), rootNode = document.documentElement || document.body.parentNode || document.body, scrollX = window.pageXOffset !== void 0 ? window.pageXOffset : rootNode.scrollLeft, scrollY = window.pageYOffset !== void 0 ? window.pageYOffset : rootNode.scrollTop, touches = event.changedTouches, x, y;
                  if (touches) {
                    x = touches[0].pageX - elementBounds.left - scrollX;
                    y = touches[0].pageY - elementBounds.top - scrollY;
                  } else {
                    x = event.pageX - elementBounds.left - scrollX;
                    y = event.pageY - elementBounds.top - scrollY;
                  }
                  return {
                    x: x / (element.clientWidth / (element.width || element.clientWidth) * pixelRatio),
                    y: y / (element.clientHeight / (element.height || element.clientHeight) * pixelRatio)
                  };
                };
              })();
            }),
            /* 15 */
            /***/
            (function(module2, exports2, __webpack_require__) {
              var Plugin = {};
              module2.exports = Plugin;
              var Common2 = __webpack_require__(0);
              (function() {
                Plugin._registry = {};
                Plugin.register = function(plugin) {
                  if (!Plugin.isPlugin(plugin)) {
                    Common2.warn("Plugin.register:", Plugin.toString(plugin), "does not implement all required fields.");
                  }
                  if (plugin.name in Plugin._registry) {
                    var registered = Plugin._registry[plugin.name], pluginVersion = Plugin.versionParse(plugin.version).number, registeredVersion = Plugin.versionParse(registered.version).number;
                    if (pluginVersion > registeredVersion) {
                      Common2.warn("Plugin.register:", Plugin.toString(registered), "was upgraded to", Plugin.toString(plugin));
                      Plugin._registry[plugin.name] = plugin;
                    } else if (pluginVersion < registeredVersion) {
                      Common2.warn("Plugin.register:", Plugin.toString(registered), "can not be downgraded to", Plugin.toString(plugin));
                    } else if (plugin !== registered) {
                      Common2.warn("Plugin.register:", Plugin.toString(plugin), "is already registered to different plugin object");
                    }
                  } else {
                    Plugin._registry[plugin.name] = plugin;
                  }
                  return plugin;
                };
                Plugin.resolve = function(dependency) {
                  return Plugin._registry[Plugin.dependencyParse(dependency).name];
                };
                Plugin.toString = function(plugin) {
                  return typeof plugin === "string" ? plugin : (plugin.name || "anonymous") + "@" + (plugin.version || plugin.range || "0.0.0");
                };
                Plugin.isPlugin = function(obj) {
                  return obj && obj.name && obj.version && obj.install;
                };
                Plugin.isUsed = function(module3, name) {
                  return module3.used.indexOf(name) > -1;
                };
                Plugin.isFor = function(plugin, module3) {
                  var parsed = plugin.for && Plugin.dependencyParse(plugin.for);
                  return !plugin.for || module3.name === parsed.name && Plugin.versionSatisfies(module3.version, parsed.range);
                };
                Plugin.use = function(module3, plugins) {
                  module3.uses = (module3.uses || []).concat(plugins || []);
                  if (module3.uses.length === 0) {
                    Common2.warn("Plugin.use:", Plugin.toString(module3), "does not specify any dependencies to install.");
                    return;
                  }
                  var dependencies = Plugin.dependencies(module3), sortedDependencies = Common2.topologicalSort(dependencies), status = [];
                  for (var i = 0; i < sortedDependencies.length; i += 1) {
                    if (sortedDependencies[i] === module3.name) {
                      continue;
                    }
                    var plugin = Plugin.resolve(sortedDependencies[i]);
                    if (!plugin) {
                      status.push("\u274C " + sortedDependencies[i]);
                      continue;
                    }
                    if (Plugin.isUsed(module3, plugin.name)) {
                      continue;
                    }
                    if (!Plugin.isFor(plugin, module3)) {
                      Common2.warn("Plugin.use:", Plugin.toString(plugin), "is for", plugin.for, "but installed on", Plugin.toString(module3) + ".");
                      plugin._warned = true;
                    }
                    if (plugin.install) {
                      plugin.install(module3);
                    } else {
                      Common2.warn("Plugin.use:", Plugin.toString(plugin), "does not specify an install function.");
                      plugin._warned = true;
                    }
                    if (plugin._warned) {
                      status.push("\u{1F536} " + Plugin.toString(plugin));
                      delete plugin._warned;
                    } else {
                      status.push("\u2705 " + Plugin.toString(plugin));
                    }
                    module3.used.push(plugin.name);
                  }
                  if (status.length > 0) {
                    Common2.info(status.join("  "));
                  }
                };
                Plugin.dependencies = function(module3, tracked) {
                  var parsedBase = Plugin.dependencyParse(module3), name = parsedBase.name;
                  tracked = tracked || {};
                  if (name in tracked) {
                    return;
                  }
                  module3 = Plugin.resolve(module3) || module3;
                  tracked[name] = Common2.map(module3.uses || [], function(dependency) {
                    if (Plugin.isPlugin(dependency)) {
                      Plugin.register(dependency);
                    }
                    var parsed = Plugin.dependencyParse(dependency), resolved = Plugin.resolve(dependency);
                    if (resolved && !Plugin.versionSatisfies(resolved.version, parsed.range)) {
                      Common2.warn(
                        "Plugin.dependencies:",
                        Plugin.toString(resolved),
                        "does not satisfy",
                        Plugin.toString(parsed),
                        "used by",
                        Plugin.toString(parsedBase) + "."
                      );
                      resolved._warned = true;
                      module3._warned = true;
                    } else if (!resolved) {
                      Common2.warn(
                        "Plugin.dependencies:",
                        Plugin.toString(dependency),
                        "used by",
                        Plugin.toString(parsedBase),
                        "could not be resolved."
                      );
                      module3._warned = true;
                    }
                    return parsed.name;
                  });
                  for (var i = 0; i < tracked[name].length; i += 1) {
                    Plugin.dependencies(tracked[name][i], tracked);
                  }
                  return tracked;
                };
                Plugin.dependencyParse = function(dependency) {
                  if (Common2.isString(dependency)) {
                    var pattern = /^[\w-]+(@(\*|[\^~]?\d+\.\d+\.\d+(-[0-9A-Za-z-+]+)?))?$/;
                    if (!pattern.test(dependency)) {
                      Common2.warn("Plugin.dependencyParse:", dependency, "is not a valid dependency string.");
                    }
                    return {
                      name: dependency.split("@")[0],
                      range: dependency.split("@")[1] || "*"
                    };
                  }
                  return {
                    name: dependency.name,
                    range: dependency.range || dependency.version
                  };
                };
                Plugin.versionParse = function(range) {
                  var pattern = /^(\*)|(\^|~|>=|>)?\s*((\d+)\.(\d+)\.(\d+))(-[0-9A-Za-z-+]+)?$/;
                  if (!pattern.test(range)) {
                    Common2.warn("Plugin.versionParse:", range, "is not a valid version or range.");
                  }
                  var parts = pattern.exec(range);
                  var major = Number(parts[4]);
                  var minor = Number(parts[5]);
                  var patch = Number(parts[6]);
                  return {
                    isRange: Boolean(parts[1] || parts[2]),
                    version: parts[3],
                    range,
                    operator: parts[1] || parts[2] || "",
                    major,
                    minor,
                    patch,
                    parts: [major, minor, patch],
                    prerelease: parts[7],
                    number: major * 1e8 + minor * 1e4 + patch
                  };
                };
                Plugin.versionSatisfies = function(version, range) {
                  range = range || "*";
                  var r = Plugin.versionParse(range), v = Plugin.versionParse(version);
                  if (r.isRange) {
                    if (r.operator === "*" || version === "*") {
                      return true;
                    }
                    if (r.operator === ">") {
                      return v.number > r.number;
                    }
                    if (r.operator === ">=") {
                      return v.number >= r.number;
                    }
                    if (r.operator === "~") {
                      return v.major === r.major && v.minor === r.minor && v.patch >= r.patch;
                    }
                    if (r.operator === "^") {
                      if (r.major > 0) {
                        return v.major === r.major && v.number >= r.number;
                      }
                      if (r.minor > 0) {
                        return v.minor === r.minor && v.patch >= r.patch;
                      }
                      return v.patch === r.patch;
                    }
                  }
                  return version === range || version === "*";
                };
              })();
            }),
            /* 16 */
            /***/
            (function(module2, exports2) {
              var Contact = {};
              module2.exports = Contact;
              (function() {
                Contact.create = function(vertex) {
                  return {
                    vertex,
                    normalImpulse: 0,
                    tangentImpulse: 0
                  };
                };
              })();
            }),
            /* 17 */
            /***/
            (function(module2, exports2, __webpack_require__) {
              var Engine2 = {};
              module2.exports = Engine2;
              var Sleeping = __webpack_require__(7);
              var Resolver = __webpack_require__(18);
              var Detector = __webpack_require__(13);
              var Pairs = __webpack_require__(19);
              var Events2 = __webpack_require__(5);
              var Composite2 = __webpack_require__(6);
              var Constraint = __webpack_require__(10);
              var Common2 = __webpack_require__(0);
              var Body2 = __webpack_require__(4);
              (function() {
                Engine2._deltaMax = 1e3 / 60;
                Engine2.create = function(options) {
                  options = options || {};
                  var defaults = {
                    positionIterations: 6,
                    velocityIterations: 4,
                    constraintIterations: 2,
                    enableSleeping: false,
                    events: [],
                    plugin: {},
                    gravity: {
                      x: 0,
                      y: 1,
                      scale: 1e-3
                    },
                    timing: {
                      timestamp: 0,
                      timeScale: 1,
                      lastDelta: 0,
                      lastElapsed: 0,
                      lastUpdatesPerFrame: 0
                    }
                  };
                  var engine = Common2.extend(defaults, options);
                  engine.world = options.world || Composite2.create({ label: "World" });
                  engine.pairs = options.pairs || Pairs.create();
                  engine.detector = options.detector || Detector.create();
                  engine.detector.pairs = engine.pairs;
                  engine.grid = { buckets: [] };
                  engine.world.gravity = engine.gravity;
                  engine.broadphase = engine.grid;
                  engine.metrics = {};
                  return engine;
                };
                Engine2.update = function(engine, delta) {
                  var startTime = Common2.now();
                  var world = engine.world, detector = engine.detector, pairs = engine.pairs, timing = engine.timing, timestamp = timing.timestamp, i;
                  if (delta > Engine2._deltaMax) {
                    Common2.warnOnce(
                      "Matter.Engine.update: delta argument is recommended to be less than or equal to",
                      Engine2._deltaMax.toFixed(3),
                      "ms."
                    );
                  }
                  delta = typeof delta !== "undefined" ? delta : Common2._baseDelta;
                  delta *= timing.timeScale;
                  timing.timestamp += delta;
                  timing.lastDelta = delta;
                  var event = {
                    timestamp: timing.timestamp,
                    delta
                  };
                  Events2.trigger(engine, "beforeUpdate", event);
                  var allBodies = Composite2.allBodies(world), allConstraints = Composite2.allConstraints(world);
                  if (world.isModified) {
                    Detector.setBodies(detector, allBodies);
                    Composite2.setModified(world, false, false, true);
                  }
                  if (engine.enableSleeping)
                    Sleeping.update(allBodies, delta);
                  Engine2._bodiesApplyGravity(allBodies, engine.gravity);
                  if (delta > 0) {
                    Engine2._bodiesUpdate(allBodies, delta);
                  }
                  Events2.trigger(engine, "beforeSolve", event);
                  Constraint.preSolveAll(allBodies);
                  for (i = 0; i < engine.constraintIterations; i++) {
                    Constraint.solveAll(allConstraints, delta);
                  }
                  Constraint.postSolveAll(allBodies);
                  var collisions = Detector.collisions(detector);
                  Pairs.update(pairs, collisions, timestamp);
                  if (engine.enableSleeping)
                    Sleeping.afterCollisions(pairs.list);
                  if (pairs.collisionStart.length > 0) {
                    Events2.trigger(engine, "collisionStart", {
                      pairs: pairs.collisionStart,
                      timestamp: timing.timestamp,
                      delta
                    });
                  }
                  var positionDamping = Common2.clamp(20 / engine.positionIterations, 0, 1);
                  Resolver.preSolvePosition(pairs.list);
                  for (i = 0; i < engine.positionIterations; i++) {
                    Resolver.solvePosition(pairs.list, delta, positionDamping);
                  }
                  Resolver.postSolvePosition(allBodies);
                  Constraint.preSolveAll(allBodies);
                  for (i = 0; i < engine.constraintIterations; i++) {
                    Constraint.solveAll(allConstraints, delta);
                  }
                  Constraint.postSolveAll(allBodies);
                  Resolver.preSolveVelocity(pairs.list);
                  for (i = 0; i < engine.velocityIterations; i++) {
                    Resolver.solveVelocity(pairs.list, delta);
                  }
                  Engine2._bodiesUpdateVelocities(allBodies);
                  if (pairs.collisionActive.length > 0) {
                    Events2.trigger(engine, "collisionActive", {
                      pairs: pairs.collisionActive,
                      timestamp: timing.timestamp,
                      delta
                    });
                  }
                  if (pairs.collisionEnd.length > 0) {
                    Events2.trigger(engine, "collisionEnd", {
                      pairs: pairs.collisionEnd,
                      timestamp: timing.timestamp,
                      delta
                    });
                  }
                  Engine2._bodiesClearForces(allBodies);
                  Events2.trigger(engine, "afterUpdate", event);
                  engine.timing.lastElapsed = Common2.now() - startTime;
                  return engine;
                };
                Engine2.merge = function(engineA, engineB) {
                  Common2.extend(engineA, engineB);
                  if (engineB.world) {
                    engineA.world = engineB.world;
                    Engine2.clear(engineA);
                    var bodies = Composite2.allBodies(engineA.world);
                    for (var i = 0; i < bodies.length; i++) {
                      var body = bodies[i];
                      Sleeping.set(body, false);
                      body.id = Common2.nextId();
                    }
                  }
                };
                Engine2.clear = function(engine) {
                  Pairs.clear(engine.pairs);
                  Detector.clear(engine.detector);
                };
                Engine2._bodiesClearForces = function(bodies) {
                  var bodiesLength = bodies.length;
                  for (var i = 0; i < bodiesLength; i++) {
                    var body = bodies[i];
                    body.force.x = 0;
                    body.force.y = 0;
                    body.torque = 0;
                  }
                };
                Engine2._bodiesApplyGravity = function(bodies, gravity) {
                  var gravityScale = typeof gravity.scale !== "undefined" ? gravity.scale : 1e-3, bodiesLength = bodies.length;
                  if (gravity.x === 0 && gravity.y === 0 || gravityScale === 0) {
                    return;
                  }
                  for (var i = 0; i < bodiesLength; i++) {
                    var body = bodies[i];
                    if (body.isStatic || body.isSleeping)
                      continue;
                    body.force.y += body.mass * gravity.y * gravityScale;
                    body.force.x += body.mass * gravity.x * gravityScale;
                  }
                };
                Engine2._bodiesUpdate = function(bodies, delta) {
                  var bodiesLength = bodies.length;
                  for (var i = 0; i < bodiesLength; i++) {
                    var body = bodies[i];
                    if (body.isStatic || body.isSleeping)
                      continue;
                    Body2.update(body, delta);
                  }
                };
                Engine2._bodiesUpdateVelocities = function(bodies) {
                  var bodiesLength = bodies.length;
                  for (var i = 0; i < bodiesLength; i++) {
                    Body2.updateVelocities(bodies[i]);
                  }
                };
              })();
            }),
            /* 18 */
            /***/
            (function(module2, exports2, __webpack_require__) {
              var Resolver = {};
              module2.exports = Resolver;
              var Vertices = __webpack_require__(3);
              var Common2 = __webpack_require__(0);
              var Bounds = __webpack_require__(1);
              (function() {
                Resolver._restingThresh = 2;
                Resolver._restingThreshTangent = Math.sqrt(6);
                Resolver._positionDampen = 0.9;
                Resolver._positionWarming = 0.8;
                Resolver._frictionNormalMultiplier = 5;
                Resolver._frictionMaxStatic = Number.MAX_VALUE;
                Resolver.preSolvePosition = function(pairs) {
                  var i, pair, contactCount, pairsLength = pairs.length;
                  for (i = 0; i < pairsLength; i++) {
                    pair = pairs[i];
                    if (!pair.isActive)
                      continue;
                    contactCount = pair.contactCount;
                    pair.collision.parentA.totalContacts += contactCount;
                    pair.collision.parentB.totalContacts += contactCount;
                  }
                };
                Resolver.solvePosition = function(pairs, delta, damping) {
                  var i, pair, collision, bodyA, bodyB, normal, contactShare, positionImpulse, positionDampen = Resolver._positionDampen * (damping || 1), slopDampen = Common2.clamp(delta / Common2._baseDelta, 0, 1), pairsLength = pairs.length;
                  for (i = 0; i < pairsLength; i++) {
                    pair = pairs[i];
                    if (!pair.isActive || pair.isSensor)
                      continue;
                    collision = pair.collision;
                    bodyA = collision.parentA;
                    bodyB = collision.parentB;
                    normal = collision.normal;
                    pair.separation = collision.depth + normal.x * (bodyB.positionImpulse.x - bodyA.positionImpulse.x) + normal.y * (bodyB.positionImpulse.y - bodyA.positionImpulse.y);
                  }
                  for (i = 0; i < pairsLength; i++) {
                    pair = pairs[i];
                    if (!pair.isActive || pair.isSensor)
                      continue;
                    collision = pair.collision;
                    bodyA = collision.parentA;
                    bodyB = collision.parentB;
                    normal = collision.normal;
                    positionImpulse = pair.separation - pair.slop * slopDampen;
                    if (bodyA.isStatic || bodyB.isStatic)
                      positionImpulse *= 2;
                    if (!(bodyA.isStatic || bodyA.isSleeping)) {
                      contactShare = positionDampen / bodyA.totalContacts;
                      bodyA.positionImpulse.x += normal.x * positionImpulse * contactShare;
                      bodyA.positionImpulse.y += normal.y * positionImpulse * contactShare;
                    }
                    if (!(bodyB.isStatic || bodyB.isSleeping)) {
                      contactShare = positionDampen / bodyB.totalContacts;
                      bodyB.positionImpulse.x -= normal.x * positionImpulse * contactShare;
                      bodyB.positionImpulse.y -= normal.y * positionImpulse * contactShare;
                    }
                  }
                };
                Resolver.postSolvePosition = function(bodies) {
                  var positionWarming = Resolver._positionWarming, bodiesLength = bodies.length, verticesTranslate = Vertices.translate, boundsUpdate = Bounds.update;
                  for (var i = 0; i < bodiesLength; i++) {
                    var body = bodies[i], positionImpulse = body.positionImpulse, positionImpulseX = positionImpulse.x, positionImpulseY = positionImpulse.y, velocity = body.velocity;
                    body.totalContacts = 0;
                    if (positionImpulseX !== 0 || positionImpulseY !== 0) {
                      for (var j = 0; j < body.parts.length; j++) {
                        var part = body.parts[j];
                        verticesTranslate(part.vertices, positionImpulse);
                        boundsUpdate(part.bounds, part.vertices, velocity);
                        part.position.x += positionImpulseX;
                        part.position.y += positionImpulseY;
                      }
                      body.positionPrev.x += positionImpulseX;
                      body.positionPrev.y += positionImpulseY;
                      if (positionImpulseX * velocity.x + positionImpulseY * velocity.y < 0) {
                        positionImpulse.x = 0;
                        positionImpulse.y = 0;
                      } else {
                        positionImpulse.x *= positionWarming;
                        positionImpulse.y *= positionWarming;
                      }
                    }
                  }
                };
                Resolver.preSolveVelocity = function(pairs) {
                  var pairsLength = pairs.length, i, j;
                  for (i = 0; i < pairsLength; i++) {
                    var pair = pairs[i];
                    if (!pair.isActive || pair.isSensor)
                      continue;
                    var contacts = pair.contacts, contactCount = pair.contactCount, collision = pair.collision, bodyA = collision.parentA, bodyB = collision.parentB, normal = collision.normal, tangent = collision.tangent;
                    for (j = 0; j < contactCount; j++) {
                      var contact = contacts[j], contactVertex = contact.vertex, normalImpulse = contact.normalImpulse, tangentImpulse = contact.tangentImpulse;
                      if (normalImpulse !== 0 || tangentImpulse !== 0) {
                        var impulseX = normal.x * normalImpulse + tangent.x * tangentImpulse, impulseY = normal.y * normalImpulse + tangent.y * tangentImpulse;
                        if (!(bodyA.isStatic || bodyA.isSleeping)) {
                          bodyA.positionPrev.x += impulseX * bodyA.inverseMass;
                          bodyA.positionPrev.y += impulseY * bodyA.inverseMass;
                          bodyA.anglePrev += bodyA.inverseInertia * ((contactVertex.x - bodyA.position.x) * impulseY - (contactVertex.y - bodyA.position.y) * impulseX);
                        }
                        if (!(bodyB.isStatic || bodyB.isSleeping)) {
                          bodyB.positionPrev.x -= impulseX * bodyB.inverseMass;
                          bodyB.positionPrev.y -= impulseY * bodyB.inverseMass;
                          bodyB.anglePrev -= bodyB.inverseInertia * ((contactVertex.x - bodyB.position.x) * impulseY - (contactVertex.y - bodyB.position.y) * impulseX);
                        }
                      }
                    }
                  }
                };
                Resolver.solveVelocity = function(pairs, delta) {
                  var timeScale = delta / Common2._baseDelta, timeScaleSquared = timeScale * timeScale, timeScaleCubed = timeScaleSquared * timeScale, restingThresh = -Resolver._restingThresh * timeScale, restingThreshTangent = Resolver._restingThreshTangent, frictionNormalMultiplier = Resolver._frictionNormalMultiplier * timeScale, frictionMaxStatic = Resolver._frictionMaxStatic, pairsLength = pairs.length, tangentImpulse, maxFriction, i, j;
                  for (i = 0; i < pairsLength; i++) {
                    var pair = pairs[i];
                    if (!pair.isActive || pair.isSensor)
                      continue;
                    var collision = pair.collision, bodyA = collision.parentA, bodyB = collision.parentB, normalX = collision.normal.x, normalY = collision.normal.y, tangentX = collision.tangent.x, tangentY = collision.tangent.y, inverseMassTotal = pair.inverseMass, friction = pair.friction * pair.frictionStatic * frictionNormalMultiplier, contacts = pair.contacts, contactCount = pair.contactCount, contactShare = 1 / contactCount;
                    var bodyAVelocityX = bodyA.position.x - bodyA.positionPrev.x, bodyAVelocityY = bodyA.position.y - bodyA.positionPrev.y, bodyAAngularVelocity = bodyA.angle - bodyA.anglePrev, bodyBVelocityX = bodyB.position.x - bodyB.positionPrev.x, bodyBVelocityY = bodyB.position.y - bodyB.positionPrev.y, bodyBAngularVelocity = bodyB.angle - bodyB.anglePrev;
                    for (j = 0; j < contactCount; j++) {
                      var contact = contacts[j], contactVertex = contact.vertex;
                      var offsetAX = contactVertex.x - bodyA.position.x, offsetAY = contactVertex.y - bodyA.position.y, offsetBX = contactVertex.x - bodyB.position.x, offsetBY = contactVertex.y - bodyB.position.y;
                      var velocityPointAX = bodyAVelocityX - offsetAY * bodyAAngularVelocity, velocityPointAY = bodyAVelocityY + offsetAX * bodyAAngularVelocity, velocityPointBX = bodyBVelocityX - offsetBY * bodyBAngularVelocity, velocityPointBY = bodyBVelocityY + offsetBX * bodyBAngularVelocity;
                      var relativeVelocityX = velocityPointAX - velocityPointBX, relativeVelocityY = velocityPointAY - velocityPointBY;
                      var normalVelocity = normalX * relativeVelocityX + normalY * relativeVelocityY, tangentVelocity = tangentX * relativeVelocityX + tangentY * relativeVelocityY;
                      var normalOverlap = pair.separation + normalVelocity;
                      var normalForce = Math.min(normalOverlap, 1);
                      normalForce = normalOverlap < 0 ? 0 : normalForce;
                      var frictionLimit = normalForce * friction;
                      if (tangentVelocity < -frictionLimit || tangentVelocity > frictionLimit) {
                        maxFriction = tangentVelocity > 0 ? tangentVelocity : -tangentVelocity;
                        tangentImpulse = pair.friction * (tangentVelocity > 0 ? 1 : -1) * timeScaleCubed;
                        if (tangentImpulse < -maxFriction) {
                          tangentImpulse = -maxFriction;
                        } else if (tangentImpulse > maxFriction) {
                          tangentImpulse = maxFriction;
                        }
                      } else {
                        tangentImpulse = tangentVelocity;
                        maxFriction = frictionMaxStatic;
                      }
                      var oAcN = offsetAX * normalY - offsetAY * normalX, oBcN = offsetBX * normalY - offsetBY * normalX, share = contactShare / (inverseMassTotal + bodyA.inverseInertia * oAcN * oAcN + bodyB.inverseInertia * oBcN * oBcN);
                      var normalImpulse = (1 + pair.restitution) * normalVelocity * share;
                      tangentImpulse *= share;
                      if (normalVelocity < restingThresh) {
                        contact.normalImpulse = 0;
                      } else {
                        var contactNormalImpulse = contact.normalImpulse;
                        contact.normalImpulse += normalImpulse;
                        if (contact.normalImpulse > 0) contact.normalImpulse = 0;
                        normalImpulse = contact.normalImpulse - contactNormalImpulse;
                      }
                      if (tangentVelocity < -restingThreshTangent || tangentVelocity > restingThreshTangent) {
                        contact.tangentImpulse = 0;
                      } else {
                        var contactTangentImpulse = contact.tangentImpulse;
                        contact.tangentImpulse += tangentImpulse;
                        if (contact.tangentImpulse < -maxFriction) contact.tangentImpulse = -maxFriction;
                        if (contact.tangentImpulse > maxFriction) contact.tangentImpulse = maxFriction;
                        tangentImpulse = contact.tangentImpulse - contactTangentImpulse;
                      }
                      var impulseX = normalX * normalImpulse + tangentX * tangentImpulse, impulseY = normalY * normalImpulse + tangentY * tangentImpulse;
                      if (!(bodyA.isStatic || bodyA.isSleeping)) {
                        bodyA.positionPrev.x += impulseX * bodyA.inverseMass;
                        bodyA.positionPrev.y += impulseY * bodyA.inverseMass;
                        bodyA.anglePrev += (offsetAX * impulseY - offsetAY * impulseX) * bodyA.inverseInertia;
                      }
                      if (!(bodyB.isStatic || bodyB.isSleeping)) {
                        bodyB.positionPrev.x -= impulseX * bodyB.inverseMass;
                        bodyB.positionPrev.y -= impulseY * bodyB.inverseMass;
                        bodyB.anglePrev -= (offsetBX * impulseY - offsetBY * impulseX) * bodyB.inverseInertia;
                      }
                    }
                  }
                };
              })();
            }),
            /* 19 */
            /***/
            (function(module2, exports2, __webpack_require__) {
              var Pairs = {};
              module2.exports = Pairs;
              var Pair = __webpack_require__(9);
              var Common2 = __webpack_require__(0);
              (function() {
                Pairs.create = function(options) {
                  return Common2.extend({
                    table: {},
                    list: [],
                    collisionStart: [],
                    collisionActive: [],
                    collisionEnd: []
                  }, options);
                };
                Pairs.update = function(pairs, collisions, timestamp) {
                  var pairUpdate = Pair.update, pairCreate = Pair.create, pairSetActive = Pair.setActive, pairsTable = pairs.table, pairsList = pairs.list, pairsListLength = pairsList.length, pairsListIndex = pairsListLength, collisionStart = pairs.collisionStart, collisionEnd = pairs.collisionEnd, collisionActive = pairs.collisionActive, collisionsLength = collisions.length, collisionStartIndex = 0, collisionEndIndex = 0, collisionActiveIndex = 0, collision, pair, i;
                  for (i = 0; i < collisionsLength; i++) {
                    collision = collisions[i];
                    pair = collision.pair;
                    if (pair) {
                      if (pair.isActive) {
                        collisionActive[collisionActiveIndex++] = pair;
                      }
                      pairUpdate(pair, collision, timestamp);
                    } else {
                      pair = pairCreate(collision, timestamp);
                      pairsTable[pair.id] = pair;
                      collisionStart[collisionStartIndex++] = pair;
                      pairsList[pairsListIndex++] = pair;
                    }
                  }
                  pairsListIndex = 0;
                  pairsListLength = pairsList.length;
                  for (i = 0; i < pairsListLength; i++) {
                    pair = pairsList[i];
                    if (pair.timeUpdated >= timestamp) {
                      pairsList[pairsListIndex++] = pair;
                    } else {
                      pairSetActive(pair, false, timestamp);
                      if (pair.collision.bodyA.sleepCounter > 0 && pair.collision.bodyB.sleepCounter > 0) {
                        pairsList[pairsListIndex++] = pair;
                      } else {
                        collisionEnd[collisionEndIndex++] = pair;
                        delete pairsTable[pair.id];
                      }
                    }
                  }
                  if (pairsList.length !== pairsListIndex) {
                    pairsList.length = pairsListIndex;
                  }
                  if (collisionStart.length !== collisionStartIndex) {
                    collisionStart.length = collisionStartIndex;
                  }
                  if (collisionEnd.length !== collisionEndIndex) {
                    collisionEnd.length = collisionEndIndex;
                  }
                  if (collisionActive.length !== collisionActiveIndex) {
                    collisionActive.length = collisionActiveIndex;
                  }
                };
                Pairs.clear = function(pairs) {
                  pairs.table = {};
                  pairs.list.length = 0;
                  pairs.collisionStart.length = 0;
                  pairs.collisionActive.length = 0;
                  pairs.collisionEnd.length = 0;
                  return pairs;
                };
              })();
            }),
            /* 20 */
            /***/
            (function(module2, exports2, __webpack_require__) {
              var Matter2 = module2.exports = __webpack_require__(21);
              Matter2.Axes = __webpack_require__(11);
              Matter2.Bodies = __webpack_require__(12);
              Matter2.Body = __webpack_require__(4);
              Matter2.Bounds = __webpack_require__(1);
              Matter2.Collision = __webpack_require__(8);
              Matter2.Common = __webpack_require__(0);
              Matter2.Composite = __webpack_require__(6);
              Matter2.Composites = __webpack_require__(22);
              Matter2.Constraint = __webpack_require__(10);
              Matter2.Contact = __webpack_require__(16);
              Matter2.Detector = __webpack_require__(13);
              Matter2.Engine = __webpack_require__(17);
              Matter2.Events = __webpack_require__(5);
              Matter2.Grid = __webpack_require__(23);
              Matter2.Mouse = __webpack_require__(14);
              Matter2.MouseConstraint = __webpack_require__(24);
              Matter2.Pair = __webpack_require__(9);
              Matter2.Pairs = __webpack_require__(19);
              Matter2.Plugin = __webpack_require__(15);
              Matter2.Query = __webpack_require__(25);
              Matter2.Render = __webpack_require__(26);
              Matter2.Resolver = __webpack_require__(18);
              Matter2.Runner = __webpack_require__(27);
              Matter2.SAT = __webpack_require__(28);
              Matter2.Sleeping = __webpack_require__(7);
              Matter2.Svg = __webpack_require__(29);
              Matter2.Vector = __webpack_require__(2);
              Matter2.Vertices = __webpack_require__(3);
              Matter2.World = __webpack_require__(30);
              Matter2.Engine.run = Matter2.Runner.run;
              Matter2.Common.deprecated(Matter2.Engine, "run", "Engine.run \u27A4 use Matter.Runner.run(engine) instead");
            }),
            /* 21 */
            /***/
            (function(module2, exports2, __webpack_require__) {
              var Matter2 = {};
              module2.exports = Matter2;
              var Plugin = __webpack_require__(15);
              var Common2 = __webpack_require__(0);
              (function() {
                Matter2.name = "matter-js";
                Matter2.version = true ? "0.20.0" : void 0;
                Matter2.uses = [];
                Matter2.used = [];
                Matter2.use = function() {
                  Plugin.use(Matter2, Array.prototype.slice.call(arguments));
                };
                Matter2.before = function(path, func) {
                  path = path.replace(/^Matter./, "");
                  return Common2.chainPathBefore(Matter2, path, func);
                };
                Matter2.after = function(path, func) {
                  path = path.replace(/^Matter./, "");
                  return Common2.chainPathAfter(Matter2, path, func);
                };
              })();
            }),
            /* 22 */
            /***/
            (function(module2, exports2, __webpack_require__) {
              var Composites = {};
              module2.exports = Composites;
              var Composite2 = __webpack_require__(6);
              var Constraint = __webpack_require__(10);
              var Common2 = __webpack_require__(0);
              var Body2 = __webpack_require__(4);
              var Bodies2 = __webpack_require__(12);
              var deprecated = Common2.deprecated;
              (function() {
                Composites.stack = function(x, y, columns, rows, columnGap, rowGap, callback) {
                  var stack = Composite2.create({ label: "Stack" }), currentX = x, currentY = y, lastBody, i = 0;
                  for (var row = 0; row < rows; row++) {
                    var maxHeight = 0;
                    for (var column = 0; column < columns; column++) {
                      var body = callback(currentX, currentY, column, row, lastBody, i);
                      if (body) {
                        var bodyHeight = body.bounds.max.y - body.bounds.min.y, bodyWidth = body.bounds.max.x - body.bounds.min.x;
                        if (bodyHeight > maxHeight)
                          maxHeight = bodyHeight;
                        Body2.translate(body, { x: bodyWidth * 0.5, y: bodyHeight * 0.5 });
                        currentX = body.bounds.max.x + columnGap;
                        Composite2.addBody(stack, body);
                        lastBody = body;
                        i += 1;
                      } else {
                        currentX += columnGap;
                      }
                    }
                    currentY += maxHeight + rowGap;
                    currentX = x;
                  }
                  return stack;
                };
                Composites.chain = function(composite, xOffsetA, yOffsetA, xOffsetB, yOffsetB, options) {
                  var bodies = composite.bodies;
                  for (var i = 1; i < bodies.length; i++) {
                    var bodyA = bodies[i - 1], bodyB = bodies[i], bodyAHeight = bodyA.bounds.max.y - bodyA.bounds.min.y, bodyAWidth = bodyA.bounds.max.x - bodyA.bounds.min.x, bodyBHeight = bodyB.bounds.max.y - bodyB.bounds.min.y, bodyBWidth = bodyB.bounds.max.x - bodyB.bounds.min.x;
                    var defaults = {
                      bodyA,
                      pointA: { x: bodyAWidth * xOffsetA, y: bodyAHeight * yOffsetA },
                      bodyB,
                      pointB: { x: bodyBWidth * xOffsetB, y: bodyBHeight * yOffsetB }
                    };
                    var constraint = Common2.extend(defaults, options);
                    Composite2.addConstraint(composite, Constraint.create(constraint));
                  }
                  composite.label += " Chain";
                  return composite;
                };
                Composites.mesh = function(composite, columns, rows, crossBrace, options) {
                  var bodies = composite.bodies, row, col, bodyA, bodyB, bodyC;
                  for (row = 0; row < rows; row++) {
                    for (col = 1; col < columns; col++) {
                      bodyA = bodies[col - 1 + row * columns];
                      bodyB = bodies[col + row * columns];
                      Composite2.addConstraint(composite, Constraint.create(Common2.extend({ bodyA, bodyB }, options)));
                    }
                    if (row > 0) {
                      for (col = 0; col < columns; col++) {
                        bodyA = bodies[col + (row - 1) * columns];
                        bodyB = bodies[col + row * columns];
                        Composite2.addConstraint(composite, Constraint.create(Common2.extend({ bodyA, bodyB }, options)));
                        if (crossBrace && col > 0) {
                          bodyC = bodies[col - 1 + (row - 1) * columns];
                          Composite2.addConstraint(composite, Constraint.create(Common2.extend({ bodyA: bodyC, bodyB }, options)));
                        }
                        if (crossBrace && col < columns - 1) {
                          bodyC = bodies[col + 1 + (row - 1) * columns];
                          Composite2.addConstraint(composite, Constraint.create(Common2.extend({ bodyA: bodyC, bodyB }, options)));
                        }
                      }
                    }
                  }
                  composite.label += " Mesh";
                  return composite;
                };
                Composites.pyramid = function(x, y, columns, rows, columnGap, rowGap, callback) {
                  return Composites.stack(x, y, columns, rows, columnGap, rowGap, function(stackX, stackY, column, row, lastBody, i) {
                    var actualRows = Math.min(rows, Math.ceil(columns / 2)), lastBodyWidth = lastBody ? lastBody.bounds.max.x - lastBody.bounds.min.x : 0;
                    if (row > actualRows)
                      return;
                    row = actualRows - row;
                    var start = row, end = columns - 1 - row;
                    if (column < start || column > end)
                      return;
                    if (i === 1) {
                      Body2.translate(lastBody, { x: (column + (columns % 2 === 1 ? 1 : -1)) * lastBodyWidth, y: 0 });
                    }
                    var xOffset = lastBody ? column * lastBodyWidth : 0;
                    return callback(x + xOffset + column * columnGap, stackY, column, row, lastBody, i);
                  });
                };
                Composites.newtonsCradle = function(x, y, number, size, length) {
                  var newtonsCradle = Composite2.create({ label: "Newtons Cradle" });
                  for (var i = 0; i < number; i++) {
                    var separation = 1.9, circle = Bodies2.circle(
                      x + i * (size * separation),
                      y + length,
                      size,
                      { inertia: Infinity, restitution: 1, friction: 0, frictionAir: 1e-4, slop: 1 }
                    ), constraint = Constraint.create({ pointA: { x: x + i * (size * separation), y }, bodyB: circle });
                    Composite2.addBody(newtonsCradle, circle);
                    Composite2.addConstraint(newtonsCradle, constraint);
                  }
                  return newtonsCradle;
                };
                deprecated(Composites, "newtonsCradle", "Composites.newtonsCradle \u27A4 moved to newtonsCradle example");
                Composites.car = function(x, y, width, height, wheelSize) {
                  var group = Body2.nextGroup(true), wheelBase = 20, wheelAOffset = -width * 0.5 + wheelBase, wheelBOffset = width * 0.5 - wheelBase, wheelYOffset = 0;
                  var car = Composite2.create({ label: "Car" }), body = Bodies2.rectangle(x, y, width, height, {
                    collisionFilter: {
                      group
                    },
                    chamfer: {
                      radius: height * 0.5
                    },
                    density: 2e-4
                  });
                  var wheelA = Bodies2.circle(x + wheelAOffset, y + wheelYOffset, wheelSize, {
                    collisionFilter: {
                      group
                    },
                    friction: 0.8
                  });
                  var wheelB = Bodies2.circle(x + wheelBOffset, y + wheelYOffset, wheelSize, {
                    collisionFilter: {
                      group
                    },
                    friction: 0.8
                  });
                  var axelA = Constraint.create({
                    bodyB: body,
                    pointB: { x: wheelAOffset, y: wheelYOffset },
                    bodyA: wheelA,
                    stiffness: 1,
                    length: 0
                  });
                  var axelB = Constraint.create({
                    bodyB: body,
                    pointB: { x: wheelBOffset, y: wheelYOffset },
                    bodyA: wheelB,
                    stiffness: 1,
                    length: 0
                  });
                  Composite2.addBody(car, body);
                  Composite2.addBody(car, wheelA);
                  Composite2.addBody(car, wheelB);
                  Composite2.addConstraint(car, axelA);
                  Composite2.addConstraint(car, axelB);
                  return car;
                };
                deprecated(Composites, "car", "Composites.car \u27A4 moved to car example");
                Composites.softBody = function(x, y, columns, rows, columnGap, rowGap, crossBrace, particleRadius, particleOptions, constraintOptions) {
                  particleOptions = Common2.extend({ inertia: Infinity }, particleOptions);
                  constraintOptions = Common2.extend({ stiffness: 0.2, render: { type: "line", anchors: false } }, constraintOptions);
                  var softBody = Composites.stack(x, y, columns, rows, columnGap, rowGap, function(stackX, stackY) {
                    return Bodies2.circle(stackX, stackY, particleRadius, particleOptions);
                  });
                  Composites.mesh(softBody, columns, rows, crossBrace, constraintOptions);
                  softBody.label = "Soft Body";
                  return softBody;
                };
                deprecated(Composites, "softBody", "Composites.softBody \u27A4 moved to softBody and cloth examples");
              })();
            }),
            /* 23 */
            /***/
            (function(module2, exports2, __webpack_require__) {
              var Grid = {};
              module2.exports = Grid;
              var Pair = __webpack_require__(9);
              var Common2 = __webpack_require__(0);
              var deprecated = Common2.deprecated;
              (function() {
                Grid.create = function(options) {
                  var defaults = {
                    buckets: {},
                    pairs: {},
                    pairsList: [],
                    bucketWidth: 48,
                    bucketHeight: 48
                  };
                  return Common2.extend(defaults, options);
                };
                Grid.update = function(grid, bodies, engine, forceUpdate) {
                  var i, col, row, world = engine.world, buckets = grid.buckets, bucket, bucketId, gridChanged = false;
                  for (i = 0; i < bodies.length; i++) {
                    var body = bodies[i];
                    if (body.isSleeping && !forceUpdate)
                      continue;
                    if (world.bounds && (body.bounds.max.x < world.bounds.min.x || body.bounds.min.x > world.bounds.max.x || body.bounds.max.y < world.bounds.min.y || body.bounds.min.y > world.bounds.max.y))
                      continue;
                    var newRegion = Grid._getRegion(grid, body);
                    if (!body.region || newRegion.id !== body.region.id || forceUpdate) {
                      if (!body.region || forceUpdate)
                        body.region = newRegion;
                      var union = Grid._regionUnion(newRegion, body.region);
                      for (col = union.startCol; col <= union.endCol; col++) {
                        for (row = union.startRow; row <= union.endRow; row++) {
                          bucketId = Grid._getBucketId(col, row);
                          bucket = buckets[bucketId];
                          var isInsideNewRegion = col >= newRegion.startCol && col <= newRegion.endCol && row >= newRegion.startRow && row <= newRegion.endRow;
                          var isInsideOldRegion = col >= body.region.startCol && col <= body.region.endCol && row >= body.region.startRow && row <= body.region.endRow;
                          if (!isInsideNewRegion && isInsideOldRegion) {
                            if (isInsideOldRegion) {
                              if (bucket)
                                Grid._bucketRemoveBody(grid, bucket, body);
                            }
                          }
                          if (body.region === newRegion || isInsideNewRegion && !isInsideOldRegion || forceUpdate) {
                            if (!bucket)
                              bucket = Grid._createBucket(buckets, bucketId);
                            Grid._bucketAddBody(grid, bucket, body);
                          }
                        }
                      }
                      body.region = newRegion;
                      gridChanged = true;
                    }
                  }
                  if (gridChanged)
                    grid.pairsList = Grid._createActivePairsList(grid);
                };
                deprecated(Grid, "update", "Grid.update \u27A4 replaced by Matter.Detector");
                Grid.clear = function(grid) {
                  grid.buckets = {};
                  grid.pairs = {};
                  grid.pairsList = [];
                };
                deprecated(Grid, "clear", "Grid.clear \u27A4 replaced by Matter.Detector");
                Grid._regionUnion = function(regionA, regionB) {
                  var startCol = Math.min(regionA.startCol, regionB.startCol), endCol = Math.max(regionA.endCol, regionB.endCol), startRow = Math.min(regionA.startRow, regionB.startRow), endRow = Math.max(regionA.endRow, regionB.endRow);
                  return Grid._createRegion(startCol, endCol, startRow, endRow);
                };
                Grid._getRegion = function(grid, body) {
                  var bounds = body.bounds, startCol = Math.floor(bounds.min.x / grid.bucketWidth), endCol = Math.floor(bounds.max.x / grid.bucketWidth), startRow = Math.floor(bounds.min.y / grid.bucketHeight), endRow = Math.floor(bounds.max.y / grid.bucketHeight);
                  return Grid._createRegion(startCol, endCol, startRow, endRow);
                };
                Grid._createRegion = function(startCol, endCol, startRow, endRow) {
                  return {
                    id: startCol + "," + endCol + "," + startRow + "," + endRow,
                    startCol,
                    endCol,
                    startRow,
                    endRow
                  };
                };
                Grid._getBucketId = function(column, row) {
                  return "C" + column + "R" + row;
                };
                Grid._createBucket = function(buckets, bucketId) {
                  var bucket = buckets[bucketId] = [];
                  return bucket;
                };
                Grid._bucketAddBody = function(grid, bucket, body) {
                  var gridPairs = grid.pairs, pairId = Pair.id, bucketLength = bucket.length, i;
                  for (i = 0; i < bucketLength; i++) {
                    var bodyB = bucket[i];
                    if (body.id === bodyB.id || body.isStatic && bodyB.isStatic)
                      continue;
                    var id = pairId(body, bodyB), pair = gridPairs[id];
                    if (pair) {
                      pair[2] += 1;
                    } else {
                      gridPairs[id] = [body, bodyB, 1];
                    }
                  }
                  bucket.push(body);
                };
                Grid._bucketRemoveBody = function(grid, bucket, body) {
                  var gridPairs = grid.pairs, pairId = Pair.id, i;
                  bucket.splice(Common2.indexOf(bucket, body), 1);
                  var bucketLength = bucket.length;
                  for (i = 0; i < bucketLength; i++) {
                    var pair = gridPairs[pairId(body, bucket[i])];
                    if (pair)
                      pair[2] -= 1;
                  }
                };
                Grid._createActivePairsList = function(grid) {
                  var pair, gridPairs = grid.pairs, pairKeys = Common2.keys(gridPairs), pairKeysLength = pairKeys.length, pairs = [], k;
                  for (k = 0; k < pairKeysLength; k++) {
                    pair = gridPairs[pairKeys[k]];
                    if (pair[2] > 0) {
                      pairs.push(pair);
                    } else {
                      delete gridPairs[pairKeys[k]];
                    }
                  }
                  return pairs;
                };
              })();
            }),
            /* 24 */
            /***/
            (function(module2, exports2, __webpack_require__) {
              var MouseConstraint = {};
              module2.exports = MouseConstraint;
              var Vertices = __webpack_require__(3);
              var Sleeping = __webpack_require__(7);
              var Mouse = __webpack_require__(14);
              var Events2 = __webpack_require__(5);
              var Detector = __webpack_require__(13);
              var Constraint = __webpack_require__(10);
              var Composite2 = __webpack_require__(6);
              var Common2 = __webpack_require__(0);
              var Bounds = __webpack_require__(1);
              (function() {
                MouseConstraint.create = function(engine, options) {
                  var mouse = (engine ? engine.mouse : null) || (options ? options.mouse : null);
                  if (!mouse) {
                    if (engine && engine.render && engine.render.canvas) {
                      mouse = Mouse.create(engine.render.canvas);
                    } else if (options && options.element) {
                      mouse = Mouse.create(options.element);
                    } else {
                      mouse = Mouse.create();
                      Common2.warn("MouseConstraint.create: options.mouse was undefined, options.element was undefined, may not function as expected");
                    }
                  }
                  var constraint = Constraint.create({
                    label: "Mouse Constraint",
                    pointA: mouse.position,
                    pointB: { x: 0, y: 0 },
                    length: 0.01,
                    stiffness: 0.1,
                    angularStiffness: 1,
                    render: {
                      strokeStyle: "#90EE90",
                      lineWidth: 3
                    }
                  });
                  var defaults = {
                    type: "mouseConstraint",
                    mouse,
                    element: null,
                    body: null,
                    constraint,
                    collisionFilter: {
                      category: 1,
                      mask: 4294967295,
                      group: 0
                    }
                  };
                  var mouseConstraint = Common2.extend(defaults, options);
                  Events2.on(engine, "beforeUpdate", function() {
                    var allBodies = Composite2.allBodies(engine.world);
                    MouseConstraint.update(mouseConstraint, allBodies);
                    MouseConstraint._triggerEvents(mouseConstraint);
                  });
                  return mouseConstraint;
                };
                MouseConstraint.update = function(mouseConstraint, bodies) {
                  var mouse = mouseConstraint.mouse, constraint = mouseConstraint.constraint, body = mouseConstraint.body;
                  if (mouse.button === 0) {
                    if (!constraint.bodyB) {
                      for (var i = 0; i < bodies.length; i++) {
                        body = bodies[i];
                        if (Bounds.contains(body.bounds, mouse.position) && Detector.canCollide(body.collisionFilter, mouseConstraint.collisionFilter)) {
                          for (var j = body.parts.length > 1 ? 1 : 0; j < body.parts.length; j++) {
                            var part = body.parts[j];
                            if (Vertices.contains(part.vertices, mouse.position)) {
                              constraint.pointA = mouse.position;
                              constraint.bodyB = mouseConstraint.body = body;
                              constraint.pointB = { x: mouse.position.x - body.position.x, y: mouse.position.y - body.position.y };
                              constraint.angleB = body.angle;
                              Sleeping.set(body, false);
                              Events2.trigger(mouseConstraint, "startdrag", { mouse, body });
                              break;
                            }
                          }
                        }
                      }
                    } else {
                      Sleeping.set(constraint.bodyB, false);
                      constraint.pointA = mouse.position;
                    }
                  } else {
                    constraint.bodyB = mouseConstraint.body = null;
                    constraint.pointB = null;
                    if (body)
                      Events2.trigger(mouseConstraint, "enddrag", { mouse, body });
                  }
                };
                MouseConstraint._triggerEvents = function(mouseConstraint) {
                  var mouse = mouseConstraint.mouse, mouseEvents = mouse.sourceEvents;
                  if (mouseEvents.mousemove)
                    Events2.trigger(mouseConstraint, "mousemove", { mouse });
                  if (mouseEvents.mousedown)
                    Events2.trigger(mouseConstraint, "mousedown", { mouse });
                  if (mouseEvents.mouseup)
                    Events2.trigger(mouseConstraint, "mouseup", { mouse });
                  Mouse.clearSourceEvents(mouse);
                };
              })();
            }),
            /* 25 */
            /***/
            (function(module2, exports2, __webpack_require__) {
              var Query = {};
              module2.exports = Query;
              var Vector2 = __webpack_require__(2);
              var Collision = __webpack_require__(8);
              var Bounds = __webpack_require__(1);
              var Bodies2 = __webpack_require__(12);
              var Vertices = __webpack_require__(3);
              (function() {
                Query.collides = function(body, bodies) {
                  var collisions = [], bodiesLength = bodies.length, bounds = body.bounds, collides = Collision.collides, overlaps = Bounds.overlaps;
                  for (var i = 0; i < bodiesLength; i++) {
                    var bodyA = bodies[i], partsALength = bodyA.parts.length, partsAStart = partsALength === 1 ? 0 : 1;
                    if (overlaps(bodyA.bounds, bounds)) {
                      for (var j = partsAStart; j < partsALength; j++) {
                        var part = bodyA.parts[j];
                        if (overlaps(part.bounds, bounds)) {
                          var collision = collides(part, body);
                          if (collision) {
                            collisions.push(collision);
                            break;
                          }
                        }
                      }
                    }
                  }
                  return collisions;
                };
                Query.ray = function(bodies, startPoint, endPoint, rayWidth) {
                  rayWidth = rayWidth || 1e-100;
                  var rayAngle = Vector2.angle(startPoint, endPoint), rayLength = Vector2.magnitude(Vector2.sub(startPoint, endPoint)), rayX = (endPoint.x + startPoint.x) * 0.5, rayY = (endPoint.y + startPoint.y) * 0.5, ray = Bodies2.rectangle(rayX, rayY, rayLength, rayWidth, { angle: rayAngle }), collisions = Query.collides(ray, bodies);
                  for (var i = 0; i < collisions.length; i += 1) {
                    var collision = collisions[i];
                    collision.body = collision.bodyB = collision.bodyA;
                  }
                  return collisions;
                };
                Query.region = function(bodies, bounds, outside) {
                  var result = [];
                  for (var i = 0; i < bodies.length; i++) {
                    var body = bodies[i], overlaps = Bounds.overlaps(body.bounds, bounds);
                    if (overlaps && !outside || !overlaps && outside)
                      result.push(body);
                  }
                  return result;
                };
                Query.point = function(bodies, point) {
                  var result = [];
                  for (var i = 0; i < bodies.length; i++) {
                    var body = bodies[i];
                    if (Bounds.contains(body.bounds, point)) {
                      for (var j = body.parts.length === 1 ? 0 : 1; j < body.parts.length; j++) {
                        var part = body.parts[j];
                        if (Bounds.contains(part.bounds, point) && Vertices.contains(part.vertices, point)) {
                          result.push(body);
                          break;
                        }
                      }
                    }
                  }
                  return result;
                };
              })();
            }),
            /* 26 */
            /***/
            (function(module2, exports2, __webpack_require__) {
              var Render = {};
              module2.exports = Render;
              var Body2 = __webpack_require__(4);
              var Common2 = __webpack_require__(0);
              var Composite2 = __webpack_require__(6);
              var Bounds = __webpack_require__(1);
              var Events2 = __webpack_require__(5);
              var Vector2 = __webpack_require__(2);
              var Mouse = __webpack_require__(14);
              (function() {
                var _requestAnimationFrame, _cancelAnimationFrame;
                if (typeof window !== "undefined") {
                  _requestAnimationFrame = window.requestAnimationFrame || window.webkitRequestAnimationFrame || window.mozRequestAnimationFrame || window.msRequestAnimationFrame || function(callback) {
                    window.setTimeout(function() {
                      callback(Common2.now());
                    }, 1e3 / 60);
                  };
                  _cancelAnimationFrame = window.cancelAnimationFrame || window.mozCancelAnimationFrame || window.webkitCancelAnimationFrame || window.msCancelAnimationFrame;
                }
                Render._goodFps = 30;
                Render._goodDelta = 1e3 / 60;
                Render.create = function(options) {
                  var defaults = {
                    engine: null,
                    element: null,
                    canvas: null,
                    mouse: null,
                    frameRequestId: null,
                    timing: {
                      historySize: 60,
                      delta: 0,
                      deltaHistory: [],
                      lastTime: 0,
                      lastTimestamp: 0,
                      lastElapsed: 0,
                      timestampElapsed: 0,
                      timestampElapsedHistory: [],
                      engineDeltaHistory: [],
                      engineElapsedHistory: [],
                      engineUpdatesHistory: [],
                      elapsedHistory: []
                    },
                    options: {
                      width: 800,
                      height: 600,
                      pixelRatio: 1,
                      background: "#14151f",
                      wireframeBackground: "#14151f",
                      wireframeStrokeStyle: "#bbb",
                      hasBounds: !!options.bounds,
                      enabled: true,
                      wireframes: true,
                      showSleeping: true,
                      showDebug: false,
                      showStats: false,
                      showPerformance: false,
                      showBounds: false,
                      showVelocity: false,
                      showCollisions: false,
                      showSeparations: false,
                      showAxes: false,
                      showPositions: false,
                      showAngleIndicator: false,
                      showIds: false,
                      showVertexNumbers: false,
                      showConvexHulls: false,
                      showInternalEdges: false,
                      showMousePosition: false
                    }
                  };
                  var render2 = Common2.extend(defaults, options);
                  if (render2.canvas) {
                    render2.canvas.width = render2.options.width || render2.canvas.width;
                    render2.canvas.height = render2.options.height || render2.canvas.height;
                  }
                  render2.mouse = options.mouse;
                  render2.engine = options.engine;
                  render2.canvas = render2.canvas || _createCanvas(render2.options.width, render2.options.height);
                  render2.context = render2.canvas.getContext("2d");
                  render2.textures = {};
                  render2.bounds = render2.bounds || {
                    min: {
                      x: 0,
                      y: 0
                    },
                    max: {
                      x: render2.canvas.width,
                      y: render2.canvas.height
                    }
                  };
                  render2.controller = Render;
                  render2.options.showBroadphase = false;
                  if (render2.options.pixelRatio !== 1) {
                    Render.setPixelRatio(render2, render2.options.pixelRatio);
                  }
                  if (Common2.isElement(render2.element)) {
                    render2.element.appendChild(render2.canvas);
                  }
                  return render2;
                };
                Render.run = function(render2) {
                  (function loop(time) {
                    render2.frameRequestId = _requestAnimationFrame(loop);
                    _updateTiming(render2, time);
                    Render.world(render2, time);
                    render2.context.setTransform(render2.options.pixelRatio, 0, 0, render2.options.pixelRatio, 0, 0);
                    if (render2.options.showStats || render2.options.showDebug) {
                      Render.stats(render2, render2.context, time);
                    }
                    if (render2.options.showPerformance || render2.options.showDebug) {
                      Render.performance(render2, render2.context, time);
                    }
                    render2.context.setTransform(1, 0, 0, 1, 0, 0);
                  })();
                };
                Render.stop = function(render2) {
                  _cancelAnimationFrame(render2.frameRequestId);
                };
                Render.setPixelRatio = function(render2, pixelRatio) {
                  var options = render2.options, canvas = render2.canvas;
                  if (pixelRatio === "auto") {
                    pixelRatio = _getPixelRatio(canvas);
                  }
                  options.pixelRatio = pixelRatio;
                  canvas.setAttribute("data-pixel-ratio", pixelRatio);
                  canvas.width = options.width * pixelRatio;
                  canvas.height = options.height * pixelRatio;
                  canvas.style.width = options.width + "px";
                  canvas.style.height = options.height + "px";
                };
                Render.setSize = function(render2, width, height) {
                  render2.options.width = width;
                  render2.options.height = height;
                  render2.bounds.max.x = render2.bounds.min.x + width;
                  render2.bounds.max.y = render2.bounds.min.y + height;
                  if (render2.options.pixelRatio !== 1) {
                    Render.setPixelRatio(render2, render2.options.pixelRatio);
                  } else {
                    render2.canvas.width = width;
                    render2.canvas.height = height;
                  }
                };
                Render.lookAt = function(render2, objects, padding, center) {
                  center = typeof center !== "undefined" ? center : true;
                  objects = Common2.isArray(objects) ? objects : [objects];
                  padding = padding || {
                    x: 0,
                    y: 0
                  };
                  var bounds = {
                    min: { x: Infinity, y: Infinity },
                    max: { x: -Infinity, y: -Infinity }
                  };
                  for (var i = 0; i < objects.length; i += 1) {
                    var object = objects[i], min = object.bounds ? object.bounds.min : object.min || object.position || object, max = object.bounds ? object.bounds.max : object.max || object.position || object;
                    if (min && max) {
                      if (min.x < bounds.min.x)
                        bounds.min.x = min.x;
                      if (max.x > bounds.max.x)
                        bounds.max.x = max.x;
                      if (min.y < bounds.min.y)
                        bounds.min.y = min.y;
                      if (max.y > bounds.max.y)
                        bounds.max.y = max.y;
                    }
                  }
                  var width = bounds.max.x - bounds.min.x + 2 * padding.x, height = bounds.max.y - bounds.min.y + 2 * padding.y, viewHeight = render2.canvas.height, viewWidth = render2.canvas.width, outerRatio = viewWidth / viewHeight, innerRatio = width / height, scaleX = 1, scaleY = 1;
                  if (innerRatio > outerRatio) {
                    scaleY = innerRatio / outerRatio;
                  } else {
                    scaleX = outerRatio / innerRatio;
                  }
                  render2.options.hasBounds = true;
                  render2.bounds.min.x = bounds.min.x;
                  render2.bounds.max.x = bounds.min.x + width * scaleX;
                  render2.bounds.min.y = bounds.min.y;
                  render2.bounds.max.y = bounds.min.y + height * scaleY;
                  if (center) {
                    render2.bounds.min.x += width * 0.5 - width * scaleX * 0.5;
                    render2.bounds.max.x += width * 0.5 - width * scaleX * 0.5;
                    render2.bounds.min.y += height * 0.5 - height * scaleY * 0.5;
                    render2.bounds.max.y += height * 0.5 - height * scaleY * 0.5;
                  }
                  render2.bounds.min.x -= padding.x;
                  render2.bounds.max.x -= padding.x;
                  render2.bounds.min.y -= padding.y;
                  render2.bounds.max.y -= padding.y;
                  if (render2.mouse) {
                    Mouse.setScale(render2.mouse, {
                      x: (render2.bounds.max.x - render2.bounds.min.x) / render2.canvas.width,
                      y: (render2.bounds.max.y - render2.bounds.min.y) / render2.canvas.height
                    });
                    Mouse.setOffset(render2.mouse, render2.bounds.min);
                  }
                };
                Render.startViewTransform = function(render2) {
                  var boundsWidth = render2.bounds.max.x - render2.bounds.min.x, boundsHeight = render2.bounds.max.y - render2.bounds.min.y, boundsScaleX = boundsWidth / render2.options.width, boundsScaleY = boundsHeight / render2.options.height;
                  render2.context.setTransform(
                    render2.options.pixelRatio / boundsScaleX,
                    0,
                    0,
                    render2.options.pixelRatio / boundsScaleY,
                    0,
                    0
                  );
                  render2.context.translate(-render2.bounds.min.x, -render2.bounds.min.y);
                };
                Render.endViewTransform = function(render2) {
                  render2.context.setTransform(render2.options.pixelRatio, 0, 0, render2.options.pixelRatio, 0, 0);
                };
                Render.world = function(render2, time) {
                  var startTime = Common2.now(), engine = render2.engine, world = engine.world, canvas = render2.canvas, context = render2.context, options = render2.options, timing = render2.timing;
                  var allBodies = Composite2.allBodies(world), allConstraints = Composite2.allConstraints(world), background = options.wireframes ? options.wireframeBackground : options.background, bodies = [], constraints = [], i;
                  var event = {
                    timestamp: engine.timing.timestamp
                  };
                  Events2.trigger(render2, "beforeRender", event);
                  if (render2.currentBackground !== background)
                    _applyBackground(render2, background);
                  context.globalCompositeOperation = "source-in";
                  context.fillStyle = "transparent";
                  context.fillRect(0, 0, canvas.width, canvas.height);
                  context.globalCompositeOperation = "source-over";
                  if (options.hasBounds) {
                    for (i = 0; i < allBodies.length; i++) {
                      var body = allBodies[i];
                      if (Bounds.overlaps(body.bounds, render2.bounds))
                        bodies.push(body);
                    }
                    for (i = 0; i < allConstraints.length; i++) {
                      var constraint = allConstraints[i], bodyA = constraint.bodyA, bodyB = constraint.bodyB, pointAWorld = constraint.pointA, pointBWorld = constraint.pointB;
                      if (bodyA) pointAWorld = Vector2.add(bodyA.position, constraint.pointA);
                      if (bodyB) pointBWorld = Vector2.add(bodyB.position, constraint.pointB);
                      if (!pointAWorld || !pointBWorld)
                        continue;
                      if (Bounds.contains(render2.bounds, pointAWorld) || Bounds.contains(render2.bounds, pointBWorld))
                        constraints.push(constraint);
                    }
                    Render.startViewTransform(render2);
                    if (render2.mouse) {
                      Mouse.setScale(render2.mouse, {
                        x: (render2.bounds.max.x - render2.bounds.min.x) / render2.options.width,
                        y: (render2.bounds.max.y - render2.bounds.min.y) / render2.options.height
                      });
                      Mouse.setOffset(render2.mouse, render2.bounds.min);
                    }
                  } else {
                    constraints = allConstraints;
                    bodies = allBodies;
                    if (render2.options.pixelRatio !== 1) {
                      render2.context.setTransform(render2.options.pixelRatio, 0, 0, render2.options.pixelRatio, 0, 0);
                    }
                  }
                  if (!options.wireframes || engine.enableSleeping && options.showSleeping) {
                    Render.bodies(render2, bodies, context);
                  } else {
                    if (options.showConvexHulls)
                      Render.bodyConvexHulls(render2, bodies, context);
                    Render.bodyWireframes(render2, bodies, context);
                  }
                  if (options.showBounds)
                    Render.bodyBounds(render2, bodies, context);
                  if (options.showAxes || options.showAngleIndicator)
                    Render.bodyAxes(render2, bodies, context);
                  if (options.showPositions)
                    Render.bodyPositions(render2, bodies, context);
                  if (options.showVelocity)
                    Render.bodyVelocity(render2, bodies, context);
                  if (options.showIds)
                    Render.bodyIds(render2, bodies, context);
                  if (options.showSeparations)
                    Render.separations(render2, engine.pairs.list, context);
                  if (options.showCollisions)
                    Render.collisions(render2, engine.pairs.list, context);
                  if (options.showVertexNumbers)
                    Render.vertexNumbers(render2, bodies, context);
                  if (options.showMousePosition)
                    Render.mousePosition(render2, render2.mouse, context);
                  Render.constraints(constraints, context);
                  if (options.hasBounds) {
                    Render.endViewTransform(render2);
                  }
                  Events2.trigger(render2, "afterRender", event);
                  timing.lastElapsed = Common2.now() - startTime;
                };
                Render.stats = function(render2, context, time) {
                  var engine = render2.engine, world = engine.world, bodies = Composite2.allBodies(world), parts = 0, width = 55, height = 44, x = 0, y = 0;
                  for (var i = 0; i < bodies.length; i += 1) {
                    parts += bodies[i].parts.length;
                  }
                  var sections = {
                    "Part": parts,
                    "Body": bodies.length,
                    "Cons": Composite2.allConstraints(world).length,
                    "Comp": Composite2.allComposites(world).length,
                    "Pair": engine.pairs.list.length
                  };
                  context.fillStyle = "#0e0f19";
                  context.fillRect(x, y, width * 5.5, height);
                  context.font = "12px Arial";
                  context.textBaseline = "top";
                  context.textAlign = "right";
                  for (var key in sections) {
                    var section = sections[key];
                    context.fillStyle = "#aaa";
                    context.fillText(key, x + width, y + 8);
                    context.fillStyle = "#eee";
                    context.fillText(section, x + width, y + 26);
                    x += width;
                  }
                };
                Render.performance = function(render2, context) {
                  var engine = render2.engine, timing = render2.timing, deltaHistory = timing.deltaHistory, elapsedHistory = timing.elapsedHistory, timestampElapsedHistory = timing.timestampElapsedHistory, engineDeltaHistory = timing.engineDeltaHistory, engineUpdatesHistory = timing.engineUpdatesHistory, engineElapsedHistory = timing.engineElapsedHistory, lastEngineUpdatesPerFrame = engine.timing.lastUpdatesPerFrame, lastEngineDelta = engine.timing.lastDelta;
                  var deltaMean = _mean(deltaHistory), elapsedMean = _mean(elapsedHistory), engineDeltaMean = _mean(engineDeltaHistory), engineUpdatesMean = _mean(engineUpdatesHistory), engineElapsedMean = _mean(engineElapsedHistory), timestampElapsedMean = _mean(timestampElapsedHistory), rateMean = timestampElapsedMean / deltaMean || 0, neededUpdatesPerFrame = Math.round(deltaMean / lastEngineDelta), fps = 1e3 / deltaMean || 0;
                  var graphHeight = 4, gap = 12, width = 60, height = 34, x = 10, y = 69;
                  context.fillStyle = "#0e0f19";
                  context.fillRect(0, 50, gap * 5 + width * 6 + 22, height);
                  Render.status(
                    context,
                    x,
                    y,
                    width,
                    graphHeight,
                    deltaHistory.length,
                    Math.round(fps) + " fps",
                    fps / Render._goodFps,
                    function(i) {
                      return deltaHistory[i] / deltaMean - 1;
                    }
                  );
                  Render.status(
                    context,
                    x + gap + width,
                    y,
                    width,
                    graphHeight,
                    engineDeltaHistory.length,
                    lastEngineDelta.toFixed(2) + " dt",
                    Render._goodDelta / lastEngineDelta,
                    function(i) {
                      return engineDeltaHistory[i] / engineDeltaMean - 1;
                    }
                  );
                  Render.status(
                    context,
                    x + (gap + width) * 2,
                    y,
                    width,
                    graphHeight,
                    engineUpdatesHistory.length,
                    lastEngineUpdatesPerFrame + " upf",
                    Math.pow(Common2.clamp(engineUpdatesMean / neededUpdatesPerFrame || 1, 0, 1), 4),
                    function(i) {
                      return engineUpdatesHistory[i] / engineUpdatesMean - 1;
                    }
                  );
                  Render.status(
                    context,
                    x + (gap + width) * 3,
                    y,
                    width,
                    graphHeight,
                    engineElapsedHistory.length,
                    engineElapsedMean.toFixed(2) + " ut",
                    1 - lastEngineUpdatesPerFrame * engineElapsedMean / Render._goodFps,
                    function(i) {
                      return engineElapsedHistory[i] / engineElapsedMean - 1;
                    }
                  );
                  Render.status(
                    context,
                    x + (gap + width) * 4,
                    y,
                    width,
                    graphHeight,
                    elapsedHistory.length,
                    elapsedMean.toFixed(2) + " rt",
                    1 - elapsedMean / Render._goodFps,
                    function(i) {
                      return elapsedHistory[i] / elapsedMean - 1;
                    }
                  );
                  Render.status(
                    context,
                    x + (gap + width) * 5,
                    y,
                    width,
                    graphHeight,
                    timestampElapsedHistory.length,
                    rateMean.toFixed(2) + " x",
                    rateMean * rateMean * rateMean,
                    function(i) {
                      return (timestampElapsedHistory[i] / deltaHistory[i] / rateMean || 0) - 1;
                    }
                  );
                };
                Render.status = function(context, x, y, width, height, count, label, indicator, plotY) {
                  context.strokeStyle = "#888";
                  context.fillStyle = "#444";
                  context.lineWidth = 1;
                  context.fillRect(x, y + 7, width, 1);
                  context.beginPath();
                  context.moveTo(x, y + 7 - height * Common2.clamp(0.4 * plotY(0), -2, 2));
                  for (var i = 0; i < width; i += 1) {
                    context.lineTo(x + i, y + 7 - (i < count ? height * Common2.clamp(0.4 * plotY(i), -2, 2) : 0));
                  }
                  context.stroke();
                  context.fillStyle = "hsl(" + Common2.clamp(25 + 95 * indicator, 0, 120) + ",100%,60%)";
                  context.fillRect(x, y - 7, 4, 4);
                  context.font = "12px Arial";
                  context.textBaseline = "middle";
                  context.textAlign = "right";
                  context.fillStyle = "#eee";
                  context.fillText(label, x + width, y - 5);
                };
                Render.constraints = function(constraints, context) {
                  var c = context;
                  for (var i = 0; i < constraints.length; i++) {
                    var constraint = constraints[i];
                    if (!constraint.render.visible || !constraint.pointA || !constraint.pointB)
                      continue;
                    var bodyA = constraint.bodyA, bodyB = constraint.bodyB, start, end;
                    if (bodyA) {
                      start = Vector2.add(bodyA.position, constraint.pointA);
                    } else {
                      start = constraint.pointA;
                    }
                    if (constraint.render.type === "pin") {
                      c.beginPath();
                      c.arc(start.x, start.y, 3, 0, 2 * Math.PI);
                      c.closePath();
                    } else {
                      if (bodyB) {
                        end = Vector2.add(bodyB.position, constraint.pointB);
                      } else {
                        end = constraint.pointB;
                      }
                      c.beginPath();
                      c.moveTo(start.x, start.y);
                      if (constraint.render.type === "spring") {
                        var delta = Vector2.sub(end, start), normal = Vector2.perp(Vector2.normalise(delta)), coils = Math.ceil(Common2.clamp(constraint.length / 5, 12, 20)), offset;
                        for (var j = 1; j < coils; j += 1) {
                          offset = j % 2 === 0 ? 1 : -1;
                          c.lineTo(
                            start.x + delta.x * (j / coils) + normal.x * offset * 4,
                            start.y + delta.y * (j / coils) + normal.y * offset * 4
                          );
                        }
                      }
                      c.lineTo(end.x, end.y);
                    }
                    if (constraint.render.lineWidth) {
                      c.lineWidth = constraint.render.lineWidth;
                      c.strokeStyle = constraint.render.strokeStyle;
                      c.stroke();
                    }
                    if (constraint.render.anchors) {
                      c.fillStyle = constraint.render.strokeStyle;
                      c.beginPath();
                      c.arc(start.x, start.y, 3, 0, 2 * Math.PI);
                      c.arc(end.x, end.y, 3, 0, 2 * Math.PI);
                      c.closePath();
                      c.fill();
                    }
                  }
                };
                Render.bodies = function(render2, bodies, context) {
                  var c = context, engine = render2.engine, options = render2.options, showInternalEdges = options.showInternalEdges || !options.wireframes, body, part, i, k;
                  for (i = 0; i < bodies.length; i++) {
                    body = bodies[i];
                    if (!body.render.visible)
                      continue;
                    for (k = body.parts.length > 1 ? 1 : 0; k < body.parts.length; k++) {
                      part = body.parts[k];
                      if (!part.render.visible)
                        continue;
                      if (options.showSleeping && body.isSleeping) {
                        c.globalAlpha = 0.5 * part.render.opacity;
                      } else if (part.render.opacity !== 1) {
                        c.globalAlpha = part.render.opacity;
                      }
                      if (part.render.sprite && part.render.sprite.texture && !options.wireframes) {
                        var sprite = part.render.sprite, texture = _getTexture(render2, sprite.texture);
                        c.translate(part.position.x, part.position.y);
                        c.rotate(part.angle);
                        c.drawImage(
                          texture,
                          texture.width * -sprite.xOffset * sprite.xScale,
                          texture.height * -sprite.yOffset * sprite.yScale,
                          texture.width * sprite.xScale,
                          texture.height * sprite.yScale
                        );
                        c.rotate(-part.angle);
                        c.translate(-part.position.x, -part.position.y);
                      } else {
                        if (part.circleRadius) {
                          c.beginPath();
                          c.arc(part.position.x, part.position.y, part.circleRadius, 0, 2 * Math.PI);
                        } else {
                          c.beginPath();
                          c.moveTo(part.vertices[0].x, part.vertices[0].y);
                          for (var j = 1; j < part.vertices.length; j++) {
                            if (!part.vertices[j - 1].isInternal || showInternalEdges) {
                              c.lineTo(part.vertices[j].x, part.vertices[j].y);
                            } else {
                              c.moveTo(part.vertices[j].x, part.vertices[j].y);
                            }
                            if (part.vertices[j].isInternal && !showInternalEdges) {
                              c.moveTo(part.vertices[(j + 1) % part.vertices.length].x, part.vertices[(j + 1) % part.vertices.length].y);
                            }
                          }
                          c.lineTo(part.vertices[0].x, part.vertices[0].y);
                          c.closePath();
                        }
                        if (!options.wireframes) {
                          c.fillStyle = part.render.fillStyle;
                          if (part.render.lineWidth) {
                            c.lineWidth = part.render.lineWidth;
                            c.strokeStyle = part.render.strokeStyle;
                            c.stroke();
                          }
                          c.fill();
                        } else {
                          c.lineWidth = 1;
                          c.strokeStyle = render2.options.wireframeStrokeStyle;
                          c.stroke();
                        }
                      }
                      c.globalAlpha = 1;
                    }
                  }
                };
                Render.bodyWireframes = function(render2, bodies, context) {
                  var c = context, showInternalEdges = render2.options.showInternalEdges, body, part, i, j, k;
                  c.beginPath();
                  for (i = 0; i < bodies.length; i++) {
                    body = bodies[i];
                    if (!body.render.visible)
                      continue;
                    for (k = body.parts.length > 1 ? 1 : 0; k < body.parts.length; k++) {
                      part = body.parts[k];
                      c.moveTo(part.vertices[0].x, part.vertices[0].y);
                      for (j = 1; j < part.vertices.length; j++) {
                        if (!part.vertices[j - 1].isInternal || showInternalEdges) {
                          c.lineTo(part.vertices[j].x, part.vertices[j].y);
                        } else {
                          c.moveTo(part.vertices[j].x, part.vertices[j].y);
                        }
                        if (part.vertices[j].isInternal && !showInternalEdges) {
                          c.moveTo(part.vertices[(j + 1) % part.vertices.length].x, part.vertices[(j + 1) % part.vertices.length].y);
                        }
                      }
                      c.lineTo(part.vertices[0].x, part.vertices[0].y);
                    }
                  }
                  c.lineWidth = 1;
                  c.strokeStyle = render2.options.wireframeStrokeStyle;
                  c.stroke();
                };
                Render.bodyConvexHulls = function(render2, bodies, context) {
                  var c = context, body, part, i, j, k;
                  c.beginPath();
                  for (i = 0; i < bodies.length; i++) {
                    body = bodies[i];
                    if (!body.render.visible || body.parts.length === 1)
                      continue;
                    c.moveTo(body.vertices[0].x, body.vertices[0].y);
                    for (j = 1; j < body.vertices.length; j++) {
                      c.lineTo(body.vertices[j].x, body.vertices[j].y);
                    }
                    c.lineTo(body.vertices[0].x, body.vertices[0].y);
                  }
                  c.lineWidth = 1;
                  c.strokeStyle = "rgba(255,255,255,0.2)";
                  c.stroke();
                };
                Render.vertexNumbers = function(render2, bodies, context) {
                  var c = context, i, j, k;
                  for (i = 0; i < bodies.length; i++) {
                    var parts = bodies[i].parts;
                    for (k = parts.length > 1 ? 1 : 0; k < parts.length; k++) {
                      var part = parts[k];
                      for (j = 0; j < part.vertices.length; j++) {
                        c.fillStyle = "rgba(255,255,255,0.2)";
                        c.fillText(i + "_" + j, part.position.x + (part.vertices[j].x - part.position.x) * 0.8, part.position.y + (part.vertices[j].y - part.position.y) * 0.8);
                      }
                    }
                  }
                };
                Render.mousePosition = function(render2, mouse, context) {
                  var c = context;
                  c.fillStyle = "rgba(255,255,255,0.8)";
                  c.fillText(mouse.position.x + "  " + mouse.position.y, mouse.position.x + 5, mouse.position.y - 5);
                };
                Render.bodyBounds = function(render2, bodies, context) {
                  var c = context, engine = render2.engine, options = render2.options;
                  c.beginPath();
                  for (var i = 0; i < bodies.length; i++) {
                    var body = bodies[i];
                    if (body.render.visible) {
                      var parts = bodies[i].parts;
                      for (var j = parts.length > 1 ? 1 : 0; j < parts.length; j++) {
                        var part = parts[j];
                        c.rect(part.bounds.min.x, part.bounds.min.y, part.bounds.max.x - part.bounds.min.x, part.bounds.max.y - part.bounds.min.y);
                      }
                    }
                  }
                  if (options.wireframes) {
                    c.strokeStyle = "rgba(255,255,255,0.08)";
                  } else {
                    c.strokeStyle = "rgba(0,0,0,0.1)";
                  }
                  c.lineWidth = 1;
                  c.stroke();
                };
                Render.bodyAxes = function(render2, bodies, context) {
                  var c = context, engine = render2.engine, options = render2.options, part, i, j, k;
                  c.beginPath();
                  for (i = 0; i < bodies.length; i++) {
                    var body = bodies[i], parts = body.parts;
                    if (!body.render.visible)
                      continue;
                    if (options.showAxes) {
                      for (j = parts.length > 1 ? 1 : 0; j < parts.length; j++) {
                        part = parts[j];
                        for (k = 0; k < part.axes.length; k++) {
                          var axis = part.axes[k];
                          c.moveTo(part.position.x, part.position.y);
                          c.lineTo(part.position.x + axis.x * 20, part.position.y + axis.y * 20);
                        }
                      }
                    } else {
                      for (j = parts.length > 1 ? 1 : 0; j < parts.length; j++) {
                        part = parts[j];
                        for (k = 0; k < part.axes.length; k++) {
                          c.moveTo(part.position.x, part.position.y);
                          c.lineTo(
                            (part.vertices[0].x + part.vertices[part.vertices.length - 1].x) / 2,
                            (part.vertices[0].y + part.vertices[part.vertices.length - 1].y) / 2
                          );
                        }
                      }
                    }
                  }
                  if (options.wireframes) {
                    c.strokeStyle = "indianred";
                    c.lineWidth = 1;
                  } else {
                    c.strokeStyle = "rgba(255, 255, 255, 0.4)";
                    c.globalCompositeOperation = "overlay";
                    c.lineWidth = 2;
                  }
                  c.stroke();
                  c.globalCompositeOperation = "source-over";
                };
                Render.bodyPositions = function(render2, bodies, context) {
                  var c = context, engine = render2.engine, options = render2.options, body, part, i, k;
                  c.beginPath();
                  for (i = 0; i < bodies.length; i++) {
                    body = bodies[i];
                    if (!body.render.visible)
                      continue;
                    for (k = 0; k < body.parts.length; k++) {
                      part = body.parts[k];
                      c.arc(part.position.x, part.position.y, 3, 0, 2 * Math.PI, false);
                      c.closePath();
                    }
                  }
                  if (options.wireframes) {
                    c.fillStyle = "indianred";
                  } else {
                    c.fillStyle = "rgba(0,0,0,0.5)";
                  }
                  c.fill();
                  c.beginPath();
                  for (i = 0; i < bodies.length; i++) {
                    body = bodies[i];
                    if (body.render.visible) {
                      c.arc(body.positionPrev.x, body.positionPrev.y, 2, 0, 2 * Math.PI, false);
                      c.closePath();
                    }
                  }
                  c.fillStyle = "rgba(255,165,0,0.8)";
                  c.fill();
                };
                Render.bodyVelocity = function(render2, bodies, context) {
                  var c = context;
                  c.beginPath();
                  for (var i = 0; i < bodies.length; i++) {
                    var body = bodies[i];
                    if (!body.render.visible)
                      continue;
                    var velocity = Body2.getVelocity(body);
                    c.moveTo(body.position.x, body.position.y);
                    c.lineTo(body.position.x + velocity.x, body.position.y + velocity.y);
                  }
                  c.lineWidth = 3;
                  c.strokeStyle = "cornflowerblue";
                  c.stroke();
                };
                Render.bodyIds = function(render2, bodies, context) {
                  var c = context, i, j;
                  for (i = 0; i < bodies.length; i++) {
                    if (!bodies[i].render.visible)
                      continue;
                    var parts = bodies[i].parts;
                    for (j = parts.length > 1 ? 1 : 0; j < parts.length; j++) {
                      var part = parts[j];
                      c.font = "12px Arial";
                      c.fillStyle = "rgba(255,255,255,0.5)";
                      c.fillText(part.id, part.position.x + 10, part.position.y - 10);
                    }
                  }
                };
                Render.collisions = function(render2, pairs, context) {
                  var c = context, options = render2.options, pair, collision, corrected, bodyA, bodyB, i, j;
                  c.beginPath();
                  for (i = 0; i < pairs.length; i++) {
                    pair = pairs[i];
                    if (!pair.isActive)
                      continue;
                    collision = pair.collision;
                    for (j = 0; j < pair.contactCount; j++) {
                      var contact = pair.contacts[j], vertex = contact.vertex;
                      c.rect(vertex.x - 1.5, vertex.y - 1.5, 3.5, 3.5);
                    }
                  }
                  if (options.wireframes) {
                    c.fillStyle = "rgba(255,255,255,0.7)";
                  } else {
                    c.fillStyle = "orange";
                  }
                  c.fill();
                  c.beginPath();
                  for (i = 0; i < pairs.length; i++) {
                    pair = pairs[i];
                    if (!pair.isActive)
                      continue;
                    collision = pair.collision;
                    if (pair.contactCount > 0) {
                      var normalPosX = pair.contacts[0].vertex.x, normalPosY = pair.contacts[0].vertex.y;
                      if (pair.contactCount === 2) {
                        normalPosX = (pair.contacts[0].vertex.x + pair.contacts[1].vertex.x) / 2;
                        normalPosY = (pair.contacts[0].vertex.y + pair.contacts[1].vertex.y) / 2;
                      }
                      if (collision.bodyB === collision.supports[0].body || collision.bodyA.isStatic === true) {
                        c.moveTo(normalPosX - collision.normal.x * 8, normalPosY - collision.normal.y * 8);
                      } else {
                        c.moveTo(normalPosX + collision.normal.x * 8, normalPosY + collision.normal.y * 8);
                      }
                      c.lineTo(normalPosX, normalPosY);
                    }
                  }
                  if (options.wireframes) {
                    c.strokeStyle = "rgba(255,165,0,0.7)";
                  } else {
                    c.strokeStyle = "orange";
                  }
                  c.lineWidth = 1;
                  c.stroke();
                };
                Render.separations = function(render2, pairs, context) {
                  var c = context, options = render2.options, pair, collision, corrected, bodyA, bodyB, i, j;
                  c.beginPath();
                  for (i = 0; i < pairs.length; i++) {
                    pair = pairs[i];
                    if (!pair.isActive)
                      continue;
                    collision = pair.collision;
                    bodyA = collision.bodyA;
                    bodyB = collision.bodyB;
                    var k = 1;
                    if (!bodyB.isStatic && !bodyA.isStatic) k = 0.5;
                    if (bodyB.isStatic) k = 0;
                    c.moveTo(bodyB.position.x, bodyB.position.y);
                    c.lineTo(bodyB.position.x - collision.penetration.x * k, bodyB.position.y - collision.penetration.y * k);
                    k = 1;
                    if (!bodyB.isStatic && !bodyA.isStatic) k = 0.5;
                    if (bodyA.isStatic) k = 0;
                    c.moveTo(bodyA.position.x, bodyA.position.y);
                    c.lineTo(bodyA.position.x + collision.penetration.x * k, bodyA.position.y + collision.penetration.y * k);
                  }
                  if (options.wireframes) {
                    c.strokeStyle = "rgba(255,165,0,0.5)";
                  } else {
                    c.strokeStyle = "orange";
                  }
                  c.stroke();
                };
                Render.inspector = function(inspector, context) {
                  var engine = inspector.engine, selected = inspector.selected, render2 = inspector.render, options = render2.options, bounds;
                  if (options.hasBounds) {
                    var boundsWidth = render2.bounds.max.x - render2.bounds.min.x, boundsHeight = render2.bounds.max.y - render2.bounds.min.y, boundsScaleX = boundsWidth / render2.options.width, boundsScaleY = boundsHeight / render2.options.height;
                    context.scale(1 / boundsScaleX, 1 / boundsScaleY);
                    context.translate(-render2.bounds.min.x, -render2.bounds.min.y);
                  }
                  for (var i = 0; i < selected.length; i++) {
                    var item = selected[i].data;
                    context.translate(0.5, 0.5);
                    context.lineWidth = 1;
                    context.strokeStyle = "rgba(255,165,0,0.9)";
                    context.setLineDash([1, 2]);
                    switch (item.type) {
                      case "body":
                        bounds = item.bounds;
                        context.beginPath();
                        context.rect(
                          Math.floor(bounds.min.x - 3),
                          Math.floor(bounds.min.y - 3),
                          Math.floor(bounds.max.x - bounds.min.x + 6),
                          Math.floor(bounds.max.y - bounds.min.y + 6)
                        );
                        context.closePath();
                        context.stroke();
                        break;
                      case "constraint":
                        var point = item.pointA;
                        if (item.bodyA)
                          point = item.pointB;
                        context.beginPath();
                        context.arc(point.x, point.y, 10, 0, 2 * Math.PI);
                        context.closePath();
                        context.stroke();
                        break;
                    }
                    context.setLineDash([]);
                    context.translate(-0.5, -0.5);
                  }
                  if (inspector.selectStart !== null) {
                    context.translate(0.5, 0.5);
                    context.lineWidth = 1;
                    context.strokeStyle = "rgba(255,165,0,0.6)";
                    context.fillStyle = "rgba(255,165,0,0.1)";
                    bounds = inspector.selectBounds;
                    context.beginPath();
                    context.rect(
                      Math.floor(bounds.min.x),
                      Math.floor(bounds.min.y),
                      Math.floor(bounds.max.x - bounds.min.x),
                      Math.floor(bounds.max.y - bounds.min.y)
                    );
                    context.closePath();
                    context.stroke();
                    context.fill();
                    context.translate(-0.5, -0.5);
                  }
                  if (options.hasBounds)
                    context.setTransform(1, 0, 0, 1, 0, 0);
                };
                var _updateTiming = function(render2, time) {
                  var engine = render2.engine, timing = render2.timing, historySize = timing.historySize, timestamp = engine.timing.timestamp;
                  timing.delta = time - timing.lastTime || Render._goodDelta;
                  timing.lastTime = time;
                  timing.timestampElapsed = timestamp - timing.lastTimestamp || 0;
                  timing.lastTimestamp = timestamp;
                  timing.deltaHistory.unshift(timing.delta);
                  timing.deltaHistory.length = Math.min(timing.deltaHistory.length, historySize);
                  timing.engineDeltaHistory.unshift(engine.timing.lastDelta);
                  timing.engineDeltaHistory.length = Math.min(timing.engineDeltaHistory.length, historySize);
                  timing.timestampElapsedHistory.unshift(timing.timestampElapsed);
                  timing.timestampElapsedHistory.length = Math.min(timing.timestampElapsedHistory.length, historySize);
                  timing.engineUpdatesHistory.unshift(engine.timing.lastUpdatesPerFrame);
                  timing.engineUpdatesHistory.length = Math.min(timing.engineUpdatesHistory.length, historySize);
                  timing.engineElapsedHistory.unshift(engine.timing.lastElapsed);
                  timing.engineElapsedHistory.length = Math.min(timing.engineElapsedHistory.length, historySize);
                  timing.elapsedHistory.unshift(timing.lastElapsed);
                  timing.elapsedHistory.length = Math.min(timing.elapsedHistory.length, historySize);
                };
                var _mean = function(values) {
                  var result = 0;
                  for (var i = 0; i < values.length; i += 1) {
                    result += values[i];
                  }
                  return result / values.length || 0;
                };
                var _createCanvas = function(width, height) {
                  var canvas = document.createElement("canvas");
                  canvas.width = width;
                  canvas.height = height;
                  canvas.oncontextmenu = function() {
                    return false;
                  };
                  canvas.onselectstart = function() {
                    return false;
                  };
                  return canvas;
                };
                var _getPixelRatio = function(canvas) {
                  var context = canvas.getContext("2d"), devicePixelRatio = window.devicePixelRatio || 1, backingStorePixelRatio = context.webkitBackingStorePixelRatio || context.mozBackingStorePixelRatio || context.msBackingStorePixelRatio || context.oBackingStorePixelRatio || context.backingStorePixelRatio || 1;
                  return devicePixelRatio / backingStorePixelRatio;
                };
                var _getTexture = function(render2, imagePath) {
                  var image = render2.textures[imagePath];
                  if (image)
                    return image;
                  image = render2.textures[imagePath] = new Image();
                  image.src = imagePath;
                  return image;
                };
                var _applyBackground = function(render2, background) {
                  var cssBackground = background;
                  if (/(jpg|gif|png)$/.test(background))
                    cssBackground = "url(" + background + ")";
                  render2.canvas.style.background = cssBackground;
                  render2.canvas.style.backgroundSize = "contain";
                  render2.currentBackground = background;
                };
              })();
            }),
            /* 27 */
            /***/
            (function(module2, exports2, __webpack_require__) {
              var Runner = {};
              module2.exports = Runner;
              var Events2 = __webpack_require__(5);
              var Engine2 = __webpack_require__(17);
              var Common2 = __webpack_require__(0);
              (function() {
                Runner._maxFrameDelta = 1e3 / 15;
                Runner._frameDeltaFallback = 1e3 / 60;
                Runner._timeBufferMargin = 1.5;
                Runner._elapsedNextEstimate = 1;
                Runner._smoothingLowerBound = 0.1;
                Runner._smoothingUpperBound = 0.9;
                Runner.create = function(options) {
                  var defaults = {
                    delta: 1e3 / 60,
                    frameDelta: null,
                    frameDeltaSmoothing: true,
                    frameDeltaSnapping: true,
                    frameDeltaHistory: [],
                    frameDeltaHistorySize: 100,
                    frameRequestId: null,
                    timeBuffer: 0,
                    timeLastTick: null,
                    maxUpdates: null,
                    maxFrameTime: 1e3 / 30,
                    lastUpdatesDeferred: 0,
                    enabled: true
                  };
                  var runner = Common2.extend(defaults, options);
                  runner.fps = 0;
                  return runner;
                };
                Runner.run = function(runner, engine) {
                  runner.timeBuffer = Runner._frameDeltaFallback;
                  (function onFrame(time) {
                    runner.frameRequestId = Runner._onNextFrame(runner, onFrame);
                    if (time && runner.enabled) {
                      Runner.tick(runner, engine, time);
                    }
                  })();
                  return runner;
                };
                Runner.tick = function(runner, engine, time) {
                  var tickStartTime = Common2.now(), engineDelta = runner.delta, updateCount = 0;
                  var frameDelta = time - runner.timeLastTick;
                  if (!frameDelta || !runner.timeLastTick || frameDelta > Math.max(Runner._maxFrameDelta, runner.maxFrameTime)) {
                    frameDelta = runner.frameDelta || Runner._frameDeltaFallback;
                  }
                  if (runner.frameDeltaSmoothing) {
                    runner.frameDeltaHistory.push(frameDelta);
                    runner.frameDeltaHistory = runner.frameDeltaHistory.slice(-runner.frameDeltaHistorySize);
                    var deltaHistorySorted = runner.frameDeltaHistory.slice(0).sort();
                    var deltaHistoryWindow = runner.frameDeltaHistory.slice(
                      deltaHistorySorted.length * Runner._smoothingLowerBound,
                      deltaHistorySorted.length * Runner._smoothingUpperBound
                    );
                    var frameDeltaSmoothed = _mean(deltaHistoryWindow);
                    frameDelta = frameDeltaSmoothed || frameDelta;
                  }
                  if (runner.frameDeltaSnapping) {
                    frameDelta = 1e3 / Math.round(1e3 / frameDelta);
                  }
                  runner.frameDelta = frameDelta;
                  runner.timeLastTick = time;
                  runner.timeBuffer += runner.frameDelta;
                  runner.timeBuffer = Common2.clamp(
                    runner.timeBuffer,
                    0,
                    runner.frameDelta + engineDelta * Runner._timeBufferMargin
                  );
                  runner.lastUpdatesDeferred = 0;
                  var maxUpdates = runner.maxUpdates || Math.ceil(runner.maxFrameTime / engineDelta);
                  var event = {
                    timestamp: engine.timing.timestamp
                  };
                  Events2.trigger(runner, "beforeTick", event);
                  Events2.trigger(runner, "tick", event);
                  var updateStartTime = Common2.now();
                  while (engineDelta > 0 && runner.timeBuffer >= engineDelta * Runner._timeBufferMargin) {
                    Events2.trigger(runner, "beforeUpdate", event);
                    Engine2.update(engine, engineDelta);
                    Events2.trigger(runner, "afterUpdate", event);
                    runner.timeBuffer -= engineDelta;
                    updateCount += 1;
                    var elapsedTimeTotal = Common2.now() - tickStartTime, elapsedTimeUpdates = Common2.now() - updateStartTime, elapsedNextEstimate = elapsedTimeTotal + Runner._elapsedNextEstimate * elapsedTimeUpdates / updateCount;
                    if (updateCount >= maxUpdates || elapsedNextEstimate > runner.maxFrameTime) {
                      runner.lastUpdatesDeferred = Math.round(Math.max(0, runner.timeBuffer / engineDelta - Runner._timeBufferMargin));
                      break;
                    }
                  }
                  engine.timing.lastUpdatesPerFrame = updateCount;
                  Events2.trigger(runner, "afterTick", event);
                  if (runner.frameDeltaHistory.length >= 100) {
                    if (runner.lastUpdatesDeferred && Math.round(runner.frameDelta / engineDelta) > maxUpdates) {
                      Common2.warnOnce("Matter.Runner: runner reached runner.maxUpdates, see docs.");
                    } else if (runner.lastUpdatesDeferred) {
                      Common2.warnOnce("Matter.Runner: runner reached runner.maxFrameTime, see docs.");
                    }
                    if (typeof runner.isFixed !== "undefined") {
                      Common2.warnOnce("Matter.Runner: runner.isFixed is now redundant, see docs.");
                    }
                    if (runner.deltaMin || runner.deltaMax) {
                      Common2.warnOnce("Matter.Runner: runner.deltaMin and runner.deltaMax were removed, see docs.");
                    }
                    if (runner.fps !== 0) {
                      Common2.warnOnce("Matter.Runner: runner.fps was replaced by runner.delta, see docs.");
                    }
                  }
                };
                Runner.stop = function(runner) {
                  Runner._cancelNextFrame(runner);
                };
                Runner._onNextFrame = function(runner, callback) {
                  if (typeof window !== "undefined" && window.requestAnimationFrame) {
                    runner.frameRequestId = window.requestAnimationFrame(callback);
                  } else {
                    throw new Error("Matter.Runner: missing required global window.requestAnimationFrame.");
                  }
                  return runner.frameRequestId;
                };
                Runner._cancelNextFrame = function(runner) {
                  if (typeof window !== "undefined" && window.cancelAnimationFrame) {
                    window.cancelAnimationFrame(runner.frameRequestId);
                  } else {
                    throw new Error("Matter.Runner: missing required global window.cancelAnimationFrame.");
                  }
                };
                var _mean = function(values) {
                  var result = 0, valuesLength = values.length;
                  for (var i = 0; i < valuesLength; i += 1) {
                    result += values[i];
                  }
                  return result / valuesLength || 0;
                };
              })();
            }),
            /* 28 */
            /***/
            (function(module2, exports2, __webpack_require__) {
              var SAT = {};
              module2.exports = SAT;
              var Collision = __webpack_require__(8);
              var Common2 = __webpack_require__(0);
              var deprecated = Common2.deprecated;
              (function() {
                SAT.collides = function(bodyA, bodyB) {
                  return Collision.collides(bodyA, bodyB);
                };
                deprecated(SAT, "collides", "SAT.collides \u27A4 replaced by Collision.collides");
              })();
            }),
            /* 29 */
            /***/
            (function(module2, exports2, __webpack_require__) {
              var Svg = {};
              module2.exports = Svg;
              var Bounds = __webpack_require__(1);
              var Common2 = __webpack_require__(0);
              (function() {
                Svg.pathToVertices = function(path, sampleLength) {
                  if (typeof window !== "undefined" && !("SVGPathSeg" in window)) {
                    Common2.warn("Svg.pathToVertices: SVGPathSeg not defined, a polyfill is required.");
                  }
                  var i, il, total, point, segment, segments, segmentsQueue, lastSegment, lastPoint, segmentIndex, points = [], lx, ly, length = 0, x = 0, y = 0;
                  sampleLength = sampleLength || 15;
                  var addPoint = function(px, py, pathSegType) {
                    var isRelative = pathSegType % 2 === 1 && pathSegType > 1;
                    if (!lastPoint || px != lastPoint.x || py != lastPoint.y) {
                      if (lastPoint && isRelative) {
                        lx = lastPoint.x;
                        ly = lastPoint.y;
                      } else {
                        lx = 0;
                        ly = 0;
                      }
                      var point2 = {
                        x: lx + px,
                        y: ly + py
                      };
                      if (isRelative || !lastPoint) {
                        lastPoint = point2;
                      }
                      points.push(point2);
                      x = lx + px;
                      y = ly + py;
                    }
                  };
                  var addSegmentPoint = function(segment2) {
                    var segType = segment2.pathSegTypeAsLetter.toUpperCase();
                    if (segType === "Z")
                      return;
                    switch (segType) {
                      case "M":
                      case "L":
                      case "T":
                      case "C":
                      case "S":
                      case "Q":
                        x = segment2.x;
                        y = segment2.y;
                        break;
                      case "H":
                        x = segment2.x;
                        break;
                      case "V":
                        y = segment2.y;
                        break;
                    }
                    addPoint(x, y, segment2.pathSegType);
                  };
                  Svg._svgPathToAbsolute(path);
                  total = path.getTotalLength();
                  segments = [];
                  for (i = 0; i < path.pathSegList.numberOfItems; i += 1)
                    segments.push(path.pathSegList.getItem(i));
                  segmentsQueue = segments.concat();
                  while (length < total) {
                    segmentIndex = path.getPathSegAtLength(length);
                    segment = segments[segmentIndex];
                    if (segment != lastSegment) {
                      while (segmentsQueue.length && segmentsQueue[0] != segment)
                        addSegmentPoint(segmentsQueue.shift());
                      lastSegment = segment;
                    }
                    switch (segment.pathSegTypeAsLetter.toUpperCase()) {
                      case "C":
                      case "T":
                      case "S":
                      case "Q":
                      case "A":
                        point = path.getPointAtLength(length);
                        addPoint(point.x, point.y, 0);
                        break;
                    }
                    length += sampleLength;
                  }
                  for (i = 0, il = segmentsQueue.length; i < il; ++i)
                    addSegmentPoint(segmentsQueue[i]);
                  return points;
                };
                Svg._svgPathToAbsolute = function(path) {
                  var x0, y0, x1, y1, x2, y2, segs = path.pathSegList, x = 0, y = 0, len = segs.numberOfItems;
                  for (var i = 0; i < len; ++i) {
                    var seg = segs.getItem(i), segType = seg.pathSegTypeAsLetter;
                    if (/[MLHVCSQTA]/.test(segType)) {
                      if ("x" in seg) x = seg.x;
                      if ("y" in seg) y = seg.y;
                    } else {
                      if ("x1" in seg) x1 = x + seg.x1;
                      if ("x2" in seg) x2 = x + seg.x2;
                      if ("y1" in seg) y1 = y + seg.y1;
                      if ("y2" in seg) y2 = y + seg.y2;
                      if ("x" in seg) x += seg.x;
                      if ("y" in seg) y += seg.y;
                      switch (segType) {
                        case "m":
                          segs.replaceItem(path.createSVGPathSegMovetoAbs(x, y), i);
                          break;
                        case "l":
                          segs.replaceItem(path.createSVGPathSegLinetoAbs(x, y), i);
                          break;
                        case "h":
                          segs.replaceItem(path.createSVGPathSegLinetoHorizontalAbs(x), i);
                          break;
                        case "v":
                          segs.replaceItem(path.createSVGPathSegLinetoVerticalAbs(y), i);
                          break;
                        case "c":
                          segs.replaceItem(path.createSVGPathSegCurvetoCubicAbs(x, y, x1, y1, x2, y2), i);
                          break;
                        case "s":
                          segs.replaceItem(path.createSVGPathSegCurvetoCubicSmoothAbs(x, y, x2, y2), i);
                          break;
                        case "q":
                          segs.replaceItem(path.createSVGPathSegCurvetoQuadraticAbs(x, y, x1, y1), i);
                          break;
                        case "t":
                          segs.replaceItem(path.createSVGPathSegCurvetoQuadraticSmoothAbs(x, y), i);
                          break;
                        case "a":
                          segs.replaceItem(path.createSVGPathSegArcAbs(x, y, seg.r1, seg.r2, seg.angle, seg.largeArcFlag, seg.sweepFlag), i);
                          break;
                        case "z":
                        case "Z":
                          x = x0;
                          y = y0;
                          break;
                      }
                    }
                    if (segType == "M" || segType == "m") {
                      x0 = x;
                      y0 = y;
                    }
                  }
                };
              })();
            }),
            /* 30 */
            /***/
            (function(module2, exports2, __webpack_require__) {
              var World = {};
              module2.exports = World;
              var Composite2 = __webpack_require__(6);
              var Common2 = __webpack_require__(0);
              (function() {
                World.create = Composite2.create;
                World.add = Composite2.add;
                World.remove = Composite2.remove;
                World.clear = Composite2.clear;
                World.addComposite = Composite2.addComposite;
                World.addBody = Composite2.addBody;
                World.addConstraint = Composite2.addConstraint;
              })();
            })
            /******/
          ])
        );
      });
    }
  });

  // src/sim.js
  var import_matter_js = __toESM(require_matter(), 1);
  var { Engine, Bodies, Body, Composite, Events, Common, Vector } = import_matter_js.default;
  var GROUND_Y = 900;
  var WORLD_W = 1800;
  var ORIGIN = { x: 214, y: 700 };
  var MAX_SPEED = 25.5;
  var SUBSTEPS = 2;
  var DT = 1e3 / 60 / SUBSTEPS;
  var MATS = {
    wood: { density: 12e-4, friction: 0.7, restitution: 0.05, hp: 34, pts: 100 },
    stone: { density: 26e-4, friction: 0.85, restitution: 0.02, hp: 95, pts: 250 },
    plank: { density: 1e-3, friction: 0.7, restitution: 0.05, hp: 22, pts: 80 },
    tent: { density: 7e-4, friction: 0.8, restitution: 0, hp: 14, pts: 500 },
    cage: { density: 11e-4, friction: 0.7, restitution: 0.05, hp: 26, pts: 300 },
    poacher: { density: 11e-4, friction: 0.9, restitution: 0, hp: 11, pts: 2e3 }
  };
  var PROJ = {
    boulder: { name: "Boulder", r: 27, density: 85e-4, mult: { stone: 1.5, wood: 1 }, special: null },
    log: { name: "Log", w: 96, h: 30, density: 34e-4, mult: { wood: 1.45, plank: 1.45, cage: 1.3 }, special: "split" },
    cone: { name: "Pine Cone Bomb", r: 21, density: 35e-4, mult: {}, special: "blast" },
    acorn: { name: "Giant Acorn", r: 19, density: 45e-4, mult: { wood: 1.25 }, special: "boost" }
  };
  var POINTS = { cageFreed: 3e3, throwLeft: 3e3 };
  function blk(t, x, yb, w, h, extra) {
    return Object.assign({ t, x, y: yb - h / 2, w, h }, extra || {});
  }
  function launchVel(angleDeg, power) {
    const a = angleDeg * Math.PI / 180, s = MAX_SPEED * Math.max(0, Math.min(1, power));
    return { x: Math.cos(a) * s, y: -Math.sin(a) * s };
  }
  function makeProjectile(kind, x, y) {
    const P = PROJ[kind];
    const opt = { density: P.density, friction: 0.6, frictionAir: 0, restitution: kind === "boulder" ? 0.12 : 0.2, label: "proj" };
    const b = P.r ? Bodies.circle(x, y, P.r, opt) : Bodies.rectangle(x, y, P.w, P.h, Object.assign({ chamfer: { radius: 12 } }, opt));
    b.plugin = { kind: "proj", proj: kind };
    return b;
  }
  function previewPath(kind, angleDeg, power, frames) {
    const saved = Common._nextId;
    const eng = Engine.create({ enableSleeping: false });
    const v = launchVel(angleDeg, power);
    const b = makeProjectile(kind, ORIGIN.x, ORIGIN.y);
    Composite.add(eng.world, b);
    Body.setVelocity(b, v);
    const pts = [];
    for (let f = 0; f < frames; f++) {
      for (let s = 0; s < SUBSTEPS; s++) Engine.update(eng, DT);
      pts.push({ x: b.position.x, y: b.position.y });
      if (b.position.y > GROUND_Y) break;
    }
    Composite.clear(eng.world, false);
    Engine.clear(eng);
    Common._nextId = saved;
    return pts;
  }
  function createSim(level, opts) {
    opts = opts || {};
    Common._nextId = 0;
    Common._seed = 7;
    const engine = Engine.create({ enableSleeping: false, positionIterations: 10, velocityIterations: 8 });
    engine.gravity.y = 1;
    const world = engine.world;
    const sim = {
      level,
      engine,
      frame: 0,
      phase: "settle",
      throwsUsed: 0,
      queue: level.throws.slice(),
      extraThrows: 0,
      score: 0,
      events: [],
      proj: null,
      projs: [],
      specialUsed: false,
      flightFrame: 0,
      calm: 0,
      targetsTotal: 0,
      targetsLeft: 0,
      cagesTotal: 0,
      cagesFreed: 0,
      firstImpact: -1,
      bombTimer: -1,
      lastHitFrame: -1,
      won: false,
      lost: false,
      log: [],
      damageOn: false,
      pieces: []
    };
    const ground = Bodies.rectangle(WORLD_W / 2, GROUND_Y + 150, WORLD_W * 4, 300, { isStatic: true, friction: 0.9, label: "ground" });
    ground.plugin = { kind: "ground" };
    Composite.add(world, ground);
    for (const it of level.items) {
      const m = MATS[it.t];
      let b;
      const o = { density: m.density, friction: m.friction, restitution: m.restitution, frictionStatic: 1, sleepThreshold: 50 };
      if (it.t === "poacher") b = Bodies.rectangle(it.x, it.y, it.w || 42, it.h || 60, Object.assign({ chamfer: { radius: 10 } }, o));
      else if (it.t === "tent") b = Bodies.fromVertices(it.x, it.y, [[{ x: -it.w / 2, y: it.h / 2 }, { x: it.w / 2, y: it.h / 2 }, { x: 0, y: -it.h / 2 }]], o);
      else b = Bodies.rectangle(it.x, it.y, it.w, it.h, Object.assign(it.a ? { angle: it.a } : {}, o));
      if (it.t === "tent") Body.setPosition(b, { x: it.x, y: it.y + it.h / 6 });
      b.plugin = { kind: "piece", mat: it.t, hp: m.hp * (it.hpMul || 1), maxHp: m.hp * (it.hpMul || 1), w: it.w, h: it.h, home: { x: it.x, y: it.y }, animal: it.animal || null, id: sim.pieces.length };
      if (it.t === "poacher") {
        sim.targetsTotal++;
        b.plugin.w = it.w || 42;
        b.plugin.h = it.h || 60;
      }
      if (it.t === "cage") sim.cagesTotal++;
      sim.pieces.push(b);
      Composite.add(world, b);
    }
    sim.targetsLeft = sim.targetsTotal;
    const kill = /* @__PURE__ */ new Set();
    function hurt(b, dmg, x, y) {
      if (!b.plugin || b.plugin.kind !== "piece" || b.plugin.dead || dmg <= 0) return;
      b.plugin.hp -= dmg;
      if (b.plugin.hp <= 0) kill.add(b);
    }
    Events.on(engine, "collisionStart", (ev) => {
      for (const pair of ev.pairs) {
        const a = pair.bodyA, b = pair.bodyB;
        const va = a.isStatic ? { x: 0, y: 0 } : Body.getVelocity(a), vb = b.isStatic ? { x: 0, y: 0 } : Body.getVelocity(b);
        const n = pair.collision.normal;
        const ns = Math.abs((va.x - vb.x) * n.x + (va.y - vb.y) * n.y);
        if (ns < 1.2) continue;
        const ma = a.isStatic ? Infinity : a.mass, mb = b.isStatic ? Infinity : b.mass;
        const mr = ma === Infinity ? mb : mb === Infinity ? ma : ma * mb / (ma + mb);
        const E = (ns - 1.2) * mr;
        const sup = pair.collision.supports && pair.collision.supports[0];
        const px = sup ? sup.x : (a.position.x + b.position.x) / 2, py = sup ? sup.y : (a.position.y + b.position.y) / 2;
        const isProj = (x) => x.plugin && x.plugin.kind === "proj";
        if (isProj(a)) a.plugin.hit = true;
        if (isProj(b)) b.plugin.hit = true;
        if (isProj(a) || isProj(b)) {
          if (sim.firstImpact < 0 && sim.proj && (a === sim.proj || b === sim.proj)) sim.firstImpact = sim.frame;
          sim.lastHitFrame = sim.frame;
        }
        if (E > 1.5) sim.events.push({ type: "impact", x: px, y: py, e: E, ma: matOf(a), mb: matOf(b) });
        if (!sim.damageOn) continue;
        const multFor = (target, src) => {
          if (!isProj(src)) return 1;
          const P = PROJ[src.plugin.proj];
          return P.mult && P.mult[target.plugin.mat] || 1;
        };
        if (a.plugin && a.plugin.kind === "piece") hurt(a, E * multFor(a, b), px, py);
        if (b.plugin && b.plugin.kind === "piece") hurt(b, E * multFor(b, a), px, py);
      }
    });
    function matOf(b) {
      return b.plugin ? b.plugin.mat || b.plugin.proj || b.plugin.kind : "x";
    }
    function remove(b, why) {
      if (b.plugin.dead) return;
      b.plugin.dead = true;
      Composite.remove(world, b);
      const m = b.plugin.mat;
      if (m === "poacher") {
        sim.targetsLeft--;
        sim.score += MATS.poacher.pts;
        sim.events.push({ type: "poacher", x: b.position.x, y: b.position.y, why, left: sim.targetsLeft });
      } else {
        sim.score += MATS[m].pts;
        sim.events.push({ type: "break", x: b.position.x, y: b.position.y, mat: m, w: b.plugin.w, h: b.plugin.h, angle: b.angle, vx: b.velocity.x, vy: b.velocity.y });
        if (m === "cage") {
          sim.cagesFreed++;
          sim.score += POINTS.cageFreed;
          sim.events.push({ type: "freed", x: b.position.x, y: b.position.y, animal: b.plugin.animal });
        }
      }
    }
    function blast(x, y) {
      const R = 175;
      sim.events.push({ type: "blast", x, y, r: R });
      for (const b of Composite.allBodies(world)) {
        if (b.isStatic || b === sim.proj) continue;
        const dx = b.position.x - x, dy = b.position.y - y, d = Math.sqrt(dx * dx + dy * dy);
        if (d > R) continue;
        const k = 1 - d / R, inv = d > 1 ? 1 / d : 0;
        Body.setStatic(b, false);
        if (b.isSleeping) import_matter_js.default.Sleeping.set(b, false);
        const v = Body.getVelocity(b), push = 13 * k * Math.sqrt(3 / Math.max(3, b.mass));
        Body.setVelocity(b, { x: v.x + dx * inv * push, y: v.y + dy * inv * push - 2 * k });
        if (b.plugin && b.plugin.kind === "piece") hurt(b, (b.plugin.mat === "stone" ? 45 : 70) * k, b.position.x, b.position.y);
      }
    }
    sim.special = function() {
      if (sim.phase !== "flight" || sim.specialUsed || !sim.proj) return false;
      const p = sim.proj, kind = p.plugin.proj, sp = PROJ[kind].special;
      if (!sp) return false;
      if (sim.firstImpact >= 0 && kind !== "cone") return false;
      sim.specialUsed = true;
      sim.log.push({ special: sim.flightFrame });
      if (sp === "split") {
        const v = Body.getVelocity(p), sp0 = Math.hypot(v.x, v.y), ang = Math.atan2(v.y, v.x);
        Composite.remove(world, p);
        sim.projs = sim.projs.filter((x) => x !== p);
        const kids = [];
        for (const off of [-0.2, 0, 0.2]) {
          const c = Bodies.rectangle(p.position.x, p.position.y + off * 60, 66, 22, { density: 34e-4, friction: 0.6, frictionAir: 0, restitution: 0.15, chamfer: { radius: 9 }, angle: ang + off, label: "proj" });
          c.plugin = { kind: "proj", proj: "log", small: true };
          Composite.add(world, c);
          Body.setVelocity(c, { x: Math.cos(ang + off) * sp0, y: Math.sin(ang + off) * sp0 });
          Body.setAngularVelocity(c, 0.05 * Math.sign(off || 1));
          kids.push(c);
          sim.projs.push(c);
        }
        sim.proj = kids[1];
        sim.events.push({ type: "split", x: p.position.x, y: p.position.y });
      } else if (sp === "blast") {
        const x = p.position.x, y = p.position.y;
        Composite.remove(world, p);
        sim.projs = sim.projs.filter((q) => q !== p);
        sim.proj = null;
        blast(x, y);
      } else if (sp === "boost") {
        const v = Body.getVelocity(p), s = Math.hypot(v.x, v.y) || 1;
        Body.setVelocity(p, { x: v.x / s * 30, y: v.y / s * 30 });
        sim.events.push({ type: "boost", x: p.position.x, y: p.position.y });
      }
      return true;
    };
    sim.canThrow = () => sim.phase === "aim";
    sim.current = () => sim.queue[0] || null;
    sim.launch = function(angleDeg, power) {
      if (sim.phase !== "aim" || !sim.queue.length) return false;
      const kind = sim.queue.shift();
      const p = makeProjectile(kind, ORIGIN.x, ORIGIN.y);
      Composite.add(world, p);
      Body.setVelocity(p, launchVel(angleDeg, power));
      if (kind === "log") Body.setAngularVelocity(p, -0.02);
      sim.proj = p;
      sim.projs.push(p);
      sim.throwsUsed++;
      sim.specialUsed = false;
      sim.flightFrame = 0;
      sim.calm = 0;
      sim.firstImpact = -1;
      sim.bombTimer = -1;
      sim.phase = "flight";
      sim.log.push({ throw: kind, angle: angleDeg, power });
      sim.events.push({ type: "throw", kind, angle: angleDeg, power });
      return true;
    };
    sim.addExtraThrow = function(kind) {
      sim.queue.push(kind || "boulder");
      sim.extraThrows++;
      if (sim.phase === "lost" || sim.lost) {
        sim.lost = false;
        sim.phase = "aim";
      }
    };
    function allCalm() {
      for (const b of Composite.allBodies(world)) {
        if (b.isStatic || b.isSleeping) continue;
        if (Body.getSpeed(b) > 0.22 || Math.abs(Body.getAngularVelocity(b)) > 0.012) return false;
      }
      return true;
    }
    sim.step = function() {
      if (sim.phase === "aim" || sim.phase === "lost") return;
      sim.frame++;
      for (let s = 0; s < SUBSTEPS; s++) {
        Engine.update(engine, DT);
        if (kill.size) {
          for (const b of kill) remove(b, "hit");
          kill.clear();
        }
      }
      for (const b of sim.pieces) {
        if (b.plugin.dead) continue;
        const out = b.position.y > GROUND_Y + 200 || b.position.x < -400 || b.position.x > WORLD_W + 500;
        if (out) {
          remove(b, "fell");
          continue;
        }
        if (b.plugin.mat === "poacher" && sim.damageOn) {
          let a = b.angle % (Math.PI * 2);
          if (a > Math.PI) a -= Math.PI * 2;
          if (a < -Math.PI) a += Math.PI * 2;
          if (Math.abs(a) > 0.95) remove(b, "topple");
        }
      }
      for (const p of sim.projs) if (p.plugin.hit) {
        p.frictionAir = 0.03;
        Body.setAngularVelocity(p, p.angularVelocity * 0.95);
      }
      for (const p of sim.projs.slice()) {
        if (p.position.y > GROUND_Y + 300 || p.position.x > WORLD_W + 600 || p.position.x < -400) {
          Composite.remove(world, p);
          sim.projs = sim.projs.filter((q) => q !== p);
          if (p === sim.proj) sim.proj = null;
        }
      }
      if (sim.phase === "settle") {
        if (sim.frame >= 75) {
          sim.damageOn = true;
          sim.phase = "aim";
          sim.calm = 0;
          sim.events.push({ type: "ready" });
        }
        return;
      }
      if (sim.phase === "flight") {
        sim.flightFrame++;
        if (sim.proj && sim.proj.plugin.proj === "cone" && !sim.specialUsed && sim.firstImpact >= 0 && sim.frame - sim.firstImpact >= 70) sim.special();
        if (sim.targetsLeft <= 0 && !sim.won) {
          sim.won = true;
          sim.events.push({ type: "cleared" });
        }
        sim.calm = allCalm() ? sim.calm + 1 : 0;
        const projGone = !sim.proj || sim.proj.isSleeping || Body.getSpeed(sim.proj) < 0.3;
        if (sim.flightFrame > 50 && sim.calm >= 24 && projGone || sim.flightFrame > 720) {
          for (const p of sim.projs) {
            Composite.remove(world, p);
            sim.events.push({ type: "poof", x: p.position.x, y: p.position.y });
          }
          sim.projs = [];
          sim.proj = null;
          if (sim.won) {
            sim.phase = "won";
            sim.score += sim.queue.length * POINTS.throwLeft;
            sim.events.push({ type: "won", score: sim.score });
          } else if (!sim.queue.length) {
            sim.phase = "lost";
            sim.lost = true;
            sim.events.push({ type: "lost" });
          } else {
            sim.phase = "aim";
            sim.events.push({ type: "ready" });
          }
        }
        return;
      }
    };
    sim.bodies = () => Composite.allBodies(world);
    sim.runUntilReady = function() {
      let g2 = 0;
      while (sim.phase === "settle" && g2++ < 500) sim.step();
    };
    return sim;
  }

  // src/levels.js
  var G = GROUND_Y;
  var T = 22;
  function frame(mat, cx, yb, span, h, opt) {
    opt = opt || {};
    const t = opt.t || T, slabMat = opt.slab || mat, pm = opt.post || mat;
    const items = [
      blk(pm, cx - span / 2 + t / 2, yb, t, h),
      blk(pm, cx + span / 2 - t / 2, yb, t, h),
      blk(slabMat, cx, yb - h, span + (opt.over || 16), t)
    ];
    return { items, top: yb - h - t };
  }
  function tower(mat, cx, yb, span, h, floors, opt) {
    let items = [], y = yb;
    for (let i = 0; i < floors; i++) {
      const f = frame(mat, cx, y, span, h, opt);
      items = items.concat(f.items);
      y = f.top;
    }
    return { items, top: y };
  }
  var poacher = (x, yb) => blk("poacher", x, yb, 42, 60);
  var tent = (x, yb, w) => blk("tent", x, yb, w || 96, 64);
  var cage = (x, yb, animal) => blk("cage", x, yb, 62, 56, { animal: animal || "fox" });
  var wall = (mat, x, yb, w, h) => blk(mat, x, yb, w, h);
  function L(id, name, throws, build, hint) {
    const items = build();
    return { id, name, throws, items, hint: hint || "" };
  }
  var AREA1 = { name: "Whispering Pines", bg: "pines" };
  var LEVELS = [
    L(1, "First Toss", ["boulder", "boulder", "boulder"], () => {
      const f = frame("wood", 1150, G, 130, 90);
      return [...f.items, poacher(1150, f.top), tent(1360, G)];
    }, "Drag back, then let go to throw. Knock the poacher off his perch!"),
    L(2, "The Lookout", ["boulder", "boulder", "boulder"], () => {
      const t = tower("wood", 1250, G, 120, 100, 2);
      return [...t.items, poacher(1250, t.top), poacher(1250, G)];
    }, "Towers fall the way you push them. Hit them high!"),
    L(3, "Two Camps", ["boulder", "boulder", "boulder"], () => {
      const f = frame("wood", 1400, G, 130, 110);
      return [wall("wood", 1010, G, 30, 90), poacher(1070, G), ...f.items, poacher(1400, f.top), tent(1590, G, 90)];
    }),
    L(4, "Stone Wall", ["boulder", "boulder", "boulder"], () => {
      const f = frame("wood", 1180, G, 120, 96);
      return [wall("stone", 1e3, G, 40, 170), ...f.items, poacher(1180, G), poacher(1180, f.top), tent(1380, G)];
    }, "Stone is tough. Lob your boulder over the wall."),
    L(5, "Log Day", ["log", "log", "boulder"], () => {
      const items = [
        blk("wood", 1e3, G, T, 110),
        blk("wood", 1200, G, T, 110),
        blk("wood", 1400, G, T, 110),
        blk("wood", 1600, G, T, 110),
        blk("plank", 1097, G - 110, 206, T),
        blk("plank", 1300, G - 110, 196, T),
        blk("plank", 1503, G - 110, 206, T)
      ];
      const top = G - 110 - T;
      return [...items, poacher(1100, top), poacher(1300, top), poacher(1500, top)];
    }, "Logs are great on wood. Tap while a log flies to split it into three!"),
    L(6, "Bunkhouse", ["log", "boulder", "log"], () => {
      const a = frame("wood", 1250, G, 280, 100);
      const b = frame("wood", 1250, a.top, 280, 100);
      return [...a.items, ...b.items, poacher(1200, G), poacher(1300, a.top), poacher(1250, b.top)];
    }),
    L(7, "Cage Rescue", ["boulder", "log", "boulder"], () => {
      const f = frame("wood", 1300, G, 120, 90);
      return [...f.items, cage(1300, f.top, "fox"), poacher(1150, G), poacher(1450, G), tent(1600, G, 90)];
    }, "Break cages to free the animals for bonus points."),
    L(8, "High Perch", ["boulder", "boulder"], () => {
      const t = tower("wood", 1420, G, 90, 95, 3, { over: 10 });
      return [...t.items, poacher(1420, t.top)];
    }, "Only two throws. Topple the whole tower!"),
    L(9, "Bomb Shelter", ["cone", "cone", "boulder"], () => {
      const f = frame("stone", 1250, G, 220, 90, { slab: "wood" });
      return [...f.items, poacher(1200, G), poacher(1300, G), blk("stone", 1250, f.top, 120, 30)];
    }, "Pine Cone Bombs burst when you tap, or a moment after they land."),
    L(10, "Twin Towers", ["cone", "log", "boulder"], () => {
      const a = tower("wood", 1100, G, 110, 100, 2), b = tower("wood", 1480, G, 110, 100, 2);
      return [...a.items, poacher(1100, a.top), ...b.items, poacher(1480, b.top), tent(1290, G)];
    }),
    L(11, "Stone Fort", ["boulder", "cone", "boulder", "log"], () => {
      const f = frame("wood", 1300, G, 200, 100, { post: "stone" });
      return [
        wall("stone", 1120, G, 36, 140),
        wall("stone", 1480, G, 36, 140),
        ...f.items,
        poacher(1250, G),
        poacher(1350, G),
        poacher(1300, f.top)
      ];
    }),
    L(12, "Acorn Alley", ["acorn", "acorn", "boulder"], () => {
      const f = frame("wood", 1640, G, 110, 150);
      return [wall("stone", 1050, G, 40, 230), wall("stone", 1300, G, 40, 260), ...f.items, poacher(1640, f.top), poacher(1460, G)];
    }, "Tap while a Giant Acorn flies to rocket it straight ahead."),
    L(13, "Long Camp", ["log", "acorn", "cone", "boulder", "boulder"], () => {
      const a = frame("wood", 1e3, G, 110, 80), b = frame("wood", 1520, G, 120, 120);
      return [...a.items, poacher(1e3, a.top), poacher(1230, G), tent(1340, G, 80), ...b.items, poacher(1520, b.top), poacher(1680, G)];
    }),
    L(14, "Logging Camp", ["cone", "log", "acorn", "boulder"], () => {
      const a = tower("wood", 1220, G, 130, 95, 2, { post: "wood" });
      const b = frame("stone", 1480, G, 120, 100, { slab: "wood" });
      return [...a.items, poacher(1220, a.top), poacher(1220, G), ...b.items, cage(1480, G, "raccoon"), poacher(1480, b.top)];
    }),
    L(15, "The Sawmill Tower", ["boulder", "log", "cone", "acorn", "boulder"], () => {
      const base = frame("stone", 1300, G, 240, 110, { slab: "wood" });
      const m1 = frame("wood", 1300, base.top, 200, 100);
      const m2 = frame("wood", 1300, m1.top, 150, 95);
      const out = frame("stone", 1660, G, 110, 150, { slab: "stone" });
      const tough = (it) => Object.assign(it, { hpMul: 1.6 });
      return [
        ...base.items.map(tough),
        poacher(1250, G),
        cage(1350, G, "rabbit"),
        ...m1.items,
        poacher(1300, base.top),
        ...m2.items,
        poacher(1300, m1.top),
        poacher(1300, m2.top),
        wall("stone", 1500, G, 40, 120),
        ...out.items,
        poacher(1660, out.top)
      ];
    }, "Boss camp! Bring the whole sawmill tower down - and the lookout behind it.")
  ];
  var PAR = { 1: 1, 2: 1, 3: 2, 4: 2, 5: 2, 6: 1, 7: 2, 8: 1, 9: 2, 10: 2, 11: 2, 12: 3, 13: 3, 14: 2, 15: 2 };

  // src/audio.js
  var MUSIC_TRACKS = { pines: null };
  var ctx = null;
  var master;
  var sfxBus;
  var musicBus;
  var ambBus;
  var comp;
  var noiseBuf = null;
  var pinkBuf = null;
  var S = { sfx: true, music: true, unlocked: false, suspended: false };
  var musicTimer = null;
  var musicEl = null;
  var ambNodes = null;
  var birdTimer = null;
  var musicStep = 0;
  var nextNoteT = 0;
  function initAudio() {
    if (ctx) return ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -14;
    comp.knee.value = 8;
    comp.ratio.value = 4;
    comp.attack.value = 4e-3;
    comp.release.value = 0.18;
    master = ctx.createGain();
    master.gain.value = 0.9;
    sfxBus = ctx.createGain();
    musicBus = ctx.createGain();
    ambBus = ctx.createGain();
    sfxBus.gain.value = S.sfx ? 1 : 0;
    musicBus.gain.value = S.music ? 0.32 : 0;
    ambBus.gain.value = S.sfx ? 0.55 : 0;
    sfxBus.connect(comp);
    musicBus.connect(comp);
    ambBus.connect(comp);
    comp.connect(master);
    master.connect(ctx.destination);
    window.BBAudioOut = master;
    const len = ctx.sampleRate * 2;
    noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    let seed = 12345;
    for (let i = 0; i < len; i++) {
      seed = seed * 1103515245 + 12345 & 2147483647;
      d[i] = seed / 1073741823 - 1;
    }
    pinkBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    const p = pinkBuf.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < len; i++) {
      const w = d[i];
      b0 = 0.99765 * b0 + w * 0.099046;
      b1 = 0.963 * b1 + w * 0.2965164;
      b2 = 0.57 * b2 + w * 1.0526913;
      p[i] = (b0 + b1 + b2 + w * 0.1848) * 0.18;
    }
    return ctx;
  }
  function unlockAudio() {
    initAudio();
    if (!ctx) return;
    if (ctx.state === "suspended" && !S.suspended) ctx.resume().catch(() => {
    });
    if (!S.unlocked) {
      S.unlocked = true;
      startAmbience();
      startMusic();
    }
  }
  function setSfx(on) {
    S.sfx = on;
    if (sfxBus) {
      sfxBus.gain.value = on ? 1 : 0;
      ambBus.gain.value = on ? 0.55 : 0;
    }
  }
  function setMusic(on) {
    S.music = on;
    if (musicBus) musicBus.gain.value = on ? 0.32 : 0;
    if (musicEl) musicEl.muted = !on;
  }
  function suspendAudio() {
    S.suspended = true;
    try {
      ctx && ctx.suspend();
    } catch (_) {
    }
    if (musicEl) musicEl.pause();
  }
  function resumeAudio() {
    S.suspended = false;
    try {
      ctx && ctx.resume();
    } catch (_) {
    }
    if (musicEl && S.music) musicEl.play().catch(() => {
    });
  }
  var now = () => ctx.currentTime;
  var ok = () => ctx && S.unlocked && ctx.state !== "closed";
  function noise(t, dur, { type = "bandpass", f = 1e3, q = 1, gain = 0.5, attack = 2e-3, f2 = null, pink = false, dest = sfxBus, rate = 1 } = {}) {
    const src = ctx.createBufferSource();
    src.buffer = pink ? pinkBuf : noiseBuf;
    src.playbackRate.value = rate;
    src.loop = true;
    const fl = ctx.createBiquadFilter();
    fl.type = type;
    fl.frequency.setValueAtTime(f, t);
    fl.Q.value = q;
    if (f2) fl.frequency.exponentialRampToValueAtTime(Math.max(30, f2), t + dur);
    const g2 = ctx.createGain();
    g2.gain.setValueAtTime(1e-4, t);
    g2.gain.exponentialRampToValueAtTime(gain, t + attack);
    g2.gain.exponentialRampToValueAtTime(1e-4, t + dur);
    src.connect(fl);
    fl.connect(g2);
    g2.connect(dest);
    src.start(t, Math.random() * 1.5);
    src.stop(t + dur + 0.05);
    return g2;
  }
  function tone(t, dur, { type = "sine", f = 200, f2 = null, gain = 0.4, attack = 3e-3, dest = sfxBus, curve = "exp" } = {}) {
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(f, t);
    if (f2) {
      if (curve === "exp") o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t + dur);
      else o.frequency.linearRampToValueAtTime(f2, t + dur);
    }
    const g2 = ctx.createGain();
    g2.gain.setValueAtTime(1e-4, t);
    g2.gain.exponentialRampToValueAtTime(gain, t + attack);
    g2.gain.exponentialRampToValueAtTime(1e-4, t + dur);
    o.connect(g2);
    g2.connect(dest);
    o.start(t);
    o.stop(t + dur + 0.05);
    return o;
  }
  var lastImpact = 0;
  var impactsThisFrame = 0;
  function frameTick() {
    impactsThisFrame = 0;
  }
  function impact(e, matA, matB) {
    if (!ok() || impactsThisFrame > 3) return;
    const t = now();
    if (t - lastImpact < 0.025 && e < 20) return;
    lastImpact = t;
    impactsThisFrame++;
    const k = Math.min(1, e / 40), v = 0.12 + 0.6 * k;
    const mats = [matA, matB];
    const has = (m) => mats.includes(m);
    const pitch = 0.85 + Math.random() * 0.3;
    tone(t, 0.12 + 0.2 * k, { f: (has("stone") ? 95 : has("boulder") ? 70 : 120) * pitch, f2: 40, gain: v * 0.9 });
    if (has("stone") || has("boulder")) {
      noise(t, 0.08 + 0.15 * k, { type: "bandpass", f: 520 * pitch, q: 0.9, gain: v * 0.55, f2: 260 });
      noise(t + 4e-3, 0.035, { type: "highpass", f: 2600, q: 0.7, gain: v * 0.35 });
    }
    if (has("wood") || has("plank") || has("log") || has("cage")) {
      noise(t, 0.06 + 0.1 * k, { type: "bandpass", f: 950 * pitch, q: 2.2, gain: v * 0.6, f2: 620 });
      tone(t, 0.09, { type: "triangle", f: 330 * pitch, f2: 210, gain: v * 0.22 });
    }
    if (has("ground")) noise(t, 0.18 + 0.15 * k, { type: "lowpass", f: 380, q: 0.6, gain: v * 0.5, pink: true });
    if (has("tent")) noise(t, 0.12, { type: "bandpass", f: 400, q: 0.6, gain: v * 0.35 });
    if (has("poacher")) tone(t, 0.1, { type: "sine", f: 180, f2: 90, gain: v * 0.4 });
  }
  function breakSound(mat, size) {
    if (!ok()) return;
    const t = now(), big = Math.min(1.4, (size || 2e3) / 3e3);
    if (mat === "stone") {
      noise(t, 0.5 + 0.2 * big, { type: "lowpass", f: 1400, q: 0.5, gain: 0.55, f2: 300, pink: true });
      noise(t, 0.05, { type: "highpass", f: 3e3, gain: 0.4 });
      tone(t, 0.35, { f: 75, f2: 35, gain: 0.6 });
      for (let i = 0; i < 6; i++) noise(t + 0.05 + Math.random() * 0.35, 0.04, { type: "bandpass", f: 1500 + Math.random() * 2500, q: 3, gain: 0.18 });
    } else if (mat === "tent") {
      noise(t, 0.35, { type: "bandpass", f: 700, q: 0.8, gain: 0.35, f2: 300 });
      tone(t, 0.18, { type: "sine", f: 140, f2: 70, gain: 0.25 });
    } else {
      noise(t, 0.04, { type: "highpass", f: 2200, q: 0.8, gain: 0.55 });
      noise(t, 0.22, { type: "bandpass", f: 1300, q: 1.6, gain: 0.45, f2: 500 });
      tone(t, 0.2, { f: 140, f2: 60, gain: 0.45 });
      for (let i = 0; i < 9; i++) noise(t + 0.02 + Math.random() * 0.28, 0.025, { type: "bandpass", f: 1800 + Math.random() * 3200, q: 4, gain: 0.16 + Math.random() * 0.12 });
    }
  }
  function creak() {
    if (!ok()) return;
    const t = now(), dur = 0.5 + Math.random() * 0.5, base = 95 + Math.random() * 70;
    const o = ctx.createOscillator();
    o.type = "sawtooth";
    o.frequency.setValueAtTime(base, t);
    for (let i = 1; i <= 6; i++) o.frequency.linearRampToValueAtTime(base * (0.8 + Math.random() * 0.6), t + dur * i / 6);
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 700 + Math.random() * 500;
    bp.Q.value = 7;
    const bp2 = ctx.createBiquadFilter();
    bp2.type = "bandpass";
    bp2.frequency.value = 1900;
    bp2.Q.value = 5;
    const g2 = ctx.createGain();
    g2.gain.setValueAtTime(1e-4, t);
    g2.gain.linearRampToValueAtTime(0.14, t + 0.08);
    g2.gain.setValueAtTime(0.14, t + dur - 0.15);
    g2.gain.linearRampToValueAtTime(1e-4, t + dur);
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 18 + Math.random() * 14;
    const lg = ctx.createGain();
    lg.gain.value = 0.07;
    lfo.connect(lg);
    lg.connect(g2.gain);
    o.connect(bp);
    bp.connect(g2);
    o.connect(bp2);
    bp2.connect(g2);
    g2.connect(sfxBus);
    o.start(t);
    lfo.start(t);
    o.stop(t + dur + 0.05);
    lfo.stop(t + dur + 0.05);
  }
  function voice(t, dur, f0, f1, { formants = [[650, 6], [1100, 7], [2400, 9]], gain = 0.35, vibrato = 0, breath = 0.15, type = "sawtooth" } = {}) {
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(f0, t);
    o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    if (vibrato) {
      const l = ctx.createOscillator();
      l.frequency.value = 6.5;
      const lg = ctx.createGain();
      lg.gain.value = vibrato;
      l.connect(lg);
      lg.connect(o.frequency);
      l.start(t);
      l.stop(t + dur + 0.05);
    }
    const g2 = ctx.createGain();
    g2.gain.setValueAtTime(1e-4, t);
    g2.gain.exponentialRampToValueAtTime(gain, t + 0.04);
    g2.gain.setValueAtTime(gain, t + dur * 0.6);
    g2.gain.exponentialRampToValueAtTime(1e-4, t + dur);
    const mix = ctx.createGain();
    mix.gain.value = 1;
    for (const [f, q] of formants) {
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = f;
      bp.Q.value = q;
      o.connect(bp);
      bp.connect(mix);
    }
    const ws = ctx.createWaveShaper();
    const c = new Float32Array(256);
    for (let i = 0; i < 256; i++) {
      const x = i / 128 - 1;
      c[i] = Math.tanh(x * 2.2);
    }
    ws.curve = c;
    mix.connect(ws);
    ws.connect(g2);
    g2.connect(sfxBus);
    o.start(t);
    o.stop(t + dur + 0.05);
    if (breath) noise(t, dur, { type: "bandpass", f: 900, q: 1.2, gain: breath, attack: 0.03 });
  }
  function grunt(power) {
    if (!ok()) return;
    const t = now(), p = 0.9 + Math.random() * 0.2;
    voice(t, 0.22 + 0.1 * (power || 0.5), 150 * p, 95 * p, { gain: 0.32, formants: [[520, 5], [950, 6], [2300, 8]], breath: 0.12 });
  }
  function whoosh(power) {
    if (!ok()) return;
    const t = now();
    noise(t, 0.35, { type: "bandpass", f: 350, f2: 1600 + 800 * (power || 0.5), q: 1.4, gain: 0.25 + 0.2 * (power || 0.5), attack: 0.05 });
  }
  function roar() {
    if (!ok()) return;
    const t = now();
    voice(t, 1.15, 170, 105, { gain: 0.42, vibrato: 9, formants: [[600, 4], [1e3, 5], [2500, 7]], breath: 0.2 });
    voice(t + 0.02, 1.1, 85, 55, { gain: 0.22, formants: [[300, 4], [700, 4]], breath: 0 });
  }
  function sigh() {
    if (!ok()) return;
    const t = now();
    noise(t, 0.9, { type: "bandpass", f: 1100, f2: 500, q: 1.5, gain: 0.25, attack: 0.15, pink: true });
    voice(t + 0.05, 0.75, 120, 80, { gain: 0.12, formants: [[500, 4], [900, 5]], breath: 0 });
  }
  function yelp() {
    if (!ok()) return;
    const t = now(), p = 0.85 + Math.random() * 0.35;
    voice(t, 0.32, 420 * p, 760 * p, { gain: 0.2, formants: [[800, 5], [1300, 6], [2700, 8]], vibrato: 25, breath: 0.05, type: "square" });
    voice(t + 0.3, 0.38, 720 * p, 380 * p, { gain: 0.16, formants: [[750, 5], [1200, 6]], vibrato: 30, breath: 0, type: "square" });
  }
  function chirp() {
    if (!ok()) return;
    const t = now();
    for (let i = 0; i < 3; i++) tone(t + i * 0.09, 0.07, { f: 2200 + Math.random() * 600, f2: 3200 + Math.random() * 600, gain: 0.12 });
  }
  function boom() {
    if (!ok()) return;
    const t = now();
    noise(t, 0.9, { type: "lowpass", f: 2200, f2: 120, q: 0.4, gain: 0.8, pink: true });
    tone(t, 0.6, { f: 90, f2: 28, gain: 0.85 });
    noise(t, 0.06, { type: "highpass", f: 1800, gain: 0.5 });
  }
  function splitSnd() {
    if (!ok()) return;
    const t = now();
    noise(t, 0.05, { type: "highpass", f: 2500, gain: 0.5 });
    noise(t, 0.2, { type: "bandpass", f: 1200, q: 2, gain: 0.3, f2: 700 });
    tone(t, 0.15, { type: "triangle", f: 600, f2: 900, gain: 0.12 });
  }
  function boostSnd() {
    if (!ok()) return;
    const t = now();
    tone(t, 0.35, { type: "sawtooth", f: 300, f2: 1400, gain: 0.08 });
    noise(t, 0.4, { type: "bandpass", f: 800, f2: 3e3, q: 2, gain: 0.3, attack: 0.02 });
  }
  function poofSnd() {
    if (!ok()) return;
    noise(now(), 0.25, { type: "bandpass", f: 600, f2: 1600, q: 0.8, gain: 0.15, attack: 0.03 });
  }
  function click() {
    if (!ok()) return;
    const t = now();
    tone(t, 0.08, { type: "sine", f: 680, f2: 980, gain: 0.18 });
    tone(t, 0.05, { type: "triangle", f: 1400, gain: 0.05 });
  }
  function star(i) {
    if (!ok()) return;
    const t = now(), f = [784, 988, 1175][i] || 1175;
    for (const [m, g2] of [[1, 0.22], [2, 0.08], [3.01, 0.05], [4.2, 0.03]]) tone(t, 0.9, { f: f * m, gain: g2, attack: 4e-3 });
  }
  function failJingle() {
    if (!ok()) return;
    const t = now();
    [392, 349, 311, 262].forEach((f, i) => tone(t + i * 0.16, 0.3, { type: "triangle", f, gain: 0.16 }));
  }
  function winJingle() {
    if (!ok()) return;
    const t = now();
    [523, 659, 784, 1047, 784, 1047].forEach((f, i) => {
      tone(t + i * 0.11, 0.35, { type: "triangle", f, gain: 0.15 });
      tone(t + i * 0.11, 0.35, { type: "sine", f: f * 2, gain: 0.04 });
    });
  }
  function startAmbience() {
    if (ambNodes || !ctx) return;
    const src = ctx.createBufferSource();
    src.buffer = pinkBuf;
    src.loop = true;
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 520;
    lp.Q.value = 0.4;
    const g2 = ctx.createGain();
    g2.gain.value = 0.22;
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.09;
    const lg = ctx.createGain();
    lg.gain.value = 0.12;
    lfo.connect(lg);
    lg.connect(g2.gain);
    const lfo2 = ctx.createOscillator();
    lfo2.frequency.value = 0.05;
    const lg2 = ctx.createGain();
    lg2.gain.value = 260;
    lfo2.connect(lg2);
    lg2.connect(lp.frequency);
    src.connect(lp);
    lp.connect(g2);
    g2.connect(ambBus);
    src.start();
    lfo.start();
    lfo2.start();
    const src2 = ctx.createBufferSource();
    src2.buffer = noiseBuf;
    src2.loop = true;
    const hp = ctx.createBiquadFilter();
    hp.type = "bandpass";
    hp.frequency.value = 3800;
    hp.Q.value = 0.7;
    const g22 = ctx.createGain();
    g22.gain.value = 0.012;
    const l3 = ctx.createOscillator();
    l3.frequency.value = 0.13;
    const lg3 = ctx.createGain();
    lg3.gain.value = 0.01;
    l3.connect(lg3);
    lg3.connect(g22.gain);
    src2.connect(hp);
    hp.connect(g22);
    g22.connect(ambBus);
    src2.start();
    l3.start();
    ambNodes = { src, src2 };
    const bird = () => {
      if (ctx && !S.suspended && ctx.state === "running") {
        const t = now() + 0.05, kind = Math.random();
        if (kind < 0.5) {
          const f = 2600 + Math.random() * 1500;
          for (let i = 0; i < 2 + (Math.random() * 3 | 0); i++) tone(t + i * 0.13, 0.1, { f, f2: f * (1.25 + Math.random() * 0.2), gain: 0.035, dest: ambBus });
        } else if (kind < 0.8) {
          tone(t, 0.35, { f: 1900, f2: 1400, gain: 0.03, dest: ambBus, curve: "lin" });
          tone(t + 0.42, 0.3, { f: 2100, f2: 1500, gain: 0.025, dest: ambBus, curve: "lin" });
        } else {
          for (let i = 0; i < 6; i++) tone(t + i * 0.05, 0.04, { f: 4200 + Math.random() * 600, gain: 0.02, dest: ambBus });
        }
      }
      birdTimer = setTimeout(bird, 2200 + Math.random() * 4800);
    };
    birdTimer = setTimeout(bird, 1500);
  }
  var PROG = [[0, 4, 7], [-3, 0, 4], [5, 9, 12], [7, 11, 14]];
  var MEL = [12, null, 14, 16, null, 14, 12, null, 9, null, 12, null, 11, null, 7, null];
  function pluck(t, midi, gain, dur) {
    const f = 440 * Math.pow(2, (midi - 69) / 12);
    const o = ctx.createOscillator();
    o.type = "triangle";
    o.frequency.value = f;
    const o2 = ctx.createOscillator();
    o2.type = "sine";
    o2.frequency.value = f * 2.003;
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(3200, t);
    lp.frequency.exponentialRampToValueAtTime(700, t + dur);
    const g2 = ctx.createGain();
    g2.gain.setValueAtTime(1e-4, t);
    g2.gain.exponentialRampToValueAtTime(gain, t + 6e-3);
    g2.gain.exponentialRampToValueAtTime(1e-4, t + dur);
    const g22 = ctx.createGain();
    g22.gain.value = 0.25;
    o.connect(lp);
    o2.connect(g22);
    g22.connect(lp);
    lp.connect(g2);
    g2.connect(musicBus);
    o.start(t);
    o2.start(t);
    o.stop(t + dur + 0.05);
    o2.stop(t + dur + 0.05);
  }
  function startMusic() {
    if (!ctx || musicTimer || musicEl) return;
    if (MUSIC_TRACKS.pines) {
      try {
        musicEl = new Audio(MUSIC_TRACKS.pines);
        musicEl.loop = true;
        musicEl.volume = 0.5;
        musicEl.muted = !S.music;
        try {
          const node = ctx.createMediaElementSource(musicEl);
          node.connect(musicBus);
          musicBus.gain.value = S.music ? 0.9 : 0;
        } catch (_) {
        }
        musicEl.play().catch(() => {
        });
        return;
      } catch (_) {
        musicEl = null;
      }
    }
    const spb = 60 / 92 / 2;
    nextNoteT = ctx.currentTime + 0.1;
    musicTimer = setInterval(() => {
      if (!ctx || ctx.state !== "running") return;
      while (nextNoteT < ctx.currentTime + 0.25) {
        const bar = Math.floor(musicStep / 8) % 4, st = musicStep % 8, ch = PROG[bar], root = 48;
        const pat = [0, 2, 1, 2, 0, 2, 1, 2];
        pluck(nextNoteT, root + ch[pat[st]] + (st % 2 ? 12 : 0), st === 0 ? 0.16 : 0.09, 0.9);
        if (st === 0) pluck(nextNoteT, root - 12 + ch[0], 0.15, 1.6);
        const m = MEL[musicStep % 16];
        if (m != null && Math.floor(musicStep / 16) % 2 === 1) pluck(nextNoteT, 60 + m, 0.07, 0.6);
        musicStep++;
        nextNoteT += spb;
      }
    }, 60);
  }

  // src/art.js
  var IMG = {};
  function loadImages(base) {
    const list = { bg: "assets/bg-pines.jpg", key: "assets/keyart.jpg", bigfoot: "assets/bigfoot.png", poacher: "assets/poacher.png" };
    return Promise.all(Object.entries(list).map(([k, src]) => new Promise((res) => {
      const im = new Image();
      im.onload = () => {
        IMG[k] = im;
        res();
      };
      im.onerror = () => res();
      im.src = (base || "") + src;
    })));
  }
  function mk(w, h) {
    const c = document.createElement("canvas");
    c.width = Math.max(1, Math.ceil(w));
    c.height = Math.max(1, Math.ceil(h));
    return c;
  }
  function rng(seed) {
    let s = seed >>> 0 || 1;
    return () => {
      s = s * 1664525 + 1013904223 >>> 0;
      return s / 4294967296;
    };
  }
  function rr(g2, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    g2.beginPath();
    g2.moveTo(x + r, y);
    g2.arcTo(x + w, y, x + w, y + h, r);
    g2.arcTo(x + w, y + h, x, y + h, r);
    g2.arcTo(x, y + h, x, y, r);
    g2.arcTo(x, y, x + w, y, r);
    g2.closePath();
  }
  var cache = /* @__PURE__ */ new Map();
  var RES = 2;
  function blockTex(mat, w, h) {
    const key = mat + w + "x" + h;
    if (cache.has(key)) return cache.get(key);
    const pad = 3, W2 = (w + pad * 2) * RES, H2 = (h + pad * 2) * RES;
    const c = mk(W2, H2), g2 = c.getContext("2d");
    g2.scale(RES, RES);
    g2.translate(pad, pad);
    const R = rng(w * 131 + h * 7 + mat.length * 999);
    if (mat === "wood" || mat === "plank") {
      const light = mat === "plank";
      const horiz = w >= h;
      const gr = horiz ? g2.createLinearGradient(0, 0, 0, h) : g2.createLinearGradient(0, 0, w, 0);
      gr.addColorStop(0, light ? "#e7b675" : "#d99a55");
      gr.addColorStop(0.45, light ? "#d29a58" : "#b97839");
      gr.addColorStop(1, light ? "#a8703a" : "#8a5427");
      rr(g2, 0, 0, w, h, 4);
      g2.fillStyle = gr;
      g2.fill();
      g2.save();
      rr(g2, 0, 0, w, h, 4);
      g2.clip();
      const L2 = horiz ? w : h, S2 = horiz ? h : w;
      for (let i = 0; i < Math.max(3, S2 / 5); i++) {
        const off = R() * S2, amp = 0.6 + R() * 1.6, ph = R() * 6;
        g2.beginPath();
        for (let t = 0; t <= L2; t += 4) {
          const o = off + Math.sin(t * 0.045 + ph) * amp;
          horiz ? t ? g2.lineTo(t, o) : g2.moveTo(t, o) : t ? g2.lineTo(o, t) : g2.moveTo(o, t);
        }
        g2.strokeStyle = `rgba(80,40,10,${0.12 + R() * 0.18})`;
        g2.lineWidth = 0.6 + R() * 0.9;
        g2.stroke();
      }
      for (let i = 0; i < L2 / 70; i++) {
        const a = R() * L2, b = S2 * (0.25 + R() * 0.5);
        g2.beginPath();
        horiz ? g2.ellipse(a, b, 4, 2, 0, 0, 7) : g2.ellipse(b, a, 2, 4, 0, 0, 7);
        g2.fillStyle = "rgba(90,45,15,.45)";
        g2.fill();
      }
      g2.fillStyle = "rgba(255,240,200,.35)";
      horiz ? g2.fillRect(0, 0, w, 2.2) : g2.fillRect(0, 0, 2.2, h);
      g2.fillStyle = "rgba(60,25,5,.35)";
      horiz ? g2.fillRect(0, h - 2.5, w, 2.5) : g2.fillRect(w - 2.5, 0, 2.5, h);
      g2.restore();
      g2.fillStyle = "#5b5550";
      const nails = horiz ? [[5, h / 2], [w - 5, h / 2]] : [[w / 2, 5], [w / 2, h - 5]];
      for (const [x, y] of nails) {
        g2.beginPath();
        g2.arc(x, y, 1.6, 0, 7);
        g2.fill();
      }
      rr(g2, 0, 0, w, h, 4);
      g2.strokeStyle = "#4a2a10";
      g2.lineWidth = 1.6;
      g2.stroke();
    } else if (mat === "stone") {
      const gr = g2.createLinearGradient(0, 0, w * 0.3, h);
      gr.addColorStop(0, "#b9c2cc");
      gr.addColorStop(0.5, "#8f9aa6");
      gr.addColorStop(1, "#68727e");
      rr(g2, 0, 0, w, h, 6);
      g2.fillStyle = gr;
      g2.fill();
      g2.save();
      rr(g2, 0, 0, w, h, 6);
      g2.clip();
      for (let i = 0; i < w * h / 500 + 3; i++) {
        const x = R() * w, y = R() * h, s = 6 + R() * 14;
        g2.beginPath();
        g2.moveTo(x, y - s);
        g2.lineTo(x + s * 0.9, y - s * 0.2);
        g2.lineTo(x + s * 0.4, y + s * 0.8);
        g2.lineTo(x - s * 0.7, y + s * 0.5);
        g2.closePath();
        g2.fillStyle = R() < 0.5 ? "rgba(255,255,255,.08)" : "rgba(30,40,55,.10)";
        g2.fill();
      }
      for (let i = 0; i < w * h / 60; i++) {
        g2.fillStyle = R() < 0.5 ? "rgba(255,255,255,.18)" : "rgba(20,25,35,.18)";
        g2.fillRect(R() * w, R() * h, 1, 1);
      }
      g2.fillStyle = "rgba(110,150,60,.55)";
      for (let i = 0; i < w / 10; i++) {
        g2.beginPath();
        g2.arc(R() * w, R() * 3, 1.5 + R() * 3, 0, 7);
        g2.fill();
      }
      g2.fillStyle = "rgba(255,255,255,.25)";
      g2.fillRect(0, 0, w, 2);
      g2.restore();
      rr(g2, 0, 0, w, h, 6);
      g2.strokeStyle = "#3a4250";
      g2.lineWidth = 1.8;
      g2.stroke();
    } else if (mat === "cage") {
      g2.fillStyle = "rgba(40,25,10,.18)";
      rr(g2, 0, 0, w, h, 4);
      g2.fill();
      for (let i = 1; i < 5; i++) {
        const x = w / 5 * i;
        g2.fillStyle = "#8a5a2b";
        g2.fillRect(x - 2, 3, 4, h - 6);
        g2.fillStyle = "rgba(255,220,170,.35)";
        g2.fillRect(x - 2, 3, 1.2, h - 6);
      }
      for (const y of [0, h - 7]) {
        const gr = g2.createLinearGradient(0, y, 0, y + 7);
        gr.addColorStop(0, "#d2965a");
        gr.addColorStop(1, "#8a5427");
        g2.fillStyle = gr;
        rr(g2, 0, y, w, 7, 2);
        g2.fill();
        g2.strokeStyle = "#4a2a10";
        g2.lineWidth = 1.2;
        g2.stroke();
      }
      g2.fillStyle = "#c9a14a";
      g2.fillRect(w / 2 - 5, h / 2 - 4, 10, 9);
      g2.strokeStyle = "#6a4a10";
      g2.strokeRect(w / 2 - 5, h / 2 - 4, 10, 9);
    } else if (mat === "tent") {
      const gr = g2.createLinearGradient(0, 0, w, 0);
      gr.addColorStop(0, "#ff9a3c");
      gr.addColorStop(0.5, "#f07a22");
      gr.addColorStop(0.51, "#d8601a");
      gr.addColorStop(1, "#b84d12");
      g2.beginPath();
      g2.moveTo(0, h);
      g2.lineTo(w / 2, 0);
      g2.lineTo(w, h);
      g2.closePath();
      g2.fillStyle = gr;
      g2.fill();
      g2.save();
      g2.clip();
      g2.fillStyle = "rgba(255,230,160,.35)";
      for (let i = 0; i < 3; i++) g2.fillRect(0, h * (0.35 + i * 0.22), w, 3);
      g2.beginPath();
      g2.moveTo(w / 2 - 12, h);
      g2.lineTo(w / 2, h * 0.4);
      g2.lineTo(w / 2 + 12, h);
      g2.fillStyle = "#4a2212";
      g2.fill();
      g2.restore();
      g2.beginPath();
      g2.moveTo(0, h);
      g2.lineTo(w / 2, 0);
      g2.lineTo(w, h);
      g2.closePath();
      g2.strokeStyle = "#6a2a08";
      g2.lineWidth = 1.6;
      g2.stroke();
    }
    const crack = (level) => {
      const cc = mk(W2, H2), q = cc.getContext("2d");
      q.scale(RES, RES);
      q.translate(pad, pad);
      q.save();
      rr(q, 0, 0, w, h, 4);
      q.clip();
      const n = level === 1 ? 2 : 5;
      for (let i = 0; i < n; i++) {
        let x = R() * w, y = R() * h;
        q.beginPath();
        q.moveTo(x, y);
        for (let k = 0; k < 5; k++) {
          x += (R() - 0.5) * Math.min(w, 40);
          y += (R() - 0.5) * Math.min(h, 40);
          q.lineTo(x, y);
        }
        q.strokeStyle = mat === "stone" ? "rgba(30,35,45,.75)" : "rgba(50,22,5,.8)";
        q.lineWidth = level === 1 ? 1.1 : 1.6;
        q.stroke();
        q.strokeStyle = "rgba(255,255,255,.18)";
        q.lineWidth = 0.6;
        q.translate(0.8, 0.8);
        q.stroke();
        q.translate(-0.8, -0.8);
      }
      q.restore();
      return cc;
    };
    const out = { c, pad, crack1: crack(1), crack2: crack(2) };
    cache.set(key, out);
    return out;
  }
  function projTex(kind) {
    const key = "p_" + kind;
    if (cache.has(key)) return cache.get(key);
    let c;
    if (kind === "boulder") {
      const r = 27, S2 = (r * 2 + 6) * RES;
      c = mk(S2, S2);
      const g2 = c.getContext("2d");
      g2.scale(RES, RES);
      g2.translate(r + 3, r + 3);
      const R = rng(77);
      g2.beginPath();
      for (let i = 0; i < 14; i++) {
        const a = i / 14 * Math.PI * 2, rad = r * (0.93 + R() * 0.07);
        g2.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
      }
      g2.closePath();
      const gr = g2.createRadialGradient(-9, -10, 3, 0, 0, r);
      gr.addColorStop(0, "#d3d8dc");
      gr.addColorStop(0.55, "#9aa1a8");
      gr.addColorStop(1, "#5d646c");
      g2.fillStyle = gr;
      g2.fill();
      g2.save();
      g2.clip();
      for (let i = 0; i < 9; i++) {
        const a = R() * 7, d = R() * r * 0.8;
        g2.beginPath();
        g2.moveTo(Math.cos(a) * d, Math.sin(a) * d);
        g2.lineTo(Math.cos(a + 0.5) * (d + 8), Math.sin(a + 0.5) * (d + 8));
        g2.lineTo(Math.cos(a + 1) * d, Math.sin(a + 1) * d);
        g2.fillStyle = R() < 0.5 ? "rgba(255,255,255,.12)" : "rgba(0,0,0,.12)";
        g2.fill();
      }
      for (let i = 0; i < 160; i++) {
        g2.fillStyle = R() < 0.5 ? "rgba(255,255,255,.2)" : "rgba(0,0,0,.2)";
        g2.fillRect((R() - 0.5) * 2 * r, (R() - 0.5) * 2 * r, 1, 1);
      }
      g2.fillStyle = "rgba(120,160,70,.7)";
      for (let i = 0; i < 6; i++) {
        g2.beginPath();
        g2.arc(8 + R() * 10, -18 + R() * 8, 2 + R() * 2.5, 0, 7);
        g2.fill();
      }
      g2.restore();
      g2.strokeStyle = "#3d4248";
      g2.lineWidth = 1.8;
      g2.stroke();
    } else if (kind === "log" || kind === "logS") {
      const w = kind === "log" ? 96 : 66, h = kind === "log" ? 30 : 22;
      c = mk((w + 6) * RES, (h + 6) * RES);
      const g2 = c.getContext("2d");
      g2.scale(RES, RES);
      g2.translate(3, 3);
      const R = rng(w);
      const gr = g2.createLinearGradient(0, 0, 0, h);
      gr.addColorStop(0, "#8a5a32");
      gr.addColorStop(0.4, "#6e4424");
      gr.addColorStop(1, "#4a2c14");
      rr(g2, 0, 0, w, h, h / 2.2);
      g2.fillStyle = gr;
      g2.fill();
      g2.save();
      g2.clip();
      for (let i = 0; i < w / 6; i++) {
        g2.strokeStyle = `rgba(30,15,5,${0.3 + R() * 0.3})`;
        g2.lineWidth = 1;
        const x = R() * w;
        g2.beginPath();
        g2.moveTo(x, 0);
        g2.bezierCurveTo(x + 4, h * 0.3, x - 4, h * 0.6, x + 2, h);
        g2.stroke();
      }
      g2.fillStyle = "rgba(255,220,170,.18)";
      g2.fillRect(0, 2, w, 3);
      g2.restore();
      g2.beginPath();
      g2.ellipse(w - h * 0.32, h / 2, h * 0.3, h / 2 - 1, 0, 0, 7);
      g2.fillStyle = "#e2b77a";
      g2.fill();
      g2.strokeStyle = "#7a4a22";
      g2.lineWidth = 1.2;
      g2.stroke();
      for (let k = 1; k <= 3; k++) {
        g2.beginPath();
        g2.ellipse(w - h * 0.32, h / 2, h * 0.3 * k / 4, (h / 2 - 1) * k / 4, 0, 0, 7);
        g2.strokeStyle = "rgba(140,80,30,.6)";
        g2.lineWidth = 0.7;
        g2.stroke();
      }
      rr(g2, 0, 0, w, h, h / 2.2);
      g2.strokeStyle = "#2e1a0a";
      g2.lineWidth = 1.5;
      g2.stroke();
    } else if (kind === "cone") {
      const r = 21, S2 = (r * 2 + 10) * RES;
      c = mk(S2, S2);
      const g2 = c.getContext("2d");
      g2.scale(RES, RES);
      g2.translate(r + 5, r + 5);
      g2.beginPath();
      g2.ellipse(0, 0, r * 0.82, r, 0, 0, 7);
      const gr = g2.createRadialGradient(-6, -7, 2, 0, 0, r);
      gr.addColorStop(0, "#c48a4e");
      gr.addColorStop(1, "#6a3a18");
      g2.fillStyle = gr;
      g2.fill();
      g2.save();
      g2.clip();
      for (let row = -4; row <= 4; row++) for (let col = -3; col <= 3; col++) {
        const x = col * 7 + (row % 2 ? 3.5 : 0), y = row * 5.5;
        g2.beginPath();
        g2.moveTo(x - 4, y);
        g2.quadraticCurveTo(x, y + 6, x + 4, y);
        g2.strokeStyle = "rgba(50,25,8,.7)";
        g2.lineWidth = 1.2;
        g2.stroke();
        g2.beginPath();
        g2.moveTo(x - 3, y + 0.8);
        g2.quadraticCurveTo(x, y + 4.5, x + 3, y + 0.8);
        g2.strokeStyle = "rgba(255,210,150,.35)";
        g2.lineWidth = 0.8;
        g2.stroke();
      }
      g2.restore();
      g2.beginPath();
      g2.ellipse(0, 0, r * 0.82, r, 0, 0, 7);
      g2.strokeStyle = "#3a1e0a";
      g2.lineWidth = 1.6;
      g2.stroke();
      g2.fillStyle = "#5a7a2a";
      g2.beginPath();
      g2.moveTo(-3, -r);
      g2.lineTo(0, -r - 5);
      g2.lineTo(3, -r);
      g2.fill();
    } else if (kind === "acorn") {
      const r = 19, S2 = (r * 2 + 10) * RES;
      c = mk(S2, S2);
      const g2 = c.getContext("2d");
      g2.scale(RES, RES);
      g2.translate(r + 5, r + 5);
      g2.beginPath();
      g2.ellipse(0, 3, r * 0.85, r * 0.95, 0, 0, 7);
      const gr = g2.createRadialGradient(-6, -2, 2, 0, 3, r);
      gr.addColorStop(0, "#f0b260");
      gr.addColorStop(0.6, "#c8782e");
      gr.addColorStop(1, "#8a4a18");
      g2.fillStyle = gr;
      g2.fill();
      g2.strokeStyle = "#4a2408";
      g2.lineWidth = 1.5;
      g2.stroke();
      g2.beginPath();
      g2.ellipse(-6, 2, 3, 6, 0.3, 0, 7);
      g2.fillStyle = "rgba(255,240,200,.45)";
      g2.fill();
      g2.beginPath();
      g2.ellipse(0, -7, r * 0.98, r * 0.55, 0, Math.PI, 0);
      g2.lineTo(r * 0.98, -5);
      g2.quadraticCurveTo(0, -1, -r * 0.98, -5);
      g2.closePath();
      const g22 = g2.createLinearGradient(0, -18, 0, -2);
      g22.addColorStop(0, "#9a7a4a");
      g22.addColorStop(1, "#5a4020");
      g2.fillStyle = g22;
      g2.fill();
      g2.save();
      g2.clip();
      for (let i = -4; i <= 4; i++) for (let j = 0; j < 3; j++) {
        g2.beginPath();
        g2.arc(i * 4.5 + j % 2 * 2, -14 + j * 4, 1.6, 0, 7);
        g2.fillStyle = "rgba(40,25,8,.5)";
        g2.fill();
      }
      g2.restore();
      g2.strokeStyle = "#3a2408";
      g2.lineWidth = 1.4;
      g2.stroke();
      g2.fillStyle = "#5a4020";
      g2.fillRect(-1.5, -22, 3, 6);
    }
    cache.set(key, c);
    return c;
  }
  function treeLayer(seed, w, h, opt) {
    const c = mk(w, h), g2 = c.getContext("2d"), R = rng(seed);
    const n = opt.count;
    for (let i = 0; i < n; i++) {
      const x = (i + R() * 0.8) * (w / n), th = h * (opt.minH + R() * (1 - opt.minH)), tw = th * (0.32 + R() * 0.1), base = h;
      const tiers = 5 + (R() * 3 | 0);
      for (let t = 0; t < tiers; t++) {
        const ty = base - th * (t / tiers) * 0.95 - th * 0.08, tw2 = tw * (1 - t / tiers * 0.85), tierH = th / tiers * 1.7;
        g2.beginPath();
        g2.moveTo(x - tw2 / 2, ty);
        g2.quadraticCurveTo(x - tw2 * 0.15, ty - tierH * 0.45, x, ty - tierH);
        g2.quadraticCurveTo(x + tw2 * 0.15, ty - tierH * 0.45, x + tw2 / 2, ty);
        g2.quadraticCurveTo(x, ty - tierH * 0.12, x - tw2 / 2, ty);
        g2.closePath();
        const gr = g2.createLinearGradient(x - tw2 / 2, 0, x + tw2 / 2, 0);
        gr.addColorStop(0, opt.light);
        gr.addColorStop(0.55, opt.mid);
        gr.addColorStop(1, opt.dark);
        g2.fillStyle = gr;
        g2.fill();
      }
      g2.fillStyle = opt.trunk;
      g2.fillRect(x - tw * 0.05, base - th * 0.1, tw * 0.1, th * 0.1);
    }
    const hz = g2.createLinearGradient(0, h * 0.35, 0, h);
    hz.addColorStop(0, "rgba(0,0,0,0)");
    hz.addColorStop(1, opt.haze);
    g2.globalCompositeOperation = "source-atop";
    g2.fillStyle = hz;
    g2.fillRect(0, 0, w, h);
    g2.globalCompositeOperation = "source-over";
    return c;
  }
  function groundTex(w) {
    const h = 260, c = mk(w, h), g2 = c.getContext("2d"), R = rng(5);
    const soil = g2.createLinearGradient(0, 0, 0, h);
    soil.addColorStop(0, "#5a7a2c");
    soil.addColorStop(0.08, "#6b5130");
    soil.addColorStop(0.5, "#4b3420");
    soil.addColorStop(1, "#2a1c10");
    g2.fillStyle = soil;
    g2.fillRect(0, 10, w, h);
    for (let i = 0; i < w / 6; i++) {
      const x = R() * w, y = 30 + R() * (h - 40), s = 2 + R() * 7;
      g2.beginPath();
      g2.ellipse(x, y, s, s * 0.65, 0, 0, 7);
      g2.fillStyle = R() < 0.5 ? "rgba(160,130,95,.35)" : "rgba(20,12,5,.3)";
      g2.fill();
    }
    const gg = g2.createLinearGradient(0, 0, 0, 30);
    gg.addColorStop(0, "#8fd14f");
    gg.addColorStop(0.5, "#5fae37");
    gg.addColorStop(1, "#3d7f26");
    g2.fillStyle = gg;
    g2.beginPath();
    g2.moveTo(0, 26);
    for (let x = 0; x <= w; x += 12) g2.lineTo(x, 22 + Math.sin(x * 0.03) * 3 + R() * 4);
    g2.lineTo(w, 0);
    g2.lineTo(0, 0);
    g2.closePath();
    g2.fill();
    g2.fillRect(0, 0, w, 14);
    for (let i = 0; i < w / 2.2; i++) {
      const x = R() * w, bh = 6 + R() * 14;
      g2.beginPath();
      g2.moveTo(x, 8);
      g2.quadraticCurveTo(x + (R() - 0.5) * 6, 8 - bh * 0.6, x + (R() - 0.5) * 8, 8 - bh);
      g2.strokeStyle = R() < 0.6 ? "#7cc443" : R() < 0.5 ? "#a5e060" : "#4c9a2e";
      g2.lineWidth = 1.4 + R();
      g2.stroke();
    }
    for (let i = 0; i < w / 60; i++) {
      const x = R() * w, y = 2 + R() * 10;
      g2.fillStyle = ["#fff6d0", "#ffd34a", "#f59ac0", "#b9a0ff"][R() * 4 | 0];
      g2.beginPath();
      g2.arc(x, y, 2 + R() * 1.4, 0, 7);
      g2.fill();
    }
    return c;
  }
  function softDot(color, size) {
    const key = "dot" + color + size;
    if (cache.has(key)) return cache.get(key);
    const c = mk(size, size), g2 = c.getContext("2d");
    const gr = g2.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    gr.addColorStop(0, color);
    gr.addColorStop(1, "rgba(0,0,0,0)");
    g2.fillStyle = gr;
    g2.fillRect(0, 0, size, size);
    cache.set(key, c);
    return c;
  }
  function drawAnimal(g2, kind, x, y, s, t) {
    g2.save();
    g2.translate(x, y);
    g2.scale(s, s);
    const col = kind === "raccoon" ? ["#8d8f96", "#5a5c63", "#e6e6ea"] : kind === "rabbit" ? ["#d9c3a3", "#b39a78", "#fff5e6"] : ["#f08a2c", "#c2611a", "#fff3e0"];
    g2.fillStyle = col[1];
    g2.beginPath();
    g2.ellipse(-14, -6, kind === "rabbit" ? 5 : 11, kind === "rabbit" ? 5 : 6, -0.5 + Math.sin(t * 8) * 0.2, 0, 7);
    g2.fill();
    if (kind === "fox") {
      g2.fillStyle = col[2];
      g2.beginPath();
      g2.ellipse(-22, -10, 4, 3, -0.5, 0, 7);
      g2.fill();
    }
    if (kind === "raccoon") {
      g2.strokeStyle = "#33343a";
      g2.lineWidth = 2.4;
      for (let i = 0; i < 3; i++) {
        g2.beginPath();
        g2.arc(-14 - i * 4 + 6, -6, 5, 1.2, 2.2);
        g2.stroke();
      }
    }
    g2.fillStyle = col[0];
    g2.beginPath();
    g2.ellipse(0, -8, 13, 9, 0, 0, 7);
    g2.fill();
    g2.fillStyle = col[2];
    g2.beginPath();
    g2.ellipse(3, -5, 7, 5, 0, 0, 7);
    g2.fill();
    g2.fillStyle = col[0];
    g2.beginPath();
    g2.arc(11, -17, 8.5, 0, 7);
    g2.fill();
    if (kind === "rabbit") {
      g2.beginPath();
      g2.ellipse(8, -32, 3, 9, -0.2, 0, 7);
      g2.ellipse(14, -32, 3, 9, 0.2, 0, 7);
      g2.fill();
    } else {
      g2.beginPath();
      g2.moveTo(5, -22);
      g2.lineTo(7, -31);
      g2.lineTo(11, -24);
      g2.moveTo(12, -24);
      g2.lineTo(16, -31);
      g2.lineTo(18, -21);
      g2.fill();
    }
    if (kind === "raccoon") {
      g2.fillStyle = "#33343a";
      g2.fillRect(6, -20, 12, 4);
    }
    g2.fillStyle = col[2];
    g2.beginPath();
    g2.ellipse(16, -14, 5, 3.5, 0, 0, 7);
    g2.fill();
    g2.fillStyle = "#1a1a1a";
    g2.beginPath();
    g2.arc(13, -19, 1.6, 0, 7);
    g2.arc(20.5, -14.5, 1.5, 0, 7);
    g2.fill();
    g2.fillStyle = "#fff";
    g2.beginPath();
    g2.arc(13.5, -19.5, 0.6, 0, 7);
    g2.fill();
    g2.restore();
  }

  // src/save.js
  var CLOUD_KEY = "bigfootBoulder_v1";
  var LOCAL_KEY = "bigfootBoulderToss_local";
  try {
    const q = new URLSearchParams(location.search).get("savekey");
    if (q && /^[A-Za-z0-9_]+$/.test(q)) LOCAL_KEY = q;
  } catch (_) {
  }
  var DEFAULT_KEYS = {
    aimUp: ["KeyA", "ArrowLeft"],
    aimDown: ["KeyD", "ArrowRight"],
    powerUp: ["KeyW", "ArrowUp"],
    powerDown: ["KeyS", "ArrowDown"],
    throw: ["Space", "Enter"],
    special: ["KeyE", "ShiftLeft"],
    restart: ["KeyR", ""],
    pause: ["Escape", "KeyP"]
  };
  function freshSave() {
    return { v: 1, stars: {}, best: {}, acorns: 0, levelsDone: 0, settings: { music: true, sfx: true, vib: true, shake: true }, keys: JSON.parse(JSON.stringify(DEFAULT_KEYS)), seenHints: {} };
  }
  var SAVE = freshSave();
  var STORE = { mode: "local", cloudOk: false, err: "" };
  function sanitize(o) {
    const s = freshSave();
    if (!o || typeof o !== "object") return s;
    for (const k of ["stars", "best", "seenHints"]) if (o[k] && typeof o[k] === "object") {
      for (const [a, b] of Object.entries(o[k])) if (/^\d+$/.test(a) || k === "seenHints") s[k][a] = k === "seenHints" ? !!b : Math.max(0, Number(b) || 0);
    }
    for (const id in s.stars) s.stars[id] = Math.min(3, Math.round(s.stars[id]));
    s.acorns = Math.max(0, Math.floor(Number(o.acorns) || 0));
    s.levelsDone = Math.max(0, Math.floor(Number(o.levelsDone) || 0));
    if (o.settings) {
      for (const k of Object.keys(s.settings)) if (typeof o.settings[k] === "boolean") s.settings[k] = o.settings[k];
    }
    if (o.keys) {
      for (const k of Object.keys(s.keys)) if (Array.isArray(o.keys[k])) s.keys[k] = [String(o.keys[k][0] || ""), String(o.keys[k][1] || "")];
    }
    return s;
  }
  function merge(a, b) {
    const m = sanitize(a), n = sanitize(b);
    for (const id in n.stars) m.stars[id] = Math.max(m.stars[id] || 0, n.stars[id]);
    for (const id in n.best) m.best[id] = Math.max(m.best[id] || 0, n.best[id]);
    m.acorns = Math.max(m.acorns, n.acorns);
    m.levelsDone = Math.max(m.levelsDone, n.levelsDone);
    Object.assign(m.seenHints, n.seenHints);
    return m;
  }
  function readLocal() {
    try {
      const v = localStorage.getItem(LOCAL_KEY);
      return v ? JSON.parse(v) : null;
    } catch (_) {
      return null;
    }
  }
  function apply(o) {
    const s = sanitize(o);
    for (const k of Object.keys(SAVE)) delete SAVE[k];
    Object.assign(SAVE, s);
  }
  async function loadSave() {
    apply(readLocal());
    const S2 = window.BBStorage;
    if (!S2 || !S2.active) {
      STORE.mode = "local";
      return;
    }
    STORE.mode = "cloud";
    const r = await tryCloud();
    if (!r) {
      STORE.mode = "cloud-offline";
      retryLater();
    }
  }
  async function tryCloud() {
    const S2 = window.BBStorage;
    let r;
    try {
      r = await S2.hydrate([CLOUD_KEY]);
    } catch (e) {
      r = { ok: false, err: String(e) };
    }
    if (!r || !r.ok) {
      STORE.err = r && r.err || "read failed";
      return false;
    }
    let cloud = null;
    try {
      cloud = r.values[CLOUD_KEY] ? JSON.parse(r.values[CLOUD_KEY]) : null;
    } catch (_) {
      cloud = null;
    }
    let pend = null;
    try {
      const p = S2.cacheGet ? await S2.cacheGet(CLOUD_KEY) : null;
      pend = p ? JSON.parse(p) : null;
    } catch (_) {
    }
    let m = merge(cloud, SAVE);
    if (pend) m = merge(m, pend);
    if (cloud && cloud.settings) m.settings = sanitize(cloud).settings;
    if (cloud && cloud.keys) m.keys = sanitize(cloud).keys;
    apply(m);
    STORE.cloudOk = true;
    STORE.mode = "cloud";
    S2.enableWrites();
    persist();
    return true;
  }
  var retries = 0;
  function retryLater() {
    if (retries++ > 12) return;
    setTimeout(async () => {
      if (!await tryCloud()) retryLater();
    }, 8e3);
  }
  function persist() {
    const json = JSON.stringify(SAVE);
    try {
      localStorage.setItem(LOCAL_KEY, json);
    } catch (_) {
    }
    const S2 = window.BBStorage;
    if (S2 && S2.active) {
      if (STORE.cloudOk) S2.set(CLOUD_KEY, json);
      if (S2.cacheSet) S2.cacheSet(CLOUD_KEY, json);
    }
  }
  function eraseSave() {
    const keep = { settings: SAVE.settings, keys: SAVE.keys };
    apply(Object.assign(freshSave(), keep));
    persist();
  }

  // src/main.js
  var VERSION = "0.1.0";
  var ITCH = window.BBTARGET === "itch";
  var QS = new URLSearchParams(location.search);
  var cv = document.getElementById("c");
  var g = cv.getContext("2d");
  var W = 800;
  var H = 600;
  var DPR = 1;
  var SAFE = { top: 0, right: 0, bottom: 0, left: 0 };
  var FONT = '"Trebuchet MS","Segoe UI",system-ui,Arial,sans-serif';
  var runHost = () => {
    try {
      return !!(window.BBAds && window.BBAds.isRunHost && window.BBAds.isRunHost());
    } catch (_) {
      return false;
    }
  };
  function resize() {
    SAFE = Object.assign({ top: 0, right: 0, bottom: 0, left: 0 }, window.BBSafe || {});
    DPR = Math.min(QS.get("dpr") ? Number(QS.get("dpr")) : 2, window.devicePixelRatio || 1);
    W = Math.max(200, innerWidth);
    H = Math.max(200, innerHeight);
    cv.width = Math.round(W * DPR);
    cv.height = Math.round(H * DPR);
    cv.style.width = W + "px";
    cv.style.height = H + "px";
  }
  addEventListener("resize", resize);
  resize();
  var G2 = {
    screen: "loading",
    prev: "title",
    t: 0,
    li: 0,
    level: null,
    sim: null,
    cam: { x: 900, z: 1, zm: 1, fx: null },
    look: false,
    aim: { angle: 32, power: 0.72, drag: null },
    pathKey: "",
    path: [],
    parts: [],
    pops: [],
    runners: [],
    animals: [],
    trail: [],
    shake: 0,
    slow: 0,
    slowFocus: null,
    bf: { throwT: -9, cheerT: -9, sadT: -9 },
    aimGuide: false,
    extraUsed: false,
    doubleUsed: false,
    levelsSinceAd: 0,
    lastAdT: -999,
    ad: null,
    btns: [],
    focus: 0,
    press: null,
    rebind: null,
    clearedT: -1,
    lostT: -1,
    result: null,
    startT: 0,
    hintUntil: 0,
    pendingSpecial: null,
    turbo: 1,
    overviewT: 0,
    msg: null
  };
  window.BBLifecycle = {
    pause() {
      if (G2.screen === "play") openPause();
      suspendAudio();
    },
    back() {
      return goBack();
    }
  };
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (G2.screen === "play") openPause();
      suspendAudio();
    } else resumeAudio();
  });
  var clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  var lerp = (a, b, t) => a + (b - a) * t;
  var ease = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
  var unlocked = (id) => id === 1 || (SAVE.stars[id - 1] || 0) > 0;
  var totalStars = () => LEVELS.reduce((s, l) => s + (SAVE.stars[l.id] || 0), 0);
  function vib(ms) {
    if (!SAVE.settings.vib) return;
    try {
      if (window.BBHaptics && window.BBHaptics.available) window.BBHaptics.play(ms > 40 ? "heavy" : "light");
      else if (navigator.vibrate) navigator.vibrate(ms);
    } catch (_) {
    }
  }
  function track(name, data) {
    try {
      window.BBAnalytics && window.BBAnalytics.recordCustomEvent(name, data || {});
    } catch (_) {
    }
  }
  var KEYNAME = { Space: "Space", Enter: "Enter", Escape: "Esc", ShiftLeft: "L-Shift", ShiftRight: "R-Shift", ControlLeft: "L-Ctrl", ArrowLeft: "\u2190", ArrowRight: "\u2192", ArrowUp: "\u2191", ArrowDown: "\u2193", Tab: "Tab", Backspace: "Bksp" };
  var keyName = (c) => !c ? "-" : KEYNAME[c] || c.replace(/^Key/, "").replace(/^Digit/, "").replace(/^Numpad/, "Num ");
  function baseZoom() {
    return Math.min(H / 780, W / 950);
  }
  function view() {
    const z = G2.cam.z * G2.cam.zm;
    const camY = 1010 - H / 2 / z;
    return { z, cx: G2.cam.x, cy: G2.cam.fy != null ? G2.cam.fy : camY };
  }
  var V = view();
  var wx2s = (x) => (x - V.cx) * V.z + W / 2;
  var wy2s = (y) => (y - V.cy) * V.z + H / 2;
  var s2wx = (x) => (x - W / 2) / V.z + V.cx;
  function fitsAll() {
    return W / baseZoom() >= WORLD_W - 60;
  }
  function updateCamera(dt) {
    const z0 = baseZoom();
    G2.cam.z = z0;
    const vw = W / z0;
    const minX = vw / 2 - 70, maxX = WORLD_W - vw / 2 + 40;
    let tx;
    const sim = G2.sim;
    if (vw >= WORLD_W - 60) tx = WORLD_W / 2 - 20;
    else if (G2.screen === "intro" || G2.t < G2.overviewT || G2.look) tx = maxX;
    else if (sim && sim.phase === "flight" && sim.proj) tx = clamp(sim.proj.position.x + vw * 0.12, minX, maxX);
    else if (sim && (sim.phase === "flight" || sim.phase === "won" || sim.won || G2.screen === "result")) tx = G2.cam.tx != null ? G2.cam.tx : maxX;
    else tx = minX;
    if (sim && sim.phase === "flight" && !sim.proj && vw < WORLD_W - 60) tx = G2.cam.tx != null ? G2.cam.tx : tx;
    G2.cam.tx = tx;
    let zm = 1, fy = null;
    if (sim && sim.phase === "flight" && sim.proj && G2.screen === "play") {
      const need = H / Math.max(200, 1090 - sim.proj.position.y);
      zm = clamp(need / z0, 0.55, 1);
    }
    if (G2.slow > 0 && G2.slowFocus) {
      zm = 1.55;
      tx = G2.slowFocus.x;
    }
    G2.cam.zm = lerp(G2.cam.zm, zm, 1 - Math.pow(zm < G2.cam.zm ? 1e-3 : 0.05, dt));
    if (G2.slow > 0 && G2.slowFocus) {
      const z = G2.cam.z * G2.cam.zm;
      const normalY = 1010 - H / 2 / z;
      fy = Math.min(normalY, G2.slowFocus.y + 40);
      G2.cam.fy = G2.cam.fy == null ? normalY : lerp(G2.cam.fy, fy, 1 - Math.pow(0.02, dt));
    } else if (G2.cam.fy != null) {
      const z = G2.cam.z * G2.cam.zm;
      const normalY = 1010 - H / 2 / z;
      G2.cam.fy = lerp(G2.cam.fy, normalY, 1 - Math.pow(0.01, dt));
      if (Math.abs(G2.cam.fy - normalY) < 1) G2.cam.fy = null;
    }
    const k = sim && sim.phase === "flight" && sim.proj ? 5e-4 : 0.04;
    G2.cam.x = lerp(G2.cam.x, tx, 1 - Math.pow(k, dt));
  }
  function startLevel(id, skipIntro) {
    const lv = LEVELS[id - 1];
    if (!lv) return;
    G2.li = id - 1;
    G2.level = lv;
    G2.sim = createSim(lv);
    G2.sim.runUntilReady();
    G2.sim.events.length = 0;
    G2.parts = [];
    G2.pops = [];
    G2.runners = [];
    G2.animals = [];
    G2.trail = [];
    G2.slow = 0;
    G2.slowFocus = null;
    G2.clearedT = -1;
    G2.lostT = -1;
    G2.result = null;
    G2.extraUsed = false;
    G2.doubleUsed = false;
    G2.aimGuide = false;
    G2.pendingSpecial = null;
    G2.look = false;
    G2.aim.angle = 32;
    G2.aim.power = 0.72;
    G2.aim.drag = null;
    G2.bf = { throwT: -9, cheerT: -9, sadT: -9 };
    G2.cam.x = fitsAll() ? WORLD_W / 2 : WORLD_W;
    G2.cam.zm = 1;
    G2.cam.fy = null;
    setScreen(skipIntro ? "play" : "intro");
    if (skipIntro) beginPlay();
    track("level_start", { level: id });
  }
  function beginPlay() {
    setScreen("play");
    G2.startT = G2.t;
    G2.overviewT = fitsAll() ? 0 : G2.t + 1.4;
    G2.hintUntil = G2.t + 7;
  }
  function restartLevel() {
    click();
    startLevel(G2.level.id, true);
  }
  function doThrow() {
    const sim = G2.sim;
    if (!sim || sim.phase !== "aim" || G2.screen !== "play" || G2.clearedT >= 0) return false;
    if (G2.t < G2.overviewT) G2.overviewT = G2.t;
    G2.look = false;
    const p = G2.aim.power;
    if (p < 0.08) return false;
    const kind = sim.current();
    sim.launch(G2.aim.angle, p);
    G2.bf.throwT = G2.t;
    G2.trail = [];
    grunt(p);
    whoosh(p);
    vib(15);
    return true;
  }
  function doSpecial() {
    const sim = G2.sim;
    if (!sim || sim.phase !== "flight" || G2.screen !== "play") return false;
    return sim.special();
  }
  function finishLevel(won) {
    const sim = G2.sim, lv = G2.level, par = PAR[lv.id] || 2;
    let stars = 0, score = sim.score;
    if (won) {
      score += sim.queue.length * POINTS.throwLeft;
      stars = sim.throwsUsed <= par ? 3 : sim.throwsUsed <= par + 1 ? 2 : 1;
    }
    const prevStars = SAVE.stars[lv.id] || 0, first = won && !prevStars;
    let acorns = won ? stars * 5 + (first ? 10 : 0) : 0;
    const newBest = won && score > (SAVE.best[lv.id] || 0);
    if (won) {
      SAVE.stars[lv.id] = Math.max(prevStars, stars);
      if (newBest) SAVE.best[lv.id] = score;
      SAVE.acorns += acorns;
      SAVE.levelsDone++;
      persist();
      G2.levelsSinceAd++;
    }
    G2.result = { won, stars, score, acorns, newBest, first, t0: G2.t, par };
    setScreen("result");
    if (won) {
      winJingle();
    } else {
      failJingle();
    }
    track(won ? "level_clear" : "level_fail", { level: lv.id, stars, throws: sim.throwsUsed });
  }
  function placeholderAd(label, secs) {
    return new Promise((res) => {
      G2.ad = { label, until: G2.t + (secs || 1.6), res };
    });
  }
  async function rewarded(kind, name) {
    if (ITCH) return true;
    const Ads = window.BBAds;
    if (runHost()) {
      suspendAudio();
      let ok2 = false;
      try {
        ok2 = !!await Ads.showRewarded({ adDisplayId: kind, adDisplayName: name });
      } catch (_) {
        ok2 = false;
      }
      resumeAudio();
      G2.lastAdT = G2.t;
      G2.levelsSinceAd = 0;
      if (!ok2) G2.msg = { text: "No ad available right now. Try again soon!", until: G2.t + 2.5 };
      return ok2;
    }
    await placeholderAd("Rewarded ad (placeholder outside RUN)", 1.6);
    G2.lastAdT = G2.t;
    G2.levelsSinceAd = 0;
    return true;
  }
  async function maybeInterstitial() {
    if (ITCH) return;
    if (G2.levelsSinceAd < 3 || G2.t - G2.lastAdT < 75) return;
    G2.levelsSinceAd = 0;
    G2.lastAdT = G2.t;
    if (runHost()) {
      suspendAudio();
      try {
        await window.BBAds.showInterstitial({ adDisplayId: "between_levels", adDisplayName: "Between Levels" });
      } catch (_) {
      }
      resumeAudio();
      return;
    }
    await placeholderAd("Ad break (placeholder outside RUN)", 1.2);
  }
  function setScreen(s) {
    if (s !== G2.screen) {
      G2.prev = G2.screen;
      G2.screen = s;
      G2.focus = 0;
      G2.press = null;
      G2.rebind = null;
    }
  }
  var settingsReturn = "title";
  function openPause() {
    if (G2.screen !== "play") return;
    setScreen("pause");
  }
  function goBack() {
    const s = G2.screen;
    if (G2.ad) return true;
    if (s === "play") {
      openPause();
      return true;
    }
    if (s === "pause") {
      setScreen("play");
      return true;
    }
    if (s === "intro") {
      setScreen("levels");
      return true;
    }
    if (s === "result") {
      leaveResult(() => setScreen("levels"));
      return true;
    }
    if (s === "levels" || s === "howto" || s === "credits") {
      setScreen("title");
      return true;
    }
    if (s === "settings") {
      setScreen(settingsReturn);
      return true;
    }
    if (s === "controls") {
      setScreen("settings");
      return true;
    }
    if (s === "confirm") {
      setScreen("settings");
      return true;
    }
    return false;
  }
  async function leaveResult(next) {
    await maybeInterstitial();
    next();
  }
  function nextLevelId() {
    for (const l of LEVELS) if (!SAVE.stars[l.id]) return l.id;
    return LEVELS.length;
  }
  function addPart(p) {
    if (G2.parts.length < 420) G2.parts.push(p);
  }
  function burst(ev) {
    const m = ev.mat, n = clamp(Math.round((ev.w || 40) * (ev.h || 22) / 220), 6, 20);
    const cols = m === "stone" ? ["#9aa3ad", "#7b8591", "#c4cbd2", "#5d6670"] : m === "tent" ? ["#f07a22", "#ffb060", "#c25515"] : m === "cage" ? ["#a46a35", "#d29a5a", "#6e4422"] : m === "plank" ? ["#e2b071", "#c48a4e", "#a06a35"] : ["#c98a4b", "#e3ac6a", "#8a5427", "#6b3f1c"];
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, sp = 2 + Math.random() * 6;
      addPart({
        k: m === "stone" ? "chunk" : m === "tent" ? "cloth" : "splinter",
        x: ev.x + (Math.random() - 0.5) * (ev.w || 30) * 0.6,
        y: ev.y + (Math.random() - 0.5) * (ev.h || 20) * 0.6,
        vx: Math.cos(a) * sp + (ev.vx || 0) * 0.3,
        vy: Math.sin(a) * sp - 3 + (ev.vy || 0) * 0.3,
        a: Math.random() * 6,
        va: (Math.random() - 0.5) * 0.5,
        life: 0,
        max: 1.6 + Math.random() * 1.4,
        s: m === "stone" ? 3 + Math.random() * 6 : 2 + Math.random() * 3,
        l: 6 + Math.random() * 14,
        c: cols[i % cols.length]
      });
    }
    for (let i = 0; i < 5; i++) addPart({ k: "dust", x: ev.x + (Math.random() - 0.5) * 40, y: ev.y + (Math.random() - 0.5) * 20, vx: (Math.random() - 0.5) * 1.6, vy: -0.4 - Math.random() * 0.8, life: 0, max: 0.9 + Math.random() * 0.6, s: 24 + Math.random() * 30, c: m === "stone" ? "rgba(200,205,210,.75)" : "rgba(215,190,150,.7)" });
    addPart({ k: "flash", x: ev.x, y: ev.y, life: 0, max: 0.18, s: 90 });
  }
  function pop(x, y, text2, color, big) {
    G2.pops.push({ x, y, text: text2, color: color || "#fff", t: 0, big: !!big });
  }
  function handleEvents() {
    const sim = G2.sim;
    if (!sim) return;
    for (const ev of sim.events) {
      switch (ev.type) {
        case "impact": {
          impact(ev.e, ev.ma, ev.mb);
          if (ev.e > 6) {
            G2.shake = Math.min(1, G2.shake + Math.min(0.5, ev.e / 120));
            for (let i = 0; i < Math.min(6, ev.e / 6); i++) addPart({ k: "dust", x: ev.x, y: ev.y, vx: (Math.random() - 0.5) * 2.4, vy: -Math.random() * 1.5, life: 0, max: 0.6 + Math.random() * 0.4, s: 14 + Math.random() * 16, c: "rgba(220,200,165,.6)" });
          }
          if (ev.e > 18) addPart({ k: "flash", x: ev.x, y: ev.y, life: 0, max: 0.12, s: 60 + ev.e });
          if ((ev.ma === "stone" || ev.mb === "stone") && ev.e > 12) for (let i = 0; i < 5; i++) addPart({ k: "spark", x: ev.x, y: ev.y, vx: (Math.random() - 0.5) * 8, vy: -Math.random() * 6, life: 0, max: 0.35, s: 2 });
          if (ev.e > 10 && ev.e < 45 && Math.random() < 0.25 && (ev.ma === "wood" || ev.mb === "wood")) setTimeout(creak, 120 + Math.random() * 300);
          break;
        }
        case "break":
          burst(ev);
          breakSound(ev.mat, (ev.w || 40) * (ev.h || 20));
          pop(ev.x, ev.y - 20, "+" + MATS[ev.mat].pts, "#fff1c4");
          G2.shake = Math.min(1, G2.shake + 0.25);
          vib(20);
          break;
        case "poacher":
          yelp();
          vib(35);
          G2.shake = Math.min(1, G2.shake + 0.3);
          pop(ev.x, ev.y - 40, "+" + MATS.poacher.pts, "#ffd23f", true);
          for (let i = 0; i < 6; i++) addPart({ k: "dust", x: ev.x, y: ev.y, vx: (Math.random() - 0.5) * 3, vy: -Math.random() * 2, life: 0, max: 0.8, s: 26, c: "rgba(230,220,200,.7)" });
          addPart({ k: "hat", x: ev.x, y: ev.y - 30, vx: 2 + Math.random() * 2, vy: -7, a: 0, va: 0.3, life: 0, max: 2.2, s: 1 });
          if (ev.why !== "fell") G2.runners.push({ x: ev.x, y: Math.min(GROUND_Y, ev.y + 30), vy: 0, t: 0, onGround: ev.y > GROUND_Y - 45 });
          if (ev.left <= 0) {
            G2.slow = 1.15;
            G2.slowFocus = { x: ev.x, y: ev.y };
            G2.clearedT = G2.t;
          }
          break;
        case "freed":
          chirp();
          pop(ev.x, ev.y - 30, "+" + POINTS.cageFreed + " FREED!", "#9dff8a", true);
          G2.animals.push({ x: ev.x, y: ev.y + 20, kind: ev.animal || "fox", t: 0, vy: -6 });
          break;
        case "blast":
          boom();
          vib(60);
          G2.shake = 1;
          addPart({ k: "flash", x: ev.x, y: ev.y, life: 0, max: 0.4, s: ev.r * 3.2 });
          addPart({ k: "flash", x: ev.x, y: ev.y, life: 0, max: 0.2, s: ev.r * 1.6 });
          addPart({ k: "ring", x: ev.x, y: ev.y, life: 0, max: 0.45, s: ev.r });
          for (let i = 0; i < 18; i++) {
            const a = i / 18 * 6.28;
            addPart({ k: "dust", x: ev.x, y: ev.y, vx: Math.cos(a) * 4.5, vy: Math.sin(a) * 4 - 1, life: 0, max: 1.8, s: 62, c: "rgba(110,100,90,.7)" });
          }
          for (let i = 0; i < 6; i++) addPart({ k: "dust", x: ev.x + (Math.random() - 0.5) * 60, y: ev.y, vx: 0, vy: -0.6, life: 0, max: 2.4, s: 90, c: "rgba(255,170,80,.55)" });
          for (let i = 0; i < 14; i++) addPart({ k: "spark", x: ev.x, y: ev.y, vx: (Math.random() - 0.5) * 14, vy: (Math.random() - 0.7) * 12, life: 0, max: 0.6, s: 3 });
          break;
        case "split":
          splitSnd();
          for (let i = 0; i < 8; i++) addPart({ k: "splinter", x: ev.x, y: ev.y, vx: (Math.random() - 0.5) * 6, vy: (Math.random() - 0.5) * 6, a: 0, va: 0.4, life: 0, max: 0.8, s: 2, l: 8, c: "#a06a35" });
          addPart({ k: "flash", x: ev.x, y: ev.y, life: 0, max: 0.15, s: 80 });
          break;
        case "boost":
          boostSnd();
          addPart({ k: "ring", x: ev.x, y: ev.y, life: 0, max: 0.3, s: 50 });
          break;
        case "poof":
          poofSnd();
          for (let i = 0; i < 6; i++) addPart({ k: "dust", x: ev.x, y: ev.y, vx: (Math.random() - 0.5) * 2, vy: -Math.random() * 1.5, life: 0, max: 0.6, s: 22, c: "rgba(255,255,255,.7)" });
          break;
        case "lost":
          G2.lostT = G2.t;
          G2.bf.sadT = G2.t;
          sigh();
          break;
        case "ready":
          break;
      }
    }
    sim.events.length = 0;
  }
  var acc = 0;
  function update(dt) {
    G2.t += dt;
    frameTick();
    pollPad(dt);
    const sim = G2.sim;
    if (sim && G2.screen === "play" && sim.phase === "aim") keyAim(dt);
    const live = sim && (G2.screen === "play" || G2.screen === "result") && !G2.ad;
    if (live) {
      const rate = G2.slow > 0 ? 0.22 : 1;
      acc += dt * 60 * rate * G2.turbo;
      let n = 0;
      while (acc >= 1 && n < 4 * G2.turbo) {
        const before = sim.phase;
        sim.step();
        acc -= 1;
        n++;
        if (G2.pendingSpecial != null && sim.phase === "flight" && !sim.specialUsed && sim.flightFrame === G2.pendingSpecial) {
          sim.special();
          G2.pendingSpecial = null;
        }
        if (sim.proj && sim.phase === "flight" && sim.frame % 3 === 0) G2.trail.push({ x: sim.proj.position.x, y: sim.proj.position.y, s: sim.proj.plugin.proj === "boulder" ? 5 : 4 });
        handleEvents();
        if (before === "flight" && sim.phase === "aim" && !G2.clearedT >= 0) {
        }
      }
      if (acc > 4) acc = 0;
    }
    if (G2.slow > 0) {
      G2.slow -= dt;
      if (G2.slow <= 0) {
        G2.slow = 0;
        G2.bf.cheerT = G2.t;
        roar();
      }
    }
    if (G2.screen === "play" && G2.clearedT >= 0 && G2.slow <= 0 && G2.t - G2.clearedT > 2.4) finishLevel(true);
    if (G2.screen === "play" && G2.lostT >= 0 && G2.t - G2.lostT > 1.1 && sim.phase === "lost") finishLevel(false);
    if (G2.ad && G2.t >= G2.ad.until) {
      const r = G2.ad.res;
      G2.ad = null;
      r();
    }
    G2.shake = Math.max(0, G2.shake - dt * 1.8);
    updateCamera(dt);
    const pr = (G2.slow > 0 ? 0.3 : 1) * dt * 60;
    for (const p of G2.parts) {
      p.life += dt * (G2.slow > 0 ? 0.4 : 1);
      if (p.k === "splinter" || p.k === "chunk" || p.k === "cloth" || p.k === "hat" || p.k === "spark") {
        p.vy += (p.k === "cloth" ? 0.12 : p.k === "spark" ? 0.25 : 0.32) * pr;
        p.x += p.vx * pr;
        p.y += p.vy * pr;
        p.a += (p.va || 0) * pr;
        if (p.k === "cloth") p.vx *= 0.98;
        if (p.y > GROUND_Y - 2 && p.vy > 0) {
          p.y = GROUND_Y - 2;
          p.vy *= -0.3;
          p.vx *= 0.6;
          p.va = (p.va || 0) * 0.5;
        }
      } else if (p.k === "dust" || p.k === "leaf") {
        p.x += p.vx * pr;
        p.y += p.vy * pr;
        p.vx *= 0.97;
        p.vy *= 0.97;
      }
    }
    G2.parts = G2.parts.filter((p) => p.life < p.max);
    for (const q of G2.pops) q.t += dt;
    G2.pops = G2.pops.filter((q) => q.t < 1.3);
    for (const r of G2.runners) {
      r.t += dt;
      r.x += 260 * dt;
      if (!r.onGround) {
        r.vy += 900 * dt;
        r.y += r.vy * dt;
        if (r.y >= GROUND_Y) {
          r.y = GROUND_Y;
          r.onGround = true;
        }
      }
    }
    G2.runners = G2.runners.filter((r) => r.x < WORLD_W + 300 && r.t < 6);
    for (const a of G2.animals) {
      a.t += dt;
      a.x -= 140 * dt;
      a.vy += 0.5 * dt * 60;
      a.y += a.vy * dt * 60;
      if (a.y >= GROUND_Y) {
        a.y = GROUND_Y;
        a.vy = -5 - Math.random() * 2;
        if (Math.random() < 0.4) addPart({ k: "heart", x: a.x, y: a.y - 40, vx: 0, vy: -1, life: 0, max: 1, s: 1 });
      }
    }
    for (const p of G2.parts) if (p.k === "heart") {
      p.y -= 0.8 * pr;
    }
    G2.animals = G2.animals.filter((a) => a.t < 7 && a.x > -100);
    if (G2.msg && G2.t > G2.msg.until) G2.msg = null;
  }
  function keyAim(dt) {
    const k = HELD;
    const b = SAVE.keys;
    const on = (act) => b[act].some((c) => c && k.has(c));
    let da = 0, dp = 0;
    if (on("aimUp")) da += 1;
    if (on("aimDown")) da -= 1;
    if (on("powerUp")) dp += 1;
    if (on("powerDown")) dp -= 1;
    if (da || dp) {
      G2.aim.angle = clamp(G2.aim.angle + da * 45 * dt, -20, 85);
      G2.aim.power = clamp(G2.aim.power + dp * 0.55 * dt, 0.15, 1);
      G2.aim.src = "key";
    }
  }
  var HELD = /* @__PURE__ */ new Set();
  function inBtn(b, x, y) {
    return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h;
  }
  function btnAt(x, y) {
    for (let i = G2.btns.length - 1; i >= 0; i--) if (!G2.btns[i].disabled && inBtn(G2.btns[i], x, y)) return G2.btns[i];
    return null;
  }
  cv.addEventListener("pointerdown", (e) => {
    unlockAudio();
    cv.focus();
    const x = e.clientX, y = e.clientY;
    if (G2.ad) return;
    const b = btnAt(x, y);
    if (b) {
      G2.press = { id: b.id, x, y };
      try {
        cv.setPointerCapture(e.pointerId);
      } catch (_) {
      }
      return;
    }
    if (G2.screen === "play" && G2.sim) {
      const sim = G2.sim;
      if (sim.phase === "aim" && G2.clearedT < 0) {
        G2.aim.drag = { x0: x, y0: y, id: e.pointerId, a0: G2.aim.angle, p0: G2.aim.power, moved: false };
        G2.aim.src = "drag";
        if (G2.t < G2.overviewT) G2.overviewT = G2.t;
        G2.look = false;
        try {
          cv.setPointerCapture(e.pointerId);
        } catch (_) {
        }
      } else if (sim.phase === "flight") doSpecial();
    }
  });
  function dragRange() {
    return clamp(Math.min(W, H) * 0.3, 90, 230);
  }
  cv.addEventListener("pointermove", (e) => {
    const d = G2.aim.drag;
    if (!d || d.id !== e.pointerId) return;
    const vx = d.x0 - e.clientX, vy = d.y0 - e.clientY, len = Math.hypot(vx, vy);
    if (len < 6) return;
    d.moved = true;
    let ang = Math.atan2(-vy, vx) * 180 / Math.PI;
    if (ang > 85 && ang <= 180) ang = 85;
    if (ang < -20 && ang >= -180) ang = ang < -100 ? 85 : -20;
    G2.aim.angle = ang;
    G2.aim.power = clamp(len / dragRange(), 0, 1);
  });
  cv.addEventListener("pointerup", (e) => {
    const x = e.clientX, y = e.clientY;
    if (G2.press) {
      const b = btnAt(x, y);
      const id = G2.press.id;
      G2.press = null;
      if (b && b.id === id) {
        click();
        b.on && b.on();
      }
      return;
    }
    const d = G2.aim.drag;
    if (d && d.id === e.pointerId) {
      G2.aim.drag = null;
      if (d.moved && G2.aim.power >= 0.1) doThrow();
      else {
        G2.aim.angle = d.a0;
        G2.aim.power = d.p0;
      }
    }
  });
  cv.addEventListener("pointercancel", () => {
    G2.press = null;
    if (G2.aim.drag) {
      G2.aim.angle = G2.aim.drag.a0;
      G2.aim.power = G2.aim.drag.p0;
      G2.aim.drag = null;
    }
  });
  cv.addEventListener("contextmenu", (e) => e.preventDefault());
  function navFocus(dx, dy) {
    const list = G2.btns.filter((b) => !b.disabled && !b.noFocus);
    if (!list.length) return;
    const cur = list[clamp(G2.focus, 0, list.length - 1)];
    const cx = cur.x + cur.w / 2, cy = cur.y + cur.h / 2;
    let best = null, bd = 1e9;
    for (const b of list) {
      if (b === cur) continue;
      const bx = b.x + b.w / 2 - cx, by = b.y + b.h / 2 - cy;
      const along = bx * dx + by * dy;
      if (along <= 4) continue;
      const across = Math.abs(bx * dy - by * dx);
      const s = along + across * 2.2;
      if (s < bd) {
        bd = s;
        best = b;
      }
    }
    if (best) {
      G2.focus = list.indexOf(best);
      click();
    }
  }
  function activateFocus() {
    const list = G2.btns.filter((b2) => !b2.disabled && !b2.noFocus);
    const b = list[clamp(G2.focus, 0, list.length - 1)];
    if (b) {
      click();
      b.on && b.on();
    }
  }
  var MENU_SCREENS = /* @__PURE__ */ new Set(["title", "levels", "intro", "pause", "result", "settings", "controls", "howto", "credits", "confirm"]);
  addEventListener("keydown", (e) => {
    unlockAudio();
    if (G2.rebind) {
      e.preventDefault();
      if (e.code === "Escape") {
        G2.rebind = null;
        return;
      }
      const act = G2.rebind;
      for (const k of Object.keys(SAVE.keys)) SAVE.keys[k] = SAVE.keys[k].map((c) => c === e.code ? "" : c);
      SAVE.keys[act][0] = e.code;
      G2.rebind = null;
      persist();
      click();
      return;
    }
    if (["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Tab"].includes(e.code)) e.preventDefault();
    if (e.repeat && G2.screen !== "play") {
      if (!/^Arrow/.test(e.code)) return;
    }
    HELD.add(e.code);
    if (G2.ad) return;
    const b = SAVE.keys, is = (act) => b[act].includes(e.code);
    if (G2.screen === "play") {
      if (e.repeat) return;
      if (is("pause")) {
        openPause();
        return;
      }
      if (is("restart")) {
        restartLevel();
        return;
      }
      if (G2.sim && G2.sim.phase === "flight" && (is("special") || is("throw"))) {
        doSpecial();
        return;
      }
      if (is("throw")) {
        doThrow();
        return;
      }
      if (e.code === "KeyL" && !fitsAll()) {
        G2.look = !G2.look;
        return;
      }
      return;
    }
    if (MENU_SCREENS.has(G2.screen)) {
      if (e.code === "ArrowUp" || e.code === "KeyW") navFocus(0, -1);
      else if (e.code === "ArrowDown" || e.code === "KeyS") navFocus(0, 1);
      else if (e.code === "ArrowLeft" || e.code === "KeyA") navFocus(-1, 0);
      else if (e.code === "ArrowRight" || e.code === "KeyD") navFocus(1, 0);
      else if (e.code === "Enter" || e.code === "Space") activateFocus();
      else if (e.code === "Escape" || e.code === "Backspace" || G2.screen === "pause" && is("pause")) goBack();
      else if (G2.screen === "pause" && is("restart")) restartLevel();
    }
  });
  addEventListener("keyup", (e) => HELD.delete(e.code));
  addEventListener("blur", () => HELD.clear());
  var PAD = { prev: [], navT: 0 };
  function pollPad(dt) {
    let p = null;
    try {
      p = window.BBPad && window.BBPad.get();
    } catch (_) {
    }
    if (!p) {
      let pads = [];
      try {
        pads = navigator.getGamepads ? navigator.getGamepads() : [];
      } catch (_) {
      }
      p = pads && Array.from(pads).find((x) => x && x.connected);
    }
    if (!p) return;
    const bt = (i) => !!(p.buttons[i] && (p.buttons[i].pressed || p.buttons[i].value > 0.5));
    const down = (i) => bt(i) && !PAD.prev[i];
    const ax = p.axes || [0, 0];
    const lx = Math.abs(ax[0]) > 0.25 ? ax[0] : 0, ly = Math.abs(ax[1]) > 0.25 ? ax[1] : 0;
    if ([0, 1, 2, 3, 9, 12, 13, 14, 15].some(down)) unlockAudio();
    if (G2.ad) {
      PAD.prev = p.buttons.map((_, i) => bt(i));
      return;
    }
    if (G2.screen === "play" && G2.sim) {
      const sim = G2.sim;
      if (sim.phase === "aim") {
        if (lx || ly) {
          const m = Math.hypot(lx, ly);
          if (m > 0.5) {
            let a = Math.atan2(-ly, lx) * 180 / Math.PI;
            if (a > 85 && a <= 180) a = 85;
            if (a < -20) a = a < -100 ? 85 : -20;
            G2.aim.angle = lerp(G2.aim.angle, a, 0.25);
            G2.aim.src = "pad";
          }
        }
        if (bt(14)) G2.aim.angle = clamp(G2.aim.angle + 40 * dt, -20, 85);
        if (bt(15)) G2.aim.angle = clamp(G2.aim.angle - 40 * dt, -20, 85);
        if (bt(12)) G2.aim.power = clamp(G2.aim.power + 0.5 * dt, 0.15, 1);
        if (bt(13)) G2.aim.power = clamp(G2.aim.power - 0.5 * dt, 0.15, 1);
        const rt = p.buttons[7] ? p.buttons[7].value || 0 : 0;
        if (rt > 0.06) G2.aim.power = clamp(0.2 + 0.8 * rt, 0.15, 1);
        if (down(0)) doThrow();
      } else if (sim.phase === "flight" && (down(2) || down(0))) doSpecial();
      if (down(3)) restartLevel();
      if (down(9)) openPause();
    } else if (MENU_SCREENS.has(G2.screen)) {
      PAD.navT -= dt;
      const dx = (bt(15) ? 1 : 0) - (bt(14) ? 1 : 0) || Math.sign(lx), dy = (bt(13) ? 1 : 0) - (bt(12) ? 1 : 0) || Math.sign(ly);
      if ((dx || dy) && PAD.navT <= 0) {
        navFocus(dx, dx ? 0 : dy);
        PAD.navT = 0.22;
      } else if (!dx && !dy) PAD.navT = 0;
      if (down(0)) activateFocus();
      if (down(1)) goBack();
      if (down(9) && G2.screen === "pause") setScreen("play");
    }
    PAD.prev = p.buttons.map((_, i) => bt(i));
  }
  var LAYERS = null;
  function buildLayers() {
    const bgc = IMG.bg ? (() => {
      const im = IMG.bg, c = mk(im.width, im.height), q = c.getContext("2d");
      q.drawImage(im, 0, 0);
      q.globalCompositeOperation = "destination-in";
      const gr = q.createLinearGradient(0, 0, 0, im.height * 0.3);
      gr.addColorStop(0, "rgba(0,0,0,0)");
      gr.addColorStop(1, "rgba(0,0,0,1)");
      q.fillStyle = gr;
      q.fillRect(0, 0, im.width, im.height);
      return c;
    })() : null;
    const cloud = mk(360, 140), cq = cloud.getContext("2d");
    for (let i = 0; i < 9; i++) {
      const x = 60 + i * 30 + Math.sin(i * 2.1) * 20, y = 80 + Math.cos(i * 1.7) * 18, r = 30 + i % 3 * 14;
      const gr = cq.createRadialGradient(x, y - r * 0.3, r * 0.2, x, y, r);
      gr.addColorStop(0, "rgba(255,248,240,.95)");
      gr.addColorStop(1, "rgba(255,240,235,0)");
      cq.fillStyle = gr;
      cq.beginPath();
      cq.arc(x, y, r, 0, 7);
      cq.fill();
    }
    LAYERS = {
      bg: bgc,
      mid: treeLayer(11, 2400, 300, { count: 30, minH: 0.45, light: "#4f8a72", mid: "#3d735f", dark: "#2c5a4b", trunk: "#2a3f35", haze: "rgba(170,200,200,.55)" }),
      near: treeLayer(23, 2600, 420, { count: 16, minH: 0.55, light: "#3b7444", mid: "#2b5c35", dark: "#1d4228", trunk: "#3a2a1e", haze: "rgba(120,160,140,.35)" }),
      ground: groundTex(1024),
      cloud,
      fg: (() => {
        const c = mk(1400, 120), q = c.getContext("2d");
        for (let i = 0; i < 260; i++) {
          const x = Math.random() * 1400, h = 30 + Math.random() * 80;
          q.beginPath();
          q.moveTo(x, 120);
          q.quadraticCurveTo(x + (Math.random() - 0.5) * 30, 120 - h * 0.6, x + (Math.random() - 0.5) * 50, 120 - h);
          q.strokeStyle = ["#1f4a1e", "#2a5e25", "#173a17"][i % 3];
          q.lineWidth = 3 + Math.random() * 4;
          q.stroke();
        }
        return c;
      })()
    };
  }
  function drawSky() {
    const gy = wy2s(GROUND_Y);
    const gr = g.createLinearGradient(0, 0, 0, Math.max(gy, 10));
    gr.addColorStop(0, "#86a9d8");
    gr.addColorStop(0.6, "#c3c6dd");
    gr.addColorStop(1, "#efd2c4");
    g.fillStyle = gr;
    g.fillRect(0, 0, W, H);
    const sx = W * 0.18, sy = Math.max(40, gy - V.z * 620);
    const sg = g.createRadialGradient(sx, sy, 0, sx, sy, Math.max(W, H) * 0.6);
    sg.addColorStop(0, "rgba(255,236,200,.75)");
    sg.addColorStop(0.3, "rgba(255,220,180,.2)");
    sg.addColorStop(1, "rgba(255,220,180,0)");
    g.fillStyle = sg;
    g.fillRect(0, 0, W, H);
    if (LAYERS) for (let i = 0; i < 5; i++) {
      const cw = 360 * V.z * (0.8 + i % 3 * 0.3), ch = cw * 0.39;
      const x = (i * 397 + G2.t * (6 + i * 2)) % (W + cw * 2) - cw - (V.cx - 900) * V.z * 0.05;
      const y = gy - V.z * (560 + i * 173 % 420);
      if (y < -ch || y > gy - ch * 0.5) continue;
      g.globalAlpha = 0.75;
      g.drawImage(LAYERS.cloud, x, y, cw, ch);
      g.globalAlpha = 1;
    }
    if (LAYERS && LAYERS.bg) {
      const iw = Math.max(W * 1.2, 1700 * V.z), ih = iw * LAYERS.bg.height / LAYERS.bg.width;
      const x = -(iw - W) / 2 - (V.cx - 900) * V.z * 0.1, y = gy + 40 * V.z - ih;
      g.drawImage(LAYERS.bg, x, y, iw, ih);
    }
  }
  function drawParallax(c, f, baseOffset, heightW) {
    const z = V.z * (0.8 + 0.2 * f);
    const w = c.width * z * (heightW / c.height), h = heightW * z;
    const gy = wy2s(GROUND_Y + baseOffset);
    let x0 = W / 2 - (V.cx - 900) * V.z * f - w / 2;
    x0 = (x0 % w + w) % w - w;
    for (let x = x0; x < W; x += w) g.drawImage(c, x, gy - h, w, h);
  }
  function drawSunbeams() {
    g.save();
    g.globalCompositeOperation = "lighter";
    const gy = wy2s(GROUND_Y);
    for (let i = 0; i < 4; i++) {
      const a = 0.05 + 0.03 * Math.sin(G2.t * 0.4 + i * 1.7);
      const x = W * (0.05 + i * 0.12) - (V.cx - 900) * V.z * 0.15;
      const gr = g.createLinearGradient(x, 0, x + W * 0.35, gy);
      gr.addColorStop(0, `rgba(255,235,190,${a})`);
      gr.addColorStop(1, "rgba(255,235,190,0)");
      g.fillStyle = gr;
      g.beginPath();
      g.moveTo(x, -10);
      g.lineTo(x + 50 * V.z + i * 20, -10);
      g.lineTo(x + W * 0.45 + 120 * V.z, gy);
      g.lineTo(x + W * 0.38, gy);
      g.closePath();
      g.fill();
    }
    g.restore();
  }
  function drawMist() {
    const gy = wy2s(GROUND_Y);
    for (let i = 0; i < 6; i++) {
      const x = ((i * 331 + G2.t * 9) % 2600 - 400 - V.cx) * V.z + W / 2, y = gy - (20 + i % 3 * 30) * V.z;
      const d = softDot("rgba(235,240,245,.35)", 128);
      g.drawImage(d, x - 260 * V.z, y - 50 * V.z, 520 * V.z, 100 * V.z);
    }
  }
  function drawGround() {
    const L2 = LAYERS.ground, z = V.z, y = wy2s(GROUND_Y - 10);
    const left = s2wx(0) - 1024, right = s2wx(W) + 1024;
    for (let wx = Math.floor(left / 1024) * 1024; wx < right; wx += 1024) g.drawImage(L2, wx2s(wx), y, 1024 * z + 1, 260 * z);
    const below = y + 260 * z;
    if (below < H) {
      g.fillStyle = "#2a1c10";
      g.fillRect(0, below - 1, W, H - below + 1);
    }
  }
  function worldT() {
    g.setTransform(DPR * V.z, 0, 0, DPR * V.z, DPR * (W / 2 - V.cx * V.z + SHK.x), DPR * (H / 2 - V.cy * V.z + SHK.y));
  }
  function screenT() {
    g.setTransform(DPR, 0, 0, DPR, 0, 0);
  }
  var SHK = { x: 0, y: 0 };
  function drawPieces() {
    const sim = G2.sim;
    if (!sim) return;
    for (const b of sim.pieces) {
      if (b.plugin.dead) continue;
      const pl = b.plugin, m = pl.mat;
      g.save();
      g.translate(b.position.x, b.position.y);
      g.rotate(b.angle);
      if (m === "poacher") {
        const im = IMG.poacher;
        const hit = pl.hp < pl.maxHp;
        const wob = hit ? Math.sin(G2.t * 30) * 0.03 : Math.sin(G2.t * 2 + pl.id) * 0.015;
        g.rotate(wob);
        if (im) {
          const h = 86, w = h * im.width / im.height;
          g.drawImage(im, -w * 0.62, 30 - h + 4, w, h);
        } else {
          g.fillStyle = "#f07a22";
          g.fillRect(-21, -30, 42, 60);
        }
        if (hit) {
          g.font = `900 22px ${FONT}`;
          g.fillStyle = "#fff";
          g.strokeStyle = "#000";
          g.lineWidth = 3;
          g.textAlign = "center";
          g.strokeText("!", 18, -44);
          g.fillText("!", 18, -44);
        }
      } else if (m === "tent") {
        const tx = blockTex("tent", pl.w, pl.h);
        const p = tx.pad;
        g.drawImage(tx.c, -pl.w / 2 - p, -pl.h * 2 / 3 - p, pl.w + p * 2, pl.h + p * 2);
        g.strokeStyle = "#5a3a1a";
        g.lineWidth = 2;
        g.beginPath();
        g.moveTo(0, -pl.h * 2 / 3);
        g.lineTo(0, -pl.h * 2 / 3 - 26);
        g.stroke();
        const wv = Math.sin(G2.t * 6 + pl.id) * 3;
        g.fillStyle = "#d6332c";
        g.beginPath();
        g.moveTo(0, -pl.h * 2 / 3 - 26);
        g.quadraticCurveTo(10, -pl.h * 2 / 3 - 26 + wv, 20, -pl.h * 2 / 3 - 21);
        g.lineTo(0, -pl.h * 2 / 3 - 15);
        g.fill();
      } else {
        if (m === "cage") drawAnimal(g, pl.animal || "fox", -4, pl.h / 2 - 4, 0.9, G2.t);
        const tx = blockTex(m, pl.w, pl.h), p = tx.pad;
        g.drawImage(tx.c, -pl.w / 2 - p, -pl.h / 2 - p, pl.w + p * 2, pl.h + p * 2);
        const hr = pl.hp / pl.maxHp;
        if (hr < 0.33) g.drawImage(tx.crack2, -pl.w / 2 - p, -pl.h / 2 - p, pl.w + p * 2, pl.h + p * 2);
        else if (hr < 0.7) g.drawImage(tx.crack1, -pl.w / 2 - p, -pl.h / 2 - p, pl.w + p * 2, pl.h + p * 2);
      }
      g.restore();
    }
  }
  function drawProjectile(kind, x, y, ang, small, glow) {
    const key = kind === "log" && small ? "logS" : kind;
    const c = projTex(key);
    g.save();
    g.translate(x, y);
    g.rotate(ang || 0);
    if (glow) {
      const d = softDot("rgba(255,240,150,.8)", 64);
      const s = 70 + Math.sin(G2.t * 12) * 8;
      g.drawImage(d, -s / 2, -s / 2, s, s);
    }
    g.drawImage(c, -c.width / 4, -c.height / 4, c.width / 2, c.height / 2);
    if (kind === "cone") {
      const bl = (Math.sin(G2.t * (G2.sim && G2.sim.firstImpact >= 0 ? 30 : 10)) + 1) / 2;
      g.fillStyle = `rgba(255,${80 + bl * 120},40,${0.6 + bl * 0.4})`;
      g.beginPath();
      g.arc(0, -24, 3 + bl * 2, 0, 7);
      g.fill();
    }
    g.restore();
  }
  function drawBigfoot() {
    const im = IMG.bigfoot, t = G2.t, bf = G2.bf;
    let lean = 0, sx = 1, sy = 1 + Math.sin(t * 2.3) * 0.012, oy = 0;
    const sim = G2.sim;
    const aiming = sim && sim.phase === "aim" && G2.screen === "play";
    if (aiming && (G2.aim.drag || G2.aim.src !== "drag")) {
      lean = -0.1 * G2.aim.power;
      sy -= 0.04 * G2.aim.power;
      sx += 0.03 * G2.aim.power;
    }
    const tt = t - bf.throwT;
    if (tt < 0.5) {
      const k = tt < 0.1 ? tt / 0.1 : 1 - (tt - 0.1) / 0.4;
      lean = 0.16 * k;
      sy = 1 + 0.05 * k;
      sx = 1 - 0.03 * k;
    }
    const ct = t - bf.cheerT;
    if (ct < 2) {
      oy = -Math.abs(Math.sin(ct * 9)) * 16 * (1 - ct / 2);
    }
    const st = t - bf.sadT;
    if (st < 2.5 && G2.screen !== "play" || st < 2.5) {
      if (st < 2.5) {
        lean = 0.06;
        sy = 0.95;
      }
    }
    g.save();
    g.translate(ORIGIN.x, GROUND_Y + 3 + oy);
    g.rotate(lean);
    g.scale(sx, sy);
    g.fillStyle = "rgba(0,0,0,.25)";
    g.beginPath();
    g.ellipse(0, -2, 80, 12, 0, 0, 7);
    g.fill();
    if (im) {
      const h = 205, w = h * im.width / im.height;
      g.drawImage(im, -w / 2, -h, w, h);
    }
    g.restore();
  }
  function drawAim() {
    const sim = G2.sim;
    if (!sim || sim.phase !== "aim" || G2.screen !== "play" || G2.clearedT >= 0) return;
    const kind = sim.current();
    if (!kind) return;
    const a = G2.aim.angle * Math.PI / 180, dir = { x: Math.cos(a), y: -Math.sin(a) };
    const pull = G2.aim.drag || G2.aim.src !== "drag" ? G2.aim.power * 34 : 0;
    const hx = ORIGIN.x - dir.x * pull, hy = ORIGIN.y - dir.y * pull + Math.sin(G2.t * 3) * 1.5;
    const frames = G2.aimGuide ? 95 : 34;
    const key = kind + G2.aim.angle.toFixed(1) + G2.aim.power.toFixed(3) + frames;
    if (key !== G2.pathKey) {
      G2.pathKey = key;
      G2.path = previewPath(kind, G2.aim.angle, G2.aim.power, frames);
    }
    const showArc = G2.aim.drag || G2.aim.src !== "drag" || G2.t - G2.startT < 30;
    if (showArc && G2.aim.power > 0.05) {
      for (let i = 1; i < G2.path.length; i += 2) {
        const p = G2.path[i], f = 1 - i / G2.path.length;
        g.globalAlpha = 0.25 + 0.75 * f;
        g.fillStyle = "rgba(40,30,20,.5)";
        g.beginPath();
        g.arc(p.x + 1.5, p.y + 2, 4.5 * (0.5 + f * 0.6), 0, 7);
        g.fill();
        g.fillStyle = "#fff";
        g.beginPath();
        g.arc(p.x, p.y, 4.5 * (0.5 + f * 0.6), 0, 7);
        g.fill();
      }
      g.globalAlpha = 1;
      g.lineWidth = 6;
      g.lineCap = "round";
      g.strokeStyle = "rgba(0,0,0,.3)";
      g.beginPath();
      g.arc(ORIGIN.x, ORIGIN.y, 62, -Math.PI * 0.95, -Math.PI * 0.95 + Math.PI * 1.1);
      g.stroke();
      const pc = G2.aim.power;
      g.strokeStyle = pc > 0.85 ? "#ff5a3a" : pc > 0.55 ? "#ffc23a" : "#8ee05a";
      g.beginPath();
      g.arc(ORIGIN.x, ORIGIN.y, 62, -Math.PI * 0.95, -Math.PI * 0.95 + Math.PI * 1.1 * pc);
      g.stroke();
      g.lineCap = "butt";
    }
    drawProjectile(kind, hx, hy, kind === "log" ? -a : G2.t * 0.5 * 0);
  }
  function drawWorldFx() {
    for (const tr of G2.trail) {
      g.fillStyle = "rgba(255,255,255,.75)";
      g.beginPath();
      g.arc(tr.x, tr.y, tr.s, 0, 7);
      g.fill();
    }
    const sim = G2.sim;
    if (sim) for (const p of sim.projs) {
      const kind = p.plugin.proj;
      const canSp = sim.phase === "flight" && p === sim.proj && !sim.specialUsed && PROJ[kind].special && (sim.firstImpact < 0 || kind === "cone");
      drawProjectile(kind, p.position.x, p.position.y, p.angle, p.plugin.small, canSp);
      if (canSp) {
        g.font = `900 20px ${FONT}`;
        g.textAlign = "center";
        g.lineWidth = 4;
        g.strokeStyle = "#3a1a00";
        g.fillStyle = "#ffe14a";
        const s = "TAP!";
        g.strokeText(s, p.position.x, p.position.y - 40);
        g.fillText(s, p.position.x, p.position.y - 40);
      }
    }
    for (const r of G2.runners) {
      const im = IMG.poacher;
      if (!im) continue;
      const h = 70, w = h * im.width / im.height;
      g.save();
      g.translate(r.x, r.y - Math.abs(Math.sin(r.t * 14)) * 10);
      g.scale(-1, 1);
      g.rotate(Math.sin(r.t * 14) * 0.12);
      g.globalAlpha = clamp(1 - (r.t - 4.5), 0, 1);
      g.drawImage(im, -w * 0.62, -h, w, h);
      g.restore();
      g.globalAlpha = 1;
      if (r.t < 1.4) {
        g.font = `900 26px ${FONT}`;
        g.textAlign = "center";
        g.lineWidth = 5;
        g.strokeStyle = "#000";
        g.fillStyle = "#fff";
        g.strokeText("YIKES!", r.x, r.y - 85);
        g.fillText("YIKES!", r.x, r.y - 85);
      }
    }
    for (const a of G2.animals) drawAnimal(g, a.kind, a.x, a.y, 1.1, G2.t);
    for (const p of G2.parts) {
      const k = p.life / p.max;
      if (p.k === "splinter") {
        g.save();
        g.translate(p.x, p.y);
        g.rotate(p.a);
        g.globalAlpha = 1 - Math.max(0, k - 0.7) / 0.3;
        g.fillStyle = p.c;
        g.fillRect(-p.l / 2, -p.s / 2, p.l, p.s);
        g.restore();
      } else if (p.k === "chunk") {
        g.save();
        g.translate(p.x, p.y);
        g.rotate(p.a);
        g.globalAlpha = 1 - Math.max(0, k - 0.7) / 0.3;
        g.fillStyle = p.c;
        g.beginPath();
        g.moveTo(-p.s, -p.s * 0.6);
        g.lineTo(p.s * 0.8, -p.s);
        g.lineTo(p.s, p.s * 0.7);
        g.lineTo(-p.s * 0.5, p.s);
        g.closePath();
        g.fill();
        g.restore();
      } else if (p.k === "cloth") {
        g.save();
        g.translate(p.x, p.y);
        g.rotate(p.a);
        g.globalAlpha = 1 - k;
        g.fillStyle = p.c;
        g.fillRect(-p.l / 2, -p.s, p.l, p.s * 2);
        g.restore();
      } else if (p.k === "dust") {
        const d = softDot(p.c, 64), s = p.s * (0.6 + k * 1.3);
        g.globalAlpha = (1 - k) * 0.9;
        g.drawImage(d, p.x - s / 2, p.y - s / 2, s, s);
      } else if (p.k === "flash") {
        g.save();
        g.globalCompositeOperation = "lighter";
        const d = softDot("rgba(255,230,170,1)", 128), s = p.s * (0.7 + k * 0.6);
        g.globalAlpha = 1 - k;
        g.drawImage(d, p.x - s / 2, p.y - s / 2, s, s);
        g.restore();
      } else if (p.k === "ring") {
        g.globalAlpha = 1 - k;
        g.strokeStyle = "#fff6d0";
        g.lineWidth = 8 * (1 - k);
        g.beginPath();
        g.arc(p.x, p.y, p.s * (0.3 + k), 0, 7);
        g.stroke();
      } else if (p.k === "spark") {
        g.globalAlpha = 1 - k;
        g.strokeStyle = "#ffd36a";
        g.lineWidth = 2.5;
        g.beginPath();
        g.moveTo(p.x, p.y);
        g.lineTo(p.x - p.vx * 2, p.y - p.vy * 2);
        g.stroke();
      } else if (p.k === "hat") {
        g.save();
        g.translate(p.x, p.y);
        g.rotate(p.a);
        g.globalAlpha = 1 - Math.max(0, k - 0.7) / 0.3;
        g.fillStyle = "#5d6b3a";
        g.beginPath();
        g.ellipse(0, 0, 14, 8, 0, Math.PI, 0);
        g.fill();
        g.fillStyle = "#4a5530";
        g.fillRect(0, -2, 20, 4);
        g.restore();
      } else if (p.k === "heart") {
        g.globalAlpha = 1 - k;
        g.fillStyle = "#ff5a7a";
        g.font = `900 20px ${FONT}`;
        g.textAlign = "center";
        g.fillText("\u2665", p.x, p.y);
      }
      g.globalAlpha = 1;
    }
    for (const q of G2.pops) {
      const k = q.t / 1.3, s = q.big ? 34 : 22;
      g.globalAlpha = 1 - Math.max(0, k - 0.6) / 0.4;
      g.font = `900 ${s * (q.t < 0.12 ? 0.6 + q.t * 3.3 : 1)}px ${FONT}`;
      g.textAlign = "center";
      g.lineWidth = 5;
      g.strokeStyle = "rgba(40,20,0,.85)";
      g.fillStyle = q.color;
      g.strokeText(q.text, q.x, q.y - k * 60);
      g.fillText(q.text, q.x, q.y - k * 60);
      g.globalAlpha = 1;
    }
  }
  function drawScene() {
    V = view();
    const sh = SAVE.settings.shake ? G2.shake * G2.shake * 16 : 0;
    SHK.x = (Math.random() - 0.5) * sh;
    SHK.y = (Math.random() - 0.5) * sh;
    screenT();
    drawSky();
    drawSunbeams();
    drawParallax(LAYERS.mid, 0.3, -40, 300);
    drawMist();
    drawParallax(LAYERS.near, 0.55, -6, 420);
    worldT();
    g.translate(0, 0);
    screenT();
    g.translate(SHK.x, SHK.y);
    drawGround();
    g.setTransform(1, 0, 0, 1, 0, 0);
    worldT();
    drawPieces();
    drawBigfoot();
    drawWorldFx();
    drawAim();
    screenT();
    const fz = V.z * 1.15, fw = 1400 * fz, fh = 120 * fz;
    let x0 = -(V.cx * V.z * 1.25 % fw);
    if (x0 > 0) x0 -= fw;
    g.globalAlpha = 0.9;
    for (let x = x0; x < W; x += fw) g.drawImage(LAYERS.fg, x, H - fh * 0.75, fw, fh);
    g.globalAlpha = 1;
    const vg = g.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.45, W / 2, H / 2, Math.max(W, H) * 0.8);
    vg.addColorStop(0, "rgba(0,0,0,0)");
    vg.addColorStop(1, "rgba(10,20,15,.35)");
    g.fillStyle = vg;
    g.fillRect(0, 0, W, H);
    if (G2.slow > 0) {
      g.fillStyle = `rgba(255,240,200,${0.08 * Math.min(1, G2.slow * 3)})`;
      g.fillRect(0, 0, W, H);
    }
  }
  function U() {
    return clamp(Math.min(W / 430, H / 600), 0.62, 1.9);
  }
  function text(s, x, y, size, color, align, opt) {
    opt = opt || {};
    g.font = `${opt.w || 900} ${size}px ${FONT}`;
    g.textAlign = align || "center";
    g.textBaseline = opt.base || "middle";
    if (opt.max) {
      let sz = size;
      while (g.measureText(s).width > opt.max && sz > 8) {
        sz -= 1;
        g.font = `${opt.w || 900} ${sz}px ${FONT}`;
      }
    }
    if (opt.stroke !== false) {
      g.lineJoin = "round";
      g.lineWidth = opt.lw || Math.max(2, size * 0.16);
      g.strokeStyle = opt.sc || "rgba(35,18,4,.9)";
      g.strokeText(s, x, y);
    }
    g.fillStyle = color || "#fff";
    g.fillText(s, x, y);
    g.textBaseline = "alphabetic";
  }
  function wrap(s, x, y, maxW, size, color, align, opt) {
    opt = Object.assign({ w: 700, lw: 3 }, opt || {});
    g.font = `${opt.w} ${size}px ${FONT}`;
    const words = s.split(" "), lines = [];
    let cur = "";
    for (const wd of words) {
      const t = cur ? cur + " " + wd : wd;
      if (g.measureText(t).width > maxW && cur) {
        lines.push(cur);
        cur = wd;
      } else cur = t;
    }
    if (cur) lines.push(cur);
    for (const l of lines) {
      text(l, x, y, size, color, align, opt);
      y += size * 1.3;
    }
    return y;
  }
  function panel(x, y, w, h, title) {
    const u = U();
    g.save();
    g.shadowColor = "rgba(0,0,0,.45)";
    g.shadowBlur = 24 * u;
    g.shadowOffsetY = 8 * u;
    const gr = g.createLinearGradient(0, y, 0, y + h);
    gr.addColorStop(0, "rgba(46,82,52,.96)");
    gr.addColorStop(1, "rgba(24,46,30,.96)");
    rr(g, x, y, w, h, 22 * u);
    g.fillStyle = gr;
    g.fill();
    g.restore();
    rr(g, x + 1.5, y + 1.5, w - 3, h - 3, 21 * u);
    g.strokeStyle = "rgba(255,240,200,.25)";
    g.lineWidth = 2;
    g.stroke();
    if (title) {
      const th = 46 * u;
      const tg = g.createLinearGradient(0, y - th / 2, 0, y + th / 2);
      tg.addColorStop(0, "#ffcb52");
      tg.addColorStop(1, "#f08a24");
      const tw = Math.min(w * 0.86, g.measureText ? 0 : 0) || w * 0.72;
      rr(g, x + (w - tw) / 2, y - th / 2, tw, th, th / 2);
      g.fillStyle = tg;
      g.fill();
      g.strokeStyle = "#7a3a0a";
      g.lineWidth = 3;
      g.stroke();
      text(title, x + w / 2, y + 1, 24 * u, "#fff", "center", { max: tw - 20 * u });
    }
  }
  var STY = {
    green: ["#8fe25f", "#46ad3c", "#2a7426"],
    orange: ["#ffc04a", "#f3801f", "#a94f12"],
    blue: ["#69c2ff", "#2f86dc", "#1b5296"],
    purple: ["#c99bff", "#8a52e0", "#56309a"],
    grey: ["#c9c9c9", "#8e8e8e", "#5a5a5a"],
    dark: ["#4d6b55", "#33503b", "#1f3326"]
  };
  function button(id, x, y, w, h, label, on, opt) {
    opt = opt || {};
    const b = { id, x, y, w, h, on, disabled: !!opt.disabled, noFocus: !!opt.noFocus };
    G2.btns.push(b);
    const list = G2.btns.filter((q) => !q.disabled && !q.noFocus);
    const focused = !b.disabled && !b.noFocus && list.indexOf(b) === G2.focus && G2.lastInput !== "pointer";
    const pressed = G2.press && G2.press.id === id;
    const st = STY[b.disabled ? "grey" : opt.style || "orange"], lip = Math.max(3, h * 0.09), off = pressed ? lip * 0.7 : 0;
    const r = opt.round ? h / 2 : Math.min(h * 0.32, 18);
    g.save();
    if (!pressed) {
      g.shadowColor = "rgba(0,0,0,.35)";
      g.shadowBlur = 8;
      g.shadowOffsetY = 4;
    }
    rr(g, x, y + lip, w, h - lip, r);
    g.fillStyle = st[2];
    g.fill();
    g.restore();
    const gr = g.createLinearGradient(0, y + off, 0, y + off + h - lip);
    gr.addColorStop(0, st[0]);
    gr.addColorStop(1, st[1]);
    rr(g, x, y + off, w, h - lip, r);
    g.fillStyle = gr;
    g.fill();
    g.save();
    rr(g, x, y + off, w, h - lip, r);
    g.clip();
    g.fillStyle = "rgba(255,255,255,.22)";
    g.fillRect(x, y + off, w, (h - lip) * 0.42);
    g.restore();
    rr(g, x, y + off, w, h - lip, r);
    g.strokeStyle = "rgba(0,0,0,.35)";
    g.lineWidth = 1.5;
    g.stroke();
    if (focused) {
      g.save();
      g.shadowColor = "#fff";
      g.shadowBlur = 14;
      rr(g, x - 3, y - 3 + off, w + 6, h - lip + 6, r + 3);
      g.strokeStyle = `rgba(255,255,255,${0.7 + 0.3 * Math.sin(G2.t * 6)})`;
      g.lineWidth = 3;
      g.stroke();
      g.restore();
    }
    const cy = y + off + (h - lip) / 2;
    if (opt.icon) {
      opt.icon(x + w / 2, cy, h - lip);
    } else text(label, x + w / 2 + (opt.badge ? -h * 0.32 : 0), cy + 1, opt.size || Math.min(h * 0.42, 26 * U()), "#fff", "center", { max: w - (opt.badge ? h * 1.1 : 14) });
    if (opt.badge) {
      const bw = h * 0.62, bx = x + w - bw - h * 0.16, by = cy - bw * 0.36;
      rr(g, bx, by, bw, bw * 0.72, 6);
      g.fillStyle = opt.badge === "FREE" ? "#2c9d3b" : "#222";
      g.fill();
      if (opt.badge === "FREE") text("FREE", bx + bw / 2, by + bw * 0.37, bw * 0.3, "#fff", "center", { stroke: false });
      else {
        g.fillStyle = "#fff";
        g.beginPath();
        g.moveTo(bx + bw * 0.38, by + bw * 0.16);
        g.lineTo(bx + bw * 0.68, by + bw * 0.36);
        g.lineTo(bx + bw * 0.38, by + bw * 0.56);
        g.fill();
      }
    }
    return b;
  }
  var adBadge = () => ITCH ? "FREE" : "AD";
  function iconPause(x, y, s) {
    g.fillStyle = "#fff";
    g.fillRect(x - s * 0.18, y - s * 0.22, s * 0.13, s * 0.44);
    g.fillRect(x + s * 0.05, y - s * 0.22, s * 0.13, s * 0.44);
  }
  function iconRestart(x, y, s) {
    g.strokeStyle = "#fff";
    g.lineWidth = s * 0.1;
    g.beginPath();
    g.arc(x, y, s * 0.22, -0.3, Math.PI * 1.55);
    g.stroke();
    g.fillStyle = "#fff";
    g.beginPath();
    g.moveTo(x + s * 0.27, y - s * 0.2);
    g.lineTo(x + s * 0.27, y + s * 0.02);
    g.lineTo(x + s * 0.06, y - s * 0.05);
    g.fill();
  }
  function iconEye(x, y, s) {
    g.fillStyle = "#fff";
    g.beginPath();
    g.ellipse(x, y, s * 0.3, s * 0.17, 0, 0, 7);
    g.fill();
    g.fillStyle = "#2f86dc";
    g.beginPath();
    g.arc(x, y, s * 0.1, 0, 7);
    g.fill();
  }
  function iconFull(x, y, s) {
    g.strokeStyle = "#fff";
    g.lineWidth = s * 0.08;
    const a = s * 0.22, b = s * 0.1;
    for (const [dx, dy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      g.beginPath();
      g.moveTo(x + dx * a, y + dy * (a - b));
      g.lineTo(x + dx * a, y + dy * a);
      g.lineTo(x + dx * (a - b), y + dy * a);
      g.stroke();
    }
  }
  function starShape(x, y, r, fill, stroke) {
    g.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 5, rad = i % 2 ? r * 0.48 : r;
      g.lineTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad);
    }
    g.closePath();
    if (fill) {
      const gr = g.createLinearGradient(0, y - r, 0, y + r);
      gr.addColorStop(0, "#fff3a0");
      gr.addColorStop(0.5, "#ffd23f");
      gr.addColorStop(1, "#f39a1c");
      g.fillStyle = gr;
    } else g.fillStyle = "rgba(0,0,0,.35)";
    g.fill();
    g.lineWidth = Math.max(2, r * 0.12);
    g.strokeStyle = stroke || (fill ? "#9a4f08" : "rgba(255,255,255,.25)");
    g.lineJoin = "round";
    g.stroke();
  }
  function projIcon(kind, x, y, s) {
    const c = projTex(kind);
    const k = s / Math.max(c.width, c.height) * 2;
    g.drawImage(c, x - c.width * k / 4, y - c.height * k / 4, c.width * k / 2, c.height * k / 2);
  }
  function acornIcon(x, y, s) {
    projIcon("acorn", x, y, s);
  }
  function logo(cx, cy, s) {
    g.save();
    g.translate(cx, cy);
    g.rotate(-0.04);
    const draw = (str, y, size, c1, c2) => {
      g.font = `900 ${size}px ${FONT}`;
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.lineJoin = "round";
      g.lineWidth = size * 0.34;
      g.strokeStyle = "#2a1404";
      g.strokeText(str, 0, y + size * 0.08);
      g.lineWidth = size * 0.2;
      g.strokeStyle = "#6a3410";
      g.strokeText(str, 0, y);
      const gr = g.createLinearGradient(0, y - size / 2, 0, y + size / 2);
      gr.addColorStop(0, c1);
      gr.addColorStop(1, c2);
      g.fillStyle = gr;
      g.fillText(str, 0, y);
      g.save();
      g.globalCompositeOperation = "source-atop";
      g.restore();
    };
    draw("BIGFOOT", -s * 0.32, s * 0.62, "#fff2a8", "#ffa21e");
    draw("BOULDER TOSS", s * 0.3, s * 0.42, "#d9f7ff", "#5ab6ff");
    g.restore();
    g.textBaseline = "alphabetic";
  }
  function menuBg(dim) {
    if (IMG.bg) {
      const im = IMG.bg, k = Math.max(W / im.width, H / im.height);
      g.drawImage(im, (W - im.width * k) / 2, (H - im.height * k) / 2, im.width * k, im.height * k);
    } else {
      g.fillStyle = "#2a4a2a";
      g.fillRect(0, 0, W, H);
    }
    g.fillStyle = `rgba(10,25,15,${dim == null ? 0.45 : dim})`;
    g.fillRect(0, 0, W, H);
  }
  function backBtn(on) {
    const u = U();
    return button("back", 14 * u + SAFE.left, 14 * u + SAFE.top, 104 * u, 50 * u, "BACK", on || goBack, { style: "blue" });
  }
  function drawTitle() {
    const u = U();
    if (IMG.key) {
      const im = IMG.key, k = Math.max(W / im.width, H / im.height);
      const ox = (W - im.width * k) / 2, oy = (H - im.height * k) / 2;
      g.drawImage(im, ox + Math.sin(G2.t * 0.2) * 6, oy, im.width * k, im.height * k);
    } else menuBg();
    const vg = g.createLinearGradient(0, 0, 0, H);
    vg.addColorStop(0, "rgba(10,20,40,.35)");
    vg.addColorStop(0.45, "rgba(0,0,0,0)");
    vg.addColorStop(1, "rgba(10,25,10,.7)");
    g.fillStyle = vg;
    g.fillRect(0, 0, W, H);
    const portrait = H > W;
    const ls = Math.min(W * 0.17, H * 0.2, 150);
    logo(W / 2, SAFE.top + ls * 0.75 + 16 * u, ls);
    const bw = Math.min(W * 0.62, 300 * u), bh = 58 * u, gap = 12 * u;
    const items = [["play", "PLAY", () => startLevel(nextLevelId()), "green"], ["levels", "LEVELS", () => setScreen("levels"), "orange"], ["settings", "SETTINGS", () => {
      settingsReturn = "title";
      setScreen("settings");
    }, "blue"], ["howto", "HOW TO PLAY", () => setScreen("howto"), "blue"], ["credits", "CREDITS", () => setScreen("credits"), "blue"]];
    if (portrait) {
      let y = H - SAFE.bottom - 60 * u - items.length * (bh + gap);
      for (const [id, l, on, st] of items) {
        button(id, (W - bw) / 2, y, bw, bh, l, on, { style: st });
        y += bh + gap;
      }
    } else {
      const colX = W - bw - 40 * u - SAFE.right;
      let y = H * 0.36;
      const h2 = Math.min(bh, (H - y - 60 * u) / items.length - gap);
      for (const [id, l, on, st] of items) {
        button(id, colX, y, bw, h2, l, on, { style: st });
        y += h2 + gap;
      }
    }
    if (document.fullscreenEnabled && !runHost()) button("fs", W - 62 * u - SAFE.right, 12 * u + SAFE.top, 50 * u, 50 * u, "", toggleFs, { style: "dark", icon: iconFull, noFocus: true });
    text("Made by Retrogamingdad", W / 2, H - SAFE.bottom - 22 * u, 18 * u, "#ffe08a");
    text("v" + VERSION, W - 12 * u - SAFE.right, H - SAFE.bottom - 22 * u, 13 * u, "rgba(255,255,255,.8)", "right", { lw: 3 });
    const ts = totalStars();
    if (ts) {
      starShape(20 * u + 12 * u, H - SAFE.bottom - 22 * u, 11 * u, true);
      text(ts + "/45", 48 * u, H - SAFE.bottom - 22 * u, 16 * u, "#fff", "left");
    }
  }
  function toggleFs() {
    try {
      if (document.fullscreenElement) document.exitFullscreen();
      else document.documentElement.requestFullscreen({ navigationUI: "hide" }).catch(() => {
      });
    } catch (_) {
    }
  }
  function drawLevels() {
    const u = U();
    menuBg(0.35);
    backBtn();
    text("1. " + AREA1.name.toUpperCase(), W / 2, 40 * u + SAFE.top, 28 * u, "#ffe08a", "center", { max: W - 260 * u });
    starShape(W / 2 - 34 * u, 76 * u + SAFE.top, 12 * u, true);
    text(totalStars() + " / " + LEVELS.length * 3, W / 2 + 14 * u, 76 * u + SAFE.top, 18 * u, "#fff");
    acornIcon(W - 110 * u - SAFE.right, 40 * u + SAFE.top, 26 * u);
    text(String(SAVE.acorns), W - 88 * u - SAFE.right, 40 * u + SAFE.top, 20 * u, "#fff", "left");
    const cols = W > H ? 5 : 3, rows = Math.ceil(LEVELS.length / cols);
    const top = 108 * u + SAFE.top, bot = H - 40 * u - SAFE.bottom, left = 30 * u + SAFE.left, right = W - 30 * u - SAFE.right;
    const cw = (right - left) / cols, ch = (bot - top) / rows, r = Math.min(cw, ch) * 0.3;
    const pos = (i) => {
      const row = Math.floor(i / cols);
      let col = i % cols;
      if (row % 2) col = cols - 1 - col;
      return { x: left + cw * (col + 0.5), y: top + ch * (row + 0.42) };
    };
    g.save();
    g.lineCap = "round";
    g.lineJoin = "round";
    g.beginPath();
    for (let i = 0; i < LEVELS.length; i++) {
      const p = pos(i);
      i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y);
    }
    g.strokeStyle = "rgba(60,35,15,.75)";
    g.lineWidth = r * 0.55;
    g.stroke();
    g.setLineDash([r * 0.25, r * 0.3]);
    g.strokeStyle = "rgba(255,225,170,.6)";
    g.lineWidth = r * 0.12;
    g.stroke();
    g.restore();
    LEVELS.forEach((lv, i) => {
      const p = pos(i), open = unlocked(lv.id), st = SAVE.stars[lv.id] || 0;
      const b = button("lv" + lv.id, p.x - r, p.y - r, r * 2, r * 2, open ? String(lv.id) : "", () => {
        if (open) startLevel(lv.id);
      }, { style: open ? lv.id === 15 ? "purple" : st ? "green" : "orange" : "grey", round: true, size: r * 0.85, disabled: !open });
      if (!open) {
        g.fillStyle = "rgba(60,60,60,.9)";
        rr(g, p.x - r * 0.28, p.y - r * 0.12, r * 0.56, r * 0.45, 4);
        g.fill();
        g.strokeStyle = "rgba(60,60,60,.9)";
        g.lineWidth = r * 0.1;
        g.beginPath();
        g.arc(p.x, p.y - r * 0.14, r * 0.18, Math.PI, 0);
        g.stroke();
        text(String(lv.id), p.x, p.y + r * 0.55, r * 0.3, "#eee", "center", { lw: 2 });
      }
      for (let s = 0; s < 3; s++) starShape(p.x + (s - 1) * r * 0.62, p.y + r * 1.2 - (s === 1 ? r * 0.12 : 0), r * 0.3, s < st);
      if (lv.id === 15) text("BOSS", p.x, p.y - r * 1.2, r * 0.36, "#ffd0ff");
    });
    text("Made by Retrogamingdad", W / 2, H - 16 * u - SAFE.bottom, 13 * u, "rgba(255,224,138,.85)", "center", { lw: 3 });
  }
  function throwsRow(list, cx, y, s) {
    const gap = s * 1.15, x0 = cx - (list.length - 1) * gap / 2;
    list.forEach((k, i) => projIcon(k, x0 + i * gap, y, s * (i === 0 ? 1.1 : 0.9)));
  }
  function drawIntro() {
    drawScene();
    const u = U();
    const lv = G2.level;
    g.fillStyle = "rgba(0,0,0,.35)";
    g.fillRect(0, 0, W, H);
    const pw = Math.min(W - 30 * u, 470 * u), ph = Math.min(H - 40 * u, 370 * u), px = (W - pw) / 2, py = (H - ph) / 2 + 12 * u;
    panel(px, py, pw, ph, "LEVEL " + lv.id);
    const sp = Math.min(1, (ph - 100 * u) / (270 * u));
    let y = py + 50 * u;
    text(lv.name, W / 2, y, 30 * u, "#ffe08a", "center", { max: pw - 30 * u });
    y += 38 * u * sp;
    const cages = lv.items.filter((i) => i.t === "cage").length, poachers = lv.items.filter((i) => i.t === "poacher").length;
    text("Scare off " + poachers + " poacher" + (poachers > 1 ? "s" : "") + (cages ? " + free the animal" + (cages > 1 ? "s" : "") : ""), W / 2, y, 18 * u, "#fff", "center", { max: pw - 30 * u, w: 700 });
    y += 40 * u * sp;
    throwsRow(lv.throws, W / 2, y, 30 * u);
    y += 42 * u * sp;
    const par = PAR[lv.id] || 2, best = SAVE.stars[lv.id] || 0;
    const ptxt = "in " + par + " throw" + (par > 1 ? "s" : "") + " or fewer";
    g.font = `700 ${16 * u}px ${FONT}`;
    const tw = g.measureText(ptxt).width, gw = 3 * 24 * u + 10 * u + tw, gx = W / 2 - gw / 2;
    for (let s = 0; s < 3; s++) starShape(gx + 11 * u + s * 24 * u, y, 11 * u, true);
    text(ptxt, gx + 3 * 24 * u + 10 * u, y, 16 * u, "#fff", "left", { w: 700 });
    y += 30 * u * sp;
    text("Best", W / 2 - 46 * u, y, 15 * u, "#cfe", "right", { w: 700 });
    for (let s = 0; s < 3; s++) starShape(W / 2 - 26 * u + s * 24 * u, y, 10 * u, s < best);
    y += 30 * u * sp;
    if (lv.hint) {
      wrap(lv.hint, W / 2, y, pw - 40 * u, 14.5 * u, "#d8ffd0", "center");
    }
    const bh = 54 * u, by = py + ph - bh - 18 * u;
    button("go", px + 20 * u, by, pw * 0.42, bh, "PLAY", () => beginPlay(), { style: "green" });
    button("guide", px + pw * 0.5, by, pw * 0.5 - 20 * u, bh, G2.aimGuide ? "GUIDE ON" : "AIM GUIDE", async () => {
      if (G2.aimGuide) return;
      if (await rewarded("aim_guide", "Aim Guide")) {
        G2.aimGuide = true;
      }
    }, { style: "purple", disabled: G2.aimGuide, badge: G2.aimGuide ? null : adBadge() });
    button("map", px + pw - 50 * u, py + 8 * u, 40 * u, 40 * u, "X", () => setScreen("levels"), { style: "dark", size: 18 * u });
  }
  function drawHUD() {
    const u = U(), sim = G2.sim, lv = G2.level;
    const s = 50 * u, x = 12 * u + SAFE.left, y = 12 * u + SAFE.top;
    button("pause", x, y, s, s, "", openPause, { style: "dark", icon: iconPause, noFocus: true });
    button("restart", x + s + 10 * u, y, s, s, "", restartLevel, { style: "dark", icon: iconRestart, noFocus: true });
    if (!fitsAll() && sim.phase === "aim") button("look", x + (s + 10 * u) * 2, y, s, s, "", () => {
      G2.look = !G2.look;
    }, { style: G2.look ? "blue" : "dark", icon: iconEye, noFocus: true });
    text(String(sim.score).replace(/\B(?=(\d{3})+(?!\d))/g, ","), W / 2, y + 18 * u, 28 * u, "#fff");
    text(lv.id + ". " + lv.name, W / 2, y + 46 * u, 14 * u, "#ffe08a", "center", { lw: 3 });
    const q = sim.queue, isz = 30 * u;
    let qx = W - SAFE.right - 24 * u;
    for (let i = q.length - 1; i >= 0; i--) {
      const sz = i === 0 && sim.phase === "aim" ? isz * 1.2 : isz * 0.85;
      projIcon(q[i], qx - sz / 2, y + 26 * u, sz);
      qx -= sz + 8 * u;
    }
    if (!q.length && sim.phase !== "flight") text("no throws left", W - SAFE.right - 16 * u, y + 26 * u, 14 * u, "#fbb", "right", { lw: 3 });
    text("Poachers: " + sim.targetsLeft, W - SAFE.right - 16 * u, y + 62 * u, 14 * u, "#fff", "right", { lw: 3, w: 700 });
    if (G2.t < G2.hintUntil && sim.throwsUsed === 0 && sim.phase === "aim") {
      const msg = G2.aim.src === "key" ? "Arrows/A,D aim - W,S power - Space throws" : G2.aim.src === "pad" ? "Stick aims - RT power - A throws" : "Drag back anywhere, then let go to throw!";
      const a = clamp(G2.hintUntil - G2.t, 0, 1);
      g.globalAlpha = a;
      text(msg, W / 2, H - SAFE.bottom - 36 * u, 18 * u, "#fff", "center", { max: W - 30 * u });
      g.globalAlpha = 1;
    }
    if (sim.phase === "flight" && sim.proj && !sim.specialUsed && PROJ[sim.proj.plugin.proj].special && (sim.firstImpact < 0 || sim.proj.plugin.proj === "cone")) {
      const k = sim.proj.plugin.proj, label = { log: "TAP to split!", cone: "TAP to blast!", acorn: "TAP to boost!" }[k];
      text(label, W / 2, H - SAFE.bottom - 36 * u, 22 * u, "#ffe14a");
    }
  }
  function drawPause() {
    drawScene();
    drawHUDStatic();
    const u = U();
    g.fillStyle = "rgba(0,0,0,.5)";
    g.fillRect(0, 0, W, H);
    const pw = Math.min(W - 30 * u, 360 * u), bh = 54 * u, gap = 12 * u, items = [["resume", "RESUME", () => setScreen("play"), "green"], ["restart2", "RESTART", restartLevel, "orange"], ["set", "SETTINGS", () => {
      settingsReturn = "pause";
      setScreen("settings");
    }, "blue"], ["map2", "LEVEL MAP", () => setScreen("levels"), "blue"]];
    const ph = items.length * (bh + gap) + 60 * u, px = (W - pw) / 2, py = (H - ph) / 2;
    panel(px, py, pw, ph, "PAUSED");
    let y = py + 40 * u;
    for (const [id, l, on, st] of items) {
      button(id, px + 24 * u, y, pw - 48 * u, bh, l, on, { style: st });
      y += bh + gap;
    }
    if (document.fullscreenEnabled && !runHost()) button("fs", W - 62 * u - SAFE.right, 12 * u + SAFE.top, 50 * u, 50 * u, "", toggleFs, { style: "dark", icon: iconFull, noFocus: true });
  }
  function drawHUDStatic() {
    const saved = G2.btns;
    drawHUD();
    G2.btns = [];
  }
  function drawResult() {
    drawScene();
    const u = U(), R = G2.result, lv = G2.level;
    const t = G2.t - R.t0;
    g.fillStyle = `rgba(0,0,0,${Math.min(0.45, t * 1.5)})`;
    g.fillRect(0, 0, W, H);
    const pw = Math.min(W - 30 * u, 460 * u), ph = Math.min(H - 40 * u, 420 * u), px = (W - pw) / 2, py = (H - ph) / 2 + 10 * u + (1 - ease(t * 3)) * 40 * u;
    panel(px, py, pw, ph, R.won ? "CAMP CLEARED!" : "THEY GOT AWAY!");
    let y = py + 56 * u;
    text(lv.id + ". " + lv.name, W / 2, y, 18 * u, "#ffe08a", "center", { w: 700 });
    y += 54 * u;
    for (let s = 0; s < 3; s++) {
      const st = 0.35 + s * 0.35, k = clamp((t - st) / 0.25, 0, 1), on = R.won && s < R.stars;
      const sz = (s === 1 ? 40 : 32) * u * (on ? k < 1 ? 0.4 + ease(k) * 0.8 : 1 + Math.max(0, 0.2 - (t - st - 0.25)) : 1);
      starShape(W / 2 + (s - 1) * 82 * u, y - (s === 1 ? 10 * u : 0), sz, on && k > 0);
      if (on && !R["snd" + s] && t > st) {
        R["snd" + s] = 1;
        star(s);
      }
    }
    y += 58 * u;
    if (R.won) {
      const sc = Math.floor(R.score * clamp((t - 0.3) / 1, 0, 1));
      text(String(sc).replace(/\B(?=(\d{3})+(?!\d))/g, ","), W / 2, y, 34 * u, "#fff");
      y += 34 * u;
      text(R.newBest ? "NEW BEST!" : "Best " + (SAVE.best[lv.id] || 0), W / 2, y, 15 * u, R.newBest ? "#9dff8a" : "#cde", "center", { w: 700, lw: 3 });
      y += 30 * u;
      acornIcon(W / 2 - 40 * u, y, 26 * u);
      text("+" + R.acorns + (R.doubled ? " (x2)" : ""), W / 2 - 18 * u, y, 22 * u, "#ffe08a", "left");
    } else {
      text(G2.sim.targetsLeft + " poacher" + (G2.sim.targetsLeft > 1 ? "s" : "") + " still here", W / 2, y - 10 * u, 20 * u, "#fff", "center", { w: 700 });
      y += 24 * u;
      text("Try hitting the tower low, or lob over walls.", W / 2, y, 15 * u, "#d8ffd0", "center", { w: 700, max: pw - 30 * u, lw: 3 });
    }
    const bh = 52 * u, by = py + ph - bh - 18 * u, bw3 = (pw - 40 * u - 20 * u) / 3;
    if (R.won) {
      const hasNext = lv.id < LEVELS.length;
      button("next", px + 20 * u + (bw3 + 10 * u) * 2, by, bw3, bh, hasNext ? "NEXT" : "DONE", () => leaveResult(() => hasNext ? startLevel(lv.id + 1) : setScreen("levels")), { style: "green" });
      button("replay", px + 20 * u + bw3 + 10 * u, by, bw3, bh, "REPLAY", () => leaveResult(() => startLevel(lv.id)), { style: "orange" });
      button("map", px + 20 * u, by, bw3, bh, "MAP", () => leaveResult(() => setScreen("levels")), { style: "blue" });
      if (!R.doubled && R.acorns > 0) button("double", px + pw * 0.18, by - bh - 12 * u, pw * 0.64, bh, "DOUBLE ACORNS", async () => {
        if (R.doubled) return;
        if (await rewarded("double_acorns", "Double Acorns")) {
          R.doubled = true;
          SAVE.acorns += R.acorns;
          R.acorns *= 2;
          persist();
        }
      }, { style: "purple", badge: adBadge() });
    } else {
      button("retry", px + pw / 2 + 5 * u, by, pw / 2 - 25 * u, bh, "TRY AGAIN", () => startLevel(lv.id, true), { style: "green" });
      button("map", px + 20 * u, by, pw / 2 - 25 * u, bh, "MAP", () => setScreen("levels"), { style: "blue" });
      if (!G2.extraUsed) button("extra", px + pw * 0.18, by - bh - 12 * u, pw * 0.64, bh, "EXTRA THROW", async () => {
        if (G2.extraUsed) return;
        if (await rewarded("extra_throw", "Extra Throw")) {
          G2.extraUsed = true;
          G2.sim.addExtraThrow("boulder");
          G2.lostT = -1;
          G2.result = null;
          setScreen("play");
        }
      }, { style: "purple", badge: adBadge() });
    }
  }
  function toggleRow(id, label, val, on, x, y, w, h) {
    button(id, x, y, w, h, label + ": " + (val ? "ON" : "OFF"), on, { style: val ? "green" : "grey" });
  }
  function drawSettings() {
    const u = U();
    if (settingsReturn === "pause" && G2.sim) {
      drawScene();
      g.fillStyle = "rgba(0,0,0,.55)";
      g.fillRect(0, 0, W, H);
    } else menuBg();
    backBtn();
    const pw = Math.min(W - 30 * u, 400 * u), bh = 50 * u, gap = 10 * u, rows = 7, ph = rows * (bh + gap) + 56 * u, px = (W - pw) / 2, py = Math.max(80 * u, (H - ph) / 2 + 20 * u);
    panel(px, py, pw, ph, "SETTINGS");
    const S2 = SAVE.settings;
    let y = py + 40 * u;
    const x = px + 24 * u, w = pw - 48 * u;
    toggleRow("music", "MUSIC", S2.music, () => {
      S2.music = !S2.music;
      setMusic(S2.music);
      persist();
    }, x, y, w, bh);
    y += bh + gap;
    toggleRow("sfx", "SOUNDS", S2.sfx, () => {
      S2.sfx = !S2.sfx;
      setSfx(S2.sfx);
      persist();
    }, x, y, w, bh);
    y += bh + gap;
    toggleRow("vib", "VIBRATION", S2.vib, () => {
      S2.vib = !S2.vib;
      persist();
    }, x, y, w, bh);
    y += bh + gap;
    toggleRow("shake", "SCREEN SHAKE", S2.shake, () => {
      S2.shake = !S2.shake;
      persist();
    }, x, y, w, bh);
    y += bh + gap;
    button("controls", x, y, w, bh, "CONTROLS / KEYS", () => setScreen("controls"), { style: "blue" });
    y += bh + gap;
    button("erase", x, y, w, bh, "ERASE SAVE", () => setScreen("confirm"), { style: "orange" });
    y += bh + gap;
    text(STORE.mode === "cloud" ? "Progress saves to your RUN account" : STORE.mode === "cloud-offline" ? "Cloud save offline - retrying" : "Progress saves on this device", W / 2, y + 12 * u, 13 * u, "#cde", "center", { w: 700, lw: 3 });
  }
  var ACTIONS = [["aimUp", "Aim up"], ["aimDown", "Aim down"], ["powerUp", "More power"], ["powerDown", "Less power"], ["throw", "Throw"], ["special", "Special move"], ["restart", "Restart"], ["pause", "Pause"]];
  function drawControls() {
    const u = U();
    menuBg(0.55);
    backBtn();
    const pw = Math.min(W - 24 * u, 520 * u), rh = Math.min(40 * u, (H - 230 * u) / ACTIONS.length - 6 * u), gap = 6 * u, ph = ACTIONS.length * (rh + gap) + 150 * u, px = (W - pw) / 2, py = Math.max(76 * u, (H - ph) / 2 + 16 * u);
    panel(px, py, pw, ph, "CONTROLS");
    let y = py + 36 * u;
    for (const [act, label] of ACTIONS) {
      text(label, px + 24 * u, y + rh / 2, 16 * u, "#fff", "left", { w: 700, lw: 3 });
      const k = SAVE.keys[act];
      const waiting = G2.rebind === act;
      button("k_" + act, px + pw * 0.45, y, pw * 0.55 - 24 * u, rh, waiting ? "PRESS A KEY..." : keyName(k[0]) + (k[1] ? "  /  " + keyName(k[1]) : ""), () => {
        G2.rebind = act;
      }, { style: waiting ? "purple" : "dark", size: 15 * u });
      y += rh + gap;
    }
    button("kreset", px + 24 * u, y + 4 * u, pw - 48 * u, 42 * u, "RESET TO DEFAULTS", () => {
      SAVE.keys = JSON.parse(JSON.stringify(DEFAULT_KEYS));
      persist();
    }, { style: "orange", size: 17 * u });
    y += 60 * u;
    text("Click a key to change it (Esc cancels).", W / 2, y, 13 * u, "#cde", "center", { w: 700, lw: 3, max: pw - 30 * u });
    y += 20 * u;
    text("Controller: stick/D-pad aim, RT or D-pad up/down power, A throw,", W / 2, y, 12.5 * u, "#cde", "center", { w: 700, lw: 3, max: pw - 30 * u });
    y += 17 * u;
    text("X special, Y restart, Start pause, B back. Mouse/touch: drag and release.", W / 2, y, 12.5 * u, "#cde", "center", { w: 700, lw: 3, max: pw - 30 * u });
  }
  function drawConfirm() {
    const u = U();
    menuBg(0.6);
    const pw = Math.min(W - 30 * u, 400 * u), ph = 210 * u, px = (W - pw) / 2, py = (H - ph) / 2;
    panel(px, py, pw, ph, "ERASE SAVE?");
    text("This removes all stars, scores and acorns.", W / 2, py + 70 * u, 16 * u, "#fff", "center", { w: 700, max: pw - 30 * u });
    text("Settings and keys are kept.", W / 2, py + 96 * u, 14 * u, "#cde", "center", { w: 700, lw: 3 });
    const bh = 52 * u;
    button("no", px + 20 * u, py + ph - bh - 20 * u, pw / 2 - 30 * u, bh, "KEEP", () => setScreen("settings"), { style: "green" });
    button("yes", px + pw / 2 + 10 * u, py + ph - bh - 20 * u, pw / 2 - 30 * u, bh, "ERASE", () => {
      eraseSave();
      setScreen("settings");
    }, { style: "orange" });
  }
  function drawHowTo() {
    const u = U();
    menuBg(0.55);
    backBtn();
    const pw = Math.min(W - 24 * u, 560 * u), ph = Math.min(H - 90 * u, 520 * u), px = (W - pw) / 2, py = Math.max(76 * u, (H - ph) / 2 + 20 * u);
    panel(px, py, pw, ph, "HOW TO PLAY");
    const fs = clamp(Math.min(16 * u, ph / 27), 9, 22), mw = pw - 44 * u;
    let y = py + 44 * u;
    y = wrap("Poachers have set up camp in Bigfoot's forest. Knock them out!", px + 22 * u, y, mw, fs, "#ffe08a", "left");
    y = wrap("Drag back anywhere and let go to throw - a longer drag throws harder. Knock poachers off their perch or hit them hard to scare them away. Fewer throws = more stars; unused throws give bonus points.", px + 22 * u, y + fs * 0.3, mw, fs, "#fff", "left");
    y += fs * 0.6;
    const rows = [["boulder", "Boulder: heavy and strong. Great on stone."], ["log", "Log: tap in flight to split into 3. Great on wood."], ["cone", "Pine Cone Bomb: tap to burst, or it bursts after landing."], ["acorn", "Giant Acorn: tap to rocket straight ahead."]];
    for (const [k, t] of rows) {
      projIcon(k, px + 38 * u, y + fs * 0.4, fs * 1.9);
      const y2 = wrap(t, px + 66 * u, y + fs * 0.4, pw - 88 * u, fs, "#fff", "left");
      y = Math.max(y2, y + fs * 2.2);
    }
    y += fs * 0.3;
    wrap("Keyboard: A/D or arrows aim, W/S power, Space throws, E special, R restart, Esc pause. Change keys in Settings > Controls. Controllers work too.", px + 22 * u, y, mw, fs * 0.92, "#cde", "left");
  }
  function drawCredits() {
    const u = U();
    menuBg(0.55);
    backBtn();
    const pw = Math.min(W - 24 * u, 520 * u), ph = Math.min(H - 90 * u, 420 * u), px = (W - pw) / 2, py = Math.max(76 * u, (H - ph) / 2 + 20 * u);
    panel(px, py, pw, ph, "CREDITS");
    let y = py + 56 * u;
    const fs = Math.min(15 * u, ph / 22);
    text("Made by Retrogamingdad", W / 2, y, 26 * u, "#ffe08a");
    y += 40 * u;
    for (const [a, b] of [["Game design", "Arthur McConnell (Retro Gaming Dad)"], ["Physics", "Matter.js by Liam Brummitt (MIT License)"], ["Art", "Painted art made for Retro Gaming Dad + canvas effects"], ["Sound", "All effects synthesized in the game (WebAudio)"], ["Music", "Placeholder loop - AudioHero track coming"], ["Version", "v" + VERSION + (ITCH ? " (web)" : "")]]) {
      text(a, W / 2, y, fs * 0.9, "#9fd8a0", "center", { w: 700, lw: 3 });
      y += fs * 1.2;
      text(b, W / 2, y, fs, "#fff", "center", { w: 700, lw: 3, max: pw - 30 * u });
      y += fs * 1.75;
    }
  }
  function drawAdOverlay() {
    if (!G2.ad) return;
    const u = U();
    g.fillStyle = "rgba(0,0,0,.82)";
    g.fillRect(0, 0, W, H);
    text(G2.ad.label, W / 2, H / 2 - 20 * u, 20 * u, "#fff", "center", { max: W - 30 * u });
    const k = 1 - (G2.ad.until - G2.t) / 1.6;
    g.fillStyle = "#ffc04a";
    g.fillRect(W / 2 - 100 * u, H / 2 + 14 * u, 200 * u * clamp(k, 0, 1), 8 * u);
  }
  function drawLoading() {
    g.fillStyle = "#1d3a24";
    g.fillRect(0, 0, W, H);
    const u = U();
    logo(W / 2, H * 0.42, Math.min(W * 0.17, 120));
    text("Loading...", W / 2, H * 0.62, 20 * u, "#fff");
    text("Made by Retrogamingdad", W / 2, H - 30 * u, 15 * u, "#ffe08a");
  }
  function render() {
    G2.btns = [];
    screenT();
    switch (G2.screen) {
      case "loading":
        drawLoading();
        break;
      case "title":
        drawTitle();
        break;
      case "levels":
        drawLevels();
        break;
      case "intro":
        drawIntro();
        break;
      case "play":
        drawScene();
        drawHUD();
        break;
      case "pause":
        drawPause();
        break;
      case "result":
        drawResult();
        break;
      case "settings":
        drawSettings();
        break;
      case "controls":
        drawControls();
        break;
      case "confirm":
        drawConfirm();
        break;
      case "howto":
        drawHowTo();
        break;
      case "credits":
        drawCredits();
        break;
    }
    if (G2.msg) {
      const u = U();
      text(G2.msg.text, W / 2, H - 80 * u, 17 * u, "#fff", "center", { max: W - 30 * u });
    }
    drawAdOverlay();
  }
  cv.addEventListener("pointerdown", () => {
    G2.lastInput = "pointer";
  }, true);
  addEventListener("keydown", () => {
    G2.lastInput = "key";
  }, true);
  var last = performance.now();
  function frame2(ts) {
    const dt = Math.min(0.05, Math.max(0, (ts - last) / 1e3));
    last = ts;
    try {
      update(dt);
      render();
    } catch (e) {
      console.error(e);
    }
    requestAnimationFrame(frame2);
  }
  async function boot() {
    requestAnimationFrame(frame2);
    try {
      await Promise.race([window.BBReady || Promise.resolve(), new Promise((r) => setTimeout(r, 8e3))]);
    } catch (_) {
    }
    await Promise.all([loadImages(""), loadSave()]);
    setMusic(SAVE.settings.music);
    setSfx(SAVE.settings.sfx);
    buildLayers();
    setScreen("title");
    track("boot", { v: VERSION, target: ITCH ? "itch" : "run" });
    const lv = Number(QS.get("level"));
    if (lv >= 1 && lv <= LEVELS.length) startLevel(lv, QS.get("play") === "1");
  }
  window.__BB = {
    G: G2,
    LEVELS,
    version: VERSION,
    start: (id, play) => startLevel(id, play),
    shoot(angle, power, specialAt) {
      G2.aim.angle = angle;
      G2.aim.power = power;
      G2.aim.src = "key";
      G2.pendingSpecial = specialAt == null ? null : specialAt;
      return doThrow();
    },
    turbo(n) {
      G2.turbo = n;
    },
    screen: () => G2.screen,
    state: () => ({ screen: G2.screen, phase: G2.sim && G2.sim.phase, left: G2.sim && G2.sim.targetsLeft, used: G2.sim && G2.sim.throwsUsed, score: G2.sim && G2.sim.score, result: G2.result, save: SAVE, store: STORE.mode }),
    click(id) {
      const b = G2.btns.find((x) => x.id === id);
      if (!b) return false;
      b.on && b.on();
      return true;
    },
    buttons: () => G2.btns.map((b) => ({ id: b.id, x: b.x, y: b.y, w: b.w, h: b.h, disabled: b.disabled }))
  };
  boot();
})();
