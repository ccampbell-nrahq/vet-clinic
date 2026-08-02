import { CLINIC, MAP_EMBED_URL } from "@/lib/constants";

export function Contact() {
  return (
    <section id="contact" className="bg-navy-50 py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-navy-600">
              Contact & Locație
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold text-navy-900 md:text-4xl">
              Vizitați-ne la clinică
            </h2>
            <p className="mt-4 text-navy-600">
              Suntem situați în centrul Bucureștiului, ușor accesibil cu transportul
              public sau cu mașina. Așteptăm cu drag să vă cunoaștem!
            </p>

            <dl className="mt-8 space-y-6">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-navy-500">
                  Adresă
                </dt>
                <dd className="mt-1 text-navy-900">{CLINIC.address}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-navy-500">
                  Telefon
                </dt>
                <dd className="mt-1">
                  <a
                    href={CLINIC.phoneHref}
                    className="font-semibold text-navy-800 hover:text-navy-600"
                  >
                    {CLINIC.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-navy-500">
                  Program
                </dt>
                <dd className="mt-1 text-navy-900">{CLINIC.hours}</dd>
              </div>
            </dl>
          </div>

          <div className="overflow-hidden rounded-2xl shadow-lg ring-1 ring-navy-200">
            <iframe
              title="Harta Clinica Veterinara Familiei"
              src={MAP_EMBED_URL}
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
