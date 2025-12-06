_module.prototype = {
  constructor: require("module").Module,
  isPreloading: false,
  parent: undefined,
  load: function (filename) {
    debug("load %j for module %j", filename, this.id);

    assert(!this.loaded);
    this.filename = filename;
    this.paths = Module._nodeModulePaths(path.dirname(filename));

    const extension = findLongestRegisteredExtension(filename);
    // allow .mjs to be overridden
    if (
      StringPrototypeEndsWith(filename, ".mjs") &&
      !Module._extensions[".mjs"]
    ) {
      throw new ERR_REQUIRE_ESM(filename, true);
    }

    Module._extensions[extension](this, filename);
    this.loaded = true;

    // Create module entry at load time to snapshot exports correctly
    const exports = this.exports;
    // Preemptively cache for ESM loader.
    if (!cjsExportsCache.has(this)) {
      cjsExportsCache.set(this, exports);
    }
  },
  require: (() => {
    const require = function (id) {
      validateString(id, "id");
      if (id === "") {
        throw new ERR_INVALID_ARG_VALUE("id", id, "must be a non-empty string");
      }
      requireDepth++;
      try {
        return Module._load(id, this, /* isMain */ false);
      } finally {
        requireDepth--;
      }
    };

    require.main = {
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
    };

    return require;
  })(),
  _compile: function (content, filename) {
    let moduleURL;
    let redirects;
    const manifest = policy()?.manifest;
    if (manifest) {
      moduleURL = pathToFileURL(filename);
      redirects = manifest.getDependencyMapper(moduleURL);
      manifest.assertIntegrity(moduleURL, content);
    }

    const compiledWrapper = wrapSafe(filename, content, this);

    let inspectorWrapper = null;
    if (getOptionValue("--inspect-brk") && process._eval == null) {
      if (!resolvedArgv) {
        // We enter the repl if we're not given a filename argument.
        if (process.argv[1]) {
          try {
            resolvedArgv = Module._resolveFilename(
              process.argv[1],
              null,
              false
            );
          } catch {
            // We only expect this codepath to be reached in the case of a
            // preloaded module (it will fail earlier with the main entry)
            assert(ArrayIsArray(getOptionValue("--require")));
          }
        } else {
          resolvedArgv = "repl";
        }
      }

      // Set breakpoint on module start
      if (resolvedArgv && !hasPausedEntry && filename === resolvedArgv) {
        hasPausedEntry = true;
        inspectorWrapper = internalBinding("inspector").callAndPauseOnStart;
      }
    }
    const dirname = path.dirname(filename);
    const require = makeRequireFunction(this, redirects);
    let result;
    const exports = this.exports;
    const thisValue = exports;
    const module = this;
    if (requireDepth === 0) {
      statCache = new SafeMap();
    }
    setHasStartedUserCJSExecution();
    if (inspectorWrapper) {
      result = inspectorWrapper(
        compiledWrapper,
        thisValue,
        exports,
        require,
        module,
        filename,
        dirname
      );
    } else {
      result = ReflectApply(compiledWrapper, thisValue, [
        exports,
        require,
        module,
        filename,
        dirname,
      ]);
    }
    if (requireDepth === 0) {
      statCache = null;
    }
    return result;
  },
};
