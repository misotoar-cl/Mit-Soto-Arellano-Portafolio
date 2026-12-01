import { Project, SkillGroup, ExperienceItem, TestimonialItem, ServiceChallenge, DiagnosticMethodology, ProductDiscoveryManifesto, StrategyManifesto, LeanInceptionManifesto } from '../types/portfolio';

export const PERSONAL_INFO = {
  name: 'Mitsoto Arellano',
  legalName: 'Mitchel Soto Arellano',
  title: 'Diseñadora de Servicios & Estratega de Experiencias',
  email: 'misotoar@gmail.com',
  website: 'http://Mitsotoarellano.com',
  location: 'Disponible para proyectos globales (Remoto)',
  status: 'Disponible para iniciativas de Discovery, Estrategia & Lean Inception',
  pitch: 'Diseño experiencias: la clave para transformar y digitalizar servicios o descubrir productos optimizando el beneficio para quienes lo usan y el negocio, aplicando AI First en el proceso.',
  summary: 'Diseñadora de Servicios especializada en conectar la visión de negocio con soluciones digitales centradas en las personas. Facilito procesos de Discovery exhaustivos, alineación estratégica de portafolios, facilitación de Lean Inceptions para secuenciar MVPs accionables y acompañamiento de punta a punta en el Delivery de productos, acelerando cada etapa mediante metodologías AI First.',
  stats: [
    { value: '+45', label: 'Iniciativas y Discoveries liderados' },
    { value: '3x', label: 'Velocidad de síntesis con AI First' },
    { value: '100%', label: 'Alineación de visión con backlog MVP' },
    { value: '7+', label: 'Años transformando servicios digitales' },
  ],
  socials: {
    github: 'https://github.com/mitsotoarellano',
    linkedin: 'https://linkedin.com/in/mitsotoarellano',
    website: 'http://Mitsotoarellano.com',
    email: 'mailto:misotoar@gmail.com',
  }
};

export const DIAGNOSTIC_METHODOLOGY: DiagnosticMethodology = {
  title: 'Diagnóstico de Problemáticas Complejas',
  subtitle: 'Proceso intrínsecamente colaborativo que aporta estructura frente a la incertidumbre inicial',
  fullNarrative: 'El diagnóstico de problemáticas complejas es un proceso intrínsecamente colaborativo que requiere estructura frente a la incertidumbre inicial. Mi metodología de trabajo se basa en la articulación con un Focal Point estratégico, cuya visión transversal permite el mapeo preciso de stakeholders y macro-procesos. A partir de esta alianza, lidero una investigación incremental que transita desde entrevistas en profundidad hasta el shadowing operativo. Este levantamiento de información primaria no solo permite documentar el estado actual (AS-IS), sino que es vital para validar hipótesis en terreno, identificar cuellos de botella y transformar dolores detectados en oportunidades de mejora con una base empírica sólida.',
  pillars: [
    {
      title: 'Articulación',
      summary: 'Colaboración con un referente interno para el mapeo de áreas y acceso a documentación crítica.',
      activities: [
        'Alianza con un Focal Point estratégico con visión transversal de la organización',
        'Mapeo exhaustivo de stakeholders, áreas intervinientes y patrocinadores clave',
        'Acceso y revisión de documentación de procesos, normativas y sistemas legados',
        'Establecimiento de canales de comunicación ágil y acuerdos de trabajo conjuntos'
      ],
      output: 'Mapa de Stakeholders & Matriz de Macro-procesos'
    },
    {
      title: 'Investigación Incremental',
      summary: 'Ejecución de actividades de campo (entrevistas y observación directa) para capturar la realidad operativa y refutar hipótesis.',
      activities: [
        'Entrevistas en profundidad individuales y grupales con usuarios y operadores',
        'Shadowing operativo en terreno (observación directa de la tarea real sin filtros)',
        'Captura de excepciones operativas que no figuran en los manuales formales',
        'Validación y refutación empírica de hipótesis previas con evidencia en vivo'
      ],
      output: 'Levantamiento de Información Primaria & Evidencia de Campo'
    },
    {
      title: 'Resultados de Valor',
      summary: 'Consolidación de hallazgos en un modelo AS-IS que identifica con claridad dolores, cuellos de botella y oportunidades de innovación.',
      activities: [
        'Documentación rigurosa del estado actual (Modelo AS-IS operativo y de experiencia)',
        'Identificación y jerarquización de cuellos de botella, fricciones y duplicidades',
        'Transformación de dolores detectados en oportunidades de mejora con base empírica',
        'Habilitación de bases sólidas para el paso a Lean Inception y backlog accionable'
      ],
      output: 'Modelo AS-IS Consolidado & Oportunidades Priorizadas'
    }
  ],
  asIsHighlights: [
    'Base empírica sólida con evidencia primaria',
    'Visión compartida entre negocio y operación',
    'Eliminación de puntos ciegos en la operación',
    'Transición natural a Lean Inception y solución'
  ]
};

