_module.prototype.constructor = (() => {
  return Object.assign(
    function Module(id = "", parent) {
      this.id = id;
      this.path = path.dirname(id);
      setOwnProperty(this, "exports", {});
      this[kModuleParent] = parent;
      updateChildren(parent, this, false);
      this.filename = null;
      this.loaded = false;
      this.children = [];
    },
    {
      _cache: {
        "/home/amir/code/sandbox/js-modules/index.js": {
          id: ".",
          path: "/home/amir/code/sandbox/js-modules",
          exports: {},
          filename: "/home/amir/code/sandbox/js-modules/index.js",
          loaded: false,
          children: [],
          paths: [
            "/home/amir/code/sandbox/js-modules/node_modules",
            "/home/amir/code/sandbox/node_modules",
            "/home/amir/code/node_modules",
            "/home/amir/node_modules",
            "/home/node_modules",
            "/node_modules",
          ],
        },
      },
      _pathCache: {
        "/home/amir/code/sandbox/js-modules\x00":
          "/home/amir/code/sandbox/js-modules/index.js",
      },
      _extensions: {
        [".js"]: function (module, filename) {
          // If already analyzed the source, then it will be cached.
          const cached = cjsParseCache.get(module);
          let content;
          if (cached?.source) {
            content = cached.source;
            cached.source = undefined;
          } else {
            content = fs.readFileSync(filename, "utf8");
          }
          if (StringPrototypeEndsWith(filename, ".js")) {
            const pkg = packageJsonReader.readPackageScope(filename) || {
              __proto__: null,
            };
            // Function require shouldn't be used in ES modules.
            if (pkg.data?.type === "module") {
              // This is an error path because `require` of a `.js` file in a `"type": "module"` scope is not allowed.
              const parent = moduleParentCache.get(module);
              const parentPath = parent?.filename;
              const packageJsonPath = path.resolve(pkg.path, "package.json");
              const usesEsm = containsModuleSyntax(content, filename);
              const err = new ERR_REQUIRE_ESM(
                filename,
                usesEsm,
                parentPath,
                packageJsonPath
              );
              // Attempt to reconstruct the parent require frame.
              if (Module._cache[parentPath]) {
                let parentSource;
                try {
                  parentSource = fs.readFileSync(parentPath, "utf8");
                } catch {
                  // Continue regardless of error.
                }
                if (parentSource) {
                  const errLine = StringPrototypeSplit(
                    StringPrototypeSlice(
                      err.stack,
                      StringPrototypeIndexOf(err.stack, "    at ")
                    ),
                    "\n",
                    1
                  )[0];
                  const { 1: line, 2: col } =
                    RegExpPrototypeExec(/(\d+):(\d+)\)/, errLine) || [];
                  if (line && col) {
                    const srcLine = StringPrototypeSplit(parentSource, "\n")[
                      line - 1
                    ];
                    const frame = `${parentPath}:${line}\n${srcLine}\n${StringPrototypeRepeat(
                      " ",
                      col - 1
                    )}^\n`;
                    setArrowMessage(err, frame);
                  }
                }
              }
              throw err;
            }
          }
          module._compile(content, filename);
        },
        [".json"]: function (module, filename) {
          const content = fs.readFileSync(filename, "utf8");

          const manifest = policy()?.manifest;
          if (manifest) { 
            const moduleURL = pathToFileURL(filename);
            manifest.assertIntegrity(moduleURL, content);
          }

          try {
            setOwnProperty(module, "exports", JSONParse(stripBOM(content)));
          } catch (err) {
            err.message = filename + ": " + err.message;
            throw err;
          }
        },
        [".node"]: function (module, filename) {
          const manifest = policy()?.manifest;
          if (manifest) {
            const content = fs.readFileSync(filename);
            const moduleURL = pathToFileURL(filename);
            manifest.assertIntegrity(moduleURL, content);
          }
          // Be aware this doesn't use `content`
          return process.dlopen(module, path.toNamespacedPath(filename));
        },
      },
      globalPaths: [
        "/home/amir/.node_modules",
        "/home/amir/.node_libraries",
        "/home/amir/.nvm/versions/node/v20.13.1/lib/node",
      ],
      _debug: function deprecated(...args) {
        emitDeprecationWarning();
        return ReflectApply(fn, this, args);
      },
      isBuiltin(id) {
        return (
          BuiltinModule.canBeRequiredWithoutScheme(id) ||
          (typeof id === "string" &&
            StringPrototypeStartsWith(id, "node:") &&
            BuiltinModule.canBeRequiredByUsers(StringPrototypeSlice(id, 5)))
        );
      },
      findPath: function (request, paths, isMain) {
        const absoluteRequest = path.isAbsolute(request);
        if (absoluteRequest) {
          paths = [""];
        } else if (!paths || paths.length === 0) {
          return false;
        }

        const cacheKey = request + "\x00" + ArrayPrototypeJoin(paths, "\x00");
        const entry = Module._pathCache[cacheKey];
        if (entry) {
          return entry;
        }

        let exts;
        const trailingSlash =
          request.length > 0 &&
          (StringPrototypeCharCodeAt(request, request.length - 1) ===
            CHAR_FORWARD_SLASH ||
            (StringPrototypeCharCodeAt(request, request.length - 1) ===
              CHAR_DOT &&
              (request.length === 1 ||
                StringPrototypeCharCodeAt(request, request.length - 2) ===
                  CHAR_FORWARD_SLASH ||
                (StringPrototypeCharCodeAt(request, request.length - 2) ===
                  CHAR_DOT &&
                  (request.length === 2 ||
                    StringPrototypeCharCodeAt(request, request.length - 3) ===
                      CHAR_FORWARD_SLASH)))));

        const isRelative =
          StringPrototypeCharCodeAt(request, 0) === CHAR_DOT &&
          (request.length === 1 ||
            StringPrototypeCharCodeAt(request, 1) === CHAR_FORWARD_SLASH ||
            (isWindows &&
              StringPrototypeCharCodeAt(request, 1) === CHAR_BACKWARD_SLASH) ||
            (StringPrototypeCharCodeAt(request, 1) === CHAR_DOT &&
              (request.length === 2 ||
                StringPrototypeCharCodeAt(request, 2) === CHAR_FORWARD_SLASH ||
                (isWindows &&
                  StringPrototypeCharCodeAt(request, 2) ===
                    CHAR_BACKWARD_SLASH))));
        let insidePath = true;
        if (isRelative) {
          const normalizedRequest = path.normalize(request);
          if (StringPrototypeStartsWith(normalizedRequest, "..")) {
            insidePath = false;
          }
        }

        // For each path
        for (let i = 0; i < paths.length; i++) {
          // Don't search further if path doesn't exist
          // or doesn't have permission to it
          const curPath = paths[i];
          if (
            insidePath &&
            curPath &&
            ((permission.isEnabled() && !permission.has("fs.read", curPath)) ||
              _stat(curPath) < 1)
          ) {
            continue;
          }

          if (!absoluteRequest) {
            const exportsResolved = resolveExports(curPath, request);
            if (exportsResolved) {
              return exportsResolved;
            }
          }

          const basePath = path.resolve(curPath, request);
          let filename;

          const rc = _stat(basePath);
          if (!trailingSlash) {
            if (rc === 0) {
              // File.
              if (!isMain) {
                if (getOptionValue("--preserve-symlinks")) {
                  filename = path.resolve(basePath);
                } else {
                  filename = toRealPath(basePath);
                }
              } else if (getOptionValue("--preserve-symlinks-main")) {
                // For the main module, we use the --preserve-symlinks-main flag instead
                // mainly for backward compatibility, as the preserveSymlinks flag
                // historically has not applied to the main module.  Most likely this
                // was intended to keep .bin/ binaries working, as following those
                // symlinks is usually required for the imports in the corresponding
                // files to resolve; that said, in some use cases following symlinks
                // causes bigger problems which is why the --preserve-symlinks-main option
                // is needed.
                filename = path.resolve(basePath);
              } else {
                filename = toRealPath(basePath);
              }
            }

            if (!filename) {
              // Try it with each of the extensions
              if (exts === undefined) {
                exts = ObjectKeys(Module._extensions);
              }
              filename = tryExtensions(basePath, exts, isMain);
            }
          }

          if (!filename && rc === 1) {
            // Directory.
            // try it with each of the extensions at "index"
            if (exts === undefined) {
              exts = ObjectKeys(Module._extensions);
            }
            filename = tryPackage(basePath, exts, isMain, request);
          }

          if (filename) {
            Module._pathCache[cacheKey] = filename;
            return filename;
          }

          const extensions = [""];
          if (exts !== undefined) {
            ArrayPrototypePushApply(extensions, exts);
          }
          reportModuleNotFoundToWatchMode(basePath, extensions);
        }

        return false;
      },
      _nodeModulePaths: function (from) {
        // Guarantee that 'from' is absolute.
        from = path.resolve(from);
        // Return early not only to avoid unnecessary work, but to *avoid* returning
        // an array of two items for a root: [ '//node_modules', '/node_modules' ]
        if (from === "/") {
          return ["/node_modules"];
        }

        // note: this approach *only* works when the path is guaranteed
        // to be absolute.  Doing a fully-edge-case-correct path.split
        // that works on both Windows and Posix is non-trivial.
        /** @type {string[]} */
        const paths = [];
        for (let i = from.length - 1, p = 0, last = from.length; i >= 0; --i) {
          const code = StringPrototypeCharCodeAt(from, i);
          if (code === CHAR_FORWARD_SLASH) {
            if (p !== nmLen) {
              ArrayPrototypePush(
                paths,
                StringPrototypeSlice(from, 0, last) + "/node_modules"
              );
            }
            last = i;
            p = 0;
          } else if (p !== -1) {
            if (nmChars[p] === code) {
              ++p;
            } else {
              p = -1;
            }
          }
        }

        // Append /node_modules to handle root paths.
        ArrayPrototypePush(paths, "/node_modules");

        return paths;
      },
      _resolveLookupPaths: function (request, parent) {
        if (BuiltinModule.normalizeRequirableId(request)) {
          debug("looking for %j in []", request);
          return null;
        }

        // Check for node modules paths.
        if (
          StringPrototypeCharAt(request, 0) !== "." ||
          (request.length > 1 &&
            StringPrototypeCharAt(request, 1) !== "." &&
            StringPrototypeCharAt(request, 1) !== "/" &&
            (!isWindows || StringPrototypeCharAt(request, 1) !== "\\"))
        ) {
          /** @type {string[]} */
          let paths;
          if (parent?.paths?.length) {
            paths = ArrayPrototypeSlice(modulePaths);
            ArrayPrototypeUnshiftApply(paths, parent.paths);
          } else {
            paths = modulePaths;
          }

          debug("looking for %j in %j", request, paths);
          return paths.length > 0 ? paths : null;
        }

        // In REPL, parent.filename is null.
        if (!parent || !parent.id || !parent.filename) {
          // Make require('./path/to/foo') work - normally the path is taken
          // from realpath(__filename) but in REPL there is no filename
          const mainPaths = ["."];

          debug("looking for %j in %j", request, mainPaths);
          return mainPaths;
        }

        debug("RELATIVE: requested: %s from parent.id %s", request, parent.id);

        const parentDir = [path.dirname(parent.filename)];
        debug("looking for %j", parentDir);
        return parentDir;
      },
      _load: function (request, parent, isMain) {
        let relResolveCacheIdentifier;
        if (parent) {
          debug("Module._load REQUEST %s parent: %s", request, parent.id);
          // Fast path for (lazy loaded) modules in the same directory. The indirect
          // caching is required to allow cache invalidation without changing the old
          // cache key names.
          relResolveCacheIdentifier = `${parent.path}\x00${request}`;
          const filename = relativeResolveCache[relResolveCacheIdentifier];
          reportModuleToWatchMode(filename);
          if (filename !== undefined) {
            const cachedModule = Module._cache[filename];
            if (cachedModule !== undefined) {
              updateChildren(parent, cachedModule, true);
              if (!cachedModule.loaded) {
                return getExportsForCircularRequire(cachedModule);
              }
              return cachedModule.exports;
            }
            delete relativeResolveCache[relResolveCacheIdentifier];
          }
        }

        if (StringPrototypeStartsWith(request, "node:")) {
          // Slice 'node:' prefix
          const id = StringPrototypeSlice(request, 5);

          if (!BuiltinModule.canBeRequiredByUsers(id)) {
            throw new ERR_UNKNOWN_BUILTIN_MODULE(request);
          }

          const module = loadBuiltinModule(id, request);
          return module.exports;
        }

        const filename = Module._resolveFilename(request, parent, isMain);
        const cachedModule = Module._cache[filename];
        if (cachedModule !== undefined) {
          updateChildren(parent, cachedModule, true);
          if (!cachedModule.loaded) {
            const parseCachedModule = cjsParseCache.get(cachedModule);
            if (!parseCachedModule || parseCachedModule.loaded) {
              return getExportsForCircularRequire(cachedModule);
            }
            parseCachedModule.loaded = true;
          } else {
            return cachedModule.exports;
          }
        }

        if (BuiltinModule.canBeRequiredWithoutScheme(filename)) {
          const mod = loadBuiltinModule(filename, request);
          return mod.exports;
        }

        // Don't call updateChildren(), Module constructor already does.
        const module = cachedModule || new Module(filename, parent);

        if (isMain) {
          setOwnProperty(process, "mainModule", module);
          setOwnProperty(module.require, "main", process.mainModule);
          module.id = ".";
        }

        reportModuleToWatchMode(filename);

        Module._cache[filename] = module;
        if (parent !== undefined) {
          relativeResolveCache[relResolveCacheIdentifier] = filename;
        }

        let threw = true;
        try {
          module.load(filename);
          threw = false;
        } finally {
          if (threw) {
            delete Module._cache[filename];
            if (parent !== undefined) {
              delete relativeResolveCache[relResolveCacheIdentifier];
              const children = parent?.children;
              if (ArrayIsArray(children)) {
                const index = ArrayPrototypeIndexOf(children, module);
                if (index !== -1) {
                  ArrayPrototypeSplice(children, index, 1);
                }
              }
            }
          } else if (
            module.exports &&
            !isProxy(module.exports) &&
            ObjectGetPrototypeOf(module.exports) ===
              CircularRequirePrototypeWarningProxy
          ) {
            ObjectSetPrototypeOf(module.exports, ObjectPrototype);
          }
        }

        return module.exports;
      },
      _resolveFilename: function (request, parent, isMain, options) {
        if (BuiltinModule.normalizeRequirableId(request)) {
          return request;
        }

        let paths;

        if (typeof options === "object" && options !== null) {
          if (ArrayIsArray(options.paths)) {
            const isRelative =
              StringPrototypeStartsWith(request, "./") ||
              StringPrototypeStartsWith(request, "../") ||
              (isWindows && StringPrototypeStartsWith(request, ".\\")) ||
              StringPrototypeStartsWith(request, "..\\");

            if (isRelative) {
              paths = options.paths;
            } else {
              const fakeParent = new Module("", null);

              paths = [];

              for (let i = 0; i < options.paths.length; i++) {
                const path = options.paths[i];
                fakeParent.paths = Module._nodeModulePaths(path);
                const lookupPaths = Module._resolveLookupPaths(
                  request,
                  fakeParent
                );

                for (let j = 0; j < lookupPaths.length; j++) {
                  if (!ArrayPrototypeIncludes(paths, lookupPaths[j])) {
                    ArrayPrototypePush(paths, lookupPaths[j]);
                  }
                }
              }
            }
          } else if (options.paths === undefined) {
            paths = Module._resolveLookupPaths(request, parent);
          } else {
            throw new ERR_INVALID_ARG_VALUE("options.paths", options.paths);
          }
        } else {
          paths = Module._resolveLookupPaths(request, parent);
        }

        if (
          request[0] === "#" &&
          (parent?.filename || parent?.id === "<repl>")
        ) {
          const parentPath = parent?.filename ?? process.cwd() + path.sep;
          const pkg = packageJsonReader.readPackageScope(parentPath) || {
            __proto__: null,
          };
          if (pkg.data?.imports != null) {
            try {
              const {
                packageImportsResolve,
              } = require("internal/modules/esm/resolve");
              return finalizeEsmResolution(
                packageImportsResolve(
                  request,
                  pathToFileURL(parentPath),
                  getCjsConditions()
                ),
                parentPath,
                pkg.path
              );
            } catch (e) {
              if (e.code === "ERR_MODULE_NOT_FOUND") {
                throw createEsmNotFoundErr(request);
              }
              throw e;
            }
          }
        }

        // Try module self resolution first
        const parentPath = trySelfParentPath(parent);
        const selfResolved = trySelf(parentPath, request);
        if (selfResolved) {
          const cacheKey =
            request +
            "\x00" +
            (paths.length === 1 ? paths[0] : ArrayPrototypeJoin(paths, "\x00"));
          Module._pathCache[cacheKey] = selfResolved;
          return selfResolved;
        }

        // Look up the filename first, since that's the cache key.
        const filename = Module._findPath(request, paths, isMain);
        if (filename) {
          return filename;
        }
        const requireStack = [];
        for (
          let cursor = parent;
          cursor;
          cursor = moduleParentCache.get(cursor)
        ) {
          ArrayPrototypePush(requireStack, cursor.filename || cursor.id);
        }
        let message = `Cannot find module '${request}'`;
        if (requireStack.length > 0) {
          message =
            message +
            "\nRequire stack:\n- " +
            ArrayPrototypeJoin(requireStack, "\n- ");
        }
        // eslint-disable-next-line no-restricted-syntax
        const err = new Error(message);
        err.code = "MODULE_NOT_FOUND";
        err.requireStack = requireStack;
        throw err;
      },
      createRequire: function createRequire(filename) {
        let filepath;

        if (
          isURL(filename) ||
          (typeof filename === "string" && !path.isAbsolute(filename))
        ) {
          try {
            filepath = fileURLToPath(filename);
          } catch {
            throw new ERR_INVALID_ARG_VALUE(
              "filename",
              filename,
              createRequireError
            );
          }
        } else if (typeof filename !== "string") {
          throw new ERR_INVALID_ARG_VALUE(
            "filename",
            filename,
            createRequireError
          );
        } else {
          filepath = filename;
        }
        return createRequireFromPath(filepath);
      },
      _initPaths: function () {
        const homeDir = isWindows
          ? process.env.USERPROFILE
          : safeGetenv("HOME");
        const nodePath = isWindows
          ? process.env.NODE_PATH
          : safeGetenv("NODE_PATH");

        // process.execPath is $PREFIX/bin/node except on Windows where it is
        // $PREFIX\node.exe where $PREFIX is the root of the Node.js installation.
        const prefixDir = isWindows
          ? path.resolve(process.execPath, "..")
          : path.resolve(process.execPath, "..", "..");

        const paths = [path.resolve(prefixDir, "lib", "node")];

        if (homeDir) {
          ArrayPrototypeUnshift(
            paths,
            path.resolve(homeDir, ".node_libraries")
          );
          ArrayPrototypeUnshift(paths, path.resolve(homeDir, ".node_modules"));
        }

        if (nodePath) {
          ArrayPrototypeUnshiftApply(
            paths,
            ArrayPrototypeFilter(
              StringPrototypeSplit(nodePath, path.delimiter),
              Boolean
            )
          );
        }

        modulePaths = paths;

        // Clone as a shallow copy, for introspection.
        Module.globalPaths = ArrayPrototypeSlice(modulePaths);
      },
      _preloadModules: function (requests) {
        if (!ArrayIsArray(requests)) {
          return;
        }

        isPreloading = true;

        // Preloaded modules have a dummy parent module which is deemed to exist
        // in the current working directory. This seeds the search path for
        // preloaded modules.
        const parent = new Module("internal/preload", null);
        try {
          parent.paths = Module._nodeModulePaths(process.cwd());
        } catch (e) {
          if (e.code !== "ENOENT") {
            isPreloading = false;
            throw e;
          }
        }
        for (let n = 0; n < requests.length; n++) {
          internalRequire(parent, requests[n]);
        }
        isPreloading = false;
      },
      syncBuiltinESMExports: function syncBuiltinESMExports() {
        for (const mod of BuiltinModule.map.values()) {
          if (BuiltinModule.canBeRequiredWithoutScheme(mod.id)) {
            mod.syncExports();
          }
        }
      },
      Module: this,
      builtinModules: [
        "_http_agent",
        "_http_client",
        "_http_common",
        "_http_incoming",
        "_http_outgoing",
        "_http_server",
        "_stream_duplex",
        "_stream_passthrough",
        "_stream_readable",
        "_stream_transform",
        "_stream_wrap",
        "_stream_writable",
        "_tls_common",
        "_tls_wrap",
        "assert",
        "assert/strict",
        "async_hooks",
        "buffer",
        "child_process",
        "cluster",
        "console",
        "constants",
        "crypto",
        "dgram",
        "diagnostics_channel",
        "dns",
        "dns/promises",
        "domain",
        "events",
        "fs",
        "fs/promises",
        "http",
        "http2",
        "https",
        "inspector",
        "inspector/promises",
        "module",
        "net",
        "os",
        "path",
        "path/posix",
        "path/win32",
        "perf_hooks",
        "process",
        "punycode",
        "querystring",
        "readline",
        "readline/promises",
        "repl",
        "stream",
        "stream/consumers",
        "stream/promises",
        "stream/web",
        "string_decoder",
        "sys",
        "timers",
        "timers/promises",
        "tls",
        "trace_events",
        "tty",
        "url",
        "util",
        "util/types",
        "v8",
        "vm",
        "wasi",
        "worker_threads",
        "zlib",
      ],
      runMain: function executeUserEntryPoint(main = process.argv[1]) {
        const resolvedMain = resolveMainPath(main);
        const useESMLoader = shouldUseESMLoader(resolvedMain);
        if (useESMLoader) {
          const mainPath = resolvedMain || main;
          const mainURL = pathToFileURL(mainPath).href;

          runEntryPointWithESMLoader((cascadedLoader) => {
            // Note that if the graph contains unfinished TLA, this may never resolve
            // even after the event loop stops running.
            return cascadedLoader.import(
              mainURL,
              undefined,
              { __proto__: null },
              true
            );
          });
        } else {
          // Module._load is the monkey-patchable CJS module loader.
          const { Module } = require("internal/modules/cjs/loader");
          Module._load(main, null, true);
        }
      },
      // node v22.18.0
    }
  );
})();
