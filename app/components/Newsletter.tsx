"use client";

import Image from "next/image";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async () => {

    console.log("EMAIL:", email);
    
    if (!email) {
      setMessage("Veuillez saisir une adresse email.");
      return;
    }

    setLoading(true);
    setMessage("");

    const { error } = await supabase
      .from("newsletter")
      .insert([{ email }]);

    setLoading(false);

    if (error) {
      if (error.code === "23505") {
        setMessage("Cette adresse email est déjà inscrite.");
      } else {
        setMessage("Une erreur est survenue.");
      }
      return;
    }

    setMessage("Merci pour votre inscription !");
    setEmail("");
  };

return (
  <section className="bg-white text-black font-sans border-t border-gray-100 py-16 px-6 md:px-12">
    <div className="max-w-4xl mx-auto flex items-end gap-8">

      {/* Image en bas à gauche */}
      <div className="hidden md:flex items-end">
        <Image
          src="/icons/icon5.png"
          alt="Pop corn"
          width={120}
          height={120}
          className="object-contain"
        />
      </div>

      {/* Contenu */}
      <div className="flex-1">
        <p className="text-base leading-tight mb-6 max-w-2xl">
          Recevez nos emails. Des messages, annonces, exclusivités... Et bien plus !
        </p>

        <div className="flex flex-col sm:flex-row border border-black overflow-hidden max-w-md">
          <div className="flex-1 relative">
            <label className="absolute top-1.5 left-3 text-[9px] font-bold uppercase tracking-widest">
              Email
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="votre@email.com"
              className="w-full pt-5 pb-2 px-3 outline-none text-sm"
            />
          </div>

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="bg-black text-white px-6 py-3 font-bold text-xs tracking-widest uppercase hover:bg-gray-800 transition disabled:opacity-50"
          >
            {loading ? "..." : "Sign Up"}
          </button>
        </div>

        {message && (
          <p className="mt-4 text-sm">
            {message}
          </p>
        )}
      </div>

    </div>
  </section>
); }