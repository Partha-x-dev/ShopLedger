'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const invoice = require('../lib/invoice');
const pricing = require('../lib/pricing');

const cases = [
  {
    name: 'CURRENT BEHAVIOUR: order #1001 invoice uses HSN slabs for missing line rates',
    items: [
      { name: 'Assam CTC Masala Chai 250g', sku: 'BEV-001', hsn: '0902', price: 140, qty: 2, gstRate: null },
      { name: 'Unpolished Toor Dal 1kg', sku: 'GRN-002', hsn: '0713', price: 165, qty: 2, gstRate: null }
    ],
    coupon: '',
    invoice: { subtotal: 610, discount: 0, tax: 66.9, total: 676.9, rates: [18, 5] },
    checkout: { subtotal: 610, discount: 0, tax: 66.9, total: 676.9, rates: [18, 5] }
  },
  {
    name: 'CURRENT BEHAVIOUR: order #1002 invoice applies SAVE10 before tax',
    items: [
      { name: 'Indrayani Basmati Rice 5kg', sku: 'GRN-001', hsn: '1006', price: 640, qty: 1, gstRate: null },
      { name: 'Cold-Pressed Sunflower Oil 1L', sku: 'OIL-001', hsn: '1512', price: 190, qty: 2, gstRate: null }
    ],
    coupon: 'SAVE10',
    invoice: { subtotal: 1020, discount: 102, tax: 45.9, total: 963.9, rates: [5, 5] },
    checkout: { subtotal: 1020, discount: 102, tax: 45.9, total: 963.9, rates: [5, 5] }
  },
  {
    name: 'CURRENT BEHAVIOUR: order #1004 invoice honors SAVE10 maximum discount',
    items: [
      { name: 'Cold-Pressed Groundnut Oil 5L', sku: 'OIL-002', hsn: '1508', price: 1120, qty: 2, gstRate: null }
    ],
    coupon: 'SAVE10',
    invoice: { subtotal: 2240, discount: 150, tax: 104.5, total: 2194.5, rates: [5] },
    checkout: { subtotal: 2240, discount: 150, tax: 104.5, total: 2194.5, rates: [5] }
  },
  {
    name: 'CURRENT BEHAVIOUR: order #1008 has matching no-coupon totals at 18 percent',
    items: [
      { name: 'Assam CTC Masala Chai 250g', sku: 'BEV-001', hsn: '0902', price: 140, qty: 1, gstRate: null },
      { name: 'Kokum Sherbet Concentrate 750ml', sku: 'BEV-003', hsn: '2106', price: 180, qty: 2, gstRate: null }
    ],
    coupon: '',
    invoice: { subtotal: 500, discount: 0, tax: 90, total: 590, rates: [18, 18] },
    checkout: { subtotal: 500, discount: 0, tax: 90, total: 590, rates: [18, 18] }
  }
];

for (const entry of cases) {
  test(entry.name, () => {
    const order = { items: entry.items, coupon: entry.coupon };
    const actualInvoice = invoice.computeInvoiceFigures(order);
    const actualCheckout = pricing.computeTotals(entry.items, entry.coupon);

    assert.deepEqual({
      subtotal: actualInvoice.subtotal,
      discount: actualInvoice.discount,
      tax: actualInvoice.tax,
      total: actualInvoice.total,
      rates: actualInvoice.rows.map(row => row.gstPercent)
    }, entry.invoice);
    assert.deepEqual({
      subtotal: actualCheckout.subtotal,
      discount: actualCheckout.discount,
      tax: actualCheckout.tax,
      total: actualCheckout.total,
      rates: actualCheckout.lines.map(line => line.gstPercent)
    }, entry.checkout);
  });
}

for (const entry of cases) {
  test('INVOICE SHOULD match checkout: ' + entry.name.replace('CURRENT BEHAVIOUR: ', ''), () => {
    const checkout = pricing.computeTotals(entry.items, entry.coupon);
    const actualInvoice = invoice.computeInvoiceFigures({ items: entry.items, coupon: entry.coupon });

    assert.deepEqual({
      subtotal: actualInvoice.subtotal,
      discount: actualInvoice.discount,
      tax: actualInvoice.tax,
      cgst: actualInvoice.cgst,
      sgst: actualInvoice.sgst,
      total: actualInvoice.total
    }, {
      subtotal: checkout.subtotal,
      discount: checkout.discount,
      tax: checkout.tax,
      cgst: checkout.cgst,
      sgst: checkout.sgst,
      total: checkout.total
    });
    assert.deepEqual(actualInvoice.rows.map(row => ({
      gstPercent: row.gstPercent,
      lineTax: row.lineTax,
      line: row.line
    })), checkout.lines.map(line => ({
      gstPercent: line.gstPercent,
      lineTax: line.tax,
      line: line.gross
    })));
  });
}
