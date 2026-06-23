;(function () {
  const PRODUCTS = [
    ['acrobatpro', 'Acrobat Pro'],
    ['acrobatreader', 'Acrobat Reader'],
    ['creativecloud', 'Creative Cloud'],
    ['illustrator', 'Illustrator'],
    ['indesign', 'InDesign'],
    ['photoshop', 'Photoshop'],
    ['premierepro', 'Premiere Pro'],
    ['aftereffects', 'After Effects'],
    ['express', 'Express'],
    ['adminconsole', 'Admin Console'],
    ['enterprise', 'Enterprise'],
    ['teams', 'Teams'],
    ['education', 'Education'],
    ['lightroom-classic', 'Lightroom Classic'],
    ['lightroom-desktop', 'Lightroom Desktop'],
    ['photoshop-web', 'Photoshop (Web)'],
    ['stock', 'Stock'],
    ['stock-contributor', 'Stock Contributor'],
    ['photoshopelements', 'Photoshop Elements'],
    ['premierelements', 'Premiere Elements'],
    ['acrobat-mobile', 'Acrobat (Mobile)'],
    ['lightroom-mobile', 'Lightroom (Mobile)'],
    ['photoshop-mobile', 'Photoshop (Mobile)'],
  ]

  const CONTENT_TYPES = [
    ['task', 'Task'],
    ['tutorial', 'Tutorial'],
    ['concept', 'Concept'],
  ]

  function escAttr(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
  }
  function escText(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
  }

  function productOptions() {
    return (
      '<option value="">Select a product…</option>' +
      PRODUCTS.map(([v, l]) => `<option value="${escAttr(v)}">${escText(l)}</option>`).join('')
    )
  }

  function contentTypeOptions() {
    return (
      '<option value="">Select a type…</option>' +
      CONTENT_TYPES.map(([v, l]) => `<option value="${escAttr(v)}">${escText(l)}</option>`).join('')
    )
  }

  function render() {
    document.getElementById('hw-root').innerHTML =
      `<div class="helpx-wizard">` +
      `<h1 class="helpx-wizard__title">Generate HelpX Article</h1>` +
      `<p class="helpx-wizard__sub">Select a product and content type, then enter a title to kick off AI article generation.</p>` +
      `<div class="helpx-wizard__sheet">` +
      `<div class="helpx-wizard__fields">` +
      `<label class="helpx-wizard__field">` +
      `<span class="helpx-wizard__label">Product <span class="helpx-wizard__required" aria-hidden="true">*</span></span>` +
      `<select id="hw-product" class="helpx-wizard__select" onchange="hwCheck()">${productOptions()}</select>` +
      `</label>` +
      `<label class="helpx-wizard__field">` +
      `<span class="helpx-wizard__label">Content Type <span class="helpx-wizard__required" aria-hidden="true">*</span></span>` +
      `<select id="hw-content-type" class="helpx-wizard__select" onchange="hwCheck()">${contentTypeOptions()}</select>` +
      `</label>` +
      `<label class="helpx-wizard__field helpx-wizard__field-full">` +
      `<span class="helpx-wizard__label">Title <span class="helpx-wizard__required" aria-hidden="true">*</span></span>` +
      `<input type="text" id="hw-title" class="helpx-wizard__input" placeholder="e.g. Create Word Document from PDF" autocomplete="off" oninput="hwCheck()" />` +
      `</label>` +
      `</div>` +
      `<div class="helpx-wizard__footer">` +
      `<div class="helpx-wizard__footer-spacer"></div>` +
      `<div class="helpx-wizard__spinner" id="hw-spinner"></div>` +
      `<button type="button" id="hw-submit" class="helpx-wizard__btn-primary" onclick="hwSubmit()" disabled>` +
      `Generate Article ↗` +
      `</button>` +
      `</div>` +
      `</div>` +
      `</div>`
  }

  window.hwCheck = function () {
    const ok =
      document.getElementById('hw-product').value &&
      document.getElementById('hw-content-type').value &&
      document.getElementById('hw-title').value.trim()
    document.getElementById('hw-submit').disabled = !ok
  }

  window.hwSubmit = function () {
    const productId = document.getElementById('hw-product').value
    const contentType = document.getElementById('hw-content-type').value
    const title = document.getElementById('hw-title').value.trim()
    if (!productId || !contentType || !title) return

    document.getElementById('hw-submit').disabled = true
    document.getElementById('hw-spinner').classList.add('helpx-wizard__spinner--visible')

    sendPrompt(JSON.stringify({ productId, contentType, title }))
  }

  render()
})()
