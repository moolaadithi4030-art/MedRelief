
import {
  HeartHandshake,
  ArrowUpRight,
  ShieldCheck,
  PackageCheck,
  Activity,
  Users,
  ArrowRight,
  MapPin,
  Sparkles,
  HandHeart,
  Truck,
  Stethoscope,
  CheckCircle2,
  Menu
} from "lucide-react";

const stats = [
  { value: "2,400+", label: "Equipment donated" },
  { value: "1,850+", label: "Requests fulfilled" },
  { value: "48+", label: "Partner NGOs" },
  { value: "12+", label: "Cities connected" },
];

const steps = [
  {
    number: "01",
    icon: HandHeart,
    title: "Donate equipment",
    description:
      "Give unused medical equipment a second life by listing it on MedRelief.",
  },
  {
    number: "02",
    icon: ShieldCheck,
    title: "NGO verification",
    description:
      "Our NGO partners inspect equipment and verify its condition before listing.",
  },
  {
    number: "03",
    icon: PackageCheck,
    title: "Find a match",
    description:
      "People in need can discover available equipment and submit requests.",
  },
  {
    number: "04",
    icon: Truck,
    title: "Deliver hope",
    description:
      "NGOs coordinate logistics and help equipment reach the right people.",
  },
];

function App() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#090D18] text-[#F0F4FA]">

      {/* NAVBAR */}
      <nav className="relative z-20 border-b border-white/[0.07] bg-[#090D18]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">

          <a href="#" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#16D6C2] to-[#087D91] shadow-lg shadow-teal-500/20">
              <HeartHandshake size={25} className="text-[#07131A]" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">
                Med<span className="text-[#16D6C2]">Relief.</span>
              </h1>
              <p className="text-[9px] tracking-[0.25em] text-slate-500">
                MEDICAL EQUIPMENT EXCHANGE
              </p>
            </div>
          </a>

          <div className="hidden items-center gap-9 text-sm text-slate-400 md:flex">
            <a href="#home" className="transition hover:text-[#16D6C2]">Home</a>
            <a href="#how-it-works" className="transition hover:text-[#16D6C2]">How it works</a>
            <a href="#impact" className="transition hover:text-[#16D6C2]">Our impact</a>
            <a href="#about" className="transition hover:text-[#16D6C2]">About us</a>
          </div>

          <div className="hidden items-center gap-4 sm:flex">
            <a
              href="/login"
              className="text-sm font-medium text-slate-300 transition hover:text-white"
            >
              Sign in
            </a>

            <a
              href="/login"
              className="rounded-xl bg-[#16D6C2] px-5 py-3 text-sm font-bold text-[#07131A] transition hover:bg-[#5DEBDD] hover:shadow-lg hover:shadow-teal-500/20"
            >
              Get started <ArrowUpRight size={15} className="ml-1 inline" />
            </a>
          </div>

          <a href="/login" className="rounded-xl border border-white/10 p-2 sm:hidden">
            <Menu size={22} />
          </a>
        </div>
      </nav>

      {/* HERO */}
      <main id="home">
        <section className="relative">
          <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-teal-500/[0.09] blur-[130px]" />
          <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-violet-500/[0.12] blur-[130px]" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 lg:grid-cols-2 lg:px-10 lg:py-32">

            <div>
              <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#16D6C2]/20 bg-[#16D6C2]/[0.07] px-4 py-2 text-xs font-medium text-[#16D6C2]">
                <Sparkles size={14} />
                A smarter way to share healthcare
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#16D6C2]" />
              </div>

              <h2 className="max-w-2xl text-5xl font-bold leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
                Equipment
                <span className="block">for everyone.</span>
                <span className="block bg-gradient-to-r from-[#16D6C2] via-[#55DCCF] to-[#9B8BFF] bg-clip-text text-transparent">
                  Hope for life.
                </span>
              </h2>

              <p className="mt-8 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
                A medical equipment exchange platform connecting generous
                donors with people in need, powered by trusted NGOs.
                Because healthcare essentials should never go to waste.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="/login"
                  className="group rounded-xl bg-[#16D6C2] px-7 py-4 font-bold text-[#07131A] shadow-xl shadow-teal-500/10 transition hover:-translate-y-1 hover:bg-[#5DEBDD]"
                >
                  Donate equipment
                  <ArrowUpRight className="ml-2 inline transition group-hover:translate-x-1 group-hover:-translate-y-1" size={18} />
                </a>

                <a
                  href="#how-it-works"
                  className="rounded-xl border border-white/10 bg-white/[0.04] px-7 py-4 font-semibold text-white transition hover:border-[#16D6C2]/40 hover:bg-white/[0.08]"
                >
                  Explore platform <ArrowRight className="ml-2 inline" size={17} />
                </a>
              </div>

              <div className="mt-12 flex flex-wrap items-center gap-5">
                <div className="flex -space-x-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#090D18] bg-[#26364B]"><Users size={17}/></div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#090D18] bg-[#315D69]"><HeartHandshake size={17}/></div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#090D18] bg-[#554B7D]"><ShieldCheck size={17}/></div>
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Together, we make a difference</p>
                  <p className="mt-1 text-xs text-slate-500">Donors · NGOs · Communities</p>
                </div>
              </div>
            </div>

            {/* HERO VISUAL */}
            <div className="relative mx-auto w-full max-w-lg">
              <div className="absolute inset-0 rounded-[40px] bg-gradient-to-br from-[#16D6C2]/20 to-violet-500/20 blur-3xl" />

              <div className="relative rounded-[32px] border border-white/10 bg-gradient-to-br from-[#182438] to-[#101726] p-6 shadow-2xl shadow-black/40 sm:p-8">

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium tracking-widest text-slate-500">MEDRELIEF NETWORK</p>
                    <h3 className="mt-2 text-xl font-bold">Sharing makes healing possible.</h3>
                  </div>
                  <div className="rounded-2xl border border-[#16D6C2]/20 bg-[#16D6C2]/10 p-3">
                    <Activity size={25} className="text-[#16D6C2]"/>
                  </div>
                </div>

                <div className="relative my-10 flex h-60 items-center justify-center overflow-hidden rounded-3xl border border-white/[0.07] bg-[#090F1D]">
                  <div className="absolute h-52 w-52 rounded-full border border-[#16D6C2]/10" />
                  <div className="absolute h-40 w-40 rounded-full border border-[#16D6C2]/20" />
                  <div className="absolute h-28 w-28 rounded-full bg-[#16D6C2]/10 blur-xl" />

                  <div className="relative flex h-24 w-24 items-center justify-center rounded-[28px] border border-[#16D6C2]/30 bg-gradient-to-br from-[#16D6C2]/20 to-[#087D91]/10 shadow-[0_0_60px_rgba(22,214,194,0.18)]">
                    <Stethoscope size={47} className="text-[#16D6C2]"/>
                  </div>

                  <div className="absolute left-7 top-8 rounded-xl border border-white/10 bg-[#182438] p-3 shadow-xl">
                    <HeartHandshake size={22} className="text-[#16D6C2]"/>
                  </div>
                  <div className="absolute bottom-8 right-7 rounded-xl border border-white/10 bg-[#182438] p-3 shadow-xl">
                    <ShieldCheck size={22} className="text-violet-400"/>
                  </div>
                  <div className="absolute right-10 top-8 h-2 w-2 rounded-full bg-[#16D6C2] shadow-[0_0_15px_#16D6C2]"/>
                  <div className="absolute bottom-8 left-12 h-2 w-2 rounded-full bg-violet-400 shadow-[0_0_15px_#8B7CFF]"/>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-white/[0.07] bg-white/[0.035] p-4">
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <PackageCheck size={15} className="text-[#16D6C2]"/> Verified donations
                    </div>
                    <p className="mt-3 text-2xl font-bold">Trusted</p>
                    <p className="mt-1 text-xs text-slate-500">NGO inspected</p>
                  </div>
                  <div className="rounded-2xl border border-white/[0.07] bg-white/[0.035] p-4">
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <MapPin size={15} className="text-violet-400"/> Smart matching
                    </div>
                    <p className="mt-3 text-2xl font-bold">Connected</p>
                    <p className="mt-1 text-xs text-slate-500">Donors to recipients</p>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-5 -left-5 hidden items-center gap-3 rounded-2xl border border-white/10 bg-[#182438] p-4 shadow-2xl sm:flex">
                <div className="rounded-xl bg-[#16D6C2]/10 p-2">
                  <CheckCircle2 className="text-[#16D6C2]" size={21}/>
                </div>
                <div>
                  <p className="text-sm font-bold">Verified with care</p>
                  <p className="text-xs text-slate-500">Quality comes first</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* IMPACT */}
        <section id="impact" className="border-y border-white/[0.07] bg-[#101725]/70">
          <div className="mx-auto max-w-7xl px-6 py-14 lg:px-10">
            <div className="mb-10 text-center">
              <p className="text-xs font-bold tracking-[0.25em] text-[#16D6C2]">OUR VISION</p>
              <h3 className="mt-3 text-2xl font-bold sm:text-3xl">Every donation creates an opportunity.</h3>
            </div>

            <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-3xl font-bold tracking-tight text-[#16D6C2] sm:text-4xl">{stat.value}</p>
                  <p className="mt-2 text-sm text-slate-500">{stat.label}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 text-center text-xs text-slate-600">Illustrative figures for the design preview. Live statistics will come from the database.</p>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how-it-works" className="relative py-24">
          <div className="pointer-events-none absolute right-0 top-20 h-72 w-72 rounded-full bg-violet-500/[0.07] blur-[120px]"/>

          <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-bold tracking-[0.25em] text-[#16D6C2]">SIMPLE. TRANSPARENT. MEANINGFUL.</p>
              <h3 className="mt-5 text-3xl font-bold sm:text-5xl">How MedRelief works</h3>
              <p className="mt-5 leading-7 text-slate-400">
                From an unused piece of equipment to someone who needs it.
                Four steps bring our community together.
              </p>
            </div>

            <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step) => {
                const Icon = step.icon;
                return (
                  <div key={step.number} className="group rounded-3xl border border-white/[0.07] bg-[#111A29] p-7 transition duration-300 hover:-translate-y-2 hover:border-[#16D6C2]/30 hover:bg-[#142234]">
                    <div className="flex items-center justify-between">
                      <div className="rounded-2xl border border-[#16D6C2]/20 bg-[#16D6C2]/10 p-3 transition group-hover:bg-[#16D6C2]/20">
                        <Icon size={25} className="text-[#16D6C2]"/>
                      </div>
                      <span className="text-3xl font-bold text-white/[0.08]">{step.number}</span>
                    </div>
                    <h4 className="mt-8 text-lg font-bold">{step.title}</h4>
                    <p className="mt-3 text-sm leading-7 text-slate-400">{step.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* NGO SECTION */}
        <section id="about" className="px-6 pb-24 lg:px-10">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[32px] border border-[#16D6C2]/20 bg-gradient-to-br from-[#142C39] via-[#121D30] to-[#1B1834] p-9 sm:p-14">
            <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[#16D6C2]/10 blur-[100px]"/>
            <div className="relative grid items-center gap-10 lg:grid-cols-2">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#16D6C2]/20 bg-[#16D6C2]/10 px-4 py-2 text-xs font-semibold text-[#16D6C2]">
                  <ShieldCheck size={15}/> TRUSTED NGO NETWORK
                </div>
                <h3 className="mt-7 text-3xl font-bold leading-tight sm:text-5xl">
                  Building trust into every exchange.
                </h3>
                <p className="mt-6 max-w-xl leading-8 text-slate-400">
                  NGOs are at the heart of MedRelief. They inspect donated
                  equipment, verify its condition and coordinate its journey
                  to the people who need it.
                </p>
                <a href="/login" className="mt-8 inline-flex items-center rounded-xl bg-[#16D6C2] px-6 py-4 font-bold text-[#07131A] transition hover:bg-[#5DEBDD]">
                  Join as an NGO <ArrowUpRight className="ml-2" size={18}/>
                </a>
              </div>

              <div className="relative rounded-3xl border border-white/10 bg-[#090D18]/50 p-7 backdrop-blur-xl">
                <div className="flex items-center gap-4 border-b border-white/10 pb-6">
                  <div className="rounded-2xl bg-[#16D6C2]/10 p-4">
                    <ShieldCheck size={30} className="text-[#16D6C2]"/>
                  </div>
                  <div>
                    <p className="font-bold">Verified equipment</p>
                    <p className="mt-1 text-xs text-slate-500">A safer exchange process</p>
                  </div>
                  <CheckCircle2 className="ml-auto text-[#16D6C2]"/>
                </div>
                {[
                  "Equipment inspection",
                  "Condition assessment",
                  "Request coordination",
                  "Delivery confirmation",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 border-b border-white/[0.06] py-4 last:border-0">
                    <CheckCircle2 size={17} className="text-[#16D6C2]"/>
                    <span className="text-sm text-slate-300">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section id="get-started" className="px-6 pb-24 text-center">
          <div className="mx-auto max-w-3xl">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#16D6C2]/20 bg-[#16D6C2]/10">
              <HeartHandshake size={32} className="text-[#16D6C2]"/>
            </div>
            <h3 className="mt-7 text-3xl font-bold sm:text-5xl">Be part of something meaningful.</h3>
            <p className="mt-5 leading-7 text-slate-400">
              Your unused equipment could become someone's essential support.
              Let's make healthcare more accessible, together.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <a
                href="/login"
                className="rounded-xl bg-[#16D6C2] px-7 py-4 font-bold text-[#07131A] transition hover:bg-[#5DEBDD]"
              >
                I want to donate <ArrowUpRight className="ml-2 inline" size={17}/>
              </a>

              <a
                href="/login"
                className="rounded-xl border border-white/10 bg-white/[0.04] px-7 py-4 font-semibold transition hover:border-[#16D6C2]/40"
              >
                I need equipment <ArrowRight className="ml-2 inline" size={17}/>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-white/[0.07] bg-[#080C15]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-6 py-9 text-center sm:flex-row sm:text-left lg:px-10">
          <div className="flex items-center gap-3">
            <HeartHandshake size={25} className="text-[#16D6C2]"/>
            <span className="font-bold">Med<span className="text-[#16D6C2]">Relief.</span></span>
          </div>
          <p className="text-xs text-slate-600">Give Equipment. Share Hope. Save Lives.</p>
          <p className="text-xs text-slate-600">© 2026 MedRelief. Built for a better tomorrow.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
