import Image from "next/image";

export default function Film() {
  return (
    <div className="min-h-screen text-black">

      {/* 🟠 PARTIE HAUTE (couleur) */}
      <div className="bg-gradient-to-b from-[#f79d84] to-[#fbd0c3]">

        {/* 🎬 HEADER FILM */}
        <div className="max-w-6xl mx-auto px-2 md:px-4 py-6 flex flex-col md:flex-row gap-10 items-start">

          {/* 🖼 AFFICHE */}
          <div className="md:w-1/3">
            <Image
              src="/affiche.jpg"
              alt="Affiche du film"
              width={1200}
              height={1600}
              className="rounded-xl shadow-lg w-full h-auto"
            />
          </div>

          {/* 📖 INFOS */}
          <div className="md:w-2/3 flex flex-col gap-6">

            <h1 className="text-4xl font-bold">
              Un Grand Raccourci
            </h1>

            <div className="flex flex-col lg:flex-row gap-8">

              {/* SYNOPSIS */}
              <div className="lg:w-1/2">
                <h2 className="text-2xl font-semibold mb-3">
                  Synopsis
                </h2>

                <p className="text-gray-700 leading-relaxed">
                  Quand le restaurant familial menace de fermer, deux cousins bretons
                  relâchent des rats pour s’improviser dératiseurs. Le même été, deux jeunes femmes
                  trafiquent le concours de beauté local pour promouvoir leurs bijoux.
                  Les quatre personnages vivent un été chaotique qui les réunit.
                </p>

                <div className="mt-6 space-y-2 text-gray-800">

                  <p><span className="font-semibold">Durée :</span> 1h42</p>
                  <p><span className="font-semibold">Genre :</span> Comédie dramatique</p>

                  <p className="leading-relaxed">
                    <span className="font-semibold">Acteurs :</span> Sara Montpetit, Louise Labeque, Jules Porier, François Le Bris, Olivier Rabourdin, Anja Verderosa, Sabrina Seyvecou, Éric Frey, Igor Kovalsky, Guillaume Ercker, Noémie Morel
                  </p>

                </div>
              </div>

              {/* 🎥 BANDE ANNONCE */}
              <div className="lg:w-1/2">

                <h2 className="text-2xl font-semibold mb-3">
                  Bande-annonce
                </h2>

                <div className="aspect-video w-full">
                  <iframe
                    className="w-full h-full rounded-xl shadow-lg"
                    src="https://www.youtube.com/embed/VIDEO_ID"
                    title="Bande-annonce"
                    allowFullScreen
                  />
                </div>

              </div>

            </div>
          </div>
        </div>
      </div>

      {/* ⚪ PARTIE BASSE (blanche) */}
      <div className="bg-white">

        {/* 🖼 GALERIE PHOTOS */}
        <div className="max-w-6xl mx-auto px-6 py-16">

          <h2 className="text-2xl font-semibold mb-6">
            Une comédie estivale, conviviale et pleine d'empathie...
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            <Image src="/film1.jpg" width={600} height={400} className="rounded-lg" alt="" />
            <Image src="/film2.jpg" width={600} height={400} className="rounded-lg" alt="" />
            <Image src="/film3.jpg" width={600} height={400} className="rounded-lg" alt="" />
            <Image src="/film4.jpg" width={600} height={400} className="rounded-lg" alt="" />
            <Image src="/film5.jpg" width={600} height={400} className="rounded-lg" alt="" />
            <Image src="/film6.jpg" width={600} height={400} className="rounded-lg" alt="" />

          </div>
        </div>

      </div>

    </div>
  );
}