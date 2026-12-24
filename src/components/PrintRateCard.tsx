import productsData from '../data/products.json'
import type { Product } from './ProductCard'

export function triggerPrintRateCard() {
  const products = productsData.products as Product[]
  const date = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })

  const html = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8"/>
<title>Jagannath Colour Match Works — Rate Card ${date}</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700&display=swap');
  * { margin:0; padding:0; box-sizing:border-box; }
  body { font-family:'Sora',sans-serif; background:#fff; color:#0C0E15; padding:40px; }
  .header { border-bottom:2px solid #0C0E15; padding-bottom:20px; margin-bottom:28px; display:flex; justify-content:space-between; align-items:flex-end; }
  .brand { font-size:22px; font-weight:700; letter-spacing:-0.02em; }
  .brand-ta { font-size:11px; color:#666; margin-top:3px; letter-spacing:1px; }
  .meta { text-align:right; font-size:11px; color:#666; }
  .meta strong { color:#0C0E15; font-size:13px; }
  h2 { font-size:15px; font-weight:700; letter-spacing:0.12em; text-transform:uppercase; margin-bottom:16px; }
  table { width:100%; border-collapse:collapse; font-size:13px; }
  th { background:#0C0E15; color:#fff; padding:10px 14px; text-align:left; font-size:10px; letter-spacing:0.18em; text-transform:uppercase; font-weight:700; }
  td { padding:11px 14px; border-bottom:1px solid #e8e8e8; }
  tr:last-child td { border-bottom:none; }
  tr:nth-child(even) td { background:#f8f8f8; }
  .mrp { text-decoration:line-through; color:#999; }
  .ws { font-weight:700; color:#0C0E15; }
  .badge { font-size:9px; font-weight:700; letter-spacing:0.1em; text-transform:uppercase; padding:3px 8px; border-radius:20px; background:#f0f0f0; color:#555; }
  .footer { margin-top:28px; padding-top:16px; border-top:1px solid #e8e8e8; font-size:10px; color:#888; display:flex; justify-content:space-between; }
  .note { font-size:10px; color:#888; font-style:italic; margin-top:14px; }
  .wa-box { margin-top:20px; border:1.5px solid #22B95F; border-radius:10px; padding:14px 18px; display:flex; align-items:center; gap:12px; }
  .wa-icon { font-size:22px; }
  .wa-text { font-size:11px; color:#22B95F; font-weight:700; }
  .wa-num { font-size:15px; font-weight:700; color:#0C0E15; margin-top:2px; }
  @media print {
    body { padding:20px; }
    .wa-box { break-inside:avoid; }
  }
</style>
</head>
<body>
<div class="header">
  <div>
    <div class="brand">JAGANNATH COLOUR MATCH WORKS</div>
    <div class="brand-ta">ஜகந்நாத் கலர் மேட்ச் வொர்க்ஸ் · Sivakasi, Tamil Nadu</div>
    <div class="brand-ta" style="margin-top:4px">V. Salvarpatti – 626 180 (via) Sivakasi · Ph: 94427 75306</div>
  </div>
  <div class="meta">
    <div><strong>Wholesale Rate Card</strong></div>
    <div>Effective: ${date}</div>
    <div style="margin-top:4px">Exp. Permission No. G-12(6)8/123</div>
  </div>
</div>

<h2>Product Rate List</h2>
<table>
  <thead>
    <tr>
      <th>Product</th>
      <th>Pack Size</th>
      <th>MRP</th>
      <th>Wholesale Price</th>
      <th>Savings</th>
      <th>Category</th>
    </tr>
  </thead>
  <tbody>
    ${products.map(p => `
    <tr>
      <td style="font-weight:600">${p.name}</td>
      <td>${p.pack_size}</td>
      <td class="mrp">₹${p.mrp.toLocaleString('en-IN')}</td>
      <td class="ws">₹${p.wholesale.toLocaleString('en-IN')}</td>
      <td style="color:#22B95F;font-weight:600">−${Math.round((1 - p.wholesale/p.mrp)*100)}%</td>
      <td><span class="badge">${p.category.toUpperCase()}</span></td>
    </tr>`).join('')}
  </tbody>
</table>
<p class="note">* Wholesale prices applicable on minimum order of 10 boxes per product. GST @ 12% extra on wholesale prices. Prices subject to change without prior notice.</p>

<div class="wa-box">
  <div class="wa-icon">💬</div>
  <div>
    <div class="wa-text">ORDER ON WHATSAPP</div>
    <div class="wa-num">+91 94427 75306</div>
  </div>
</div>

<div class="footer">
  <span>© ${new Date().getFullYear()} Jagannath Colour Match Works, Sivakasi · All rights reserved</span>
  <span>www.jagannathcolormatch.in</span>
</div>
</body>
</html>`

  const win = window.open('', '_blank', 'width=900,height=700')
  if (!win) return
  win.document.write(html)
  win.document.close()
  win.onload = () => win.print()
}
