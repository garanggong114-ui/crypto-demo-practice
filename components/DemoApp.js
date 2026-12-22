"use client";
import { useEffect, useMemo, useRef, useState } from "react";

const COINS = [
  { sym: "BTC", name: "Bitcoin", id: "bitcoin", seed: 97000 },
  { sym: "ETH", name: "Ethereum", id: "ethereum", seed: 3400 },
  { sym: "SOL", name: "Solana", id: "solana", seed: 210 },
  { sym: "BNB", name: "BNB", id: "binancecoin", seed: 690 },
  { sym: "XRP", name: "XRP", id: "ripple", seed: 2.3 },
];
const FEE = 0.001;
const KEY = "crypto-demo-practice-v1";
const APP_VERSION = "1.3";
const LIVE = "https://crypto-demo-practice.netlify.app";
const money = (n) => "$" + Number(n || 0).toLocaleString(undefined, { maximumFractionDigits: 2, minimumFractionDigits: 2 });
const priceFmt = (n) => n >= 100 ? money(n) : "$" + Number(n).toFixed(n < 1 ? 4 : 2);

const LESSONS = [
  ["1. Fake money first", "This app uses fake money. Practice here many times before any real money. No profit is guaranteed in real crypto."],
  ["2. Spot only for beginners", "Spot means buy coin, own coin, sell coin. Avoid futures and leverage — they can take all your money fast."],
  ["3. Never share secrets", "Never share password, seed phrase, or codes with anyone — even someone saying they are support. Real support never asks."],
  ["4. Stop loss protects you", "Before buying, choose a stop loss price. If price falls there, sell to stop a small loss becoming a big loss."],
  ["5. Risk only 1%", "On $10,000, risk about $100 on one trade. Small risk keeps you alive to learn tomorrow."],
  ["6. Plan before you trade", "Write coin, entry, stop loss, target, and reason. If you cannot explain it simply, do not trade."],
  ["7. Scams promise profit", "Guaranteed profit is a lie. Never trade food, rent, family, or business money. Never borrow to trade."],
];

const fresh = () => ({
  cash: 10000, holdings: {}, trades: [], lessonsDone: [],
  prices: Object.fromEntries(COINS.map(c => [c.sym, c.seed])),
  change: {}, priceSource: "Practice seed prices (not live)", priceTime: null,
  charts: {},
});


