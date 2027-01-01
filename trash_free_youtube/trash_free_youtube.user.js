// ==UserScript==
// @name         Trash-free YouTube
// @description  Search on YouTube as usual; videos open in the Trash-free page instead.
// @version      1.0
// @match        *://www.youtube.com/*
// @match        *://m.youtube.com/*
// @run-at       document-start
// @inject-into  content
// @grant        none
// @noframes
// ==/UserScript==

(() => {
  const page = "https://lontra-lontra.github.io/trash_free_youtube/#v="

  // The video a YouTube address would play, if any.
  function video(address) {
    const url = new URL(address, location.href)
    if (!/(^|\.)youtube\.com$/.test(url.hostname)) return null
    return url.pathname === "/watch"
      ? url.searchParams.get("v")
      : url.pathname.match(/^\/(?:shorts|live)\/([\w-]{11})/)?.[1]
  }

  // Pasted links, new tabs, and anything that gets past the click below.
  function check() {
    const id = video(location.href)
    if (id) location.replace(page + id)
  }
  check()
  for (const event of ["yt-navigate-finish", "popstate"]) addEventListener(event, check, true)

  // YouTube opens its own links without loading a page, so stop the click itself.
  addEventListener("click", e => {
    if (e.button || e.ctrlKey || e.metaKey || e.shiftKey) return
    const link = e.composedPath().find(n => n.localName === "a" && n.href)
    const id = link && video(link.href)
    if (!id) return
    e.preventDefault()
    e.stopImmediatePropagation()
    location.assign(page + id)
  }, true)
})()
