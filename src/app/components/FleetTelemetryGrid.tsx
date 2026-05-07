"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { Car } from "@/app/data/cars";
import { categoryTokensWithoutTransmission, parseCategoryTokens } from "@/lib/carDisplay";
import VehicleCompareDrawer from "./VehicleCompareDrawer";

type FleetTelemetryGridProps = {
  cars: Car[];
};

const dayRateFormatter = new Intl.NumberFormat("en-PH", {
  style: "currency",
  currency: "PHP",
  maximumFractionDigits: 0,
});

export default function FleetTelemetryGrid({ cars }: FleetTelemetryGridProps) {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const categories = useMemo(() => {
    const unique = new Set<string>();
    for (const car of cars) {
      const category = categoryTokensWithoutTransmission(parseCategoryTokens(car.category))[0];
      if (category) unique.add(category);
    }
    return ["all", ...Array.from(unique).sort((a, b) => a.localeCompare(b))];
  }, [cars]);

  const filteredCars = useMemo(() => {
    const q = search.trim().toLowerCase();
    const byCategory =
      activeCategory === "all"
        ? cars
        : cars.filter((car) => {
            const primary = categoryTokensWithoutTransmission(parseCategoryTokens(car.category))[0]?.toLowerCase() ?? "";
            return primary === activeCategory.toLowerCase();
          });

    return byCategory.filter((car) => {
      if (!q) return true;
      const hay = `${car.name} ${car.tagline} ${car.category}`.toLowerCase();
      return hay.includes(q);
    });
  }, [activeCategory, cars, search]);

  function toggleCompare(carId: string) {
    setCompareIds((current) => {
      if (current.includes(carId)) {
        return current.filter((id) => id !== carId);
      }
      if (current.length >= 3) {
        return [...current.slice(1), carId];
      }
      return [...current, carId];
    });
  }

  return (
    <section id="fleet-grid" className="fleet-telemetry" aria-labelledby="fleet-telemetry-title">
      <header className="fleet-telemetry-header">
        <p>Fleet Matrix</p>
        <h2 id="fleet-telemetry-title">Vehicle telemetry grid</h2>
        <div className="fleet-telemetry-controls">
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search model, class, transmission..."
            aria-label="Search fleet matrix"
          />
          <button type="button" className="control-pill" onClick={() => setDrawerOpen((open) => !open)}>
            Compare ({compareIds.length})
          </button>
        </div>
        <div className="fleet-chip-row" role="toolbar" aria-label="Fleet class filters">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`control-chip${activeCategory === category ? " control-chip-active" : ""}`}
              onClick={() => setActiveCategory(category)}
            >
              {category === "all" ? "All classes" : category}
            </button>
          ))}
        </div>
      </header>

      <div className="fleet-telemetry-grid">
        {filteredCars.map((car) => (
          <article key={car.id} className="telemetry-card">
            <div className="telemetry-image-wrap">
              <Image src={car.cardImage} alt="" width={1200} height={700} className="telemetry-image" />
            </div>
            <div className="telemetry-copy">
              <p className="telemetry-title">{car.name}</p>
              <p className="telemetry-tagline">{car.tagline}</p>
              <p className="telemetry-rate">{dayRateFormatter.format(car.dayRate)} / day</p>
              <div className="telemetry-actions">
                <Link href={`/cars/${car.id}`} className="control-pill control-pill-primary">
                  Launch booking
                </Link>
                <button type="button" className="control-pill" onClick={() => toggleCompare(car.id)}>
                  {compareIds.includes(car.id) ? "Drop" : "Compare"}
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {drawerOpen ? (
        <VehicleCompareDrawer cars={cars} selectedIds={compareIds} onClose={() => setDrawerOpen(false)} onToggle={toggleCompare} />
      ) : null}
    </section>
  );
}