function AutoDemo({ startPrice }) {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const entry = startPrice > 0 ? startPrice : 97000;
  const buyUsd = 100, buyFee = buyUsd * FEE, qty = (buyUsd - buyFee) / entry;
  const dip = entry * 0.98, rise = entry * 1.06;
  const sellGross = qty * rise, sellFee = sellGross * FEE, sellBack = sellGross - sellFee;
  const profit = sellBack - buyUsd;
  const stop = entry * 0.95, target = entry * 1.10;
  const prices = [entry, entry, entry, entry, entry, dip, rise, rise, rise, rise, rise];
  const cash = step < 4 ? 10000 : step < 7 ? 9900 : 9900 + sellBack;
  const own = step >= 4 && step < 7;
  const steps = [
    ["👋 Watch me trade", "I am the Auto Demo. I will do one small trade by myself, step by step. You only watch and learn. All money is fake."],
    ["1️⃣ I choose a coin", "I choose Bitcoin (BTC). It is a well-known coin. Beginners start with well-known coins, not unknown coins."],
    ["2️⃣ I look at the price", `Bitcoin price now is about ${priceFmt(entry)}. I look at the chart first. I do not rush. I make a plan before I buy.`],
    ["3️⃣ I make my plan", `Plan: buy only $100 fake. Stop loss ${priceFmt(stop)} protects me if price falls. Target ${priceFmt(target)} if price rises. Small money, small risk.`],
    ["4️⃣ I buy $100 of Bitcoin", `Buy done! $100 fake cash is gone, now I own ${qty.toFixed(6)} BTC. Fee was only ${money(buyFee)}. Fake cash left: $9,900.`],
    ["5️⃣ Price moves down a little", `Simulated price move (practice only, not live): price falls to ${priceFmt(dip)}. I do not panic. My stop loss is below, so I wait.`],
    ["6️⃣ Price moves up", `Simulated price move (practice only, not live): price rises to ${priceFmt(rise)}. My coin is now worth about ${money(qty * rise)}. Good — time to sell and take profit.`],
    ["7️⃣ I sell my Bitcoin", `Sell done! I get back ${money(sellBack)} fake cash. Fee was ${money(sellFee)}. I own no Bitcoin now.`],
    ["8️⃣ Profit or loss?", `I started this trade with $100 and got back ${money(sellBack)}. Profit = ${money(profit)} fake. Remember: price can also go down. Profit is never guaranteed.`],
    ["9️⃣ I write in my journal", "Journal: Bought BTC $100 fake. Plan: stop loss and target set. Sold after price rose. Lesson: small size, plan first, do not panic."],
    ["🎉 Demo finished!", "That is trading: choose coin, plan, buy small, watch price, sell, write journal. Now tap Trade below and try yourself with fake money."],
  ];
  const last = steps.length - 1;
  useEffect(() => {
    if (!playing) return;
    if (step >= last) { setPlaying(false); return; }
    const t = setTimeout(() => setStep(x => Math.min(last, x + 1)), 4200);
    return () => clearTimeout(t);
  }, [playing, step, last]);
  const bars = [entry * 0.97, entry * 0.985, entry, dip, entry * 1.02, rise];
  const shownBars = step < 2 ? bars.slice(0, 3) : step < 5 ? bars.slice(0, 3) : step === 5 ? bars.slice(0, 4) : bars;
  const minB = Math.min(...bars), maxB = Math.max(...bars);
  return (
    <section className="card auto" aria-label="Auto Demo">
      <h2>▶ Auto Demo — watch and learn</h2>
      <p className="muted">The app trades by itself with fake money. You watch each step.</p>
      <div className="auto-screen">
        <div className="auto-step">{steps[step][0]}</div>
        <p className="auto-text">{steps[step][1]}</p>
        <div className="auto-bars" aria-hidden="true">
          {shownBars.map((b, i) => <div key={i} className="auto-bar" style={{ height: `${30 + ((b - minB) / (maxB - minB || 1)) * 70}px` }} />)}
        </div>
        <div className="grid">
          <div className="stat"><span className="muted small">BTC price (simulated in demo)</span><b>{priceFmt(prices[step])}</b></div>
          <div className="stat"><span className="muted small">Fake cash</span><b>{money(cash)}</b></div>
          <div className="stat"><span className="muted small">You own</span><b>{own ? `${qty.toFixed(6)} BTC` : "No coin"}</b></div>
          <div className="stat"><span className="muted small">Step</span><b>{step + 1} / {steps.length}</b></div>
        </div>
        <div className="auto-progress"><div style={{ width: `${((step + 1) / steps.length) * 100}%` }} /></div>
      </div>
      <div className="row" style={{ marginTop: 12 }}>
        <button className="btn green auto-big" onClick={() => { if (step >= last) setStep(0); setPlaying(!playing); }}>{playing ? "⏸ Pause" : step >= last ? "▶ Play again" : "▶ Play Auto Demo"}</button>
        <button className="btn ghost auto-big" onClick={() => { setStep(0); setPlaying(false); }}>↺ Restart</button>
      </div>
      <div className="row" style={{ marginTop: 10 }}>
        <button className="btn ghost" disabled={step === 0} onClick={() => { setPlaying(false); setStep(Math.max(0, step - 1)); }}>⬅ Back step</button>
        <button className="btn ghost" disabled={step >= last} onClick={() => { setPlaying(false); setStep(Math.min(last, step + 1)); }}>Next step ➡</button>
      </div>
    </section>
  );
}

