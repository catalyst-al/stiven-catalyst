// "Download all" (the Downloads page, and beside "Download PDF" on the publications, essays and reflections): one
// ZIP with every file of the site in the page's language and the file with all the writing, put together in the
// reader's browser. The list comes from /downloads/all-<lang>.json (src/downloads-manifest.njk); the files are
// fetched one after another from this site and stored as they are (PDF and MP3 are compressed already), so the
// archive needs no library and the phone does no compressing. A button with data-section takes one section only.
// Nothing is sent anywhere. The list is read from the server at every click, never from a copy, and has to be the
// list of this page's language in the form the site writes it; otherwise there is no archive. Every answer is checked before it goes in: a whole answer (200), not empty, the kind of
// file its name says, as long as the list says where the list gives a length, and the very bytes where the list gives
// their fingerprint (SHA-256), which it has to give for every PDF of the publications. A file that fails is left
// out; the archive is then named and announced as incomplete, with the names of what is missing and a way to try again.
(() => {
  // The partial that draws a button also names this script, so a page with several buttons loads it more than once.
  if (window.scDownloadAll) return;
  window.scDownloadAll = true;
  const buttons = [...document.querySelectorAll("[data-download-all]")];
  if (!buttons.length) return;
  // Without the script the button would do nothing, so it is drawn only now.
  buttons.forEach((button) => { button.hidden = false; });

  // CRC-32 of the bytes, as every ZIP reader checks it.
  const table = new Uint32Array(256).map((_, n) => {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    return c >>> 0;
  });
  const crc32 = (bytes) => {
    let c = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) c = table[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  };

  // SHA-256 of the bytes, in hex: by the browser where it can (Web Crypto, on a page served over HTTPS), otherwise
  // worked out here, so a file whose fingerprint the list gives is checked in every browser.
  const K = new Uint32Array([
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
  ]);
  const sha256Here = (bytes) => {
    const h = new Uint32Array([0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19]);
    const padded = new Uint8Array(Math.ceil((bytes.length + 9) / 64) * 64);
    padded.set(bytes);
    padded[bytes.length] = 0x80;
    const view = new DataView(padded.buffer);
    view.setUint32(padded.length - 8, Math.floor(bytes.length / 0x20000000));
    view.setUint32(padded.length - 4, (bytes.length * 8) >>> 0);
    const w = new Uint32Array(64);
    for (let at = 0; at < padded.length; at += 64) {
      for (let i = 0; i < 16; i++) w[i] = view.getUint32(at + i * 4);
      for (let i = 16; i < 64; i++) {
        const x = w[i - 15];
        const y = w[i - 2];
        w[i] = w[i - 16] + (((x >>> 7) | (x << 25)) ^ ((x >>> 18) | (x << 14)) ^ (x >>> 3)) + w[i - 7] + (((y >>> 17) | (y << 15)) ^ ((y >>> 19) | (y << 13)) ^ (y >>> 10));
      }
      let [a, b, c, d, e, f, g, k] = h;
      for (let i = 0; i < 64; i++) {
        const t1 = (k + (((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7))) + ((e & f) ^ (~e & g)) + K[i] + w[i]) | 0;
        const t2 = ((((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10))) + ((a & b) ^ (a & c) ^ (b & c))) | 0;
        k = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
      }
      h[0] += a; h[1] += b; h[2] += c; h[3] += d; h[4] += e; h[5] += f; h[6] += g; h[7] += k;
    }
    return [...h].map((n) => n.toString(16).padStart(8, "0")).join("");
  };
  const sha256 = async (bytes) => {
    try {
      return [...new Uint8Array(await window.crypto.subtle.digest("SHA-256", bytes))].map((b) => b.toString(16).padStart(2, "0")).join("");
    } catch {
      return sha256Here(bytes);
    }
  };

  // The ZIP itself: for each file a local header and its bytes, then the central directory and its end. Names in
  // UTF-8 (flag 0x0800), the files stored (method 0). Plain ZIP, so up to 4 GB, which a language stays well under.
  const zip = (entries) => {
    const encoder = new TextEncoder();
    const now = new Date();
    const time = (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1);
    const date = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();
    const parts = [];
    const central = [];
    let offset = 0;
    for (const entry of entries) {
      const name = encoder.encode(entry.name);
      const head = new DataView(new ArrayBuffer(30));
      head.setUint32(0, 0x04034b50, true);
      head.setUint16(4, 20, true);
      head.setUint16(6, 0x0800, true);
      head.setUint16(8, 0, true);
      head.setUint16(10, time, true);
      head.setUint16(12, date, true);
      head.setUint32(14, entry.crc, true);
      head.setUint32(18, entry.size, true);
      head.setUint32(22, entry.size, true);
      head.setUint16(26, name.length, true);
      head.setUint16(28, 0, true);
      parts.push(head.buffer, name, entry.blob);
      const dir = new DataView(new ArrayBuffer(46));
      dir.setUint32(0, 0x02014b50, true);
      dir.setUint16(4, 20, true);
      dir.setUint16(6, 20, true);
      dir.setUint16(8, 0x0800, true);
      dir.setUint16(10, 0, true);
      dir.setUint16(12, time, true);
      dir.setUint16(14, date, true);
      dir.setUint32(16, entry.crc, true);
      dir.setUint32(20, entry.size, true);
      dir.setUint32(24, entry.size, true);
      dir.setUint16(28, name.length, true);
      dir.setUint32(42, offset, true);
      central.push(dir.buffer, name);
      offset += 30 + name.length + entry.size;
    }
    const centralSize = central.reduce((n, part) => n + part.byteLength, 0);
    const end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true);
    end.setUint16(8, entries.length, true);
    end.setUint16(10, entries.length, true);
    end.setUint32(12, centralSize, true);
    end.setUint32(16, offset, true);
    return new Blob([...parts, ...central, end.buffer], { type: "application/zip" });
  };

  const fill = (text, values) => String(text || "").replace(/\{(\w+)\}/g, (_, key) => values[key] ?? "");
  let busy = false;

  // What a file is, by its name in the archive: the answer is checked against it, not against the type the server
  // names (a PDF served as "application/octet-stream" is still a PDF).
  const kindOf = (file) => (String(file.name || file.href || "").match(/\.([a-z0-9]+)$/i)?.[1] || "").toLowerCase();
  const textOf = (bytes) => { let text = ""; for (const byte of bytes) text += String.fromCharCode(byte); return text; };
  const isPage = (bytes) => /^(?:\xef\xbb\xbf)?\s*<(?:!doctype html|html[\s>])/i.test(textOf(bytes.subarray(0, 512)));
  const PAGE = new Set(["html", "htm"]);
  // The file with all the writing (src/downloads-writing.njk) is known by what it is: a whole page in the language of
  // the archive with the three parts of the writing. Another page under its address (the "not found" page of a host,
  // the writing of another language) is not it. It has no length in the list.
  const isWriting = (bytes, lang) => {
    if (!isPage(bytes) || !/<\/html>\s*$/i.test(textOf(bytes.subarray(Math.max(0, bytes.length - 64))))) return false;
    const text = new TextDecoder().decode(bytes);
    return new RegExp(`<html\\b[^>]*\\slang="${lang}"`, "i").test(text.slice(0, 2048))
      && ["essays", "reflections", "notes"].every((id) => new RegExp(`<h2\\b[^>]*\\sid="${id}"`).test(text));
  };
  // Why the bytes of an answer are not the file ("" when they are): nothing came, it is another thing than its name
  // says (the site's "not found" page under the name of a PDF), or it is not as long as the list says. The length is
  // that of the bytes as the browser read them, never the one the network names for a compressed transfer.
  const wrong = (file, bytes, writing) => {
    if (!bytes.length) return "empty";
    const kind = kindOf(file);
    if (writing ? !isWriting(bytes, writing)
      : kind === "pdf" ? !textOf(bytes.subarray(0, 1024)).includes("%PDF-")
      : kind === "mp3" ? !(textOf(bytes.subarray(0, 3)) === "ID3" || (bytes[0] === 0xff && (bytes[1] & 0xe0) === 0xe0))
      : isPage(bytes)) return "type";
    return Number.isInteger(file.bytes) && bytes.length !== file.bytes ? "size" : "";
  };

  // The list of the archive, as src/downloads-manifest.njk writes it:
  // { format: 2, lang, archive, sections: [{ id, files: [{ href, name, bytes, sha256 }] }], writing: { href, name } }.
  // A list that is not that is no list: the language and the folder are those of the page, every section has an id
  // of its own and files, every file an address on this site, a name of its own inside the archive and its length;
  // the writing is a page and has no length. Nothing is asked of the number of sections or files, and no section is
  // asked for but the one of the button.
  // Format 2: every PDF of the publications (/media/magazine) names its fingerprint, and a fingerprint, wherever one
  // is given, is a SHA-256 in lower-case hex. A list of another format or of none (an older list), or one in which
  // such a PDF has no fingerprint (a damaged list), is no list either: by it any bytes of the right length would
  // pass for the file. There is no archive then, and the files stay one by one on the page.
  const FORMAT = 2;
  const PRINT = /^[0-9a-f]{64}$/;
  const printed = (href) => /^\/media\/magazine\/.+\.pdf$/i.test(href.split(/[?#]/)[0]);
  const pathIn = (name) => typeof name === "string" && !!name && !/[\\\u0000-\u001f]/.test(name) && name.split("/").every((part) => part && part !== "." && part !== "..");
  const onSite = (href) => typeof href === "string" && /^\/(?![\/\\])/.test(href) && !/[\\\u0000-\u001f]/.test(href);
  const listed = (file) => !!file && onSite(file.href) && pathIn(file.name);
  const sound = (list, button) => {
    if (!list || typeof list !== "object" || list.format !== FORMAT || list.lang !== button.dataset.lang || list.archive !== button.dataset.archive || !/^[\w.-]+$/.test(list.archive)) return false;
    if (!Array.isArray(list.sections) || !list.sections.length) return false;
    const ids = new Set();
    const names = new Set();
    const once = (set, value) => !set.has(value) && !!set.add(value);
    for (const section of list.sections) {
      if (!section || typeof section.id !== "string" || !/^[\w-]+$/.test(section.id) || !once(ids, section.id)) return false;
      if (!Array.isArray(section.files) || !section.files.length) return false;
      for (const file of section.files) {
        if (!listed(file) || !Number.isInteger(file.bytes) || file.bytes <= 0 || !once(names, file.name.toLowerCase())) return false;
        if ("sha256" in file ? !(typeof file.sha256 === "string" && PRINT.test(file.sha256)) : printed(file.href)) return false;
        const kind = kindOf(file);
        if (!kind || PAGE.has(kind) || kind !== kindOf({ name: file.href.split(/[?#]/)[0] })) return false;
      }
    }
    if (button.dataset.section) return ids.has(button.dataset.section);
    // Everything: the writing goes with it.
    const writing = list.writing;
    return listed(writing) && PAGE.has(kindOf(writing)) && once(names, writing.name.toLowerCase()) && (!("bytes" in writing) || (Number.isInteger(writing.bytes) && writing.bytes > 0));
  };
  // The list is read from the server at every click, never from a copy. The site's service worker answers this
  // address from its copy and refreshes the copy afterwards (sw.js), so a reader who downloaded before would get
  // the list of that day: an archive without the issues added since, said to be ready. An address that was never
  // asked for has no copy anywhere, in the worker of today or of an earlier visit, so its answer is the server's;
  // the copy a worker makes of that answer is taken out again (and any left by a reading that was cut off), so the
  // cache does not grow by a click. No answer from the server (no connection): no list, and no archive by an older one.
  const forget = async (address) => {
    try {
      for (const name of await caches.keys()) {
        const cache = await caches.open(name);
        for (const key of await cache.keys(address, { ignoreSearch: true })) if (/[?&]fresh=/.test(new URL(key.url).search)) await cache.delete(key);
      }
    } catch { /* no cache here, or not allowed: nothing was kept */ }
  };
  const readList = async (button) => {
    const address = button.dataset.download;
    try {
      const response = await fetch(`${address}${address.includes("?") ? "&" : "?"}fresh=${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`, { cache: "no-store" });
      if (response.status !== 200) throw new Error(String(response.status));
      const text = await response.text();
      const list = JSON.parse(text);
      if (!sound(list, button)) throw new Error("list");
      return { list, text };
    } finally {
      await forget(address);
    }
  };
  // One whole file: a complete answer (200, not a part of it as 206 would be) whose bytes are the file. "content":
  // the bytes are a file of the right kind and length, but not the ones the list names by their fingerprint.
  const take = async (file, fresh, writing) => {
    try {
      const response = await fetch(file.href, fresh ? { cache: "reload" } : undefined);
      if (response.status !== 200) return { problem: "status" };
      const bytes = new Uint8Array(await response.arrayBuffer());
      const problem = wrong(file, bytes, writing);
      return { bytes, problem: problem || (file.sha256 && (await sha256(bytes)) !== file.sha256 ? "content" : "") };
    } catch {
      return { problem: "network" };
    }
  };
  // An older copy, in the browser or of the list: the file answered, but it is not the one the list means.
  const stale = (got) => got.problem === "size" || got.problem === "content";

  buttons.forEach((button) => button.addEventListener("click", async () => {
    if (busy) return;
    const status = document.getElementById(button.dataset.status || "") || null;
    const say = (...parts) => { if (status) status.replaceChildren(...parts); };
    const text = button.querySelector("span") || button;
    const label = text.textContent;
    busy = true;
    // A button that is switched off lets go of the focus: a reader on the keyboard gets it back on the button at the end.
    const held = document.activeElement === button;
    buttons.forEach((b) => { b.disabled = true; });
    try {
      let { list, text: version } = await readList(button);
      let entries = [];
      let missing = [];
      let renewed = false;
      // At most two passes: the second only when a file was not the one the list said (its length, or its
      // fingerprint) and the list had changed on the server since the click (a deploy meanwhile). Then everything is
      // taken again by the newer list, so one archive never holds files of two lists.
      for (let pass = 0; pass < 2; pass++) {
        const sections = button.dataset.section ? list.sections.filter((s) => s.id === button.dataset.section) : list.sections;
        const files = sections.flatMap((s) => s.files);
        if (!button.dataset.section) files.push(list.writing);
        entries = [];
        missing = [];
        let again = false;
        for (const [i, file] of files.entries()) {
          const progress = fill(button.dataset.busy, { a: i + 1, b: files.length });
          text.textContent = progress;
          say(progress);
          const writing = file === list.writing ? list.lang : "";
          // The writing keeps its address when its text changes and has no length in the list, so a copy the browser
          // kept would pass for it (an older text, or the page of an error kept while the writing was away): it is
          // asked of the server every time. The media are taken as the browser has them, and checked by their length
          // and, where the list gives it, by their fingerprint.
          let got = await take(file, !!writing, writing);
          if (stale(got)) {
            // The browser may have kept an older file: once more past its copy, and only once. Still not as the list
            // says: the list itself may have changed since it was read, so it is read anew, once.
            got = await take(file, true, writing);
            if (stale(got) && !renewed) {
              renewed = true;
              const next = await readList(button).catch(() => null);
              if (next && next.text !== version) { ({ list, text: version } = next); again = true; break; }
            }
          }
          if (got.problem) missing.push(file);
          else entries.push({ name: `${list.archive}/${file.name}`, blob: got.bytes, size: got.bytes.length, crc: crc32(got.bytes) });
        }
        if (!again) break;
      }
      if (!entries.length) throw new Error("nothing fetched");
      const section = button.dataset.section ? `-${button.dataset.section}` : "";
      // A whole archive keeps its name; one with files missing says so in its name.
      const partial = missing.length && button.dataset.suffix ? `-${button.dataset.suffix}` : "";
      const name = `${list.archive}${section}-${new Date().toISOString().slice(0, 10)}${partial}.zip`;
      const url = URL.createObjectURL(zip(entries));
      const link = Object.assign(document.createElement("a"), { href: url, download: name });
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 60_000);
      if (!missing.length) say(fill(button.dataset.done, { name }));
      else {
        // "Incomplete archive", how many files are missing and which: the first five by name, the rest counted, and a
        // way to try again. Never "Ready".
        const names = missing.map((file) => file.name.split("/").pop());
        const SHOWN = 5;
        const rest = names.length - SHOWN;
        const item = (line) => Object.assign(document.createElement("span"), { textContent: line });
        const lines = [...names.slice(0, SHOWN), ...(rest > 0 ? [fill(rest === 1 ? button.dataset.moreOne : button.dataset.more, { n: rest })] : [])].map(item);
        lines.forEach((line) => line.setAttribute("role", "listitem"));
        const all = document.createElement("span");
        all.setAttribute("role", "list");
        all.append(...lines);
        const retry = Object.assign(document.createElement("button"), { type: "button", className: "download-all-retry", textContent: button.dataset.retry || "" });
        retry.addEventListener("click", () => { button.focus(); button.click(); });
        say(item(fill(names.length === 1 ? button.dataset.partialOne : button.dataset.partial, { name, n: names.length })), all, ...(button.dataset.retry ? [retry] : []));
      }
    } catch {
      say(button.dataset.error || "");
    } finally {
      text.textContent = label;
      buttons.forEach((b) => { b.disabled = false; });
      busy = false;
      if (held && (!document.activeElement || document.activeElement === document.body)) button.focus({ preventScroll: true });
    }
  }));
})();
