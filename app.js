const BRANDS_DATA = [
  {
    id: "bluetokai",
    name: "Blue Tokai Coffee Roasters",
    domain: "bluetokaicoffee.com",
    url: "https://bluetokaicoffee.com",
    cohort: "Magic Checkout Case Study",
    isAcePartner: false,
    openedRzp: true,
    sku: "Plum Cake (350 gm) · ₹600",
    surfaceBadge: { text: "Opened Razorpay Magic Checkout", cls: "tag-good" },
    webmcpBadge: { text: "13 WebMCP tools (open_checkout live)", cls: "tag-warn" },
    gateBadge: { text: "step: opened_elsewhere error", cls: "tag-bad" },
    checkoutShot: "./shots/bluetokai-checkout.jpg",
    cartShot: "./shots/bluetokai-cart.jpg",
    verdict:
      "<strong>Most complete WebMCP setup — but handshake bug breaks agents:</strong> <code>open_checkout</code> registered on load and visibly opened the Razorpay Magic modal (₹600), yet resolved with <code>{ ok: false, step: \"opened_elsewhere\" }</code> telling the AI agent to reload the page while the shopper faces a +91 OTP screen."
  },
  {
    id: "borosil",
    name: "Borosil",
    domain: "myborosil.com",
    url: "https://myborosil.com",
    cohort: "ACE Dec ’26 Launch Partner",
    isAcePartner: true,
    openedRzp: false,
    sku: "Soupreme Automatic Soup Maker · ₹8,910",
    surfaceBadge: { text: "Blocked on PDP Pincode Gate", cls: "tag-bad" },
    webmcpBadge: { text: "enableAgentTools: true (10s delayed)", cls: "tag-warn" },
    gateBadge: { text: "runOn: \"interaction\" + empty_cart", cls: "tag-bad" },
    checkoutShot: "./shots/borosil-checkout.jpg",
    cartShot: "./shots/borosil-cart.jpg",
    verdict:
      "<strong>Explicitly enabled ACE flag, blocked by 2 storefront traps:</strong> Line 11117 sets <code>\"enableAgentTools\": true</code>, but <code>\"magicSdk\": {\"runOn\": \"interaction\"}</code> suppresses SDK load on PDPs for up to 10s until mouse/scroll events fire — and a mandatory PDP pincode check (<em>Please Enter Pincode</em>) blocks Add-to-Cart so <code>open_checkout</code> refuses with <code>empty_cart</code>."
  },
  {
    id: "wonderchef",
    name: "Wonderchef",
    domain: "wonderchef.com",
    url: "https://www.wonderchef.com",
    cohort: "ACE Dec ’26 Launch Partner",
    isAcePartner: true,
    openedRzp: true,
    sku: "Verona SS304 Dinner Plate Set · ₹699",
    surfaceBadge: { text: "Opened Razorpay Magic Checkout", cls: "tag-good" },
    webmcpBadge: { text: "12 Shopify tools · 0 Razorpay tools", cls: "tag-bad" },
    gateBadge: { text: "runOn: \"interaction\" · +91 OTP gate", cls: "tag-warn" },
    checkoutShot: "./shots/wonderchef-checkout.jpg",
    cartShot: "./shots/wonderchef-cart.jpg",
    verdict:
      "<strong>Human Magic Checkout works; WebMCP agent tool missing:</strong> Clicking <code>CHECKOUT NOW</code> cleanly opens the Razorpay Magic modal (with 5 coupons + order summary), but <code>enableAgentTools</code> is omitted in <code>#RazorpayMagicCheckoutConfig</code> (defaulting to <code>false</code>), so <code>open_checkout</code> never publishes to browser agents."
  },
  {
    id: "agaro",
    name: "Agaro",
    domain: "agarolifestyle.com",
    url: "https://agarolifestyle.com",
    cohort: "ACE Dec ’26 Launch Partner",
    isAcePartner: true,
    openedRzp: true,
    sku: "TSA Luggage Number Locks · ₹799",
    surfaceBadge: { text: "Opened Razorpay Magic Sidecart", cls: "tag-good" },
    webmcpBadge: { text: "13 WebMCP tools (open_checkout on /cart)", cls: "tag-good" },
    gateBadge: { text: "z-index collision on Checkout CTA", cls: "tag-warn" },
    checkoutShot: "./shots/agaro-checkout.jpg",
    cartShot: "./shots/agaro-cart.jpg",
    verdict:
      "<strong>Only Dec ’26 ACE partner exposing <code>open_checkout</code> — covered by UI widgets:</strong> Razorpay Magic Sidecart loads and publishes <code>open_checkout</code> on <code>/cart</code>, but a full-screen <em>SPIN TO WIN</em> modal plus a floating <code>AGARO TALK</code> bubble sit directly on top of the Razorpay <code>Checkout</code> button."
  },
  {
    id: "mokobara",
    name: "Mokobara",
    domain: "mokobara.com",
    url: "https://mokobara.com",
    cohort: "ACE Dec ’26 Launch Partner",
    isAcePartner: true,
    openedRzp: false,
    sku: "Moko Mini Sunnyside Yellow · ₹2,799",
    surfaceBadge: { text: "Diverted → Shopflo Checkout", cls: "tag-bad" },
    webmcpBadge: { text: "No Razorpay Magic SDK in DOM", cls: "tag-bad" },
    gateBadge: { text: "Bot verification wall in modal", cls: "tag-bad" },
    checkoutShot: "./shots/mokobara-checkout.jpg",
    cartShot: "./shots/mokobara-cart.jpg",
    verdict:
      "<strong>Named in ACE launch press, live checkout runs on Shopflo + GoKwik:</strong> Clicking <code>#checkout2</code> opens <code>checkout.shopflo.co</code> (Line 590 loads <code>shopflo.bundle.js</code>; Lines 29128+ load GoKwik Kwikpass) and immediately hard-blocks automated sessions on a bot verification widget."
  },
  {
    id: "innovist",
    name: "Innovist (Bare Anatomy)",
    domain: "innovist.com",
    url: "https://innovist.com",
    cohort: "ACE Dec ’26 Launch Partner",
    isAcePartner: true,
    openedRzp: false,
    sku: "Ultra Smoothing Travel Kit · ₹249",
    surfaceBadge: { text: "Diverted → Shiprocket / Fastrr", cls: "tag-bad" },
    webmcpBadge: { text: "12 Shopify tools · 0 Razorpay tools", cls: "tag-bad" },
    gateBadge: { text: "fastrr-boost-ui.pickrr.com active", cls: "tag-bad" },
    checkoutShot: "./shots/innovist-checkout.jpg",
    cartShot: "./shots/innovist-cart.jpg",
    verdict:
      "<strong>ACE launch partner whose slide-out bag routes to Shiprocket Checkout:</strong> Shopify’s 12 WebMCP tools load, but no <code>#magic-checkout-data-container</code> is present; the drawer’s <code>Buy Now</code> button preloads <code>fastrr-boost-ui.pickrr.com</code>."
  },
  {
    id: "flexnest",
    name: "Flexnest",
    domain: "theflexnest.com",
    url: "https://www.theflexnest.com",
    cohort: "ACE Dec ’26 Launch Partner",
    isAcePartner: true,
    openedRzp: false,
    sku: "Flexburn Pro Vibration Massager · ₹4,999",
    surfaceBadge: { text: "Bypassed → Native Shopify Checkout", cls: "tag-warn" },
    webmcpBadge: { text: "magic-shopify.js loaded · 0 RZP tools", cls: "tag-bad" },
    gateBadge: { text: "Fell back to /checkouts/cn/…", cls: "tag-warn" },
    checkoutShot: "./shots/flexnest-checkout.jpg",
    cartShot: "./shots/flexnest-cart.jpg",
    verdict:
      "<strong><code>magic-shopify.js</code> loads (<code>rzp_live_DF6K1…</code>), yet checkout falls through to native Shopify:</strong> <code>customCartSelector</code> is empty in <code>RazorpayMagicCheckoutConfig</code>, so clicking <code>.cart__checkout</code> bypasses Magic Checkout and navigates to standard multi-field Shopify checkout."
  },
  {
    id: "nappadori",
    name: "Nappa Dori",
    domain: "nappadori.com",
    url: "https://www.nappadori.com",
    cohort: "Magic Checkout Case Study",
    isAcePartner: false,
    openedRzp: false,
    sku: "Woven Foldaway Laptop Sleeve · ₹18,500",
    surfaceBadge: { text: "Bypassed → Native Shopify Checkout", cls: "tag-warn" },
    webmcpBadge: { text: "13 tools (open_checkout only after /cart)", cls: "tag-warn" },
    gateBadge: { text: "proceed_to_checkout collision", cls: "tag-bad" },
    checkoutShot: "./shots/nappadori-checkout.jpg",
    cartShot: "./shots/nappadori-cart.jpg",
    verdict:
      "<strong>Classic tool &amp; selector collision:</strong> On the PDP at <code>t = 1.8s</code>, <code>window.Razorpay.agentTools</code> is <code>false</code>; on <code>/cart</code> it registers <code>open_checkout</code> alongside Shopify’s <code>proceed_to_checkout</code>, while the visible <code>.Cart__Checkout</code> button routes straight to native Shopify <code>/checkouts/cn/…</code>."
  },
  {
    id: "snitch",
    name: "Snitch",
    domain: "snitch.co.in",
    url: "https://www.snitch.co.in",
    cohort: "Razorpay D2C Merchant",
    isAcePartner: false,
    openedRzp: false,
    sku: "Lining White Shirt · ₹999",
    surfaceBadge: { text: "Bypassed → Native Shopify Checkout", cls: "tag-warn" },
    webmcpBadge: { text: "RZP SDK + GoKwik button ID co-loaded", cls: "tag-warn" },
    gateBadge: { text: "button#button-gokwik → /checkouts/cn", cls: "tag-warn" },
    checkoutShot: "./shots/snitch-checkout.jpg",
    cartShot: "./shots/snitch-cart.jpg",
    verdict:
      "<strong>3-way checkout tangle:</strong> Fires 10 <code>api.razorpay.com/v1/magic/*</code> calls and loads <code>window.Razorpay.agentTools</code>, yet the cart button still carries legacy <code>id=\"button-gokwik\"</code> and clicking it drops the user onto native Shopify <code>/checkouts/cn/…</code>."
  },
  {
    id: "neemans",
    name: "Neeman’s",
    domain: "neemans.com",
    url: "https://neemans.com",
    cohort: "Razorpay D2C Merchant",
    isAcePartner: false,
    openedRzp: false,
    sku: "Pointed Ease For Women · ₹1,499",
    surfaceBadge: { text: "Diverted → GoKwik Checkout", cls: "tag-bad" },
    webmcpBadge: { text: "distributeMagicTraffic: true · 0 RZP tools", cls: "tag-warn" },
    gateBadge: { text: "pdp.gokwik.co owns cart drawer", cls: "tag-bad" },
    checkoutShot: "./shots/neemans-checkout.jpg",
    cartShot: "./shots/neemans-cart.jpg",
    verdict:
      "<strong>Split-traffic config where GoKwik wins the drawer:</strong> Loads <code>magic-shopify.js</code> (<code>rzp_live_TZ9js…</code>, <code>distributeMagicTraffic: true</code>) and calls <code>/v1/magic/checkout/display</code>, but GoKwik’s cart drawer renders the CTA and <code>open_checkout</code> never publishes."
  }
];

