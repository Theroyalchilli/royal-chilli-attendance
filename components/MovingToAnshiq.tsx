"use client";

import { useEffect, useState } from "react";

// "We're moving to AnshiQ" sign for The Royal Chilli's staff (Dec 2026).
// Shows every time the app is opened on a Royal Chilli address; the ✕ hides
// it until the app is opened again. Only the staff addresses (staff./pos./
// attendance.theroyalchilli.com); customers and other businesses never see it.
const NEW_APP = "https://attendance.anshiq.co.uk/login?code=RC";

function isRoyalChilli(host: string): boolean {
  return /^(staff|pos|attendance)\.theroyalchilli\.com$/i.test(host) || new URLSearchParams(window.location.search).has("preview-moving");
}

export default function MovingToAnshiq() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (isRoyalChilli(window.location.hostname)) setOpen(true);
  }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  if (!open) return null;
  return (
    <div className="mta" role="dialog" aria-modal="true" aria-labelledby="mta-title">
      <style>{CSS}</style>
      <button type="button" className="mta-x" aria-label="Close" onClick={() => setOpen(false)}>✕</button>
      <div className="mta-awn" aria-hidden="true"><i /></div>
      <div className="mta-hang">
        <div className="mta-cord" aria-hidden="true" />
        <section className="mta-sign">
          <svg viewBox="0 0 112 112" aria-hidden="true">
            <circle cx="56" cy="56" r="54" fill="#d4e0f8" />
            <rect x="40" y="22" width="32" height="62" rx="7" fill="#123b8c" />
            <rect x="44" y="29" width="24" height="46" rx="3" fill="#fff" />
            <path d="M48 52l6 6 11-12" fill="none" stroke="#1d5bd8" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M18 92h22M30 86l10 6-10 6" fill="none" stroke="#1d5bd8" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div className="mta-who">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/anshiq-mark.png" alt="" />The Royal Chilli
          </div>
          <h2 id="mta-title">We’re moving to AnshiQ</h2>
          <p className="mta-t">From <b>Monday 14 December</b>, please clock in and out on <b>AnshiQ Attendance</b>. This old app will stop being used.</p>
          <div><a className="mta-btn" href={NEW_APP}>Open AnshiQ Attendance</a></div>
          <div className="mta-note"><b>How to start</b>
            <ol>
              <li>Tap the button above on your phone</li>
              <li>Sign in with the username and password your manager gives you</li>
              <li>Tap <strong>Add to Home Screen</strong> to keep it like an app</li>
            </ol>
          </div>
          <p className="mta-small">Your past hours are safe. Any problem, please speak to your manager.</p>
          <button type="button" className="mta-later" onClick={() => setOpen(false)}>Close</button>
        </section>
      </div>
    </div>
  );
}

const CSS = `
.mta{position:fixed;inset:0;z-index:2147483000;overflow-y:auto;-webkit-overflow-scrolling:touch;color:#0c1530;background:linear-gradient(#d7e2f8,#ecf1fc);font-family:var(--font-poppins),Poppins,system-ui,sans-serif;font-size:16px;line-height:1.6;text-align:center}
.mta-x{position:fixed;top:max(10px,env(safe-area-inset-top));right:10px;z-index:2;width:48px;height:48px;border-radius:999px;border:0;background:#fff;color:#0c1530;font-size:22px;line-height:1;box-shadow:0 2px 10px #0003;cursor:pointer}
.mta-awn{height:84px;position:relative;filter:drop-shadow(0 5px 0 #c3d3f4)}
.mta-awn i{position:absolute;inset:0;background:linear-gradient(#0002,#0000 14px),repeating-linear-gradient(90deg,#1d5bd8 0 48px,#fff 48px 96px);-webkit-mask:linear-gradient(#000 0 0) top/100% calc(100% - 23px) no-repeat,radial-gradient(circle 24px at 50% 0,#000 97%,#0000) bottom left/48px 24px repeat-x;mask:linear-gradient(#000 0 0) top/100% calc(100% - 23px) no-repeat,radial-gradient(circle 24px at 50% 0,#000 97%,#0000) bottom left/48px 24px repeat-x}
.mta-hang{width:min(560px,calc(100% - 32px));margin:-14px auto 24px;transform-origin:50% 0}
.mta-cord{height:40px;margin:0 22%;border:solid #59627a;border-width:0 3px}
.mta-sign{position:relative;background:#fff;border-radius:18px;padding:24px clamp(18px,6vw,44px) 22px;box-shadow:0 8px 0 #b5c8f1}
.mta-sign:before{content:"";position:absolute;inset:9px;border:2px solid #c3d3f4;border-radius:11px;pointer-events:none}
.mta-sign svg{width:88px;height:88px;display:block;margin:0 auto 8px}
.mta-who{font-weight:600;font-size:17px;margin:0 0 6px;color:#14408f}
.mta-who img{display:block;margin:0 auto 4px;height:37px;width:auto}
.mta h2{font-size:clamp(24px,5vw,32px);line-height:1.15;font-weight:600;letter-spacing:-.02em;margin:0 0 10px;color:#0c1530}
.mta-t{margin:0 0 6px;color:#4a566d}
.mta-t b{color:#0c1530}
.mta-btn{position:relative;display:inline-flex;align-items:center;justify-content:center;min-height:50px;margin:10px 0 6px;padding:8px 26px;border-radius:12px;background:#1d5bd8;color:#fff!important;font-weight:600;font-size:18px;text-decoration:none}
.mta-note{position:relative;margin:12px 0 0;padding:12px 18px;border-radius:12px;background:#e8eefb;font-size:15px;text-align:left}
.mta-note>b{display:block;font-weight:600;text-align:center}
.mta-note ol{margin:6px 0 0;padding-left:22px;list-style:decimal}
.mta-small{margin:12px 0 0;font-size:14px;color:#4a566d}
.mta-later{position:relative;margin:10px 0 0;min-height:44px;padding:6px 22px;border-radius:10px;border:2px solid #c3d3f4;background:#fff;color:#14408f;font-weight:600;font-size:15px;cursor:pointer}
@media(prefers-reduced-motion:no-preference){.mta-hang{animation:mta-sw 1.6s ease-out}@keyframes mta-sw{0%{transform:rotate(1.6deg)}30%{transform:rotate(-1.1deg)}60%{transform:rotate(.6deg)}100%{transform:none}}}
`;
