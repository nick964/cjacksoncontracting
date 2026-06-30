import Image from "next/image";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Gallery, { type GalleryImage } from "./components/Gallery";
import Faq from "./components/Faq";
import ContactForm from "./components/ContactForm";
import { CheckIcon, FacebookIcon, InstagramIcon, QuoteIcon } from "./components/icons";

const UP = "/wp-content/uploads/2024/09";
const INSTAGRAM = "https://www.instagram.com/cjackson_contractors/";
const FACEBOOK = "https://www.facebook.com/C.JacksonContractors/";

const FEATURES = [
  "General Contracting",
  "Millwork",
  "Custom Cabinets",
  "Free Design Consultations and Estimates",
  "Fast Turnaround",
];

const SERVICES = [
  {
    title: "Kitchen Design, Build & Installation",
    img: `${UP}/IMG_9639.jpeg`,
    blurb:
      "Transform your kitchen into the heart of your home with custom cabinetry, modern layouts, and high-end finishes that blend beauty with functionality.",
  },
  {
    title: "Renovations",
    img: `${UP}/IMG_9001.jpeg`,
    blurb:
      "Revitalize your living space with our renovation services. We handle everything from planning to execution, ensuring a seamless and stylish transformation.",
  },
  {
    title: "Built-Ins",
    img: `${UP}/IMG_8560-scaled.jpg`,
    blurb:
      "Custom-built storage solutions designed to fit seamlessly into your space, combining function and style to maximize your home's potential.",
  },
  {
    title: "New Projects",
    img: `${UP}/cropped_1.jpg`,
    blurb:
      "Have a vision for something new? Let us turn your dreams into reality with personalized, top-quality craftsmanship on any new build or creative project.",
  },
  {
    title: "Woodwork",
    img: `${UP}/cropped_table.jpg`,
    blurb:
      "Exceptional woodworking that highlights the beauty of natural materials. From handcrafted furniture to detailed trim work, every piece is made with precision and care.",
  },
  {
    title: "Exteriors",
    img: `${UP}/cropppppped.jpg`,
    blurb:
      "Expert craftsmanship for your outdoor living spaces. From siding and decks to full exterior renovations, we bring your vision to life with quality and durability.",
  },
];

const CLAIMS = ["Project On Time", "Quick Communication", "Top Notch Designs"];

const GALLERY: GalleryImage[] = [
  "C1F97E09-AC23-48AD-8A70-CD5454A40322.jpg",
  "IMG_4654.jpeg",
  "IMG_9639.jpeg",
  "IMG_8265.jpeg",
  "IMG_8270.jpeg",
  "IMG_9643.jpeg",
  "IMG_9001.jpeg",
  "IMG_9217.jpg",
  "IMG_8922.jpg",
  "IMG_8924.jpg",
  "IMG_9179.jpg",
  "IMG_9108.jpeg",
  "IMG_9625.jpeg",
  "IMG_9118.jpeg",
  "IMG_8923.jpg",
  "IMG_9644.jpeg",
  "DDA290C8-05EE-4EA3-9EE9-1EA4BBB7ECFF.jpg",
  "IMG_9121.jpeg",
  "IMG_9102.jpeg",
  "B0CB9EA9-B904-41EE-82AB-8A5351AA6EB8.jpg",
  "EAA31BD8-970E-4E52-BDC6-BC6D0FD3562C-1.jpg",
  "IMG_9830.jpeg",
  "IMG_9153.jpeg",
  "IMG_2446.jpeg",
  "IMG_7057.jpeg",
  "IMG_8828.jpeg",
  "IMG_9647.jpeg",
  "IMG_9400.jpeg",
].map((f, i) => ({ src: `${UP}/${f}`, alt: `C. Jackson Contractors project photo ${i + 1}` }));

const PROJECTS = [
  {
    title: "Garage Addition with Car Lift",
    location: "Jenkintown, PA",
    img: `${UP}/IMG_9150.jpeg`,
  },
  {
    title: "Kitchen Renovation with Custom Cabinets",
    location: "Churchville, PA",
    img: `${UP}/IMG_9644.jpeg`,
  },
  {
    title: "Pool House Addition with Outdoor Kitchen & Cabinets",
    location: "Abington, PA",
    img: `${UP}/IMG_8263.jpeg`,
  },
];