function renderBrands(filter = "all") {
  const grid = document.getElementById("brands-grid");
  const filtered = BRANDS_DATA.filter((b) => {
    if (filter === "ace") return b.isAcePartner;
    if (filter === "rzp") return b.openedRzp;
    if (filter === "diverted") return !b.openedRzp;
    return true;
  });

  grid.innerHTML = filtered
    .map(
      (b) => `
    <article class="brand-card" data-id="${b.id}">
      <div class="shot-frame">
        <span class="cohort-tag">${b.cohort}</span>
        <img src="${b.checkoutShot}" alt="${b.name} live checkout trace" loading="lazy" data-caption="${b.name} (${b.domain}) — ${b.sku}">
        <div class="shot-tabs">
          <button type="button" class="shot-tab active" data-src="${b.checkoutShot}">Checkout screen</button>
          <button type="button" class="shot-tab" data-src="${b.cartShot}">Cart / PDP step</button>
        </div>
      </div>
      <div class="b-body">
        <div class="b-head">
          <h3 class="b-name">${b.name}</h3>
          <a class="b-domain" href="${b.url}" target="_blank" rel="noopener">${b.domain} ↗</a>
        </div>
        <div class="b-tags">
          <span class="tag ${b.surfaceBadge.cls}">${b.surfaceBadge.text}</span>
          <span class="tag ${b.webmcpBadge.cls}">${b.webmcpBadge.text}</span>
          <span class="tag ${b.gateBadge.cls}">${b.gateBadge.text}</span>
        </div>
        <p class="b-verdict">${b.verdict}</p>
      </div>
    </article>
  `
    )
    .join("");
}

