import "../external/defaults.js";
import http from "http";
import * as fs from "fs";
import * as nodePath from "path";
import { fileURLToPath } from "url";
const _slimSpec0 = __type_spec__(__type_ref__("int")),
  _slimSpec1 = __type_spec__(__type_ref__("string")),
  _slimSpec2 = __type_spec__(__type_ref__("object")),
  _slimSpec3 = __type_spec__(__type_ref__("function")),
  _slimSpec4 = __type_spec__(__type_ref__("string[]")),
  _slimSpec5 = __type_spec__(__type_ref__("array")),
  _slimSpec6 = __type_spec__(__type_ref__("object[]")),
  _slimSpec7 = __type_spec__(__type_ref__("bool"));
import process from 'node:process';
export let ServerInstance;
export let RedirectRoute;
export let StaticRoute;
export let SlimServerConf;
let Server;
export { Server };
try {
  ServerInstance = __type_def__("ServerInstance", __type_spec__(__type_ref__("Server", () => Server)), {
    "type": "one-line-expr"
  });
  RedirectRoute = __def_struct__("RedirectRoute", {
    "from": "string",
    "to": "string"
  }, {
    "from": __type_spec__(__type_ref__("string")),
    "to": __type_spec__(__type_ref__("string"))
  }, {});
  StaticRoute = __def_struct__("StaticRoute", {
    "from": "string",
    "to": "string"
  }, {
    "from": __type_spec__(__type_ref__("string")),
    "to": __type_spec__(__type_ref__("string"))
  }, {});
  SlimServerConf = __def_struct__("SlimServerConf", {
    "port": "int",
    "dev": "bool",
    "redirects": "object[]",
    "statics": "object[]",
    "bodyLimit": "int"
  }, {
    "port": __type_spec__(__type_ref__("int")),
    "dev": __type_spec__(__type_ref__("bool")),
    "redirects": __type_spec__(__type_ref__("object[]")),
    "statics": __type_spec__(__type_ref__("object[]")),
    "bodyLimit": __type_spec__(__type_ref__("int"))
  }, {
    "port": () => 3000,
    "dev": () => false,
    "redirects": () => [{}],
    "statics": () => [{}],
    "bodyLimit": () => 1048576
  });
  Server = class Server {
    constructor(port = 3000) {
      Number.isSafeInteger(port) || __typed_parameter__(port, _slimSpec0, null, "port", false, "function \"constructor\": argument<0> \"port\" expected int, got ");
      this.port = port;
      this.routes = [];
      this.apiRoutes = {};
      this.clients = [];
      this.staticDirs = [];
      this.dev = false;
      this.clientPrefix = "/@slim";
      this.clientManifest = ".slim-clients.json";
      this.manifestCache = null;
      this.hydratedRoots = new Set();
      this.bodyLimit = 1048576;
      this.distDir = null;
      this.httpServer = null;
      this.shutdownInstalled = false;
      this.#loadConfig();
    }
    #readConfigFile(file) {
      typeof file === "string" || __typed_parameter__(file, _slimSpec1, null, "file", false, "function \"#readConfigFile\": argument<0> \"file\" expected string, got ");
      let text = null;
      try {
        text = fs.readFileSync(file, "utf8");
      } catch (e) {
        if (e && e.code == "ENOENT") return null;
        throw new Error(`[SlimServer] Can't read ${file}: ${e && e.message ? e.message : e}`);
      }
      if (text.charCodeAt(0) == 0xFEFF) text = text.slice(1);
      try {
        return JSON.parse(text);
      } catch (e) {
        throw new Error(`[SlimServer] ${file} is not valid JSON: ${e && e.message ? e.message : e}`);
      }
    }
    #loadConfig() {
      let configDir = process.cwd();
      let distName = "slim-dist";
      const slimConf = this.#readConfigFile(nodePath.join(process.cwd(), "slimconfig.json"));
      if (slimConf && typeof slimConf == "object") {
        if (typeof slimConf.main == "string" && slimConf.main.trim()) configDir = nodePath.dirname(nodePath.resolve(slimConf.main));
        const names = slimConf.names && typeof slimConf.names == "object" ? slimConf.names : {};
        const dist = names.dist ?? slimConf.dist;
        if (typeof dist == "string" && dist.trim()) distName = dist;
      }
      const raw = __typed_variable__(this.#readConfigFile(nodePath.join(configDir, "slimserver.json")) ?? {}, _slimSpec2, null, "raw");
      const conf = SlimServerConf.new(raw);
      this.port = conf.port;
      this.dev = conf.dev || process.env.SLIM_DEV === "1";
      this.bodyLimit = conf.bodyLimit;
      this.redirect(conf.redirects);
      const statics = conf.statics.map(entry => {
        if (__is_empty__(entry)) return entry;
        return {
          from: entry.from,
          to: nodePath.resolve(configDir, entry.to)
        };
      });
      this.static(statics);
      this.#mountClient(distName);
    }
    #mountClient(distName) {
      typeof distName === "string" || __typed_parameter__(distName, _slimSpec1, null, "distName", false, "function \"#mountClient\": argument<0> \"distName\" expected string, got ");
      this.distDir = nodePath.resolve(process.cwd(), distName);
      this.staticDirs.push({
        prefix: this.clientPrefix,
        dir: this.distDir,
        client: true
      });
    }
    #clientManifestData() {
      const file = nodePath.join(this.distDir, this.clientManifest);
      let stamp = "missing";
      try {
        const stat = fs.statSync(file);
        stamp = `${stat.mtimeMs}:${stat.size}`;
      } catch (e) {
        if (!e || e.code != "ENOENT") stamp = `unreadable:${e && e.code ? e.code : e}`;
      }
      if (this.manifestCache && this.manifestCache.stamp == stamp) return this.manifestCache;
      const data = __typed_variable__({
        stamp,
        files: new Set(),
        graph: new Map(),
        allowed: null,
        roots: -1,
        error: null
      }, _slimSpec2, null, "data");
      if (stamp != "missing") {
        try {
          const parsed = this.#readConfigFile(file);
          if (!parsed || typeof parsed != "object" || !Array.isArray(parsed.files)) {
            throw new Error(`[SlimServer] ${file} has no "files" list. Build the project again`);
          }
          data.files = new Set(parsed.files.filter(name => typeof name == "string"));
          if (parsed.graph && typeof parsed.graph == "object") {
            for (const name of Object.keys(parsed.graph)) {
              const deps = parsed.graph[name];
              data.graph.set(name, Array.isArray(deps) ? deps.filter(dep => typeof dep == "string") : []);
            }
          }
        } catch (e) {
          data.error = e;
          error(e && e.message ? e.message : String(e));
        }
      }
      this.manifestCache = data;
      return data;
    }
    #allowedClientFiles() {
      const data = this.#clientManifestData();
      if (data.error) throw data.error;
      if (data.allowed && data.roots == this.hydratedRoots.size) return data.allowed;
      const allowed = new Set(data.files);
      const visited = new Set();
      const pending = [...this.hydratedRoots];
      while (pending.length > 0) {
        const current = pending.pop();
        if (current === undefined || visited.has(current)) continue;
        visited.add(current);
        allowed.add(current);
        for (const dep of data.graph.get(current) ?? []) pending.push(dep);
      }
      data.allowed = allowed;
      data.roots = this.hydratedRoots.size;
      return allowed;
    }
    #safeRel(rel) {
      typeof rel === "string" || __typed_parameter__(rel, _slimSpec1, null, "rel", false, "function \"#safeRel\": argument<0> \"rel\" expected string, got ");
      if (__is_empty__(rel)) return false;
      return !rel.split("/").some(part => part.startsWith(".") || part == "");
    }
    #isClientFile(rel) {
      typeof rel === "string" || __typed_parameter__(rel, _slimSpec1, null, "rel", false, "function \"#isClientFile\": argument<0> \"rel\" expected string, got ");
      if (!this.#safeRel(rel)) return false;
      const parts = rel.split("/");
      if (parts[0] == "external" && parts.length > 1) return true;
      const allowed = this.#allowedClientFiles();
      return allowed.has(rel) || rel.endsWith(".js.map") && allowed.has(rel.slice(0, -4));
    }
    #requireClientFile(rel, what) {
      typeof rel === "string" || __typed_parameter__(rel, _slimSpec1, null, "rel", false, "function \"#requireClientFile\": argument<0> \"rel\" expected string, got ");
      typeof what === "string" || __typed_parameter__(what, _slimSpec1, null, "what", false, "function \"#requireClientFile\": argument<1> \"what\" expected string, got ");
      if (this.#safeRel(rel) && rel.startsWith("external/")) return;
      const data = this.#clientManifestData();
      if (data.error) throw data.error;
      if (!this.#safeRel(rel) || !rel.endsWith(".js") || !data.graph.has(rel) && !data.files.has(rel)) {
        throw new Error(`hydrate: ${what} was not found in the build (${this.clientPrefix}/${rel}). Build the project, or add its .slim source to "clients" in slimconfig.json if nothing imports it`);
      }
      this.hydratedRoots.add(rel);
      data.allowed = null;
    }
    #scriptString(value) {
      return JSON.stringify(String(value)).replace(/</g, "\\u003c");
    }
    #attribute(value) {
      return String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }
    #isExternalUrl(value) {
      typeof value === "string" || __typed_parameter__(value, _slimSpec1, null, "value", false, "function \"#isExternalUrl\": argument<0> \"value\" expected string, got ");
      return /^https?:\/\//i.test(value);
    }
    #hydrateBootstrap(hydrate) {
      if (typeof hydrate === "function") {
        const name = hydrate.name;
        const rel = this.#clientRel(hydrate.__module__);
        if (__is_empty__(name) || __is_empty__(rel)) {
          throw new Error("hydrate: component must be a named export compiled by Slim");
        }
        this.#requireClientFile(rel, `component "${name}" (${rel})`);
        return this.#inlineBootstrap(`${this.clientPrefix}/${rel}`, name);
      }
      if (typeof hydrate !== "string" || __is_empty__(hydrate)) return "";
      if (this.#isExternalUrl(hydrate)) {
        return `<script type="module" src="${this.#attribute(hydrate)}"></script>`;
      }
      if (hydrate.startsWith("/")) {
        if (hydrate.startsWith(this.clientPrefix + "/")) {
          this.#requireClientFile(hydrate.slice(this.clientPrefix.length + 1), `"${hydrate}"`);
        }
        return `<script type="module" src="${this.#attribute(hydrate)}"></script>`;
      }
      if (hydrate.includes(":")) {
        const at = hydrate.lastIndexOf(":");
        const modulePath = hydrate.slice(0, at).replace(/\.js$/, "");
        const name = hydrate.slice(at + 1);
        const rel = `${modulePath}.js`;
        this.#requireClientFile(rel, `"${hydrate}"`);
        return this.#inlineBootstrap(`${this.clientPrefix}/${rel}`, name);
      }
      const rel = hydrate.endsWith(".js") ? hydrate : `${hydrate}.js`;
      this.#requireClientFile(rel, `"${hydrate}"`);
      return `<script type="module" src="${this.#attribute(`${this.clientPrefix}/${rel}`)}"></script>`;
    }
    async #runLoaders(load, props) {
      const loaders = Array.isArray(load) ? load : [load];
      const results = await Promise.all(loaders.map(fn => typeof fn == "function" ? fn(props) : fn));
      const store = {};
      results.forEach((result, i) => {
        if (result == null) return;
        if (typeof result != "object" || Array.isArray(result)) {
          const label = loaders[i] && loaders[i].name ? loaders[i].name : `load[${i}]`;
          warn(`${label} must return a plain object of store keys (JSON data), got ${typeof result} — ignored.`);
          return;
        }
        Object.assign(store, result);
      });
      return store;
    }
    #clientRel(moduleUrl) {
      typeof moduleUrl === "string" || __typed_parameter__(moduleUrl, _slimSpec1, null, "moduleUrl", false, "function \"#clientRel\": argument<0> \"moduleUrl\" expected string, got ");
      if (__is_empty__(moduleUrl) || __is_empty__(this.distDir)) return null;
      const filePath = moduleUrl.startsWith("file:") ? fileURLToPath(moduleUrl) : moduleUrl;
      const rel = nodePath.relative(this.distDir, filePath).split(nodePath.sep).join("/");
      if (__is_empty__(rel) || rel.startsWith("..") || nodePath.isAbsolute(rel)) return null;
      return rel;
    }
    #inlineBootstrap(moduleUrl, name) {
      typeof moduleUrl === "string" || __typed_parameter__(moduleUrl, _slimSpec1, null, "moduleUrl", false, "function \"#inlineBootstrap\": argument<0> \"moduleUrl\" expected string, got ");
      typeof name === "string" || __typed_parameter__(name, _slimSpec1, null, "name", false, "function \"#inlineBootstrap\": argument<1> \"name\" expected string, got ");
      if (!/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(name)) {
        throw new Error(`hydrate: "${name}" is not a valid export name`);
      }
      const runtimeUrl = `${this.clientPrefix}/external/runtime-dom.js`;
      return `<script type="module">` + `import { hydrate } from ${this.#scriptString(runtimeUrl)};` + `import { ${name} } from ${this.#scriptString(moduleUrl)};` + `hydrate(() => ${name}(window.__slimProps), document.getElementById("slim-root"));` + `</script>`;
    }
    page(path, render, options) {
      typeof path === "string" || __typed_parameter__(path, _slimSpec1, null, "path", false, "function \"page\": argument<0> \"path\" expected string, got ");
      __typed_parameter__(render, _slimSpec3, null, "render", false, "function \"page\": argument<1> \"render\" expected function, got ");
      __typed_parameter__(options, _slimSpec2, null, "options", true, "page: argument \"options\" expected object, got ");
      let additionalScript = "";
      let titleScript = "";
      let scriptId = 0;
      const scriptString = value => this.#scriptString(value);
      function renderTag(content) {
        __typed_parameter__(content, _slimSpec4, null, "content", false, "function \"renderTag\": argument<0> \"content\" expected string[], got ");
        const tags = __typed_variable__({
          "css": {
            tag: "link",
            attr: "href",
            additionalAttrs: {
              rel: "stylesheet"
            }
          },
          "js": {
            tag: "script",
            attr: "src"
          }
        }, _slimSpec2, null, "tags");
        content.forEach(c => {
          const assetName = (c.split(/[?#]/)[0] ?? "").split("/").pop() ?? "";
          const ext = assetName.includes(".") ? (assetName.split(".").pop() ?? "").toLowerCase() : "";
          if (ext in tags) {
            const tag = tags[ext].tag;
            const attr = tags[ext].attr;
            const varName = `${tag}_${scriptId++}`;
            let additional = "";
            if ("additionalAttrs" in tags[ext]) {
              const additionalAttrs = tags[ext].additionalAttrs;
              Object.keys(additionalAttrs).forEach(e => {
                additional += `${varName}.${e} = ${scriptString(additionalAttrs[e])};`;
              });
            }
            additionalScript += `
			       		const ${varName} = document.createElement("${tag}");
						${varName}.${attr} = ${scriptString(c)};
						${additional}
			        	document.head.appendChild(${varName});
					`;
          }
        });
      }
      if (options) {
        if ("head" in options) {
          const headLinks = __typed_variable__(options.head, _slimSpec4, null, "headLinks");
          renderTag(headLinks);
        }
        if ("title" in options) {
          const title = __typed_variable__(options.title, _slimSpec1, null, "title");
          titleScript = `document.title = ${scriptString(title)};`;
        }
        if ("icon" in options) {
          const icon = __typed_variable__(options.icon, _slimSpec1, null, "icon");
          additionalScript += `
                    link = document.createElement("link");
                    link.rel = "icon";
                    link.href = ${scriptString(icon)};
                    document.head.appendChild(link);
                `;
        }
        if ("onload" in options) {
          const onload = __typed_variable__(options.onload, _slimSpec3, null, "onload");
          additionalScript += `
                    const __onload = ${String(onload)};__onload({ port: ${this.port}});
                `;
        }
        if ("meta" in options) {
          const metas = __typed_variable__(options.meta, _slimSpec5, null, "metas");
          metas.forEach(m => {
            const id = Math.floor(Math.random() * 9999999);
            additionalScript += `
                        const meta_${id} = document.createElement("meta");

                        ${Object.entries(m).map(([key, value]) => `meta_${id}.setAttribute('${key}', '${value}');`).join("\n")}

                        document.head.appendChild(meta_${id});
                    `;
          });
        }
      }
      const hydrating = options ? "hydrate" in options : false;
      const bootstrap = hydrating ? this.#hydrateBootstrap(options?.hydrate) : "";
      this.get(path, async (req, res, params) => {
        const isDev = this.dev;
        let html = null;
        if (hydrating) {
          const props = {
            dev: isDev,
            params,
            url: req.url
          };
          const initialStore = "load" in options ? await this.#runLoaders(options.load, props) : null;
          const rendered = await renderToStringAsync(() => render(props), {
            store: initialStore,
            title: options?.title,
            url: req.url
          });
          const data = JSON.stringify(props).replace(/</g, "\\u003c");
          html = `<!doctype html>${rendered.head}<div id="slim-root">${rendered.html}</div>` + rendered.script + `<script>window.__slimProps = ${data}</script>` + bootstrap;
        } else {
          html = render({
            dev: isDev,
            params,
            url: req.url
          });
        }
        const eventsScript = __flush_events__();
        if (__kindof__(html) == "promise") {
          html = await html;
        }
        if (__kindof__(html) == "object") {
          res.writeHead(200, {
            "Content-Type": "application/json; charset=utf-8",
            "Cache-Control": "no-store"
          });
          res.end(JSON.stringify(html));
          return;
        }
        html += `<script>`;
        html += additionalScript;
        if (!hydrating) {
          html += titleScript;
        }
        if (isDev) {
          html += `
                    (function () {
                        let connectedBefore = false;

                        const es = new EventSource("/__slim_reload__");

                        es.onopen = () => {
                            if (connectedBefore) {
                                location.reload();
                                return;
                            }
                            connectedBefore = true;
                        };

                        es.addEventListener("css", event => {
                            const name = JSON.parse(event.data);
                            const links = [...document.querySelectorAll('link[rel="stylesheet"]')];
                            const named = links.filter(link => new URL(link.href).pathname.split("/").pop() == name);
                            for (const link of named.length ? named : links) {
                                const url = new URL(link.href);
                                url.searchParams.set("slim-css", String(Date.now()));
                                const next = link.cloneNode();
                                next.href = url.href;
                                next.onload = next.onerror = () => link.remove();
                                link.after(next);
                            }
                        });
                    })();`;
        }
        html += `</script>`;
        if (eventsScript) {
          html += `<script>${eventsScript}</script>`;
        }
        res.writeHead(200, {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "no-store"
        });
        res.end(html);
      });
    }
    get(path, callback) {
      typeof path === "string" || __typed_parameter__(path, _slimSpec1, null, "path", false, "function \"get\": argument<0> \"path\" expected string, got ");
      __typed_parameter__(callback, _slimSpec3, null, "callback", false, "function \"get\": argument<1> \"callback\" expected function, got ");
      const compiled = this.compileRoute(path);
      this.routes.push({
        regex: compiled.regex,
        keys: compiled.keys,
        rest: compiled.rest,
        callback
      });
    }
    escapeRegex(str) {
      typeof str === "string" || __typed_parameter__(str, _slimSpec1, null, "str", false, "function \"escapeRegex\": argument<0> \"str\" expected string, got ");
      const specials = ".^$*+?()[]{}|\\";
      let out = "";
      for (const ch of str) {
        if (specials.includes(ch)) out += "\\";
        out += ch;
      }
      return out;
    }
    compileRoute(route) {
      typeof route === "string" || __typed_parameter__(route, _slimSpec1, null, "route", false, "function \"compileRoute\": argument<0> \"route\" expected string, got ");
      const keys = [];
      let rest = false;
      const pattern = route.split("/").map(segment => {
        if (segment.length > 5 && segment.startsWith("{...") && segment.endsWith("}")) {
          keys.push(segment.slice(4, -1));
          rest = true;
          return "(.*)";
        }
        if (segment.length > 2 && segment.startsWith("{") && segment.endsWith("}")) {
          keys.push(segment.slice(1, -1));
          return "([^/]+)";
        }
        return this.escapeRegex(segment);
      }).join("/");
      return {
        regex: new RegExp("^" + pattern + "$"),
        keys,
        rest
      };
    }
    contentType(file) {
      typeof file === "string" || __typed_parameter__(file, _slimSpec1, null, "file", false, "function \"contentType\": argument<0> \"file\" expected string, got ");
      const types = __typed_variable__({
        html: "text/html",
        css: "text/css",
        js: "text/javascript",
        mjs: "text/javascript",
        json: "application/json",
        map: "application/json",
        svg: "image/svg+xml",
        png: "image/png",
        jpg: "image/jpeg",
        jpeg: "image/jpeg",
        gif: "image/gif",
        webp: "image/webp",
        ico: "image/x-icon",
        woff: "font/woff",
        woff2: "font/woff2",
        ttf: "font/ttf",
        otf: "font/otf",
        txt: "text/plain",
        htm: "text/html",
        xml: "application/xml",
        webmanifest: "application/manifest+json",
        wasm: "application/wasm",
        avif: "image/avif",
        pdf: "application/pdf",
        mp3: "audio/mpeg",
        mp4: "video/mp4",
        webm: "video/webm"
      }, _slimSpec2, null, "types");
      const name = nodePath.basename(file);
      const ext = name.includes(".") ? (name.split(".").pop() ?? "").toLowerCase() : "";
      const mime = types[ext] ?? "application/octet-stream";
      const isText = mime.startsWith("text/") || mime == "application/json" || mime == "image/svg+xml" || mime == "application/xml" || mime == "application/manifest+json";
      return isText ? `${mime}; charset=utf-8` : mime;
    }
    colorStatus(status) {
      Number.isSafeInteger(status) || __typed_parameter__(status, _slimSpec0, null, "status", false, "function \"colorStatus\": argument<0> \"status\" expected int, got ");
      const text = String(status);
      if (!process.stdout.isTTY) return text;
      const esc = String.fromCharCode(27);
      let color = "32";
      if (status >= 500) color = "31";else if (status >= 400) color = "33";else if (status >= 300) color = "36";
      return `${esc}[${color}m${text}${esc}[0m`;
    }
    api(path, handler, options) {
      typeof path === "string" || __typed_parameter__(path, _slimSpec1, null, "path", false, "function \"api\": argument<0> \"path\" expected string, got ");
      __typed_parameter__(handler, _slimSpec3, null, "handler", false, "function \"api\": argument<1> \"handler\" expected function, got ");
      __typed_parameter__(options, _slimSpec2, null, "options", true, "api: argument \"options\" expected object, got ");
      const limit = options && typeof options.limit == "number" && options.limit >= 0 ? options.limit : null;
      this.apiRoutes[path] = {
        handler,
        limit
      };
    }
    redirect(paths) {
      __typed_parameter__(paths, _slimSpec6, null, "paths", false, "function \"redirect\": argument<0> \"paths\" expected object[], got ");
      for (const path of paths) {
        if (__is_empty__(path)) continue;
        RedirectRoute.verify(path);
        const from = path.from;
        const location = path.to.replace(/[^\x21-\x7E]/g, ch => encodeURIComponent(ch));
        this.get(from, (req, res) => {
          res.writeHead(302, {
            "Location": location,
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "no-store"
          });
          res.end(`Redirecting to ${location}`);
        });
      }
    }
    static(paths) {
      __typed_parameter__(paths, _slimSpec6, null, "paths", false, "function \"static\": argument<0> \"paths\" expected object[], got ");
      for (const path of paths) {
        if (__is_empty__(path)) continue;
        StaticRoute.verify(path);
        const from = path.from;
        const to = path.to;
        const root = nodePath.resolve(to);
        if (!fs.existsSync(root)) {
          log(`[SlimServer] Static setup ("${from}" -> "${to}"): directory not found: ${to}`);
        }
        this.staticDirs.push({
          prefix: this.#mountPrefix(from),
          dir: to
        });
      }
    }
    #mountPrefix(from) {
      typeof from === "string" || __typed_parameter__(from, _slimSpec1, null, "from", false, "function \"#mountPrefix\": argument<0> \"from\" expected string, got ");
      let prefix = from.trim();
      if (!prefix.startsWith("/")) prefix = "/" + prefix;
      while (prefix.endsWith("/")) prefix = prefix.slice(0, -1);
      return prefix;
    }
    #cacheControl() {
      return this.dev ? "no-store" : "no-cache";
    }
    #send(res, status, body, headers) {
      Number.isSafeInteger(status) || __typed_parameter__(status, _slimSpec0, null, "status", false, "function \"#send\": argument<1> \"status\" expected int, got ");
      typeof body === "string" || __typed_parameter__(body, _slimSpec1, null, "body", false, "function \"#send\": argument<2> \"body\" expected string, got ");
      __typed_parameter__(headers, _slimSpec2, null, "headers", true, "#send: argument \"headers\" expected object, got ");
      if (res.headersSent) {
        try {
          res.end();
        } catch (x) {}
        return;
      }
      res.writeHead(status, {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
        ...(headers ?? {})
      });
      res.end(body);
    }
    #runRoute(route, req, res, params) {
      const failed = e => {
        error(`[SlimServer] ${req.method} ${req.url} failed:`, e && e.stack ? e.stack : e);
        this.#send(res, 500, "500 Internal Server Error");
      };
      try {
        const result = route.callback(req, res, params);
        if (result && typeof result.then == "function") result.then(null, failed);
      } catch (e) {
        failed(e);
      }
    }
    #reload(req, res) {
      res.writeHead(200, {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        "Connection": "keep-alive"
      });
      res.write("retry: 300\n\n");
      this.clients.push(res);
      req.on("close", () => {
        this.clients = this.clients.filter(x => x !== res);
      });
    }
    #sendFile(req, res, file, stat) {
      typeof file === "string" || __typed_parameter__(file, _slimSpec1, null, "file", false, "function \"#sendFile\": argument<2> \"file\" expected string, got ");
      const size = stat.size;
      const etag = `W/"${size.toString(16)}-${Math.floor(stat.mtimeMs).toString(16)}"`;
      const lastModified = new Date(stat.mtimeMs).toUTCString();
      const headers = __typed_variable__({
        "Content-Type": this.contentType(file),
        "Cache-Control": this.#cacheControl(),
        "ETag": etag,
        "Last-Modified": lastModified,
        "Accept-Ranges": "bytes"
      }, _slimSpec2, null, "headers");
      const match = req.headers["if-none-match"];
      const since = req.headers["if-modified-since"];
      let fresh = false;
      if (typeof match == "string") {
        fresh = match.split(",").map(tag => tag.trim()).some(tag => tag == "*" || tag == etag || tag == etag.slice(2));
      } else if (typeof since == "string") {
        const time = Date.parse(since);
        fresh = !Number.isNaN(time) && time >= Math.floor(stat.mtimeMs / 1000) * 1000;
      }
      if (fresh) {
        res.writeHead(304, {
          "ETag": etag,
          "Last-Modified": lastModified,
          "Cache-Control": this.#cacheControl()
        });
        res.end();
        return;
      }
      let start = 0;
      let end = size - 1;
      let status = 200;
      const range = req.headers.range;
      if (typeof range == "string") {
        const found = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
        if (found && (found[1] != "" || found[2] != "")) {
          if (found[1] == "") {
            start = Math.max(0, size - Number(found[2]));
            if (Number(found[2]) == 0) start = size;
          } else {
            start = Number(found[1]);
            if (found[2] != "") end = Math.min(Number(found[2]), size - 1);
          }
          if (start >= size || start > end) {
            res.writeHead(416, {
              "Content-Range": `bytes */${size}`,
              "Content-Type": "text/plain; charset=utf-8",
              "Cache-Control": "no-store"
            });
            res.end("416 Range Not Satisfiable");
            return;
          }
          status = 206;
          headers["Content-Range"] = `bytes ${start}-${end}/${size}`;
        }
      }
      headers["Content-Length"] = size == 0 ? 0 : end - start + 1;
      res.writeHead(status, headers);
      if (req.method == "HEAD" || size == 0) {
        res.end();
        return;
      }
      const stream = fs.createReadStream(file, {
        start,
        end
      });
      stream.on("error", e => {
        error(`[SlimServer] Can't read ${file}:`, e && e.message ? e.message : e);
        res.destroy();
      });
      stream.pipe(res);
    }
    #serveFile(req, res, filePath, allowIndex) {
      typeof filePath === "string" || __typed_parameter__(filePath, _slimSpec1, null, "filePath", false, "function \"#serveFile\": argument<2> \"filePath\" expected string, got ");
      typeof allowIndex === "boolean" || __typed_parameter__(allowIndex, _slimSpec7, null, "allowIndex", false, "function \"#serveFile\": argument<3> \"allowIndex\" expected bool, got ");
      const notFound = () => this.#send(res, 404, "404 Not Found");
      fs.promises.stat(filePath).then(stat => {
        if (stat.isFile()) {
          this.#sendFile(req, res, filePath, stat);
          return;
        }
        if (!stat.isDirectory() || !allowIndex) {
          notFound();
          return;
        }
        const question = req.url.indexOf("?");
        const pathname = question == -1 ? req.url : req.url.slice(0, question);
        const query = question == -1 ? "" : req.url.slice(question);
        if (!pathname.endsWith("/")) {
          res.writeHead(301, {
            "Location": "/" + pathname.replace(/^\/+/, "") + "/" + query,
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": this.#cacheControl()
          });
          res.end();
          return;
        }
        const index = nodePath.join(filePath, "index.html");
        return fs.promises.stat(index).then(indexStat => {
          if (indexStat.isFile()) this.#sendFile(req, res, index, indexStat);else notFound();
        });
      }).catch(() => notFound());
    }
    #serveStatic(mount, url, req, res) {
      typeof url === "string" || __typed_parameter__(url, _slimSpec1, null, "url", false, "function \"#serveStatic\": argument<1> \"url\" expected string, got ");
      let relative = url.slice(mount.prefix.length);
      try {
        relative = decodeURIComponent(relative);
      } catch (e) {
        this.#send(res, 400, "400 Bad Request");
        return;
      }
      if (relative.includes("\0")) {
        this.#send(res, 400, "400 Bad Request");
        return;
      }
      while (relative.startsWith("/") || relative.startsWith("\\")) relative = relative.slice(1);
      const root = nodePath.resolve(mount.dir);
      const filePath = nodePath.resolve(root, relative);
      if (filePath != root && !filePath.startsWith(root + nodePath.sep)) {
        this.#send(res, 403, "403 Forbidden");
        return;
      }
      if (mount.client) {
        const rel = nodePath.relative(root, filePath).split(nodePath.sep).join("/");
        let allowed = false;
        try {
          allowed = this.#isClientFile(rel);
        } catch (e) {
          this.#send(res, 500, "500 Internal Server Error");
          return;
        }
        if (!allowed) {
          this.#send(res, 404, "404 Not Found");
          return;
        }
      }
      this.#serveFile(req, res, filePath, !mount.client);
    }
    #handleApi(api, req, res) {
      const limit = api.limit ?? this.bodyLimit;
      const declared = Number(req.headers["content-length"]);
      let rejected = false;
      const tooLarge = () => {
        rejected = true;
        res.writeHead(413, {
          "Content-Type": "application/json; charset=utf-8"
        });
        res.end(JSON.stringify({
          error: `Request body is larger than ${limit} bytes`
        }));
        req.resume();
      };
      if (Number.isFinite(declared) && declared > limit) {
        tooLarge();
        return;
      }
      const chunks = [];
      let size = 0;
      req.on("data", chunk => {
        if (rejected) return;
        size += chunk.length;
        if (size > limit) {
          chunks.length = 0;
          tooLarge();
          return;
        }
        chunks.push(chunk);
      });
      req.on("end", async () => {
        if (rejected) return;
        const body = Buffer.concat(chunks).toString("utf8");
        let data = null;
        if (body) {
          try {
            data = JSON.parse(body);
          } catch (e) {
            res.writeHead(400, {
              "Content-Type": "application/json; charset=utf-8"
            });
            res.end(JSON.stringify({
              error: "Invalid JSON body"
            }));
            return;
          }
        }
        try {
          const result = await api.handler(data, req);
          res.writeHead(200, {
            "Content-Type": "application/json; charset=utf-8"
          });
          res.end(JSON.stringify(result ?? null));
        } catch (e) {
          error(`[SlimServer] ${req.method} ${req.url} failed:`, e && e.stack ? e.stack : e);
          if (res.headersSent) {
            try {
              res.end();
            } catch (x) {}
            return;
          }
          res.writeHead(500, {
            "Content-Type": "application/json; charset=utf-8"
          });
          res.end(JSON.stringify({
            error: e && e.message ? e.message : String(e)
          }));
        }
      });
    }
    #handle(req, res) {
      const url = req.url.split("?")[0];
      const readable = req.method == "GET" || req.method == "HEAD";
      if (url == "/__slim_reload__") {
        if (this.dev && readable) this.#reload(req, res);else this.#send(res, 404, "404 Not Found");
        return;
      }
      if (this.dev) {
        const started = Date.now();
        res.on("finish", () => {
          const ms = Date.now() - started;
          log(`${req.method} ${req.url} ${this.colorStatus(res.statusCode)} in ${ms}ms`);
        });
      }
      let routed = false;
      for (const route of this.routes) {
        if (route.rest) continue;
        const match = url.match(route.regex);
        if (!match) continue;
        if (!readable) {
          routed = true;
          break;
        }
        const params = __typed_variable__({}, _slimSpec2, null, "params");
        try {
          route.keys.forEach((key, i) => {
            params[key] = decodeURIComponent(match[i + 1]);
          });
        } catch (e) {
          this.#send(res, 400, "400 Bad Request");
          return;
        }
        this.#runRoute(route, req, res, params);
        return;
      }
      const apiRoute = Object.hasOwn(this.apiRoutes, url) ? this.apiRoutes[url] : null;
      if (apiRoute) {
        this.#handleApi(apiRoute, req, res);
        return;
      }
      if (routed) {
        this.#send(res, 405, "405 Method Not Allowed", {
          "Allow": "GET, HEAD"
        });
        return;
      }
      const mounts = [...this.staticDirs].sort((a, b) => b.prefix.length - a.prefix.length);
      for (const mount of mounts) {
        if (url == mount.prefix || url.startsWith(mount.prefix + "/")) {
          if (!readable) {
            this.#send(res, 405, "405 Method Not Allowed", {
              "Allow": "GET, HEAD"
            });
            return;
          }
          this.#serveStatic(mount, url, req, res);
          return;
        }
      }
      for (const route of this.routes) {
        if (!route.rest || !readable) continue;
        const match = url.match(route.regex);
        if (!match) continue;
        const params = __typed_variable__({}, _slimSpec2, null, "params");
        try {
          route.keys.forEach((key, i) => {
            params[key] = decodeURIComponent(match[i + 1]);
          });
        } catch (e) {
          this.#send(res, 400, "400 Bad Request");
          return;
        }
        this.#runRoute(route, req, res, params);
        return;
      }
      this.#send(res, 404, "404 Not Found");
    }
    start() {
      this.httpServer = http.createServer((req, res) => {
        try {
          this.#handle(req, res);
        } catch (e) {
          error(`[SlimServer] ${req.method} ${req.url} failed:`, e && e.stack ? e.stack : e);
          this.#send(res, 500, "500 Internal Server Error");
        }
      });
      this.httpServer.on("error", err => {
        if (err && err.code == "EADDRINUSE") {
          error(`Port ${this.port} is already in use — another server (or a previous run) is still holding it.`);
          process.exit(1);
        }
        throw err;
      });
      this.httpServer.listen(this.port, () => {
        log(`http://localhost:${this.port}`);
      });
      if (this.dev && process.send) {
        process.on("message", message => {
          if (!message || typeof message.slimCss != "string") return;
          const event = `event: css\ndata: ${JSON.stringify(message.slimCss)}\n\n`;
          this.clients.forEach(client => client.write(event));
        });
      }
      this.#installShutdown();
    }
    stop() {
      for (const res of this.clients) {
        try {
          res.end();
        } catch (e) {}
      }
      this.clients = [];
      if (this.httpServer) {
        if (typeof this.httpServer.closeAllConnections == "function") {
          this.httpServer.closeAllConnections();
        }
        this.httpServer.close();
        this.httpServer = null;
      }
    }
    #installShutdown() {
      if (this.shutdownInstalled) return;
      this.shutdownInstalled = true;
      const shutdown = () => {
        this.stop();
        process.exit(0);
      };
      process.on("SIGINT", shutdown);
      process.on("SIGTERM", shutdown);
    }
  };
} catch (__err__) {
  __handle_sync_error__(__err__);
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJwcm9jZXNzIiwiU2VydmVySW5zdGFuY2UiLCJSZWRpcmVjdFJvdXRlIiwiU3RhdGljUm91dGUiLCJTbGltU2VydmVyQ29uZiIsIlNlcnZlciIsIl9fdHlwZV9kZWZfXyIsIl9fdHlwZV9zcGVjX18iLCJfX3R5cGVfcmVmX18iLCJfX2RlZl9zdHJ1Y3RfXyIsInBvcnQiLCJkZXYiLCJyZWRpcmVjdHMiLCJzdGF0aWNzIiwiYm9keUxpbWl0IiwiY29uc3RydWN0b3IiLCJOdW1iZXIiLCJpc1NhZmVJbnRlZ2VyIiwiX190eXBlZF9wYXJhbWV0ZXJfXyIsIl9zbGltU3BlYzAiLCJyb3V0ZXMiLCJhcGlSb3V0ZXMiLCJjbGllbnRzIiwic3RhdGljRGlycyIsImNsaWVudFByZWZpeCIsImNsaWVudE1hbmlmZXN0IiwibWFuaWZlc3RDYWNoZSIsImh5ZHJhdGVkUm9vdHMiLCJTZXQiLCJkaXN0RGlyIiwiaHR0cFNlcnZlciIsInNodXRkb3duSW5zdGFsbGVkIiwibG9hZENvbmZpZyIsInJlYWRDb25maWdGaWxlIiwiI3JlYWRDb25maWdGaWxlIiwiZmlsZSIsIl9zbGltU3BlYzEiLCJ0ZXh0IiwiZnMiLCJyZWFkRmlsZVN5bmMiLCJlIiwiY29kZSIsIkVycm9yIiwibWVzc2FnZSIsImNoYXJDb2RlQXQiLCJzbGljZSIsIkpTT04iLCJwYXJzZSIsIiNsb2FkQ29uZmlnIiwiY29uZmlnRGlyIiwiY3dkIiwiZGlzdE5hbWUiLCJzbGltQ29uZiIsIm5vZGVQYXRoIiwiam9pbiIsIm1haW4iLCJ0cmltIiwiZGlybmFtZSIsInJlc29sdmUiLCJuYW1lcyIsImRpc3QiLCJyYXciLCJfX3R5cGVkX3ZhcmlhYmxlX18iLCJfc2xpbVNwZWMyIiwiY29uZiIsIm5ldyIsImVudiIsIlNMSU1fREVWIiwicmVkaXJlY3QiLCJtYXAiLCJlbnRyeSIsIl9faXNfZW1wdHlfXyIsImZyb20iLCJ0byIsInN0YXRpYyIsIm1vdW50Q2xpZW50IiwiI21vdW50Q2xpZW50IiwicHVzaCIsInByZWZpeCIsImRpciIsImNsaWVudCIsImNsaWVudE1hbmlmZXN0RGF0YSIsIiNjbGllbnRNYW5pZmVzdERhdGEiLCJzdGFtcCIsInN0YXQiLCJzdGF0U3luYyIsIm10aW1lTXMiLCJzaXplIiwiZGF0YSIsImZpbGVzIiwiZ3JhcGgiLCJNYXAiLCJhbGxvd2VkIiwicm9vdHMiLCJlcnJvciIsInBhcnNlZCIsIkFycmF5IiwiaXNBcnJheSIsImZpbHRlciIsIm5hbWUiLCJPYmplY3QiLCJrZXlzIiwiZGVwcyIsInNldCIsImRlcCIsIlN0cmluZyIsImFsbG93ZWRDbGllbnRGaWxlcyIsIiNhbGxvd2VkQ2xpZW50RmlsZXMiLCJ2aXNpdGVkIiwicGVuZGluZyIsImxlbmd0aCIsImN1cnJlbnQiLCJwb3AiLCJ1bmRlZmluZWQiLCJoYXMiLCJhZGQiLCJnZXQiLCJzYWZlUmVsIiwiI3NhZmVSZWwiLCJyZWwiLCJzcGxpdCIsInNvbWUiLCJwYXJ0Iiwic3RhcnRzV2l0aCIsImlzQ2xpZW50RmlsZSIsIiNpc0NsaWVudEZpbGUiLCJwYXJ0cyIsImVuZHNXaXRoIiwicmVxdWlyZUNsaWVudEZpbGUiLCIjcmVxdWlyZUNsaWVudEZpbGUiLCJ3aGF0Iiwic2NyaXB0U3RyaW5nIiwiI3NjcmlwdFN0cmluZyIsInZhbHVlIiwic3RyaW5naWZ5IiwicmVwbGFjZSIsImF0dHJpYnV0ZSIsIiNhdHRyaWJ1dGUiLCJpc0V4dGVybmFsVXJsIiwiI2lzRXh0ZXJuYWxVcmwiLCJ0ZXN0IiwiaHlkcmF0ZUJvb3RzdHJhcCIsIiNoeWRyYXRlQm9vdHN0cmFwIiwiaHlkcmF0ZSIsImNsaWVudFJlbCIsIl9fbW9kdWxlX18iLCJpbmxpbmVCb290c3RyYXAiLCJpbmNsdWRlcyIsImF0IiwibGFzdEluZGV4T2YiLCJtb2R1bGVQYXRoIiwicnVuTG9hZGVycyIsIiNydW5Mb2FkZXJzIiwibG9hZCIsInByb3BzIiwibG9hZGVycyIsInJlc3VsdHMiLCJQcm9taXNlIiwiYWxsIiwiZm4iLCJzdG9yZSIsImZvckVhY2giLCJyZXN1bHQiLCJpIiwibGFiZWwiLCJ3YXJuIiwiYXNzaWduIiwiI2NsaWVudFJlbCIsIm1vZHVsZVVybCIsImZpbGVQYXRoIiwiZmlsZVVSTFRvUGF0aCIsInJlbGF0aXZlIiwic2VwIiwiaXNBYnNvbHV0ZSIsIiNpbmxpbmVCb290c3RyYXAiLCJydW50aW1lVXJsIiwicGFnZSIsInBhdGgiLCJyZW5kZXIiLCJvcHRpb25zIiwiX3NsaW1TcGVjMyIsImFkZGl0aW9uYWxTY3JpcHQiLCJ0aXRsZVNjcmlwdCIsInNjcmlwdElkIiwicmVuZGVyVGFnIiwiY29udGVudCIsIl9zbGltU3BlYzQiLCJ0YWdzIiwidGFnIiwiYXR0ciIsImFkZGl0aW9uYWxBdHRycyIsImMiLCJhc3NldE5hbWUiLCJleHQiLCJ0b0xvd2VyQ2FzZSIsInZhck5hbWUiLCJhZGRpdGlvbmFsIiwiaGVhZExpbmtzIiwiaGVhZCIsInRpdGxlIiwiaWNvbiIsIm9ubG9hZCIsIm1ldGFzIiwibWV0YSIsIl9zbGltU3BlYzUiLCJtIiwiaWQiLCJNYXRoIiwiZmxvb3IiLCJyYW5kb20iLCJlbnRyaWVzIiwia2V5IiwiaHlkcmF0aW5nIiwiYm9vdHN0cmFwIiwicmVxIiwicmVzIiwicGFyYW1zIiwiaXNEZXYiLCJodG1sIiwidXJsIiwiaW5pdGlhbFN0b3JlIiwicmVuZGVyZWQiLCJyZW5kZXJUb1N0cmluZ0FzeW5jIiwic2NyaXB0IiwiZXZlbnRzU2NyaXB0IiwiX19mbHVzaF9ldmVudHNfXyIsIl9fa2luZG9mX18iLCJ3cml0ZUhlYWQiLCJlbmQiLCJjYWxsYmFjayIsImNvbXBpbGVkIiwiY29tcGlsZVJvdXRlIiwicmVnZXgiLCJyZXN0IiwiZXNjYXBlUmVnZXgiLCJzdHIiLCJzcGVjaWFscyIsIm91dCIsImNoIiwicm91dGUiLCJwYXR0ZXJuIiwic2VnbWVudCIsIlJlZ0V4cCIsImNvbnRlbnRUeXBlIiwidHlwZXMiLCJjc3MiLCJqcyIsIm1qcyIsImpzb24iLCJzdmciLCJwbmciLCJqcGciLCJqcGVnIiwiZ2lmIiwid2VicCIsImljbyIsIndvZmYiLCJ3b2ZmMiIsInR0ZiIsIm90ZiIsInR4dCIsImh0bSIsInhtbCIsIndlYm1hbmlmZXN0Iiwid2FzbSIsImF2aWYiLCJwZGYiLCJtcDMiLCJtcDQiLCJ3ZWJtIiwiYmFzZW5hbWUiLCJtaW1lIiwiaXNUZXh0IiwiY29sb3JTdGF0dXMiLCJzdGF0dXMiLCJzdGRvdXQiLCJpc1RUWSIsImVzYyIsImZyb21DaGFyQ29kZSIsImNvbG9yIiwiYXBpIiwiaGFuZGxlciIsImxpbWl0IiwicGF0aHMiLCJfc2xpbVNwZWM2IiwidmVyaWZ5IiwibG9jYXRpb24iLCJlbmNvZGVVUklDb21wb25lbnQiLCJyb290IiwiZXhpc3RzU3luYyIsImxvZyIsIm1vdW50UHJlZml4IiwiI21vdW50UHJlZml4IiwiY2FjaGVDb250cm9sIiwiI2NhY2hlQ29udHJvbCIsInNlbmQiLCIjc2VuZCIsImJvZHkiLCJoZWFkZXJzIiwiaGVhZGVyc1NlbnQiLCJ4IiwicnVuUm91dGUiLCIjcnVuUm91dGUiLCJmYWlsZWQiLCJtZXRob2QiLCJzdGFjayIsInRoZW4iLCJyZWxvYWQiLCIjcmVsb2FkIiwid3JpdGUiLCJvbiIsInNlbmRGaWxlIiwiI3NlbmRGaWxlIiwiZXRhZyIsInRvU3RyaW5nIiwibGFzdE1vZGlmaWVkIiwiRGF0ZSIsInRvVVRDU3RyaW5nIiwibWF0Y2giLCJzaW5jZSIsImZyZXNoIiwidGltZSIsImlzTmFOIiwic3RhcnQiLCJyYW5nZSIsImZvdW5kIiwiZXhlYyIsIm1heCIsIm1pbiIsInN0cmVhbSIsImNyZWF0ZVJlYWRTdHJlYW0iLCJkZXN0cm95IiwicGlwZSIsInNlcnZlRmlsZSIsIiNzZXJ2ZUZpbGUiLCJhbGxvd0luZGV4IiwiX3NsaW1TcGVjNyIsIm5vdEZvdW5kIiwicHJvbWlzZXMiLCJpc0ZpbGUiLCJpc0RpcmVjdG9yeSIsInF1ZXN0aW9uIiwiaW5kZXhPZiIsInBhdGhuYW1lIiwicXVlcnkiLCJpbmRleCIsImluZGV4U3RhdCIsImNhdGNoIiwic2VydmVTdGF0aWMiLCIjc2VydmVTdGF0aWMiLCJtb3VudCIsImRlY29kZVVSSUNvbXBvbmVudCIsImhhbmRsZUFwaSIsIiNoYW5kbGVBcGkiLCJkZWNsYXJlZCIsInJlamVjdGVkIiwidG9vTGFyZ2UiLCJyZXN1bWUiLCJpc0Zpbml0ZSIsImNodW5rcyIsImNodW5rIiwiQnVmZmVyIiwiY29uY2F0IiwiaGFuZGxlIiwiI2hhbmRsZSIsInJlYWRhYmxlIiwic3RhcnRlZCIsIm5vdyIsIm1zIiwic3RhdHVzQ29kZSIsInJvdXRlZCIsImFwaVJvdXRlIiwiaGFzT3duIiwibW91bnRzIiwic29ydCIsImEiLCJiIiwiaHR0cCIsImNyZWF0ZVNlcnZlciIsImVyciIsImV4aXQiLCJsaXN0ZW4iLCJzbGltQ3NzIiwiZXZlbnQiLCJpbnN0YWxsU2h1dGRvd24iLCJzdG9wIiwiY2xvc2VBbGxDb25uZWN0aW9ucyIsImNsb3NlIiwiI2luc3RhbGxTaHV0ZG93biIsInNodXRkb3duIiwiX19lcnJfXyIsIl9faGFuZGxlX3N5bmNfZXJyb3JfXyJdLCJzb3VyY2VzIjpbIkQ6L2Rldi9jb2RlbW90aW9uLXdlYi9ub2RlX21vZHVsZXMvQHNsaW0tbGFuZy9jb3JlL3NyYy9saWIvc2VydmVyLnNsaW0iXSwic291cmNlc0NvbnRlbnQiOlsidXNlIGh0dHAgZnJvbSBcImh0dHBcIlxyXG51c2UgKiBhcyBmcyBmcm9tIFwiZnNcIlxyXG51c2UgKiBhcyBub2RlUGF0aCBmcm9tIFwicGF0aFwiXHJcbnVzZSB7IGZpbGVVUkxUb1BhdGggfSBmcm9tIFwidXJsXCJcclxuaW1wb3J0IHByb2Nlc3MgZnJvbSAnbm9kZTpwcm9jZXNzJztcclxuXHJcbmV4cG9ydCB0eXBlIFNlcnZlckluc3RhbmNlID0gdHlwZW9mIFNlcnZlcjtcclxuXHJcbmV4cG9ydCBzdHJ1Y3QgUmVkaXJlY3RSb3V0ZSB7XHJcbiAgICBmcm9tOiBzdHJpbmdcclxuICAgIHRvOiBzdHJpbmdcclxufVxyXG5cclxuZXhwb3J0IHN0cnVjdCBTdGF0aWNSb3V0ZSB7XHJcbiAgICBmcm9tOiBzdHJpbmdcclxuICAgIHRvOiBzdHJpbmdcclxufVxyXG5cclxuZXhwb3J0IHN0cnVjdCBTbGltU2VydmVyQ29uZiB7XHJcbiAgICBwb3J0OiBpbnQgPSAzMDAwXHJcbiAgICBkZXY6IGJvb2wgPSBmYWxzZVxyXG4gICAgcmVkaXJlY3RzOiBvYmplY3RbXSA9IFt7fV1cclxuICAgIHN0YXRpY3M6IG9iamVjdFtdID0gW3t9XVxyXG4gICAgYm9keUxpbWl0OiBpbnQgPSAxMDQ4NTc2XHJcbn1cclxuXHJcbmNsYXNzIFNlcnZlciB7XHJcbiAgICBjb25zdHJ1Y3Rvcihwb3J0OiBpbnQgPSAzMDAwKSB7XHJcbiAgICAgICAgdGhpcy5wb3J0ID0gcG9ydDtcclxuICAgICAgICB0aGlzLnJvdXRlcyA9IFtdO1xyXG4gICAgICAgIHRoaXMuYXBpUm91dGVzID0ge307XHJcbiAgICAgICAgdGhpcy5jbGllbnRzID0gW107XHJcbiAgICAgICAgdGhpcy5zdGF0aWNEaXJzID0gW107XHJcbiAgICAgICAgdGhpcy5kZXYgPSBmYWxzZTtcclxuICAgICAgICB0aGlzLmNsaWVudFByZWZpeCA9IFwiL0BzbGltXCI7XHJcbiAgICAgICAgdGhpcy5jbGllbnRNYW5pZmVzdCA9IFwiLnNsaW0tY2xpZW50cy5qc29uXCI7XHJcbiAgICAgICAgdGhpcy5tYW5pZmVzdENhY2hlID0gbnVsbDtcclxuICAgICAgICB0aGlzLmh5ZHJhdGVkUm9vdHMgPSBuZXcgU2V0KCk7XHJcbiAgICAgICAgdGhpcy5ib2R5TGltaXQgPSAxMDQ4NTc2O1xyXG4gICAgICAgIHRoaXMuZGlzdERpciA9IG51bGw7XHJcbiAgICAgICAgdGhpcy5odHRwU2VydmVyID0gbnVsbDtcclxuICAgICAgICB0aGlzLnNodXRkb3duSW5zdGFsbGVkID0gZmFsc2U7XHJcblxyXG4gICAgICAgIHRoaXMuI2xvYWRDb25maWcoKTtcclxuICAgIH1cclxuXHJcbiAgICAjcmVhZENvbmZpZ0ZpbGUoZmlsZTogc3RyaW5nKSB7XHJcbiAgICAgICAgbGV0IHRleHQgPSBudWxsO1xyXG5cclxuICAgICAgICB0cnkge1xyXG4gICAgICAgICAgICB0ZXh0ID0gZnMucmVhZEZpbGVTeW5jKGZpbGUsIFwidXRmOFwiKTtcclxuICAgICAgICB9IGNhdGNoIChlKSB7XHJcbiAgICAgICAgICAgIGlmIChlICYmIGUuY29kZSA9PSBcIkVOT0VOVFwiKSByZXR1cm4gbnVsbDtcclxuICAgICAgICAgICAgdGhyb3cgbmV3IEVycm9yKGBbU2xpbVNlcnZlcl0gQ2FuJ3QgcmVhZCAke2ZpbGV9OiAke2UgJiYgZS5tZXNzYWdlID8gZS5tZXNzYWdlIDogZX1gKTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICh0ZXh0LmNoYXJDb2RlQXQoMCkgPT0gMHhGRUZGKSB0ZXh0ID0gdGV4dC5zbGljZSgxKTtcclxuXHJcbiAgICAgICAgdHJ5IHtcclxuICAgICAgICAgICAgcmV0dXJuIEpTT04ucGFyc2UodGV4dCk7XHJcbiAgICAgICAgfSBjYXRjaCAoZSkge1xyXG4gICAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IoYFtTbGltU2VydmVyXSAke2ZpbGV9IGlzIG5vdCB2YWxpZCBKU09OOiAke2UgJiYgZS5tZXNzYWdlID8gZS5tZXNzYWdlIDogZX1gKTtcclxuICAgICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgI2xvYWRDb25maWcoKSB7XHJcbiAgICAgICAgbGV0IGNvbmZpZ0RpciA9IHByb2Nlc3MuY3dkKCk7XHJcbiAgICAgICAgbGV0IGRpc3ROYW1lID0gXCJzbGltLWRpc3RcIjtcclxuXHJcbiAgICAgICAgY29uc3Qgc2xpbUNvbmYgPSB0aGlzLiNyZWFkQ29uZmlnRmlsZShub2RlUGF0aC5qb2luKHByb2Nlc3MuY3dkKCksIFwic2xpbWNvbmZpZy5qc29uXCIpKTtcclxuXHJcbiAgICAgICAgaWYgKHNsaW1Db25mICYmIHR5cGVvZiBzbGltQ29uZiA9PSBcIm9iamVjdFwiKSB7XHJcbiAgICAgICAgICAgIGlmICh0eXBlb2Ygc2xpbUNvbmYubWFpbiA9PSBcInN0cmluZ1wiICYmIHNsaW1Db25mLm1haW4udHJpbSgpKSBjb25maWdEaXIgPSBub2RlUGF0aC5kaXJuYW1lKG5vZGVQYXRoLnJlc29sdmUoc2xpbUNvbmYubWFpbikpO1xyXG4gICAgICAgICAgICBjb25zdCBuYW1lcyA9IHNsaW1Db25mLm5hbWVzICYmIHR5cGVvZiBzbGltQ29uZi5uYW1lcyA9PSBcIm9iamVjdFwiID8gc2xpbUNvbmYubmFtZXMgOiB7fTtcclxuICAgICAgICAgICAgY29uc3QgZGlzdCA9IG5hbWVzLmRpc3QgPz8gc2xpbUNvbmYuZGlzdDtcclxuICAgICAgICAgICAgaWYgKHR5cGVvZiBkaXN0ID09IFwic3RyaW5nXCIgJiYgZGlzdC50cmltKCkpIGRpc3ROYW1lID0gZGlzdDtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGNvbnN0IHJhdzogb2JqZWN0ID0gdGhpcy4jcmVhZENvbmZpZ0ZpbGUobm9kZVBhdGguam9pbihjb25maWdEaXIsIFwic2xpbXNlcnZlci5qc29uXCIpKSA/PyB7fTtcclxuXHJcbiAgICAgICAgY29uc3QgY29uZiA9IFNsaW1TZXJ2ZXJDb25mLm5ldyhyYXcpO1xyXG5cclxuICAgICAgICB0aGlzLnBvcnQgPSBjb25mLnBvcnQ7XHJcbiAgICAgICAgdGhpcy5kZXYgPSBjb25mLmRldiB8fCBwcm9jZXNzLmVudi5TTElNX0RFViA9PT0gXCIxXCI7XHJcbiAgICAgICAgdGhpcy5ib2R5TGltaXQgPSBjb25mLmJvZHlMaW1pdDtcclxuXHJcbiAgICAgICAgdGhpcy5yZWRpcmVjdChjb25mLnJlZGlyZWN0cyk7XHJcblxyXG4gICAgICAgIGNvbnN0IHN0YXRpY3MgPSBjb25mLnN0YXRpY3MubWFwKGVudHJ5ID0+IHtcclxuICAgICAgICAgICAgaWYgKGVtcHR5IGVudHJ5KSByZXR1cm4gZW50cnk7XHJcbiAgICAgICAgICAgIHJldHVybiB7IGZyb206IGVudHJ5LmZyb20sIHRvOiBub2RlUGF0aC5yZXNvbHZlKGNvbmZpZ0RpciwgZW50cnkudG8pIH07XHJcbiAgICAgICAgfSk7XHJcblxyXG4gICAgICAgIHRoaXMuc3RhdGljKHN0YXRpY3MpO1xyXG5cclxuICAgICAgICB0aGlzLiNtb3VudENsaWVudChkaXN0TmFtZSk7XHJcbiAgICB9XHJcblxyXG4gICAgI21vdW50Q2xpZW50KGRpc3ROYW1lOiBzdHJpbmcpIHtcclxuICAgICAgICB0aGlzLmRpc3REaXIgPSBub2RlUGF0aC5yZXNvbHZlKHByb2Nlc3MuY3dkKCksIGRpc3ROYW1lKTtcclxuICAgICAgICB0aGlzLnN0YXRpY0RpcnMucHVzaCh7IHByZWZpeDogdGhpcy5jbGllbnRQcmVmaXgsIGRpcjogdGhpcy5kaXN0RGlyLCBjbGllbnQ6IHRydWUgfSk7XHJcbiAgICB9XHJcblxyXG4gICAgI2NsaWVudE1hbmlmZXN0RGF0YSgpIHtcclxuICAgICAgICBjb25zdCBmaWxlID0gbm9kZVBhdGguam9pbih0aGlzLmRpc3REaXIsIHRoaXMuY2xpZW50TWFuaWZlc3QpO1xyXG4gICAgICAgIGxldCBzdGFtcCA9IFwibWlzc2luZ1wiO1xyXG5cclxuICAgICAgICB0cnkge1xyXG4gICAgICAgICAgICBjb25zdCBzdGF0ID0gZnMuc3RhdFN5bmMoZmlsZSk7XHJcbiAgICAgICAgICAgIHN0YW1wID0gYCR7c3RhdC5tdGltZU1zfToke3N0YXQuc2l6ZX1gO1xyXG4gICAgICAgIH0gY2F0Y2ggKGUpIHtcclxuICAgICAgICAgICAgaWYgKCFlIHx8IGUuY29kZSAhPSBcIkVOT0VOVFwiKSBzdGFtcCA9IGB1bnJlYWRhYmxlOiR7ZSAmJiBlLmNvZGUgPyBlLmNvZGUgOiBlfWA7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAodGhpcy5tYW5pZmVzdENhY2hlICYmIHRoaXMubWFuaWZlc3RDYWNoZS5zdGFtcCA9PSBzdGFtcCkgcmV0dXJuIHRoaXMubWFuaWZlc3RDYWNoZTtcclxuXHJcbiAgICAgICAgY29uc3QgZGF0YTogb2JqZWN0ID0geyBzdGFtcCwgZmlsZXM6IG5ldyBTZXQoKSwgZ3JhcGg6IG5ldyBNYXAoKSwgYWxsb3dlZDogbnVsbCwgcm9vdHM6IC0xLCBlcnJvcjogbnVsbCB9O1xyXG5cclxuICAgICAgICBpZiAoc3RhbXAgIT0gXCJtaXNzaW5nXCIpIHtcclxuICAgICAgICAgICAgdHJ5IHtcclxuICAgICAgICAgICAgICAgIGNvbnN0IHBhcnNlZCA9IHRoaXMuI3JlYWRDb25maWdGaWxlKGZpbGUpO1xyXG5cclxuICAgICAgICAgICAgICAgIGlmICghcGFyc2VkIHx8IHR5cGVvZiBwYXJzZWQgIT0gXCJvYmplY3RcIiB8fCAhQXJyYXkuaXNBcnJheShwYXJzZWQuZmlsZXMpKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgdGhyb3cgbmV3IEVycm9yKGBbU2xpbVNlcnZlcl0gJHtmaWxlfSBoYXMgbm8gXCJmaWxlc1wiIGxpc3QuIEJ1aWxkIHRoZSBwcm9qZWN0IGFnYWluYCk7XHJcbiAgICAgICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICAgICAgZGF0YS5maWxlcyA9IG5ldyBTZXQocGFyc2VkLmZpbGVzLmZpbHRlcihuYW1lID0+IHR5cGVvZiBuYW1lID09IFwic3RyaW5nXCIpKTtcclxuXHJcbiAgICAgICAgICAgICAgICBpZiAocGFyc2VkLmdyYXBoICYmIHR5cGVvZiBwYXJzZWQuZ3JhcGggPT0gXCJvYmplY3RcIikge1xyXG4gICAgICAgICAgICAgICAgICAgIGZvciAoY29uc3QgbmFtZSBvZiBPYmplY3Qua2V5cyhwYXJzZWQuZ3JhcGgpKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IGRlcHMgPSBwYXJzZWQuZ3JhcGhbbmFtZV07XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGRhdGEuZ3JhcGguc2V0KG5hbWUsIEFycmF5LmlzQXJyYXkoZGVwcykgPyBkZXBzLmZpbHRlcihkZXAgPT4gdHlwZW9mIGRlcCA9PSBcInN0cmluZ1wiKSA6IFtdKTtcclxuICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIH0gY2F0Y2ggKGUpIHtcclxuICAgICAgICAgICAgICAgIGRhdGEuZXJyb3IgPSBlO1xyXG4gICAgICAgICAgICAgICAgZXJyb3IoZSAmJiBlLm1lc3NhZ2UgPyBlLm1lc3NhZ2UgOiBTdHJpbmcoZSkpO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0aGlzLm1hbmlmZXN0Q2FjaGUgPSBkYXRhO1xyXG4gICAgICAgIHJldHVybiBkYXRhO1xyXG4gICAgfVxyXG5cclxuICAgICNhbGxvd2VkQ2xpZW50RmlsZXMoKSB7XHJcbiAgICAgICAgY29uc3QgZGF0YSA9IHRoaXMuI2NsaWVudE1hbmlmZXN0RGF0YSgpO1xyXG5cclxuICAgICAgICBpZiAoZGF0YS5lcnJvcikgdGhyb3cgZGF0YS5lcnJvcjtcclxuICAgICAgICBpZiAoZGF0YS5hbGxvd2VkICYmIGRhdGEucm9vdHMgPT0gdGhpcy5oeWRyYXRlZFJvb3RzLnNpemUpIHJldHVybiBkYXRhLmFsbG93ZWQ7XHJcblxyXG4gICAgICAgIGNvbnN0IGFsbG93ZWQgPSBuZXcgU2V0KGRhdGEuZmlsZXMpO1xyXG4gICAgICAgIGNvbnN0IHZpc2l0ZWQgPSBuZXcgU2V0KCk7XHJcbiAgICAgICAgY29uc3QgcGVuZGluZyA9IFsuLi50aGlzLmh5ZHJhdGVkUm9vdHNdO1xyXG5cclxuICAgICAgICB3aGlsZSAocGVuZGluZy5sZW5ndGggPiAwKSB7XHJcbiAgICAgICAgICAgIGNvbnN0IGN1cnJlbnQgPSBwZW5kaW5nLnBvcCgpO1xyXG4gICAgICAgICAgICBpZiAoY3VycmVudCA9PT0gdW5kZWZpbmVkIHx8IHZpc2l0ZWQuaGFzKGN1cnJlbnQpKSBjb250aW51ZTtcclxuXHJcbiAgICAgICAgICAgIHZpc2l0ZWQuYWRkKGN1cnJlbnQpO1xyXG4gICAgICAgICAgICBhbGxvd2VkLmFkZChjdXJyZW50KTtcclxuXHJcbiAgICAgICAgICAgIGZvciAoY29uc3QgZGVwIG9mIGRhdGEuZ3JhcGguZ2V0KGN1cnJlbnQpID8/IFtdKSBwZW5kaW5nLnB1c2goZGVwKTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGRhdGEuYWxsb3dlZCA9IGFsbG93ZWQ7XHJcbiAgICAgICAgZGF0YS5yb290cyA9IHRoaXMuaHlkcmF0ZWRSb290cy5zaXplO1xyXG4gICAgICAgIHJldHVybiBhbGxvd2VkO1xyXG4gICAgfVxyXG5cclxuICAgICNzYWZlUmVsKHJlbDogc3RyaW5nKSB7XHJcbiAgICAgICAgaWYgKGVtcHR5IHJlbCkgcmV0dXJuIGZhbHNlO1xyXG5cclxuICAgICAgICByZXR1cm4gIXJlbC5zcGxpdChcIi9cIikuc29tZShwYXJ0ID0+IHBhcnQuc3RhcnRzV2l0aChcIi5cIikgfHwgcGFydCA9PSBcIlwiKTtcclxuICAgIH1cclxuXHJcbiAgICAjaXNDbGllbnRGaWxlKHJlbDogc3RyaW5nKSB7XHJcbiAgICAgICAgaWYgKCF0aGlzLiNzYWZlUmVsKHJlbCkpIHJldHVybiBmYWxzZTtcclxuXHJcbiAgICAgICAgY29uc3QgcGFydHMgPSByZWwuc3BsaXQoXCIvXCIpO1xyXG5cclxuICAgICAgICBpZiAocGFydHNbMF0gPT0gXCJleHRlcm5hbFwiICYmIHBhcnRzLmxlbmd0aCA+IDEpIHJldHVybiB0cnVlO1xyXG5cclxuICAgICAgICBjb25zdCBhbGxvd2VkID0gdGhpcy4jYWxsb3dlZENsaWVudEZpbGVzKCk7XHJcblxyXG4gICAgICAgIHJldHVybiBhbGxvd2VkLmhhcyhyZWwpIHx8IChyZWwuZW5kc1dpdGgoXCIuanMubWFwXCIpICYmIGFsbG93ZWQuaGFzKHJlbC5zbGljZSgwLCAtNCkpKTtcclxuICAgIH1cclxuXHJcbiAgICAjcmVxdWlyZUNsaWVudEZpbGUocmVsOiBzdHJpbmcsIHdoYXQ6IHN0cmluZykge1xyXG4gICAgICAgIGlmICh0aGlzLiNzYWZlUmVsKHJlbCkgJiYgcmVsLnN0YXJ0c1dpdGgoXCJleHRlcm5hbC9cIikpIHJldHVybjtcclxuXHJcbiAgICAgICAgY29uc3QgZGF0YSA9IHRoaXMuI2NsaWVudE1hbmlmZXN0RGF0YSgpO1xyXG5cclxuICAgICAgICBpZiAoZGF0YS5lcnJvcikgdGhyb3cgZGF0YS5lcnJvcjtcclxuXHJcbiAgICAgICAgaWYgKCF0aGlzLiNzYWZlUmVsKHJlbCkgfHwgIXJlbC5lbmRzV2l0aChcIi5qc1wiKSB8fCAoIWRhdGEuZ3JhcGguaGFzKHJlbCkgJiYgIWRhdGEuZmlsZXMuaGFzKHJlbCkpKSB7XHJcbiAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcihgaHlkcmF0ZTogJHt3aGF0fSB3YXMgbm90IGZvdW5kIGluIHRoZSBidWlsZCAoJHt0aGlzLmNsaWVudFByZWZpeH0vJHtyZWx9KS4gQnVpbGQgdGhlIHByb2plY3QsIG9yIGFkZCBpdHMgLnNsaW0gc291cmNlIHRvIFwiY2xpZW50c1wiIGluIHNsaW1jb25maWcuanNvbiBpZiBub3RoaW5nIGltcG9ydHMgaXRgKTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuaHlkcmF0ZWRSb290cy5hZGQocmVsKTtcclxuICAgICAgICBkYXRhLmFsbG93ZWQgPSBudWxsO1xyXG4gICAgfVxyXG5cclxuICAgICNzY3JpcHRTdHJpbmcodmFsdWUpIHtcclxuICAgICAgICByZXR1cm4gSlNPTi5zdHJpbmdpZnkoU3RyaW5nKHZhbHVlKSkucmVwbGFjZSgvPC9nLCBcIlxcXFx1MDAzY1wiKTtcclxuICAgIH1cclxuXHJcbiAgICAjYXR0cmlidXRlKHZhbHVlKSB7XHJcbiAgICAgICAgcmV0dXJuIFN0cmluZyh2YWx1ZSkucmVwbGFjZSgvJi9nLCBcIiZhbXA7XCIpLnJlcGxhY2UoL1wiL2csIFwiJnF1b3Q7XCIpLnJlcGxhY2UoLzwvZywgXCImbHQ7XCIpLnJlcGxhY2UoLz4vZywgXCImZ3Q7XCIpO1xyXG4gICAgfVxyXG5cclxuICAgICNpc0V4dGVybmFsVXJsKHZhbHVlOiBzdHJpbmcpIHtcclxuICAgICAgICByZXR1cm4gL15odHRwcz86XFwvXFwvL2kudGVzdCh2YWx1ZSk7XHJcbiAgICB9XHJcblxyXG4gICAgI2h5ZHJhdGVCb290c3RyYXAoaHlkcmF0ZSkge1xyXG4gICAgICAgIGlmICh0eXBlb2YgaHlkcmF0ZSA9PT0gXCJmdW5jdGlvblwiKSB7XHJcbiAgICAgICAgICAgIGNvbnN0IG5hbWUgPSBoeWRyYXRlLm5hbWU7XHJcbiAgICAgICAgICAgIGNvbnN0IHJlbCA9IHRoaXMuI2NsaWVudFJlbChoeWRyYXRlLl9fbW9kdWxlX18pO1xyXG5cclxuICAgICAgICAgICAgaWYgKGVtcHR5IG5hbWUgfHwgZW1wdHkgcmVsKSB7XHJcbiAgICAgICAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IoXCJoeWRyYXRlOiBjb21wb25lbnQgbXVzdCBiZSBhIG5hbWVkIGV4cG9ydCBjb21waWxlZCBieSBTbGltXCIpO1xyXG4gICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICB0aGlzLiNyZXF1aXJlQ2xpZW50RmlsZShyZWwsIGBjb21wb25lbnQgXCIke25hbWV9XCIgKCR7cmVsfSlgKTtcclxuXHJcbiAgICAgICAgICAgIHJldHVybiB0aGlzLiNpbmxpbmVCb290c3RyYXAoYCR7dGhpcy5jbGllbnRQcmVmaXh9LyR7cmVsfWAsIG5hbWUpO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKHR5cGVvZiBoeWRyYXRlICE9PSBcInN0cmluZ1wiIHx8IGVtcHR5IGh5ZHJhdGUpIHJldHVybiBcIlwiO1xyXG5cclxuICAgICAgICBpZiAodGhpcy4jaXNFeHRlcm5hbFVybChoeWRyYXRlKSkge1xyXG4gICAgICAgICAgICByZXR1cm4gYDxzY3JpcHQgdHlwZT1cIm1vZHVsZVwiIHNyYz1cIiR7dGhpcy4jYXR0cmlidXRlKGh5ZHJhdGUpfVwiPjwvc2NyaXB0PmA7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAoaHlkcmF0ZS5zdGFydHNXaXRoKFwiL1wiKSkge1xyXG4gICAgICAgICAgICBpZiAoaHlkcmF0ZS5zdGFydHNXaXRoKHRoaXMuY2xpZW50UHJlZml4ICsgXCIvXCIpKSB7XHJcbiAgICAgICAgICAgICAgICB0aGlzLiNyZXF1aXJlQ2xpZW50RmlsZShoeWRyYXRlLnNsaWNlKHRoaXMuY2xpZW50UHJlZml4Lmxlbmd0aCArIDEpLCBgXCIke2h5ZHJhdGV9XCJgKTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICByZXR1cm4gYDxzY3JpcHQgdHlwZT1cIm1vZHVsZVwiIHNyYz1cIiR7dGhpcy4jYXR0cmlidXRlKGh5ZHJhdGUpfVwiPjwvc2NyaXB0PmA7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAoaHlkcmF0ZS5pbmNsdWRlcyhcIjpcIikpIHtcclxuICAgICAgICAgICAgY29uc3QgYXQgPSBoeWRyYXRlLmxhc3RJbmRleE9mKFwiOlwiKTtcclxuICAgICAgICAgICAgY29uc3QgbW9kdWxlUGF0aCA9IGh5ZHJhdGUuc2xpY2UoMCwgYXQpLnJlcGxhY2UoL1xcLmpzJC8sIFwiXCIpO1xyXG4gICAgICAgICAgICBjb25zdCBuYW1lID0gaHlkcmF0ZS5zbGljZShhdCArIDEpO1xyXG4gICAgICAgICAgICBjb25zdCByZWwgPSBgJHttb2R1bGVQYXRofS5qc2A7XHJcblxyXG4gICAgICAgICAgICB0aGlzLiNyZXF1aXJlQ2xpZW50RmlsZShyZWwsIGBcIiR7aHlkcmF0ZX1cImApO1xyXG5cclxuICAgICAgICAgICAgcmV0dXJuIHRoaXMuI2lubGluZUJvb3RzdHJhcChgJHt0aGlzLmNsaWVudFByZWZpeH0vJHtyZWx9YCwgbmFtZSk7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBjb25zdCByZWwgPSBoeWRyYXRlLmVuZHNXaXRoKFwiLmpzXCIpID8gaHlkcmF0ZSA6IGAke2h5ZHJhdGV9LmpzYDtcclxuXHJcbiAgICAgICAgdGhpcy4jcmVxdWlyZUNsaWVudEZpbGUocmVsLCBgXCIke2h5ZHJhdGV9XCJgKTtcclxuXHJcbiAgICAgICAgcmV0dXJuIGA8c2NyaXB0IHR5cGU9XCJtb2R1bGVcIiBzcmM9XCIke3RoaXMuI2F0dHJpYnV0ZShgJHt0aGlzLmNsaWVudFByZWZpeH0vJHtyZWx9YCl9XCI+PC9zY3JpcHQ+YDtcclxuICAgIH1cclxuXHJcbiAgICBhc3luYyAjcnVuTG9hZGVycyhsb2FkLCBwcm9wcykge1xyXG4gICAgICAgIGNvbnN0IGxvYWRlcnMgPSBBcnJheS5pc0FycmF5KGxvYWQpID8gbG9hZCA6IFtsb2FkXTtcclxuICAgICAgICBjb25zdCByZXN1bHRzID0gYXdhaXQgUHJvbWlzZS5hbGwobG9hZGVycy5tYXAoZm4gPT4gdHlwZW9mIGZuID09IFwiZnVuY3Rpb25cIiA/IGZuKHByb3BzKSA6IGZuKSk7XHJcbiAgICAgICAgY29uc3Qgc3RvcmUgPSB7fTtcclxuXHJcbiAgICAgICAgcmVzdWx0cy5mb3JFYWNoKChyZXN1bHQsIGkpID0+IHtcclxuICAgICAgICAgICAgaWYgKHJlc3VsdCA9PSBudWxsKSByZXR1cm47XHJcblxyXG4gICAgICAgICAgICBpZiAodHlwZW9mIHJlc3VsdCAhPSBcIm9iamVjdFwiIHx8IEFycmF5LmlzQXJyYXkocmVzdWx0KSkge1xyXG4gICAgICAgICAgICAgICAgY29uc3QgbGFiZWwgPSBsb2FkZXJzW2ldICYmIGxvYWRlcnNbaV0ubmFtZSA/IGxvYWRlcnNbaV0ubmFtZSA6IGBsb2FkWyR7aX1dYDtcclxuICAgICAgICAgICAgICAgIHdhcm4oYCR7bGFiZWx9IG11c3QgcmV0dXJuIGEgcGxhaW4gb2JqZWN0IG9mIHN0b3JlIGtleXMgKEpTT04gZGF0YSksIGdvdCAke3R5cGVvZiByZXN1bHR9IOKAlCBpZ25vcmVkLmApO1xyXG4gICAgICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICBPYmplY3QuYXNzaWduKHN0b3JlLCByZXN1bHQpO1xyXG4gICAgICAgIH0pO1xyXG5cclxuICAgICAgICByZXR1cm4gc3RvcmU7XHJcbiAgICB9XHJcblxyXG4gICAgI2NsaWVudFJlbChtb2R1bGVVcmw6IHN0cmluZykge1xyXG4gICAgICAgIGlmIChlbXB0eSBtb2R1bGVVcmwgfHwgZW1wdHkgdGhpcy5kaXN0RGlyKSByZXR1cm4gbnVsbDtcclxuXHJcbiAgICAgICAgY29uc3QgZmlsZVBhdGggPSBtb2R1bGVVcmwuc3RhcnRzV2l0aChcImZpbGU6XCIpID8gZmlsZVVSTFRvUGF0aChtb2R1bGVVcmwpIDogbW9kdWxlVXJsO1xyXG4gICAgICAgIGNvbnN0IHJlbCA9IG5vZGVQYXRoLnJlbGF0aXZlKHRoaXMuZGlzdERpciwgZmlsZVBhdGgpLnNwbGl0KG5vZGVQYXRoLnNlcCkuam9pbihcIi9cIik7XHJcblxyXG4gICAgICAgIGlmIChlbXB0eSByZWwgfHwgcmVsLnN0YXJ0c1dpdGgoXCIuLlwiKSB8fCBub2RlUGF0aC5pc0Fic29sdXRlKHJlbCkpIHJldHVybiBudWxsO1xyXG5cclxuICAgICAgICByZXR1cm4gcmVsO1xyXG4gICAgfVxyXG5cclxuICAgICNpbmxpbmVCb290c3RyYXAobW9kdWxlVXJsOiBzdHJpbmcsIG5hbWU6IHN0cmluZykge1xyXG4gICAgICAgIGlmICghL15bQS1aYS16XyRdW0EtWmEtejAtOV8kXSokLy50ZXN0KG5hbWUpKSB7XHJcbiAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcihgaHlkcmF0ZTogXCIke25hbWV9XCIgaXMgbm90IGEgdmFsaWQgZXhwb3J0IG5hbWVgKTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGNvbnN0IHJ1bnRpbWVVcmwgPSBgJHt0aGlzLmNsaWVudFByZWZpeH0vZXh0ZXJuYWwvcnVudGltZS1kb20uanNgO1xyXG5cclxuICAgICAgICByZXR1cm4gYDxzY3JpcHQgdHlwZT1cIm1vZHVsZVwiPmAgK1xyXG4gICAgICAgICAgICBgaW1wb3J0IHsgaHlkcmF0ZSB9IGZyb20gJHt0aGlzLiNzY3JpcHRTdHJpbmcocnVudGltZVVybCl9O2AgK1xyXG4gICAgICAgICAgICBgaW1wb3J0IHsgJHtuYW1lfSB9IGZyb20gJHt0aGlzLiNzY3JpcHRTdHJpbmcobW9kdWxlVXJsKX07YCArXHJcbiAgICAgICAgICAgIGBoeWRyYXRlKCgpID0+ICR7bmFtZX0od2luZG93Ll9fc2xpbVByb3BzKSwgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJzbGltLXJvb3RcIikpO2AgK1xyXG4gICAgICAgICAgICBgPC9zY3JpcHQ+YDtcclxuICAgIH1cclxuXHJcblx0cGFnZShwYXRoOiBzdHJpbmcsIHJlbmRlcjogZnVuY3Rpb24sIG9wdGlvbnM/OiBvYmplY3QpIHtcclxuXHRcdGxldCBhZGRpdGlvbmFsU2NyaXB0ID0gXCJcIlxyXG5cdFx0bGV0IHRpdGxlU2NyaXB0ID0gXCJcIlxyXG5cdFx0bGV0IHNjcmlwdElkID0gMDtcclxuXHRcdGNvbnN0IHNjcmlwdFN0cmluZyA9IHZhbHVlID0+IHRoaXMuI3NjcmlwdFN0cmluZyh2YWx1ZSk7XHJcblxyXG5cdFx0ZnVuYyByZW5kZXJUYWcoY29udGVudDogc3RyaW5nW10pIHtcclxuXHRcdFx0Y29uc3QgdGFnczogb2JqZWN0ID0ge1xyXG5cdFx0XHRcdFwiY3NzXCI6IHtcclxuXHRcdFx0XHRcdHRhZzogXCJsaW5rXCIsXHJcblx0XHRcdFx0XHRhdHRyOiBcImhyZWZcIixcclxuXHRcdFx0XHRcdGFkZGl0aW9uYWxBdHRyczoge1xyXG5cdFx0XHRcdFx0XHRyZWw6IFwic3R5bGVzaGVldFwiXHJcblx0XHRcdFx0XHR9XHJcblx0XHRcdFx0fSxcclxuXHRcdFx0XHRcImpzXCI6IHtcclxuXHRcdFx0XHRcdHRhZzogXCJzY3JpcHRcIixcclxuXHRcdFx0XHRcdGF0dHI6IFwic3JjXCJcclxuXHRcdFx0XHR9XHJcblx0XHRcdH1cclxuXHJcblx0XHRcdGNvbnRlbnQuZm9yRWFjaChjID0+IHtcclxuXHRcdFx0ICAgIGNvbnN0IGFzc2V0TmFtZSA9IChjLnNwbGl0KC9bPyNdLylbMF0gPz8gXCJcIikuc3BsaXQoXCIvXCIpLnBvcCgpID8/IFwiXCI7XHJcblx0XHRcdCAgICBjb25zdCBleHQgPSBhc3NldE5hbWUuaW5jbHVkZXMoXCIuXCIpID8gKGFzc2V0TmFtZS5zcGxpdChcIi5cIikucG9wKCkgPz8gXCJcIikudG9Mb3dlckNhc2UoKSA6IFwiXCI7XHJcblxyXG5cdFx0XHQgICAgaWYgKGV4dCBpbiB0YWdzKSB7XHJcblx0XHRcdCAgICAgXHRjb25zdCB0YWcgPSB0YWdzW2V4dF0udGFnO1xyXG5cdFx0XHRcdCAgICBjb25zdCBhdHRyID0gdGFnc1tleHRdLmF0dHI7XHJcblx0XHRcdFx0XHRjb25zdCB2YXJOYW1lID0gYCR7dGFnfV8ke3NjcmlwdElkKyt9YDtcclxuXHRcdFx0XHRcdGxldCBhZGRpdGlvbmFsID0gXCJcIlxyXG5cclxuXHRcdFx0XHRcdGlmIChcImFkZGl0aW9uYWxBdHRyc1wiIGluIHRhZ3NbZXh0XSkge1xyXG5cdFx0XHRcdFx0XHRjb25zdCBhZGRpdGlvbmFsQXR0cnMgPSB0YWdzW2V4dF0uYWRkaXRpb25hbEF0dHJzXHJcblxyXG5cdFx0XHRcdFx0XHRPYmplY3Qua2V5cyhhZGRpdGlvbmFsQXR0cnMpLmZvckVhY2goZSA9PiB7XHJcblx0XHRcdFx0XHRcdFx0YWRkaXRpb25hbCArPSBgJHt2YXJOYW1lfS4ke2V9ID0gJHtzY3JpcHRTdHJpbmcoYWRkaXRpb25hbEF0dHJzW2VdKX07YFxyXG5cdFx0XHRcdFx0XHR9KVxyXG5cdFx0XHRcdFx0fVxyXG5cclxuXHRcdFx0XHQgICAgYWRkaXRpb25hbFNjcmlwdCArPSBgXHJcblx0XHRcdCAgICAgICBcdFx0Y29uc3QgJHt2YXJOYW1lfSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCIke3RhZ31cIik7XHJcblx0XHRcdFx0XHRcdCR7dmFyTmFtZX0uJHthdHRyfSA9ICR7c2NyaXB0U3RyaW5nKGMpfTtcclxuXHRcdFx0XHRcdFx0JHthZGRpdGlvbmFsfVxyXG5cdFx0XHQgICAgICAgIFx0ZG9jdW1lbnQuaGVhZC5hcHBlbmRDaGlsZCgke3Zhck5hbWV9KTtcclxuXHRcdFx0XHRcdGA7XHJcblx0XHRcdCAgICB9XHJcblx0XHRcdH0pO1xyXG5cdFx0fVxyXG5cclxuICAgICAgICBpZihvcHRpb25zKSB7XHJcbiAgICAgICAgICAgIGlmIChcImhlYWRcIiBpbiBvcHRpb25zKSB7XHJcbiAgICAgICAgICAgICAgICBjb25zdCBoZWFkTGlua3M6IHN0cmluZ1tdID0gb3B0aW9ucy5oZWFkXHJcblxyXG4gICAgICAgICAgICAgICAgcmVuZGVyVGFnKGhlYWRMaW5rcylcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICBpZiAoXCJ0aXRsZVwiIGluIG9wdGlvbnMpIHtcclxuICAgICAgICAgICAgICAgIGNvbnN0IHRpdGxlOiBzdHJpbmcgPSBvcHRpb25zLnRpdGxlXHJcblxyXG4gICAgICAgICAgICAgICAgdGl0bGVTY3JpcHQgPSBgZG9jdW1lbnQudGl0bGUgPSAke3NjcmlwdFN0cmluZyh0aXRsZSl9O2BcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICBpZiAoXCJpY29uXCIgaW4gb3B0aW9ucykge1xyXG4gICAgICAgICAgICAgICAgY29uc3QgaWNvbjogc3RyaW5nID0gb3B0aW9ucy5pY29uXHJcblxyXG4gICAgICAgICAgICAgICAgYWRkaXRpb25hbFNjcmlwdCArPSBgXHJcbiAgICAgICAgICAgICAgICAgICAgbGluayA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJsaW5rXCIpO1xyXG4gICAgICAgICAgICAgICAgICAgIGxpbmsucmVsID0gXCJpY29uXCI7XHJcbiAgICAgICAgICAgICAgICAgICAgbGluay5ocmVmID0gJHtzY3JpcHRTdHJpbmcoaWNvbil9O1xyXG4gICAgICAgICAgICAgICAgICAgIGRvY3VtZW50LmhlYWQuYXBwZW5kQ2hpbGQobGluayk7XHJcbiAgICAgICAgICAgICAgICBgXHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgaWYgKFwib25sb2FkXCIgaW4gb3B0aW9ucykge1xyXG4gICAgICAgICAgICAgICAgY29uc3Qgb25sb2FkOiBmdW5jdGlvbiA9IG9wdGlvbnMub25sb2FkXHJcblxyXG4gICAgICAgICAgICAgICAgYWRkaXRpb25hbFNjcmlwdCArPSBgXHJcbiAgICAgICAgICAgICAgICAgICAgY29uc3QgX19vbmxvYWQgPSAke1N0cmluZyhvbmxvYWQpfTtfX29ubG9hZCh7IHBvcnQ6ICR7dGhpcy5wb3J0fX0pO1xyXG4gICAgICAgICAgICAgICAgYFxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIGlmKFwibWV0YVwiIGluIG9wdGlvbnMpIHtcclxuICAgICAgICAgICAgICAgIGNvbnN0IG1ldGFzOiBhcnJheSA9IG9wdGlvbnMubWV0YVxyXG5cclxuICAgICAgICAgICAgICAgIG1ldGFzLmZvckVhY2gobSA9PiB7XHJcbiAgICAgICAgICAgICAgICAgICAgY29uc3QgaWQgPSBNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiA5OTk5OTk5KVxyXG5cclxuICAgICAgICAgICAgICAgICAgICBhZGRpdGlvbmFsU2NyaXB0ICs9IGBcclxuICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgbWV0YV8ke2lkfSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJtZXRhXCIpO1xyXG5cclxuICAgICAgICAgICAgICAgICAgICAgICAgJHtPYmplY3QuZW50cmllcyhtKS5tYXAoKFtrZXksIHZhbHVlXSkgPT5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGBtZXRhXyR7aWR9LnNldEF0dHJpYnV0ZSgnJHtrZXl9JywgJyR7dmFsdWV9Jyk7YFxyXG4gICAgICAgICAgICAgICAgICAgICAgICApLmpvaW4oXCJcXG5cIil9XHJcblxyXG4gICAgICAgICAgICAgICAgICAgICAgICBkb2N1bWVudC5oZWFkLmFwcGVuZENoaWxkKG1ldGFfJHtpZH0pO1xyXG4gICAgICAgICAgICAgICAgICAgIGBcclxuICAgICAgICAgICAgICAgIH0pXHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGNvbnN0IGh5ZHJhdGluZyA9IG9wdGlvbnMgPyBcImh5ZHJhdGVcIiBpbiBvcHRpb25zIDogZmFsc2U7XHJcbiAgICAgICAgY29uc3QgYm9vdHN0cmFwID0gaHlkcmF0aW5nID8gdGhpcy4jaHlkcmF0ZUJvb3RzdHJhcChvcHRpb25zPy5oeWRyYXRlKSA6IFwiXCI7XHJcblxyXG4gICAgICAgIHRoaXMuZ2V0KHBhdGgsIGFzeW5jIChyZXEsIHJlcywgcGFyYW1zKSA9PiB7XHJcbiAgICAgICAgICAgIGNvbnN0IGlzRGV2ID0gdGhpcy5kZXZcclxuICAgICAgICAgICAgbGV0IGh0bWwgPSBudWxsXHJcblxyXG4gICAgICAgICAgICBpZiAoaHlkcmF0aW5nKSB7XHJcbiAgICAgICAgICAgICAgICBjb25zdCBwcm9wcyA9IHsgZGV2OiBpc0RldiwgcGFyYW1zLCB1cmw6IHJlcS51cmwgfVxyXG4gICAgICAgICAgICAgICAgY29uc3QgaW5pdGlhbFN0b3JlID0gXCJsb2FkXCIgaW4gb3B0aW9ucyA/IGF3YWl0IHRoaXMuI3J1bkxvYWRlcnMob3B0aW9ucy5sb2FkLCBwcm9wcykgOiBudWxsXHJcbiAgICAgICAgICAgICAgICBjb25zdCByZW5kZXJlZCA9IGF3YWl0IHJlbmRlclRvU3RyaW5nQXN5bmMoKCkgPT4gcmVuZGVyKHByb3BzKSwgeyBzdG9yZTogaW5pdGlhbFN0b3JlLCB0aXRsZTogb3B0aW9ucz8udGl0bGUsIHVybDogcmVxLnVybCB9KVxyXG4gICAgICAgICAgICAgICAgY29uc3QgZGF0YSA9IEpTT04uc3RyaW5naWZ5KHByb3BzKS5yZXBsYWNlKC88L2csIFwiXFxcXHUwMDNjXCIpXHJcbiAgICAgICAgICAgICAgICBodG1sID0gYDwhZG9jdHlwZSBodG1sPiR7cmVuZGVyZWQuaGVhZH08ZGl2IGlkPVwic2xpbS1yb290XCI+JHtyZW5kZXJlZC5odG1sfTwvZGl2PmAgKyByZW5kZXJlZC5zY3JpcHQgK1xyXG4gICAgICAgICAgICAgICAgICAgIGA8c2NyaXB0PndpbmRvdy5fX3NsaW1Qcm9wcyA9ICR7ZGF0YX08L3NjcmlwdD5gICtcclxuICAgICAgICAgICAgICAgICAgICBib290c3RyYXBcclxuICAgICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgICAgIGh0bWwgPSByZW5kZXIoeyBkZXY6IGlzRGV2LCBwYXJhbXMsIHVybDogcmVxLnVybCB9KVxyXG4gICAgICAgICAgICB9XHJcblx0XHRcdGNvbnN0IGV2ZW50c1NjcmlwdCA9IF9fZmx1c2hfZXZlbnRzX18oKTtcclxuXHJcbiAgICAgICAgICAgIGlmKGtpbmRvZiBodG1sID09IFwicHJvbWlzZVwiKSB7XHJcbiAgICAgICAgICAgICAgICBodG1sID0gYXdhaXQgaHRtbFxyXG4gICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICBpZihraW5kb2YgaHRtbCA9PSBcIm9iamVjdFwiKSB7XHJcbiAgICAgICAgICAgICAgICByZXMud3JpdGVIZWFkKDIwMCwge1xyXG4gICAgICAgICAgICAgICAgICAgIFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvbjsgY2hhcnNldD11dGYtOFwiLFxyXG4gICAgICAgICAgICAgICAgICAgIFwiQ2FjaGUtQ29udHJvbFwiOiBcIm5vLXN0b3JlXCJcclxuICAgICAgICAgICAgICAgIH0pO1xyXG4gICAgICAgICAgICAgICAgcmVzLmVuZChKU09OLnN0cmluZ2lmeShodG1sKSlcclxuXHJcbiAgICAgICAgICAgICAgICByZXR1cm5cclxuICAgICAgICAgICAgfVxyXG5cclxuXHRcdFx0aHRtbCArPSBgPHNjcmlwdD5gXHJcblxyXG5cdFx0XHRodG1sICs9IGFkZGl0aW9uYWxTY3JpcHRcclxuXHJcbiAgICAgICAgICAgIGlmICghaHlkcmF0aW5nKSB7XHJcbiAgICAgICAgICAgICAgICBodG1sICs9IHRpdGxlU2NyaXB0XHJcbiAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgIGlmIChpc0Rldikge1xyXG4gICAgICAgICAgICAgICAgaHRtbCArPSBgXHJcbiAgICAgICAgICAgICAgICAgICAgKGZ1bmN0aW9uICgpIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgbGV0IGNvbm5lY3RlZEJlZm9yZSA9IGZhbHNlO1xyXG5cclxuICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgZXMgPSBuZXcgRXZlbnRTb3VyY2UoXCIvX19zbGltX3JlbG9hZF9fXCIpO1xyXG5cclxuICAgICAgICAgICAgICAgICAgICAgICAgZXMub25vcGVuID0gKCkgPT4ge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKGNvbm5lY3RlZEJlZm9yZSkge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGxvY2F0aW9uLnJlbG9hZCgpO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNvbm5lY3RlZEJlZm9yZSA9IHRydWU7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIH07XHJcblxyXG4gICAgICAgICAgICAgICAgICAgICAgICBlcy5hZGRFdmVudExpc3RlbmVyKFwiY3NzXCIsIGV2ZW50ID0+IHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IG5hbWUgPSBKU09OLnBhcnNlKGV2ZW50LmRhdGEpO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgbGlua3MgPSBbLi4uZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbCgnbGlua1tyZWw9XCJzdHlsZXNoZWV0XCJdJyldO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgbmFtZWQgPSBsaW5rcy5maWx0ZXIobGluayA9PiBuZXcgVVJMKGxpbmsuaHJlZikucGF0aG5hbWUuc3BsaXQoXCIvXCIpLnBvcCgpID09IG5hbWUpO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgZm9yIChjb25zdCBsaW5rIG9mIG5hbWVkLmxlbmd0aCA/IG5hbWVkIDogbGlua3MpIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjb25zdCB1cmwgPSBuZXcgVVJMKGxpbmsuaHJlZik7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdXJsLnNlYXJjaFBhcmFtcy5zZXQoXCJzbGltLWNzc1wiLCBTdHJpbmcoRGF0ZS5ub3coKSkpO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IG5leHQgPSBsaW5rLmNsb25lTm9kZSgpO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG5leHQuaHJlZiA9IHVybC5ocmVmO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG5leHQub25sb2FkID0gbmV4dC5vbmVycm9yID0gKCkgPT4gbGluay5yZW1vdmUoKTtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBsaW5rLmFmdGVyKG5leHQpO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICB9KTtcclxuICAgICAgICAgICAgICAgICAgICB9KSgpO2A7XHJcblx0XHRcdH1cclxuXHJcbiAgICAgICAgICAgIGh0bWwgKz0gYDwvc2NyaXB0PmBcclxuXHJcbiAgICAgICAgICAgIGlmIChldmVudHNTY3JpcHQpIHtcclxuICAgICAgICAgICAgICAgIGh0bWwgKz0gYDxzY3JpcHQ+JHtldmVudHNTY3JpcHR9PC9zY3JpcHQ+YFxyXG4gICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICByZXMud3JpdGVIZWFkKDIwMCwge1xyXG4gICAgICAgICAgICAgICAgXCJDb250ZW50LVR5cGVcIjogXCJ0ZXh0L2h0bWw7IGNoYXJzZXQ9dXRmLThcIixcclxuICAgICAgICAgICAgICAgIFwiQ2FjaGUtQ29udHJvbFwiOiBcIm5vLXN0b3JlXCJcclxuICAgICAgICAgICAgfSk7XHJcblxyXG4gICAgICAgICAgICByZXMuZW5kKGh0bWwpO1xyXG4gICAgICAgIH0pO1xyXG4gICAgfVxyXG5cclxuICAgIGdldChwYXRoOiBzdHJpbmcsIGNhbGxiYWNrOiBmdW5jdGlvbikge1xyXG4gICAgICAgIGNvbnN0IGNvbXBpbGVkID0gdGhpcy5jb21waWxlUm91dGUocGF0aCk7XHJcbiAgICAgICAgdGhpcy5yb3V0ZXMucHVzaCh7IHJlZ2V4OiBjb21waWxlZC5yZWdleCwga2V5czogY29tcGlsZWQua2V5cywgcmVzdDogY29tcGlsZWQucmVzdCwgY2FsbGJhY2sgfSk7XHJcbiAgICB9XHJcblxyXG4gICAgZXNjYXBlUmVnZXgoc3RyOiBzdHJpbmcpIHtcclxuICAgICAgICBjb25zdCBzcGVjaWFscyA9IFwiLl4kKis/KClbXXt9fFxcXFxcIjtcclxuICAgICAgICBsZXQgb3V0ID0gXCJcIjtcclxuXHJcbiAgICAgICAgZm9yIChjb25zdCBjaCBvZiBzdHIpIHtcclxuICAgICAgICAgICAgaWYgKHNwZWNpYWxzLmluY2x1ZGVzKGNoKSkgb3V0ICs9IFwiXFxcXFwiO1xyXG4gICAgICAgICAgICBvdXQgKz0gY2g7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICByZXR1cm4gb3V0O1xyXG4gICAgfVxyXG5cclxuICAgIGNvbXBpbGVSb3V0ZShyb3V0ZTogc3RyaW5nKSB7XHJcbiAgICAgICAgY29uc3Qga2V5cyA9IFtdO1xyXG4gICAgICAgIGxldCByZXN0ID0gZmFsc2U7XHJcblxyXG4gICAgICAgIGNvbnN0IHBhdHRlcm4gPSByb3V0ZS5zcGxpdChcIi9cIikubWFwKHNlZ21lbnQgPT4ge1xyXG4gICAgICAgICAgICBpZiAoc2VnbWVudC5sZW5ndGggPiA1ICYmIHNlZ21lbnQuc3RhcnRzV2l0aChcInsuLi5cIikgJiYgc2VnbWVudC5lbmRzV2l0aChcIn1cIikpIHtcclxuICAgICAgICAgICAgICAgIGtleXMucHVzaChzZWdtZW50LnNsaWNlKDQsIC0xKSk7XHJcbiAgICAgICAgICAgICAgICByZXN0ID0gdHJ1ZTtcclxuICAgICAgICAgICAgICAgIHJldHVybiBcIiguKilcIjtcclxuICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgaWYgKHNlZ21lbnQubGVuZ3RoID4gMiAmJiBzZWdtZW50LnN0YXJ0c1dpdGgoXCJ7XCIpICYmIHNlZ21lbnQuZW5kc1dpdGgoXCJ9XCIpKSB7XHJcbiAgICAgICAgICAgICAgICBrZXlzLnB1c2goc2VnbWVudC5zbGljZSgxLCAtMSkpO1xyXG4gICAgICAgICAgICAgICAgcmV0dXJuIFwiKFteL10rKVwiO1xyXG4gICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICByZXR1cm4gdGhpcy5lc2NhcGVSZWdleChzZWdtZW50KTtcclxuICAgICAgICB9KS5qb2luKFwiL1wiKTtcclxuXHJcbiAgICAgICAgcmV0dXJuIHsgcmVnZXg6IG5ldyBSZWdFeHAoXCJeXCIgKyBwYXR0ZXJuICsgXCIkXCIpLCBrZXlzLCByZXN0IH07XHJcbiAgICB9XHJcblxyXG4gICAgY29udGVudFR5cGUoZmlsZTogc3RyaW5nKSB7XHJcbiAgICAgICAgY29uc3QgdHlwZXM6IG9iamVjdCA9IHtcclxuICAgICAgICAgICAgaHRtbDogXCJ0ZXh0L2h0bWxcIixcclxuICAgICAgICAgICAgY3NzOiBcInRleHQvY3NzXCIsXHJcbiAgICAgICAgICAgIGpzOiBcInRleHQvamF2YXNjcmlwdFwiLFxyXG4gICAgICAgICAgICBtanM6IFwidGV4dC9qYXZhc2NyaXB0XCIsXHJcbiAgICAgICAgICAgIGpzb246IFwiYXBwbGljYXRpb24vanNvblwiLFxyXG4gICAgICAgICAgICBtYXA6IFwiYXBwbGljYXRpb24vanNvblwiLFxyXG4gICAgICAgICAgICBzdmc6IFwiaW1hZ2Uvc3ZnK3htbFwiLFxyXG4gICAgICAgICAgICBwbmc6IFwiaW1hZ2UvcG5nXCIsXHJcbiAgICAgICAgICAgIGpwZzogXCJpbWFnZS9qcGVnXCIsXHJcbiAgICAgICAgICAgIGpwZWc6IFwiaW1hZ2UvanBlZ1wiLFxyXG4gICAgICAgICAgICBnaWY6IFwiaW1hZ2UvZ2lmXCIsXHJcbiAgICAgICAgICAgIHdlYnA6IFwiaW1hZ2Uvd2VicFwiLFxyXG4gICAgICAgICAgICBpY286IFwiaW1hZ2UveC1pY29uXCIsXHJcbiAgICAgICAgICAgIHdvZmY6IFwiZm9udC93b2ZmXCIsXHJcbiAgICAgICAgICAgIHdvZmYyOiBcImZvbnQvd29mZjJcIixcclxuICAgICAgICAgICAgdHRmOiBcImZvbnQvdHRmXCIsXHJcbiAgICAgICAgICAgIG90ZjogXCJmb250L290ZlwiLFxyXG4gICAgICAgICAgICB0eHQ6IFwidGV4dC9wbGFpblwiLFxyXG4gICAgICAgICAgICBodG06IFwidGV4dC9odG1sXCIsXHJcbiAgICAgICAgICAgIHhtbDogXCJhcHBsaWNhdGlvbi94bWxcIixcclxuICAgICAgICAgICAgd2VibWFuaWZlc3Q6IFwiYXBwbGljYXRpb24vbWFuaWZlc3QranNvblwiLFxyXG4gICAgICAgICAgICB3YXNtOiBcImFwcGxpY2F0aW9uL3dhc21cIixcclxuICAgICAgICAgICAgYXZpZjogXCJpbWFnZS9hdmlmXCIsXHJcbiAgICAgICAgICAgIHBkZjogXCJhcHBsaWNhdGlvbi9wZGZcIixcclxuICAgICAgICAgICAgbXAzOiBcImF1ZGlvL21wZWdcIixcclxuICAgICAgICAgICAgbXA0OiBcInZpZGVvL21wNFwiLFxyXG4gICAgICAgICAgICB3ZWJtOiBcInZpZGVvL3dlYm1cIlxyXG4gICAgICAgIH07XHJcblxyXG4gICAgICAgIGNvbnN0IG5hbWUgPSBub2RlUGF0aC5iYXNlbmFtZShmaWxlKTtcclxuICAgICAgICBjb25zdCBleHQgPSBuYW1lLmluY2x1ZGVzKFwiLlwiKSA/IChuYW1lLnNwbGl0KFwiLlwiKS5wb3AoKSA/PyBcIlwiKS50b0xvd2VyQ2FzZSgpIDogXCJcIjtcclxuICAgICAgICBjb25zdCBtaW1lID0gdHlwZXNbZXh0XSA/PyBcImFwcGxpY2F0aW9uL29jdGV0LXN0cmVhbVwiO1xyXG4gICAgICAgIGNvbnN0IGlzVGV4dCA9IG1pbWUuc3RhcnRzV2l0aChcInRleHQvXCIpIHx8IG1pbWUgPT0gXCJhcHBsaWNhdGlvbi9qc29uXCIgfHwgbWltZSA9PSBcImltYWdlL3N2Zyt4bWxcIiB8fFxyXG4gICAgICAgICAgICBtaW1lID09IFwiYXBwbGljYXRpb24veG1sXCIgfHwgbWltZSA9PSBcImFwcGxpY2F0aW9uL21hbmlmZXN0K2pzb25cIjtcclxuXHJcbiAgICAgICAgcmV0dXJuIGlzVGV4dCA/IGAke21pbWV9OyBjaGFyc2V0PXV0Zi04YCA6IG1pbWU7XHJcbiAgICB9XHJcblxyXG4gICAgY29sb3JTdGF0dXMoc3RhdHVzOiBpbnQpIHtcclxuICAgICAgICBjb25zdCB0ZXh0ID0gU3RyaW5nKHN0YXR1cyk7XHJcblxyXG4gICAgICAgIGlmICghcHJvY2Vzcy5zdGRvdXQuaXNUVFkpIHJldHVybiB0ZXh0O1xyXG5cclxuICAgICAgICBjb25zdCBlc2MgPSBTdHJpbmcuZnJvbUNoYXJDb2RlKDI3KTtcclxuICAgICAgICBsZXQgY29sb3IgPSBcIjMyXCI7XHJcblxyXG4gICAgICAgIGlmIChzdGF0dXMgPj0gNTAwKSBjb2xvciA9IFwiMzFcIjtcclxuICAgICAgICBlbHNlIGlmIChzdGF0dXMgPj0gNDAwKSBjb2xvciA9IFwiMzNcIjtcclxuICAgICAgICBlbHNlIGlmIChzdGF0dXMgPj0gMzAwKSBjb2xvciA9IFwiMzZcIjtcclxuXHJcbiAgICAgICAgcmV0dXJuIGAke2VzY31bJHtjb2xvcn1tJHt0ZXh0fSR7ZXNjfVswbWA7XHJcbiAgICB9XHJcblxyXG4gICAgYXBpKHBhdGg6IHN0cmluZywgaGFuZGxlcjogZnVuY3Rpb24sIG9wdGlvbnM/OiBvYmplY3QpIHtcclxuICAgICAgICBjb25zdCBsaW1pdCA9IG9wdGlvbnMgJiYgdHlwZW9mIG9wdGlvbnMubGltaXQgPT0gXCJudW1iZXJcIiAmJiBvcHRpb25zLmxpbWl0ID49IDAgPyBvcHRpb25zLmxpbWl0IDogbnVsbDtcclxuICAgICAgICB0aGlzLmFwaVJvdXRlc1twYXRoXSA9IHsgaGFuZGxlciwgbGltaXQgfTtcclxuICAgIH1cclxuXHJcbiAgICByZWRpcmVjdChwYXRoczogb2JqZWN0W10pIHtcclxuICAgICAgICBmb3IoY29uc3QgcGF0aCBvZiBwYXRocykge1xyXG4gICAgICAgICAgICBpZihlbXB0eSBwYXRoKSBjb250aW51ZVxyXG5cclxuICAgICAgICAgICAgUmVkaXJlY3RSb3V0ZS52ZXJpZnkocGF0aClcclxuXHJcbiAgICAgICAgICAgIGNvbnN0IGZyb20gPSBwYXRoLmZyb21cclxuICAgICAgICAgICAgY29uc3QgbG9jYXRpb24gPSBwYXRoLnRvLnJlcGxhY2UoL1teXFx4MjEtXFx4N0VdL2csIGNoID0+IGVuY29kZVVSSUNvbXBvbmVudChjaCkpXHJcblxyXG4gICAgICAgICAgICB0aGlzLmdldChmcm9tLCAocmVxLCByZXMpID0+IHtcclxuICAgICAgICAgICAgICAgIHJlcy53cml0ZUhlYWQoMzAyLCB7XHJcbiAgICAgICAgICAgICAgICAgICAgXCJMb2NhdGlvblwiOiBsb2NhdGlvbixcclxuICAgICAgICAgICAgICAgICAgICBcIkNvbnRlbnQtVHlwZVwiOiBcInRleHQvcGxhaW47IGNoYXJzZXQ9dXRmLThcIixcclxuICAgICAgICAgICAgICAgICAgICBcIkNhY2hlLUNvbnRyb2xcIjogXCJuby1zdG9yZVwiXHJcbiAgICAgICAgICAgICAgICB9KTtcclxuXHJcbiAgICAgICAgICAgICAgICByZXMuZW5kKGBSZWRpcmVjdGluZyB0byAke2xvY2F0aW9ufWApO1xyXG4gICAgICAgICAgICB9KVxyXG4gICAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICBzdGF0aWMocGF0aHM6IG9iamVjdFtdKSB7XHJcbiAgICAgICAgZm9yKGNvbnN0IHBhdGggb2YgcGF0aHMpIHtcclxuICAgICAgICAgICAgaWYoZW1wdHkgcGF0aCkgY29udGludWVcclxuXHJcbiAgICAgICAgICAgIFN0YXRpY1JvdXRlLnZlcmlmeShwYXRoKVxyXG5cclxuICAgICAgICAgICAgY29uc3QgZnJvbSA9IHBhdGguZnJvbVxyXG4gICAgICAgICAgICBjb25zdCB0byA9IHBhdGgudG9cclxuXHJcbiAgICAgICAgICAgIGNvbnN0IHJvb3QgPSBub2RlUGF0aC5yZXNvbHZlKHRvKTtcclxuXHJcbiAgICAgICAgICAgIGlmICghZnMuZXhpc3RzU3luYyhyb290KSkge1xyXG4gICAgICAgICAgICAgICAgbG9nKGBbU2xpbVNlcnZlcl0gU3RhdGljIHNldHVwIChcIiR7ZnJvbX1cIiAtPiBcIiR7dG99XCIpOiBkaXJlY3Rvcnkgbm90IGZvdW5kOiAke3RvfWApO1xyXG4gICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICB0aGlzLnN0YXRpY0RpcnMucHVzaCh7IHByZWZpeDogdGhpcy4jbW91bnRQcmVmaXgoZnJvbSksIGRpcjogdG8gfSk7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgICNtb3VudFByZWZpeChmcm9tOiBzdHJpbmcpIHtcclxuICAgICAgICBsZXQgcHJlZml4ID0gZnJvbS50cmltKCk7XHJcblxyXG4gICAgICAgIGlmICghcHJlZml4LnN0YXJ0c1dpdGgoXCIvXCIpKSBwcmVmaXggPSBcIi9cIiArIHByZWZpeDtcclxuICAgICAgICB3aGlsZSAocHJlZml4LmVuZHNXaXRoKFwiL1wiKSkgcHJlZml4ID0gcHJlZml4LnNsaWNlKDAsIC0xKTtcclxuXHJcbiAgICAgICAgcmV0dXJuIHByZWZpeDtcclxuICAgIH1cclxuXHJcbiAgICAjY2FjaGVDb250cm9sKCkge1xyXG4gICAgICAgIHJldHVybiB0aGlzLmRldiA/IFwibm8tc3RvcmVcIiA6IFwibm8tY2FjaGVcIjtcclxuICAgIH1cclxuXHJcbiAgICAjc2VuZChyZXMsIHN0YXR1czogaW50LCBib2R5OiBzdHJpbmcsIGhlYWRlcnM/OiBvYmplY3QpIHtcclxuICAgICAgICBpZiAocmVzLmhlYWRlcnNTZW50KSB7XHJcbiAgICAgICAgICAgIHRyeSB7IHJlcy5lbmQoKTsgfSBjYXRjaCAoeCkge31cclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgcmVzLndyaXRlSGVhZChzdGF0dXMsIHtcclxuICAgICAgICAgICAgXCJDb250ZW50LVR5cGVcIjogXCJ0ZXh0L3BsYWluOyBjaGFyc2V0PXV0Zi04XCIsXHJcbiAgICAgICAgICAgIFwiQ2FjaGUtQ29udHJvbFwiOiBcIm5vLXN0b3JlXCIsXHJcbiAgICAgICAgICAgIC4uLihoZWFkZXJzID8/IHt9KVxyXG4gICAgICAgIH0pO1xyXG4gICAgICAgIHJlcy5lbmQoYm9keSk7XHJcbiAgICB9XHJcblxyXG4gICAgI3J1blJvdXRlKHJvdXRlLCByZXEsIHJlcywgcGFyYW1zKSB7XHJcbiAgICAgICAgY29uc3QgZmFpbGVkID0gZSA9PiB7XHJcbiAgICAgICAgICAgIGVycm9yKGBbU2xpbVNlcnZlcl0gJHtyZXEubWV0aG9kfSAke3JlcS51cmx9IGZhaWxlZDpgLCBlICYmIGUuc3RhY2sgPyBlLnN0YWNrIDogZSk7XHJcbiAgICAgICAgICAgIHRoaXMuI3NlbmQocmVzLCA1MDAsIFwiNTAwIEludGVybmFsIFNlcnZlciBFcnJvclwiKTtcclxuICAgICAgICB9O1xyXG5cclxuICAgICAgICB0cnkge1xyXG4gICAgICAgICAgICBjb25zdCByZXN1bHQgPSByb3V0ZS5jYWxsYmFjayhyZXEsIHJlcywgcGFyYW1zKTtcclxuXHJcbiAgICAgICAgICAgIGlmIChyZXN1bHQgJiYgdHlwZW9mIHJlc3VsdC50aGVuID09IFwiZnVuY3Rpb25cIikgcmVzdWx0LnRoZW4obnVsbCwgZmFpbGVkKTtcclxuICAgICAgICB9IGNhdGNoIChlKSB7XHJcbiAgICAgICAgICAgIGZhaWxlZChlKTtcclxuICAgICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgI3JlbG9hZChyZXEsIHJlcykge1xyXG4gICAgICAgIHJlcy53cml0ZUhlYWQoMjAwLCB7XHJcbiAgICAgICAgICAgIFwiQ29udGVudC1UeXBlXCI6IFwidGV4dC9ldmVudC1zdHJlYW1cIixcclxuICAgICAgICAgICAgXCJDYWNoZS1Db250cm9sXCI6IFwibm8tY2FjaGVcIixcclxuICAgICAgICAgICAgXCJDb25uZWN0aW9uXCI6IFwia2VlcC1hbGl2ZVwiXHJcbiAgICAgICAgfSk7XHJcblxyXG4gICAgICAgIHJlcy53cml0ZShcInJldHJ5OiAzMDBcXG5cXG5cIik7XHJcblxyXG4gICAgICAgIHRoaXMuY2xpZW50cy5wdXNoKHJlcyk7XHJcblxyXG4gICAgICAgIHJlcS5vbihcImNsb3NlXCIsICgpID0+IHtcclxuICAgICAgICAgICAgdGhpcy5jbGllbnRzID0gdGhpcy5jbGllbnRzLmZpbHRlcih4ID0+IHggIT09IHJlcyk7XHJcbiAgICAgICAgfSk7XHJcbiAgICB9XHJcblxyXG4gICAgI3NlbmRGaWxlKHJlcSwgcmVzLCBmaWxlOiBzdHJpbmcsIHN0YXQpIHtcclxuICAgICAgICBjb25zdCBzaXplID0gc3RhdC5zaXplO1xyXG4gICAgICAgIGNvbnN0IGV0YWcgPSBgVy9cIiR7c2l6ZS50b1N0cmluZygxNil9LSR7TWF0aC5mbG9vcihzdGF0Lm10aW1lTXMpLnRvU3RyaW5nKDE2KX1cImA7XHJcbiAgICAgICAgY29uc3QgbGFzdE1vZGlmaWVkID0gbmV3IERhdGUoc3RhdC5tdGltZU1zKS50b1VUQ1N0cmluZygpO1xyXG4gICAgICAgIGNvbnN0IGhlYWRlcnM6IG9iamVjdCA9IHtcclxuICAgICAgICAgICAgXCJDb250ZW50LVR5cGVcIjogdGhpcy5jb250ZW50VHlwZShmaWxlKSxcclxuICAgICAgICAgICAgXCJDYWNoZS1Db250cm9sXCI6IHRoaXMuI2NhY2hlQ29udHJvbCgpLFxyXG4gICAgICAgICAgICBcIkVUYWdcIjogZXRhZyxcclxuICAgICAgICAgICAgXCJMYXN0LU1vZGlmaWVkXCI6IGxhc3RNb2RpZmllZCxcclxuICAgICAgICAgICAgXCJBY2NlcHQtUmFuZ2VzXCI6IFwiYnl0ZXNcIlxyXG4gICAgICAgIH07XHJcblxyXG4gICAgICAgIGNvbnN0IG1hdGNoID0gcmVxLmhlYWRlcnNbXCJpZi1ub25lLW1hdGNoXCJdO1xyXG4gICAgICAgIGNvbnN0IHNpbmNlID0gcmVxLmhlYWRlcnNbXCJpZi1tb2RpZmllZC1zaW5jZVwiXTtcclxuICAgICAgICBsZXQgZnJlc2ggPSBmYWxzZTtcclxuXHJcbiAgICAgICAgaWYgKHR5cGVvZiBtYXRjaCA9PSBcInN0cmluZ1wiKSB7XHJcbiAgICAgICAgICAgIGZyZXNoID0gbWF0Y2guc3BsaXQoXCIsXCIpLm1hcCh0YWcgPT4gdGFnLnRyaW0oKSkuc29tZSh0YWcgPT4gdGFnID09IFwiKlwiIHx8IHRhZyA9PSBldGFnIHx8IHRhZyA9PSBldGFnLnNsaWNlKDIpKTtcclxuICAgICAgICB9IGVsc2UgaWYgKHR5cGVvZiBzaW5jZSA9PSBcInN0cmluZ1wiKSB7XHJcbiAgICAgICAgICAgIGNvbnN0IHRpbWUgPSBEYXRlLnBhcnNlKHNpbmNlKTtcclxuICAgICAgICAgICAgZnJlc2ggPSAhTnVtYmVyLmlzTmFOKHRpbWUpICYmIHRpbWUgPj0gTWF0aC5mbG9vcihzdGF0Lm10aW1lTXMgLyAxMDAwKSAqIDEwMDA7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAoZnJlc2gpIHtcclxuICAgICAgICAgICAgcmVzLndyaXRlSGVhZCgzMDQsIHsgXCJFVGFnXCI6IGV0YWcsIFwiTGFzdC1Nb2RpZmllZFwiOiBsYXN0TW9kaWZpZWQsIFwiQ2FjaGUtQ29udHJvbFwiOiB0aGlzLiNjYWNoZUNvbnRyb2woKSB9KTtcclxuICAgICAgICAgICAgcmVzLmVuZCgpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBsZXQgc3RhcnQgPSAwO1xyXG4gICAgICAgIGxldCBlbmQgPSBzaXplIC0gMTtcclxuICAgICAgICBsZXQgc3RhdHVzID0gMjAwO1xyXG4gICAgICAgIGNvbnN0IHJhbmdlID0gcmVxLmhlYWRlcnMucmFuZ2U7XHJcblxyXG4gICAgICAgIGlmICh0eXBlb2YgcmFuZ2UgPT0gXCJzdHJpbmdcIikge1xyXG4gICAgICAgICAgICBjb25zdCBmb3VuZCA9IC9eYnl0ZXM9KFxcZCopLShcXGQqKSQvLmV4ZWMocmFuZ2UudHJpbSgpKTtcclxuXHJcbiAgICAgICAgICAgIGlmIChmb3VuZCAmJiAoZm91bmRbMV0gIT0gXCJcIiB8fCBmb3VuZFsyXSAhPSBcIlwiKSkge1xyXG4gICAgICAgICAgICAgICAgaWYgKGZvdW5kWzFdID09IFwiXCIpIHtcclxuICAgICAgICAgICAgICAgICAgICBzdGFydCA9IE1hdGgubWF4KDAsIHNpemUgLSBOdW1iZXIoZm91bmRbMl0pKTtcclxuICAgICAgICAgICAgICAgICAgICBpZiAoTnVtYmVyKGZvdW5kWzJdKSA9PSAwKSBzdGFydCA9IHNpemU7XHJcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICAgICAgICAgIHN0YXJ0ID0gTnVtYmVyKGZvdW5kWzFdKTtcclxuICAgICAgICAgICAgICAgICAgICBpZiAoZm91bmRbMl0gIT0gXCJcIikgZW5kID0gTWF0aC5taW4oTnVtYmVyKGZvdW5kWzJdKSwgc2l6ZSAtIDEpO1xyXG4gICAgICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgICAgIGlmIChzdGFydCA+PSBzaXplIHx8IHN0YXJ0ID4gZW5kKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgcmVzLndyaXRlSGVhZCg0MTYsIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgXCJDb250ZW50LVJhbmdlXCI6IGBieXRlcyAqLyR7c2l6ZX1gLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICBcIkNvbnRlbnQtVHlwZVwiOiBcInRleHQvcGxhaW47IGNoYXJzZXQ9dXRmLThcIixcclxuICAgICAgICAgICAgICAgICAgICAgICAgXCJDYWNoZS1Db250cm9sXCI6IFwibm8tc3RvcmVcIlxyXG4gICAgICAgICAgICAgICAgICAgIH0pO1xyXG4gICAgICAgICAgICAgICAgICAgIHJlcy5lbmQoXCI0MTYgUmFuZ2UgTm90IFNhdGlzZmlhYmxlXCIpO1xyXG4gICAgICAgICAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgICAgICBzdGF0dXMgPSAyMDY7XHJcbiAgICAgICAgICAgICAgICBoZWFkZXJzW1wiQ29udGVudC1SYW5nZVwiXSA9IGBieXRlcyAke3N0YXJ0fS0ke2VuZH0vJHtzaXplfWA7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGhlYWRlcnNbXCJDb250ZW50LUxlbmd0aFwiXSA9IHNpemUgPT0gMCA/IDAgOiBlbmQgLSBzdGFydCArIDE7XHJcbiAgICAgICAgcmVzLndyaXRlSGVhZChzdGF0dXMsIGhlYWRlcnMpO1xyXG5cclxuICAgICAgICBpZiAocmVxLm1ldGhvZCA9PSBcIkhFQURcIiB8fCBzaXplID09IDApIHtcclxuICAgICAgICAgICAgcmVzLmVuZCgpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBjb25zdCBzdHJlYW0gPSBmcy5jcmVhdGVSZWFkU3RyZWFtKGZpbGUsIHsgc3RhcnQsIGVuZCB9KTtcclxuXHJcbiAgICAgICAgc3RyZWFtLm9uKFwiZXJyb3JcIiwgZSA9PiB7XHJcbiAgICAgICAgICAgIGVycm9yKGBbU2xpbVNlcnZlcl0gQ2FuJ3QgcmVhZCAke2ZpbGV9OmAsIGUgJiYgZS5tZXNzYWdlID8gZS5tZXNzYWdlIDogZSk7XHJcbiAgICAgICAgICAgIHJlcy5kZXN0cm95KCk7XHJcbiAgICAgICAgfSk7XHJcblxyXG4gICAgICAgIHN0cmVhbS5waXBlKHJlcyk7XHJcbiAgICB9XHJcblxyXG4gICAgI3NlcnZlRmlsZShyZXEsIHJlcywgZmlsZVBhdGg6IHN0cmluZywgYWxsb3dJbmRleDogYm9vbCkge1xyXG4gICAgICAgIGNvbnN0IG5vdEZvdW5kID0gKCkgPT4gdGhpcy4jc2VuZChyZXMsIDQwNCwgXCI0MDQgTm90IEZvdW5kXCIpO1xyXG5cclxuICAgICAgICBmcy5wcm9taXNlcy5zdGF0KGZpbGVQYXRoKS50aGVuKHN0YXQgPT4ge1xyXG4gICAgICAgICAgICBpZiAoc3RhdC5pc0ZpbGUoKSkge1xyXG4gICAgICAgICAgICAgICAgdGhpcy4jc2VuZEZpbGUocmVxLCByZXMsIGZpbGVQYXRoLCBzdGF0KTtcclxuICAgICAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgaWYgKCFzdGF0LmlzRGlyZWN0b3J5KCkgfHwgIWFsbG93SW5kZXgpIHtcclxuICAgICAgICAgICAgICAgIG5vdEZvdW5kKCk7XHJcbiAgICAgICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgIGNvbnN0IHF1ZXN0aW9uID0gcmVxLnVybC5pbmRleE9mKFwiP1wiKTtcclxuICAgICAgICAgICAgY29uc3QgcGF0aG5hbWUgPSBxdWVzdGlvbiA9PSAtMSA/IHJlcS51cmwgOiByZXEudXJsLnNsaWNlKDAsIHF1ZXN0aW9uKTtcclxuICAgICAgICAgICAgY29uc3QgcXVlcnkgPSBxdWVzdGlvbiA9PSAtMSA/IFwiXCIgOiByZXEudXJsLnNsaWNlKHF1ZXN0aW9uKTtcclxuXHJcbiAgICAgICAgICAgIGlmICghcGF0aG5hbWUuZW5kc1dpdGgoXCIvXCIpKSB7XHJcbiAgICAgICAgICAgICAgICByZXMud3JpdGVIZWFkKDMwMSwge1xyXG4gICAgICAgICAgICAgICAgICAgIFwiTG9jYXRpb25cIjogXCIvXCIgKyBwYXRobmFtZS5yZXBsYWNlKC9eXFwvKy8sIFwiXCIpICsgXCIvXCIgKyBxdWVyeSxcclxuICAgICAgICAgICAgICAgICAgICBcIkNvbnRlbnQtVHlwZVwiOiBcInRleHQvcGxhaW47IGNoYXJzZXQ9dXRmLThcIixcclxuICAgICAgICAgICAgICAgICAgICBcIkNhY2hlLUNvbnRyb2xcIjogdGhpcy4jY2FjaGVDb250cm9sKClcclxuICAgICAgICAgICAgICAgIH0pO1xyXG4gICAgICAgICAgICAgICAgcmVzLmVuZCgpO1xyXG4gICAgICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICBjb25zdCBpbmRleCA9IG5vZGVQYXRoLmpvaW4oZmlsZVBhdGgsIFwiaW5kZXguaHRtbFwiKTtcclxuXHJcbiAgICAgICAgICAgIHJldHVybiBmcy5wcm9taXNlcy5zdGF0KGluZGV4KS50aGVuKGluZGV4U3RhdCA9PiB7XHJcbiAgICAgICAgICAgICAgICBpZiAoaW5kZXhTdGF0LmlzRmlsZSgpKSB0aGlzLiNzZW5kRmlsZShyZXEsIHJlcywgaW5kZXgsIGluZGV4U3RhdCk7XHJcbiAgICAgICAgICAgICAgICBlbHNlIG5vdEZvdW5kKCk7XHJcbiAgICAgICAgICAgIH0pO1xyXG4gICAgICAgIH0pLmNhdGNoKCgpID0+IG5vdEZvdW5kKCkpO1xyXG4gICAgfVxyXG5cclxuICAgICNzZXJ2ZVN0YXRpYyhtb3VudCwgdXJsOiBzdHJpbmcsIHJlcSwgcmVzKSB7XHJcbiAgICAgICAgbGV0IHJlbGF0aXZlID0gdXJsLnNsaWNlKG1vdW50LnByZWZpeC5sZW5ndGgpO1xyXG5cclxuICAgICAgICB0cnkge1xyXG4gICAgICAgICAgICByZWxhdGl2ZSA9IGRlY29kZVVSSUNvbXBvbmVudChyZWxhdGl2ZSk7XHJcbiAgICAgICAgfSBjYXRjaCAoZSkge1xyXG4gICAgICAgICAgICB0aGlzLiNzZW5kKHJlcywgNDAwLCBcIjQwMCBCYWQgUmVxdWVzdFwiKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKHJlbGF0aXZlLmluY2x1ZGVzKFwiXFwwXCIpKSB7XHJcbiAgICAgICAgICAgIHRoaXMuI3NlbmQocmVzLCA0MDAsIFwiNDAwIEJhZCBSZXF1ZXN0XCIpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB3aGlsZSAocmVsYXRpdmUuc3RhcnRzV2l0aChcIi9cIikgfHwgcmVsYXRpdmUuc3RhcnRzV2l0aChcIlxcXFxcIikpIHJlbGF0aXZlID0gcmVsYXRpdmUuc2xpY2UoMSk7XHJcblxyXG4gICAgICAgIGNvbnN0IHJvb3QgPSBub2RlUGF0aC5yZXNvbHZlKG1vdW50LmRpcik7XHJcbiAgICAgICAgY29uc3QgZmlsZVBhdGggPSBub2RlUGF0aC5yZXNvbHZlKHJvb3QsIHJlbGF0aXZlKTtcclxuXHJcbiAgICAgICAgaWYgKGZpbGVQYXRoICE9IHJvb3QgJiYgIWZpbGVQYXRoLnN0YXJ0c1dpdGgocm9vdCArIG5vZGVQYXRoLnNlcCkpIHtcclxuICAgICAgICAgICAgdGhpcy4jc2VuZChyZXMsIDQwMywgXCI0MDMgRm9yYmlkZGVuXCIpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAobW91bnQuY2xpZW50KSB7XHJcbiAgICAgICAgICAgIGNvbnN0IHJlbCA9IG5vZGVQYXRoLnJlbGF0aXZlKHJvb3QsIGZpbGVQYXRoKS5zcGxpdChub2RlUGF0aC5zZXApLmpvaW4oXCIvXCIpO1xyXG4gICAgICAgICAgICBsZXQgYWxsb3dlZCA9IGZhbHNlO1xyXG5cclxuICAgICAgICAgICAgdHJ5IHtcclxuICAgICAgICAgICAgICAgIGFsbG93ZWQgPSB0aGlzLiNpc0NsaWVudEZpbGUocmVsKTtcclxuICAgICAgICAgICAgfSBjYXRjaCAoZSkge1xyXG4gICAgICAgICAgICAgICAgdGhpcy4jc2VuZChyZXMsIDUwMCwgXCI1MDAgSW50ZXJuYWwgU2VydmVyIEVycm9yXCIpO1xyXG4gICAgICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICBpZiAoIWFsbG93ZWQpIHtcclxuICAgICAgICAgICAgICAgIHRoaXMuI3NlbmQocmVzLCA0MDQsIFwiNDA0IE5vdCBGb3VuZFwiKTtcclxuICAgICAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy4jc2VydmVGaWxlKHJlcSwgcmVzLCBmaWxlUGF0aCwgIW1vdW50LmNsaWVudCk7XHJcbiAgICB9XHJcblxyXG4gICAgI2hhbmRsZUFwaShhcGksIHJlcSwgcmVzKSB7XHJcbiAgICAgICAgY29uc3QgbGltaXQgPSBhcGkubGltaXQgPz8gdGhpcy5ib2R5TGltaXQ7XHJcbiAgICAgICAgY29uc3QgZGVjbGFyZWQgPSBOdW1iZXIocmVxLmhlYWRlcnNbXCJjb250ZW50LWxlbmd0aFwiXSk7XHJcbiAgICAgICAgbGV0IHJlamVjdGVkID0gZmFsc2U7XHJcblxyXG4gICAgICAgIGNvbnN0IHRvb0xhcmdlID0gKCkgPT4ge1xyXG4gICAgICAgICAgICByZWplY3RlZCA9IHRydWU7XHJcbiAgICAgICAgICAgIHJlcy53cml0ZUhlYWQoNDEzLCB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvbjsgY2hhcnNldD11dGYtOFwiIH0pO1xyXG4gICAgICAgICAgICByZXMuZW5kKEpTT04uc3RyaW5naWZ5KHsgZXJyb3I6IGBSZXF1ZXN0IGJvZHkgaXMgbGFyZ2VyIHRoYW4gJHtsaW1pdH0gYnl0ZXNgIH0pKTtcclxuICAgICAgICAgICAgcmVxLnJlc3VtZSgpO1xyXG4gICAgICAgIH07XHJcblxyXG4gICAgICAgIGlmIChOdW1iZXIuaXNGaW5pdGUoZGVjbGFyZWQpICYmIGRlY2xhcmVkID4gbGltaXQpIHtcclxuICAgICAgICAgICAgdG9vTGFyZ2UoKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgY29uc3QgY2h1bmtzID0gW107XHJcbiAgICAgICAgbGV0IHNpemUgPSAwO1xyXG5cclxuICAgICAgICByZXEub24oXCJkYXRhXCIsIGNodW5rID0+IHtcclxuICAgICAgICAgICAgaWYgKHJlamVjdGVkKSByZXR1cm47XHJcblxyXG4gICAgICAgICAgICBzaXplICs9IGNodW5rLmxlbmd0aDtcclxuXHJcbiAgICAgICAgICAgIGlmIChzaXplID4gbGltaXQpIHtcclxuICAgICAgICAgICAgICAgIGNodW5rcy5sZW5ndGggPSAwO1xyXG4gICAgICAgICAgICAgICAgdG9vTGFyZ2UoKTtcclxuICAgICAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgY2h1bmtzLnB1c2goY2h1bmspO1xyXG4gICAgICAgIH0pO1xyXG5cclxuICAgICAgICByZXEub24oXCJlbmRcIiwgYXN5bmMgKCkgPT4ge1xyXG4gICAgICAgICAgICBpZiAocmVqZWN0ZWQpIHJldHVybjtcclxuXHJcbiAgICAgICAgICAgIGNvbnN0IGJvZHkgPSBCdWZmZXIuY29uY2F0KGNodW5rcykudG9TdHJpbmcoXCJ1dGY4XCIpO1xyXG4gICAgICAgICAgICBsZXQgZGF0YSA9IG51bGw7XHJcblxyXG4gICAgICAgICAgICBpZiAoYm9keSkge1xyXG4gICAgICAgICAgICAgICAgdHJ5IHtcclxuICAgICAgICAgICAgICAgICAgICBkYXRhID0gSlNPTi5wYXJzZShib2R5KTtcclxuICAgICAgICAgICAgICAgIH0gY2F0Y2ggKGUpIHtcclxuICAgICAgICAgICAgICAgICAgICByZXMud3JpdGVIZWFkKDQwMCwgeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb247IGNoYXJzZXQ9dXRmLThcIiB9KTtcclxuICAgICAgICAgICAgICAgICAgICByZXMuZW5kKEpTT04uc3RyaW5naWZ5KHsgZXJyb3I6IFwiSW52YWxpZCBKU09OIGJvZHlcIiB9KSk7XHJcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICB0cnkge1xyXG4gICAgICAgICAgICAgICAgY29uc3QgcmVzdWx0ID0gYXdhaXQgYXBpLmhhbmRsZXIoZGF0YSwgcmVxKTtcclxuICAgICAgICAgICAgICAgIHJlcy53cml0ZUhlYWQoMjAwLCB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvbjsgY2hhcnNldD11dGYtOFwiIH0pO1xyXG4gICAgICAgICAgICAgICAgcmVzLmVuZChKU09OLnN0cmluZ2lmeShyZXN1bHQgPz8gbnVsbCkpO1xyXG4gICAgICAgICAgICB9IGNhdGNoIChlKSB7XHJcbiAgICAgICAgICAgICAgICBlcnJvcihgW1NsaW1TZXJ2ZXJdICR7cmVxLm1ldGhvZH0gJHtyZXEudXJsfSBmYWlsZWQ6YCwgZSAmJiBlLnN0YWNrID8gZS5zdGFjayA6IGUpO1xyXG4gICAgICAgICAgICAgICAgaWYgKHJlcy5oZWFkZXJzU2VudCkge1xyXG4gICAgICAgICAgICAgICAgICAgIHRyeSB7IHJlcy5lbmQoKTsgfSBjYXRjaCAoeCkge31cclxuICAgICAgICAgICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICByZXMud3JpdGVIZWFkKDUwMCwgeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb247IGNoYXJzZXQ9dXRmLThcIiB9KTtcclxuICAgICAgICAgICAgICAgIHJlcy5lbmQoSlNPTi5zdHJpbmdpZnkoeyBlcnJvcjogZSAmJiBlLm1lc3NhZ2UgPyBlLm1lc3NhZ2UgOiBTdHJpbmcoZSkgfSkpO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfSk7XHJcbiAgICB9XHJcblxyXG4gICAgI2hhbmRsZShyZXEsIHJlcykge1xyXG4gICAgICAgIGNvbnN0IHVybCA9IHJlcS51cmwuc3BsaXQoXCI/XCIpWzBdO1xyXG4gICAgICAgIGNvbnN0IHJlYWRhYmxlID0gcmVxLm1ldGhvZCA9PSBcIkdFVFwiIHx8IHJlcS5tZXRob2QgPT0gXCJIRUFEXCI7XHJcblxyXG4gICAgICAgIGlmICh1cmwgPT0gXCIvX19zbGltX3JlbG9hZF9fXCIpIHtcclxuICAgICAgICAgICAgaWYgKHRoaXMuZGV2ICYmIHJlYWRhYmxlKSB0aGlzLiNyZWxvYWQocmVxLCByZXMpO1xyXG4gICAgICAgICAgICBlbHNlIHRoaXMuI3NlbmQocmVzLCA0MDQsIFwiNDA0IE5vdCBGb3VuZFwiKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKHRoaXMuZGV2KSB7XHJcbiAgICAgICAgICAgIGNvbnN0IHN0YXJ0ZWQgPSBEYXRlLm5vdygpO1xyXG5cclxuICAgICAgICAgICAgcmVzLm9uKFwiZmluaXNoXCIsICgpID0+IHtcclxuICAgICAgICAgICAgICAgIGNvbnN0IG1zID0gRGF0ZS5ub3coKSAtIHN0YXJ0ZWQ7XHJcbiAgICAgICAgICAgICAgICBsb2coYCR7cmVxLm1ldGhvZH0gJHtyZXEudXJsfSAke3RoaXMuY29sb3JTdGF0dXMocmVzLnN0YXR1c0NvZGUpfSBpbiAke21zfW1zYCk7XHJcbiAgICAgICAgICAgIH0pO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgbGV0IHJvdXRlZCA9IGZhbHNlO1xyXG5cclxuICAgICAgICBmb3IgKGNvbnN0IHJvdXRlIG9mIHRoaXMucm91dGVzKSB7XHJcbiAgICAgICAgICAgIGlmIChyb3V0ZS5yZXN0KSBjb250aW51ZTtcclxuICAgICAgICAgICAgY29uc3QgbWF0Y2ggPSB1cmwubWF0Y2gocm91dGUucmVnZXgpO1xyXG5cclxuICAgICAgICAgICAgaWYgKCFtYXRjaCkgY29udGludWU7XHJcblxyXG4gICAgICAgICAgICBpZiAoIXJlYWRhYmxlKSB7XHJcbiAgICAgICAgICAgICAgICByb3V0ZWQgPSB0cnVlO1xyXG4gICAgICAgICAgICAgICAgYnJlYWs7XHJcbiAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgIGNvbnN0IHBhcmFtczogb2JqZWN0ID0ge307XHJcblxyXG4gICAgICAgICAgICB0cnkge1xyXG4gICAgICAgICAgICAgICAgcm91dGUua2V5cy5mb3JFYWNoKChrZXksIGkpID0+IHtcclxuICAgICAgICAgICAgICAgICAgICBwYXJhbXNba2V5XSA9IGRlY29kZVVSSUNvbXBvbmVudChtYXRjaFtpICsgMV0pO1xyXG4gICAgICAgICAgICAgICAgfSk7XHJcbiAgICAgICAgICAgIH0gY2F0Y2ggKGUpIHtcclxuICAgICAgICAgICAgICAgIHRoaXMuI3NlbmQocmVzLCA0MDAsIFwiNDAwIEJhZCBSZXF1ZXN0XCIpO1xyXG4gICAgICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICB0aGlzLiNydW5Sb3V0ZShyb3V0ZSwgcmVxLCByZXMsIHBhcmFtcyk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGNvbnN0IGFwaVJvdXRlID0gT2JqZWN0Lmhhc093bih0aGlzLmFwaVJvdXRlcywgdXJsKSA/IHRoaXMuYXBpUm91dGVzW3VybF0gOiBudWxsO1xyXG5cclxuICAgICAgICBpZiAoYXBpUm91dGUpIHtcclxuICAgICAgICAgICAgdGhpcy4jaGFuZGxlQXBpKGFwaVJvdXRlLCByZXEsIHJlcyk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmIChyb3V0ZWQpIHtcclxuICAgICAgICAgICAgdGhpcy4jc2VuZChyZXMsIDQwNSwgXCI0MDUgTWV0aG9kIE5vdCBBbGxvd2VkXCIsIHsgXCJBbGxvd1wiOiBcIkdFVCwgSEVBRFwiIH0pO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBjb25zdCBtb3VudHMgPSBbLi4udGhpcy5zdGF0aWNEaXJzXS5zb3J0KChhLCBiKSA9PiBiLnByZWZpeC5sZW5ndGggLSBhLnByZWZpeC5sZW5ndGgpO1xyXG5cclxuICAgICAgICBmb3IgKGNvbnN0IG1vdW50IG9mIG1vdW50cykge1xyXG4gICAgICAgICAgICBpZiAodXJsID09IG1vdW50LnByZWZpeCB8fCB1cmwuc3RhcnRzV2l0aChtb3VudC5wcmVmaXggKyBcIi9cIikpIHtcclxuICAgICAgICAgICAgICAgIGlmICghcmVhZGFibGUpIHtcclxuICAgICAgICAgICAgICAgICAgICB0aGlzLiNzZW5kKHJlcywgNDA1LCBcIjQwNSBNZXRob2QgTm90IEFsbG93ZWRcIiwgeyBcIkFsbG93XCI6IFwiR0VULCBIRUFEXCIgfSk7XHJcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgICAgIHRoaXMuI3NlcnZlU3RhdGljKG1vdW50LCB1cmwsIHJlcSwgcmVzKTtcclxuICAgICAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgZm9yIChjb25zdCByb3V0ZSBvZiB0aGlzLnJvdXRlcykge1xyXG4gICAgICAgICAgICBpZiAoIXJvdXRlLnJlc3QgfHwgIXJlYWRhYmxlKSBjb250aW51ZTtcclxuICAgICAgICAgICAgY29uc3QgbWF0Y2ggPSB1cmwubWF0Y2gocm91dGUucmVnZXgpO1xyXG4gICAgICAgICAgICBpZiAoIW1hdGNoKSBjb250aW51ZTtcclxuICAgICAgICAgICAgY29uc3QgcGFyYW1zOiBvYmplY3QgPSB7fTtcclxuICAgICAgICAgICAgdHJ5IHtcclxuICAgICAgICAgICAgICAgIHJvdXRlLmtleXMuZm9yRWFjaCgoa2V5LCBpKSA9PiB7XHJcbiAgICAgICAgICAgICAgICAgICAgcGFyYW1zW2tleV0gPSBkZWNvZGVVUklDb21wb25lbnQobWF0Y2hbaSArIDFdKTtcclxuICAgICAgICAgICAgICAgIH0pO1xyXG4gICAgICAgICAgICB9IGNhdGNoIChlKSB7XHJcbiAgICAgICAgICAgICAgICB0aGlzLiNzZW5kKHJlcywgNDAwLCBcIjQwMCBCYWQgUmVxdWVzdFwiKTtcclxuICAgICAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICB0aGlzLiNydW5Sb3V0ZShyb3V0ZSwgcmVxLCByZXMsIHBhcmFtcyk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuI3NlbmQocmVzLCA0MDQsIFwiNDA0IE5vdCBGb3VuZFwiKTtcclxuICAgIH1cclxuXHJcbiAgICBzdGFydCgpIHtcclxuICAgICAgICB0aGlzLmh0dHBTZXJ2ZXIgPSBodHRwLmNyZWF0ZVNlcnZlcigocmVxLCByZXMpID0+IHtcclxuICAgICAgICAgICAgdHJ5IHtcclxuICAgICAgICAgICAgICAgIHRoaXMuI2hhbmRsZShyZXEsIHJlcyk7XHJcbiAgICAgICAgICAgIH0gY2F0Y2ggKGUpIHtcclxuICAgICAgICAgICAgICAgIGVycm9yKGBbU2xpbVNlcnZlcl0gJHtyZXEubWV0aG9kfSAke3JlcS51cmx9IGZhaWxlZDpgLCBlICYmIGUuc3RhY2sgPyBlLnN0YWNrIDogZSk7XHJcbiAgICAgICAgICAgICAgICB0aGlzLiNzZW5kKHJlcywgNTAwLCBcIjUwMCBJbnRlcm5hbCBTZXJ2ZXIgRXJyb3JcIik7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9KTtcclxuXHJcbiAgICAgICAgdGhpcy5odHRwU2VydmVyLm9uKFwiZXJyb3JcIiwgKGVycikgPT4ge1xyXG4gICAgICAgICAgICBpZiAoZXJyICYmIGVyci5jb2RlID09IFwiRUFERFJJTlVTRVwiKSB7XHJcbiAgICAgICAgICAgICAgICBlcnJvcihgUG9ydCAke3RoaXMucG9ydH0gaXMgYWxyZWFkeSBpbiB1c2Ug4oCUIGFub3RoZXIgc2VydmVyIChvciBhIHByZXZpb3VzIHJ1bikgaXMgc3RpbGwgaG9sZGluZyBpdC5gKTtcclxuICAgICAgICAgICAgICAgIHByb2Nlc3MuZXhpdCgxKTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICB0aHJvdyBlcnI7XHJcbiAgICAgICAgfSk7XHJcblxyXG4gICAgICAgIHRoaXMuaHR0cFNlcnZlci5saXN0ZW4odGhpcy5wb3J0LCAoKSA9PiB7XHJcbiAgICAgICAgICAgIGxvZyhgaHR0cDovL2xvY2FsaG9zdDoke3RoaXMucG9ydH1gKTtcclxuICAgICAgICB9KTtcclxuXHJcbiAgICAgICAgaWYgKHRoaXMuZGV2ICYmIHByb2Nlc3Muc2VuZCkge1xyXG4gICAgICAgICAgICBwcm9jZXNzLm9uKFwibWVzc2FnZVwiLCBtZXNzYWdlID0+IHtcclxuICAgICAgICAgICAgICAgIGlmICghbWVzc2FnZSB8fCB0eXBlb2YgbWVzc2FnZS5zbGltQ3NzICE9IFwic3RyaW5nXCIpIHJldHVyblxyXG4gICAgICAgICAgICAgICAgY29uc3QgZXZlbnQgPSBgZXZlbnQ6IGNzc1xcbmRhdGE6ICR7SlNPTi5zdHJpbmdpZnkobWVzc2FnZS5zbGltQ3NzKX1cXG5cXG5gXHJcbiAgICAgICAgICAgICAgICB0aGlzLmNsaWVudHMuZm9yRWFjaChjbGllbnQgPT4gY2xpZW50LndyaXRlKGV2ZW50KSlcclxuICAgICAgICAgICAgfSlcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuI2luc3RhbGxTaHV0ZG93bigpO1xyXG4gICAgfVxyXG5cclxuICAgIHN0b3AoKSB7XHJcbiAgICAgICAgZm9yIChjb25zdCByZXMgb2YgdGhpcy5jbGllbnRzKSB7XHJcbiAgICAgICAgICAgIHRyeSB7IHJlcy5lbmQoKTsgfSBjYXRjaCAoZSkge31cclxuICAgICAgICB9XHJcbiAgICAgICAgdGhpcy5jbGllbnRzID0gW107XHJcblxyXG4gICAgICAgIGlmICh0aGlzLmh0dHBTZXJ2ZXIpIHtcclxuICAgICAgICAgICAgaWYgKHR5cGVvZiB0aGlzLmh0dHBTZXJ2ZXIuY2xvc2VBbGxDb25uZWN0aW9ucyA9PSBcImZ1bmN0aW9uXCIpIHtcclxuICAgICAgICAgICAgICAgIHRoaXMuaHR0cFNlcnZlci5jbG9zZUFsbENvbm5lY3Rpb25zKCk7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgdGhpcy5odHRwU2VydmVyLmNsb3NlKCk7XHJcbiAgICAgICAgICAgIHRoaXMuaHR0cFNlcnZlciA9IG51bGw7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgICNpbnN0YWxsU2h1dGRvd24oKSB7XHJcbiAgICAgICAgaWYgKHRoaXMuc2h1dGRvd25JbnN0YWxsZWQpIHJldHVybjtcclxuICAgICAgICB0aGlzLnNodXRkb3duSW5zdGFsbGVkID0gdHJ1ZTtcclxuXHJcbiAgICAgICAgY29uc3Qgc2h1dGRvd24gPSAoKSA9PiB7XHJcbiAgICAgICAgICAgIHRoaXMuc3RvcCgpO1xyXG4gICAgICAgICAgICBwcm9jZXNzLmV4aXQoMCk7XHJcbiAgICAgICAgfTtcclxuXHJcbiAgICAgICAgcHJvY2Vzcy5vbihcIlNJR0lOVFwiLCBzaHV0ZG93bik7XHJcbiAgICAgICAgcHJvY2Vzcy5vbihcIlNJR1RFUk1cIiwgc2h1dGRvd24pO1xyXG4gICAgfVxyXG59XHJcblxyXG5leHBvcnQgeyBTZXJ2ZXIgfTtcclxuIl0sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7O0FBSUEsT0FBT0EsT0FBTyxNQUFNLGNBQWM7QUFBQyxXQUFBQyxjQUFBO0FBQUEsV0FBQUMsYUFBQTtBQUFBLFdBQUFDLFdBQUE7QUFBQSxXQUFBQyxjQUFBO0FBQUEsSUFBQUMsTUFBQTtBQXVpQ25DLFNBQVNBLE1BQU07QUFBRztFQXJpQ05KLGNBQWMsR0FBbkJLLFlBQUEsbUJBQUFDLGFBQUEsQ0FBQUMsWUFBQSxpQkFBQUgsTUFBQTtJQUFBO0VBQUEsQ0FBbUMsQ0FBQztFQUU3QkgsYUFBYSxHQUFwQk8sY0FBQTtJQUFBO0lBQUE7RUFBQTtJQUFBLFFBQUFGLGFBQUEsQ0FBQUMsWUFBQTtJQUFBLE1BQUFELGFBQUEsQ0FBQUMsWUFBQTtFQUFBLEtBR1AsQ0FBQztFQUVhTCxXQUFXLEdBQWxCTSxjQUFBO0lBQUE7SUFBQTtFQUFBO0lBQUEsUUFBQUYsYUFBQSxDQUFBQyxZQUFBO0lBQUEsTUFBQUQsYUFBQSxDQUFBQyxZQUFBO0VBQUEsS0FHUCxDQUFDO0VBRWFKLGNBQWMsR0FBckJLLGNBQUE7SUFBQTtJQUFBO0lBQUE7SUFBQTtJQUFBO0VBQUE7SUFBQSxRQUFBRixhQUFBLENBQUFDLFlBQUE7SUFBQSxPQUFBRCxhQUFBLENBQUFDLFlBQUE7SUFBQSxhQUFBRCxhQUFBLENBQUFDLFlBQUE7SUFBQSxXQUFBRCxhQUFBLENBQUFDLFlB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