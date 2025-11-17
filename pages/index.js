import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function PrincessDay() {
  // Your Spotify playlist tracks
  const tracks = [
    { id: "2cPUB8EOT6AfJ8oxhyoNXL", title: "Ye Tune Kya Kiya", artist: "Pritam, Javed Bashir", duration_ms: 314239 },
    { id: "4D8eFUu6Hvulrq6CGqGaLR", title: "Khayaal", artist: "Talwiinder, NDS", duration_ms: 162031 },
    { id: "0YQJoDL6f46J0n1rOVkpxJ", title: "Softly", artist: "Karan Aujla, Ikky", duration_ms: 155161 },
    { id: "6ygiy70ujkNOYXM1tQuMNe", title: "Admirin' You", artist: "Karan Aujla, Ikky, Preston Pablo", duration_ms: 214750 },
    { id: "2eqUVYJVnlDs8PgOtuOlJm", title: "High On You", artist: "Jind Universe", duration_ms: 140250 },
    { id: "7AsG1F1eMWd17RYan8M3Wm", title: "Dil Nu", artist: "AP Dhillon, Shinda Kahlon", duration_ms: 233666 },
    { id: "6abZ3FsLpBIKhjq387M6VH", title: "Mi Amor", artist: "Sharn, The Paul", duration_ms: 203048 },
    { id: "0xIuPDzJSnJywALez8dwKR", title: "With You", artist: "AP Dhillon", duration_ms: 154554 }
  ];

  const [selected, setSelected] = useState(tracks[0].id);
  const [showLetter, setShowLetter] = useState(false);

  const iframeRef = useRef(null);

  const openInSpotify = (trackId) => {
    window.open(`https://open.spotify.com/track/${trackId}`, "_blank", "noopener,noreferrer");
  };

  const fmtTime = (ms) => {
    const s = Math.floor(ms / 1000);
    const m = Math.floor(s / 60);
    return `${m}:${String(s % 60).padStart(2, "0")}`;
  };

  const letter = `babe —

This quiet, minimal space is for you.

No noise. No clutter.
Just soft light, meaningful music, and the words I owe you more often.

You are elegance in motion, appetite with purpose — the girl who knows how to enjoy food, cars, music, and moments with honesty and heart.

Tonight, let this playlist slow the world down.  
Let us take our time.  
Let us breathe, talk, smile, and exist gently.

Always yours,  
Kush`;

  return (
    <div className="min-h-screen bg-white text-gray-900 antialiased">
      <div className="max-w-5xl mx-auto px-6 py-16">
        
        {/* HEADER */}
        <header className="rounded-3xl bg-white shadow-xl border border-gray-100 p-10">
          <h1 className="text-5xl font-serif">Happy Princess Day</h1>
          <p className="mt-4 text-gray-600 text-lg">
            Your own premium Spotify-powered music space — with a love letter from me.
          </p>

          <div className="mt-6 flex items-center gap-3">
            <button onClick={() => setShowLetter(true)} className="px-5 py-3 rounded-full border">
              💌 Read My Letter
            </button>

            <div className="ml-auto text-sm text-gray-500">
              Made by yours truly — Kush Gowda
            </div>
          </div>
        </header>

        {/* PLAYER SECTION */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-[360px_1fr] gap-8">
          
          {/* TRACK LIST */}
          <div className="bg-white border border-gray-100 shadow-md rounded-2xl p-5">
            <div className="text-lg font-semibold mb-3">Playlist Tracks</div>

            <div className="space-y-2">
              {tracks.map((t) => {
                const active = t.id === selected;
                return (
                  <button
                    key={t.id}
                    onClick={() => setSelected(t.id)}
                    className={`w-full text-left p-3 flex items-center justify-between rounded-xl ${
                      active ? "bg-gray-100 border" : "hover:bg-gray-50"
                    }`}
                  >
                    <div>
                      <div className="font-medium">{t.title}</div>
                      <div className="text-xs text-gray-500">{t.artist}</div>
                    </div>
                    <div className="text-xs text-gray-400">{fmtTime(t.duration_ms)}</div>
                  </button>
                );
              })}
            </div>

            <div className="mt-5">
              <button
                onClick={() => openInSpotify(selected)}
                className="w-full px-4 py-2 rounded-lg border bg-white"
              >
                Open in Spotify
              </button>
            </div>
          </div>

          {/* SPOTIFY EMBED */}
          <div className="bg-white border border-gray-100 shadow-md rounded-2xl overflow-hidden">
            <div className="p-4 border-b">
              <div className="font-semibold">
                {tracks.find((x) => x.id === selected)?.title}
              </div>
              <div className="text-xs text-gray-500">
                {tracks.find((x) => x.id === selected)?.artist}
              </div>
            </div>

            <iframe
              ref={iframeRef}
              src={`https://open.spotify.com/embed/track/${selected}`}
              width="100%"
              height="380"
              frameBorder="0"
              allow="autoplay; encrypted-media"
              loading="lazy"
              className="w-full"
            />
          </div>
        </div>

        {/* LETTER MODAL */}
        <AnimatePresence>
          {showLetter && (
            <motion.div
              className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="bg-white rounded-2xl shadow-2xl border p-8 max-w-2xl w-full"
                initial={{ scale: 0.92 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.92 }}
              >
                <div className="flex justify-between">
                  <h2 className="text-3xl font-serif">To My Babe</h2>
                  <button onClick={() => setShowLetter(false)}>✕</button>
                </div>

                <div className="mt-5 text-gray-700 whitespace-pre-line leading-relaxed font-serif">
                  {letter}
                </div>

                <div className="mt-5 text-sm text-gray-500">
                  To Khushi — from yours truly, Kush Gowda ❤️
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* FOOTER */}
        <footer className="text-center mt-14 text-sm text-gray-500">
          Made by yours truly — Kush Gowda
        </footer>
      </div>
    </div>
  );
}