document.addEventListener("DOMContentLoaded", () => {
  renderBrands("all");

  // Filter tabs
  document.querySelectorAll(".f-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".f-btn").forEach((x) => x.classList.remove("active"));
      btn.classList.add("active");
      renderBrands(btn.dataset.filter);
    });
  });

  // Delegate image tab toggles & lightbox
  const grid = document.getElementById("brands-grid");
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");
  const lbCap = document.getElementById("lb-caption");

  grid.addEventListener("click", (e) => {
    const tab = e.target.closest(".shot-tab");
    if (tab) {
      const frame = tab.closest(".shot-frame");
      frame.querySelector("img").src = tab.dataset.src;
      frame.querySelectorAll(".shot-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      return;
    }
    const img = e.target.closest(".shot-frame img");
    if (img) {
      lbImg.src = img.src;
      lbCap.textContent = img.dataset.caption || "";
      lb.classList.remove("hidden");
    }
  });

  document.getElementById("lb-close").addEventListener("click", () => lb.classList.add("hidden"));
  lb.addEventListener("click", (e) => {
    if (e.target === lb) lb.classList.add("hidden");
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") lb.classList.add("hidden");
  });

  // Live Storefront Scanner
  const form = document.getElementById("scan-form");
  const input = document.getElementById("scan-input");
  const btn = document.getElementById("scan-btn");
  const out = document.getElementById("scan-output");

  async function runScan(rawUrl) {
    input.value = rawUrl;
    btn.disabled = true;
    btn.textContent = "Scanning live HTML…";
    out.classList.remove("hidden");
    out.innerHTML = `<div class="sig-pill">Fetching live storefront HTML &amp; parsing uncommented #RazorpayMagicCheckoutConfig…</div>`;

    try {
      const apiUrl = location.hostname.endsWith("github.io")
        ? "https://rzp-ace-audit.civil-thesis.workers.dev/api/scan"
        : "/api/scan";
      const res = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: rawUrl }),
      });
      const data = await res.json();
      if (!data.ok) {
        out.innerHTML = `<div class="scan-f-item"><strong>Scan error</strong>${escapeHtml(data.error || "Unable to scan domain.")}</div>`;
        return;
      }
      const s = data.signals;
      const scoreCls =
        data.readinessScore >= 80 ? "score-good" : data.readinessScore >= 50 ? "score-warn" : "score-bad";

      const pills = [
        `HTTP ${data.httpStatus} · ${data.latencyMs}ms`,
        `Shopify: ${s.isShopify ? "Yes" : "No"}`,
        `Shopify.webmcp: ${s.hasShopifyWebmcp ? "Active" : "Absent"}`,
        `magic-shopify.js: ${s.hasMagicPluginJs ? "Loaded" : "Not found"}`,
        `enableAgentTools: ${s.enableAgentTools ? "true" : String(s.enableAgentToolsRaw ?? "false (default)")}`,
        s.magicSdkRunOn ? `magicSdk.runOn: ${s.magicSdkRunOn}` : null,
        s.merchantKeyMask ? `key: ${s.merchantKeyMask}` : null,
        s.competitors?.length ? `Competitors in DOM: ${s.competitors.join(", ")}` : "No competitor scripts",
      ].filter(Boolean);

      out.innerHTML = `
        <div class="scan-summary-bar">
          <div>
            <strong>${escapeHtml(data.finalUrl)}</strong>
            <span class="code-ref"> · ${(data.htmlBytes / 1024).toFixed(0)} KB live HTML inspected</span>
          </div>
          <span class="score-badge ${scoreCls}">ACE Agentic Readiness: ${data.readinessScore} / 100</span>
        </div>
        <div class="signal-pills">
          ${pills.map((p) => `<span class="sig-pill">${escapeHtml(p)}</span>`).join("")}
        </div>
        <div class="scan-findings-list">
          ${data.findings
            .map(
              (f) => `
            <div class="scan-f-item">
              <strong>[${escapeHtml(f.severity.toUpperCase())}] ${escapeHtml(f.title)}</strong>
              <span>${escapeHtml(f.detail)}</span>
            </div>
          `
            )
            .join("")}
        </div>
      `;
    } catch (err) {
      out.innerHTML = `<div class="scan-f-item"><strong>Network error</strong>${escapeHtml(String(err))}</div>`;
    } finally {
      btn.disabled = false;
      btn.textContent = "Scan Live Store →";
    }
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    runScan(input.value.trim());
  });

  document.querySelectorAll(".q-chip").forEach((chip) => {
    chip.addEventListener("click", () => runScan(chip.dataset.url));
  });
});

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
