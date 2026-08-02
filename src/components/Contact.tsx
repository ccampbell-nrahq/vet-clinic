import { CLINIC, MAP_EMBED_URL } from "@/lib/constants";

export function Contact() {
  return (
    <section id="contact" className="bg-red-50 py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-red-600">
              Contact & Location
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold text-red-900 md:text-4xl">
              Visit us at the clinic
            </h2>
            <p className="mt-4 text-red-600">
              We&apos;re located in central Bucharest, easily accessible by public
              transport or car. We look forward to meeting you!
            </p>

            <dl className="mt-8 space-y-6">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-red-500">
                  Address
                </dt>
                <dd className="mt-1 text-red-900">{CLINIC.address}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-red-500">
                  Phone
                </dt>
                <dd className="mt-1">
                  <a
                    href={CLINIC.phoneHref}
                    className="font-semibold text-red-800 hover:text-red-600"
                  >
                    {CLINIC.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-red-500">
                  Hours
                </dt>
                <dd className="mt-1 text-red-900">{CLINIC.hours}</dd>
              </div>
            </dl>
          </div>

          <div className="overflow-hidden rounded-2xl shadow-lg ring-1 ring-red-200">
            <iframe
              title="Family Veterinary Clinic map"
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
