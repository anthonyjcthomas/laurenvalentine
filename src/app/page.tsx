"use client";

import Image from "next/image";
import React, { useEffect, useMemo, useRef, useState } from "react";

type Pos = { x: number; y: number };

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

export default function Page() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [accepted, setAccepted] = useState(false);
  const [noPos, setNoPos] = useState<Pos>({ x: 0, y: 0 });
  const [noClicks, setNoClicks] = useState(0);

  const noLabel = useMemo(() => {
    if (accepted) return "";
    if (noClicks === 0) return "No 🙃";
    if (noClicks === 1) return "Are you sure? 😳";
    if (noClicks === 2) return "Dookie pls 😭";
    if (noClicks === 3) return "Ok last chance… 🥺";
    return "You can’t catch me 😈";
  }, [noClicks, accepted]);

  // Center the "No" button initially after layout
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    // Place it roughly under the "Yes" button row
    setNoPos({
      x: rect.width * 0.62,
      y: rect.height * 0.63,
    });
  }, []);

  function moveNoButton() {
    const el = containerRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    // Safe margins so it doesn't go off-screen
    const margin = 16;
    const maxX = rect.width - 140 - margin; // approx button width
    const maxY = rect.height - 56 - margin; // approx button height

    const x = Math.random() * (maxX - margin) + margin;
    const y = Math.random() * (maxY - margin) + margin;

    setNoPos({ x: clamp(x, margin, maxX), y: clamp(y, margin, maxY) });
    setNoClicks((c) => c + 1);
  }

  function handleYes() {
    setAccepted(true);
  }

  return (
    <main
      ref={containerRef}
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        background:
          "radial-gradient(1200px 600px at 50% 20%, rgba(255,105,180,0.25), transparent 55%), radial-gradient(900px 500px at 20% 80%, rgba(255,0,120,0.18), transparent 55%), #0b0b10",
        color: "white",
        overflow: "hidden",
        padding: 24,
        position: "relative",
        fontFamily:
          'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, "Apple Color Emoji", "Segoe UI Emoji"',
      }}
    >
      {/* Confetti */}
      {accepted && <Confetti />}

      <div
        style={{
          width: "min(720px, 92vw)",
          borderRadius: 24,
          padding: 28,
          background: "rgba(255,255,255,0.06)",
          border: "1px solid rgba(255,255,255,0.12)",
          boxShadow: "0 20px 80px rgba(0,0,0,0.45)",
          backdropFilter: "blur(10px)",
          textAlign: "center",
          position: "relative",
        }}
      >
        <div style={{ fontSize: 14, opacity: 0.85, marginBottom: 10 }}>
          💌 A message from Pookie
        </div>

        <h1
          style={{
            fontSize: "clamp(34px, 4.6vw, 56px)",
            lineHeight: 1.05,
            margin: 0,
            letterSpacing: -0.5,
          }}
        >
          Lauren,
          <br />
          will you be my Valentine?
        </h1>

        <p style={{ marginTop: 14, marginBottom: 0, opacity: 0.9 }}>
          {accepted
            ? "YAYYY DOOKIE 🥳💘 You just made me the happiest pookie ever."
            : "I made this just for you. (And yes, it’s legally binding.) 😌"}
        </p>

        {!accepted && (
          <div
            style={{
              marginTop: 22,
              display: "flex",
              gap: 12,
              justifyContent: "center",
              flexWrap: "wrap",
              alignItems: "center",
            }}
          >
            <button
              onClick={handleYes}
              style={{
                padding: "14px 18px",
                borderRadius: 14,
                border: "1px solid rgba(255,255,255,0.16)",
                background:
                  "linear-gradient(135deg, rgba(255,105,180,0.95), rgba(255,0,120,0.95))",
                color: "white",
                fontWeight: 700,
                cursor: "pointer",
                fontSize: 16,
                boxShadow: "0 12px 30px rgba(255,0,120,0.25)",
              }}
            >
              Yes 💘
            </button>

            <span style={{ opacity: 0.75, fontSize: 14 }}>
              (choose wisely)
            </span>
          </div>
        )}

{accepted && (
  <div style={{ marginTop: 18, opacity: 0.95 }}>
    <div style={{ fontSize: 18, fontWeight: 700 }}>
      Date idea: dinner + something fun after ✨
    </div>
    <div style={{ marginTop: 8, opacity: 0.85 }}>
    
      This is good for 5 back rubs and 5 foot rubs(I'll be counting). I love you ❤️
    </div>

    {/* Photo reveal */}
    <div
      style={{
        marginTop: 18,
        display: "grid",
        placeItems: "center",
      }}
    >
      <div
        style={{
          width: "min(420px, 88vw)",
          borderRadius: 22,
          overflow: "hidden",
          border: "1px solid rgba(255,255,255,0.14)",
          boxShadow: "0 18px 60px rgba(0,0,0,0.45)",
          transform: "scale(1)",
          animation: "pop 260ms ease-out",
        }}
      >
        <Image
        src="/image.jpeg"
        alt="Us ❤️"
        width={1200}
        height={1200}
        style={{ width: "100%", height: "auto" }}
      />
      </div>

      <div style={{ marginTop: 10, fontSize: 14, opacity: 0.8 }}>
        us so soon!!!🥹💘
      </div>
    </div>

    <style jsx>{`
      @keyframes pop {
        0% {
          transform: scale(0.92);
          opacity: 0;
        }
        100% {
          transform: scale(1);
          opacity: 1;
        }
      }
    `}</style>
  </div>
)}

      </div>

      {/* The runaway "No" button lives outside the card, positioned in the main container */}
      {!accepted && (
        <button
          onMouseEnter={moveNoButton}
          onClick={moveNoButton}
          style={{
            position: "absolute",
            left: noPos.x,
            top: noPos.y,
            transform: "translate(-50%, -50%)",
            padding: "12px 16px",
            borderRadius: 14,
            border: "1px solid rgba(255,255,255,0.16)",
            background: "rgba(255,255,255,0.08)",
            color: "white",
            cursor: "pointer",
            fontWeight: 700,
            fontSize: 15,
            backdropFilter: "blur(10px)",
            transition: "left 140ms ease, top 140ms ease, transform 140ms ease",
            userSelect: "none",
          }}
          aria-label="No button"
        >
          {noLabel}
        </button>
      )}

      <footer style={{ position: "absolute", bottom: 14, opacity: 0.5, fontSize: 12 }}>
        Built with 💘
      </footer>
    </main>
  );
}

function Confetti() {
  const pieces = useMemo(() => Array.from({ length: 90 }, (_, i) => i), []);
  return (
    <div
      aria-hidden
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        overflow: "hidden",
      }}
    >
      {pieces.map((i) => (
        <span
          key={i}
          style={{
            position: "absolute",
            left: `${Math.random() * 100}%`,
            top: `-10%`,
            width: `${6 + Math.random() * 8}px`,
            height: `${10 + Math.random() * 18}px`,
            background: "rgba(255,255,255,0.9)",
            borderRadius: 999,
            transform: `rotate(${Math.random() * 360}deg)`,
            animation: `fall ${1.8 + Math.random() * 1.6}s linear ${
              Math.random() * 0.6
            }s forwards`,
            opacity: 0.9,
          }}
        />
      ))}
      <style jsx>{`
        @keyframes fall {
          to {
            transform: translateY(130vh) rotate(720deg);
            opacity: 0.9;
          }
        }
      `}</style>
    </div>
  );
}