export default function DemoApp() {
  const [s, setS] = useState(fresh);
  const [tab, setTab] = useState("auto");
  const [coin, setCoin] = useState("BTC");
  const [amount, setAmount] = useState("100");
  const [sellPct, setSellPct] = useState("50");
  const [stop, setStop] = useState("");
  const [target, setTarget] = useState("");
  const [note, setNote] = useState("");
  const [days, setDays] = useState(7);
  const [online, setOnline] = useState(true);
  const [msg, setMsg] = useState("");
  const [installEvt, setInstallEvt] = useState(null);
  const [updateInfo, setUpdateInfo] = useState(null);
  const loaded = useRef(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setS({ ...fresh(), ...JSON.parse(raw) });
    } catch {}
    loaded.current = true;
    setOnline(navigator.onLine);
    const on = () => { setOnline(true); checkForUpdate(); }, off = () => setOnline(false);
    window.addEventListener("online", on); window.addEventListener("offline", off);
    const bip = (e) => { e.preventDefault(); setInstallEvt(e); };
    window.addEventListener("beforeinstallprompt", bip);
    if ("serviceWorker" in navigator && location.hostname !== "localhost") {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
    refreshPrices(false);
    checkForUpdate();
    return () => { window.removeEventListener("online", on); window.removeEventListener("offline", off); window.removeEventListener("beforeinstallprompt", bip); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (loaded.current) try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {}
  }, [s]);

  const equity = useMemo(() => s.cash + Object.entries(s.holdings).reduce((a, [sym, h]) => a + h.qty * (s.prices[sym] || 0), 0), [s]);
  const holding = s.holdings[coin];
  const price = s.prices[coin] || 0;


  async function checkForUpdate() {
    if (!navigator.onLine) return;
    try {
      const r = await fetch(`${LIVE}/version.json?t=${Date.now()}`, { cache: "no-store" });
      if (!r.ok) return;
      const j = await r.json();
      if (!j.version || j.version === APP_VERSION) return;
      const isLiveSite = location.hostname === "crypto-demo-practice.netlify.app";
      setUpdateInfo({ ...j, isLiveSite });
      if (isLiveSite && !sessionStorage.getItem("crypto-auto-updated-" + j.version)) {
        sessionStorage.setItem("crypto-auto-updated-" + j.version, "1");
        if ("serviceWorker" in navigator) {
          const reg = await navigator.serviceWorker.getRegistration().catch(() => null);
          if (reg) await reg.update().catch(() => {});
        }
        setMsg(`Updating app to version ${j.version}… your fake money and journal stay saved.`);
        setTimeout(() => location.reload(), 1500);
      }
    } catch {}
  }

  async function refreshPrices(announce = true) {
    if (!navigator.onLine) { if (announce) setMsg("Offline: using saved prices. They do not move until internet returns."); return false; }
    try {
      const ids = COINS.map(c => c.id).join(",");
      const r = await fetch(`https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=usd&include_24hr_change=true`);
      if (!r.ok) throw new Error("price");
      const j = await r.json();
      const prices = {}, change = {};
      COINS.forEach(c => { if (j[c.id]?.usd) { prices[c.sym] = j[c.id].usd; change[c.sym] = j[c.id].usd_24h_change || 0; } });
      if (!Object.keys(prices).length) throw new Error("empty");
      setS(prev => {
        const next = { ...prev, prices: { ...prev.prices, ...prices }, change, priceSource: "Live prices (CoinGecko)", priceTime: new Date().toISOString() };
        return checkStops(next);
      });
      if (announce) setMsg("Live prices updated.");
      return true;
    } catch {
      if (announce) setMsg("Live prices could not load. Using saved prices — check the time label. Practice still works.");
      return false;
    }
  }

  async function loadChart(sym = coin, d = days) {
    const c = COINS.find(x => x.sym === sym);
    if (!navigator.onLine) { setMsg("Offline: showing saved chart if you prepared offline."); return; }
    try {
      const r = await fetch(`https://api.coingecko.com/api/v3/coins/${c.id}/market_chart?vs_currency=usd&days=${d}`);
      if (!r.ok) throw new Error("chart");
      const j = await r.json();
      const pts = (j.prices || []).filter((_, i, a) => i % Math.ceil(a.length / 90 || 1) === 0).map(p => p[1]);
      if (pts.length > 1) setS(prev => ({ ...prev, charts: { ...prev.charts, [`${sym}-${d}`]: pts } }));
    } catch { setMsg("Chart could not load live. Saved chart or price practice still works."); }
  }

  useEffect(() => { loadChart(coin, days); /* eslint-disable-next-line */ }, [coin, days]);

  async function prepareOffline() {
    const ok = await refreshPrices(false);
    for (const c of COINS) { await loadChart(c.sym, 7); await loadChart(c.sym, 90); }
    if ("serviceWorker" in navigator) { try { await navigator.serviceWorker.register("/sw.js"); await navigator.serviceWorker.ready; } catch {} }
    setMsg(ok ? "Prepared for offline: app, prices, charts and lessons saved on this device. Open it without internet and practice at saved prices." : "App saved for offline, but live prices did not load — saved prices will be used and labeled.");
  }

  function checkStops(state) {
    let { cash, holdings, trades } = state;
    holdings = { ...holdings }; trades = [...trades];
    Object.entries(holdings).forEach(([sym, h]) => {
      const p = state.prices[sym];
      const hitStop = h.stop && p <= h.stop, hitTarget = h.target && p >= h.target;
      if (hitStop || hitTarget) {
        const gross = h.qty * p, fee = gross * FEE;
        cash += gross - fee;
        trades.unshift({ id: Date.now() + sym, date: new Date().toISOString(), side: hitStop ? "STOP LOSS SELL" : "TAKE PROFIT SELL", sym, qty: h.qty, price: p, fee, note: "Automatic protection", pnl: gross - fee - h.qty * h.avg });
        delete holdings[sym];
      }
    });
    return { ...state, cash, holdings, trades };
  }

  function buy() {
    const usd = parseFloat(amount);
    if (!usd || usd <= 0) return setMsg("Enter amount in fake dollars.");
    if (usd > s.cash) return setMsg("Not enough fake cash.");
    const fee = usd * FEE, qty = (usd - fee) / price;
    setS(prev => {
      const h = prev.holdings[coin];
      const newQty = (h?.qty || 0) + qty;
      const avg = h ? (h.qty * h.avg + qty * price) / newQty : price;
      return { ...prev, cash: prev.cash - usd,
        holdings: { ...prev.holdings, [coin]: { qty: newQty, avg, stop: parseFloat(stop) || h?.stop || null, target: parseFloat(target) || h?.target || null } },
        trades: [{ id: Date.now(), date: new Date().toISOString(), side: "BUY", sym: coin, qty, price, fee, note }, ...prev.trades] };
    });
    setMsg(`Bought ${coin} with ${money(usd)} fake money. Fee ${money(fee)}.`);
    setNote("");
  }

  function sell() {
    if (!holding) return setMsg(`You do not own ${coin} yet.`);
    const pct = Math.min(100, Math.max(1, parseFloat(sellPct) || 100));
    const qty = holding.qty * pct / 100, gross = qty * price, fee = gross * FEE;
    const pnl = gross - fee - qty * holding.avg;
    setS(prev => {
      const holdings = { ...prev.holdings };
      if (pct >= 100) delete holdings[coin]; else holdings[coin] = { ...holding, qty: holding.qty - qty };
      return { ...prev, cash: prev.cash + gross - fee, holdings,
        trades: [{ id: Date.now(), date: new Date().toISOString(), side: "SELL", sym: coin, qty, price, fee, note, pnl }, ...prev.trades] };
    });
    setMsg(`Sold ${pct}% of ${coin}. Profit/loss ${money(pnl)}.`);
    setNote("");
  }

  function simulateMove() {
    setS(prev => {
      const prices = {};
      COINS.forEach(c => { prices[c.sym] = prev.prices[c.sym] * (1 + (Math.random() - 0.5) * 0.04); });
      return checkStops({ ...prev, prices, priceSource: "Simulated practice prices (NOT live)", priceTime: new Date().toISOString() });
    });
    setMsg("Simulated price move for practice only — not real market prices.");
  }

  const sells = s.trades.filter(t => t.pnl !== undefined);
  const wins = sells.filter(t => t.pnl > 0).length;
  const missions = [
    ["Make your first practice buy", s.trades.some(t => t.side === "BUY")],
    ["Set a stop loss or take profit", Object.values(s.holdings).some(h => h.stop || h.target) || s.trades.some(t => t.side.includes("STOP") || t.side.includes("TAKE"))],
    ["Write a journal reason", s.trades.some(t => t.note)],
    ["Complete 3 safety lessons", s.lessonsDone.length >= 3],
    ["Make 5 practice trades", s.trades.length >= 5],
    ["Prepare for offline", !!s.priceTime],
  ];
  const chartPts = s.charts[`${coin}-${days}`] || [];
  const chartPath = chartPts.length > 1 ? (() => {
    const min = Math.min(...chartPts), max = Math.max(...chartPts), rg = max - min || 1;
    return chartPts.map((p, i) => `${(i / (chartPts.length - 1)) * 100},${36 - ((p - min) / rg) * 32}`).join(" ");
  })() : "";

  const riskHelper = () => {
    const st = parseFloat(stop);
    if (!st || st >= price) return "Safe size helper: enter a stop loss below price to see 1% risk size.";
    const riskPerCoin = price - st, maxRisk = equity * 0.01;
    const qty = maxRisk / riskPerCoin;
    return `Safe size (1% risk = ${money(maxRisk)}): about ${money(qty * price)} of ${coin}.`;
  };

  return (
    <main className="wrap">
      <header className="hero">
        <div className="gold" style={{ fontWeight: 900 }}>📈 CRYPTO DEMO PRACTICE</div>
        <h1>Fake money.<br />Real learning.</h1>
        <p className="muted">Practice spot trading with <b>$10,000 fake money</b>. No real money can be gained or lost. By <b>Garang Gong Guet Garang</b>.</p>
        <button className="btn green auto-big" style={{marginBottom:10}} onClick={() => { setTab("auto"); setTimeout(()=>document.getElementById("auto-demo")?.scrollIntoView({behavior:"smooth"}),50); }}>▶ Auto Demo — watch and learn</button>
        <div className="row">
          <button className="btn" onClick={prepareOffline}>⬇ Prepare for offline</button>
          <button className="btn ghost" onClick={() => refreshPrices(true)}>↻ Refresh prices</button>
        </div>
        {installEvt && <button className="btn green" style={{ marginTop: 10 }} onClick={async () => { installEvt.prompt(); }}>📱 Install app on phone</button>}
        <p className="small muted">Install: Chrome menu ⋮ → Install app / Add to Home screen. Then open from home screen, even offline after Prepare.</p>
      </header>

      <div className={online ? "ok" : "warn"}>
        <b>{online ? "Online" : "Offline — practice with saved prices"}</b><br />
        <span className="small">{s.priceSource}{s.priceTime ? ` • saved ${new Date(s.priceTime).toLocaleString()}` : " • tap Refresh prices online"}</span>
      </div>
      {updateInfo && <div className="warn" style={{marginTop:10}} role="status">
        <b>⬆ Update available: version {updateInfo.version}</b> (you have {APP_VERSION})<br />
        <span className="small">{updateInfo.isLiveSite ? "Updating automatically… your fake money and journal stay saved." : "Tap Update now to download the new app file, then tap it and Install. Your fake money and journal stay saved. Android asks permission — no app can replace itself silently."}</span>
        {!updateInfo.isLiveSite && <button className="btn green" style={{marginTop:10}} onClick={() => window.open(updateInfo.apkUrl || `${LIVE}/crypto-demo-offline.apk`, "_blank")}>⬇ Update now — download new version</button>}
      </div>}
      {msg && <div className="card" role="status">{msg}</div>}

      <section className="grid" style={{ marginTop: 12 }}>
        <div className="stat"><span className="muted small">Account value</span><b>{money(equity)}</b></div>
        <div className="stat"><span className="muted small">Fake cash</span><b>{money(s.cash)}</b></div>
        <div className="stat"><span className="muted small">Profit / loss</span><b className={equity >= 10000 ? "up" : "down"}>{money(equity - 10000)}</b></div>
        <div className="stat"><span className="muted small">Trades / wins</span><b>{s.trades.length} / {wins}</b></div>
      </section>

      {tab === "auto" && <div id="auto-demo"><AutoDemo startPrice={s.prices.BTC} /></div>}

      {tab === "trade" && <>
        <section className="card">
          <h2>Coins</h2>
          {COINS.map(c => (
            <button key={c.sym} className={"coin" + (coin === c.sym ? " sel" : "")} onClick={() => setCoin(c.sym)}>
              <span><b>{c.sym}</b> <span className="muted">{c.name}</span>{s.holdings[c.sym] && <><br /><span className="small gold">You own {s.holdings[c.sym].qty.toFixed(6)} • avg {priceFmt(s.holdings[c.sym].avg)}</span></>}</span>
              <span style={{ textAlign: "right" }}><b>{priceFmt(s.prices[c.sym])}</b><br /><span className={(s.change[c.sym] || 0) >= 0 ? "up small" : "down small"}>{s.change[c.sym] !== undefined ? `${(s.change[c.sym] || 0).toFixed(2)}% 24h` : "saved"}</span></span>
            </button>
          ))}
          <button className="btn ghost" onClick={simulateMove}>🎲 Simulate price move (practice only, not live)</button>
        </section>

        <section className="card">
          <h2>{coin} chart</h2>
          <div className="row">
            <button className={"btn " + (days === 7 ? "" : "ghost")} onClick={() => setDays(7)}>7 days</button>
            <button className={"btn " + (days === 90 ? "" : "ghost")} onClick={() => setDays(90)}>3 months</button>
          </div>
          {chartPath ? <svg viewBox="0 0 100 40" style={{ width: "100%", height: 170, marginTop: 10 }} preserveAspectRatio="none"><polyline points={chartPath} fill="none" stroke="#f5c451" strokeWidth="1.6" /></svg>
            : <p className="muted">Chart loads online, or after Prepare for offline. Price now: <b>{priceFmt(price)}</b></p>}
        </section>

        <section className="card">
          <h2>Trade {coin} — spot only</h2>
          <p className="small muted">Fee 0.1% like a real exchange. {riskHelper()}</p>
          <label>Buy amount (fake $)</label>
          <input inputMode="decimal" value={amount} onChange={e => setAmount(e.target.value)} />
          <div className="row">
            <div><label>Stop loss price ($)</label><input inputMode="decimal" placeholder={price ? (price * 0.95).toFixed(2) : ""} value={stop} onChange={e => setStop(e.target.value)} /></div>
            <div><label>Take profit price ($)</label><input inputMode="decimal" placeholder={price ? (price * 1.1).toFixed(2) : ""} value={target} onChange={e => setTarget(e.target.value)} /></div>
          </div>
          <label>Journal reason — why this trade?</label>
          <textarea rows="2" value={note} onChange={e => setNote(e.target.value)} placeholder="Example: trend up, stop loss set, small size" />
          <button className="btn green" onClick={buy}>BUY {coin}</button>
          <div style={{ height: 12 }} />
          <label>Sell percent (%)</label>
          <input inputMode="decimal" value={sellPct} onChange={e => setSellPct(e.target.value)} />
          <button className="btn red" onClick={sell} disabled={!holding}>SELL {coin}{holding ? ` (${holding.qty.toFixed(6)} owned)` : " — none owned"}</button>
          {holding && <p className="small muted">Stop loss: {holding.stop ? priceFmt(holding.stop) : "not set"} • Take profit: {holding.target ? priceFmt(holding.target) : "not set"} • Checked on price refresh / simulated move.</p>}
        </section>
      </>}

      {tab === "journal" && <section className="card">
        <h2>Trade journal</h2>
        {!s.trades.length && <p className="muted">No trades yet. Make a small practice buy.</p>}
        <div style={{ overflowX: "auto" }}><table><thead><tr><th>Date</th><th>Trade</th><th>Price</th><th>Fee</th><th>P/L</th><th>Reason</th></tr></thead>
        <tbody>{s.trades.map(t => <tr key={t.id}><td>{new Date(t.date).toLocaleDateString()}</td><td><b>{t.side} {t.sym}</b><br />{t.qty.toFixed(6)}</td><td>{priceFmt(t.price)}</td><td>{money(t.fee)}</td><td className={t.pnl > 0 ? "up" : t.pnl < 0 ? "down" : ""}>{t.pnl !== undefined ? money(t.pnl) : "—"}</td><td>{t.note || "—"}</td></tr>)}</tbody></table></div>
      </section>}

      {tab === "learn" && <>
        <section className="card"><h2>Safety lessons</h2>
          {LESSONS.map(([title, body], i) => (
            <details key={title}><summary>{s.lessonsDone.includes(i) ? "✅ " : ""}{title}</summary><p className="muted">{body}</p>
              <button className="btn ghost" onClick={() => setS(prev => ({ ...prev, lessonsDone: prev.lessonsDone.includes(i) ? prev.lessonsDone : [...prev.lessonsDone, i] }))}>Mark done</button>
            </details>))}
        </section>
        <section className="card"><h2>Practice missions</h2>
          {missions.map(([m, done]) => <p key={m}>{done ? "✅" : "⬜"} {m}</p>)}
          <h3>Stats</h3>
          <p className="muted">Closed trades: {sells.length} • Wins: {wins} • Win rate: {sells.length ? Math.round(wins / sells.length * 100) : 0}% • Lessons: {s.lessonsDone.length}/{LESSONS.length}</p>
          <button className="btn red" onClick={() => { if (confirm("Reset demo to $10,000 fake money?")) { setS(prev => ({ ...fresh(), prices: prev.prices, change: prev.change, priceSource: prev.priceSource, priceTime: prev.priceTime, charts: prev.charts })); setMsg("Demo reset to $10,000 fake money."); } }}>Reset demo</button>
        </section>
      </>}

      <footer className="card">
        <b>⚠ Honest warning</b>
        <p className="muted small">Education only, not financial advice. Real crypto is risky and profit is never guaranteed. Never share password or seed phrase. Never trade money for food, rent, family, or business.</p>
        <p className="small muted">Version {APP_VERSION} • Founder: Garang Gong Guet Garang • Sister app: <a href="https://the-real-paradigm.netlify.app">The Real Paradigm</a></p>
      </footer>

      <nav className="tabs">
        <button className={tab === "auto" ? "on" : ""} onClick={() => setTab("auto")}>▶ Auto Demo</button>
        <button className={tab === "trade" ? "on" : ""} onClick={() => setTab("trade")}>📈 Trade</button>
        <button className={tab === "journal" ? "on" : ""} onClick={() => setTab("journal")}>📓 Journal</button>
        <button className={tab === "learn" ? "on" : ""} onClick={() => setTab("learn")}>🛡 Learn</button>
      </nav>
    </main>
  );
}
