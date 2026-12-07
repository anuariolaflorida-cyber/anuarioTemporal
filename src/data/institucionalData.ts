import {
  VocaliaGrupo,
  ComunidadHermanasData,
  MesaDirectivaData,
  CoordinacionGeneralData,
  CoalteData,
} from '../types';

export const COALTE_DATA: CoalteData = {
  titulo: 'COALTE',
  subtitulo: 'Consejo de Alumnos · Ciclo 2025 – 2026',
  descripcion:
    'Representantes estudiantiles comprometidos con el liderazgo, la identidad teresiana, el deporte, la cultura, la ecología y el servicio a la comunidad escolar.',
  foto: 'https://lh3.googleusercontent.com/d/1pVGXGHEPw6E5NMf239NsLIKluHiawq1y',
  integrantes: [
    {
      nombre: 'Carlos Miguel',
      apellidos: 'Tello Duarte',
      cargo: 'Tesorero',
    },
    {
      nombre: 'Natalia',
      apellidos: 'Fabián Martínez',
      cargo: 'Vocal de Género',
    },
    {
      nombre: 'Marina',
      apellidos: 'Quiroz Zorrilla',
      cargo: 'Vocal de Cultura y Arte',
    },
    {
      nombre: 'Regina',
      apellidos: 'Arana Soriano',
      cargo: 'Vicepresidenta',
    },
    {
      nombre: 'María Fernanda',
      apellidos: 'Salcedo Sánchez',
      cargo: 'Presidenta',
    },
    {
      nombre: 'Ana Sofía',
      apellidos: 'Mercado Ocampo Almeida',
      cargo: 'Secretaria',
    },
    {
      nombre: 'Valeria Daeé',
      apellidos: 'Salas Mora',
      cargo: 'Vocal de Identidad Teresiana',
    },
    {
      nombre: 'Valeria',
      apellidos: 'Vázquez Suárez',
      cargo: 'Vocal de Deportes',
    },
    {
      nombre: 'Mateo',
      apellidos: 'Morales Nava',
      cargo: 'Vocal de Ecología',
    },
  ],
};

export const COORDINACION_GENERAL_DATA: CoordinacionGeneralData = {
  titulo: 'Coordinación General',
  subtitulo: 'Dirección y Coordinación General · Ciclo 2025 – 2026',
  foto: 'https://lh3.googleusercontent.com/d/1CQVyRzcXGvKjFKvvaJshmxDgDEBgUaME',
  integrantesTexto:
    'María Elena Villa STJ, Hermana Enlace. Norma Rincón, Administradora. Paula Sánchez, Directora General. Natalia Álvez, Coordinadora Pedagógica. Ángeles de la Fuente, Coordinadora de Proyectos.',
  integrantes: [
    {
      nombre: 'María Elena Villa STJ',
      cargo: 'Hermana Enlace',
    },
    {
      nombre: 'Norma Rincón',
      cargo: 'Administradora',
    },
    {
      nombre: 'Paula Sánchez',
      cargo: 'Directora General',
    },
    {
      nombre: 'Natalia Álvez',
      cargo: 'Coordinadora Pedagógica',
    },
    {
      nombre: 'Ángeles de la Fuente',
      cargo: 'Coordinadora de Proyectos',
    },
  ],
};

