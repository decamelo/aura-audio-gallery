import Image from "next/image";

const ads = [
  {
    file: "NEW_Static_01_MostPeople_White_1x1.png",
    title: "Most People Own 3 Pairs",
    angle: "Price Comparison",
    frame: "White",
    funnel: "cold",
  },
  {
    file: "NEW_Static_02_Struggle_Black_1x1.png",
    title: "Headphone Struggle",
    angle: "Problem → Solution",
    frame: "Black",
    funnel: "cold",
  },
  {
    file: "NEW_Static_03_Premium_Black_1x1.png",
    title: "Your Music. Your Style.",
    angle: "Dark Premium",
    frame: "Black",
    funnel: "warm",
  },
  {
    file: "NEW_Static_04_4Moods_White_1x1.png",
    title: "4 Colors. 4 Moods. 1 Pair.",
    angle: "Feature Grid",
    frame: "White",
    funnel: "warming",
  },
  {
    file: "04_First_Audio_Sunglasses_WHT.png",
    title: "World's First Audio Sunglasses",
    angle: "Product Intro",
    frame: "White",
    funnel: "cold",
  },
  {
    file: "13_Bluetooth_Built_In_BLK.png",
    title: "Bluetooth. Built In.",
    angle: "Feature Callout",
    frame: "Black",
    funnel: "warming",
  },
];

const funnelColors: Record<string, string> = {
  cold: "bg-blue-900/60 text-blue-300",
  warming: "bg-amber-900/60 text-amber-300",
  warm: "bg-orange-900/60 text-orange-300",
  hot: "bg-red-900/60 text-red-300",
};

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-950 text-white">
      {/* Header */}
      <header className="border-b border-neutral-800 px-6 py-5 flex items-center justify-between">
        <div>
          <span className="text-xs font-mono tracking-widest text-neutral-400 uppercase">
            Chamelo × Claude Code × kie.ai
          </span>
          <h1 className="mt-1 text-2xl font-bold tracking-tight">
            Aura Audio — AI Ad Statics
          </h1>
        </div>
        <div className="text-right">
          <p className="text-sm text-neutral-400">GPT Image 2</p>
          <p className="text-xs text-neutral-600 mt-0.5">
            {ads.length} creatives · 1080×1080
          </p>
        </div>
      </header>

      {/* Funnel legend */}
      <div className="px-6 py-3 flex gap-3 border-b border-neutral-800 flex-wrap">
        {(["cold", "warming", "warm", "hot"] as const).map((stage) => (
          <span
            key={stage}
            className={`text-xs font-medium px-2.5 py-1 rounded-full ${funnelColors[stage]}`}
          >
            {stage.charAt(0).toUpperCase() + stage.slice(1)}
          </span>
        ))}
        <span className="text-xs text-neutral-500 self-center ml-1">
          — funnel stage
        </span>
      </div>

      {/* Gallery grid */}
      <section className="p-6 grid grid-cols-2 md:grid-cols-3 gap-4">
        {ads.map((ad) => (
          <div
            key={ad.file}
            className="group rounded-xl overflow-hidden bg-neutral-900 border border-neutral-800 hover:border-neutral-600 transition-colors"
          >
            <div className="relative aspect-square w-full bg-neutral-800">
              <Image
                src={`/images/${ad.file}`}
                alt={ad.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
            </div>
            <div className="p-3 space-y-1.5">
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-semibold leading-tight">{ad.title}</p>
                <span
                  className={`shrink-0 text-xs font-medium px-2 py-0.5 rounded-full ${funnelColors[ad.funnel]}`}
                >
                  {ad.funnel}
                </span>
              </div>
              <div className="flex gap-2 flex-wrap">
                <span className="text-xs text-neutral-400 bg-neutral-800 px-2 py-0.5 rounded">
                  {ad.angle}
                </span>
                <span className="text-xs text-neutral-400 bg-neutral-800 px-2 py-0.5 rounded">
                  {ad.frame}
                </span>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Placeholder slots for remaining 14 */}
      <section className="px-6 pb-6 grid grid-cols-2 md:grid-cols-3 gap-4">
        {Array.from({ length: 14 }).map((_, i) => (
          <div
            key={i}
            className="rounded-xl aspect-square bg-neutral-900 border border-dashed border-neutral-700 flex flex-col items-center justify-center gap-2"
          >
            <span className="text-3xl text-neutral-700">+</span>
            <span className="text-xs text-neutral-600">Generating soon</span>
          </div>
        ))}
      </section>

      {/* Footer */}
      <footer className="px-6 py-8 border-t border-neutral-800 text-center text-xs text-neutral-600">
        Generated with Claude Code · kie.ai GPT Image 2 · Aura Audio by Chamelo
      </footer>
    </main>
  );
}
