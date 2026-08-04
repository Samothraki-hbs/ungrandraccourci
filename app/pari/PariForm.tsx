"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  AVATARS,
  DEFAULT_AVATAR,
  MAX_ENTREES,
  MIN_ENTREES,
  PSEUDO_MAX_LENGTH,
  QUESTIONS,
  isAvatarKey,
  validatePariInput,
  type QuestionKey,
} from "@/lib/pari-scoring";

const PSEUDO_STORAGE_KEY = "ugr:pari:pseudo";
const AVATAR_STORAGE_KEY = "ugr:pari:avatar";

type Answers = Record<QuestionKey, string>;

const EMPTY_ANSWERS: Answers = {
  halles_9h: "",
  premier_jour: "",
  premiere_semaine: "",
  total: "",
};

/**
 * Formulaire des 4 paris.
 *
 * `closed` est calculé sur le SERVEUR : changer l’horloge du navigateur ne
 * rouvre rien, et la route API revérifie la date à chaque soumission.
 */
export default function PariForm({ closed }: { closed: boolean }) {
  const router = useRouter();

  // Le champ pseudo n’est pas contrôlé : il est pré-rempli en écrivant
  // directement dans le DOM depuis l’effet. Passer par un setState ici
  // provoquerait un rendu en cascade (règle react-hooks/set-state-in-effect)
  // et, le serveur ne connaissant pas localStorage, un écart d’hydratation.
  const pseudoRef = useRef<HTMLInputElement>(null);

  // Le formulaire fait ~1 400 px de haut ; la confirmation qui le remplace
  // en fait ~200. Sans repositionnement, l’utilisateur qui vient de cliquer
  // « Déposer mon pari » se retrouve des centaines de pixels PLUS BAS que la
  // confirmation, face à un bloc sans rapport. On l’y ramène explicitement.
  const confirmationRef = useRef<HTMLDivElement>(null);

  const [answers, setAnswers] = useState<Answers>(EMPTY_ANSWERS);
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState<string | null>(null);
  const [submittedPseudo, setSubmittedPseudo] = useState("");

  // Le pseudo est mémorisé d’une visite à l’autre — pas de compte, pas de mot
  // de passe, juste un champ pré-rempli.
  useEffect(() => {
    const input = pseudoRef.current;
    if (!input || input.value !== "") return;

    const form = input.form;
    if (!form) return;

    try {
      const saved = window.localStorage.getItem(PSEUDO_STORAGE_KEY);
      if (saved) input.value = saved;

      // Même principe que le pseudo : on coche directement dans le DOM.
      // Un setState ici déclencherait un rendu en cascade (règle
      // react-hooks/set-state-in-effect) et un écart d’hydratation, le
      // serveur ne connaissant pas localStorage.
      const savedAvatar = window.localStorage.getItem(AVATAR_STORAGE_KEY);
      if (isAvatarKey(savedAvatar)) {
        const radio = form.querySelector<HTMLInputElement>(
          `input[name="avatar"][value="${savedAvatar}"]`,
        );
        if (radio) radio.checked = true;
      }
    } catch {
      // localStorage indisponible (navigation privée, cookies bloqués) :
      // le formulaire fonctionne quand même.
    }
  }, []);

  // Après l’enregistrement : on amène la confirmation à l’écran et on y place
  // le focus, pour le clavier comme pour les lecteurs d’écran.
  useEffect(() => {
    if (status !== "done") return;

    const node = confirmationRef.current;
    if (!node) return;

    // `behavior: "instant"` explicite : la feuille de style globale met
    // `scroll-behavior: smooth`, et une animation de plusieurs centaines de
    // pixels peut être interrompue (ou simplement arriver trop tard). Ici on
    // veut que la confirmation soit à l’écran immédiatement.
    node.scrollIntoView({ block: "start", behavior: "instant" });
    node.focus({ preventScroll: true });
  }, [status]);

  function updateAnswer(key: QuestionKey, value: string) {
    setAnswers((current) => ({ ...current, [key]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (closed || status === "sending") return;

    setError(null);

    const payload = {
      pseudo: pseudoRef.current?.value ?? "",
      avatar: new FormData(event.currentTarget).get("avatar"),
      ...answers,
    };

    // Contrôle immédiat côté client, pour un retour instantané.
    // La route API refait exactement la même validation, elle seule fait foi.
    const parsed = validatePariInput(payload);
    if (!parsed.ok) {
      setError(parsed.error);
      return;
    }

    setStatus("sending");

    try {
      const response = await fetch("/api/pari", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.value),
      });

      const data: { error?: string } = await response
        .json()
        .catch(() => ({}) as { error?: string });

      if (!response.ok) {
        setError(
          data.error ?? "Impossible d’enregistrer votre pari. Réessayez.",
        );
        setStatus("idle");
        return;
      }

      try {
        window.localStorage.setItem(PSEUDO_STORAGE_KEY, parsed.value.pseudo);
        window.localStorage.setItem(AVATAR_STORAGE_KEY, parsed.value.avatar);
      } catch {
        // sans conséquence
      }

      setSubmittedPseudo(parsed.value.pseudo);
      setStatus("done");
      setAnswers(EMPTY_ANSWERS);
      router.refresh(); // recharge la liste des paris de la communauté
    } catch {
      setError("La connexion a échoué. Vérifiez votre réseau et réessayez.");
      setStatus("idle");
    }
  }

  /* ---------------------------------------------------------------- */
  /* Paris clos : lecture seule                                        */
  /* ---------------------------------------------------------------- */

  if (closed) {
    return (
      <div className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8 shadow-sm">
        <h3 className="text-2xl font-extrabold uppercase tracking-tight">
          Les paris sont clos
        </h3>
        <p className="mt-4 text-gray-600 leading-relaxed">
          Le film est sorti : impossible de déposer un nouveau pronostic. Les
          résultats sont publiés au fil des chiffres du box-office, juste en
          dessous.
        </p>
      </div>
    );
  }

  /* ---------------------------------------------------------------- */
  /* Confirmation                                                      */
  /* ---------------------------------------------------------------- */

  if (status === "done") {
    return (
      <div
        ref={confirmationRef}
        tabIndex={-1}
        role="status"
        aria-live="polite"
        className="scroll-mt-8 rounded-2xl border-2 border-yellow-300 bg-white p-6 sm:p-8 shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-black"
      >
        <h3 className="text-2xl font-extrabold uppercase tracking-tight">
          Pari enregistré
        </h3>
        <p className="mt-4 text-gray-600 leading-relaxed">
          C’est noté, <strong className="text-black">{submittedPseudo}</strong>.
          Votre pronostic rejoint ceux de la communauté. Les points tomberont
          dès que les vrais chiffres seront connus.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-gray-300 px-6 py-3 text-sm font-bold uppercase tracking-wider hover:border-black hover:bg-gray-50 transition"
        >
          Parier avec un autre pseudo
        </button>
      </div>
    );
  }

  /* ---------------------------------------------------------------- */
  /* Formulaire                                                        */
  /* ---------------------------------------------------------------- */

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8 shadow-sm"
    >
      <div>
        <label
          htmlFor="pseudo"
          className="block text-xs font-bold uppercase tracking-widest text-gray-500"
        >
          Votre pseudo
        </label>
        <input
          id="pseudo"
          name="pseudo"
          type="text"
          required
          maxLength={PSEUDO_MAX_LENGTH}
          autoComplete="nickname"
          ref={pseudoRef}
          defaultValue=""
          placeholder="Comment doit-on vous appeler ?"
          className="mt-3 w-full rounded-xl border border-gray-300 px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-black"
        />
        <p className="mt-2 text-sm text-gray-500">
          Pas de compte à créer. Un seul pari par pseudo.
        </p>
      </div>

      {/* Photo de profil : un des quatre personnages du film */}
      <fieldset className="mt-8">
        <legend className="block text-xs font-bold uppercase tracking-widest text-gray-500">
          Votre personnage
        </legend>
        <p className="mt-2 text-sm text-gray-500">
          Il vous représentera au classement.
        </p>

        {/*
          Le choix n’est PAS géré par un état React : la radio est laissée au
          DOM et la sélection est peinte en CSS (`peer-checked`). Cela évite un
          setState dans l’effet de restauration — donc un rendu en cascade et
          un écart d’hydratation — exactement comme pour le champ pseudo.
        */}
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {AVATARS.map((choice) => (
            <label key={choice.key} className="cursor-pointer">
              <input
                type="radio"
                name="avatar"
                value={choice.key}
                defaultChecked={choice.key === DEFAULT_AVATAR}
                className="peer sr-only"
              />

              <span className="avatar-choice block rounded-2xl border-2 border-gray-200 p-3 text-center hover:border-gray-400 peer-checked:border-black peer-checked:bg-gray-50 peer-focus-visible:ring-2 peer-focus-visible:ring-black">
                <span className="relative mx-auto block h-16 w-16 overflow-hidden rounded-full bg-gray-100 sm:h-20 sm:w-20">
                  <Image
                    src={choice.img}
                    alt=""
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </span>

                <span className="mt-3 block text-sm font-extrabold uppercase tracking-tight">
                  {choice.personnage}
                </span>
                <span className="mt-0.5 block text-[11px] text-gray-500">
                  {choice.acteur}
                </span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-8 space-y-6">
        {QUESTIONS.map((question, index) => (
          <div
            key={question.key}
            className="rounded-2xl border border-gray-200 p-5 sm:p-6"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <label
                htmlFor={question.key}
                className="text-base sm:text-lg font-extrabold uppercase tracking-tight max-w-md"
              >
                <span className="mr-2 inline-flex rounded-full bg-yellow-300 px-2.5 py-1 text-[11px] font-black uppercase tracking-[0.28em] text-black">
                  0{index + 1}
                </span>
                {question.label}
              </label>
              <span className="shrink-0 rounded-full bg-yellow-300 px-3 py-1 text-xs font-black uppercase tracking-widest text-black">
                {question.points} pts
              </span>
            </div>

            <p className="mt-3 text-sm text-gray-600 leading-relaxed">
              {question.help}
            </p>

            <input
              id={question.key}
              name={question.key}
              type="number"
              required
              inputMode="numeric"
              step={1}
              min={MIN_ENTREES}
              max={MAX_ENTREES}
              value={answers[question.key]}
              onChange={(event) =>
                updateAnswer(question.key, event.target.value)
              }
              placeholder={question.placeholder}
              className="mt-4 w-full rounded-xl border border-gray-300 px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>
        ))}
      </div>

      {error && (
        <p
          role="alert"
          className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700"
        >
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-8 w-full sm:w-auto inline-flex items-center justify-center gap-3 rounded-full bg-black px-8 py-4 text-sm font-black uppercase tracking-widest text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {status === "sending" ? "Envoi en cours…" : "Déposer mon pari"}
        <span aria-hidden="true">→</span>
      </button>
    </form>
  );
}
