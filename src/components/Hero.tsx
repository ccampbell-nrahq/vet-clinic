import Image from "next/image";
import { CLINIC } from "@/lib/constants";
import { AppointmentForm } from "./AppointmentForm";

export function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden bg-red-50">
      <div className="absolute inset-0">
        <Image
          src="/images/vet/werzk-luuuuuuu-tDlo2ZPlQlU-unsplash.jpg"
          alt="Veterinarian examining a pet"
          fill
          className="object-cover opacity-15"
          priority
          sizes="100vw"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-16 md:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-red-600">
              Family Veterinary Clinic
            </p>
            <h1 className="mt-3 font-serif text-4xl font-bold leading-tight text-red-900 md:text-5xl lg:text-6xl">
              Compassionate care for your beloved companions
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-red-600">
              We offer complete veterinary services — from routine check-ups to
              surgical procedures — in a warm, professional environment dedicated
              to your family.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#services"
                className="rounded-full border-2 border-red-800 px-6 py-3 text-sm font-semibold text-red-800 transition-colors hover:bg-red-800 hover:text-white"
              >
                View services
              </a>
              <a
                href={CLINIC.phoneHref}
                className="rounded-full bg-red-800 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-red-900"
              >
                Call now: 0720.123.123
              </a>
            </div>
          </div>

          <AppointmentForm />
        </div>
      </div>
    </section>
  );
}
