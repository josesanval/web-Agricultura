export interface Area {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  introduction: string;
  icon: string;
  topics: string[];
}

export const areas: Area[] = [
  {
    slug: "cultivar",
    number: "01",
    title: "Agricultura y huerto",
    shortTitle: "Cultivar",
    description: "Suelo, semillas, riego y cosechas explicados para llevarlos a la práctica.",
    introduction: "Aprende a observar tu terreno y a cultivar paso a paso, teniendo en cuenta el clima, el agua y los recursos que tienes a mano.",
    icon: "✳",
    topics: ["Huerto", "Suelo y compost", "Semillas", "Riego", "Calendario de cultivo"]
  },
  {
    slug: "animales",
    number: "02",
    title: "Animales y ganadería doméstica",
    shortTitle: "Animales",
    description: "Cuidados responsables, alimentación e instalaciones para animales de casa y finca.",
    introduction: "Información práctica para planificar el cuidado diario de gallinas y otros animales domésticos, con atención a sus necesidades y bienestar.",
    icon: "♧",
    topics: ["Gallinas", "Alimentación", "Alojamiento", "Cuidados diarios", "Bienestar animal"]
  },
  {
    slug: "autosuficiencia",
    number: "03",
    title: "Autosuficiencia y recursos",
    shortTitle: "Autosuficiencia",
    description: "Ideas para gestionar mejor el agua, la energía y los recursos disponibles.",
    introduction: "Pequeñas decisiones bien pensadas ayudan a aprovechar los recursos de casa y finca y a depender menos de soluciones externas.",
    icon: "⌂",
    topics: ["Agua", "Energía", "Aprovechamiento de recursos", "Reparaciones", "Planificación"]
  },
  {
    slug: "conservar",
    number: "04",
    title: "Conservación de alimentos",
    shortTitle: "Conservar",
    description: "Formas de guardar y aprovechar los alimentos de temporada y la cosecha.",
    introduction: "Conoce métodos de conservación y organización de la despensa para reducir desperdicios y disfrutar de los alimentos durante más tiempo.",
    icon: "◉",
    topics: ["Despensa", "Secado", "Congelación", "Envasado", "Aprovechamiento de cosechas"]
  },
  {
    slug: "vida-resiliente",
    number: "05",
    title: "Permacultura, ecología y vida resiliente",
    shortTitle: "Vida resiliente",
    description: "Diseño ecológico, preparación sensata y soluciones útiles para la vida rural.",
    introduction: "Un espacio para conectar el diseño del terreno, el cuidado del entorno y la preparación cotidiana ante imprevistos.",
    icon: "⌁",
    topics: ["Permacultura", "Biodiversidad", "Preparación", "Resiliencia", "Herramientas rurales"]
  }
];
