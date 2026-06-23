import { supabase } from "@/lib/supabase";

export default async function SeancesPage() {
  const { data: seances, error } = await supabase
    .from("seance") // 👈 ton nom de table
    .select("*")
    .order("date_seance", { ascending: true });

  if (error) {
    return <p>Erreur : {error.message}</p>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        Liste des séances
      </h1>

      <table className="w-full border-collapse border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">Ville</th>
            <th className="border p-2">Date</th>
            <th className="border p-2">Heure</th>
            <th className="border p-2">Cinéma</th>
            <th className="border p-2">Équipe</th>
            <th className="border p-2">Statut</th>
          </tr>
        </thead>

        <tbody>
          {seances?.map((seance) => (
            <tr key={seance.id_unique}>
              <td className="border p-2">{seance.ville}</td>
              <td className="border p-2">
                {new Date(seance.date_seance).toLocaleDateString("fr-FR")}
              </td>
              <td className="border p-2">{seance.heure_seance}</td>
              <td className="border p-2">{seance.cinema}</td>
              <td className="border p-2">{seance.equipe}</td>
              <td className="border p-2">
                {seance.complet ? (
                  <span className="text-red-600 font-semibold">
                    Complet
                  </span>
                ) : (
                  <span className="text-green-600 font-semibold">
                    Disponible
                  </span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}