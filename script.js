
const DEFAULT_CODE = "7777";
const EXCHANGE_RATE = 1530;

const defaultPackages = [
  {
    "id": "d68",
    "name": "68 جوهرة",
    "amount": "68 Diamonds",
    "type": "diamonds",
    "zain": 2500,
    "mastercard": 2500,
    "asiacell": 3000,
    "binance": 2500,
    "tag": "Start"
  },
  {
    "id": "d88",
    "name": "88 جوهرة",
    "amount": "88 Diamonds",
    "type": "diamonds",
    "zain": 3000,
    "mastercard": 3000,
    "asiacell": 4000,
    "binance": 3000,
    "tag": ""
  },
  {
    "id": "d133",
    "name": "133 جوهرة",
    "amount": "133 Diamonds",
    "type": "diamonds",
    "zain": 4000,
    "mastercard": 4000,
    "asiacell": 5000,
    "binance": 4000,
    "tag": ""
  },
  {
    "id": "d221",
    "name": "221 جوهرة",
    "amount": "221 Diamonds",
    "type": "diamonds",
    "zain": 6500,
    "mastercard": 6500,
    "asiacell": 7000,
    "binance": 6500,
    "tag": "Hot"
  },
  {
    "id": "d494",
    "name": "494 جوهرة",
    "amount": "494 Diamonds",
    "type": "diamonds",
    "zain": 14000,
    "mastercard": 14000,
    "asiacell": 17000,
    "binance": 14000,
    "tag": ""
  },
  {
    "id": "d1041",
    "name": "1041 جوهرة",
    "amount": "1041 Diamonds",
    "type": "diamonds",
    "zain": 27000,
    "mastercard": 27000,
    "asiacell": 32000,
    "binance": 27000,
    "tag": "Best"
  },
  {
    "id": "d2645",
    "name": "2645 جوهرة",
    "amount": "2645 Diamonds",
    "type": "diamonds",
    "zain": 67000,
    "mastercard": 67000,
    "asiacell": 75000,
    "binance": 67000,
    "tag": "Mega"
  },
  {
    "id": "d6146",
    "name": "6146 جوهرة",
    "amount": "6146 Diamonds",
    "type": "diamonds",
    "zain": 145000,
    "mastercard": 145000,
    "asiacell": 160000,
    "binance": 145000,
    "tag": "Ultra"
  },
  {
    "id": "w1",
    "name": "1 اشتراك أسبوعي",
    "amount": "1 Weekly Pass",
    "type": "weekly",
    "zain": 3500,
    "mastercard": 3500,
    "asiacell": 4000,
    "binance": 3500,
    "tag": "Pass"
  },
  {
    "id": "w2",
    "name": "2 اشتراك أسبوعي",
    "amount": "2 Weekly Passes",
    "type": "weekly",
    "zain": 6500,
    "mastercard": 6500,
    "asiacell": 7000,
    "binance": 6500,
    "tag": ""
  },
  {
    "id": "w3",
    "name": "3 اشتراك أسبوعي",
    "amount": "3 Weekly Passes",
    "type": "weekly",
    "zain": 10000,
    "mastercard": 10000,
    "asiacell": 10000,
    "binance": 10000,
    "tag": ""
  },
  {
    "id": "w4",
    "name": "4 اشتراك أسبوعي",
    "amount": "4 Weekly Passes",
    "type": "weekly",
    "zain": 13000,
    "mastercard": 13000,
    "asiacell": 13000,
    "binance": 13000,
    "tag": "Save"
  }
];

const defaultPayments = [
  { id: "mastercard", name: "MasterCard", value: "*******", note: "نفس أسعار Zain Cash" },
  { id: "zain", name: "Zain Cash", value: "*******", note: "رقم زين كاش" },
  { id: "asiacell", name: "رصيد Asiacell", value: "*******", note: "رقم التحويل / الرصيد" },
  { id: "binance", name: "Binance Crypto", value: "*******", note: "Binance Pay / USDT" }
];

let currency = localStorage.getItem("tstore_neon_currency") || "IQD";
let packages = loadPackages();
let payments = loadPayments();
let orders = loadOrders();
let selectedProofBase64 = "";

