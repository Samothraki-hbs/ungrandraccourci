"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

/**
 * Navigation principale du site.
 *
 * Le même markup était recopié dans les sept pages ; il vit désormais ici.
 * Ajouter une rubrique se fait donc en une seule ligne dans `LINKS`, et la
 * barre reste identique d’une page à l’autre.
 *
 * `variant` :
 *   - "static" (défaut) : la barre pousse le contenu, comme sur l’accueil ;
 *   - "fixed" : barre collée en haut, translucide — utilisée par /presse, dont
 *     le contenu prévoit déjà la marge correspondante (`py-24`).
 *
 * `active` reçoit le chemin de la page courante pour la souligner.
 *
 * Sous `lg`, les sept entrées ne tiennent pas sur une ligne : elles passaient
 * à la ligne (trois rangs sur mobile, deux sur tablette), mangeaient le
 * premier écran et, en variante `fixed`, recouvraient le début du contenu.
 * Elles sont donc repliées derrière un bouton tant que la place manque.
 */

const LINKS = [
  { href: "/histoire", label: "NOTRE HISTOIRE" },
  { href: "/film", label: "LE FILM" },
  { href: "/presse", label: "PRESSE" },
  { href: "/billets", label: "SÉANCES" },
  {
    href: "/pari",
    label: "LE DÉFI DU GRAND RACCOURCI : PARIEZ SUR LES ENTRÉES DU FILM !",
    accent: true,
  },
] satisfies readonly {
  href: string;
  label: string;
  accent?: boolean;
}[];

const CONTACT = { href: "/contact", label: "NOUS REJOINDRE" } as const;

function linkClass(isActive: boolean, accent = false) {
  const base = accent ? "text-yellow-300" : "text-gray-800";
  return isActive
    ? `${base} underline decoration-2 underline-offset-4`
    : `${base} hover:text-gray-500 transition`;
}

export default function SiteNav({
  active,
  variant = "static",
}: {
  active?: string;
  variant?: "static" | "fixed";
}) {
  const [open, setOpen] = useState(false);

  const shell =
    variant === "fixed"
      ? "fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm"
      : "w-full bg-[#fcfcfc] border-b border-gray-100";

  return (
    <nav className={`${shell} py-6 px-6 md:px-12`}>
      <div className="flex items-center justify-between gap-4 lg:gap-8">
        <Link
          href="/"
          className="flex items-center gap-2 font-extrabold italic tracking-tighter text-xl uppercase leading-none hover:text-gray-500 transition"
        >
          <Image
            src="/icons/icon4.png"
            alt="Logo du film Un Grand Raccourci"
            width={60}
            height={60}
            className="object-contain"
          />
          <span>
            Un Grand <br /> Raccourci
          </span>
        </Link>

        {/* Bouton de repli — mobile uniquement */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="menu-principal"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          className="lg:hidden shrink-0 rounded-lg border border-gray-300 p-2 text-gray-800 hover:border-black transition"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 22 22"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {open ? (
              <>
                <line x1="5" y1="5" x2="17" y2="17" />
                <line x1="17" y1="5" x2="5" y2="17" />
              </>
            ) : (
              <>
                <line x1="3" y1="6" x2="19" y2="6" />
                <line x1="3" y1="11" x2="19" y2="11" />
                <line x1="3" y1="16" x2="19" y2="16" />
              </>
            )}
          </svg>
        </button>

        {/* Liens — desktop */}
        <div className="hidden lg:flex flex-1 flex-nowrap justify-end gap-4 xl:gap-8 text-xs font-bold tracking-wider uppercase whitespace-nowrap">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={active === link.href ? "page" : undefined}
              className={linkClass(active === link.href, link.accent ?? false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={CONTACT.href}
            aria-current={active === CONTACT.href ? "page" : undefined}
            className={linkClass(active === CONTACT.href)}
          >
            {CONTACT.label}
          </Link>
        </div>
      </div>

      {/* Liens — mobile, repliés */}
      {open && (
        <div
          id="menu-principal"
          className="lg:hidden mt-6 flex flex-col gap-4 text-sm font-bold tracking-wider uppercase"
        >
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              aria-current={active === link.href ? "page" : undefined}
              className={linkClass(active === link.href, link.accent ?? false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={CONTACT.href}
            onClick={() => setOpen(false)}
            aria-current={active === CONTACT.href ? "page" : undefined}
            className={linkClass(active === CONTACT.href)}
          >
            {CONTACT.label}
          </Link>
        </div>
      )}
    </nav>
  );
}
