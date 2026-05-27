"use client";

import { supabase } from "@/lib/supabase";
import { useState } from "react";

export default function Home() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [guests, setGuests] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const handleBooking = async () => {
    const { error } = await supabase.from("bookings").insert([
      {
        name,
        phone,
        guests,
        date,
        time,
      },
    ]);

    if (error) {
      console.log(error);
      alert("Ошибка бронирования");
    } else {
      alert("Бронь отправлена");

      setName("");
      setPhone("");
      setGuests("");
      setDate("");
      setTime("");
    }
  };

  return (
    <main className="bg-black text-white overflow-hidden">

      {/* NAVBAR */}
      <header className="fixed top-0 left-0 w-full z-50 border-b border-white/10 backdrop-blur-md bg-black/30">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-5">

          <div>
            <h1 className="text-2xl font-bold tracking-[8px]">
              ESSENTIAL
            </h1>

            <p className="text-xs text-zinc-500 tracking-[4px] mt-1">
              LOUNGE BAR
            </p>
          </div>

          <nav className="hidden md:flex gap-10 text-sm uppercase tracking-[3px] text-zinc-400">
            <a href="#" className="hover:text-white transition">
              Главная
            </a>

            <a href="#" className="hover:text-white transition">
              Меню
            </a>

            <a href="#" className="hover:text-white transition">
              DJ'S
            </a>

            <a href="#" className="hover:text-white transition">
              Галерея
            </a>

            <a href="#" className="hover:text-white transition">
              Контакты
            </a>
          </nav>

          <button className="border border-yellow-500 px-6 py-3 rounded-xl hover:bg-yellow-500 hover:text-black transition">
            Забронировать
          </button>
        </div>
      </header>

      {/* HERO */}
      <section className="relative min-h-screen flex items-center">

        {/* BACKGROUND */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=2070&auto=format&fit=crop')",
          }}
        />

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-black/70" />

        {/* LIGHT */}
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-yellow-500/10 blur-[140px]" />

        {/* CONTENT */}
        <div className="relative z-10 max-w-7xl mx-auto px-8 w-full py-40">

          <div className="grid lg:grid-cols-2 gap-20 items-center">

            {/* LEFT */}
            <div>

              <p className="uppercase tracking-[6px] text-zinc-400 mb-6">
                Твой вечер. Твой essential.
              </p>

              <h1 className="text-7xl md:text-[120px] font-black leading-none">
                LAUNCH
                <br />
                BAR
              </h1>

              <p className="mt-8 text-zinc-400 text-lg max-w-xl leading-relaxed">
                Атмосферный premium lounge bar с DJ сетами,
                коктейлями и ночной эстетикой нового поколения.
              </p>

              <div className="flex flex-wrap gap-5 mt-12">

                <button className="border border-white/20 px-8 py-4 rounded-2xl hover:bg-white hover:text-black transition">
                  Смотреть меню
                </button>

              </div>

            </div>

            {/* BOOKING FORM */}
            <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-8">

              <h2 className="text-4xl font-bold mb-2">
                Бронирование
              </h2>

              <p className="text-zinc-400 mb-8">
                Забронируйте столик онлайн за 1 минуту
              </p>

              <div className="flex flex-col gap-5">

                <input
                  type="text"
                  placeholder="Ваше имя"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="bg-black/40 border border-white/10 px-5 py-4 rounded-2xl outline-none focus:border-yellow-500"
                />

                <input
                  type="text"
                  placeholder="Телефон"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="bg-black/40 border border-white/10 px-5 py-4 rounded-2xl outline-none focus:border-yellow-500"
                />

                <input
                  type="text"
                  placeholder="Количество гостей"
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="bg-black/40 border border-white/10 px-5 py-4 rounded-2xl outline-none focus:border-yellow-500"
                />

                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="bg-black/40 border border-white/10 px-5 py-4 rounded-2xl outline-none focus:border-yellow-500"
                />

                <input
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="bg-black/40 border border-white/10 px-5 py-4 rounded-2xl outline-none focus:border-yellow-500"
                />

                <button
                  onClick={handleBooking}
                  className="bg-yellow-500 hover:bg-yellow-400 text-black font-bold py-5 rounded-2xl transition text-lg"
                >
                  Забронировать стол
                </button>

              </div>

            </div>

          </div>
        </div>
      </section>

      {/* DJ SECTION */}
      <section className="relative py-28 border-t border-white/10 bg-[#050505]">

        <div className="max-w-7xl mx-auto px-8">

          <div className="flex items-center justify-between mb-14">
            <h2 className="text-4xl font-bold">
              DJ LINEUP
            </h2>

            <p className="text-zinc-500 uppercase tracking-[3px] text-sm">
              Upcoming Events
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">

            {[
              {
                name: "DJ ALEXEEV",
                image:
                  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1974&auto=format&fit=crop",
              },
              {
                name: "DJ MARKUS",
                image:
                  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1974&auto=format&fit=crop",
              },
              {
                name: "DJ NIKITA Z",
                image:
                  "https://images.unsplash.com/photo-1504593811423-6dd665756598?q=80&w=1974&auto=format&fit=crop",
              },
            ].map((dj, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-900"
              >

                <div
                  className="h-[500px] bg-cover bg-center group-hover:scale-105 transition duration-700"
                  style={{
                    backgroundImage: `url(${dj.image})`,
                  }}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                <div className="absolute bottom-0 left-0 p-8">
                  <h3 className="text-3xl font-bold">
                    {dj.name}
                  </h3>

                  <p className="text-zinc-400 mt-2">
                    Saturday / 23:00
                  </p>
                </div>

              </div>
            ))}

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-10 bg-black">
        <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row items-center justify-between gap-5">

          <div>
            <h3 className="text-xl font-bold tracking-[6px]">
              ESSENTIAL
            </h3>

            <p className="text-zinc-500 text-sm mt-2">
              Premium nightlife experience
            </p>
          </div>

          <p className="text-zinc-600 text-sm">
            © 2026 ESSENTIAL BAR
          </p>

        </div>
      </footer>

    </main>
  );
}