const canvas = document.getElementById("particleCanvas");
const ctx = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  particles = Array.from({ length: window.innerWidth < 720 ? 55 : 120 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    size: Math.random() * 2.2 + .4,
    vx: (Math.random() - .5) * .22,
    vy: (Math.random() - .5) * .22,
    hue: Math.random() > .5 ? "255,43,214" : "0,255,213",
    alpha: Math.random() * .55 + .16
  }));
}

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;

    if (p.x < 0) p.x = canvas.width;
    if (p.x > canvas.width) p.x = 0;
    if (p.y < 0) p.y = canvas.height;
    if (p.y > canvas.height) p.y = 0;

    ctx.beginPath();
    ctx.fillStyle = `rgba(${p.hue}, ${p.alpha})`;
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  });

  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const d = Math.sqrt(dx * dx + dy * dy);

      if (d < 110) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(199,255,0,${0.08 * (1 - d / 110)})`;
        ctx.lineWidth = 1;
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
      }
    }
  }

  requestAnimationFrame(drawParticles);
}

resizeCanvas();
drawParticles();
window.addEventListener("resize", resizeCanvas);

const aura = document.getElementById("cursorAura");
window.addEventListener("mousemove", (event) => {
  aura.style.left = event.clientX + "px";
  aura.style.top = event.clientY + "px";
});

const prism = document.getElementById("prismCard");
if (prism) {
  prism.addEventListener("mousemove", (event) => {
    const rect = prism.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateY = ((x / rect.width) - .5) * -10;
    const rotateX = ((y / rect.height) - .5) * 10;
    prism.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  prism.addEventListener("mouseleave", () => {
    prism.style.transform = "rotateX(0deg) rotateY(0deg)";
  });
}

function loadPackages() {
  try {
    const stored = JSON.parse(localStorage.getItem("tstore_neon_packages") || "null");
    return Array.isArray(stored) ? stored : defaultPackages;
  } catch {
    return defaultPackages;
  }
}

function loadPayments() {
  try {
    const stored = JSON.parse(localStorage.getItem("tstore_neon_payments") || "null");
    return Array.isArray(stored) ? stored : defaultPayments;
  } catch {
    return defaultPayments;
  }
}

function loadOrders() {
  try {
    const stored = JSON.parse(localStorage.getItem("tstore_neon_orders") || "[]");
    return Array.isArray(stored) ? stored : [];
  } catch {
    return [];
  }
}

function saveOrdersToStorage() {
  localStorage.setItem("tstore_neon_orders", JSON.stringify(orders));
}

function priceIqd(pack, method) {
  if (!pack) return 0;
  if (method === "mastercard") return Number(pack.mastercard || pack.zain || 0);
  if (method === "asiacell") return Number(pack.asiacell || 0);
  if (method === "binance") return Number(pack.binance || pack.zain || 0);
  return Number(pack.zain || 0);
}

function methodLabel(method) {
  return {
    zain: "Zain Cash",
    mastercard: "MasterCard",
    asiacell: "رصيد Asiacell",
    binance: "Binance Crypto"
  }[method] || method;
}

function formatPriceFromIqd(iqd, forceCurrency = currency) {
  const value = Number(iqd || 0);
  if (forceCurrency === "USD") {
    return "$" + (value / EXCHANGE_RATE).toFixed(2);
  }
  return Math.round(value).toLocaleString("en-US") + " د.ع";
}

function setCurrency(next) {
  currency = next;
  localStorage.setItem("tstore_neon_currency", next);
  document.getElementById("usdBtn").classList.toggle("active", currency === "USD");
  document.getElementById("iqdBtn").classList.toggle("active", currency === "IQD");
  renderPackages();
  renderOrderSelect();
  updateOrderPricePreview();
  renderOrders();
  renderSummary();
}

function renderPackages() {
  const grid = document.getElementById("packagesGrid");
  const query = document.getElementById("searchInput").value.trim().toLowerCase();
  const sort = document.getElementById("sortSelect").value;
  const method = document.getElementById("paymentFilter").value;

  let list = packages.filter((p) =>
    p.name.toLowerCase().includes(query) ||
    p.amount.toLowerCase().includes(query)
  );

  if (sort === "low") list.sort((a, b) => priceIqd(a, method) - priceIqd(b, method));
  if (sort === "high") list.sort((a, b) => priceIqd(b, method) - priceIqd(a, method));

  grid.innerHTML = list.map((p, index) => {
    const iqd = priceIqd(p, method);
    return `
      <article class="package-card" style="animation-delay:${index * 0.035}s">
        ${p.tag ? `<span class="package-tag">${p.tag}</span>` : ""}
        <div class="package-icon">${p.type === "weekly" ? "🎟️" : "💎"}</div>
        <h3>${p.name}</h3>
        <p>${p.amount} • ${methodLabel(method)}</p>
        <div class="price-line">
          <div class="store-price">${formatPriceFromIqd(iqd)}</div>
          <div class="usd-price">${formatPriceFromIqd(iqd, "USD")} • الصرف 1530</div>
        </div>
        <button class="btn primary" onclick="selectPackage('${p.id}', '${method}')">اختيار الباقة</button>
      </article>
    `;
  }).join("");
}

function renderOrderSelect() {
  const select = document.getElementById("orderPackage");
  const method = document.getElementById("paymentMethod").value || document.getElementById("paymentFilter").value || "zain";

  select.innerHTML = `<option value="">اختر الباقة</option>` + packages.map((p) => {
    const iqd = priceIqd(p, method);
    return `<option value="${p.id}">${p.name} — ${formatPriceFromIqd(iqd)} / ${formatPriceFromIqd(iqd, "USD")}</option>`;
  }).join("");
}

function updateOrderPricePreview() {
  const method = document.getElementById("paymentMethod").value;
  const packageId = document.getElementById("orderPackage").value;
  const pack = packages.find((p) => p.id === packageId);
  const box = document.getElementById("orderPricePreview");

  if (!pack || !method) {
    box.textContent = "السعر: —";
    return;
  }

  const iqd = priceIqd(pack, method);
  box.textContent = `السعر: ${formatPriceFromIqd(iqd)} • ${formatPriceFromIqd(iqd, "USD")} • طريقة الدفع: ${methodLabel(method)}`;
}

function renderPayments() {
  const list = document.getElementById("paymentList");
  list.innerHTML = payments.map((p) => `
    <div class="pay-row">
      <div>
        <strong>${p.name}</strong>
        <small>${p.note}</small>
      </div>
      <span>${p.value || "*******"}</span>
    </div>
  `).join("");
}

function selectPackage(id, method) {
  document.getElementById("paymentMethod").value = method === "zain" ? "zain" : method;
  renderOrderSelect();
  document.getElementById("orderPackage").value = id;
  updateOrderPricePreview();
  document.getElementById("order").scrollIntoView({ behavior: "smooth", block: "start" });
  showToast("تم اختيار الباقة ✅");
}

function previewProof(event) {
  const file = event.target.files && event.target.files[0];
  const box = document.getElementById("proofPreview");

  if (!file) {
    selectedProofBase64 = "";
    box.innerHTML = "<span>اسحب صورة الإثبات هنا أو اخترها من جهازك</span>";
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    selectedProofBase64 = reader.result;
    box.innerHTML = `<img src="${selectedProofBase64}" alt="Payment proof preview" />`;
  };
  reader.readAsDataURL(file);
}

function submitOrder(event) {
  event.preventDefault();

  const packageId = document.getElementById("orderPackage").value;
  const method = document.getElementById("paymentMethod").value;
  const pack = packages.find((p) => p.id === packageId);

  if (!pack) {
    showToast("اختر باقة أولًا ⚠️");
    return;
  }

  if (!selectedProofBase64) {
    showToast("ارفع صورة إثبات الدفع ⚠️");
    return;
  }

  const iqd = priceIqd(pack, method);
  const now = new Date();

  const order = {
    id: "TS-" + Date.now(),
    packageId,
    packageName: pack.name,
    packageAmount: pack.amount,
    priceIqd: iqd,
    priceUsd: Number((iqd / EXCHANGE_RATE).toFixed(2)),
    playerId: document.getElementById("playerId").value.trim(),
    zoneId: document.getElementById("zoneId").value.trim(),
    playerName: document.getElementById("playerName").value.trim() || "غير مضاف",
    paymentMethod: method,
    paymentMethodLabel: methodLabel(method),
    paymentDate: document.getElementById("paymentDate").value,
    transactionId: document.getElementById("transactionId").value.trim(),
    note: document.getElementById("orderNote").value.trim() || "لا توجد",
    proof: selectedProofBase64,
    createdAt: now.toLocaleString("ar-IQ"),
    status: "pending"
  };

  orders.unshift(order);
  saveOrdersToStorage();

  event.target.reset();
  document.getElementById("paymentMethod").value = "zain";
  selectedProofBase64 = "";
  document.getElementById("proofPreview").innerHTML = "<span>اسحب صورة الإثبات هنا أو اخترها من جهازك</span>";
  document.getElementById("paymentDate").valueAsDate = new Date();

  renderOrderSelect();
  updateOrderPricePreview();
  renderOrders();
  renderSummary();
  showToast("تم إرسال الطلب للوحة النظام ✅");
}

function openSystemGate() {
  document.getElementById("systemGate").classList.add("show");
  setTimeout(() => document.getElementById("systemCodeInput").focus(), 100);
}

function loginSystem(event) {
  event.preventDefault();
  const code = document.getElementById("systemCodeInput").value;

  if (code !== DEFAULT_CODE) {
    showToast("رمز غير صحيح ⚠️");
    return;
  }

  document.getElementById("systemGate").classList.remove("show");
  document.getElementById("systemPanel").classList.add("show");
  document.getElementById("systemCodeInput").value = "";

  renderOrders();
  renderPriceEditor();
  renderPaymentEditor();
  renderSummary();
}

function closeModals() {
  document.querySelectorAll(".modal-backdrop").forEach((modal) => modal.classList.remove("show"));
}

function showSystemTab(tab, btn) {
  document.querySelectorAll(".system-tab").forEach((item) => item.classList.remove("active"));
  btn.classList.add("active");

  document.querySelectorAll(".system-view").forEach((view) => view.classList.remove("active"));
  document.getElementById("sys-" + tab).classList.add("active");

  if (tab === "orders") renderOrders();
  if (tab === "prices") renderPriceEditor();
  if (tab === "payments") renderPaymentEditor();
  if (tab === "summary") renderSummary();
}

function renderOrders() {
  const list = document.getElementById("ordersList");

  if (!orders.length) {
    list.innerHTML = `<div class="order-card">لا توجد طلبات حاليًا.</div>`;
    return;
  }

  list.innerHTML = orders.map((order) => `
    <article class="order-card">
      <div class="order-top">
        <div>
          <strong>${order.packageName}</strong>
          <small>رقم الطلب: ${order.id} • وقت الإرسال: ${order.createdAt}</small>
        </div>
        <span class="status ${order.status === "done" ? "done" : order.status === "reject" ? "reject" : ""}">
          ${order.status === "done" ? "مكتمل" : order.status === "reject" ? "مرفوض" : "قيد المراجعة"}
        </span>
      </div>

      <div class="order-data">
        <div class="data-box"><small>Player ID</small><b>${order.playerId}</b></div>
        <div class="data-box"><small>Zone ID</small><b>${order.zoneId}</b></div>
        <div class="data-box"><small>اسم اللاعب</small><b>${order.playerName}</b></div>
        <div class="data-box"><small>السعر</small><b>${formatPriceFromIqd(order.priceIqd)} • ${formatPriceFromIqd(order.priceIqd, "USD")}</b></div>
        <div class="data-box"><small>طريقة الدفع</small><b>${order.paymentMethodLabel}</b></div>
        <div class="data-box"><small>تاريخ الدفع</small><b>${order.paymentDate}</b></div>
        <div class="data-box"><small>رقم العملية</small><b>${order.transactionId}</b></div>
        <div class="data-box"><small>الملاحظة</small><b>${order.note}</b></div>
        <div class="data-box"><small>إثبات الدفع</small><img class="proof-thumb" src="${order.proof}" onclick="openImageViewer('${order.id}')" alt="proof" /></div>
      </div>

      <div class="order-actions">
        <button class="btn ok" onclick="updateOrderStatus('${order.id}', 'done')">مكتمل</button>
        <button class="btn danger" onclick="updateOrderStatus('${order.id}', 'reject')">رفض</button>
        <button class="btn glass" onclick="copyOrder('${order.id}')">نسخ الطلب</button>
        <button class="btn danger" onclick="deleteOrder('${order.id}')">حذف</button>
      </div>
    </article>
  `).join("");
}

function updateOrderStatus(id, status) {
  orders = orders.map((order) => order.id === id ? { ...order, status } : order);
  saveOrdersToStorage();
  renderOrders();
  renderSummary();
  showToast("تم تحديث حالة الطلب ✅");
}

function deleteOrder(id) {
  orders = orders.filter((order) => order.id !== id);
  saveOrdersToStorage();
  renderOrders();
  renderSummary();
  showToast("تم حذف الطلب ✅");
}

function clearOrders() {
  if (!confirm("مسح كل الطلبات التجريبية؟")) return;
  orders = [];
  saveOrdersToStorage();
  renderOrders();
  renderSummary();
  showToast("تم مسح الطلبات ✅");
}

function openImageViewer(orderId) {
  const order = orders.find((item) => item.id === orderId);
  if (!order) return;
  document.getElementById("viewerImage").src = order.proof;
  document.getElementById("imageViewer").classList.add("show");
}

function closeImageViewer() {
  document.getElementById("imageViewer").classList.remove("show");
}

function copyOrder(id) {
  const order = orders.find((item) => item.id === id);
  if (!order) return;

  const text = `T-store Order