export const MESA_DIRECTIVA_DATA: MesaDirectivaData = {
  titulo: 'Mesa Directiva de la Asociación de Padres de Familia',
  subtitulo: 'Mesa Directiva · Ciclo 2025 – 2026',
  descripcion:
    'Familias comprometidas que colaboran estrechamente con la dirección y comunidad escolar para impulsar proyectos formativos, culturales y solidarios en beneficio de nuestros alumnos.',
  fotoGrupal: 'https://lh3.googleusercontent.com/d/1Rt4JR2dw51opoCFINvho9EhQZU2kzOhf',
  familias: [
    {
      id: 'mesa-presidentes',
      cargo: 'Presidentes',
      familia: 'Familia Espino López',
      padres: 'Ana Paola y Fernando',
      hijos: 'Santiago y Nicolás',
      foto: 'https://lh3.googleusercontent.com/d/1rwi5g9YAOOUjWlZlCbehNRf80FRYgyFi',
    },
    {
      id: 'mesa-vicepresidentes',
      cargo: 'Vicepresidentes',
      familia: 'Familia Álvarez López',
      padres: 'María del Pilar y David',
      hijos: 'Santiago y Diego',
      foto: 'https://lh3.googleusercontent.com/d/1ePVSDtFsVuQ0ICYH46zGywr-amhgZCUx',
    },
    {
      id: 'mesa-tesoreros',
      cargo: 'Tesoreros',
      familia: 'Familia Cid de León Sánchez',
      padres: 'Elena y Rodrigo',
      hijos: 'Fernanda y Sebastián',
      foto: 'https://lh3.googleusercontent.com/d/1ZbWESA_Di_Ym9lPAp8cSmZ8QfoDJcWlV',
    },
    {
      id: 'mesa-protesoreros',
      cargo: 'Protesoreros',
      familia: 'Familia Flores de la Cruz',
      padres: 'Liliana y Afredo',
      hijos: 'Frida y Romina',
      foto: 'https://lh3.googleusercontent.com/d/1x2Yf9B8X-Xs8vnWuGm7_IzsQ0RxuIjry',
    },
    {
      id: 'mesa-secretarios',
      cargo: 'Secretarios',
      familia: 'Familia Morales Nava',
      padres: 'Magali y Mauricio',
      hijos: 'Bruno, Baruk, Mateo y David',
      foto: 'https://lh3.googleusercontent.com/d/12kfxQktcQs4_Qa6S6Oyswf5RLNHafL2Z',
    },
    {
      id: 'mesa-comunicacion',
      cargo: 'Vocalía de Comunicación y Difusión',
      familia: 'Familia De La Garza Vélez',
      padres: 'Marisol y Ricardo',
      hijos: 'María Daniela y Luis Adrián',
      foto: 'https://lh3.googleusercontent.com/d/1oVdQjqqjAxJDFKGYA-NkyIZHmK45bmhy',
    },
    {
      id: 'mesa-formacion',
      cargo: 'Vocalía de Formación',
      familia: 'Familia Gracida Faltán',
      padres: 'Nelly y Alejandro',
      hijos: 'Natalia e Ivanna',
      foto: 'https://lh3.googleusercontent.com/d/1ly-AfwTXkLyeK5r_7_Kbgh53NjIAEX4-',
    },
  ],
};

