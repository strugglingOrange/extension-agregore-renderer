module.exports = function renderPage (content, title) {
  document.open()
  document.write(`
<!DOCTYPE html>
<title>${title}</title>
<meta charset="utf-8"/>
<meta http-equiv="Content-Type" content="text/html charset=utf-8"/>
<link rel="stylesheet" href="agregore://theme/style.css"/>
${content}
<script>
injectAnchors()
scrollToHash()
${injectAnchors.toString()}
${scrollToHash.toString()}
</script>
`)
  document.close()
  // Marks the tab as being in reader mode (must be set after `document.write`,
  // which wipes any globals set beforehand). Used by the browser to save and
  // restore reader mode across restarts.
  window.AGREGORE_IN_READER_MODE = true
  // Needed to trigger document load detection
  window.dispatchEvent(new Event('load'))
}

function injectAnchors () {
  const toAnchor = document.querySelectorAll('h1[id],h2[id],h3[id],h4[id]')

  for (const element of toAnchor) {
    const anchor = document.createElement('a')
    anchor.setAttribute('href', '#' + element.id)
    anchor.setAttribute('class', 'agregore-header-anchor')
    anchor.innerHTML = element.innerHTML
    element.innerHTML = anchor.outerHTML
  }
}

function scrollToHash () {
  const rawId = window.location.hash.slice(1)
  if (!rawId) return

  let decodedId = rawId
  try {
    decodedId = decodeURIComponent(rawId)
  } catch (err) {
    // Keep raw fragment when percent-decoding fails
  }

  const target = document.getElementById(decodedId) ||
    document.getElementById(rawId) ||
    Array.from(document.getElementsByName(decodedId)).find((el) => el.tagName === 'A')

  if (target) {
    target.scrollIntoView()
  }
}