Order: ${order.id}
Package: ${order.packageName} (${order.packageAmount})
Price: ${formatPriceFromIqd(order.priceIqd)} / ${formatPriceFromIqd(order.priceIqd, "USD")}
Player ID: ${order.playerId}
Zone ID: ${order.zoneId}
Player Name: ${order.playerName}
Payment: ${order.paymentMethodLabel}
Payment Date: ${order.paymentDate}
Transaction: ${order.transactionId}
Note: ${order.note}
Status: ${order.status}`;

  navigator.clipboard?.writeText(text);
  showToast("تم نسخ الطلب ✅");
}

function renderPriceEditor() {
  const box = document.getElementById("priceEditor");

  box.innerHTML = packages.map((p) => `
    <div class="price-row">
      <div>
        <strong>${p.name}</strong>
        <small>${p.amount} • الأسعار بالدينار العراقي</small>
      </div>
      <input class="editor-input" id="zain-${p.id}" type="number" value="${p.zain}" title="Zain Cash" />
      <input class="editor-input" id="mastercard-${p.id}" type="number" value="${p.mastercard}" title="MasterCard" />
      <input class="editor-input" id="asiacell-${p.id}" type="number" value="${p.asiacell}" title="Asiacell" />
      <input class="editor-input" id="binance-${p.id}" type="number" value="${p.binance || p.zain}" title="Binance IQD Base" />
    </div>
  `).join("");
}

function savePrices() {
  packages = packages.map((p) => ({
    ...p,
    zain: Number(document.getElementById("zain-" + p.id).value || p.zain),
    mastercard: Number(document.getElementById("mastercard-" + p.id).value || p.mastercard),
    asiacell: Number(document.getElementById("asiacell-" + p.id).value || p.asiacell),
    binance: Number(document.getElementById("binance-" + p.id).value || p.zain)
  }));

  localStorage.setItem("tstore_neon_packages", JSON.stringify(packages));
  renderPackages();
  renderOrderSelect();
  updateOrderPricePreview();
  renderPriceEditor();
  showToast("تم حفظ الأسعار ✅");
}

function renderPaymentEditor() {
  const box = document.getElementById("paymentEditor");

  box.innerHTML = payments.map((p) => `
    <div class="payment-edit-row">
      <div>
        <strong>${p.name}</strong>
        <small>${p.note}</small>
      </div>
      <input class="editor-input" id="pay-value-${p.id}" value="${p.value}" />
      <input class="editor-input" id="pay-note-${p.id}" value="${p.note}" />
    </div>
  `).join("");
}

function savePayments() {
  payments = payments.map((p) => ({
    ...p,
    value: document.getElementById("pay-value-" + p.id).value || "*******",
    note: document.getElementById("pay-note-" + p.id).value || p.note
  }));

  localStorage.setItem("tstore_neon_payments", JSON.stringify(payments));
  renderPayments();
  renderPaymentEditor();
  showToast("تم حفظ طرق الدفع ✅");
}

function renderSummary() {
  const totalOrders = orders.length;
  const doneOrders = orders.filter((o) => o.status === "done").length;
  const pendingOrders = orders.filter((o) => o.status === "pending").length;
  const rejectedOrders = orders.filter((o) => o.status === "reject").length;
  const totalIqd = orders.filter((o) => o.status !== "reject").reduce((sum, o) => sum + Number(o.priceIqd || 0), 0);

  document.getElementById("summaryGrid").innerHTML = `
    <div class="summary-card"><small>كل الطلبات</small><strong>${totalOrders}</strong></div>
    <div class="summary-card"><small>قيد المراجعة</small><strong>${pendingOrders}</strong></div>
    <div class="summary-card"><small>مكتملة</small><strong>${doneOrders}</strong></div>
    <div class="summary-card"><small>مرفوضة</small><strong>${rejectedOrders}</strong></div>
    <div class="summary-card"><small>إجمالي غير مرفوض</small><strong>${formatPriceFromIqd(totalIqd)}</strong></div>
    <div class="summary-card"><small>بالدولار</small><strong>${formatPriceFromIqd(totalIqd, "USD")}</strong></div>
  `;
}

function showToast(text) {
  const toast = document.getElementById("toast");
  toast.textContent = text;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2800);
}

function scrollToTop() {
  scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll(".modal-backdrop").forEach((modal) => {
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModals();
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModals();
    closeImageViewer();
  }
});

document.getElementById("paymentDate").valueAsDate = new Date();

setCurrency(currency);
renderPayments();
renderPackages();
renderOrderSelect();
updateOrderPricePreview();
renderOrders();
renderSummary();
