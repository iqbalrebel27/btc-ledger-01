# Strategy Note — BTC Ledger: Trade 3 Assets, Keep the Most BTC

## Strategy

Allocate 100% to ETH on the first ETH candle, then hold to the end of the
window. Exactly one filled trade.

## Why this, measured on the dev window (288 steps, official engine)

- Baselines: hold (no trades) ends at 1.0000 BTC but is not prize-eligible;
  the kit's momentum baseline ends at 0.6209 BTC (440 trades, 21.2% drawdown).
- Every active causal rule tested scored below buy & hold after costs:
  leader rotation (lookbacks 4–192), leader + trailing stop, EMA crosses
  (4/16–12/48), Donchian breakout, z-score mean reversion, contrarian,
  buy-the-loser, SMA trend, and rebalanced baskets scored 0.84–1.00.
- Causes: the 0.3% per-trade fee, fills at the next candle's open (a full
  rotation needs two steps), and 15-minute returns that mean-revert at the
  one-candle horizon (ETH sign continuity only 43.4% on the dev window).
- Buy & hold ETH: score 1.068868 BTC (final 1.0886, worst drawdown 1.81%,
  1 trade). A 33/33/33 basket scored 1.0544; SOL 1.0261; RAY 1.0404. ETH had
  the best drift-to-drawdown mix of the three against BTC on this window.

## Honest limits

The dev window's gains sit in its second half (half 1: 0.9789, half 2:
1.0678), so this is regime-dependent, not a proven edge. The final window is
future data; the entry is a low-cost causal ticket: one trade, minimal fee
drag, drawdown contained by construction, and no reliance on patterns fitted
to the practice set (a hindsight-optimal schedule reaches 1.4292 on the dev
window and is worthless on unseen data, so it was deliberately not used).
