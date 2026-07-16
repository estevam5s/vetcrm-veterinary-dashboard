"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const KEY = "vetcrm-cookie-consent";

export function CookieConsent() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    try { if (!localStorage.getItem(KEY)) setShow(true); } catch { /* ignore */ }
  }, []);
  const decide = (v: "accepted" | "essential") => {
    try { localStorage.setItem(KEY, v); } catch { /* ignore */ }
    setShow(false);
  };
  if (!show) return null;
  return (
    <div style={{ position: "fixed", left: 0, right: 0, bottom: 0, zIndex: 9998, padding: "12px" }}>
      <div style={{
        margin: "0 auto", maxWidth: "48rem", display: "flex", flexWrap: "wrap", gap: "12px",
        alignItems: "center", borderRadius: "16px", border: "1px solid rgba(120,120,135,.25)",
        background: "rgba(17,20,28,.96)", color: "#e7ecf3", padding: "16px",
        boxShadow: "0 12px 40px rgba(0,0,0,.35)", backdropFilter: "blur(8px)",
      }}>
        <span aria-hidden style={{
          display: "inline-flex", height: 40, width: 40, flex: "none", alignItems: "center",
          justifyContent: "center", borderRadius: 12, background: "#16a34a22", color: "#16a34a",
        }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5"/><path d="M8.5 8.5v.01"/><path d="M16 15.5v.01"/><path d="M12 12v.01"/><path d="M11 17v.01"/><path d="M7 14v.01"/></svg>
        </span>
        <div style={{ flex: 1, minWidth: 200, fontSize: 14, lineHeight: 1.5 }}>
          <p style={{ margin: 0, fontWeight: 600 }}>Nós respeitamos a sua privacidade</p>
          <p style={{ margin: "2px 0 0", color: "#aab3c0" }}>
            Usamos cookies para melhorar sua experiência e analisar o uso do site, em conformidade com a LGPD. Veja a{" "}
            <Link href="/privacidade" style={{ color: "#16a34a", fontWeight: 500 }}>Política de Privacidade</Link>{" "}e os{" "}
            <Link href="/termos" style={{ color: "#16a34a", fontWeight: 500 }}>Termos de Uso</Link>.
          </p>
        </div>
        <div style={{ display: "flex", gap: 8, flex: "none" }}>
          <button onClick={() => decide("essential")} style={{
            cursor: "pointer", borderRadius: 10, border: "1px solid rgba(120,120,135,.3)",
            background: "transparent", color: "#aab3c0", padding: "8px 16px", fontSize: 14, fontWeight: 500,
          }}>Só essenciais</button>
          <button onClick={() => decide("accepted")} style={{
            cursor: "pointer", borderRadius: 10, border: "none", background: "#16a34a",
            color: "#fff", padding: "8px 16px", fontSize: 14, fontWeight: 600,
          }}>Aceitar</button>
        </div>
      </div>
    </div>
  );
}
