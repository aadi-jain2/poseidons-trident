// Both sliders are indexed to the same pad trial. They do not estimate
// oil mass from removal or carrier recovery.
function comparison(spend, oil) {
  const ratio = spend / oil;
  const difference = Math.round(Math.abs(ratio - 1) * 1000) / 10;
  const direction = ratio > 1 ? 'more' : 'less';
  return {
    ratio,
    verdict: ratio === 1
      ? 'Both methods cost the same per kilogram of oil collected.'
      : 'The carrier costs ' + difference + '% ' + direction + ' per kilogram of oil collected than pads.',
  };
}

function priceLimit({ padcost, padkg, other, oilkg, dose }) {
  if (![padcost, padkg, other, oilkg, dose].every(Number.isFinite))
    return 'Enter all five values. Each mass must be greater than zero.';
  if (padcost < 0 || other < 0) return 'Trial costs cannot be negative.';
  if (padkg <= 0 || oilkg <= 0 || dose <= 0)
    return 'A per-kilogram comparison requires positive masses for oil and dry carrier.';
  const budget = padcost / padkg * oilkg;
  const headroom = budget - other;
  const price = headroom / dose;
  if (!Number.isFinite(price)) return 'Check the units and size of each value.';
  if (Math.abs(headroom) <= 1e-12 * Math.max(budget, other))
    return 'The other costs use the entire budget. Only a free carrier would match pads.';
  if (price < 0)
    return 'Even with free carrier, the trial would cost more per kilogram of oil than pads.';
  const dollars = new Intl.NumberFormat('en-US', {style:'currency', currency:'USD', maximumFractionDigits: 2});
  const amount = price < 0.01 ? 'less than $0.01' : 'about ' + dollars.format(price);
  return 'The break-even price is ' + amount + ' per kilogram of dry carrier, delivered.';
}

function setUpEconomics() {
  const byId = id => document.getElementById(id);
  const spend = byId('spend');
  const oil = byId('yield');
  const trial = byId('price-tool');
  function update() {
    for (const item of [spend, oil]) {
      byId(item.id + '-value').textContent = item.value + '%';
      item.setAttribute('aria-valuetext', item.value + '% of the pad trial');
    }
    const {ratio, verdict} = comparison(spend.valueAsNumber, oil.valueAsNumber);
    const scale = 100 / Math.max(1, ratio);
    document.querySelector('.benchmark i').style.width = scale + '%';
    document.querySelector('.prediction i').style.width = scale * ratio + '%';
    byId('factor').textContent = ratio.toFixed(2) + '×';
    byId('verdict').textContent = verdict;
  }
  spend.addEventListener('input', update);
  oil.addEventListener('input', update);
  byId('reset-cost').addEventListener('click', () => {
    spend.value = oil.value = '100';
    update();
  });
  function recalculate() {
    const data = {};
    for (const input of trial.querySelectorAll('input')) data[input.name] = input.valueAsNumber;
    byId('ceiling').textContent = priceLimit(data);
  }
  trial.addEventListener('input', recalculate);
  trial.addEventListener('reset', () => queueMicrotask(recalculate));
  trial.addEventListener('submit', e => e.preventDefault());
  byId('sensitivity').hidden = false;
  trial.hidden = false;
  update();
  recalculate();
}
if (typeof document !== 'undefined') setUpEconomics();
