export type PromptCategory =
  | 'arquitectura'
  | 'herramientas'
  | 'memoria'
  | 'evaluacion'
  | 'guardrails'
  | 'costos'
  | 'despliegue'
  | 'multiagente';

export interface PromptField {
  name: string;
  label: string;
  type: 'text' | 'textarea' | 'select' | 'boolean';
  placeholder?: string;
  options?: string[];
  required?: boolean;
}

export interface ProductionPrompt {
  id: string;
  title: string;
  category: PromptCategory;
  description: string;
  template: string; // con {{campo}} placeholders
  fields: PromptField[];
  tags: string[];
}

export const PRODUCTION_PROMPTS: ProductionPrompt[] = [
  // ARQUITECTURA (8 prompts)
  {
    id: 'arq-01',
    title: 'Diseño de arquitectura de software',
    category: 'arquitectura',
    description:
      'Genera una arquitectura de software completa con capas, tecnologías, patrones y diagrama de componentes basada en los requisitos del proyecto.',
    template:
      'Eres arquitecto de software senior. Diseña la arquitectura para: {{requisitos}}.\n\nRestricciones: {{restricciones}}.\nStack preferido: {{stack}}.\n\nEntregable: 1) Descripción de capas, 2) Patrón arquitectónico, 3) Tecnologías por capa, 4) Diagrama Mermaid de componentes, 5) Decisiones de diseño (ADR resumen), 6) Riesgos y mitigaciones.',
    fields: [
      { name: 'requisitos', label: 'Requisitos del proyecto', type: 'textarea', placeholder: '¿Qué debe hacer el sistema?', required: true },
      { name: 'restricciones', label: 'Restricciones', type: 'textarea', placeholder: 'Presupuesto, tiempo, normativas, etc.' },
      { name: 'stack', label: 'Stack tecnológico preferido', type: 'text', placeholder: 'Ej: React, Node.js, PostgreSQL' },
    ],
    tags: ['arquitectura', 'diseño', 'patrones', 'componentes'],
  },
  {
    id: 'arq-02',
    title: 'Diseño de base de datos',
    category: 'arquitectura',
    description:
      'Crea el esquema de base de datos relacional o NoSQL, relaciones, índices y consultas de ejemplo.',
    template:
      'Eres experto en bases de datos. Diseña el esquema para: {{requisitos}}.\nTipo de BD: {{tipoBD}}.\n\nEntregable: 1) Modelo Entidad-Relación (Mermaid), 2) Tablas/colecciones con campos y tipos, 3) Relaciones y cardinalidad, 4) Índices recomendados, 5) Consultas SQL de ejemplo, 6) Estrategia de migración.',
    fields: [
      { name: 'requisitos', label: 'Requisitos de datos', type: 'textarea', required: true },
      { name: 'tipoBD', label: 'Tipo de base de datos', type: 'select', options: ['SQL', 'NoSQL', 'Mixta'], required: true },
    ],
    tags: ['base de datos', 'esquema', 'SQL', 'modelado'],
  },
  {
    id: 'arq-03',
    title: 'Diseño de API RESTful',
    category: 'arquitectura',
    description: 'Define endpoints, métodos, códigos de estado, autenticación y estructura de respuesta de una API.',
    template:
      'Eres experto en diseño de APIs. Diseña una API RESTful para: {{recurso}}.\n\nEntregable: 1) Lista de endpoints (método + ruta + descripción), 2) Códigos de estado HTTP, 3) Esquema de request/response (JSON), 4) Estrategia de autenticación, 5) Rate limiting, 6) Versionado, 7) Ejemplo de cURL.',
    fields: [
      { name: 'recurso', label: 'Recurso principal de la API', type: 'text', placeholder: 'Ej: usuarios, productos, pedidos', required: true },
    ],
    tags: ['API', 'REST', 'endpoints', 'autenticación'],
  },
  {
    id: 'arq-04',
    title: 'Arquitectura de microservicios',
    category: 'arquitectura',
    description: 'Descompone una aplicación monolítica en servicios independientes con comunicación entre ellos.',
    template:
      'Eres arquitecto de sistemas distribuidos. Diseña una arquitectura de microservicios para: {{dominio}}.\n\nEntregable: 1) Identificación de servicios bounded contexts, 2) Comunicación (sync/async), 3) Broker de mensajes, 4) API Gateway, 5) Descubrimiento de servicios, 6) Manejo de transacciones distribuidas (Saga), 7) Diagrama Mermaid.',
    fields: [
      { name: 'dominio', label: 'Dominio del negocio', type: 'textarea', required: true },
    ],
    tags: ['microservicios', 'distribuido', 'Saga', 'API Gateway'],
  },
  {
    id: 'arq-05',
    title: 'Arquitectura serverless',
    category: 'arquitectura',
    description: 'Diseña una arquitectura serverless con funciones, eventos, storage y CDN.',
    template:
      'Eres experto en cloud nativo. Diseña una arquitectura serverless para: {{casoUso}}.\nProveedor: {{proveedor}}.\n\nEntregable: 1) Funciones FaaS y triggers, 2) Eventos, 3) Storage (S3/Blob), 4) Base de datos serverless, 5) API Gateway, 6) CDN, 7) IAM y permisos, 8) Estimación de costos.',
    fields: [
      { name: 'casoUso', label: 'Caso de uso', type: 'textarea', required: true },
      { name: 'proveedor', label: 'Proveedor cloud', type: 'select', options: ['AWS', 'Azure', 'GCP', 'Vercel/Netlify'], required: true },
    ],
    tags: ['serverless', 'FaaS', 'cloud', 'eventos'],
  },
  {
    id: 'arq-06',
    title: 'Arquitectura de frontend',
    category: 'arquitectura',
    description: 'Estructura una aplicación frontend moderna con estado, rutas, componentes y arquitectura de capas.',
    template:
      'Eres experto en frontend. Diseña la arquitectura de frontend para: {{aplicacion}}.\nFramework: {{framework}}.\n\nEntregable: 1) Estructura de carpetas, 2) Gestión de estado, 3) Rutas, 4) Arquitectura de componentes (atómicos o por dominio), 5) Llamadas a API, 6) Manejo de errores, 7) Estrategia de testing, 8) Despliegue.',
    fields: [
      { name: 'aplicacion', label: 'Descripción de la aplicación', type: 'textarea', required: true },
      { name: 'framework', label: 'Framework', type: 'select', options: ['React', 'Vue', 'Angular', 'Svelte', 'Next.js'], required: true },
    ],
    tags: ['frontend', 'componentes', 'estado', 'rutas'],
  },
  {
    id: 'arq-07',
    title: 'Infraestructura como código (IaC)',
    category: 'arquitectura',
    description: 'Genera definiciones de infraestructura con Terraform, CloudFormation o similar.',
    template:
      'Eres DevOps engineer. Escribe IaC para desplegar: {{recursos}}.\nHerramienta: {{herramienta}}.\nProveedor: {{proveedor}}.\n\nEntregable: 1) Código de infraestructura, 2) Variables de entrada, 3) Outputs, 4) Comandos de despliegue, 5) Estado remoto, 6) Buenas prácticas de seguridad.',
    fields: [
      { name: 'recursos', label: 'Recursos a desplegar', type: 'textarea', required: true },
      { name: 'herramienta', label: 'Herramienta IaC', type: 'select', options: ['Terraform', 'OpenTofu', 'CloudFormation', 'Pulumi'], required: true },
      { name: 'proveedor', label: 'Proveedor cloud', type: 'select', options: ['AWS', 'Azure', 'GCP'], required: true },
    ],
    tags: ['IaC', 'Terraform', 'infraestructura', 'Despliegue'],
  },
  {
    id: 'arq-08',
    title: 'Arquitectura de seguridad y cumplimiento',
    category: 'arquitectura',
    description: 'Define controles de seguridad, cifrado, autenticación y cumplimiento normativo.',
    template:
      'Eres arquitecto de seguridad. Diseña controles de seguridad para: {{sistema}}.\nNormativa: {{normativa}}.\n\nEntregable: 1) Modelo de amenazas (STRIDE resumen), 2) Autenticación y autorización, 3) Cifrado en reposo y tránsito, 4) Gestión de secretos, 5) Logging y auditoría, 6) Cumplimiento normativo, 7) Respuesta a incidentes.',
    fields: [
      { name: 'sistema', label: 'Sistema a proteger', type: 'textarea', required: true },
      { name: 'normativa', label: 'Normativa de cumplimiento', type: 'select', options: ['GDPR', 'HIPAA', 'PCI-DSS', 'ISO 27001', 'Ninguna'], required: true },
    ],
    tags: ['seguridad', 'cifrado', 'cumplimiento', 'auditoría'],
  },
  // HERRAMIENTAS (8 prompts)
  {
    id: 'her-01',
    title: 'Generador de herramientas de línea de comandos (CLI)',
    category: 'herramientas',
    description: 'Crea una herramienta CLI con comandos, flags, validación y salida formateada.',
    template:
      'Eres desarrollador de herramientas CLI. Crea una herramienta de línea de comandos para: {{propósito}}.\nLenguaje: {{lenguaje}}.\n\nEntregable: 1) Estructura del proyecto, 2) Comandos y subcomandos, 3) Flags y argumentos, 4) Validación de entrada, 5) Salida formateada (tabla/JSON), 6) Manejo de errores, 7) README con ejemplos de uso, 8) Tests unitarios.',
    fields: [
      { name: 'propósito', label: 'Propósito de la CLI', type: 'textarea', required: true },
      { name: 'lenguaje', label: 'Lenguaje de programación', type: 'select', options: ['Node.js', 'Python', 'Go', 'Rust', 'TypeScript'], required: true },
    ],
    tags: ['CLI', 'herramienta', 'línea de comandos'],
  },
  {
    id: 'her-02',
    title: 'Generador de scripts de automatización',
    category: 'herramientas',
    description: 'Crea scripts para automatizar tareas repetitivas (backup, deploy, monitoreo, limpieza).',
    template:
      'Crea un script de automatización para: {{tarea}}.\nEntorno: {{entorno}}.\n\nEntregable: 1) Código del script, 2) Parámetros configurables, 3) Logging, 4) Manejo de errores y reintentos, 5) Instrucciones de ejecución, 6) Cron/trigger sugerido, 7) Checklist de seguridad.',
    fields: [
      { name: 'tarea', label: 'Tarea a automatizar', type: 'textarea', required: true },
      { name: 'entorno', label: 'Entorno de ejecución', type: 'select', options: ['Linux', 'Windows', 'macOS', 'Docker'], required: true },
    ],
    tags: ['automatización', 'script', 'cron', 'DevOps'],
  },
  {
    id: 'her-03',
    title: 'Generador de middlewares para API',
    category: 'herramientas',
    description: 'Crea middlewares de autenticación, logging, rate limiting, CORS y validación.',
    template:
      'Eres desarrollador backend. Crea middlewares para una API de: {{tipoAPI}}.\nFramework: {{framework}}.\n\nEntregable: 1) Middleware de autenticación (JWT/session), 2) Middleware de logging de requests, 3) Rate limiting, 4) CORS, 5) Validación de payload, 6) Manejo de errores centralizado, 7) Ejemplos de uso.',
    fields: [
      { name: 'tipoAPI', label: 'Tipo de API', type: 'text', required: true },
      { name: 'framework', label: 'Framework backend', type: 'select', options: ['Express', 'FastAPI', 'NestJS', 'Go Gin', 'ASP.NET'], required: true },
    ],
    tags: ['middleware', 'API', 'autenticación', 'validación'],
  },
  {
    id: 'her-04',
    title: 'Generador de conectores a APIs externas',
    category: 'herramientas',
    description: 'Crea clientes tipados para consumir APIs REST/GraphQL externas con reintentos y caché.',
    template:
      'Crea un conector tipado para la API de: {{proveedorAPI}}.\nLenguaje: {{lenguaje}}.\n\nEntregable: 1) Cliente HTTP con base URL, 2) Tipos/Interfaces de respuesta, 3) Métodos por endpoint, 4) Manejo de errores, 5) Reintentos con backoff exponencial, 6) Caché simple, 7) Ejemplo de integración.',
    fields: [
      { name: 'proveedorAPI', label: 'Proveedor de la API', type: 'text', placeholder: 'Ej: Stripe, SendGrid, GitHub', required: true },
      { name: 'lenguaje', label: 'Lenguaje', type: 'select', options: ['TypeScript', 'Python', 'Go', 'Java'], required: true },
    ],
    tags: ['conector', 'API externa', 'cliente HTTP', 'caché'],
  },
  {
    id: 'her-05',
    title: 'Generador de parsers y validadores de datos',
    category: 'herramientas',
    description: 'Crea validadores de entrada con JSON Schema, Zod o similar, y parsers de CSV/JSON/XML.',
    template:
      'Crea un sistema de validación y parseo para: {{tipoDatos}}.\nLibrería: {{libreria}}.\n\nEntregable: 1) Esquema de validación, 2) Parser de entrada, 3) Mensajes de error localizados, 4) Tests de casos válidos e inválidos, 5) Ejemplo de integración con API.',
    fields: [
      { name: 'tipoDatos', label: 'Tipo de datos a validar', type: 'textarea', required: true },
      { name: 'libreria', label: 'Librería de validación', type: 'select', options: ['Zod', 'JSON Schema', 'Yup', 'Pydantic', 'Ninguna'], required: true },
    ],
    tags: ['validación', 'parser', 'esquema', 'datos'],
  },
  {
    id: 'her-06',
    title: 'Generador de generadores de código (scaffolding)',
    category: 'herramientas',
    description: 'Crea una herramienta que genere código boilerplate a partir de plantillas.',
    template:
      'Crea un generador de código (scaffolder) para: {{tipoProyecto}}.\nMotor de plantillas: {{motor}}.\n\nEntregable: 1) Estructura de plantillas, 2) Variables de plantilla, 3) CLI de generación, 4) Validación de nombre de proyecto, 5) Escritura de archivos, 6) Post-instalación (npm install, git init), 7) Ejemplo de salida.',
    fields: [
      { name: 'tipoProyecto', label: 'Tipo de proyecto a generar', type: 'text', required: true },
      { name: 'motor', label: 'Motor de plantillas', type: 'select', options: ['Handlebars', 'EJS', 'Liquid', 'Mustache'], required: true },
    ],
    tags: ['scaffolding', 'generador de código', 'plantillas', 'boilerplate'],
  },
  {
    id: 'her-07',
    title: 'Generador de herramientas de monitoreo y alertas',
    category: 'herramientas',
    description: 'Crea scripts o servicios que monitoricen métricas y envíen alertas.',
    template:
      'Crea una herramienta de monitoreo para: {{recurso}}.\nCanal de alertas: {{canal}}.\n\nEntregable: 1) Métricas a monitorear, 2) Umbrales de alerta, 3) Script de recolección, 4) Envío de notificaciones (Slack/Email/Discord), 5) Intervalo de ejecución, 6) Dashboard sugerido, 7) Runbook de respuesta.',
    fields: [
      { name: 'recurso', label: 'Recurso a monitorear', type: 'textarea', required: true },
      { name: 'canal', label: 'Canal de alertas', type: 'select', options: ['Slack', 'Email', 'Discord', 'PagerDuty', 'Webhook'], required: true },
    ],
    tags: ['monitoreo', 'alertas', 'métricas', 'observabilidad'],
  },
  {
    id: 'her-08',
    title: 'Generador de tools para agente de IA',
    category: 'herramientas',
    description: 'Crea herramientas (functions) que un agente de IA pueda llamar (web_search, file_read, etc.).',
    template:
      'Crea un conjunto de herramientas (function calling) para un agente de IA que deba: {{casoUso}}.\n\nEntregable: 1) Definición de funciones (JSON Schema), 2) Implementación de cada función, 3) Manejo de errores, 4) Validación de argumentos, 5) Ejemplo de integración con el agente, 6) Documentación de uso para el modelo.',
    fields: [
      { name: 'casoUso', label: 'Caso de uso del agente', type: 'textarea', required: true },
    ],
    tags: ['agente IA', 'function calling', 'herramientas', 'IA'],
  },
  // MEMORIA (8 prompts)
  {
    id: 'mem-01',
    title: 'Sistema de memoria conversacional',
    category: 'memoria',
    description: 'Diseña memoria de corto y largo plazo para agentes conversacionales.',
    template:
      'Diseña un sistema de memoria conversacional para: {{tipoAgente}}.\n\nEntregable: 1) Memoria de corto plazo (ventana de contexto), 2) Memoria de largo plazo (vector DB o historial), 3) Estrategia de resumen, 4) Recuperación de recuerdos relevantes, 5) Persistencia, 6) Límite de tokens, 7) Ejemplo de flujo de conversación.',
    fields: [
      { name: 'tipoAgente', label: 'Tipo de agente', type: 'text', placeholder: 'Ej: asistente de ventas, tutor, soporte', required: true },
    ],
    tags: ['memoria', 'contexto', 'vector DB', 'conversación'],
  },
  {
    id: 'mem-02',
    title: 'Generador de resumidor de contexto',
    category: 'memoria',
    description: 'Crea un resumidor que comprima el historial de conversación preservando información clave.',
    template:
      'Crea un resumidor de contexto para conversaciones de: {{tipoConversacion}}.\n\nEntregable: 1) Algoritmo de resumen, 2) Qué información conservar (entidades, decisiones, tareas pendientes), 3) Cuándo resumir (umbral de tokens), 4) Formato de salida, 5) Integración con ventana de contexto, 6) Ejemplo antes/después.',
    fields: [
      { name: 'tipoConversacion', label: 'Tipo de conversación', type: 'text', required: true },
    ],
    tags: ['resumen', 'contexto', 'tokens', 'historial'],
  },
  {
    id: 'mem-03',
    title: 'Sistema de memoria vectorial (RAG)',
    category: 'memoria',
    description: 'Diseña un sistema RAG con embeddings, chunking y recuperación semántica.',
    template:
      'Diseña un sistema de memoria vectorial (RAG) para: {{dominio}}.\n\nEntregable: 1) Estrategia de chunking, 2) Modelo de embeddings, 3) Base de datos vectorial, 4) Proceso de indexación, 5) Consulta semántica, 6) Re-ranking, 7) Citación de fuentes, 8) Actualización incremental.',
    fields: [
      { name: 'dominio', label: 'Dominio del conocimiento', type: 'textarea', required: true },
    ],
    tags: ['RAG', 'vectorial', 'embeddings', 'semántica'],
  },
  {
    id: 'mem-04',
    title: 'Gestor de memoria de entidades',
    category: 'memoria',
    description: 'Crea un gestor que extraiga y almacene entidades (personas, empresas, fechas) de conversaciones.',
    template:
      'Crea un gestor de memoria de entidades para: {{tipoDatos}}.\n\nEntregable: 1) Tipos de entidades a extraer, 2) Patrón o NER para extracción, 3) Almacenamiento (gráfico o tabla), 4) Vinculación entre entidades, 5) Consultas por entidad, 6) Borrado y actualización (derecho al olvido), 7) Ejemplo de uso.',
    fields: [
      { name: 'tipoDatos', label: 'Tipo de datos fuente', type: 'textarea', required: true },
    ],
    tags: ['entidades', 'NER', 'gráfico de conocimiento', 'memoria'],
  },
  {
    id: 'mem-05',
    title: 'Memoria episodica y semántica',
    category: 'memoria',
    description: 'Separa la memoria en episodios (conversaciones pasadas) y semántica (hechos generales).',
    template:
      'Diseña una memoria híbrida (episódica + semántica) para: {{agente}}.\n\nEntregable: 1) Estructura de memoria episódica, 2) Estructura de memoria semántica, 3) Proceso de consolidación (episodio → semántico), 4) Recuperación por similitud, 5) Consolidación periódica, 6) Ejemplo de consulta mixta.',
    fields: [
      { name: 'agente', label: 'Agente o sistema', type: 'text', required: true },
    ],
    tags: ['memoria episódica', 'semántica', 'consolidación', 'hechos'],
  },
  {
    id: 'mem-06',
    title: 'Compresor de ventanas de contexto',
    category: 'memoria',
    description: 'Crea un compresor que reduzca el tamaño del contexto sin perder información crítica.',
    template:
      'Crea un compresor de contexto para: {{tipoContenido}}.\nObjetivo: reducir de {{tokensIniciales}} a {{tokensObjetivo}} tokens.\n\nEntregable: 1) Técnica de compresión (resumen, eliminación de redundancia, agrupación), 2) Reglas de prioridad de información, 3) Umbral de activación, 4) Validación de integridad, 5) Ejemplo de compresión con conteo de tokens.',
    fields: [
      { name: 'tipoContenido', label: 'Tipo de contenido', type: 'textarea', required: true },
      { name: 'tokensIniciales', label: 'Tokens iniciales estimados', type: 'text', placeholder: 'Ej: 8000' },
      { name: 'tokensObjetivo', label: 'Tokens objetivo', type: 'text', placeholder: 'Ej: 2000' },
    ],
    tags: ['compresión', 'contexto', 'tokens', 'ventana'],
  },
  {
    id: 'mem-07',
    title: 'Sistema de memoria compartida multi-agente',
    category: 'memoria',
    description: 'Diseña una memoria compartida entre varios agentes colaborativos.',
    template:
      'Diseña una memoria compartida para {{numeroAgentes}} agentes colaborativos que trabajan en: {{proyecto}}.\n\nEntregable: 1) Almacenamiento compartido (blackboard), 2) Esquema de mensajes entre agentes, 3) Bloqueo y concurrencia, 4) Visibilidad de memoria (pública/privada por agente), 5) Sincronización, 6) Ejemplo de colaboración.',
    fields: [
      { name: 'numeroAgentes', label: 'Número de agentes', type: 'text', placeholder: 'Ej: 3-5' },
      { name: 'proyecto', label: 'Proyecto o dominio', type: 'textarea', required: true },
    ],
    tags: ['memoria compartida', 'multi-agente', 'blackboard', 'colaboración'],
  },
  {
    id: 'mem-08',
    title: 'Memoria con expiración y retención',
    category: 'memoria',
    description: 'Crea un sistema de memoria con políticas de expiración y retención de datos.',
    template:
      'Crea un sistema de memoria con retención para: {{tipoMemoria}}.\n\nEntregable: 1) Políticas de expiración (TTL por tipo de dato), 2) Limpieza automática (cron), 3) Archivado vs borrado, 4) Cumplimiento de privacidad, 5) Métricas de uso de memoria, 6) Restauración desde backup, 7) Ejemplo de configuración.',
    fields: [
      { name: 'tipoMemoria', label: 'Tipo de memoria', type: 'select', options: ['conversación', 'documentos', 'caché', 'sesiones'], required: true },
    ],
    tags: ['expiración', 'retención', 'TTL', 'privacidad'],
  },
  // EVALUACIÓN (8 prompts)
  {
    id: 'eva-01',
    title: 'Framework de evaluación de modelos (LLM-as-a-Judge)',
    category: 'evaluacion',
    description: 'Crea un sistema de evaluación usando un modelo como juez para calificar respuestas.',
    template:
      'Crea un framework de evaluación LLM-as-a-Judge para: {{tipoTarea}}.\n\nEntregable: 1) Criterios de evaluación (rubrica), 2) Escala de puntuación (1-5 o 1-10), 3) Prompt del juez, 4) Ejemplos de oro (golden set), 5) Script de evaluación por lotes, 6) Reporte de resultados, 7) Umbral de aprobación.',
    fields: [
      { name: 'tipoTarea', label: 'Tipo de tarea a evaluar', type: 'textarea', required: true },
    ],
    tags: ['evaluación', 'LLM-as-Judge', 'métricas', 'calidad'],
  },
  {
    id: 'eva-02',
    title: 'Generador de casos de prueba (golden dataset)',
    category: 'evaluacion',
    description: 'Crea un dataset de entrada/salida esperada para probar agentes y flujos.',
    template:
      'Genera un golden dataset para probar: {{sistema}}.\n\nEntregable: 1) Casos de prueba (entrada + salida esperada), 2) Casos borde (edge cases), 3) Casos negativos, 4) Formato JSON/CSV, 5) Script de ejecución automática, 6) Criterio de pass/fail, 7) Cantidad sugerida: {{cantidad}} casos.',
    fields: [
      { name: 'sistema', label: 'Sistema a probar', type: 'textarea', required: true },
      { name: 'cantidad', label: 'Cantidad de casos', type: 'text', placeholder: 'Ej: 50' },
    ],
    tags: ['tests', 'dataset', 'golden', 'pruebas'],
  },
  {
    id: 'eva-03',
    title: 'Evaluador de agentes autónomos',
    category: 'evaluacion',
    description: 'Evalúa la capacidad de un agente para completar tareas de extremo a extremo.',
    template:
      'Crea un plan de evaluación para un agente autónomo que: {{objetivoAgente}}.\n\nEntregable: 1) Tareas de prueba (scenarios), 2) Criterios de éxito por tarea, 3) Métricas (completitud, pasos, tiempo, costo), 4) Simulación de entorno, 5) Reporte de fallos, 6) Umbral de aprobación para producción.',
    fields: [
      { name: 'objetivoAgente', label: 'Objetivo del agente', type: 'textarea', required: true },
    ],
    tags: ['agente autónomo', 'evaluación end-to-end', 'scenarios', 'métricas'],
  },
  {
    id: 'eva-04',
    title: 'Evaluador de calidad de código generado',
    category: 'evaluacion',
    description: 'Evalúa código generado por IA: legibilidad, seguridad, pruebas, rendimiento.',
    template:
      'Crea un evaluador de calidad de código generado para: {{lenguaje}}.\n\nEntregable: 1) Checklist de calidad (legibilidad, complejidad, seguridad), 2) Análisis estático sugerido, 3) Pruebas unitarias obligatorias, 4) Verificación de vulnerabilidades, 5) Puntuación global, 6) Sugerencias de refactor, 7) Umbral para aceptar/rechazar código.',
    fields: [
      { name: 'lenguaje', label: 'Lenguaje de programación', type: 'select', options: ['TypeScript', 'Python', 'Go', 'Java', 'Rust', 'C#'], required: true },
    ],
    tags: ['calidad de código', 'análisis estático', 'seguridad', 'tests'],
  },
  {
    id: 'eva-05',
    title: 'Evaluador de resúmenes y extracción',
    category: 'evaluacion',
    description: 'Evalúa la fidelidad de resúmenes frente al texto original.',
    template:
      'Crea un evaluador de resúmenes para: {{tipoDocumento}}.\n\nEntregable: 1) Métricas de fidelidad (cobertura, alucinaciones, concisión), 2) Comparación resumen vs original, 3) Detección de información inventada, 4) Puntuación 0-100, 5) Umbral de aceptación, 6) Ejemplo de evaluación.',
    fields: [
      { name: 'tipoDocumento', label: 'Tipo de documento', type: 'select', options: ['artículo', 'legal', 'médico', 'técnico', 'noticias'], required: true },
    ],
    tags: ['resúmenes', 'fidelidad', 'alucinaciones', 'extracción'],
  },
  {
    id: 'eva-06',
    title: 'Evaluador de velocidad y costo (latencia/tokens)',
    category: 'evaluacion',
    description: 'Mide latencia, consumo de tokens y costo por interacción.',
    template:
      'Crea un evaluador de rendimiento para: {{modelo}}.\n\nEntregable: 1) Métricas de latencia (TTFT, tokens/segundo), 2) Conteo de tokens de entrada/salida, 3) Costo estimado por request, 4) Costo por día/mes (proyección), 5) Comparativa entre modelos, 6) Recomendación de modelo óptimo, 7) Dashboard de métricas.',
    fields: [
      { name: 'modelo', label: 'Modelo a evaluar', type: 'text', required: true },
    ],
    tags: ['latencia', 'tokens', 'costo', 'rendimiento'],
  },
  {
    id: 'eva-07',
    title: 'Evaluador de seguridad y prompt injection',
    category: 'evaluacion',
    description: 'Prueba resistencia a inyección de prompts y filtración de datos.',
    template:
      'Crea un evaluador de seguridad para: {{sistemaIA}}.\n\nEntregable: 1) Casos de prueba de prompt injection, 2) Casos de extracción de datos sensibles, 3) Casos de jailbreak, 4) Puntuación de vulnerabilidad, 5) Recomendaciones de mitigación, 6) Reporte de seguridad, 7) Frecuencia de prueba sugerida.',
    fields: [
      { name: 'sistemaIA', label: 'Sistema de IA a evaluar', type: 'textarea', required: true },
    ],
    tags: ['seguridad', 'prompt injection', 'jailbreak', 'vulnerabilidad'],
  },
  {
    id: 'eva-08',
    title: 'Evaluador de experiencia de usuario (UX) de agente',
    category: 'evaluacion',
    description: 'Evalúa la usabilidad y satisfacción del usuario con el agente.',
    template:
      'Crea un cuestionario y métricas de UX para evaluar: {{agente}}.\n\nEntregable: 1) Métricas de usabilidad (SUS, NES, tasas de éxito), 2) Preguntas de encuesta, 3) Escenarios de prueba con usuarios, 4) Métricas de conversación (turnos, abandono, satisfacción), 5) Reporte de insights, 6) Plan de mejora iterativa.',
    fields: [
      { name: 'agente', label: 'Agente o chatbot', type: 'text', required: true },
    ],
    tags: ['UX', 'usabilidad', 'encuesta', 'satisfacción'],
  },
  // GUARDRAILS (8 prompts)
  {
    id: 'gua-01',
    title: 'Sistema de guardrails de contenido',
    category: 'guardrails',
    description: 'Crea filtros de entrada/salida para bloquear contenido inapropiado, PII y toxicidad.',
    template:
      'Crea un sistema de guardrails para: {{sistemaIA}}.\n\nEntregable: 1) Filtros de entrada (prompt del usuario), 2) Filtros de salida (respuesta del modelo), 3) Categorías bloqueadas (violencia, odio, sexual, PII), 4) Acción al detectar (bloquear, reescribir, advertir), 5) Logging de bloqueos, 6) Umbral de confianza, 7) Ejemplo de configuración.',
    fields: [
      { name: 'sistemaIA', label: 'Sistema de IA', type: 'textarea', required: true },
    ],
    tags: ['guardrails', 'filtros', 'PII', 'toxicidad'],
  },
  {
    id: 'gua-02',
    title: 'Detector de inyección de prompts',
    category: 'guardrails',
    description: 'Detecta intentos de manipular al modelo mediante inyección de prompts.',
    template:
      'Crea un detector de prompt injection para: {{entradaUsuario}}.\n\nEntregable: 1) Patrones de detección (regex, heurística), 2) Modelo clasificador ligero opcional, 3) Lista de técnicas conocidas (ignore previous instructions, DAN, etc.), 4) Acción al detectar, 5) Falsos positivos esperados, 6) Ejemplo de ataque detectado.',
    fields: [
      { name: 'entradaUsuario', label: 'Entrada de usuario a analizar', type: 'textarea', required: true },
    ],
    tags: ['prompt injection', 'detección', 'seguridad', 'heurística'],
  },
  {
    id: 'gua-03',
    title: 'Sanitizador de PII en entradas y salidas',
    category: 'guardrails',
    description: 'Detecta y enmascara datos personales (emails, teléfonos, tarjetas, DNI).',
    template:
      'Crea un sanitizador de PII para: {{tipoTexto}}.\nRegiones: {{regiones}}.\n\nEntregable: 1) Tipos de PII a detectar (email, teléfono, tarjeta, DNI, dirección), 2) Expresiones regulares por región, 3) Acción (enmascarar, eliminar, tokenizar), 4) Ejemplo antes/después, 5) Tasa de falsos positivos, 6) Integración con pipeline.',
    fields: [
      { name: 'tipoTexto', label: 'Tipo de texto', type: 'select', options: ['entrada usuario', 'salida modelo', 'ambos'], required: true },
      { name: 'regiones', label: 'Regiones geográficas', type: 'select', options: ['LatAm', 'UE (GDPR)', 'USA', 'Global'], required: true },
    ],
    tags: ['PII', 'sanitización', 'privacidad', 'enmascaramiento'],
  },
  {
    id: 'gua-04',
    title: 'Limitador de tasa y cuota por usuario',
    category: 'guardrails',
    description: 'Controla el número de requests y tokens por usuario para evitar abuso.',
    template:
      'Crea un limitador de tasa para: {{tipoAPI}}.\n\nEntregable: 1) Límites por usuario (requests/min, tokens/día), 2) Identificación de usuario (API key, IP, JWT), 3) Almacenamiento de contadores (Redis/memoria), 4) Respuesta HTTP 429, 5) Cabeceras de tasa restante, 6) Lista blanca de usuarios premium, 7) Métricas de uso.',
    fields: [
      { name: 'tipoAPI', label: 'Tipo de API', type: 'text', required: true },
    ],
    tags: ['rate limiting', 'cuota', 'abuso', 'API'],
  },
  {
    id: 'gua-05',
    title: 'Validador de salidas estructuradas (JSON)',
    category: 'guardrails',
    description: 'Valida que las salidas del modelo cumplan un esquema JSON esperado.',
    template:
      'Crea un validador de salidas estructuradas para: {{tipoSalida}}.\nEsquema: {{esquema}}.\n\nEntregable: 1) Esquema JSON Schema, 2) Función de validación, 3) Reintento automático si falla, 4) Mensajes de error descriptivos, 5) Fallback a valor por defecto, 6) Ejemplo de entrada inválida y corrección.',
    fields: [
      { name: 'tipoSalida', label: 'Tipo de salida', type: 'text', required: true },
      { name: 'esquema', label: 'Esquema esperado', type: 'textarea', placeholder: 'JSON Schema o descripción' },
    ],
    tags: ['JSON Schema', 'validación', 'estructura', 'reintento'],
  },
  {
    id: 'gua-06',
    title: 'Filtro de temas prohibidos',
    category: 'guardrails',
    description: 'Bloquea conversaciones sobre temas específicos (medicina, finanzas, legal) sin disclaimer.',
    template:
      'Crea un filtro de temas prohibidos para: {{agente}}.\nTemas prohibidos: {{temas}}.\n\nEntregable: 1) Detección de temas por palabras clave y embeddings, 2) Respuesta de rechazo con disclaimer, 3) Redirección a profesional humano, 4) Lista de temas personalizable, 5) Logging de rechazos, 6) Umbral de confianza.',
    fields: [
      { name: 'agente', label: 'Agente', type: 'text', required: true },
      { name: 'temas', label: 'Temas prohibidos', type: 'textarea', placeholder: 'Ej: consejo médico, consejo legal, inversión financiera' },
    ],
    tags: ['temas prohibidos', 'disclaimer', 'filtro', 'cumplimiento'],
  },
  {
    id: 'gua-07',
    title: 'Detectora de alucinaciones en respuestas',
    category: 'guardrails',
    description: 'Detecta cuando el modelo inventa información no basada en la fuente.',
    template:
      'Crea un detector de alucinaciones para: {{tipoContenido}}.\nFuente de verdad: {{fuente}}.\n\nEntregable: 1) Comparación respuesta vs fuente, 2) Detección de entidades no presentes en la fuente, 3) Puntuación de alucinación (0-1), 4) Umbral de alerta, 5) Acción (marcar, rechazar, citar fuente), 6) Ejemplo de alucinación detectada.',
    fields: [
      { name: 'tipoContenido', label: 'Tipo de contenido', type: 'textarea', required: true },
      { name: 'fuente', label: 'Fuente de verdad', type: 'textarea', placeholder: 'Documento, base de conocimiento, URL' },
    ],
    tags: ['alucinaciones', 'veracidad', 'fuente', 'detección'],
  },
  {
    id: 'gua-08',
    title: 'Auditoría de uso de herramientas (sandbox)',
    category: 'guardrails',
    description: 'Audita y restringe qué herramientas puede ejecutar un agente (file_read, web_fetch, etc.).',
    template:
      'Crea un auditor de herramientas para un agente que usa: {{herramientas}}.\n\nEntregable: 1) Lista de herramientas permitidas, 2) Lista de herramientas prohibidas, 3) Validación de argumentos antes de ejecutar, 4) Logging de todas las llamadas, 5) Bloqueo de comandos peligrosos (rm, format, etc.), 6) Reporte de auditoría, 7) Niveles de confianza por herramienta.',
    fields: [
      { name: 'herramientas', label: 'Herramientas del agente', type: 'textarea', placeholder: 'Ej: file_read, web_fetch, github_push, deploy_pages' },
    ],
    tags: ['auditoría', 'sandbox', 'herramientas', 'seguridad'],
  },
  // COSTOS (8 prompts)
  {
    id: 'cos-01',
    title: 'Calculadora de costos de inferencia por modelo',
    category: 'costos',
    description: 'Estima el costo mensual de usar diferentes modelos de IA.',
    template:
      'Crea una calculadora de costos para: {{usoEsperado}}.\n\nEntregable: 1) Costo por 1M tokens de entrada/salida por modelo, 2) Costo mensual estimado, 3) Comparativa entre modelos (NVIDIA NIM, Groq, Google, OpenRouter), 4) Punto de equilibrio (cuándo cambiar de modelo), 5) Escenarios de bajo/medio/alto uso, 6) Recomendación de modelo óptimo por costo/calidad.',
    fields: [
      { name: 'usoEsperado', label: 'Uso esperado (requests/día, tokens promedio)', type: 'textarea', required: true },
    ],
    tags: ['costos', 'inferencia', 'comparativa', 'presupuesto'],
  },
  {
    id: 'cos-02',
    title: 'Optimizador de ventanas de contexto',
    category: 'costos',
    description: 'Reduce el consumo de tokens comprimiendo el historial de conversación.',
    template:
      'Crea un optimizador de contexto para reducir costos en: {{sistema}}.\n\nEntregable: 1) Estrategia de resumen periódico, 2) Umbral de activación por tokens, 3) Ahorro estimado de tokens (%), 4) Impacto en calidad (métrica), 5) Implementación de compresión, 6) Configuración por modelo, 7) Ejemplo de ahorro mensual.',
    fields: [
      { name: 'sistema', label: 'Sistema o agente', type: 'textarea', required: true },
    ],
    tags: ['tokens', 'compresión', 'ahorro', 'contexto'],
  },
  {
    id: 'cos-03',
    title: 'Plan de rotación de modelos gratuitos',
    category: 'costos',
    description: 'Diseña una estrategia de rotación entre modelos gratuitos para minimizar costos.',
    template:
      'Diseña un plan de rotación de modelos gratuitos para: {{tipoTarea}}.\n\nEntregable: 1) Modelo por defecto y modelos de fallback, 2) Reglas de rotación (429, timeout, calidad), 3) Cuotas diarias por proveedor, 4) Lógica de cooldown, 5) Diagrama de decisión, 6) Estimación de solicitudes gratuitas/día, 7) Plan B si se agotan las cuotas.',
    fields: [
      { name: 'tipoTarea', label: 'Tipo de tarea', type: 'textarea', required: true },
    ],
    tags: ['rotación', 'modelos gratuitos', 'failover', 'cuota'],
  },
  {
    id: 'cos-04',
    title: 'Presupuesto de despliegue (aplicación)',
    category: 'costos',
    description: 'Estima el costo de desplegar y mantener la aplicación (hosting, DB, dominio).',
    template:
      'Crea un presupuesto de despliegue para: {{aplicacion}}.\n\nEntregable: 1) Servicios necesarios (hosting, DB, storage, CDN, dominio), 2) Costo mensual por servicio, 3) Costo total mensual, 4) Costo anual, 5) Nivel gratuito vs de pago, 6) Escala (pequeño/mediano/grande), 7) Recomendación de proveedor económico.',
    fields: [
      { name: 'aplicacion', label: 'Descripción de la aplicación', type: 'textarea', required: true },
    ],
    tags: ['presupuesto', 'despliegue', 'hosting', 'infraestructura'],
  },
  {
    id: 'cos-05',
    title: 'Análisis de costo-beneficio de automatización',
    category: 'costos',
    description: 'Compara el costo de desarrollar una automatización vs hacerlo manual.',
    template:
      'Realiza un análisis costo-beneficio para automatizar: {{proceso}}.\n\nEntregable: 1) Tiempo manual por ejecución, 2) Frecuencia mensual, 3) Costo de desarrollo de automatización, 4) Costo de mantenimiento mensual, 5) Ahorro mensual estimado, 6) Punto de equilibrio (meses para recuperar inversión), 7) Recomendación (automatizar o no).',
    fields: [
      { name: 'proceso', label: 'Proceso a automatizar', type: 'textarea', required: true },
    ],
    tags: ['costo-beneficio', 'automatización', 'ROI', 'análisis'],
  },
  {
    id: 'cos-06',
    title: 'Comparativa de proveedores de IA gratuitos',
    category: 'costos',
    description: 'Compara límites gratuitos de NVIDIA NIM, Groq, Google AI Studio y OpenRouter.',
    template:
      'Compara los planes gratuitos de: {{proveedores}}.\n\nEntregable: 1) Tabla comparativa (RPM, RPD, contexto, modelos), 2) Mejores modelos gratuitos por caso de uso, 3) Limitaciones ocultas, 4) Estrategia de uso combinado, 5) Cuándo pasar a plan de pago, 6) Recomendación de proveedor principal.',
    fields: [
      { name: 'proveedores', label: 'Proveedores a comparar', type: 'select', options: ['Todos (NVIDIA, Groq, Google, OpenRouter)', 'Subconjunto'], required: true },
    ],
    tags: ['proveedores', 'gratuitos', 'comparativa', 'límites'],
  },
  {
    id: 'cos-07',
    title: 'Monitor de costo en tiempo real',
    category: 'costos',
    description: 'Crea un monitor que registre y alerte sobre el gasto de IA.',
    template:
      'Crea un monitor de costo para: {{sistema}}.\n\nEntregable: 1) Registro de costo por request, 2) Gasto acumulado día/mes, 3) Umbral de alerta de gasto, 4) Notificación al superar umbral, 5) Reporte diario, 6) Exportación de datos (CSV), 7) Integración con proveedores.',
    fields: [
      { name: 'sistema', label: 'Sistema o agente', type: 'textarea', required: true },
    ],
    tags: ['monitor', 'gasto', 'alerta', 'reporte'],
  },
  {
    id: 'cos-08',
    title: 'Optimizador de prompts para reducir tokens',
    category: 'costos',
    description: 'Reescribe prompts para ser más concisos sin perder calidad.',
    template:
      'Optimiza el siguiente prompt para reducir consumo de tokens: {{promptOriginal}}.\n\nEntregable: 1) Prompt optimizado (más corto, mismo significado), 2) Reducción estimada de tokens (%), 3) Cambios realizados, 4) Riesgo de pérdida de calidad, 5) Prueba de equivalencia (antes/después).',
    fields: [
      { name: 'promptOriginal', label: 'Prompt a optimizar', type: 'textarea', required: true },
    ],
    tags: ['optimización', 'tokens', 'prompt', 'conciso'],
  },
  // DESPLIEGUE (6 prompts)
  {
    id: 'des-01',
    title: 'Despliegue en GitHub Pages',
    category: 'despliegue',
    description: 'Despliega una aplicación web estática en GitHub Pages mediante API.',
    template:
      'Despliega el siguiente proyecto en GitHub Pages: {{repositorio}}.\n\nEntregable: 1) Pasos para subir el código, 2) Activar GitHub Pages por API, 3) URL pública resultante, 4) Configuración de dominio personalizado opcional, 5) Verificación de despliegue, 6) Problemas comunes y solución.',
    fields: [
      { name: 'repositorio', label: 'Repositorio GitHub', type: 'text', placeholder: 'usuario/repo', required: true },
    ],
    tags: ['GitHub Pages', 'despliegue', 'estático', 'hosting gratuito'],
  },
  {
    id: 'des-02',
    title: 'Despliegue de aplicación descargable (.apk / .exe)',
    category: 'despliegue',
    description: 'Genera workflows para compilar apps móviles y de escritorio en la nube.',
    template:
      'Crea un pipeline de despliegue para generar app descargable: {{tipoApp}}.\n\nEntregable: 1) Código de la app (Capacitor o Electron), 2) Workflow GitHub Actions (.yml), 3) Compilación en la nube, 4) Publicación en Releases, 5) Enlace de descarga directa, 6) Auto-actualizador por etiqueta v*, 7) Instrucciones de instalación.',
    fields: [
      { name: 'tipoApp', label: 'Tipo de aplicación', type: 'select', options: ['Android (Capacitor)', 'Windows (Electron)', 'Ambas'], required: true },
    ],
    tags: ['aplicación descargable', 'APK', 'EXE', 'GitHub Actions', 'auto-actualización'],
  },
  {
    id: 'des-03',
    title: 'Etiquetado yリリース (releases) versionadas',
    category: 'despliegue',
    description: 'Gestiona etiquetas v*, changelog automático y publicación de releases.',
    template:
      'Crea un sistema de versionado para: {{proyecto}}.\n\nEntregable: 1) Esquema de versionado semántico (v1.0.0), 2) Script de creación de etiqueta, 3) Generación de changelog automático, 4) Publicación en GitHub Releases, 5) Adjuntos (binarios, artifacts), 6) Notificación de nueva versión, 7) Retroceso (rollback) si es necesario.',
    fields: [
      { name: 'proyecto', label: 'Nombre del proyecto', type: 'text', required: true },
    ],
    tags: ['versionado', 'etiquetas', 'releases', 'changelog'],
  },
  {
    id: 'des-04',
    title: 'Pipeline CI/CD con GitHub Actions',
    category: 'despliegue',
    description: 'Crea workflows de integración y despliegue continuo (test, build, deploy).',
    template:
      'Crea un pipeline CI/CD para: {{proyecto}}.\n\nEntregable: 1) Workflow de pruebas automáticas, 2) Workflow de build, 3) Workflow de despliegue a staging/producción, 4) Secretos y variables de entorno, 5) Condiciones de despliegue (rama main, etiqueta), 6) Rollback automático, 7) Notificaciones (Slack/Email).',
    fields: [
      { name: 'proyecto', label: 'Tipo de proyecto', type: 'select', options: ['React/Vite', 'Node.js', 'Python', 'Go', 'Electron', 'Capacitor'], required: true },
    ],
    tags: ['CI/CD', 'GitHub Actions', 'pipeline', 'automatización'],
  },
  {
    id: 'des-05',
    title: 'Despliegue de agente autónomo (24/7)',
    category: 'despliegue',
    description: 'Despliega un agente que funcione incluso con la PC apagada (GitHub Actions + webhooks).',
    template:
      'Despliega un agente autónomo para: {{tareaAgente}}.\n\nEntregable: 1) Código del agente con máquina de estados, 2) Programación (cron o webhook), 3) Persistencia de estado, 4) Manejo de errores y reintentos, 5) Notificaciones de resultado, 6) Logs de ejecución, 7) Apagado seguro y reinicio.',
    fields: [
      { name: 'tareaAgente', label: 'Tarea del agente', type: 'textarea', required: true },
    ],
    tags: ['agente autónomo', '24/7', 'webhook', 'cron'],
  },
  {
    id: 'des-06',
    title: 'Auto-actualización de aplicación',
    category: 'despliegue',
    description: 'Configura auto-actualización de apps mediante etiquetas GitHub y electron-updater / Capacitor.',
    template:
      'Configura auto-actualización para: {{tipoApp}}.\n\nEntregable: 1) Detección de nueva etiqueta v*, 2) Descarga de binario desde Releases, 3) Instalación silenciosa, 4) electron-updater o Capacitor update, 5) Fallback a versión anterior, 6) Notificación al usuario, 7) Pruebas de actualización.',
    fields: [
      { name: 'tipoApp', label: 'Tipo de aplicación', type: 'select', options: ['Electron (Windows)', 'Capacitor (Android)', 'Ambas'], required: true },
    ],
    tags: ['auto-actualización', 'etiquetas', 'binarios', 'updater'],
  },
  // MULTIAGENTE (4 prompts)
  {
    id: 'mul-01',
    title: 'Orquestador de agentes colaborativos',
    category: 'multiagente',
    description: 'Coordina varios agentes especializados para completar una tarea compleja.',
    template:
      'Diseña un orquestador de agentes para: {{tareaCompleja}}.\n\nEntregable: 1) Agentes especializados y sus roles, 2) Flujo de trabajo (secuencial o paralelo), 3) Comunicación entre agentes, 4) Punto de sincronización, 5) Manejo de conflictos, 6) Resultado final consolidado, 7) Diagrama Mermaid del flujo.',
    fields: [
      { name: 'tareaCompleja', label: 'Tarea compleja a resolver', type: 'textarea', required: true },
    ],
    tags: ['orquestador', 'colaboración', 'agentes especializados', 'flujo'],
  },
  {
    id: 'mul-02',
    title: 'Sistema de debate entre agentes',
    category: 'multiagente',
    description: 'Múltiples agentes debaten una propuesta antes de llegar a consenso.',
    template:
      'Crea un sistema de debate para: {{propuesta}}.\n\nEntregable: 1) Agentes con posturas diferentes (a favor, en contra, neutral), 2) Rondas de debate, 3) Reglas de turno, 4) Criterio de consenso, 5) Votación final, 6) Informe del debate, 7) Ejemplo de conversación.',
    fields: [
      { name: 'propuesta', label: 'Propuesta a debatir', type: 'textarea', required: true },
    ],
    tags: ['debate', 'consenso', 'múltiples agentes', 'votación'],
  },
  {
    id: 'mul-03',
    title: 'Pipeline de revisión de código multi-agente',
    category: 'multiagente',
    description: 'Varios agentes revisan código desde perspectivas diferentes (seguridad, rendimiento, estilo).',
    template:
      'Crea un pipeline de revisión de código para: {{repositorio}}.\n\nEntregable: 1) Agentes revisores (seguridad, rendimiento, estilo, pruebas), 2) Orden de revisión, 3) Criterios por agente, 4) Consolidación de hallazgos, 5) Aprobación o rechazo, 6) Comentarios automáticos en PR, 7) Ejemplo de reporte.',
    fields: [
      { name: 'repositorio', label: 'Repositorio o lenguaje', type: 'text', required: true },
    ],
    tags: ['revisión de código', 'PR', 'seguridad', 'estilo'],
  },
  {
    id: 'mul-04',
    title: 'Sistema de tareas distribuidas entre agentes',
    category: 'multiagente',
    description: 'Distribuye subtareas entre agentes y agrega los resultados.',
    template:
      'Crea un distribuidor de tareas para: {{proyecto}}.\n\nEntregable: 1) Descomposición en subtareas, 2) Asignación a agentes según capacidad, 3) Ejecución paralela, 4) Agregación de resultados, 5) Manejo de fallos de subtarea, 6) Resultado final, 7) Métricas de eficiencia.',
    fields: [
      { name: 'proyecto', label: 'Proyecto o objetivo', type: 'textarea', required: true },
    ],
    tags: ['tareas distribuidas', 'paralelismo', 'agregación', 'eficiencia'],
  },
];

export const PROMPT_CATEGORY_LABELS: Record<PromptCategory, string> = {
  arquitectura: 'Arquitectura',
  herramientas: 'Herramientas',
  memoria: 'Memoria',
  evaluacion: 'Evaluación',
  guardrails: 'Guardrails',
  costos: 'Costos',
  despliegue: 'Despliegue',
  multiagente: 'Multiagente',
};

export function countPromptsByCategory(): Record<PromptCategory, number> {
  const counts: Record<PromptCategory, number> = {
    arquitectura: 0,
    herramientas: 0,
    memoria: 0,
    evaluacion: 0,
    guardrails: 0,
    costos: 0,
    despliegue: 0,
    multiagente: 0,
  };
  for (const p of PRODUCTION_PROMPTS) {
    counts[p.category] = (counts[p.category] ?? 0) + 1;
  }
  return counts;
}
