export default function Histoire() {
  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold mb-6">Histoire du film</h1>

      <h2 className="text-xl font-semibold mb-4">
        Un Grand Raccourci
      </h2>

      <img
        src="photo.png"
        alt="Affiche du film Un Grand Raccourci"
        className="w-full max-w-3xl rounded-lg mb-6"
      />

      <p className="text-lg leading-relaxed">
        Écrire l’histoire du film : le synopsis, les personnages,
        le contexte, et les moments clés de l’intrigue.
      </p>
    </main>
  );
}