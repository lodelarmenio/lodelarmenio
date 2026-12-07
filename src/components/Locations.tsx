import { locations } from '../config/locations';
import LocationCard from './LocationCard';
import './Locations.css';

interface Props {
  onOpenMenu: (file: string, title: string) => void;
}

export default function Locations({ onOpenMenu }: Props) {
  return (
    <section className="locations" aria-label="Nuestras sedes">
      {locations.map((loc, i) => (
        <LocationCard key={loc.id} location={loc} index={i} onOpenMenu={onOpenMenu} />
      ))}
    </section>
  );
}
