import HeroSectionPreview from "@/components/home/HeroSectionPreview";

export default function PreviewPage() {
  return (
    <main>
      <HeroSectionPreview />
      <section
        className="min-h-[120vh] flex items-center justify-center px-6"
        style={{ background: "#F5F0EB" }}
      >
        <p className="text-[#6D6963] text-xs sm:text-sm uppercase tracking-[0.24em] text-center">
          Scroll past the hero to reveal the navbar logo
        </p>
      </section>
    </main>
  );
}