export const PRODUCT_DISCOVERY_MANIFESTO: ProductDiscoveryManifesto = {
  title: 'El Propósito del Product Discovery',
  subtitle: 'Reducir la incertidumbre para asegurar que resolvemos el problema correcto antes de invertir un solo pixel',
  coreEssence: 'A lo largo de mi trayectoria, he observado una confusión recurrente sobre el propósito del Product Discovery. En su esencia, el Discovery busca reducir la incertidumbre: ¿qué estamos intentando descubrir? Su aplicación es versátil. Podemos identificar oportunidades de optimización en productos existentes para evitar errores del pasado, o diagnosticar ineficiencias en modelos de atención complejos. Ya sea transformando un servicio bancario o resolviendo fricciones en la postventa de una fintech, el Discovery es la herramienta infinita para garantizar que construimos soluciones que realmente resuelven problemas.',
  versatility: 'Podemos identificar oportunidades de optimización en productos existentes para evitar errores del pasado, o diagnosticar ineficiencias en modelos de atención complejos. Ya sea transformando un servicio bancario o resolviendo fricciones en la postventa de una fintech, el Discovery es la herramienta infinita para garantizar que construimos soluciones que realmente resuelven problemas.',
  definitionLaw: 'El éxito del Design Thinking no reside en la etapa de ideación, sino en la precisión de la Definición. Un problema mal acotado garantiza una solución irrelevante. No se trata de un fallo en la metodología, sino de un error de origen: partir de una hipótesis no validada nos lleva inevitablemente a diseñar para un escenario inexistente.',
  definitionQuote: 'Para "mover la aguja" de los KPIs de negocio, nuestra prioridad debe ser asegurar que estamos resolviendo el problema correcto antes de invertir un solo pixel en la solución.',
  whyItMatters: [
    {
      id: 'desperdicio',
      title: 'Mitigación de Desperdicio',
      description: 'Definir bien el problema es, ante todo, una decisión financiera. Evita que el equipo de desarrollo trabaje en funcionalidades que nadie usará.',
      highlight: 'Decisión financiera directa para proteger el runway y el esfuerzo técnico.',
      badge: 'Eficiencia de Capital'
    },
    {
      id: 'hipotesis',
      title: 'La Trampa de la Hipótesis',
      description: 'Es vital separar lo que creemos que pasa (suposición) de lo que el Discovery nos dice que pasa (evidencia empírica comprobable en terreno).',
      highlight: 'Desmontar sesgos de escritorio sustituyéndolos por datos primarios reales.',
      badge: 'Rigor Metodológico'
    },
    {
      id: 'impacto',
      title: 'Impacto en el Negocio',
      description: 'Si el problema es definido basado en una suposición, la posibilidad de un impacto NULO es extremadamente alta.',
      highlight: 'Alineación de cada funcionalidad con KPIs y OKRs verificables.',
      badge: 'Retorno Medible'
    }
  ],
  lincolnAnalogy: {
    quote: 'Si tuviera seis horas para talar un árbol, pasaría las primeras cuatro afilando el hacha.',
    author: 'Abraham Lincoln',
    reflection: 'A menudo se percibe el Discovery como un gasto elevado, pero la realidad es inversa. Siguiendo la analogía de Abraham Lincoln: "Si tuviera seis horas para talar un árbol, pasaría las primeras cuatro afilando el hacha". En diseño, el Discovery es ese afilado. Ejecutar sin una definición validada no es solo arriesgado, es ineficiente; un hacha sin filo convierte el proceso en algo eterno y costoso. Invertir en entender el problema no es un lujo, es la única forma de garantizar que la ejecución sea un golpe certero y no un esfuerzo desperdiciado.'
  },
  deliverables: [
    {
      id: 'personas',
      name: 'User Personas / Archetypes',
      role: 'Representación basada en datos reales',
      description: 'Perfiles basados en datos que representan los comportamientos, necesidades y frustraciones de tus usuarios clave.',
      strategicValue: 'Humaniza la toma de decisiones y orienta el diseño hacia patrones de uso empíricos, eliminando generalizaciones abstractas.',
      iconName: 'UserCheck',
      tag: 'Investigación Cualitativa'
    },
    {
      id: 'cjm',
      name: 'Customer Journey Map',
      role: 'Mapeo end-to-end de la experiencia',
      description: 'Un diagrama que describe el proceso que sigue el usuario actualmente para resolver su necesidad, destacando los "puntos de dolor" y oportunidades.',
      strategicValue: 'Visibiliza cuellos de botella emocionales y operativos a lo largo de las distintas etapas de contacto del servicio.',
      iconName: 'Compass',
      tag: 'Puntos de Dolor & Fricciones'
    },
    {
      id: 'blueprint',
      name: 'Service Blueprint',
      role: 'Diseño Estratégico & Procesos Internos',
      description: 'Un diagrama que muestra no solo la experiencia del usuario, sino también los procesos internos y sistemas que la soportan (Frontstage, Backstage y Soporte).',
      strategicValue: 'Especialmente útil en Diseño Estratégico para conectar la capa visible del cliente con la arquitectura tecnológica y los roles operativos.',
      iconName: 'Layers',
      tag: 'Frontstage & Backstage'
    },
    {
      id: 'mapa-empatia',
      name: 'Mapa de Empatía',
      role: 'Síntesis multidimensional de usuario',
      description: 'Una herramienta visual de diseño estratégico que se utiliza para sintetizar las observaciones de la investigación de usuarios y profundizar en la comprensión de sus necesidades, comportamientos y entorno.',
      strategicValue: 'Estructura qué dice, piensa, hace y siente el usuario, identificando discrepancias críticas entre lo que la persona afirma y lo que realmente ejecuta.',
      iconName: 'HeartHandshake',
      tag: 'Síntesis de Observaciones'
    }
  ]
};

export const STRATEGY_MANIFESTO: StrategyManifesto = {
  title: 'Estrategia de Servicio & Lean Value Tree',
  subtitle: 'El Service Designer como optimizador por esencia y la conexión del negocio con valor real medible',
  roleOfServiceDesigner: 'Para entender mi trabajo, es clave comprender el rol del Service Designer como optimizador por esencia. Nos formamos para mapear servicios y detectar oportunidades de innovación justo donde el proceso falla. Al levantar un diagnóstico "As-Is", no solo visualizamos el problema, sino que generamos las iniciativas que darán forma al portafolio de soluciones. Con este marco mental —el de encontrar el problema para diseñar la mejora— es que cobra sentido lo que vamos a explorar a continuación.',
  strategyDefinition: 'La estrategia no es un elemento aislado; es la capa subyacente que sostiene a toda organización, producto o proceso de transformación. Sin una hoja de ruta clara, alcanzar objetivos se vuelve un ejercicio errático y perdemos la capacidad de medir nuestro avance con consciencia.',
  lvtRationale: 'Para dar estructura a esta visión, he utilizado el framework Lean Value Tree (LVT). Este modelo permite desglosar la visión de negocio en metas tangibles y apuestas estratégicas, asegurando que cada acción del equipo esté directamente conectada con la generación de valor real y medible.',
  levels: [
    {
      id: 'mision',
      levelNumber: 1,
      name: 'Misión Ambiciosa',
      question: '¿Cuál es nuestro destino como organización?',
      description: 'Define el norte inspirador, la visión de largo plazo y el propósito compartido de la organización.',
      serviceDesignRole: 'Alinea los servicios para responder a la razón de ser fundamental de la marca y las personas a las que sirve.',
      examples: ['Liderar la banca digital inclusiva en Latinoamérica', 'Transformar la experiencia postventa de seguros con resolución en un clic'],
      themeColor: '#e84393'
    },
    {
      id: 'objetivos',
      levelNumber: 2,
      name: 'Objetivo Estratégico',
      question: '¿Qué necesita lograr la organización para llegar allí?',
      description: 'Grandes metas organizacionales de negocio (OKRs / KPIs) necesarias para avanzar hacia el destino.',
      serviceDesignRole: 'Traduce indicadores comerciales e institucionales en problemáticas de experiencia abordables.',
      examples: ['Reducir el churn operativo en un 25%', 'Aumentar la tasa de adopción digital al 70% en 12 meses'],
      themeColor: '#00b894'
    },
    {
      id: 'apuestas',
      levelNumber: 3,
      name: 'Apuesta Estratégica',
      question: '¿A qué estrategias estamos apostando para lograr el objetivo?',
      description: 'Hipótesis de alto impacto e iniciativas priorizadas donde la organización decide concentrar energía y recursos.',
      serviceDesignRole: 'Transforma los dolores detectados en el AS-IS en oportunidades de diseño de servicio viables y rentables.',
      examples: ['Nuevo portal de autoatención omnichannel', 'Rediseño del onboarding guiado por IA con validación biométrica'],
      themeColor: '#e17055'
    },
    {
      id: 'promesas',
      levelNumber: 4,
      name: 'Promesa de Valor',
      question: '¿Qué valor estamos ofreciendo a los clientes para ayudarnos a hacer eso?',
      description: 'La propuesta de valor diferencial que soluciona los dolores del usuario para motivar la adopción activa.',
      serviceDesignRole: 'Validada empíricamente en Customer Journeys y Service Blueprints (frontstage y backstage).',
      examples: ['Gestión de reclamos resuelta en menos de 5 minutos sin fricciones de soporte', 'Transparencia tarifaria total con preaprobación inmediata'],
      themeColor: '#636e72'
    },
    {
      id: 'pod',
      levelNumber: 5,
      name: 'POD (Célula & Inversión)',
      question: '¿Cuánto estamos invirtiendo?',
      description: 'Célula multidisciplinaria ágil con capacidad y presupuesto asignado para iterar, entregar y medir la apuesta.',
      serviceDesignRole: 'Acompañamiento en facilitación de Lean Inceptions, backlog de MVP y métricas de delivery continuo.',
      examples: ['Squad ágil de 1 Product Manager, 1 Service Designer, 4 Developers, 1 QA', 'Presupuesto trimestral para validación de MVP'],
      themeColor: '#0984e3'
    }
  ]
};

