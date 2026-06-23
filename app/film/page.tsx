import Image from "next/image";

export default function Film() {
  return (
    <div className="min-h-screen bg-white text-black">

      {/* 🎬 TITRE */}
      <div className="max-w-5xl mx-auto px-6 py-16 text-center">
        <h1 className="text-5xl font-bold tracking-wide">
          Un Grand Raccourci
        </h1>
      </div>

      {/* 📖 SYNOPSIS */}
      <div className="max-w-3xl mx-auto px-6 py-10">
        <h2 className="text-2xl font-semibold mb-4">Synopsis</h2>

        <p className="text-gray-700 leading-relaxed">
          (Mettre le synopsis)
        </p>
      </div>

      {/* 🎥 BANDE-ANNONCE */}
      <div className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-semibold mb-6">Bande-annonce</h2>

        <div className="aspect-video w-full">
          <iframe
            className="w-full h-full rounded-xl"
            src="https://www.youtube.com/embed/VIDEO_ID"
            title="Bande-annonce"
            allowFullScreen
          />
        </div>
      </div>

      {/* 🖼 GALERIE PHOTOS */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-semibold mb-6">Images du film</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <Image
            src="/film1.jpg"
            alt="image 1"
            width={800}
            height={500}
            className="rounded-lg object-cover"
          />

          <Image
            src="/film2.jpg"
            alt="image 2"
            width={800}
            height={500}
            className="rounded-lg object-cover"
          />

          <Image
            src="/film3.jpg"
            alt="image 3"
            width={800}
            height={500}
            className="rounded-lg object-cover"
          />

          <Image
            src="/film4.jpg"
            alt="image 4"
            width={800}
            height={500}
            className="rounded-lg object-cover"
          />

        </div>
      </div>

    </div>
  );
}