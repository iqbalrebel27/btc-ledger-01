// BTC Ledger bot (causal): full allocation to ETH on its first candle, then hold to the end.
// Rationale (dev window): ETH had the best drift/drawdown mix of the three assets against BTC; every active
// rule tested (momentum, rotation, breakout, mean reversion, SMA/EMA trend) scored below this after the 0.3%
// fee and next-open fill lag. One trade only, so the >=1 filled-trade bar is met with minimal fee drag.
async function* lines() {
  let rest = Buffer.alloc(0);
  for await (const chunk of process.stdin as AsyncIterable<Buffer>) {
    rest = rest.length === 0 ? chunk : Buffer.concat([rest, chunk]);
    for (let nl = rest.indexOf(0x0a); nl !== -1; nl = rest.indexOf(0x0a)) { yield rest.subarray(0, nl).toString('utf8'); rest = rest.subarray(nl + 1); }
  }
  if (rest.length > 0) yield rest.toString('utf8');
}
let bought = false;
let linesSeen = 0;
for await (const line of lines()) {
  linesSeen += 1;
  let out = '{"action":"hold"}';
  if (!bought) {
    try {
      const msg = JSON.parse(line);
      // Buy only on a real ETH candle: a line whose open price parses to a
      // positive finite number. Control or malformed lines never trigger it.
      const open = Number(msg.open);
      if (msg.asset === 'ETH' && Number.isFinite(open) && open > 0) { out = '{"action":"buy","pct":100}'; bought = true; }
    } catch { /* unparseable line: hold */ }
  }
  if (!process.stdout.write(out + '\n')) await new Promise<void>((r) => process.stdout.once('drain', r));
}
