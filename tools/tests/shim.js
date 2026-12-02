// Minimal browser shim so site scripts can load in macOS `jsc`.
var window = this;
var console = { log: function () { print(Array.prototype.join.call(arguments, ' ')); } };
var document = { createElement: function () { throw new Error('no DOM in tests'); } };
var localStorage = (function () { var m = {}; return { getItem: function (k) { return k in m ? m[k] : null; }, setItem: function (k, v) { m[k] = String(v); }, removeItem: function (k) { delete m[k]; } }; })();