const TESTIMONIALS = [
  {
    tag: "Custom Installation",
    name: "Francis N.",
    quote:
      "I have contracted C. Jackson Construction Inc. Numerous times over the past couple of years to preform a varied assortment of home improvement projects. To say that I was pleased with his work, professionalism, quality ect… would be an understatement. Not only is he a highly skilled finish carpenter he has a wonderful mind for design and application of your home improvement project.",
  },
  {
    tag: "Home Improvement",
    name: "Diane N.",
    quote:
      "No matter the job, Chris completes it in a timely matter and at a very reasonable price. He recently installed a chair rail in my living room and dining room areas, and it looks beautiful. I've received numerous compliments on it so far. Chris offers great, professional advice on all of my home improvement projects. I will be hiring him in the near future to build a deck and an outdoor bar in my backyard, and to install a new wooden fence along the perimeter of your yard.",
  },
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-brand/70">
      {children}
    </p>
  );
}

export default function Home() {
  return (
    <>
      <Header />

      <main className="flex-1">
        {/* 2. Hero */}
        <Hero />

        {/* 3. Experience band */}
        <section className="bg-white py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
            <div>
              <Eyebrow>Custom Experts</Eyebrow>
              <h2 className="text-3xl font-bold leading-tight text-brand sm:text-4xl">
                Over 20 years of Contracting Experience
              </h2>
              <p className="mt-5 text-lg text-ink/80">
                With two decades of hands-on experience in the contracting
                industry, C. Jackson Contractors has built a reputation for
                delivering high-quality craftsmanship and personalized service.
              </p>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {FEATURES.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                      <CheckIcon className="h-4 w-4" />
                    </span>
                    <span className="font-medium text-ink">{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="relative aspect-[3/4] overflow-hidden rounded-xl">
                <Image
                  src={`${UP}/IMG_8101.jpg`}
                  alt="Finished custom carpentry detail"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="relative mt-8 aspect-[3/4] overflow-hidden rounded-xl">
                <Image
                  src={`${UP}/IMG_8436.jpeg`}
                  alt="Custom built-in cabinetry"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 4. Quality Services */}
        <section id="services" className="bg-mist py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <Eyebrow>Build Your Dream</Eyebrow>
              <h2 className="text-3xl font-bold text-brand sm:text-4xl">
                Quality Services
              </h2>
            </div>
            <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {SERVICES.map((s) => (
                <article
                  key={s.title}
                  className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={s.img}
                      alt={s.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-xl font-semibold text-brand">
                      {s.title}
                    </h3>
                    <p className="mt-3 text-ink/80">{s.blurb}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Commitment / Why Us band */}
        <section id="why-us" className="bg-brand py-20 text-white sm:py-28">
          <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
            <Eyebrow>
              <span className="text-white/70">Your Custom Solution</span>
            </Eyebrow>
            <h2 className="text-3xl font-bold sm:text-4xl">
              Committed To Meeting Your Building Dreams
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-white/85">
              Dedicated to turning your building dreams into reality with expert
              craftsmanship and personalized service, every time.
            </p>

            <div className="mx-auto mt-12 max-w-3xl rounded-2xl bg-white/5 p-8 ring-1 ring-white/10">
              <h3 className="font-display text-2xl font-semibold">
                We Follow Best Practices
              </h3>
              <p className="mt-3 text-white/85">
                We adhere to industry best practices, ensuring top-quality
                workmanship, safety, and durability in every project we undertake.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {CLAIMS.map((c) => (
                  <div
                    key={c}
                    className="flex items-center justify-center gap-2 rounded-xl bg-white/10 px-4 py-4 text-center font-medium"
                  >
                    <CheckIcon className="h-5 w-5 shrink-0" />
                    {c}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 6. Gallery */}
        <section id="gallery" className="bg-white py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <Eyebrow>About Chris Jackson Consulting</Eyebrow>
              <h2 className="text-3xl font-bold text-brand sm:text-4xl">
                See Our Work
              </h2>
            </div>
            <div className="mt-14">
              <Gallery images={GALLERY} />
            </div>
          </div>
        </section>

        {/* 7. Latest Works */}
        <section className="bg-mist py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <Eyebrow>About Us</Eyebrow>
              <h2 className="text-3xl font-bold text-brand sm:text-4xl">
                Our Latest Works
              </h2>
            </div>
            <div className="mt-14 grid gap-7 md:grid-cols-3">
              {PROJECTS.map((p) => (
                <article
                  key={p.title}
                  className="group relative overflow-hidden rounded-2xl"
                >
                  <div className="relative aspect-[3/4]">
                    <Image
                      src={p.img}
                      alt={p.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand/90 via-brand/30 to-transparent" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                    <h3 className="font-display text-xl font-semibold">
                      {p.title}
                    </h3>
                    <p className="mt-1 text-sm uppercase tracking-wide text-white/80">
                      {p.location}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Testimonials */}
        <section id="testimonials" className="bg-white py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <Eyebrow>What Our Clients Say</Eyebrow>
              <h2 className="text-3xl font-bold text-brand sm:text-4xl">
                Testimonials
              </h2>
            </div>
            <div className="mt-14 grid gap-7 md:grid-cols-2">
              {TESTIMONIALS.map((t) => (
                <figure
                  key={t.name}
                  className="flex flex-col rounded-2xl bg-mist p-8 ring-1 ring-black/5"
                >
                  <QuoteIcon className="h-10 w-10 text-brand/30" />
                  <blockquote className="mt-4 flex-1 text-ink/80">
                    {t.quote}
                  </blockquote>
                  <figcaption className="mt-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand/60">
                      {t.tag}
                    </p>
                    <p className="mt-1 font-display text-lg font-semibold text-brand">
                      {t.name}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Contact / Request a Quote */}
        <section id="contact" className="bg-brand py-20 text-white sm:py-28">
          <div className="mx-auto grid max-w-6xl items-start gap-12 px-5 sm:px-8 lg:grid-cols-2">
            <div>
              <Eyebrow>
                <span className="text-white/70">Get In Touch</span>
              </Eyebrow>
              <h2 className="text-3xl font-bold sm:text-4xl">Request a Quote</h2>
              <p className="mt-5 max-w-md text-lg text-white/85">
                Ready to start your project? Tell us a little about what you have
                in mind and we&apos;ll get back to you with a free consultation
                and estimate.
              </p>
              <div className="mt-8 flex items-center gap-3">
                <a
                  href={INSTAGRAM}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white transition hover:bg-white hover:text-brand"
                >
                  <InstagramIcon className="h-5 w-5" />
                </a>
                <a
                  href={FACEBOOK}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white transition hover:bg-white hover:text-brand"
                >
                  <FacebookIcon className="h-5 w-5" />
                </a>
              </div>
            </div>
            <div className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10 sm:p-8">
              <ContactForm />
            </div>
          </div>
        </section>

        {/* 10. FAQ */}
        <section id="faq" className="bg-white py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <Eyebrow>Learn More From</Eyebrow>
              <h2 className="text-3xl font-bold text-brand sm:text-4xl">
                Frequently Asked Questions
              </h2>
            </div>
            <Faq />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-brand-light py-12 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-5 text-center sm:px-8">
          <Image
            src={`${UP}/CJacksonLogo.png`}
            alt="C. Jackson Contractors"
            width={200}
            height={120}
            className="h-auto w-36 object-contain"
          />
          <div className="flex items-center gap-3">
            <a
              href={INSTAGRAM}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white transition hover:bg-white hover:text-brand"
            >
              <InstagramIcon className="h-5 w-5" />
            </a>
            <a
              href={FACEBOOK}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white transition hover:bg-white hover:text-brand"
            >
              <FacebookIcon className="h-5 w-5" />
            </a>
          </div>
          <p className="text-sm text-white/80">
            Copyright © 2026 C. Jackson Contractors, Inc.
          </p>
        </div>
      </footer>
    </>
  );
}
