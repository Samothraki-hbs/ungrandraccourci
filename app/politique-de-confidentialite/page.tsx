import React from 'react';

export default function PolitiqueConfidentialite() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16 text-zinc-300 font-sans">
      <h1 className="text-3xl font-bold text-white mb-8">Politique de Confidentialité</h1>
      
      <section className="mb-6">
        <h2 className="text-xl font-semibold text-white mb-2">1. Collecte des données</h2>
        <p>Nous ne collectons aucune donnée personnelle à votre insu sur ce site. Si un formulaire de newsletter est présent, vos données restent strictement confidentielles.</p>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold text-white mb-2">2. Cookies</h2>
        <p>Ce site peut utiliser des cookies de performance ou d'analyse (ex: Google Analytics) afin d'améliorer l'expérience utilisateur et mesurer l'audience.</p>
      </section>
    </div>
  );
}