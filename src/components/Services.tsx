import Image from "next/image";
import { SERVICES } from "@/lib/constants";

export function Services() {
  return (
    <section id="services" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-navy-600">
            Servicii & Prețuri
          </p>
          <h2 className="mt-3 font-serif text-3xl font-bold text-navy-900 md:text-4xl">
            Îngrijire completă, prețuri transparente
          </h2>
          <p className="mt-4 text-navy-600">
            Oferim o gamă largă de servicii veterinare, adaptate nevoilor fiecărui
            pacient. Prețurile sunt orientative — consultația inițială ne ajută să
            stabilim planul de tratament potrivit.
          </p>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <article
              key={service.title}
              className="group overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-sm transition-shadow hover:shadow-lg"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 to-transparent" />
                <span className="absolute bottom-4 right-4 rounded-full bg-white px-4 py-1.5 text-sm font-bold text-navy-800">
                  {service.price}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-serif text-xl font-bold text-navy-900">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-600">
                  {service.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
