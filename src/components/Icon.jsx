import {
  ArrowLeft, ArrowRight, Building2, ChevronDown, Cuboid, GraduationCap, Factory, Gem, Handshake,
  Layers, Leaf, Mail, MapPin, Package, PackageOpen, Phone, Plus, Quote, ScrollText, Search, ShieldCheck,
  ShoppingBag, Star, UtensilsCrossed, Users, Link2, Boxes,
} from "lucide-react";

const icons = {
  arrowLeft: ArrowLeft, arrowRight: ArrowRight, chevron: ChevronDown, search: Search, leaf: Leaf,
  shield: ShieldCheck, layers: Layers, building: Building2, users: Users, gem: Gem, cubes: Boxes,
  handshake: Handshake, facial: PackageOpen, roll: ScrollText, pouch: Package, dining: UtensilsCrossed,
  office: Link2, hospital: Plus, retail: ShoppingBag, factory: Factory, school: GraduationCap,
  phone: Phone, mail: Mail, pin: MapPin, quote: Quote, star: Star, cuboid: Cuboid,
};

export default function Icon({ name, className = "", strokeWidth = 1.6, ...rest }) {
  const Cmp = icons[name] ?? Package;
  return <Cmp aria-hidden="true" strokeWidth={strokeWidth} className={className} {...rest} />;
}
