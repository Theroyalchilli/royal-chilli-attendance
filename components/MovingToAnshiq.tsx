"use client";

import { useEffect, useState } from "react";

// "We're moving to AnshiQ" hanging sign for The Royal Chilli's staff (Dec 2026).
// Drops in on two cords, swings, then sways gently over the dimmed app. Shows
// every time the app is opened on a staff address (staff./pos./attendance.
// theroyalchilli.com); the ✕ hides it until the app is opened again.
// Customers and other businesses on this app never see it.
// The till screens (pos. address, /pos, /print-station, /pin) get the AnshiQ
// Dine wording; every other staff screen gets the AnshiQ Attendance wording.
const ATTENDANCE = {
  app: "AnshiQ Attendance",
  line: "clock in and out on",
  href: "https://attendance.anshiq.co.uk/login?code=RC",
  signIn: "Sign in with the username and password your manager gives you.",
};
const TILL = {
  app: "AnshiQ Dine",
  line: "take orders and run the till on",
  href: "https://www.theroyalchilli.com/login",
  signIn: "Sign in with the AnshiQ Dine login your manager gives you.",
};

function isTill(): boolean {
  return /^pos\./i.test(window.location.hostname) || /^\/(pos|print-station|pin)(\/|$)/.test(window.location.pathname);
}

function isRoyalChilliStaff(host: string): boolean {
  return /^(staff|pos|attendance)\.theroyalchilli\.com$/i.test(host) || new URLSearchParams(window.location.search).has("preview-moving");
}

export default function MovingToAnshiq() {
  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState(ATTENDANCE);
  useEffect(() => {
    if (!isRoyalChilliStaff(window.location.hostname)) return;
    setMsg(isTill() ? TILL : ATTENDANCE);
    setOpen(true);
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
      <div className="mta-dim" />
      <div className="mta-hang">
        <div className="mta-cords" aria-hidden="true" />
        <section className="mta-sign">
          <i className="mta-ring l" aria-hidden="true" /><i className="mta-ring r" aria-hidden="true" />
          <button type="button" className="mta-x" aria-label="Close" onClick={() => setOpen(false)}>✕</button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/anshiq-mark.png" alt="AnshiQ" className="mta-logo" />
          <div className="mta-who">The Royal Chilli</div>
          <h2 id="mta-title">We’re moving to AnshiQ</h2>
          <p className="mta-t">From <b>Monday 14 December</b>, {msg.line} <b>{msg.app}</b>. This old app will stop being used.</p>
          <a className="mta-btn" href={msg.href}>Open {msg.app}</a>
          <p className="mta-small">{msg.signIn}</p>
        </section>
      </div>
    </div>
  );
}

const CSS = `
.mta{position:fixed;inset:0;z-index:2147483000;overflow-y:auto;font-family:var(--font-poppins),Poppins,system-ui,sans-serif;color:#0c1530;text-align:center}
.mta-dim{position:fixed;inset:0;background:rgba(12,21,48,.45)}
.mta-hang{position:relative;width:min(380px,calc(100% - 40px));margin:0 auto 24px;transform-origin:50% 0;animation:mta-in 1.8s cubic-bezier(.3,.7,.4,1) both,mta-sway 3.2s ease-in-out 1.8s infinite alternate}
.mta-cords{height:calc(64px + env(safe-area-inset-top));margin:0 17%;border:solid #c9a46a;border-width:0 3px}
.mta-sign{position:relative;display:flex;flex-direction:column;align-items:center;gap:8px;background:#fff;border:3px solid #1d5bd8;border-radius:18px;padding:22px 22px 20px;box-shadow:0 14px 30px rgba(0,0,0,.28)}
.mta-ring{position:absolute;top:-10px;width:18px;height:18px;border-radius:50%;background:#1d5bd8;border:3px solid #fff}
.mta-ring.l{left:calc(17% - 12px)}.mta-ring.r{right:calc(17% - 12px)}
.mta-x{position:absolute;top:8px;right:8px;width:44px;height:44px;border:0;border-radius:50%;background:#eef3fd;color:#14408f;font-size:20px;line-height:1;cursor:pointer}
.mta-logo{height:34px;width:auto;margin-top:4px}
.mta-who{font-size:14px;font-weight:600;color:#14408f}
.mta h2{margin:0;font-size:26px;line-height:1.15;font-weight:700;letter-spacing:-.02em;color:#0c1530}
.mta-t{margin:0;font-size:14px;line-height:1.5;color:#4a566d}
.mta-t b{color:#0c1530}
.mta-btn{align-self:stretch;display:flex;align-items:center;justify-content:center;min-height:48px;margin-top:6px;border-radius:12px;background:#1d5bd8;color:#fff!important;font-weight:600;font-size:16px;text-decoration:none}
.mta-small{margin:2px 0 0;font-size:12px;color:#4a566d}
@keyframes mta-in{0%{transform:translateY(-120%) rotate(9deg)}35%{transform:translateY(0) rotate(-6deg)}55%{transform:rotate(4deg)}75%{transform:rotate(-2deg)}100%{transform:rotate(0)}}
@keyframes mta-sway{from{transform:rotate(-1.2deg)}to{transform:rotate(1.2deg)}}
@media(prefers-reduced-motion:reduce){.mta-hang{animation:none}}
`;
