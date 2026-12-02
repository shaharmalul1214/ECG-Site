/* Tiny hash router: #/section/id?x=1  (hash routing works from file://). Global: Router */
(function () {
  'use strict';
  const routes = [];
  const Router = (window.Router = {});

  // pattern like '/conditions/:id'
  Router.on = function (pattern, handler) {
    const keys = [];
    const re = new RegExp('^' + pattern.replace(/\/:([a-zA-Z]+)/g, function (_, k) { keys.push(k); return '/([^/]+)'; }) + '/?$');
    routes.push({ re, keys, handler, pattern });
  };

  Router.parse = function () {
    const h = decodeURIComponent((location.hash || '#/').slice(1)) || '/';
    const qi = h.indexOf('?');
    const path = qi >= 0 ? h.slice(0, qi) : h;
    const query = {};
    if (qi >= 0) h.slice(qi + 1).split('&').forEach(function (kv) {
      const i = kv.indexOf('=');
      if (i > 0) query[kv.slice(0, i)] = kv.slice(i + 1); else if (kv) query[kv] = '';
    });
    return { path, query };
  };

  Router.go = function (path) { location.hash = '#' + path; };

  Router.resolve = function () {
    const r = Router.parse();
    for (const rt of routes) {
      const m = r.path.match(rt.re);
      if (m) {
        const params = {};
        rt.keys.forEach((k, i) => (params[k] = m[i + 1]));
        Router.current = { pattern: rt.pattern, path: r.path, params, query: r.query };
        return rt.handler(params, r.query);
      }
    }
    Router.current = { pattern: '*', path: r.path, params: {}, query: r.query };
    if (Router.notFound) Router.notFound(r.path);
  };

  Router.start = function () {
    window.addEventListener('hashchange', Router.resolve);
    Router.resolve();
  };
})();
