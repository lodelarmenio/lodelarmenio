import { icons, images } from '../assets';
import Icon from './Icon';
import './Hero.css';

const PEDIX_URL = 'https://pedix.app/lo-del-armenio';

export default function Hero() {
  return (
    <header className="hero">
      <div className="hero__inner">
        <h1 className="logo">
          <img src={images.logo} alt="Lo del Armenio – Gastronomía armenia" />
        </h1>

      </div>

        <div className="hero__mascot">
          <img src={images.mascot} alt="Mascota de Lo del Armenio: un wrap sonriente" />
        </div>

      <div className="hero__actions">
        <a
          className="cta cta--pedix"
          href={PEDIX_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Hacé tu pedido online en Pedix"
        >
          <Icon src={icons.bag} className="cta__icon" />
          <span className="cta__sep" aria-hidden="true" />
          <span className="cta__text">Pedix</span>
        </a>
      </div>
    </header>
  );
}