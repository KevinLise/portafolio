export const profile = {
  name: 'Kevin Escorcia',
  fullName: 'Kevin Andrés Escorcia Salgado',
  role: 'Desarrollador Full Stack',
  location: 'Colombia',
  email: 'kescorci5@gmail.com',
  github: 'https://github.com/KevinLise',
  linkedin: 'https://www.linkedin.com/in/kevin-andres-escorcia-salgado-339233323',
}

export const navLinks = [
  { label: 'sobre-mí', href: '#sobre-mi' },
  { label: 'habilidades', href: '#habilidades' },
  { label: 'proyectos', href: '#proyectos' },
  { label: 'contacto', href: '#contacto' },
]

export const projects = [
  {
    id: 'academia-ai',
    index: '01',
    title: 'Academia AI Assistant',
    description:
      'Sistema de atención al cliente con IA: recuperación de contexto (RAG) sobre documentos y respuestas asistidas.',
    tags: ['Python', 'FastAPI', 'Qdrant', 'RAG'],
    repo: 'https://github.com/KevinLise/Version2.0',
    live: '',
    art: 'art-purple',
    glyph: 'AI',
  },
  {
    id: 'cuadre-iq',
    index: '02',
    title: 'Cuadre IQ',
    description: 'Extractor y reconciliador de facturas con OCR y un LLM local.',
    tags: ['Python', 'React', 'Ollama', 'OCR'],
    repo: 'https://github.com/KevinLise/Report_De_Recibo',
    live: '',
    art: 'art-green',
    glyph: 'IQ',
  },
  {
    id: 'gastosmart',
    index: '03',
    title: 'GastoSmart',
    description: 'Gestor de gastos personales con dashboard, gráficas y conversión de divisas.',
    tags: ['React', 'Vite', 'Chart.js'],
    repo: 'https://github.com/KevinLise/gestor-gastos',
    live: 'https://gestor-gastos-five-beta.vercel.app',
    art: 'art-blue',
    glyph: '$',
  },
  {
    id: 'stocksmart',
    index: '04',
    title: 'StockSmart',
    description: 'SPA de inventario construida sin frameworks, con Tailwind CSS.',
    tags: ['JavaScript', 'Tailwind', 'SPA'],
    repo: 'https://github.com/KevinLise/Frontend_Proyecto_integrador',
    live: '',
    art: 'art-blue',
    glyph: 'SS',
  },
]

export const skillGroups = [
  {
    title: 'Lenguajes',
    items: ['Python', 'JavaScript', 'HTML', 'CSS', 'SQL'],
  },
  {
    title: 'Frontend',
    items: ['React', 'Vue', 'Tailwind CSS', 'Vite'],
  },
  {
    title: 'Backend & datos',
    items: ['FastAPI', 'PostgreSQL', 'SQLite', 'Qdrant'],
  },
  {
    title: 'IA & automatización',
    items: ['RAG', 'Agentes IA', 'Ollama', 'OCR'],
  },
  {
    title: 'Herramientas',
    items: ['Git', 'GitHub'],
  },
]

export const about = [
  'Soy Kevin Escorcia, desarrollador full stack. Construyo aplicaciones web completas, desde la interfaz hasta la base de datos.',
  'Trabajo el frontend con React, Vue y Tailwind CSS, backends con Python y FastAPI, bases de datos como PostgreSQL, y sumo funcionalidades con IA cuando el proyecto lo necesita.',
  'Busco prácticas, proyectos freelance o un equipo donde pueda aportar de punta a punta y seguir creciendo.',
]