export const VOCALIAS_PADRES_FAMILIA: VocaliaGrupo[] = [
  {
    id: 'vocalia-preescolar',
    vocalia: 'Preescolar',
    nombres:
      'Issy García, Jimena Miranda, Korina Bárcena, Brenda Mejía, Briselda Luna, Maritza Molina, Dalia Fernández, Vanessa Méndez, Annie Garcia Ravize, Victoria Vázquez, Verónica Iturriaga, Beatriz Turcios, Maribel de Amirola, Daniela Herrera.',
    foto: 'https://lh3.googleusercontent.com/d/1dbG5j2rMbyB2Wf8JwqohslcHNmkknxGi',
  },
  {
    id: 'vocalia-1-primaria',
    vocalia: '1° de primaria',
    nombres:
      'Andrea Ruiz, María Martha Garcia Alonso, María Guadalupe Caudillo, Monserrat de los Cobos, Fernanda Guzmán, Mariana Correa.',
    foto: 'https://lh3.googleusercontent.com/d/1m7iA1Y_t9hwN7OUluRgHD6_aO0Skqwr5',
  },
  {
    id: 'vocalia-2-primaria',
    vocalia: '2° de primaria',
    nombres:
      'Amalia Cruz, Arley Fonseca, Valeria Villegas, Sacnité Lulleri, Liliana Herrera, Lorena Álvarez, Mariana Valdés.',
    foto: 'https://lh3.googleusercontent.com/d/1wGX07Jo9AIJNC4OEeeAQFYVgyoLufpEa',
  },
  {
    id: 'vocalia-3-primaria',
    vocalia: '3° de primaria',
    nombres:
      'Wendy Machuca, Genni Morales, Tere Chávez, Paola Neme, Fernanda Vera.',
    foto: 'https://lh3.googleusercontent.com/d/1TjT1Eu5dH2xax3dWulr6BIXHoTSE21mW',
  },
  {
    id: 'vocalia-4-primaria',
    vocalia: '4° de primaria',
    nombres:
      'María de Lourdes Vázquez, Adriana Flores, Yarelys Castro, Liliana Hernández.',
    foto: 'https://lh3.googleusercontent.com/d/11-zk5CUDzyIUHoBCXNJqWUCp2h9aCgkj',
  },
  {
    id: 'vocalia-5-primaria',
    vocalia: '5° de primaria',
    nombres:
      'Dafneé Quiroz, Janet Diaz, Yolanda Ramírez, Claudia Vargas, Carla Obregón, Adriana Paz.',
    foto: 'https://lh3.googleusercontent.com/d/13QYODWnUpBdwlP1vzQAE9Bn1wdAQNDNx',
  },
  {
    id: 'vocalia-6-primaria',
    vocalia: '6° de primaria',
    nombres:
      'Diana Serrano, Mary A. Fuenmayor, Rosi Pascacio Ramírez, Adriana Carvajal, Ana Marisol Castro.',
    foto: 'https://lh3.googleusercontent.com/d/1Hvv2nwpBCPGHjcricIki-jmcQODZqXJo',
  },
  {
    id: 'vocalia-1-secundaria',
    vocalia: '1° de secundaria',
    nombres:
      'Paulina Ceballos, Tere Chávez, Katiana Zevallos, Irma Calvo, Vanessa Olivares, Carmen Mondragón.',
    foto: 'https://lh3.googleusercontent.com/d/1aZzHs0-8nwAGmddlZVR0Nd5Wm_dmSSWk',
  },
  {
    id: 'vocalia-2-secundaria',
    vocalia: '2° de secundaria',
    nombres:
      'Karla Guerrero, Alicia Cardona, Andrea Munsuri, Barbara Bernal, Olivia Campos, Nancy Arreguin.',
    foto: 'https://lh3.googleusercontent.com/d/1Z7ejK9rHBOVoUWXJJYBUCLNr9O4uVnI6',
  },
  {
    id: 'vocalia-3-secundaria',
    vocalia: '3° de secundaria',
    nombres:
      'Jan Mena, Nancy Parada, Ángeles Gómez, Lucia Garrido, Carmen Maldonado, Jazmín Pimentel, Paulina Peralta.',
    foto: 'https://lh3.googleusercontent.com/d/1w3r85bkXzVZ03vjgNP1dFnCWR0Ak1lII',
  },
  {
    id: 'vocalia-preparatoria',
    vocalia: 'Preparatoria',
    nombres: 'Erika Ordóñez, Jimena Sordo, Mónica Climent.',
    foto: 'https://lh3.googleusercontent.com/d/1JliAiB-W_baA-updCWPpYKByrxjJ9LJ_',
  },
  {
    id: 'vocalia-banco',
    vocalia: 'Banco',
    nombres:
      'Fabiola Cercas, Elena Sánchez, Rodrigo Cid de León, Denisse Castro, Liliana De la Cruz.',
    foto: 'https://lh3.googleusercontent.com/d/1jL2hjoUPAJVBLG7Oem1AoXWil8cUTi8s',
  },
];

export const HERMANAS_TERESIANAS_DATA: ComunidadHermanasData = {
  titulo: 'Hermanas Teresianas',
  subtitulo: 'Comunidad Religiosa · Colegio La Florida 2026',
  foto: '/assets/aistudio/comunidad_635a06b0.JPG',
  pieDeFoto:
    'De pie: Tere García, Lourdes López, Carmen Cruz, Cata Hernández, Conce Soto, Emma López, Ma. Antonia Herrera, Ana María Guerra. 2da fila: Ninfa García, Micaela Fuentes, Josefa Cortez †, María Luisa Calderón, Sylvia.  Reyes, Elvira Galicia, Sotera Garduño. 1era fila: Malena Villa, Maru Llano y Elena Morales.',
  filas: [
    {
      etiqueta: 'De pie',
      nombres:
        'Tere García, Lourdes López, Carmen Cruz, Cata Hernández, Conce Soto, Emma López, Ma. Antonia Herrera, Ana María Guerra.',
    },
    {
      etiqueta: '2da fila',
      nombres:
        'Ninfa García, Micaela Fuentes, Josefa Cortez †, María Luisa Calderón, Sylvia.  Reyes, Elvira Galicia, Sotera Garduño.',
    },
    {
      etiqueta: '1era fila',
      nombres: 'Malena Villa, Maru Llano y Elena Morales.',
    },
  ],
};
