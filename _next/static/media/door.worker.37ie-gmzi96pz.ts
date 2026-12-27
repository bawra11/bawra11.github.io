import { findAll } from "./match.ts";

self.onmessage = (e) => self.postMessage(findAll(e.data.pattern, e.data.flags, e.data.text));
self.postMessage("ready");
