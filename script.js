(() => {
  "use strict";

  /* ------------------------------------------------------------------------
   * Word Lists & Mode Configuration
   * ------------------------------------------------------------------------ */
  const WORD_LISTS = {
    // IT & Coding (default) — includes all requested competition terms
    coding: [
      "algorithm", "database", "python", "firewall", "compiler", "syntax",
      "network", "variable", "debugging", "encryption", "boolean", "frontend",
      "server", "recursion",
      "api", "app", "array", "async", "await", "backend", "binary", "branch",
      "browser", "buffer", "build", "bundle", "byte", "cache", "captcha",
      "charset", "cipher", "class", "client", "clone", "closure", "cloud",
      "cluster", "code", "codec", "command", "commit", "compile", "compute",
      "config", "console", "const", "context", "cookie", "core", "crawler",
      "cron", "curl", "cursor", "daemon", "data", "dataset", "debug",
      "decimal", "decode", "default", "delete", "deploy", "dequeue", "desktop",
      "devops", "diff", "docker", "docs", "domain", "driver", "editor",
      "element", "encode", "encrypt", "endpoint", "engine", "enqueue", "entity",
      "enum", "error", "eval", "event", "exec", "execute", "export", "express",
      "factory", "feature", "fetch", "field", "file", "filter", "flag",
      "flexbox", "float", "foreach", "fork", "format", "frame", "func",
      "function", "gateway", "generic", "github", "gradle", "graph", "graphql",
      "grep", "grid", "hardware", "hash", "hashmap", "header", "heap", "helper",
      "hex", "hook", "host", "hosting", "hostname", "html", "http", "https",
      "import", "include", "index", "infinite", "init", "inline", "input",
      "insert", "instance", "integer", "iterate", "iterator", "java", "join",
      "json", "kernel", "keypress", "keyword", "kotlin", "lambda", "latency",
      "layer", "layout", "legacy", "library", "linker", "linux", "lint",
      "list", "listener", "literal", "load", "loader", "local", "localhost",
      "lock", "logger", "logging", "login", "lookup", "loop", "macro", "main",
      "malloc", "malware", "markdown", "markup", "merge", "metadata", "method",
      "mock", "model", "module", "monitor", "mount", "mutex", "native", "nginx",
      "node", "null", "oauth", "object", "offset", "opcode", "openssl", "option",
      "origin", "output", "overflow", "package", "packet", "padding", "panic",
      "parse", "parser", "patch", "path", "payload", "ping", "pipe", "pipeline",
      "pixel", "platform", "plugin", "pointer", "port", "portal", "post",
      "postgres", "postfix", "prefix", "primary", "print", "private", "process",
      "prod", "promise", "prompt", "props", "protocol", "proxy", "public",
      "pull", "push", "query", "queue", "react", "readme", "record", "recurse",
      "redis", "reduce", "refactor", "regex", "register", "release", "render",
      "replica", "repo", "request", "resolve", "response", "rest", "restart",
      "return", "reverse", "rollback", "root", "route", "router", "runner",
      "runtime", "rust", "sandbox", "sass", "scala", "scan", "scanner",
      "schema", "scope", "script", "scroll", "search", "security", "seed",
      "select", "selector", "session", "shader", "shell", "signal", "slice",
      "smtp", "snapshot", "snippet", "socket", "software", "sort", "sorting",
      "source", "spawn", "spec", "sprint", "stack", "stage", "staging", "state",
      "static", "status", "stdin", "store", "stream", "string", "struct",
      "sudo", "swift", "switch", "symbol", "sync", "syscall", "system", "table",
      "target", "task", "tensor", "terminal", "test", "testcase", "thread",
      "throttle", "timeout", "toggle", "token", "toolkit", "tree", "trigger",
      "tunnel", "tuple", "type", "typeof", "ubuntu", "unicode", "union", "unit",
      "update", "upgrade", "upload", "utility", "value", "varchar", "vector",
      "vendor", "verify", "version", "vertex", "viewport", "virtual", "void",
      "volatile", "wasm", "watch", "webhook", "webpack", "widget", "window",
      "worker", "workflow", "wrapper", "yaml", "yield", "zero"
    ],

    // General English — fast everyday words
    general: [
      "air", "arc", "arm", "art", "ask", "bay", "bit", "box", "boy", "bus",
      "can", "car", "cup", "cut", "day", "dot", "dry", "ear", "end", "eye",
      "far", "fit", "fly", "fog", "fun", "gap", "get", "gym", "hat", "hit",
      "hot", "ice", "ink", "jet", "job", "joy", "key", "kit", "lap", "law",
      "let", "lip", "log", "low", "map", "mix", "net", "new", "now", "oak",
      "one", "out", "own", "pad", "pay", "pen", "pin", "pro", "put", "ray",
      "red", "run", "say", "sea", "set", "sky", "sun", "tag", "tap", "tea",
      "ten", "tie", "tip", "top", "try", "use", "van", "way", "win", "yes",
      "able", "area", "back", "ball", "band", "bank", "base", "beam", "beat",
      "best", "blue", "boat", "bold", "book", "both", "calm", "camp", "card",
      "care", "case", "city", "clay", "clip", "club", "coat", "cold", "come",
      "cool", "copy", "core", "cost", "crew", "dark", "dawn", "deal", "deep",
      "desk", "dial", "done", "door", "draw", "drop", "dust", "each", "earn",
      "east", "easy", "echo", "edge", "even", "ever", "face", "fact", "fair",
      "fall", "fast", "feel", "file", "fill", "film", "find", "fine", "fire",
      "firm", "five", "flat", "flow", "fold", "food", "foot", "form", "four",
      "free", "from", "full", "gain", "game", "gate", "gave", "gear", "gift",
      "give", "glad", "glow", "goal", "gold", "good", "gray", "grow", "half",
      "hall", "hand", "hard", "head", "heat", "help", "here", "high", "hill",
      "hold", "home", "hope", "hour", "idea", "inch", "info", "into", "iron",
      "item", "join", "jump", "just", "keep", "kind", "king", "kite", "know",
      "lake", "lamp", "land", "last", "late", "lead", "leaf", "left", "lens",
      "less", "life", "lift", "like", "line", "link", "list", "live", "lock",
      "long", "look", "loop", "lose", "love", "luck", "made", "mail", "main",
      "make", "many", "mark", "mask", "math", "meal", "mean", "meet", "menu",
      "mile", "mind", "mint", "miss", "mode", "moon", "more", "most", "move",
      "much", "name", "near", "neat", "need", "next", "nice", "nine", "note",
      "only", "open", "over", "pace", "pack", "page", "pair", "park", "part",
      "pass", "past", "path", "peak", "pick", "plan", "play", "plot", "plus",
      "poem", "port", "post", "pure", "push", "rain", "rank", "rate", "read",
      "real", "rest", "rice", "rich", "ride", "ring", "rise", "road", "rock",
      "role", "room", "rope", "rule", "safe", "sail", "salt", "same", "sand",
      "save", "scan", "seat", "seed", "seek", "seem", "self", "send", "ship",
      "shop", "shot", "show", "side", "sign", "silk", "size", "skip", "slow",
      "snow", "soft", "soil", "sold", "some", "song", "soon", "sort", "spin",
      "spot", "star", "stay", "step", "stop", "suit", "sure", "swim", "take",
      "talk", "tall", "task", "team", "tell", "term", "test", "text", "that",
      "them", "then", "thin", "this", "tide", "time", "tone", "tool", "tour",
      "town", "tree", "trim", "trip", "true", "tube", "tune", "turn", "twin",
      "unit", "upon", "user", "vast", "very", "view", "vote", "wait", "walk",
      "wall", "warm", "wave", "week", "well", "west", "what", "when", "wide",
      "will", "wind", "wing", "wire", "wise", "wish", "with", "wood", "word",
      "work", "wrap", "yard", "year", "your", "zero", "zone",
      "about", "above", "after", "again", "ahead", "alarm", "alert", "allow",
      "along", "among", "angle", "apply", "arena", "arrow", "audio", "avoid",
      "award", "basic", "beach", "begin", "below", "bench", "black", "blank",
      "blend", "block", "bloom", "board", "brain", "brand", "brave", "bread",
      "break", "brick", "brief", "bright", "bring", "broad", "build", "burst",
      "cabin", "carry", "catch", "cause", "chain", "chair", "chart", "check",
      "chess", "chief", "chill", "claim", "class", "clean", "clear", "climb",
      "clock", "close", "cloud", "coach", "coast", "color", "comet", "count",
      "court", "cover", "craft", "crane", "crash", "cream", "crest", "crisp",
      "cross", "crowd", "crown", "curve", "cycle", "daily", "dance", "delta",
      "depth", "doubt", "draft", "dream", "dress", "drift", "drink", "drive",
      "early", "earth", "empty", "enter", "entry", "equal", "event", "every",
      "exact", "extra", "fable", "field", "final", "first", "flame", "flash",
      "fleet", "float", "floor", "focus", "force", "frame", "fresh", "front",
      "frost", "fruit", "funny", "giant", "glass", "glide", "globe", "glory",
      "grace", "grade", "grain", "grand", "grant", "graph", "grasp", "great",
      "green", "group", "guard", "guess", "guide", "habit", "happy", "heart",
      "heavy", "honor", "house", "hover", "human", "ideal", "image", "index",
      "inner", "input", "ivory", "jewel", "judge", "label", "large", "laser",
      "later", "laugh", "layer", "learn", "least", "level", "light", "limit",
      "local", "logic", "lower", "lucky", "lunar", "magic", "major", "maker",
      "march", "match", "media", "metal", "might", "minor", "model", "money",
      "month", "moral", "motor", "mount", "mouse", "movie", "music", "never",
      "night", "noble", "noise", "north", "novel", "ocean", "offer", "often",
      "order", "other", "outer", "owner", "paint", "panel", "paper", "party",
      "pause", "peace", "phase", "phone", "photo", "piano", "piece", "pilot",
      "pitch", "place", "plain", "plane", "plant", "plate", "point", "power",
      "press", "price", "pride", "prime", "print", "prize", "proof", "proud",
      "pulse", "quick", "quiet", "quote", "radio", "raise", "range", "rapid",
      "ratio", "reach", "ready", "reply", "right", "river", "robot", "rough",
      "round", "route", "royal", "scale", "scene", "scope", "score", "sense",
      "serve", "seven", "shade", "shake", "shape", "share", "sharp", "sheet",
      "shelf", "shell", "shift", "shine", "shirt", "shock", "short", "shown",
      "sight", "since", "skill", "sleep", "slide", "small", "smart", "smile",
      "smoke", "solid", "solve", "sound", "south", "space", "spare", "spark",
      "speak", "speed", "spell", "spend", "spoke", "sport", "staff", "stage",
      "stand", "start", "state", "steam", "steel", "stick", "still", "stock",
      "stone", "store", "storm", "story", "study", "style", "sugar", "super",
      "sweet", "table", "taste", "teach", "thank", "theme", "there", "thick",
      "thing", "think", "third", "three", "throw", "tight", "title", "today",
      "topic", "total", "touch", "tower", "trace", "track", "trade", "trail",
      "train", "treat", "trend", "trial", "trick", "truck", "truly", "trust",
      "truth", "under", "union", "unity", "upper", "urban", "usage", "usual",
      "valid", "value", "video", "visit", "vital", "voice", "watch", "water",
      "wheel", "where", "which", "while", "white", "whole", "world", "worth",
      "write", "young", "youth",
      "action", "anchor", "answer", "balance", "beacon", "beyond", "bridge",
      "canvas", "carbon", "center", "change", "circle", "clarity", "corner",
      "create", "credit", "cursor", "design", "device", "effort", "energy",
      "engine", "escape", "factor", "flight", "forest", "future", "galaxy",
      "garden", "gentle", "global", "growth", "harbor", "horizon", "impact",
      "island", "launch", "legend", "linear", "magnet", "marble", "market",
      "matrix", "meadow", "memory", "meteor", "mirror", "modern", "moment",
      "motion", "nature", "nebula", "number", "object", "office", "option",
      "oracle", "origin", "output", "oxygen", "planet", "pocket", "portal",
      "radius", "reason", "record", "region", "rhythm", "ribbon", "rocket",
      "runner", "sample", "saturn", "scroll", "season", "second", "shadow",
      "signal", "silver", "simple", "single", "smooth", "source", "spirit",
      "spring", "square", "stable", "stream", "street", "strong", "studio",
      "summer", "symbol", "system", "target", "ticket", "timing", "travel",
      "tunnel", "update", "valley", "vector", "vision", "volume", "window",
      "winter", "wonder", "winner"
    ],

    // Hardcore Mix — longer technical words + challenging pace
    hardcore: [
      "abstraction", "acceleration", "algorithm", "analytics", "architecture",
      "asynchronous", "authentication", "authorization", "availability",
      "backpropagation", "bandwidth", "benchmarking", "bidirectional",
      "blockchain", "bootloader", "bottleneck", "breakpoint", "broadcasting",
      "calibration", "certificate", "checkpoint", "ciphertext", "classification",
      "collaboration", "compilation", "complexity", "compression", "computation",
      "concurrency", "conditional", "configuration", "connectivity", "consistency",
      "constructor", "containerize", "controller", "convergence", "coordinates",
      "cryptography", "cybersecurity", "deallocation", "declaration",
      "decompression", "deduplication", "dependency", "deprecation", "dereference",
      "deserialization", "destructuring", "deterministic", "diagnostics",
      "differential", "distributed", "documentation", "encapsulation",
      "encryption", "enumeration", "environment", "equilibrium", "evaluation",
      "executable", "exponential", "expression", "extensibility", "factorization",
      "filesystem", "fingerprint", "fragmentation", "framework", "functional",
      "geolocation", "governance", "granularity", "handshake", "hashtable",
      "hexadecimal", "hierarchical", "hyperparameter", "hypervisor", "idempotent",
      "identifiers", "immutability", "implementation", "incrementing",
      "indentation", "independence", "infrastructure", "inheritance",
      "initialization", "instrumentation", "integration", "intelligence",
      "interactive", "interception", "interpolation", "interpreter",
      "interruption", "invalidation", "javascript", "journaling", "kubernetes",
      "lexicographic", "linearizable", "localization", "logarithmic",
      "maintenance", "manipulation", "marshaling", "memoization", "methodology",
      "microkernel", "microprocessor", "microservices", "middleware",
      "minification", "modification", "modularization", "monitoring",
      "monolithic", "multicast", "multiplexing", "multithreading", "mutability",
      "negotiation", "normalization", "notification", "obfuscation",
      "observability", "optimization", "orchestration", "orientation",
      "orthogonal", "overloading", "overriding", "pagination", "parallelism",
      "parameterize", "partitioning", "passthrough", "penetration",
      "performance", "persistence", "placeholder", "polymorphism", "portability",
      "positioning", "precision", "preemption", "preprocessing", "probability",
      "procedural", "programming", "projection", "propagation", "provisioning",
      "quantization", "ransomware", "reachability", "reconciliation",
      "recursion", "redirection", "redundancy", "refactoring", "reflection",
      "regression", "regularization", "reliability", "remediation",
      "replication", "repository", "representation", "requirements",
      "resilience", "resolution", "responsiveness", "restoration", "reusability",
      "sandboxing", "scalability", "scheduling", "serialization", "significance",
      "simulation", "specification", "speculative", "stabilization",
      "standardization", "stateless", "stochastic", "subroutine", "subscription",
      "substitution", "supercomputer", "synchronization", "synthesis",
      "telemetry", "termination", "throughput", "tokenization", "traceability",
      "transaction", "transformation", "transmission", "transparency",
      "troubleshooting", "typecheck", "typescript", "unauthorized", "uncertainty",
      "uncompressed", "underflow", "validation", "vectorization", "verification",
      "virtualization", "visualization", "vulnerability", "watermarking",
      "wavelength", "websockets", "wildcards", "wireframe", "workstation"
    ]
  };

  // Deduplicate and enforce lowercase alpha-only tokens
  for (const key of Object.keys(WORD_LISTS)) {
    WORD_LISTS[key] = Array.from(
      new Set(WORD_LISTS[key].map((w) => w.trim().toLowerCase()).filter((w) => /^[a-z]+$/.test(w)))
    );
  }

  // 5-stage endurance progression (Minute 1 easy → Minute 5 intense)
  const MODE_CONFIG = {
    coding: {
      label: "IT & Coding",
      multiplier: 1.0,
      starBoost: 1.0,
      stages: [
        { speed: 42, spawnInterval: 2.35, maxActive: 6 },  // M1: Easy warm-up
        { speed: 54, spawnInterval: 1.95, maxActive: 7 },  // M2: Brisk
        { speed: 66, spawnInterval: 1.55, maxActive: 8 },  // M3: Steady
        { speed: 80, spawnInterval: 1.25, maxActive: 9 },  // M4: Fast
        { speed: 98, spawnInterval: 0.98, maxActive: 11 }  // M5: Intense
      ]
    },
    general: {
      label: "General English",
      multiplier: 1.0,
      starBoost: 1.0,
      stages: [
        { speed: 46, spawnInterval: 2.15, maxActive: 6 },
        { speed: 58, spawnInterval: 1.78, maxActive: 8 },
        { speed: 72, spawnInterval: 1.42, maxActive: 9 },
        { speed: 86, spawnInterval: 1.15, maxActive: 10 },
        { speed: 104, spawnInterval: 0.90, maxActive: 12 }
      ]
    },
    hardcore: {
      label: "Hardcore Mix",
      multiplier: 1.4,
      starBoost: 1.45,
      stages: [
        { speed: 52, spawnInterval: 2.10, maxActive: 6 },
        { speed: 66, spawnInterval: 1.70, maxActive: 7 },
        { speed: 82, spawnInterval: 1.38, maxActive: 9 },
        { speed: 98, spawnInterval: 1.12, maxActive: 10 },
        { speed: 116, spawnInterval: 0.88, maxActive: 12 }
      ]
    }
  };

  /* ------------------------------------------------------------------------
   * Procedural Web Audio Synthesizer (zero external audio files)
   * ------------------------------------------------------------------------ */
  const SoundFX = {
    ctx: null,
    muted: localStorage.getItem("sudarshan_muted") === "true",

    ensureContext() {
      if (this.muted) return null;
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    },

    setMuted(flag) {
      this.muted = Boolean(flag);
      localStorage.setItem("sudarshan_muted", String(this.muted));
    },

    toggleMute() {
      this.setMuted(!this.muted);
      if (!this.muted) {
        this.playTick(700, 0.045, 0.045);
      }
      return this.muted;
    },

    playLaser(progressRatio = 0) {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(660 + progressRatio * 320, now);
      osc.frequency.exponentialRampToValueAtTime(200 + progressRatio * 60, now + 0.075);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.085);
    },

    playExplode() {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;

      const duration = 0.2;
      const sampleCount = Math.floor(ctx.sampleRate * duration);
      const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < sampleCount; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (sampleCount * 0.25));
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(980, now);
      filter.frequency.exponentialRampToValueAtTime(240, now + duration);
      filter.Q.value = 1.1;

      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.12, now);
      noiseGain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      noise.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(ctx.destination);
      noise.start(now);
      noise.stop(now + duration);

      const chime = ctx.createOscillator();
      const chimeGain = ctx.createGain();
      chime.type = "sine";
      chime.frequency.setValueAtTime(523.25, now);
      chime.frequency.exponentialRampToValueAtTime(783.99, now + 0.09);
      chimeGain.gain.setValueAtTime(0.05, now);
      chimeGain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      chime.connect(chimeGain);
      chimeGain.connect(ctx.destination);
      chime.start(now);
      chime.stop(now + 0.15);
    },

    playError() {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(145, now);
      osc.frequency.linearRampToValueAtTime(96, now + 0.11);
      gain.gain.setValueAtTime(0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 420;
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.125);
    },

    playStageUp() {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      [440, 659.25].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const t = now + i * 0.09;
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.045, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.24);
      });
    },

    playTick(freq = 760, duration = 0.055, vol = 0.04) {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.01);
    },

    playFinish(status) {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      if (status === "BREACHED") {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(160, now);
        osc.frequency.exponentialRampToValueAtTime(42, now + 0.44);
        gain.gain.setValueAtTime(0.13, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.46);
        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 480;
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.48);
        return;
      }

      [440, 554.37, 659.25, 880].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const t = now + i * 0.075;
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.055, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.34);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.36);
      });
    }
  };

  /* ------------------------------------------------------------------------
   * DOM References
   * ------------------------------------------------------------------------ */
  const canvas = document.getElementById("game-canvas");
  const ctx = canvas.getContext("2d");

  const errorFlashEl = document.getElementById("error-flash");
  const dangerVignetteEl = document.getElementById("danger-vignette");
  const mobileInput = document.getElementById("mobile-input");
  const touchKeyboardBtn = document.getElementById("touch-keyboard-btn");

  const startScreen = document.getElementById("start-screen");
  const pauseScreen = document.getElementById("pause-screen");
  const endScreen = document.getElementById("end-screen");
  const hudBar = document.getElementById("hud-bar");

  const setupForm = document.getElementById("setup-form");
  const participantInput = document.getElementById("participant-id");
  const participantErrorEl = document.getElementById("participant-error");
  const durationSelect = document.getElementById("duration-select");
  const timerPreviewEl = document.getElementById("timer-preview");
  const modeBtns = Array.from(document.querySelectorAll(".mode-btn"));

  const startMuteBtn = document.getElementById("start-mute-btn");
  const hudMuteBtn = document.getElementById("hud-mute-btn");
  const hudPauseBtn = document.getElementById("hud-pause-btn");

  const hudPlayerEl = document.getElementById("hud-player");
  const hudModeEl = document.getElementById("hud-mode");
  const hudWaveEl = document.getElementById("hud-wave");
  const hudStreakEl = document.getElementById("hud-streak");
  const hudStreakValEl = document.getElementById("hud-streak-val");
  const hudTimerEl = document.getElementById("hud-timer");
  const hudScoreEl = document.getElementById("hud-score");
  const hudWpmEl = document.getElementById("hud-wpm");
  const hudAccuracyEl = document.getElementById("hud-accuracy");
  const hudWordsEl = document.getElementById("hud-words");

  const resumeBtn = document.getElementById("resume-btn");
  const pauseRestartBtn = document.getElementById("pause-restart-btn");
  const pauseEndBtn = document.getElementById("pause-end-btn");

  const endStatusEl = document.getElementById("end-status");
  const endParticipantEl = document.getElementById("end-participant");
  const endModeMetaEl = document.getElementById("end-mode-meta");
  const resScoreEl = document.getElementById("res-score");
  const resWpmEl = document.getElementById("res-wpm");
  const resAccuracyEl = document.getElementById("res-accuracy");
  const resWordsEl = document.getElementById("res-words");
  const resErrorsEl = document.getElementById("res-errors");
  const resTimeEl = document.getElementById("res-time");

  const copyResultBtn = document.getElementById("copy-result-btn");
  const playAgainBtn = document.getElementById("play-again-btn");
  const changeSetupBtn = document.getElementById("change-setup-btn");

  /* ------------------------------------------------------------------------
   * Settings & Runtime State
   * ------------------------------------------------------------------------ */
  const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;

  const settings = {
    participant: localStorage.getItem("sudarshan_participant") || "",
    duration: 300, // Fixed 5-minute default (05:00)
    mode: "coding" // IT & Coding default
  };

  const view = {
    width: window.innerWidth,
    height: window.innerHeight,
    dpr: Math.min(window.devicePixelRatio || 1, 2),
    hudHeight: 64,
    breachY: window.innerHeight - 88,
    shipY: window.innerHeight - 42
  };

  const state = {
    phase: "setup", // "setup" | "playing" | "paused" | "ended"
    timeRemaining: 300,
    elapsed: 0,
    currentStage: 1,
    bannerText: "",
    bannerLife: 0,
    bannerMaxLife: 2.2,

    spawnTimer: 0.4,
    lastCountdownSec: null,
    lastResult: null,

    score: 0,
    correctKeystrokes: 0,
    errors: 0,
    wordsDestroyed: 0,
    streak: 0,

    targetId: null,
    nextWordId: 1,
    words: [],
    lasers: [],
    particles: [],
    shockwaves: [],
    popups: [],
    recentWords: [],

    shipAngle: -Math.PI / 2,
    muzzleFlash: 0,
    shakeMag: 0,
    errorFlashTimeout: null,
    copyTimeout: null,
    lastFrameTime: 0
  };

  let stars = [];

  /* ------------------------------------------------------------------------
   * Utilities
   * ------------------------------------------------------------------------ */
  function formatTime(seconds) {
    const clamped = Math.max(0, Math.round(seconds));
    const mins = Math.floor(clamped / 60);
    const secs = clamped % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  function formatCountdown(seconds) {
    const clamped = Math.max(0, Math.ceil(seconds));
    const mins = Math.floor(clamped / 60);
    const secs = clamped % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  function formatNumber(n) {
    return Math.round(n).toLocaleString("en-US");
  }

  function computeWpm(correctKeys, elapsedSeconds) {
    if (correctKeys <= 0 || elapsedSeconds <= 0.25) return 0;
    const minutes = Math.max(elapsedSeconds, 1) / 60;
    return Math.round(correctKeys / 5 / minutes);
  }

  function computeAccuracy(correctKeys, errors) {
    const total = correctKeys + errors;
    if (total === 0) return 100;
    return (correctKeys / total) * 100;
  }

  function computeCurrentStage() {
    if (settings.duration === 300) {
      // Exact minute-by-minute endurance progression for 5-minute official round
      return Math.min(5, Math.floor(state.elapsed / 60) + 1);
    }
    // Proportional 5-stage ramp for shorter practice rounds (60s / 180s)
    const ratio = Math.min(0.999, state.elapsed / Math.max(1, settings.duration));
    return Math.min(5, Math.floor(ratio * 5) + 1);
  }

  function getWordFontSize() {
    if (view.width < 520) return 15;
    if (view.width < 900) return 17;
    return 19;
  }

  function getWordBox(wordObj) {
    const fontSize = getWordFontSize();
    ctx.font = `600 ${fontSize}px "JetBrains Mono", monospace`;
    const textWidth = ctx.measureText(wordObj.remaining).width;
    const padX = 12;
    const padY = 6;
    return {
      fontSize,
      textWidth,
      boxW: textWidth + padX * 2,
      boxH: fontSize + padY * 2
    };
  }

  function lerpAngle(current, target, factor) {
    let diff = target - current;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    return current + diff * factor;
  }

  function syncMuteUI() {
    startMuteBtn.classList.toggle("is-muted", SoundFX.muted);
    hudMuteBtn.classList.toggle("is-muted", SoundFX.muted);
    const label = SoundFX.muted ? "Unmute sound" : "Mute sound";
    startMuteBtn.setAttribute("aria-label", label);
    hudMuteBtn.setAttribute("aria-label", label);
  }

  /* ------------------------------------------------------------------------
   * Canvas Sizing & Starfield
   * ------------------------------------------------------------------------ */
  function createStars() {
    const count = Math.min(180, Math.max(70, Math.floor((view.width * view.height) / 9500)));
    stars = [];
    for (let i = 0; i < count; i++) {
      const layer = Math.random();
      let speed, radius, alpha, color;
      if (layer < 0.62) {
        speed = 10 + Math.random() * 14;
        radius = 0.7 + Math.random() * 0.55;
        alpha = 0.2 + Math.random() * 0.3;
        color = "#cbd5e1";
      } else if (layer < 0.9) {
        speed = 24 + Math.random() * 18;
        radius = 1.0 + Math.random() * 0.7;
        alpha = 0.36 + Math.random() * 0.34;
        color = "#f8fafc";
      } else {
        speed = 42 + Math.random() * 24;
        radius = 1.2 + Math.random() * 0.8;
        alpha = 0.45 + Math.random() * 0.38;
        color = Math.random() < 0.45 ? "#00f5ff" : "#f8fafc";
      }
      stars.push({
        x: Math.random() * view.width,
        y: Math.random() * view.height,
        speed,
        radius,
        alpha,
        color,
        twinklePhase: Math.random() * Math.PI * 2,
        twinkleSpeed: 1 + Math.random() * 2
      });
    }
  }

  function resizeCanvas() {
    view.width = window.innerWidth;
    view.height = window.innerHeight;
    view.dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(view.width * view.dpr);
    canvas.height = Math.round(view.height * view.dpr);
    ctx.setTransform(view.dpr, 0, 0, view.dpr, 0, 0);

    view.hudHeight = view.width <= 820 ? 76 : 64;
    view.shipY = view.height - (isTouchDevice ? 78 : 42);
    view.breachY = view.shipY - 46;

    for (const w of state.words) {
      const { boxW } = getWordBox(w);
      const minX = boxW / 2 + 18;
      const maxX = Math.max(minX, view.width - boxW / 2 - 18);
      w.x = Math.min(Math.max(w.x, minX), maxX);
    }

    if (stars.length === 0) {
      createStars();
    } else {
      for (const s of stars) {
        if (s.x > view.width) s.x = Math.random() * view.width;
        if (s.y > view.height) s.y = Math.random() * view.height;
      }
    }
  }

  /* ------------------------------------------------------------------------
   * Word Spawning & Effects
   * ------------------------------------------------------------------------ */
  function pickWordText(stage) {
    const bank = WORD_LISTS[settings.mode] || WORD_LISTS.coding;
    const activeFirstLetters = new Set(state.words.map((w) => w.remaining[0]).filter(Boolean));
    const activeTexts = new Set(state.words.map((w) => w.original));
    const recentSet = new Set(state.recentWords);

    // Gradually welcome longer words as stage climbs from 1 → 5
    const preferMinLen = settings.mode === "hardcore" ? 7 : Math.min(5, 3 + Math.floor((stage - 1) / 2));
    const preferMaxLen = settings.mode === "hardcore" ? 16 : 6 + stage * 2;

    let candidates = bank.filter(
      (w) =>
        !activeTexts.has(w) &&
        !recentSet.has(w) &&
        !activeFirstLetters.has(w[0]) &&
        w.length >= preferMinLen &&
        w.length <= preferMaxLen
    );

    if (candidates.length < 6) {
      candidates = bank.filter((w) => !activeTexts.has(w) && !activeFirstLetters.has(w[0]));
    }
    if (candidates.length === 0) {
      candidates = bank.filter((w) => !activeTexts.has(w));
    }
    if (candidates.length === 0) {
      return bank[Math.floor(Math.random() * bank.length)];
    }

    const chosen = candidates[Math.floor(Math.random() * candidates.length)];
    state.recentWords.push(chosen);
    if (state.recentWords.length > 36) {
      state.recentWords.shift();
    }
    return chosen;
  }

  function spawnWord() {
    const config = MODE_CONFIG[settings.mode];
    const stageCfg = config.stages[state.currentStage - 1];
    const text = pickWordText(state.currentStage);

    const heightScale = Math.max(0.76, Math.min(1.25, view.height / 720));
    const speed = stageCfg.speed * (0.9 + Math.random() * 0.2) * heightScale;

    const wordObj = {
      id: state.nextWordId++,
      original: text,
      remaining: text,
      x: view.width / 2,
      y: view.hudHeight - 24,
      speed,
      hitFlash: 0,
      errorFlash: 0,
      spawnFade: 0
    };

    const { boxW } = getWordBox(wordObj);
    const margin = Math.min(48, Math.max(18, view.width * 0.04));
    const minX = boxW / 2 + margin;
    const maxX = Math.max(minX, view.width - boxW / 2 - margin);

    // Avoid overlapping recently spawned upper words
    let bestX = minX + Math.random() * (maxX - minX);
    let bestOverlap = Infinity;
    for (let attempt = 0; attempt < 16; attempt++) {
      const candidateX = minX + Math.random() * (maxX - minX);
      let overlapScore = 0;
      for (const other of state.words) {
        if (other.y < view.hudHeight + 135) {
          const otherBox = getWordBox(other);
          const minDist = (boxW + otherBox.boxW) / 2 + 18;
          const dx = Math.abs(candidateX - other.x);
          if (dx < minDist) {
            overlapScore += minDist - dx;
          }
        }
      }
      if (overlapScore === 0) {
        bestX = candidateX;
        break;
      }
      if (overlapScore < bestOverlap) {
        bestOverlap = overlapScore;
        bestX = candidateX;
      }
    }

    wordObj.x = bestX;
    state.words.push(wordObj);
  }

  function spawnParticles(x, y, count, palette, speedRange = [60, 220], sizeRange = [1.5, 3.6], lifeRange = [0.24, 0.56]) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const spd = speedRange[0] + Math.random() * (speedRange[1] - speedRange[0]);
      const life = lifeRange[0] + Math.random() * (lifeRange[1] - lifeRange[0]);
      state.particles.push({
        x,
        y,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd,
        size: sizeRange[0] + Math.random() * (sizeRange[1] - sizeRange[0]),
        color: palette[Math.floor(Math.random() * palette.length)],
        life,
        maxLife: life
      });
    }
  }

  function spawnLaser(targetX, targetY, isKillShot) {
    const shipX = view.width / 2;
    const shipY = view.shipY;
    const muzzleX = shipX + Math.cos(state.shipAngle) * 18;
    const muzzleY = shipY + Math.sin(state.shipAngle) * 18;
    state.lasers.push({
      x1: muzzleX,
      y1: muzzleY,
      x2: targetX,
      y2: targetY,
      life: isKillShot ? 0.16 : 0.11,
      maxLife: isKillShot ? 0.16 : 0.11,
      isKillShot
    });
    state.muzzleFlash = 1;
  }

  function triggerErrorFeedback(lockedWord) {
    state.errors += 1;
    state.streak = 0;
    state.shakeMag = Math.max(state.shakeMag, 6.5);

    if (lockedWord) {
      lockedWord.errorFlash = 1;
    }

    errorFlashEl.classList.add("is-active");
    clearTimeout(state.errorFlashTimeout);
    state.errorFlashTimeout = setTimeout(() => {
      errorFlashEl.classList.remove("is-active");
    }, 115);

    SoundFX.playError();
    updateHud();
  }

  /* ------------------------------------------------------------------------
   * Typing & Target Lock
   * ------------------------------------------------------------------------ */
  function getLockedWord() {
    if (state.targetId === null) return null;
    const found = state.words.find((w) => w.id === state.targetId);
    if (!found) {
      state.targetId = null;
      return null;
    }
    return found;
  }

  function handleTypedLetter(rawChar) {
    if (state.phase !== "playing") return;
    const ch = rawChar.toLowerCase();
    if (!/^[a-z]$/.test(ch)) return;

    let target = getLockedWord();

    if (!target) {
      let bestMatch = null;
      for (const w of state.words) {
        if (w.remaining[0] === ch && w.y >= view.hudHeight - 28) {
          if (!bestMatch || w.y > bestMatch.y) {
            bestMatch = w;
          }
        }
      }
      if (!bestMatch) {
        triggerErrorFeedback(null);
        return;
      }
      target = bestMatch;
      state.targetId = target.id;
    }

    if (target.remaining[0] !== ch) {
      triggerErrorFeedback(target);
      return;
    }

    const { textWidth } = getWordBox(target);
    const charHitX = target.x - textWidth / 2 + 5;
    const charHitY = target.y;

    state.shipAngle = Math.atan2(charHitY - view.shipY, charHitX - view.width / 2);

    const typedCount = target.original.length - target.remaining.length + 1;
    const progressRatio = typedCount / target.original.length;
    const isKill = target.remaining.length === 1;

    target.remaining = target.remaining.slice(1);
    target.hitFlash = 1;
    target.y = Math.max(view.hudHeight - 10, target.y - 3.5);

    state.correctKeystrokes += 1;
    state.streak += 1;

    const mult = MODE_CONFIG[settings.mode].multiplier;
    state.score += Math.round(10 * mult);

    spawnLaser(charHitX, charHitY, isKill);

    if (isKill) {
      const bonus = Math.round((50 + target.original.length * 5) * mult) + Math.min(state.streak, 15) * 4;
      state.score += bonus;
      state.wordsDestroyed += 1;

      spawnParticles(
        target.x,
        target.y,
        22,
        ["#00f5ff", "#f8fafc", "#cbd5e1"],
        [70, 240],
        [1.6, 3.8],
        [0.28, 0.64]
      );
      state.shockwaves.push({
        x: target.x,
        y: target.y,
        radius: 10,
        maxRadius: 52 + target.original.length * 3,
        life: 0.34,
        maxLife: 0.34
      });
      state.popups.push({
        x: target.x,
        y: target.y - 8,
        text: `+${bonus}`,
        life: 0.72,
        maxLife: 0.72
      });

      state.words = state.words.filter((w) => w.id !== target.id);
      state.targetId = null;
      state.shakeMag = Math.max(state.shakeMag, 3);
      SoundFX.playExplode();

      if (state.words.length === 0) {
        state.spawnTimer = Math.min(state.spawnTimer, 0.25);
      }
    } else {
      spawnParticles(
        charHitX,
        charHitY,
        6,
        ["#00f5ff", "#f8fafc"],
        [38, 120],
        [1.2, 2.4],
        [0.14, 0.28]
      );
      SoundFX.playLaser(progressRatio);
    }

    updateHud();
  }

  /* ------------------------------------------------------------------------
   * HUD & Screen Lifecycle
   * ------------------------------------------------------------------------ */
  function updateHud() {
    hudPlayerEl.textContent = settings.participant || "Participant";
    hudModeEl.textContent = MODE_CONFIG[settings.mode].label;
    hudWaveEl.textContent = settings.duration === 300 ? `MIN ${state.currentStage}` : `LVL ${state.currentStage}`;

    hudTimerEl.textContent = formatCountdown(state.timeRemaining);
    hudTimerEl.classList.toggle("is-warning", state.phase === "playing" && state.timeRemaining <= 15 && state.timeRemaining > 0);

    hudScoreEl.textContent = formatNumber(state.score);
    hudWpmEl.textContent = String(computeWpm(state.correctKeystrokes, state.elapsed));
    hudAccuracyEl.textContent = `${Math.round(computeAccuracy(state.correctKeystrokes, state.errors))}%`;
    hudWordsEl.textContent = String(state.wordsDestroyed);

    if (state.streak >= 5) {
      hudStreakEl.classList.remove("hidden");
      hudStreakValEl.textContent = String(state.streak);
    } else {
      hudStreakEl.classList.add("hidden");
    }
  }

  function showOnlyOverlay(overlayEl) {
    startScreen.classList.add("hidden");
    pauseScreen.classList.add("hidden");
    endScreen.classList.add("hidden");
    if (overlayEl) {
      overlayEl.classList.remove("hidden");
    }
  }

  function resetRoundData() {
    state.timeRemaining = settings.duration;
    state.elapsed = 0;
    state.currentStage = 1;
    state.bannerText = settings.duration === 300 ? "MINUTE 1" : "STAGE 1";
    state.bannerLife = 1.6;
    state.spawnTimer = 0.3;
    state.lastCountdownSec = null;

    state.score = 0;
    state.correctKeystrokes = 0;
    state.errors = 0;
    state.wordsDestroyed = 0;
    state.streak = 0;

    state.targetId = null;
    state.words = [];
    state.lasers = [];
    state.particles = [];
    state.shockwaves = [];
    state.popups = [];
    state.recentWords = [];

    state.shipAngle = -Math.PI / 2;
    state.muzzleFlash = 0;
    state.shakeMag = 0;
    dangerVignetteEl.classList.remove("is-active");
    errorFlashEl.classList.remove("is-active");
  }

  function startMatch() {
    SoundFX.ensureContext();
    resetRoundData();
    state.phase = "playing";

    showOnlyOverlay(null);
    hudBar.classList.remove("hidden");
    if (isTouchDevice) {
      touchKeyboardBtn.classList.remove("hidden");
    }

    // Immediate opening pair for crisp start
    spawnWord();
    spawnWord();
    state.spawnTimer = 1.45;

    updateHud();
    if (isTouchDevice) {
      mobileInput.focus();
    } else if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  }

  function pauseMatch() {
    if (state.phase !== "playing") return;
    state.phase = "paused";
    showOnlyOverlay(pauseScreen);
    dangerVignetteEl.classList.remove("is-active");
    resumeBtn.focus();
  }

  function resumeMatch() {
    if (state.phase !== "paused") return;
    state.phase = "playing";
    state.lastFrameTime = performance.now();
    showOnlyOverlay(null);
    if (isTouchDevice) {
      mobileInput.focus();
    }
  }

  function endMatch(status) {
    if (state.phase === "ended") return;
    state.phase = "ended";
    if (status === "COMPLETED") {
      state.timeRemaining = 0;
    }

    dangerVignetteEl.classList.remove("is-active");
    touchKeyboardBtn.classList.add("hidden");
    updateHud();
    SoundFX.playFinish(status);

    const avgWpm = computeWpm(state.correctKeystrokes, state.elapsed);
    const accuracyVal = computeAccuracy(state.correctKeystrokes, state.errors);
    const timeText = status === "COMPLETED" ? formatTime(settings.duration) : formatTime(state.elapsed);
    const modeLabel = MODE_CONFIG[settings.mode].label;

    state.lastResult = {
      participant: settings.participant,
      modeLabel,
      status,
      durationText: formatTime(settings.duration),
      timeText,
      score: state.score,
      wpm: avgWpm,
      accuracy: accuracyVal.toFixed(1),
      wordsDestroyed: state.wordsDestroyed,
      errors: state.errors
    };

    endStatusEl.textContent = status;
    endStatusEl.classList.toggle("is-breach", status === "BREACHED");
    endParticipantEl.textContent = settings.participant;
    endModeMetaEl.textContent = `${modeLabel} · ${formatTime(settings.duration)}`;
    resScoreEl.textContent = formatNumber(state.score);
    resWpmEl.textContent = String(avgWpm);
    resAccuracyEl.textContent = `${accuracyVal.toFixed(1)}%`;
    resWordsEl.textContent = String(state.wordsDestroyed);
    resErrorsEl.textContent = String(state.errors);
    resTimeEl.textContent = timeText;

    copyResultBtn.textContent = "Copy Result";
    copyResultBtn.classList.remove("is-copied");

    showOnlyOverlay(endScreen);
    copyResultBtn.focus();
  }

  function returnToSetup() {
    state.phase = "setup";
    resetRoundData();
    hudBar.classList.add("hidden");
    touchKeyboardBtn.classList.add("hidden");
    showOnlyOverlay(startScreen);
    participantInput.focus();
  }

  async function copyResultToClipboard() {
    if (!state.lastResult) return;
    const r = state.lastResult;
    const summary = [
      "Sudarshan Typeathon | IT Club DNICA (06–09 Jan 2027)",
      `Participant: ${r.participant}`,
      `Category: ${r.modeLabel}`,
      `Status: ${r.status}`,
      `Final Score: ${formatNumber(r.score)}`,
      `Average WPM: ${r.wpm}`,
      `Accuracy: ${r.accuracy}%`,
      `Words Destroyed: ${r.wordsDestroyed}`,
      `Errors: ${r.errors}`,
      `Time Survived / Completed: ${r.timeText} / ${r.durationText}`
    ].join("\n");

    let copied = false;
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(summary);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (!copied) {
      const ta = document.createElement("textarea");
      ta.value = summary;
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      try {
        copied = document.execCommand("copy");
      } catch {
        copied = false;
      }
      document.body.removeChild(ta);
    }

    if (copied) {
      copyResultBtn.textContent = "Copied! Ready to Paste ✓";
      copyResultBtn.classList.add("is-copied");
      clearTimeout(state.copyTimeout);
      state.copyTimeout = setTimeout(() => {
        copyResultBtn.textContent = "Copy Result";
        copyResultBtn.classList.remove("is-copied");
      }, 2400);
    }
  }

  /* ------------------------------------------------------------------------
   * Simulation Update & Render
   * ------------------------------------------------------------------------ */
  function updateSimulation(dt) {
    const config = MODE_CONFIG[settings.mode];
    const stageStarFactor = state.phase === "playing" ? 1 + (state.currentStage - 1) * 0.16 : 0.6;
    for (const s of stars) {
      s.y += s.speed * config.starBoost * stageStarFactor * dt;
      s.twinklePhase += s.twinkleSpeed * dt;
      if (s.y > view.height + 4) {
        s.y = -4;
        s.x = Math.random() * view.width;
      }
    }

    if (state.shakeMag > 0) state.shakeMag = Math.max(0, state.shakeMag - dt * 36);
    if (state.muzzleFlash > 0) state.muzzleFlash = Math.max(0, state.muzzleFlash - dt * 11);
    if (state.bannerLife > 0) state.bannerLife = Math.max(0, state.bannerLife - dt);

    for (let i = state.lasers.length - 1; i >= 0; i--) {
      state.lasers[i].life -= dt;
      if (state.lasers[i].life <= 0) state.lasers.splice(i, 1);
    }

    for (let i = state.particles.length - 1; i >= 0; i--) {
      const p = state.particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        state.particles.splice(i, 1);
        continue;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= 0.96;
      p.vy *= 0.96;
    }

    for (let i = state.shockwaves.length - 1; i >= 0; i--) {
      const sw = state.shockwaves[i];
      sw.life -= dt;
      if (sw.life <= 0) {
        state.shockwaves.splice(i, 1);
        continue;
      }
      const t = 1 - sw.life / sw.maxLife;
      sw.radius = 10 + (sw.maxRadius - 10) * (1 - Math.pow(1 - t, 3));
    }

    for (let i = state.popups.length - 1; i >= 0; i--) {
      const pop = state.popups[i];
      pop.life -= dt;
      if (pop.life <= 0) {
        state.popups.splice(i, 1);
        continue;
      }
      pop.y -= 34 * dt;
    }

    if (state.phase !== "playing") return;

    state.elapsed += dt;
    state.timeRemaining = Math.max(0, state.timeRemaining - dt);

    // Check minute / stage escalation
    const nextStage = computeCurrentStage();
    if (nextStage > state.currentStage) {
      state.currentStage = nextStage;
      state.bannerText = settings.duration === 300 ? `MINUTE ${nextStage} · INTENSITY UP` : `STAGE ${nextStage} · SPEED UP`;
      state.bannerLife = state.bannerMaxLife;
      SoundFX.playStageUp();
    }

    // Countdown tick for last 3 seconds
    const ceilSec = Math.ceil(state.timeRemaining);
    if (ceilSec <= 3 && ceilSec >= 1 && ceilSec !== state.lastCountdownSec) {
      state.lastCountdownSec = ceilSec;
      SoundFX.playTick(ceilSec === 1 ? 880 : 620, 0.06, 0.045);
    }

    if (state.timeRemaining <= 0) {
      endMatch("COMPLETED");
      return;
    }

    // Spawn cadence according to current stage
    const stageCfg = config.stages[state.currentStage - 1];
    state.spawnTimer -= dt;
    if (state.spawnTimer <= 0 && state.words.length < stageCfg.maxActive) {
      spawnWord();
      state.spawnTimer = stageCfg.spawnInterval * (0.86 + Math.random() * 0.28);
    }

    // Advance words & detect bottom safety line breach
    let closestDangerRatio = 0;
    for (const w of state.words) {
      w.y += w.speed * dt;
      w.spawnFade = Math.min(1, w.spawnFade + dt * 4);
      if (w.hitFlash > 0) w.hitFlash = Math.max(0, w.hitFlash - dt * 6);
      if (w.errorFlash > 0) w.errorFlash = Math.max(0, w.errorFlash - dt * 5);

      const ratio = (w.y - view.hudHeight) / Math.max(1, view.breachY - view.hudHeight);
      if (ratio > closestDangerRatio) closestDangerRatio = ratio;

      if (w.y >= view.breachY) {
        spawnParticles(w.x, view.breachY, 26, ["#ff3b5c", "#f8fafc"], [80, 260], [2, 4.4], [0.35, 0.7]);
        state.shakeMag = 10;
        endMatch("BREACHED");
        return;
      }
    }

    dangerVignetteEl.classList.toggle("is-active", closestDangerRatio > 0.76);

    const targetWord = getLockedWord();
    const desiredAngle = targetWord
      ? Math.atan2(targetWord.y - view.shipY, targetWord.x - view.width / 2)
      : -Math.PI / 2;
    state.shipAngle = lerpAngle(state.shipAngle, desiredAngle, Math.min(1, dt * 16));

    updateHud();
  }

  function render() {
    ctx.save();

    // Pure deep navy space background (#0b0f19)
    ctx.fillStyle = "#0b0f19";
    ctx.fillRect(0, 0, view.width, view.height);

    // Subtle micro screen shake
    if (state.shakeMag > 0.1) {
      const sx = (Math.random() - 0.5) * state.shakeMag * 2;
      const sy = (Math.random() - 0.5) * state.shakeMag * 2;
      ctx.translate(sx, sy);
    }

    // Subtle moving stars
    for (const s of stars) {
      const twinkle = 0.78 + Math.sin(s.twinklePhase) * 0.22;
      ctx.globalAlpha = s.alpha * twinkle;
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    if (state.phase !== "setup") {
      // Bottom safety line
      const lineGrad = ctx.createLinearGradient(0, view.breachY, view.width, view.breachY);
      lineGrad.addColorStop(0, "rgba(0, 245, 255, 0)");
      lineGrad.addColorStop(0.25, "rgba(0, 245, 255, 0.28)");
      lineGrad.addColorStop(0.5, "rgba(0, 245, 255, 0.45)");
      lineGrad.addColorStop(0.75, "rgba(0, 245, 255, 0.28)");
      lineGrad.addColorStop(1, "rgba(0, 245, 255, 0)");
      ctx.strokeStyle = lineGrad;
      ctx.lineWidth = 1;
      ctx.setLineDash([6, 8]);
      ctx.beginPath();
      ctx.moveTo(0, view.breachY);
      ctx.lineTo(view.width, view.breachY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Brief stage transition banner (subtle watermark near upper middle)
      if (state.bannerLife > 0 && state.phase === "playing") {
        const progress = 1 - state.bannerLife / state.bannerMaxLife;
        const alpha = progress < 0.2 ? progress / 0.2 : Math.max(0, 1 - (progress - 0.2) / 0.8);
        ctx.save();
        ctx.globalAlpha = alpha * 0.42;
        ctx.font = `700 13px "JetBrains Mono", monospace`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = "#00f5ff";
        ctx.fillText(state.bannerText, view.width / 2, view.hudHeight + 28);
        ctx.restore();
      }

      // Lasers (cyan glow + crisp white core)
      for (const l of state.lasers) {
        const alpha = Math.max(0, l.life / l.maxLife);
        ctx.save();
        ctx.lineCap = "round";
        ctx.strokeStyle = `rgba(0, 245, 255, ${alpha * 0.72})`;
        ctx.lineWidth = (l.isKillShot ? 7.5 : 5) * alpha;
        ctx.beginPath();
        ctx.moveTo(l.x1, l.y1);
        ctx.lineTo(l.x2, l.y2);
        ctx.stroke();

        ctx.strokeStyle = `rgba(248, 250, 252, ${alpha})`;
        ctx.lineWidth = (l.isKillShot ? 2.2 : 1.5) * alpha;
        ctx.beginPath();
        ctx.moveTo(l.x1, l.y1);
        ctx.lineTo(l.x2, l.y2);
        ctx.stroke();
        ctx.restore();
      }

      // Shockwaves (cyan rings)
      for (const sw of state.shockwaves) {
        const alpha = Math.max(0, sw.life / sw.maxLife);
        ctx.save();
        ctx.strokeStyle = "#00f5ff";
        ctx.globalAlpha = alpha * 0.7;
        ctx.lineWidth = 2 * alpha + 0.5;
        ctx.beginPath();
        ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Player emitter ship
      drawShip();

      // Falling words (render locked target on top)
      const locked = getLockedWord();
      for (const w of state.words) {
        if (locked && w.id === locked.id) continue;
        drawWord(w, false);
      }
      if (locked) {
        drawWord(locked, true);
      }
    }

    // Particles
    for (const p of state.particles) {
      const alpha = Math.max(0, p.life / p.maxLife);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * (0.4 + 0.6 * alpha), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Floating +score popups
    for (const pop of state.popups) {
      const alpha = Math.max(0, pop.life / pop.maxLife);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = `700 13px "JetBrains Mono", monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#00f5ff";
      ctx.fillText(pop.text, pop.x, pop.y);
      ctx.restore();
    }

    ctx.restore();
  }

  function drawShip() {
    const x = view.width / 2;
    const y = view.shipY;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(state.shipAngle + Math.PI / 2);

    // Subtle cyan thruster glow
    const thrust = ctx.createRadialGradient(0, 14, 1, 0, 18, 16);
    thrust.addColorStop(0, "rgba(0, 245, 255, 0.5)");
    thrust.addColorStop(1, "rgba(0, 245, 255, 0)");
    ctx.fillStyle = thrust;
    ctx.beginPath();
    ctx.arc(0, 16, 16, 0, Math.PI * 2);
    ctx.fill();

    // Minimal chevron hull
    ctx.fillStyle = "#0b0f19";
    ctx.strokeStyle = "#00f5ff";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, -18);
    ctx.lineTo(13, 12);
    ctx.lineTo(0, 6);
    ctx.lineTo(-13, 12);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Crisp white cockpit core
    ctx.fillStyle = "#f8fafc";
    ctx.beginPath();
    ctx.arc(0, -3, 2.3 + state.muzzleFlash * 2, 0, Math.PI * 2);
    ctx.fill();

    if (state.muzzleFlash > 0.05) {
      ctx.globalAlpha = state.muzzleFlash;
      ctx.fillStyle = "#00f5ff";
      ctx.beginPath();
      ctx.arc(0, -19, 4 + state.muzzleFlash * 3.5, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  function drawRoundedRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function drawWord(wordObj, isLocked) {
    const { fontSize, textWidth, boxW, boxH } = getWordBox(wordObj);
    const left = wordObj.x - boxW / 2;
    const top = wordObj.y - boxH / 2;

    const dangerRatio = Math.max(
      0,
      Math.min(1, (wordObj.y - view.hudHeight) / Math.max(1, view.breachY - view.hudHeight))
    );
    const nearDanger = dangerRatio > 0.74;

    ctx.save();
    ctx.globalAlpha = Math.max(0.15, wordObj.spawnFade);

    // Subtle targeting sightline
    if (isLocked) {
      ctx.save();
      ctx.strokeStyle = "rgba(0, 245, 255, 0.16)";
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 6]);
      ctx.beginPath();
      ctx.moveTo(view.width / 2, view.shipY);
      ctx.lineTo(wordObj.x, wordObj.y);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    // Pill backdrop
    drawRoundedRect(left, top, boxW, boxH, 8);
    if (wordObj.errorFlash > 0.1) {
      ctx.fillStyle = "rgba(62, 12, 24, 0.9)";
    } else if (isLocked) {
      ctx.fillStyle = "rgba(0, 32, 42, 0.92)";
    } else {
      ctx.fillStyle = "rgba(11, 15, 25, 0.85)";
    }
    ctx.fill();

    // Border
    if (wordObj.errorFlash > 0.1) {
      ctx.strokeStyle = "#ff3b5c";
      ctx.lineWidth = 1.8;
    } else if (isLocked) {
      ctx.shadowColor = "rgba(0, 245, 255, 0.45)";
      ctx.shadowBlur = 14;
      ctx.strokeStyle = "#00f5ff";
      ctx.lineWidth = 1.6;
    } else if (nearDanger) {
      ctx.strokeStyle = "rgba(255, 59, 92, 0.7)";
      ctx.lineWidth = 1.3;
    } else {
      ctx.strokeStyle = "rgba(203, 213, 225, 0.24)";
      ctx.lineWidth = 1;
    }
    ctx.stroke();
    ctx.shadowBlur = 0;

    // Cyan reticle corner brackets for locked target
    if (isLocked) {
      const tick = 5;
      const pad = 4;
      ctx.strokeStyle = "#f8fafc";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(left - pad, top - pad + tick);
      ctx.lineTo(left - pad, top - pad);
      ctx.lineTo(left - pad + tick, top - pad);

      ctx.moveTo(left + boxW + pad - tick, top - pad);
      ctx.lineTo(left + boxW + pad, top - pad);
      ctx.lineTo(left + boxW + pad, top - pad + tick);

      ctx.moveTo(left - pad, top + boxH + pad - tick);
      ctx.lineTo(left - pad, top + boxH + pad);
      ctx.lineTo(left - pad + tick, top + boxH + pad);

      ctx.moveTo(left + boxW + pad - tick, top + boxH + pad);
      ctx.lineTo(left + boxW + pad, top + boxH + pad);
      ctx.lineTo(left + boxW + pad, top + boxH + pad - tick);
      ctx.stroke();
    }

    // Word text
    ctx.font = `600 ${fontSize}px "JetBrains Mono", monospace`;
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";

    const textX = wordObj.x - textWidth / 2;
    const textY = wordObj.y + 0.5;
    const firstChar = wordObj.remaining[0] || "";
    const restChars = wordObj.remaining.slice(1);
    const firstWidth = ctx.measureText(firstChar).width;

    if (isLocked) {
      ctx.fillStyle = wordObj.hitFlash > 0.4 ? "#f8fafc" : "#00f5ff";
      ctx.fillText(firstChar, textX, textY);
      ctx.fillStyle = "#f8fafc";
      ctx.fillText(restChars, textX + firstWidth, textY);
    } else if (nearDanger) {
      ctx.fillStyle = "#f8fafc";
      ctx.fillText(firstChar, textX, textY);
      ctx.fillStyle = "#cbd5e1";
      ctx.fillText(restChars, textX + firstWidth, textY);
    } else {
      ctx.fillStyle = "#00f5ff";
      ctx.fillText(firstChar, textX, textY);
      ctx.fillStyle = "#f1f5f9";
      ctx.fillText(restChars, textX + firstWidth, textY);
    }

    ctx.restore();
  }

  function loop(timestamp) {
    if (!state.lastFrameTime) state.lastFrameTime = timestamp;
    const dt = Math.min(0.05, Math.max(0, (timestamp - state.lastFrameTime) / 1000));
    state.lastFrameTime = timestamp;

    updateSimulation(dt);
    render();
    window.requestAnimationFrame(loop);
  }

  /* ------------------------------------------------------------------------
   * Form Initialization & Event Listeners
   * ------------------------------------------------------------------------ */
  function initSetupControls() {
    participantInput.value = settings.participant;
    durationSelect.value = String(settings.duration);
    timerPreviewEl.textContent = formatTime(settings.duration);
    syncMuteUI();

    participantInput.addEventListener("input", () => {
      if (participantInput.value.trim()) {
        participantInput.classList.remove("is-invalid");
        participantErrorEl.classList.add("hidden");
      }
    });

    durationSelect.addEventListener("change", () => {
      const secs = Number(durationSelect.value);
      if ([60, 180, 300].includes(secs)) {
        settings.duration = secs;
        timerPreviewEl.textContent = formatTime(secs);
      }
    });

    modeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.dataset.mode;
        if (!MODE_CONFIG[mode]) return;
        settings.mode = mode;
        modeBtns.forEach((b) => {
          const active = b.dataset.mode === mode;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-checked", String(active));
        });
      });
    });

    setupForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const rawId = participantInput.value.trim();
      if (!rawId) {
        participantInput.classList.add("is-invalid");
        participantErrorEl.classList.remove("hidden");
        participantInput.focus();
        return;
      }

      settings.participant = rawId;
      settings.duration = Number(durationSelect.value) || 300;
      localStorage.setItem("sudarshan_participant", rawId);

      startMatch();
    });
  }

  function handleMuteToggle() {
    SoundFX.toggleMute();
    syncMuteUI();
    if (state.phase === "playing" && document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  }

  startMuteBtn.addEventListener("click", handleMuteToggle);
  hudMuteBtn.addEventListener("click", handleMuteToggle);

  hudPauseBtn.addEventListener("click", () => {
    if (state.phase === "playing") pauseMatch();
    else if (state.phase === "paused") resumeMatch();
  });

  resumeBtn.addEventListener("click", resumeMatch);
  pauseRestartBtn.addEventListener("click", startMatch);
  pauseEndBtn.addEventListener("click", () => endMatch("ENDED EARLY"));

  copyResultBtn.addEventListener("click", copyResultToClipboard);
  playAgainBtn.addEventListener("click", startMatch);
  changeSetupBtn.addEventListener("click", returnToSetup);

  // Touch input bridge
  touchKeyboardBtn.addEventListener("click", () => mobileInput.focus());
  canvas.addEventListener("click", () => {
    if (state.phase === "playing" && isTouchDevice) {
      mobileInput.focus();
    }
  });
  mobileInput.addEventListener("input", () => {
    const val = mobileInput.value;
    if (val) {
      for (const ch of val) handleTypedLetter(ch);
      mobileInput.value = "";
    }
  });

  // Global keyboard handler
  window.addEventListener("keydown", (e) => {
    if (state.phase === "playing") {
      if (e.key === "Escape") {
        e.preventDefault();
        pauseMatch();
        return;
      }
      if (e.key === "Tab") {
        e.preventDefault();
        return;
      }
      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
      if (document.activeElement === mobileInput) return;
      if (e.key.length === 1 && /^[a-zA-Z]$/.test(e.key)) {
        e.preventDefault();
        handleTypedLetter(e.key);
      }
    } else if (state.phase === "paused") {
      if (e.key === "Escape") {
        e.preventDefault();
        resumeMatch();
      }
    }
  });

  // Prevent accidental refresh / closing tab during an active match
  window.addEventListener("beforeunload", (e) => {
    if (state.phase === "playing" || state.phase === "paused") {
      e.preventDefault();
      e.returnValue = "";
    }
  });

  // Auto-pause if participant switches tabs mid-match
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && state.phase === "playing") {
      pauseMatch();
    }
  });

  window.addEventListener("resize", resizeCanvas);

  /* ------------------------------------------------------------------------
   * Boot
   * ------------------------------------------------------------------------ */
  initSetupControls();
  resizeCanvas();
  window.requestAnimationFrame(loop);
})();