export const LEAN_INCEPTION_MANIFESTO: LeanInceptionManifesto = {
  title: 'Facilitación de Lean Inception & Alineamiento Estratégico',
  subtitle: 'Un ejercicio de confianza, convergencia entre Negocio, Tecnología y Experiencia, y gestión de la incertidumbre para definir MVPs con propósito',
  facilitationPhilosophy: 'Facilitar una Lean Inception es, ante todo, un ejercicio de confianza y delicadeza estratégica. Mi rol como facilitadora es guiar al equipo a través de un proceso donde la responsabilidad no es solo metodológica, sino humana: lograr el alineamiento real entre Negocio, Tecnología y Experiencia. Estas áreas suelen hablar lenguajes distintos, y mi objetivo es asegurar que, a pesar de sus diferencias, converjan en un acuerdo sólido que permita lanzar productos con propósito y agilidad.',
  preWorkPrinciple: {
    description: 'El éxito de una Lean Inception radica en la calidad del Pre-work. Para que el alineamiento sea real, los equipos deben participar desde la responsabilidad: Tecnología necesita una base sólida para validar la factibilidad técnica sin caer en suposiciones, mientras que Experiencia debe llegar con el conocimiento profundo de los Customer Journey Maps y las necesidades de las personas. Mi rol como facilitadora comienza antes del día uno, asegurando que cada disciplina cuente con los insumos necesarios para que su voz aporte valor real a la definición del MVP.',
    experienceQuote: 'El pre work desde el lado de experiencia podría ser un Product Discovery',
    triad: [
      {
        name: 'Negocio',
        role: 'Objetivos comerciales, ROI, visión de mercado y viabilidad económica.',
        preWorkRequirement: 'OKRs claros, definición del problema comercial, apetito de riesgo y restricciones presupuestarias.',
        pitfallToAvoid: 'Llegar con una solución cerrada prefabricada sin validar la problemática real.',
        badgeColor: '#ff9f43'
      },
      {
        name: 'Tecnología',
        role: 'Arquitectura, factibilidad técnica, integraciones, seguridad y viabilidad de desarrollo.',
        preWorkRequirement: 'Base técnica sólida para evaluar factibilidad sin sesgos ni suposiciones, dependencias y APIs.',
        pitfallToAvoid: 'Descartar ideas con "no se puede hacer" sin explorar alternativas técnicas incrementales.',
        badgeColor: '#0984e3'
      },
      {
        name: 'Experiencia (UX / Service Design)',
        role: 'Voz de las personas usuarias, arquetipos, puntos de dolor, journeys y diseño de servicio.',
        preWorkRequirement: 'Conocimiento profundo de los Customer Journey Maps y necesidades reales (fruto del Product Discovery).',
        pitfallToAvoid: 'Proponer alcances masivos sin empatía hacia la capacidad técnica o las metas del negocio.',
        badgeColor: '#00b894'
      }
    ]
  },
  frameworkFlow: [
    {
      step: '01',
      title: 'Visión de Producto Compartida',
      description: 'Definir el propósito unificado: qué estamos construyendo, para quién y qué problema resolvemos.',
      artifact: 'Lienzo de Visión & Declaración "Es / No Es / Hace / No Hace"'
    },
    {
      step: '02',
      title: 'Identificación de Personas & Jornadas',
      description: 'Mapear a los usuarios clave y los viajes (Customer Journeys) críticos que buscamos impactar con el producto.',
      artifact: 'Arquetipos de Usuario & User Journeys As-Is / To-Be'
    },
    {
      step: '03',
      title: 'Brainstorming de Funcionalidades Críticas',
      description: 'Definir y desglosar las funcionalidades esenciales que permiten al usuario completar su flujo de punta a punta.',
      artifact: 'Muro de Funcionalidades ancladas a las etapas del Journey'
    },
    {
      step: '04',
      title: 'Revisión Técnica, de Negocio y UX',
      description: 'Evaluación cruzada mediante semáforo de esfuerzo técnico, valor de negocio y nivel de confianza en el diseño.',
      artifact: 'Semáforo de Color (Esfuerzo, Negocio, UX) y Escala de Complejidad'
    },
    {
      step: '05',
      title: 'El Secuenciador de Olas de MVP',
      description: 'Ordenar lógicamente la construcción del producto, permitiendo madurar definiciones pendientes y gestionar la incertidumbre.',
      artifact: 'Secuenciador de Olas (MVP 1, MVP 2, Siguientes Releases)'
    },
    {
      step: '06',
      title: 'Canvas MVP Consolidado',
      description: 'Cristalización final de acuerdos, cronograma, hipótesis a validar y métricas de impacto real.',
      artifact: 'Canvas MVP oficial firmado por los tres pilares'
    }
  ],
  threeCoreObjectives: [
    {
      id: 'vision',
      name: 'Visión',
      badge: 'Alineamiento de Sentido',
      description: 'Unificar qué estamos construyendo y para quién.',
      tacticalAction: 'Rompe los silos organizacionales al poner a Negocio, Tech y UX a hablar un lenguaje compartido y unificado sobre el destino del producto.',
      iconName: 'Compass'
    },
    {
      id: 'priorizacion',
      name: 'Priorización',
      badge: 'Lógica Técnica & de Negocio',
      description: 'Traducir los user journeys en funcionalidades concretas y ordenarlas mediante un Secuenciador que respete la lógica técnica y de negocio.',
      tacticalAction: 'Evita debates infinitos reemplazándolos con una estructura transparente donde cada feature se posiciona según su retorno y esfuerzo.',
      iconName: 'GitBranch'
    },
    {
      id: 'visibilidad',
      name: 'Visibilidad',
      badge: 'Gestión de Incertidumbre',
      description: 'En contextos de alta incertidumbre, este método nos permite gestionar los pendientes —desde definiciones de negocio hasta prototipado— con una hoja de ruta clara. Todo esto cristaliza en un Canvas MVP, que no solo resume los acuerdos, sino que establece el cronograma y las métricas necesarias para medir el impacto real del producto.',
      tacticalAction: 'Proporciona certidumbre tangible a sponsors y desarrolladores, fijando compromisos viables con métricas comprobables.',
      iconName: 'Layers'
    }
  ],
  sequencerDeepDive: {
    title: 'El Secuenciador: Orden Lógico y Maduración Progresiva',
    description: 'Esta herramienta es vital en entornos ágiles: otorga un orden lógico a la construcción del producto, permitiendo gestionar la incertidumbre y madurar las definiciones pendientes (reglas de negocio, prototipos, etc.) de forma estructurada.',
    benefit: 'Permite que el equipo inicie el desarrollo con alta confianza en las primeras olas, mientras las definiciones complejas se van resolviendo en paralelo sin frenar la velocidad del delivery.'
  },
  mvpCanvasDeepDive: {
    title: 'El Canvas MVP: El Artefacto de Cristalización',
    description: 'El proceso cierra con el Canvas MVP, un artefacto que consolida los acuerdos, el cronograma y las métricas necesarias para medir el impacto real del producto.',
    elements: [
      'Propuesta del MVP (Visión sintética acordada)',
      'Personas impactadas (Arquetipos prioritarios)',
      'Jornadas de usuario (Customer Journeys clave)',
      'Funcionalidades seleccionadas (Secuenciador)',
      'Resultado esperado (Hipótesis de valor comercial)',
      'Métricas para validar el éxito y adopción',
      'Costo y cronograma de despliegue incremental'
    ]
  },
  methodologyAgnosticClosing: 'Si bien la Lean Inception es una herramienta de alineamiento excepcional, mi enfoque no se limita a una única metodología. El valor estratégico reside en diagnosticar el contexto y las necesidades específicas de cada producto. Solo así podemos determinar qué actividad servirá mejor al equipo para alcanzar un entendimiento común, construir un backlog robusto y definir métricas de éxito claras. Ya sea a través de una fase de experimentación profunda o de una dinámica de priorización ágil, el objetivo es siempre el mismo: reducir la incertidumbre y garantizar que cada esfuerzo esté alineado con el valor de negocio.'
};

