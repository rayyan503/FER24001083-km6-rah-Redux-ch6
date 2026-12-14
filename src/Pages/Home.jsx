
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { listAvatar } from "./assets/avatar";

function HomePage() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentAvatarIndex, setCurrentAvatarIndex] = useState(0);

  // Auto slider avatar
  useEffect(() => {
    if (!listAvatar || listAvatar.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentAvatarIndex((prevIndex) =>
        (prevIndex + 1) % listAvatar.length
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Tutup menu setelah navigasi
  const closeNavbar = () => setIsOpen(false);

  return (
    <div className="min-h-screen bg-slate-50">

      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 bg-slate-900 shadow-lg">
        <div className="container mx-auto px-5 lg:px-8">
          <div className="flex h-16 items-center justify-between">

            {/* Logo */}
            <Link
              to="/"
              onClick={closeNavbar}
              className="text-xl font-extrabold tracking-wide text-white"
            >
              <span className="text-blue-400">MOBILE</span> LEGENDS
            </Link>

            {/* Desktop Navigation */}
            <ul className="hidden items-center gap-8 md:flex">
              <li>
                <Link to="/" className="text-white transition hover:text-blue-400">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 transition hover:text-blue-400">
                  About
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 transition hover:text-blue-400">
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  to="/search"
                  className="rounded-full bg-blue-600 px-5 py-2 font-semibold text-white transition hover:bg-blue-700"
                >
                  Cari Hero
                </Link>
              </li>
            </ul>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="rounded-lg p-2 text-white transition hover:bg-slate-800 md:hidden"
              aria-label={isOpen ? "Tutup menu" : "Buka menu"}
              aria-expanded={isOpen}
            >
              {isOpen ? (
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isOpen && (
            <div className="border-t border-slate-700 py-4 md:hidden">
              <ul className="flex flex-col gap-2">
                {[
                  { name: "Home", path: "/" },
                  { name: "About", path: "/about" },
                  { name: "Contact", path: "/contact" },
                  { name: "Cari Hero", path: "/search" },
                ].map((item) => (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      onClick={closeNavbar}
                      className="block rounded-lg px-4 py-3 text-gray-200 transition hover:bg-slate-800 hover:text-blue-400"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl" />

        <div className="container relative mx-auto px-5 py-24 text-center md:py-32">
          <span className="mb-5 inline-block rounded-full border border-blue-400/30 bg-blue-400/10 px-5 py-2 text-sm font-medium text-blue-300">
            Explore the Land of Dawn
          </span>

          <h1 className="mx-auto max-w-4xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl">
            Selamat Datang di
            <span className="mt-2 block text-blue-400">
              Mobile Legends
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-gray-300 md:text-lg">
            Bersiaplah untuk petualangan epik di medan pertempuran.
            Temukan hero favoritmu dan pilih strategi terbaik untuk
            meraih kemenangan bersama tim.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              to="/search"
              className="rounded-xl bg-blue-600 px-8 py-3.5 font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-700"
            >
              Cari Hero Sekarang →
            </Link>

            <Link
              to="/hero"
              className="rounded-xl border border-white/20 bg-white/5 px-8 py-3.5 font-semibold text-white transition hover:bg-white/10"
            >
              Lihat Semua Hero
            </Link>
          </div>
        </div>
      </section>

      {/* HERO INFORMATION SECTION */}
      <section className="container mx-auto px-5 py-16 md:px-8 md:py-24">
        <div className="grid items-center gap-12 md:grid-cols-2">

          {/* Text Content */}
          <div>
            <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
              Discover Your Hero
            </span>

            <h2 className="mt-3 text-3xl font-extrabold leading-tight text-slate-900 md:text-4xl">
              Kenali Semua Hero
              <span className="block text-blue-600">
                Mobile Legends
              </span>
            </h2>

            <p className="mt-6 leading-relaxed text-slate-600">
              Mobile Legends memiliki berbagai karakter atau hero
              dengan kemampuan dan keunikan masing-masing. Setiap hero
              memiliki peran penting dalam permainan, sehingga
              pemilihan hero yang tepat dapat membantu tim meraih
              kemenangan.
            </p>

            <p className="mt-4 leading-relaxed text-slate-600">
              Terdapat enam role utama yang bisa kamu pelajari,
              yaitu Assassin, Tank, Marksman, Fighter, Mage, dan
              Support. Temukan hero yang sesuai dengan gaya
              bermainmu!
            </p>

            {/* Role List */}
            <div className="mt-6 flex flex-wrap gap-2">
              {[
                "Assassin",
                "Tank",
                "Marksman",
                "Fighter",
                "Mage",
                "Support",
              ].map((role) => (
                <span
                  key={role}
                  className="rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700"
                >
                  {role}
                </span>
              ))}
            </div>

            <Link
              to="/hero"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-3 font-semibold text-white shadow-md transition hover:-translate-y-1 hover:bg-blue-700"
            >
              Jelajahi Semua Hero
              <span>→</span>
            </Link>
          </div>

          {/* Avatar Slider */}
          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-blue-400 to-indigo-600 opacity-20 blur-2xl" />

            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-3 shadow-2xl">
              {listAvatar && listAvatar.length > 0 ? (
                <img
                  key={currentAvatarIndex}
                  src={listAvatar[currentAvatarIndex]}
                  alt={`Mobile Legends Avatar ${currentAvatarIndex + 1}`}
                  className="h-72 w-full rounded-2xl object-cover transition duration-500 sm:h-96"
                />
              ) : (
                <div className="flex h-72 items-center justify-center rounded-2xl bg-slate-100 text-slate-500 sm:h-96">
                  Avatar tidak tersedia
                </div>
              )}

              <div className="flex items-center justify-between px-3 py-4">
                <div>
                  <p className="font-bold text-slate-900">
                    Mobile Legends Heroes
                  </p>
                  <p className="text-sm text-slate-500">
                    Discover your favorite hero
                  </p>
                </div>

                <div className="flex gap-1.5">
                  {listAvatar.map((_, index) => (
                    <span
                      key={index}
                      className={`h-2 rounded-full transition-all ${
                        currentAvatarIndex === index
                          ? "w-6 bg-blue-600"
                          : "w-2 bg-slate-300"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 px-5 py-8 text-center text-gray-400">
        <p className="text-sm">
          © {new Date().getFullYear()} Mobile Legends Explorer.
          All Rights Reserved.
        </p>
        <p className="mt-2 text-xs text-gray-500">
          Fan-made website. Not affiliated with Moonton.
        </p>
      </footer>

    </div>
  );
}

export default HomePage;
