import airPlant from '@/assets/photos/product-air-plant.webp';
import autoclave from '@/assets/photos/product-hphv-autoclave.webp';
import crashCart from '@/assets/photos/product-crash-cart.webp';
import dryingCabinet from '@/assets/photos/product-drying-cabinet.webp';
import manifold from '@/assets/photos/product-manifold.webp';
import storageRack from '@/assets/photos/product-storage-rack.webp';
import terminalUnit from '@/assets/photos/product-terminal-unit.webp';
import theatreTrolley from '@/assets/photos/product-theatre-trolley.webp';
import ultrasonicCleaner from '@/assets/photos/product-ultrasonic-cleaner.webp';
import vacuumPlant from '@/assets/photos/product-vacuum-plant.webp';
import washTable from '@/assets/photos/product-wash-table.webp';
import washerDisinfector from '@/assets/photos/product-washer-disinfector.webp';
import controlPanel from '@/assets/photos/product-control-panel.webp';
import doors from '@/assets/photos/product-doors.webp';
import otLight from '@/assets/photos/product-ot-light.webp';
import pendant from '@/assets/photos/product-pendant.webp';
import vinylFlooring from '@/assets/photos/product-vinyl-flooring.webp';
import { routes } from '@/config/navigation';
import type { ImageMetadata } from 'astro';

export interface Product {
  name: string;
  text: string;
  image: ImageMetadata;
  /** Leave out when the product has no page of its own. */
  href?: string;
}

/** The products shown with a picture. */
export const products = {
  airPlant: {
    name: 'Medical air plant',
    text: 'Supplies medical air to the pipeline',
    image: airPlant,
  },
  vacuumPlant: {
    name: 'Medical vacuum plant',
    text: 'Suction for theatres and wards',
    image: vacuumPlant,
  },
  manifold: {
    name: 'Gas manifold assemblies',
    text: 'Connect and control cylinder supply',
    image: manifold,
  },
  terminalUnit: {
    name: 'Terminal units',
    text: 'Gas outlets at the point of care',
    image: terminalUnit,
  },
  controlPanel: {
    name: 'Surgeon control panel',
    text: 'Theatre lights, air and gas alarms on one screen',
    image: controlPanel,
  },
  pendant: {
    name: 'Pendants',
    text: 'Ceiling-mounted shelves and services',
    image: pendant,
  },
  otLight: {
    name: 'OT lights',
    text: 'Ceiling-mounted lights for surgery',
    image: otLight,
  },
  doors: {
    name: 'Doors',
    text: 'Sliding and hinged doors for theatres',
    image: doors,
  },
  vinylFlooring: {
    name: 'Vinyl flooring',
    text: 'Curves up the wall, so corners are easy to clean',
    image: vinylFlooring,
  },
  autoclave: {
    name: 'HPHV autoclaves',
    text: 'Steam sterilising for wrapped packs',
    image: autoclave,
    href: routes.autoclave,
  },
  washerDisinfector: {
    name: 'Washer disinfectors',
    text: 'Clean and disinfect used instruments',
    image: washerDisinfector,
  },
  ultrasonicCleaner: {
    name: 'Ultrasonic cleaners',
    text: 'Reach joints and fine details',
    image: ultrasonicCleaner,
  },
  dryingCabinet: {
    name: 'Thermal drying cabinets',
    text: 'Dry instruments and tubing',
    image: dryingCabinet,
  },
  washTable: {
    name: 'Instrument wash tables',
    text: 'For cleaning used instruments',
    image: washTable,
  },
  theatreTrolley: {
    name: 'Theatre trolleys',
    text: 'For instruments and supplies',
    image: theatreTrolley,
  },
  crashCart: {
    name: 'Crash carts',
    text: 'Emergency supplies in one place',
    image: crashCart,
  },
  storageRack: {
    name: 'Storage racks',
    text: 'Open shelving for stores',
    image: storageRack,
  },
} satisfies Record<string, Product>;
