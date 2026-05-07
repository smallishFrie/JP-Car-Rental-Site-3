"use client";

import Link from "next/link";
import type { Car } from "@/app/data/cars";
import CarSpecsRow from "./CarSpecsRow";

const dayRateFormatter = new Intl.NumberFormat("en-PH", {
  style: "currency",
  currency: "PHP",
  maximumFractionDigits: 0,
});

type VehicleCompareDrawerProps = {
  cars: Car[];
  selectedIds: string[];
  onClose: () => void;
  onToggle: (carId: string) => void;
};

export default function VehicleCompareDrawer({ cars, selectedIds, onClose, onToggle }: VehicleCompareDrawerProps) {
  const selectedCars = cars.filter((car) => selectedIds.includes(car.id));

  return (
    <aside className="compare-drawer" aria-label="Vehicle compare drawer">
      <header className="compare-drawer-header">
        <h3>Compare Builds</h3>
        <button type="button" onClick={onClose} className="compare-close">
          Close
        </button>
      </header>
      {selectedCars.length === 0 ? (
        <p className="compare-empty">Choose 2-3 vehicles from the matrix to open side-by-side comparison.</p>
      ) : (
        <div className="compare-grid">
          {selectedCars.map((car) => (
            <article key={car.id} className="compare-card">
              <h4>{car.name}</h4>
              <p>{car.tagline}</p>
              <CarSpecsRow category={car.category} passengerCapacity={car.passengerCapacity} />
              <p className="compare-rate">{dayRateFormatter.format(car.dayRate)} / day</p>
              <div className="compare-actions">
                <Link href={`/cars/${car.id}`} className="control-pill control-pill-primary">
                  Select
                </Link>
                <button type="button" className="control-pill" onClick={() => onToggle(car.id)}>
                  Remove
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </aside>
  );
}
