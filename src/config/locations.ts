import type { Location } from '../types';
import { menuGralPazPdf, menuOhiggingsPdf } from '../assets';

/**
 * SEDES. Cada objeto de esta lista genera una card con su dirección,
 * su botón de WhatsApp y su mini mapa. Para sumar una sede, copiá un bloque.
 */

export const locations: Location[] = [
  {
    id: 'gral-paz',
    label: 'Nuestra sede principal',
    street: 'Libertad 1544',
    area: 'Barrio Gral Paz',
    whatsapp: '5493513595304',
    whatsappMessage: '¡Hola! Quería hacer un pedido.',
    mapQuery: 'Libertad 1544, General Paz, Córdoba, Argentina',
    menuPdf: menuGralPazPdf,
  },
  
  {
    id: 'zona-sur',
    label: 'Sede Zona Sur',
    street: "Av. O'Higgins 5790",
    area: 'Camino a San Carlos',
    whatsapp: '5493512185800',
    mapQuery: "Av. O'Higgins 5790, X5014IIL Córdoba, Argentina",
    menuPdf: menuOhiggingsPdf,
  },
];