export const SERVICE_CHALLENGES: ServiceChallenge[] = [
  {
    id: 'discovery',
    title: 'Discovery',
    tagline: 'Conectando los puntos entre el problema real y la solución estratégica',
    description: 'Antes de construir, hay que entender. Me especializo en fases de Discovery que conectan los puntos entre el problema y la solución. Genero los hallazgos necesarios para habilitar procesos de bajada a un backlog accionable ya sea a través de lean inception u otra actividad, asegurando que el producto sea la respuesta estratégica al desafío que originó la investigación.',
    quote: 'Antes de construir, hay que entender. Genero los hallazgos necesarios para habilitar un backlog accionable asegurando que el producto responda al desafío real.',
    keyActivities: [
      'Investigación cualitativa y cuantitativa con usuarios y stakeholders clave',
      'Mapeo de Customer Journey Maps (CJM) as-is y to-be con puntos de dolor identificados',
      'Diagnóstico de Service Blueprints (Frontstage, Backstage y Sistemas de Soporte)',
      'Síntesis de insights estructurados con clustering acelerado por IA',
      'Formulación de hipótesis validadas y oportunidades de alto valor'
    ],
    deliverables: [
      'Informe ejecutivo de hallazgos & oportunidades',
      'Customer Journey Maps detallados',
      'Arquetipos de usuario basados en evidencia',
      'Repositorio de hipótesis priorizadas para experimentación'
    ],
    aiFirstImpact: 'Uso de modelos de IA para análisis semántico de transcripciones de entrevistas, clustering automático de fricciones y generación asistida de escenarios hipotéticos para acelerar la síntesis en un 65%.',
    iconName: 'Compass'
  },
  {
    id: 'estrategia',
    title: 'Estrategia',
    tagline: 'Desde la visión corporativa hasta el impacto medible en el producto',
    description: 'Acompaño la definición estratégica desde la visión corporativa hasta el producto. Como Diseñadora de Servicios, aporto profundidad a las iniciativas del portafolio, facilitando su visibilidad, gestión y priorización.',
    quote: 'Acompaño la definición estratégica desde la visión corporativa hasta el producto, aportando profundidad a las iniciativas del portafolio y facilitando su visibilidad, gestión y priorización.',
    keyActivities: [
      'Alineación entre objetivos de negocio (OKRs / KPIs) y necesidades de usuarios',
      'Estructuración y visibilidad del portafolio de iniciativas digitales',
      'Modelado de impacto de servicio y viabilidad de implementación',
      'Talleres de co-creación con C-Level y líderes de negocio',
      'Definición de North Star Metric y frameworks de priorización (RICE, WSJF, Value Matrix)'
    ],
    deliverables: [
      'Roadmap estratégico de servicios y productos',
      'Matriz de priorización de portafolio con ROI esperado',
      'Service Blueprint estratégico holístico',
      'Business Model Canvas & Value Proposition Canvas validados'
    ],
    aiFirstImpact: 'Benchmarking competitivo instantáneo asistido por IA, modelado predictivo de escenarios de adopción y síntesis de reportes de mercado para sustentar decisiones estratégicas con datos robustos.',
    iconName: 'Target'
  },
  {
    id: 'lean-inception',
    title: 'Facilitación de Lean Inception',
    tagline: 'Alineación de visión, alcance y backlog priorizado de MVP en días',
    description: 'Actividad que permite la generación de la visión de producto, definir alcance, generar funcionalidades que respondan a las necesidades de los CJM de los usuarios y priorización de las mismas por valor de negocio.',
    quote: 'Generación de la visión de producto, definición de alcance, funcionalidades ancladas al CJM y priorización por valor de negocio para lanzar un MVP viable.',
    keyActivities: [
      'Facilitación intensiva de sesiones remotas o presenciales (Miro / Mural / FigJam)',
      'Definición de la visión de producto compartida entre negocio, UX y tecnología',
      'Mapeo de personas, jornadas (CJM) y definición de "Es / No Es / Hace / No Hace"',
      'Brainstorming y especificación funcional anclada a los dolores del journey',
      'Revisión técnica, de negocio y UX (semáforo de esfuerzo, valor y confianza)',
      'Secuenciador de olas de MVP y definición de releases incrementales'
    ],
    deliverables: [
      'Lienzo de Lean Inception completo consolidado',
      'Visión de Producto unificada y aceptada por el equipo',
      'Secuenciador de MVP listo para estimación y sprint planning',
      'Backlog inicial estructurado en historias de usuario épicas'
    ],
    aiFirstImpact: 'Generación asistida por IA de historias de usuario con criterios de aceptación Gherkin en tiempo real durante los talleres, eliminando cuellos de botella en la bajada técnica.',
    iconName: 'Layers'
  },
  {
    id: 'delivery',
    title: 'Delivery de Producto',
    tagline: 'De la visión estratégica al MVP funcional optimizado con datos',
    description: 'Como diseñadora dentro de un equipo acompaño la creación de productos de punta a punta. Transformo una visión estratégica en un MVP funcional, aportando a su despliegue y optimizándolo basado en datos generando la mejora continua del producto.',
    quote: 'Transformo una visión estratégica en un MVP funcional de punta a punta, aportando a su despliegue y optimizándolo basado en datos y mejora continua.',
    keyActivities: [
      'Diseño de arquitectura de información y flujos de interacción de extremo a extremo',
      'Diseño UI de alta fidelidad basado en sistemas de diseño tokenizados en Figma',
      'Handoff minucioso con equipos de desarrollo frontend/backend',
      'QA de diseño y acompañamiento durante los sprints de construcción ágil',
      'Instrumentación de analítica de producto (eventos, embudos, mapas de calor)',
      'Medición continua de satisfacción (CSAT, CES, NPS) e iteración basada en métricas'
    ],
    deliverables: [
      'Flujos de navegación y prototipos interactivos testeados',
      'Librería de componentes UI accesible y consistente',
      'Documentación de especificaciones para ingeniería (Handoff)',
      'Dashboard de métricas de uso y plan de iteraciones post-lanzamiento'
    ],
    aiFirstImpact: 'Diseño generativo para exploración rápida de variantes de pantalla, tests de accesibilidad automatizados por IA y análisis de sesiones de usuario con transcripción inteligente.',
    iconName: 'Rocket'
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'banca-digital-discovery',
    title: 'Digital Banking Onboarding & Self-Service',
    tagline: 'Discovery y rediseño de la experiencia de apertura y autoservicio para banca empresas',
    challengeType: 'discovery',
    category: 'discovery',
    year: '2025',
    role: 'Lead Service Designer & Discovery Specialist',
    duration: '3 meses',
    clientOrContext: 'Sector Financiero & Banca Corporativa',
    overview: 'Fase de Discovery profundo para identificar los cuellos de botella en el proceso de apertura de cuentas y gestión de firmas para empresas, donde el abandono alcanzaba el 64% debido a trámites fragmentados entre sucursales y canales web.',
    challenge: 'Los usuarios corporativos debían esperar hasta 18 días hábiles y coordinar firmas presenciales para obtener acceso a la banca en línea, generando frustración y una enorme carga operativa en sucursales.',
    solution: 'Lideré una investigación con 28 entrevistas a clientes y ejecutivos, mapeé el Customer Journey Map as-is y to-be, y construí un Service Blueprint que evidenció duplicidades en el backstage legal y de cumplimiento.',
    aiFirstHighlights: [
      'Clustering temático asistido por IA de más de 40 horas de entrevistas para extraer 12 patrones de fricción en tiempo récord.',
      'Generación asistida de arquetipos de roles (Tesorero, Apoderado Legal, CFO) con matrices de dolor y expectativas validadas.',
      'Modelado de flujos conversacionales con IA para asistencia guiada durante el llenado de formularios notariales.'
    ],
    architectureHighlights: [
      'Customer Journey Map integral con puntos de dolor, emociones y oportunidades por canal',
      'Service Blueprint detallado mapeando puntos de contacto, personal de contacto, procesos internos y sistemas bancarios heredados',
      'Priorización de iniciativas con matriz de Valor para el Usuario vs Esfuerzo Regulatorio',
      'Traducción directa de hallazgos a un backlog de 45 historias épicas para la siguiente Lean Inception'
    ],
    metrics: [
      { label: 'Tiempo de apertura proyectado', value: '48h (antes 18 días)' },
      { label: 'Reducción de abandono', value: '-42% en pruebas' },
      { label: 'Alineación de stakeholders', value: '100% de consenso' }
    ],
    methodologiesAndTools: ['Service Blueprint', 'CJM', 'User Research', 'Figma', 'Miro', 'AI-First Clustering', 'Métricas HEART'],
    featured: true,
    accentColor: '#06b6d4',
    previewType: 'blueprint'
  },
  {
    id: 'telemedicina-lean-inception',
    title: 'Portal Clínico & Telemedicina Interoperable',
    tagline: 'Facilitación de Lean Inception para alinear a médicos, directores y devs en un MVP de 12 semanas',
    challengeType: 'lean-inception',
    category: 'lean-inception',
    year: '2024',
    role: 'Facilitadora de Lean Inception & Product Strategist',
    duration: '4 semanas (taller + síntesis)',
    clientOrContext: 'Red Hospitalaria & Salud Digital',
    overview: 'Facilitación de Lean Inception remota para conceptualizar una nueva plataforma de telemedicina con prescripción digital y expediente clínico unificado, involucrando a 18 participantes multidisciplinarios.',
    challenge: 'Múltiples visiones contrapuestas entre el cuerpo médico (enfocado en rigor clínico), el equipo de tecnología (preocupado por la integración con sistemas legacy) y la dirección general (con plazos agresivos de lanzamiento).',
    solution: 'Estructuración y facilitación de la Lean Inception completa: visión de producto, "Es / No Es", mapeo de personas, journeys de consulta médica, lluvia de funcionalidades y secuenciador de MVP por olas de valor.',
    aiFirstHighlights: [
      'Asistente de IA para transformar los post-its de requerimientos clínicos en especificaciones técnicas preliminares durante los recesos de sesión.',
      'Simulación de journeys extremos de pacientes con discapacidad visual mediante prompts estructurados para evaluar accesibilidad en el taller.'
    ],
    architectureHighlights: [
      'Visión de producto consensuada y firmada por directores médicos y equipo tecnológico',
      'Definición del MVP centrado en la consulta síncrona segura y emisión de receta electrónica válida',
      'Secuenciador de 3 olas de entrega incremental con criterios de éxito cuantificables',
      'Backlog inicial estructurado en Jira listo para el primer sprint sin ambigüedades'
    ],
    metrics: [
      { label: 'Días de facilitación', value: '5 días intensivos' },
      { label: 'Tiempo a primer MVP', value: '12 semanas exactas' },
      { label: 'Adopción médica inicial', value: '88% de facultativos' }
    ],
    methodologiesAndTools: ['Lean Inception', 'CJM', 'Figma', 'FigJam', 'Secuenciador MVP', 'User Stories con IA'],
    featured: true,
    accentColor: '#10b981',
    previewType: 'lean-inception'
  },
  {
    id: 'retail-omnichannel-strategy',
    title: 'Estrategia de Portafolio Omnicanal Retail',
    tagline: 'Alineación de visión corporativa y priorización de iniciativas digitales para cadena de retail',
    challengeType: 'estrategia',
    category: 'estrategia',
    year: '2024',
    role: 'Diseñadora de Servicios & Estratega de Negocio',
    duration: '4 meses',
    clientOrContext: 'Gran Cadena de Retail & E-commerce',
    overview: 'Definición estratégica del ecosistema de servicios omnicanal (tienda física, app móvil, lockers de retiro y atención postventa), dando visibilidad y priorización a más de 30 iniciativas desconectadas.',
    challenge: 'Las gerencias de tiendas físicas y e-commerce operaban con objetivos rivales, provocando experiencias rotas para el cliente final (ej. productos comprados en línea no podían devolverse en tiendas).',
    solution: 'Co-creación de un Macro Service Blueprint corporativo y un modelo de gobernanza de experiencia unificado. Establecí una matriz de priorización basada en valor para el cliente, viabilidad técnica y rentabilidad.',
    aiFirstHighlights: [
      'Análisis predictivo con IA del impacto de satisfacción del cliente en la recompra recurrente a 12 meses.',
      'Síntesis ejecutiva asistida para comités directivos resumiendo escenarios de inversión y retorno de experiencia.'
    ],
    architectureHighlights: [
      'Macro Service Blueprint de la experiencia omnicanal unificada end-to-end',
      'Estrategia de portafolio con roadmap de 18 meses categorizado en horizontes de innovación',
      'Definición de KPIs compartidos entre canales físicos y digitales (NPS Relacional y Customer Effort Score)',
      'Talleres de alineación ejecutiva que desbloquearon presupuesto para 4 proyectos clave'
    ],
    metrics: [
      { label: 'Iniciativas priorizadas', value: '32 proyectos' },
      { label: 'Aumento NPS Omnicanal', value: '+24 puntos' },
      { label: 'Alineación C-Level', value: 'Acuerdo unánime' }
    ],
    methodologiesAndTools: ['Strategic Blueprinting', 'Portfolio Prioritization', 'RICE Framework', 'Miro', 'Executive Workshops'],
    featured: true,
    accentColor: '#3b82f6',
    previewType: 'strategy-matrix'
  },
  {
    id: 'b2b-saas-delivery',
    title: 'SaaS Analytics Platform Delivery',
    tagline: 'Acompañamiento de punta a punta desde el prototipo hasta el lanzamiento del MVP optimizado con datos',
    challengeType: 'delivery',
    category: 'delivery',
    year: '2023',
    role: 'Product Designer & Delivery Lead',
    duration: '6 meses',
    clientOrContext: 'B2B Software & Analítica Predictiva',
    overview: 'Acompañamiento integral dentro de un squad ágil para transformar la visión de un producto analítico complejo en un MVP funcional y usable para analistas financieros y directores de operaciones.',
    challenge: 'La herramienta técnica anterior requería semanas de capacitación y los usuarios cometían errores críticos en la configuración de alertas de inventario y flujo de caja.',
    solution: 'Diseño de flujos de interacción de punta a punta, creación de un sistema de diseño exhaustivo en Figma, handoff estrecho con ingenieros y medición continua posterior al despliegue mediante analítica de producto.',
    aiFirstHighlights: [
      'Prototipado rápido de interfaces adaptativas usando herramientas de generación de layouts asistidos por IA.',
      'Detección automática de fricciones en grabaciones de sesión mediante análisis de mapas de calor y eventos con modelos ML.'
    ],
    architectureHighlights: [
      'Sistema de diseño tokenizado con más de 60 componentes accesibles según WCAG AA',
      'Flujos de onboarding guiado interactivo que redujeron la curva de aprendizaje a cero minutos',
      'QA de diseño sistemático durante cada sprint con validación en staging',
      'Ciclos de mejora continua quincenales basados en métricas de uso y telemetría de eventos'
    ],
    metrics: [
      { label: 'Tiempo de onboarding', value: 'De 2 semanas a 15 min' },
      { label: 'System Usability Scale', value: '86 / 100 (Grado A)' },
      { label: 'Retención a 90 días', value: '91% en clientes piloto' }
    ],
    methodologiesAndTools: ['Figma Design System', 'Prototyping', 'Product Analytics', 'Agile Delivery', 'Design QA', 'WCAG AA'],
    featured: false,
    accentColor: '#8b5cf6',
    previewType: 'delivery-mvp'
  },
  {
    id: 'seguros-cjm-transformation',
    title: 'Digitalización del Journey de Siniestros',
    tagline: 'Transformación del viaje del asegurado ante emergencias mediante Discovery y Service Blueprinting',
    challengeType: 'discovery',
    category: 'discovery',
    year: '2023',
    role: 'Service Designer',
    duration: '3.5 meses',
    clientOrContext: 'Compañía Multinacional de Seguros',
    overview: 'Investigación en profundidad para transformar el momento de mayor angustia del cliente: la denuncia y seguimiento de siniestros vehiculares y de hogar.',
    challenge: 'Los asegurados reportaban falta de certidumbre sobre el estado de su caso, teniendo que llamar reiteradas veces al call center con tiempos de espera superiores a 25 minutos.',
    solution: 'Mapeo detallado del Customer Journey emocional, identificación de los "momentos de la verdad" y diseño de un nuevo servicio digital con seguimiento en vivo tipo tracking de encomienda.',
    aiFirstHighlights: [
      'Análisis de sentimiento con NLP sobre más de 5,000 registros de comentarios de clientes insatisfechos.',
      'Generación asistida de copys empáticos y microinteracciones de contención emocional en la app.'
    ],
    architectureHighlights: [
      'CJM emocional con curvas de ansiedad y puntos de contacto críticos',
      'Service Blueprint de coordinación entre asegurado, ajustador de siniestros, taller mecánico y grúa',
      'Especificación de notificaciones proactivas automatizadas por WhatsApp y SMS',
      'Backlog validado para el equipo de desarrollo de la app de autoatención'
    ],
    metrics: [
      { label: 'Reducción de llamadas', value: '-58% al call center' },
      { label: 'Satisfacción en siniestro', value: '4.7 / 5.0' },
      { label: 'Tiempo de asignación grúa', value: '18 min promedio' }
    ],
    methodologiesAndTools: ['Emotional CJM', 'Sentiment Analysis', 'Service Blueprinting', 'Qualitative Research', 'Miro'],
    featured: false,
    accentColor: '#f59e0b',
    previewType: 'cjm'
  },
  {
    id: 'govtech-lean-inception-ciudadana',
    title: 'Portal de Trámites Ciudadanos Inteligentes',
    tagline: 'Lean Inception para digitalizar y simplificar licencias municipales con enfoque ciudadano',
    challengeType: 'lean-inception',
    category: 'lean-inception',
    year: '2022',
    role: 'Lead Facilitator & UX Strategist',
    duration: '2 meses',
    clientOrContext: 'Sector Público & GovTech',
    overview: 'Facilitación de Lean Inception con funcionarios municipales, ingenieros de sistemas y representantes vecinales para digitalizar trámites que antes requerían 4 visitas presenciales.',
    challenge: 'Resistencia al cambio institucional y dispersión de requisitos en leyes municipales no homologadas.',
    solution: 'Taller participativo de 1 semana donde se co-diseñó la ventanilla única digital y se priorizó el MVP para las 3 licencias con mayor demanda ciudadana.',
    aiFirstHighlights: [
      'Validación de legibilidad y claridad de lenguaje ciudadano con herramientas de IA lingüística.',
      'Estructuración automatizada de tablas de compatibilidad legal municipal.'
    ],
    architectureHighlights: [
      'Lienzo de Lean Inception adaptado para instituciones públicas y cumplimiento normativo',
      'Secuenciador de MVP enfocado en emisión digital de licencias de funcionamiento de bajo riesgo',
      'Flujo de experiencia accesible para ciudadanos con baja alfabetización digital',
      'Criterios de éxito y métricas de adopción adoptados por la alcaldía'
    ],
    metrics: [
      { label: 'Trámites presenciales', value: '-80% de afluencia' },
      { label: 'Tiempo de emisión', value: '24h (antes 3 semanas)' },
      { label: 'Aceptación ciudadana', value: '94% positiva' }
    ],
    methodologiesAndTools: ['Lean Inception', 'Service Design', 'GovTech UX', 'Accesibilidad', 'Mural'],
    featured: false,
    accentColor: '#ec4899',
    previewType: 'ai-discovery'
  }
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'service-design',
    title: 'Diseño de Servicios & Blueprints',
    description: 'Conexión holística entre lo que vive el usuario (frontstage) y los procesos, personas y sistemas que lo hacen posible (backstage).',
    skills: [
      {
        name: 'Service Blueprinting',
        level: 'Experta',
        years: 7,
        highlight: 'Mapeo integral de puntos de contacto, acciones del usuario, líneas de visibilidad, procesos internos y herramientas de soporte.',
        keywords: ['Frontstage', 'Backstage', 'Line of Visibility', 'Support Processes']
      },
      {
        name: 'Customer Journey Mapping (CJM)',
        level: 'Experta',
        years: 7,
        highlight: 'Diseño de jornadas de usuario as-is y to-be, curvas emocionales, momentos de la verdad y puntos críticos de fricción.',
        keywords: ['Empathy Maps', 'Touchpoint Mapping', 'Pain Points', 'Emotional Curves']
      },
      {
        name: 'Ecosistemas de Servicio',
        level: 'Dominio Avanzado',
        years: 6,
        highlight: 'Comprensión sistémica de relaciones multiactor, canales físicos, digitales y humanos interconectados.',
        keywords: ['Systemic Thinking', 'Service Ecology', 'Omnichannel', 'Stakeholder Maps']
      },
      {
        name: 'Digitalización & Transformación de Servicios',
        level: 'Experta',
        years: 7,
        highlight: 'Rediseño de trámites y procesos legacy para transformarlos en experiencias digitales ágiles y fluidas.',
        keywords: ['Business Process Reengineering', 'Self-Service', 'Friction Reduction']
      }
    ]
  },
  {
    id: 'discovery-research',
    title: 'Discovery & Research de Usuarios',
    description: 'Investigación cualitativa y cuantitativa para desentrañar la causa raíz de los problemas antes de escribir una sola línea de código.',
    skills: [
      {
        name: 'User Research & Entrevistas en Profundidad',
        level: 'Experta',
        years: 7,
        highlight: 'Diseño de guías semiestructuradas, entrevistas contextuales, shadowings y pruebas de concepto generativas.',
        keywords: ['Qualitative Research', 'Shadowing', 'In-depth Interviews', 'Affinity Mapping']
      },
      {
        name: 'Síntesis de Hallazgos & Insights',
        level: 'Experta',
        years: 7,
        highlight: 'Traducción de datos crudos en hallazgos accionables, formulación de How Might We (HMW) y oportunidades de negocio.',
        keywords: ['Insight Formulation', 'HMW Statements', 'Synthesis Frameworks', 'Archetypes']
      },
      {
        name: 'Tests de Usabilidad & Validación Temprana',
        level: 'Dominio Avanzado',
        years: 6,
        highlight: 'Pruebas moderadas y no moderadas, medición de efectividad, eficiencia y satisfacción del usuario (SUS / SEQ).',
        keywords: ['Usability Testing', 'Think-Aloud', 'SUS Scoring', 'Concept Testing']
      },
      {
        name: 'Arquetipos de Comportamiento & Personas',
        level: 'Experta',
        years: 6,
        highlight: 'Modelado de perfiles basados en motivaciones reales, metas y comportamientos, alejados de sesgos sociodemográficos.',
        keywords: ['Behavioral Archetypes', 'User Personas', 'Jobs To Be Done (JTBD)']
      }
    ]
  },
  {
    id: 'lean-inception',
    title: 'Facilitación de Lean Inception',
    description: 'Metodología colaborativa para alinear a stakeholders de negocio, producto y tecnología en un MVP viable y priorizado.',
    skills: [
      {
        name: 'Visión de Producto & Alcance Compartido',
        level: 'Experta',
        years: 6,
        highlight: 'Facilitación de actividades "Es / No Es / Hace / No Hace", lienzo de visión y objetivos estratégicos unificados.',
        keywords: ['Product Vision', 'Scope Definition', 'Shared Understanding', 'Consensus']
      },
      {
        name: 'Mapeo de Funcionalidades ancladas a CJM',
        level: 'Experta',
        years: 6,
        highlight: 'Asegurar que cada feature responda directamente a una necesidad o dolor identificado en el journey del usuario.',
        keywords: ['Journey-Feature Mapping', 'Value Proposition', 'User Story Mapping']
      },
      {
        name: 'Semáforo de Esfuerzo, Valor & Incertidumbre',
        level: 'Experta',
        years: 6,
        highlight: 'Evaluación técnica y de negocio conjunta (Valor de Negocio, Experiencia UX y Esfuerzo de Ingeniería).',
        keywords: ['Estimation Triad', 'Uncertainty Matrix', 'Feasibility Assessment']
      },
      {
        name: 'Secuenciador de MVP & Backlog Accionable',
        level: 'Experta',
        years: 6,
        highlight: 'Estructuración de olas de entrega incremental (Waves de MVP) listas para refinamiento técnico y sprints.',
        keywords: ['MVP Sequencer', 'Epic Breakdown', 'Release Planning', 'Agile Backlog']
      }
    ]
  },
  {
    id: 'ai-first',
    title: 'AI First en el Proceso de Diseño',
    description: 'Aceleración e hiper-personalización del diseño de experiencias mediante herramientas y flujos de inteligencia artificial generativa.',
    skills: [
      {
        name: 'Síntesis de Research Acelerada con IA',
        level: 'Experta',
        years: 3,
        highlight: 'Transcripción, categorización temática semántica y extracción de citas clave sobre decenas de horas de entrevistas.',
        keywords: ['Semantic Clustering', 'NLP Insight Mining', 'Transcription Pipelines', 'Pattern Detection']
      },
      {
        name: 'Generación Asistida de User Stories & Criterios',
        level: 'Dominio Avanzado',
        years: 3,
        highlight: 'Bajada acelerada de post-its y hallazgos a historias de usuario en formato BDD/Gherkin listas para Jira.',
        keywords: ['Prompt Engineering for UX', 'Gherkin Syntax', 'Acceptance Criteria Gen']
      },
      {
        name: 'Diseño de Servicios Potenciados por IA (AI-UX)',
        level: 'Dominio Avanzado',
        years: 3,
        highlight: 'Diseño de experiencias para agentes conversacionales, copilotos internos y flujos donde la IA es un actor del servicio.',
        keywords: ['Agentic Workflows', 'Conversational UX', 'Human-in-the-Loop', 'AI Transparency']
      },
      {
        name: 'Exploración Generativa & Prototipado Rápido',
        level: 'Dominio Avanzado',
        years: 3,
        highlight: 'Uso de IA generativa para explorar variantes de copy, flujos alternativos de caso de uso y pruebas de concepto rápidas.',
        keywords: ['UX Copywriting with AI', 'Rapid Concept Prototyping', 'Scenario Testing']
      }
    ]
  },
  {
    id: 'delivery-ux',
    title: 'Delivery de Producto & UX/UI',
    description: 'Acompañamiento de punta a punta dentro del equipo ágil: del concepto al MVP funcional con calidad de clase mundial.',
    skills: [
      {
        name: 'Diseño UI & Design Systems (Figma)',
        level: 'Experta',
        years: 7,
        highlight: 'Sistemas de diseño basados en variables y tokens, componentes con auto-layout robusto y variantes interactivas.',
        keywords: ['Design Tokens', 'Figma Variables', 'Component Libraries', 'Auto-Layout']
      },
      {
        name: 'Arquitectura de Información & Prototipado',
        level: 'Experta',
        years: 7,
        highlight: 'Taxonomías claras, card sorting, flujos de usuario detallados y prototipos interactivos testeables en dispositivos reales.',
        keywords: ['Wireframing', 'Interactive Prototypes', 'Information Architecture', 'User Flows']
      },
      {
        name: 'Handoff de Diseño & Design QA con Devs',
        level: 'Experta',
        years: 7,
        highlight: 'Documentación exhaustiva para frontend/backend, revisiones en staging y garantía de fidelidad pixel-perfect.',
        keywords: ['Design Handoff', 'Storybook Sync', 'Design QA', 'Engineering Collaboration']
      },
      {
        name: 'Accesibilidad Web (WCAG 2.1 AA)',
        level: 'Dominio Avanzado',
        years: 5,
        highlight: 'Contraste cromático, navegación por teclado, jerarquías semánticas y diseño inclusivo para todos los usuarios.',
        keywords: ['WCAG 2.1 AA', 'Inclusive Design', 'Color Contrast', 'Screen Reader Prep']
      }
    ]
  },
  {
    id: 'strategy-metrics',
    title: 'Estrategia de Negocio & Métricas',
    description: 'Medición rigurosa del impacto del diseño en el valor del negocio y la satisfacción continua de quienes usan el producto.',
    skills: [
      {
        name: 'Estrategia de Portafolio & Visibilidad',
        level: 'Experta',
        years: 6,
        highlight: 'Acompañamiento a la dirección corporativa para priorizar iniciativas digitales y conectarlas con los OKRs del negocio.',
        keywords: ['Portfolio Prioritization', 'Strategic Roadmapping', 'Executive Alignment']
      },
      {
        name: 'Métricas de Experiencia (HEART, SUS, NPS, CSAT)',
        level: 'Experta',
        years: 6,
        highlight: 'Implementación del framework HEART de Google (Happiness, Engagement, Adoption, Retention, Task Success).',
        keywords: ['Google HEART', 'NPS', 'CSAT', 'System Usability Scale', 'Customer Effort']
      },
      {
        name: 'Product Analytics & Mejora Continua',
        level: 'Dominio Avanzado',
        years: 5,
        highlight: 'Análisis de embudos de conversión, retención, mapas de calor y experimentos continuos en producción.',
        keywords: ['Funnel Analysis', 'Cohort Retention', 'Hotjar / Mixpanel', 'Data-Driven Design']
      },
      {
        name: 'Frameworks de Priorización (RICE, WSJF, MoSCoW)',
        level: 'Experta',
        years: 6,
        highlight: 'Criterios objetivos para equilibrar el alcance y optimizar el retorno de inversión de cada sprint.',
        keywords: ['RICE Scoring', 'MoSCoW', 'Value vs Effort', 'Cost of Delay']
      }
    ]
  }
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    period: '2023 — Presente',
    role: 'Lead Service Designer & Consultora de Producto AI First',
    company: 'Consultoría Estratégica Independiente',
    location: 'Remoto / Global',
    type: 'Proyectos & Asesoría Estratégica',
    achievements: [
      'Lideré fases de Discovery y facilitación de Lean Inceptions para organizaciones en finanzas, seguros y salud digital, transformando iniciativas complejas en MVPs accionables.',
      'Incorporé flujos AI First en los procesos de investigación y síntesis, reduciendo en un 60% el tiempo entre entrevistas de usuarios y definición de backlog.',
      'Acompañé a directores de producto y C-Level en la estructuración de portafolios estratégicos y priorización de iniciativas digitales alineadas a OKRs de negocio.',
      'Guié a equipos de producto en el Delivery de punta a punta, asegurando una adopción promedio de usuarios superior al 85% en los primeros 90 días.'
    ],
    technologies: ['Service Blueprinting', 'Lean Inception', 'Customer Journey Mapping', 'AI-First Synthesis', 'Figma', 'Miro', 'Métricas HEART']
  },
  {
    period: '2021 — 2023',
    role: 'Senior Service Designer & UX Strategist',
    company: 'Agencia de Transformación Digital & Productos',
    location: 'Remoto',
    type: 'Tiempo Completo',
    achievements: [
      'Diseñé y facilitó más de 15 Lean Inceptions para productos corporativos B2B y B2C, alineando equipos multidisciplinarios de hasta 25 personas.',
      'Mapeé ecosistemas de servicio de extremo a extremo (frontstage, backstage y sistemas de soporte) para clientes del sector retail y banca.',
      'Colaboré estrechamente con ingenieros y Product Managers en el delivery de MVPs funcionales y diseño de sistemas de diseño escalables.',
      'Diseñé dashboards de métricas de experiencia y lideré sesiones de retroalimentación y mejora continua basadas en datos reales.'
    ],
    technologies: ['Service Design', 'Lean Inception', 'CJM', 'User Research', 'Figma', 'Design Systems', 'Data Analytics']
  },
  {
    period: '2019 — 2021',
    role: 'Product Designer & UX Researcher',
    company: 'Plataforma SaaS & Soluciones Digitales',
    location: 'Híbrido',
    type: 'Tiempo Completo',
    achievements: [
      'Conduje más de 80 entrevistas en profundidad y pruebas de usabilidad para optimizar la experiencia de autoservicio y onboarding de clientes.',
      'Diseñé flujos de usuario, wireframes y prototipos interactivos en alta fidelidad que aumentaron la tasa de conversión en un 34%.',
      'Establecí el sistema de componentes UI corporativo que aceleró en un 40% el tiempo de desarrollo de nuevas funcionalidades.'
    ],
    technologies: ['UX Research', 'UI Design', 'Figma', 'Usability Testing', 'Prototyping', 'Agile Scrum']
  },
  {
    period: '2017 — 2019',
    role: 'Diseñadora de Experiencias & Procesos Web',
    company: 'Consultora de Innovación Digital',
    location: 'Presencial',
    type: 'Tiempo Completo',
    achievements: [
      'Mapeo de procesos de atención ciudadana y rediseño de portales web para simplificar trámites presenciales.',
      'Creación de manuales de estilo, guías de diseño de interacción y talleres de co-creación con usuarios finales.',
      'Colaboración en sprints ágiles para validación de prototipos en papel y digitales.'
    ],
    technologies: ['Design Thinking', 'Information Architecture', 'Wireframing', 'User Flows', 'HTML/CSS Awareness']
  }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote: 'La claridad que Mitsoto aporta en las fases de Discovery y Lean Inception es impresionante. Logró alinear a nuestros líderes de negocio y tecnología en un MVP enfocado, eliminando meses de debates estériles.',
    author: 'Sebastián Alarcón',
    role: 'Head of Digital Products',
    organization: 'FinVentures Group',
    projectRelation: 'Digital Banking Onboarding'
  },
  {
    quote: 'Mitsoto no solo diseña pantallas bonitas: como Diseñadora de Servicios comprende a fondo el backstage operativo y el impacto de negocio. Su enfoque AI First aceleró la investigación y nos permitió lanzar a tiempo.',
    author: 'Dra. Elena Valenzuela',
    role: 'Directora de Transformación Asistencial',
    organization: 'Red Hospitalaria & Salud Digital',
    projectRelation: 'Portal Clínico & Telemedicina'
  },
  {
    quote: 'Facilitar una Lean Inception con 20 personas con visiones opuestas requería un liderazgo técnico y humano excepcional. Mitsoto lo logró con maestría, entregando un backlog priorizado y listo para ejecutar.',
    author: 'Martín Reátegui',
    role: 'VP of Technology & Operations',
    organization: 'Retail Solutions LatAm',
    projectRelation: 'Estrategia de Portafolio Omnicanal'
  }
];
