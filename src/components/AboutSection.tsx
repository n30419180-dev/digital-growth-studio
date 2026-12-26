import { STUDIO_INFO } from '../data/catalogue';

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-[#E2D9C8] bg-[#F3EEE3] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.14em] text-[#845A06]">
              About Digital Growth Studio
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#032A18] lg:text-4xl">
              Practical digital work built around real businesses
            </h2>
            <div className="gold-divider-left my-6 max-w-[180px]" aria-hidden="true" />
            <p className="text-[15px] leading-relaxed text-[#2D3B33]">
              Digital Growth Studio is a founder-led digital services studio helping
              local and growing businesses strengthen their online presence. We provide
              website design and development, branding, and practical digital solutions
              focused on quality, affordability, and transparency.
            </p>
            <p className="mt-4 font-serif text-xl italic text-[#032A18]">
              “{STUDIO_INFO.promise}”
            </p>
          </div>

          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <h3 className="font-serif text-xl font-semibold text-[#032A18]">
                Businesses We Support
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#38473F]">
                {STUDIO_INFO.audiences.join('  ·  ')}
              </p>
            </div>

            <div className="mt-10 grid gap-8 border-t border-[#D8CEBB] pt-8 sm:grid-cols-3">
              {STUDIO_INFO.approach.map((item) => (
                <div key={item.step}>
                  <span className="font-serif text-2xl font-semibold tabular-nums text-[#845A06]">
                    {item.step}.
                  </span>
                  <h3 className="mt-2 font-serif text-xl font-semibold leading-snug text-[#032A18]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#38473F]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
