import { penthouseAmenities } from "@/data/resort";

export function AmenitiesGrid() {
  return (
    <section className="section-shell bg-stone-pale/70">
      <div className="section-inner space-y-10">
        <div className="max-w-2xl space-y-4">
          <p className="eyebrow text-moss">Amenities</p>
          <h2 className="display-title text-5xl text-text md:text-6xl">
            Penthouse comforts designed for group stays, views, and easy weekends.
          </h2>
        </div>
        <div className="grid gap-px overflow-hidden rounded-sm border border-stone-light bg-stone-light md:grid-cols-2 xl:grid-cols-3">
          {penthouseAmenities.map((amenity) => (
            <div key={amenity.title} className="bg-cream px-6 py-8">
              <h3 className="font-display text-3xl font-light text-text">
                {amenity.title}
              </h3>
              <p className="mt-3 max-w-md text-sm leading-6 text-text-muted">
                {amenity.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
