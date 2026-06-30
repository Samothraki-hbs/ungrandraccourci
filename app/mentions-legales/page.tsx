import React from 'react';

export default function MentionsLegales() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16 text-zinc-300 font-sans">
      <h1 className="text-3xl font-bold text-white mb-8">Mentions Légales</h1>
      
      <section className="mb-6">
        <h2 className="text-xl font-semibold text-white mb-2">1. Éditeur du site</h2>
        <p>Le site officiel du film "UN GRAND RACCOURCI" est édité par la société de production Andromaque Films, société au capital de 45 000€, dont le siège social est situé au 38 RUE LACEPEDE 75005 PARIS.</p>
        <p>Directeur de la publication : Hector Belgodère-Soria</p>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold text-white mb-2">2. Hébergement</h2>
        <p>Ce site est hébergé par [Nom de l'hébergeur, ex: Vercel Inc.], situé à [Adresse de l'hébergeur].</p>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold text-white mb-2">3. Propriété intellectuelle</h2>
        <p>Tous les éléments du site (textes, images, vidéos, logos) sont la propriété exclusive de la production, conformément aux lois sur le droit d'auteur.</p>
      </section>
    </div>
  );
}