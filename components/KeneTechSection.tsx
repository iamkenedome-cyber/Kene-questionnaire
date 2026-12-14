import { Reveal } from "./Reveal";

export function KeneTechSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-navy p-8 text-soft sm:p-12">
          <div aria-hidden="true" className="absolute -right-20 -top-20 h-72 w-72 animate-drift rounded-full bg-brand/40 blur-3xl" />
          <div aria-hidden="true" className="absolute -bottom-24 left-10 h-64 w-64 animate-drift rounded-full bg-lavender/20 blur-3xl [animation-delay:-8s]" />
          <div className="relative max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-lavender">POWERED BY KENETECH</p>
            <h2 className="mt-4 font-heading text-3xl font-bold sm:text-4xl">Powered by KeneTech</h2>
            <p className="mt-2 font-heading text-lg text-lavender">Building ideas. Creating possibilities.</p>
            <p className="mt-6 leading-relaxed text-soft/80">
              KeneTech is a technology and creative brand driven by innovation, creativity and the vision of
              making useful digital solutions accessible to people everywhere. We build digital products and
              experiences designed to simplify everyday activities, empower learning and connect people through technology.
            </p>
            <p className="mt-4 leading-relaxed text-soft/80">
              Our vision is to create meaningful technology that makes a difference, starting from Nigeria and reaching the world.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
