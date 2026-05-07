import BookingFlowTimeline from "./components/BookingFlowTimeline";
import ControlRoomHero from "./components/ControlRoomHero";
import FleetTelemetryGrid from "./components/FleetTelemetryGrid";
import OpsTrustModules from "./components/OpsTrustModules";
import { listCars } from "@/lib/cars";

export default async function Home() {
  const cars = await listCars();

  return (
    <div className="site-shell">
      <main className="control-room-shell">
        <ControlRoomHero fleetCount={cars.length} />
        <FleetTelemetryGrid cars={cars} />
        <div className="control-room-bottom">
          <BookingFlowTimeline />
          <OpsTrustModules />
        </div>
      </main>
      <main className="site-content" id="cars">
        <div id="available-cars-scroll-mark" />
      </main>
    </div>
  );
}
