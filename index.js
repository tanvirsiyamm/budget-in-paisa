'use strict';

function paisa(input) {
  if (typeof input !== 'string' || !/^\d+(?:\.\d{1,2})?$/.test(input)) {
    throw new Error('Expected a nonnegative amount with up to two decimal places');
  }
  const [whole, fraction = ''] = input.split('.');
  return BigInt(whole) * 100n + BigInt(fraction.padEnd(2, '0'));
}

function remaining(plan, expenses) {
  return expenses.reduce((balance, item) => balance - paisa(item), paisa(plan));
}

function format(value) {
  const amount = value < 0n ? -value : value;
  return (value < 0n ? '-' : '') + (amount / 100n) + '.' +
    String(amount % 100n).padStart(2, '0');
}

module.exports = { paisa, remaining, format };

if (require.main === module) {
  const entries = ['1240.75', '399.95'];
  console.log('Budget: 2500.00 BDT');
  console.log('Expenses:', entries.join(' + '));
  console.log('Remaining:', format(remaining('2500', entries)), 'BDT');
}
