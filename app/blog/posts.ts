export type Block =
  | { type: "h2"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] };

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string; // formato AAAA-MM-DD
  blocks: Block[];
};

export const posts: Post[] = [
  {
    slug: "faltan-trabajadores-calificados-operador-que-se-deja-ver",
    title: "Faltan trabajadores calificados: el operador que se deja ver gana",
    description:
      "El sector reporta falta de trabajadores especializados. Qué significa para operadores de maquinaria y cómo hacer que las empresas te encuentren.",
    date: "2026-12-07",
    blocks: [
      {
        type: "p",
        text: "Según una nota de ExpoCIHAC hub (octubre de 2026), la construcción en México necesita 439 mil trabajadores especializados al año. La cifra es una estimación del sector, pero describe algo que las empresas viven todos los días: cuesta encontrar gente calificada.",
      },
      { type: "h2", text: "Tu experiencia vale, pero solo si te encuentran" },
      {
        type: "p",
        text: "Llevas años operando, conoces la máquina y sabes hacer el trabajo. Pero cuando una empresa necesita un operador, no puede revisar a todos: llama al primero que encuentra o al que ya conoce. Si nadie sabe que existes, esa experiencia no se convierte en trabajo.",
      },
      {
        type: "p",
        text: "Una máquina parada no produce, y la empresa necesita resolver rápido. Quien aparece a tiempo, con datos claros, tiene la ventaja.",
      },
      { type: "h2", text: "Tres cosas que hacen que te contacten" },
      {
        type: "ul",
        items: [
          "Que se vea qué operas. No solo operador: excavadora, montacargas, grúa o tractocamión, con los años de experiencia en cada una.",
          "Que se sepa dónde puedes trabajar. Las empresas buscan cerca de su obra o su almacén.",
          "Que puedan llamarte hoy. Un teléfono actualizado vale más que un currículum largo.",
        ],
      },
      { type: "h2", text: "No esperes a que alguien se acuerde de ti" },
      {
        type: "p",
        text: "La recomendación de un compañero sirve, pero depende de que alguien piense en ti justo cuando hay una vacante. Un perfil en línea trabaja todos los días, aunque tú estés en la obra.",
      },
      { type: "h2", text: "Y si eres empresa" },
      {
        type: "p",
        text: "Busca por tipo de maquinaria y ubicación, revisa la experiencia y habla directo con el operador. Cada intermediario suma días a una contratación que ya es difícil.",
      },
      { type: "h2", text: "Aparece donde te buscan" },
      {
        type: "p",
        text: "En OperLink los operadores crean su perfil gratis y las empresas los encuentran y los contactan directo, sin intermediarios. Tú decides a qué oportunidades responder.",
      },
      {
        type: "p",
        text: "Si eres operador, regístrate en operlink.mx. Si eres empresa, busca operadores en operlink.mx.",
      },
      {
        type: "p",
        text: "Fuente de la cifra: ExpoCIHAC hub, \"México necesita 439 mil trabajadores especializados al año\", 21 de octubre de 2026.",
      },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function formatDate(d: string) {
  return new Date(d + "T12:00:00").toLocaleDateString("es-MX", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
