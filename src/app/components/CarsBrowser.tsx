"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { Car } from "@/app/data/cars";
import { categoryTokensWithoutTransmission, parseCategoryTokens } from "@/lib/carDisplay";
import CarSpecsRow from "./CarSpecsRow";

type CarsBrowserProps = {
  cars: Car[];
};

const dayRateFormatter = new Intl.NumberFormat("en-PH", {
  style: "currency",
  currency: "PHP",
  maximumFractionDigits: 0,
});

export default function CarsBrowser({ cars }: CarsBrowserProps) {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  const categoryOptions = useMemo(() => {
    const categories = new Set<string>();
    for (const car of cars) {
      const category = categoryTokensWithoutTransmission(parseCategoryTokens(car.category))[0];
      if (category) categories.add(category);
    }
    return ["all", ...Array.from(categories).sort((a, b) => a.localeCompare(b))];
  }, [cars]);

  const filteredCars = useMemo(() => {
    const q = search.trim().toLowerCase();
    const byCategory = activeCategory === "all" ? cars : cars.filter((car) => {
      const primaryCategory =
        categoryTokensWithoutTransmission(parseCategoryTokens(car.category))[0]?.toLowerCase() ?? "";
      return primaryCategory === activeCategory.toLowerCase();
    });
    const matchingCars = q
      ? byCategory.filter((car) => {
          const categories = parseCategoryTokens(car.category).join(" ").toLowerCase();
          return `${car.name} ${car.tagline}`.toLowerCase().includes(q) || categories.includes(q);
        })
      : byCategory;

    return [...matchingCars].sort((a, b) => {
      const aPrimaryCategory =
        categoryTokensWithoutTransmission(parseCategoryTokens(a.category))[0]?.toLowerCase() ?? "";
      const bPrimaryCategory =
        categoryTokensWithoutTransmission(parseCategoryTokens(b.category))[0]?.toLowerCase() ?? "";
      const categoryCompare = aPrimaryCategory.localeCompare(bPrimaryCategory);
      if (categoryCompare !== 0) return categoryCompare;
      return a.name.localeCompare(b.name);
    });
  }, [activeCategory, cars, search]);

  return (
    <section className="fleet-shell" aria-labelledby="available-cars-header">
      <header className="fleet-header">
        <p className="fleet-kicker">Available now</p>
        <h2 id="available-cars-header">City-pop fleet selector</h2>
        <p>Flip through tuned categories, hover-reactive cards, and direct-to-book machine profiles.</p>
      </header>

      <label className="fleet-search">
        <span>Search by model or category</span>
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="SUV, Sedan, Civic..."
          aria-label="Search available cars"
        />
      </label>
      <div className="fleet-categories" role="toolbar" aria-label="Fleet categories">
        {categoryOptions.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActiveCategory(category)}
            className={`fleet-category-chip${activeCategory === category ? " fleet-category-chip-active" : ""}`}
          >
            {category === "all" ? "All builds" : category}
          </button>
        ))}
      </div>

      <div className="fleet-list">
        {filteredCars.map((car) => (
          <article
            key={car.id}
            className="fleet-item"
          >
            <Link href={`/cars/${car.id}`} className="fleet-link" aria-label={`Explore ${car.name}`}>
              <div className="fleet-image-wrap">
                <Image src={car.cardImage} alt="" width={1600} height={900} className="fleet-image" />
                <span className="fleet-explore">Explore</span>
              </div>

              <div className="fleet-copy">
                <div className="fleet-row">
                  <h3>{car.name}</h3>
                  <p>{dayRateFormatter.format(car.dayRate)}</p>
                </div>
                <CarSpecsRow category={car.category} passengerCapacity={car.passengerCapacity} />
                <p className="fleet-tagline">{car.tagline}</p>
              </div>
            </Link>
          </article>
        ))}
      </div>
      {filteredCars.length === 0 ? (
        <p className="fleet-empty-state">No match in this lane. Try another category or a broader search term.</p>
      ) : null}
    </section>
  );
}
