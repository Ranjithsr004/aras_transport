import {
  Armchair,
  Building2,
  CalendarCheck2,
  ClipboardCheck,
  FileText,
  Home,
  PackageCheck,
  ShieldCheck,
  Truck,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import { images, type ImageAsset } from './images'

export type Service = {
  id: string
  title: string
  description: string
  icon: LucideIcon
  image: ImageAsset
  imageAlt: string
  number: string
  featured?: boolean
  imageAspect?: string
}

export const services: Service[] = [
  {
    id: 'privatumzuege',
    number: '01',
    title: 'Privatumzüge',
    description:
      'Wir begleiten Ihren Umzug in ein neues Zuhause – sorgfältig, organisiert und zuverlässig.',
    icon: Home,
    image: images.privat,
    imageAlt:
      'Umzugsteam von ARAS trägt ein Sofa aus einem Transporter zu einem Wohnhaus.',
    featured: true,
  },
  {
    id: 'firmenumzuege',
    number: '02',
    title: 'Firmenumzüge',
    description:
      'Professionelle Umzugslösungen für Büros, Unternehmen und gewerbliche Einrichtungen.',
    icon: Building2,
    image: images.firmen,
    imageAlt:
      'Transporter von ARAS für gewerbliche Umzüge vor einer Stadtkulisse.',
    imageAspect: 'aspect-[16/9]',
  },
  {
    id: 'transporte',
    number: '03',
    title: 'Transporte',
    description: 'Flexible Transportlösungen für Nah- und Ferntransporte.',
    icon: Truck,
    image: images.transporte,
    imageAlt:
      'Schwarzer Transporter von ARAS auf einer Landstraße bei Sonnenuntergang.',
    imageAspect: 'aspect-[16/9]',
  },
  {
    id: 'paketlieferung',
    number: '04',
    title: 'Paketlieferung',
    description:
      'Schnelle, sichere und zuverlässige Zustellung Ihrer Pakete.',
    icon: PackageCheck,
    image: images.paket,
    imageAlt:
      'Mitarbeiter von ARAS hält ein Paket vor einem Wohnhaus in den Händen.',
    imageAspect: 'aspect-[4/3]',
  },
  {
    id: 'moebeltransporte',
    number: '05',
    title: 'Möbeltransporte',
    description:
      'Sicherer Transport Ihrer Möbel mit professioneller Handhabung.',
    icon: Armchair,
    image: images.moebel,
    imageAlt:
      'Mitarbeiter von ARAS verladen ein sorgfältig verpacktes Sofa in einen Möbeltransporter.',
    imageAspect: 'aspect-[4/3]',
  },
  {
    id: 'moebelmontage',
    number: '06',
    title: 'Möbelmontage',
    description: 'Fachgerechte Demontage und Montage Ihrer Möbel.',
    icon: Wrench,
    image: images.montage,
    imageAlt:
      'Möbel und Einrichtung im Laderaum eines ARAS Transporters.',
    imageAspect: 'aspect-[4/3]',
  },
]

export const additionalServices = [
  {
    id: 'sicherer-transport',
    title: 'Sicherer Transport',
    description:
      'Professionelle Sicherung und sorgfältige Handhabung Ihrer Gegenstände.',
    icon: ShieldCheck,
  },
  {
    id: 'planung-durchfuehrung',
    title: 'Planung & Durchführung',
    description:
      'Von der ersten Anfrage bis zum abgeschlossenen Transport – abgestimmt auf Ihre Anforderungen.',
    icon: ClipboardCheck,
  },
]

export const serviceOptions = [
  ...services.map((service) => service.title),
  'Sicherer Transport',
  'Planung & Durchführung',
  'Sonstiges / Allgemeine Anfrage',
]

export const processSteps = [
  {
    number: '01',
    title: 'Anfrage senden',
    description: 'Teilen Sie uns Ihre Wünsche und Anforderungen mit.',
    icon: ClipboardCheck,
  },
  {
    number: '02',
    title: 'Individuelles Angebot',
    description:
      'Wir besprechen die Details und erstellen ein passendes Angebot.',
    icon: FileText,
  },
  {
    number: '03',
    title: 'Planung',
    description: 'Gemeinsam stimmen wir den Ablauf und Termin ab.',
    icon: CalendarCheck2,
  },
  {
    number: '04',
    title: 'Durchführung',
    description:
      'Wir kümmern uns um den vereinbarten Transport oder Umzug.',
    icon: Truck,
  },
]
