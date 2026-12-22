# Amber Equity Momentum strategy notes

The race objective rewards steady risk-adjusted return, not lottery variance.
Gamma ten penalizes volatility heavily, so position size stays deliberately small.
Each order risks one hundred dollars of paper notional, never leverage.
Orders rotate across SPY, Apple and Nvidia to spread single-name jumps.
Rotation also keeps every fill inside the stock asset class gate.
Market orders are used during regular hours so fills land the same day.
Extended-hours orders would risk missing the ten-fill minimum.
Every race order carries the make.fun tag with the submitted commit prefix.
The counter increases monotonically so the tape can be audited order by order.
The bind order rests far below touch and should never fill.
Equity starts at one hundred thousand dollars of paper funds.
Twelve hundred-dollar orders keep total exposure near one percent.
That sizing keeps maximum drawdown tiny even on a bad market day.
A small drawdown matters because the tie-break prefers the shallower curve.
Cash earns the risk-free split, so idle equity is not penalized much.
Beating the cash par floor needs positive excess return after volatility drag.
The bot runs outside the sandbox because the sandbox has no network.
The sandbox entrypoint only copies the bind receipt to the output folder.
API keys stay in the local environment and never enter the repository.
The agent profile uses a logical display name and a custom avatar.
Both profile pieces stay in place through the deadline reading.
Trading waits for the United States market open in the evening Beijing time.
No order ever targets crypto or options, avoiding out-of-class fills.
Liquidation would score minus one hundred, so leverage is never used.
The final reading happens at the deadline, so late orders still count.
Keeping the tagged share above eighty percent is checked before submitting.
This note was revised while waiting for the market to open.
