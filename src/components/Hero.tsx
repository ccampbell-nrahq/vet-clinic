import Image from "next/image";
import { CLINIC } from "@/lib/constants";
import { AppointmentForm } from "./AppointmentForm";

export function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden bg-navy-50">
      <div className="absolute inset-0">
        <Image
          src="/images/vet/werzk-luuuuuuu-tDlo2ZPlQlU-unsplash.jpg"
          alt="Medic veterinar examinând un animal de companie"
          fill
          className="object-cover opacity-15"
          priority
          sizes="100vw"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-16 md:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-navy-600">
              Clinica Veterinară de Familie
            </p>
            <h1 className="mt-3 font-serif text-4xl font-bold leading-tight text-navy-900 md:text-5xl lg:text-6xl">
              Îngrijire cu suflet pentru prietenii voștri necuvântători
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-navy-600">
              Oferim servicii veterinare complete — de la consultații de rutină la
              intervenții chirurgicale — într-un mediu cald, profesional și dedicat
              familiei tale.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#services"
                className="rounded-full border-2 border-navy-800 px-6 py-3 text-sm font-semibold text-navy-800 transition-colors hover:bg-navy-800 hover:text-white"
              >
                Vezi serviciile
              </a>
              <a
                href={CLINIC.phoneHref}
                className="rounded-full bg-navy-800 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-900"
              >
                Sună acum: 0720.123.123
              </a>
            </div>
          </div>

          <AppointmentForm />
        </div>
      </div>
    </section>
  );
}
