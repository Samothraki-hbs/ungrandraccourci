import { supabase } from "@/lib/supabase";
import SeancesTable from "./SeancesTable";

export default async function SeancesPage() {
  const { data: seances, error } = await supabase
    .from("seance")
    .select("*")
    .order("date_seance", { ascending: true });

  if (error) {
    return <p>Erreur : {error.message}</p>;
  }

  return <SeancesTable seances={seances || []} />;
}

