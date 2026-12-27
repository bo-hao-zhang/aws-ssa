# Guía Maestra de Estudio – AWS Certified Solutions Architect Associate (SAA-C03)

Documento centralizado en español con toda la teoría, conceptos clave, comparativas entre servicios y trucos de examen extraídos de las preguntas de **Skill Builder** y **Tutorials Dojo**.

---

## 📑 Índice

- [1. Domain 1: Design Secure Architectures (30%)](#1-domain-1-design-secure-architectures-30)
  - [IAM, Políticas y Control de Acceso](#iam-políticas-y-control-de-acceso)
  - [Seguridad de Red y Perímetro (VPC, SG, NACL, WAF, CloudFront)](#seguridad-de-red-y-perímetro-vpc-sg-nacl-waf-cloudfront)
  - [Cifrado y Gestión de Claves (KMS, S3, KMS Keys)](#cifrado-y-gestión-de-claves-kms-s3-kms-keys)
- [2. Domain 2: Design Resilient Architectures (26%)](#2-domain-2-design-resilient-architectures-26)
  - [Desacoplamiento y Mensajería (SQS, SNS, EventBridge)](#desacoplamiento-y-mensajería-sqs-sns-eventbridge)
  - [Alta Disponibilidad, Multi-AZ y Multi-Región](#alta-disponibilidad-multi-az-y-multi-región)
  - [Almacenamiento y Copias de Seguridad](#almacenamiento-y-copias-de-seguridad)
- [3. Domain 3: Design High-Performing Architectures (24%)](#3-domain-3-design-high-performing-architectures-24)
  - [Cómputo, Escalado y Balanceo de Carga (EC2, ECS, Lambda, ALB/NLB)](#cómputo-escalado-y-balanceo-de-carga-ec2-ecs-lambda-albnlb)
  - [Almacenamiento de Alto Rendimiento (EBS, EFS, FSx, S3)](#almacenamiento-de-alto-rendimiento-ebs-efs-fsx-s3)
  - [Caché, CDN y Bases de Datos (ElastiCache, CloudFront, RDS, DynamoDB)](#caché-cdn-y-bases-de-datos-elasticache-cloudfront-rds-dynamodb)
- [4. Domain 4: Design Cost-Optimized Architectures (20%)](#4-domain-4-design-cost-optimized-architectures-20)
  - [Modelos de Compra y Facturación (EC2, EBS, EIP, Transferencia)](#modelos-de-compra-y-facturación-ec2-ebs-eip-transferencia)
  - [Optimización de Almacenamiento y Bases de Datos](#optimización-de-almacenamiento-y-bases-de-datos)

---

## 1. Domain 1: Design Secure Architectures (30%)

### IAM, Políticas y Control de Acceso

*(Aquí iremos añadiendo la teoría de IAM, Roles, Políticas, STS, Organizations, etc.)*

### Seguridad de Red y Perímetro (VPC, SG, NACL, WAF, CloudFront)

*(Aquí iremos añadiendo la teoría de VPC, Subnets, VPC Endpoints, Security Groups, NACLs, WAF, Shield, etc.)*

### Cifrado y Gestión de Claves (KMS, S3, KMS Keys)

*(Aquí iremos añadiendo la teoría de SSE-S3, SSE-KMS, SSE-C, Secrets Manager, Parameter Store, etc.)*

---

## 2. Domain 2: Design Resilient Architectures (26%)

### Desacoplamiento y Mensajería (SQS, SNS, EventBridge)

#### Amazon SQS (Simple Queue Service)

**¿Qué es y para qué sirve?**
Es un servicio de **colas de mensajes totalmente gestionado** que permite **desacoplar** y escalar microservicios, sistemas distribuidos y aplicaciones serverless.
- Funciona con modelo **Pull (sondeo)**: el productor envía mensajes a la cola y los consumidores (instancias EC2, contenedores ECS, AWS Lambda) consultan (*poll*) la cola para recogerlos, procesarlos y borrarlos (`DeleteMessage`).
- **Tamaño máximo de mensaje:** **256 KB** (si necesitas enviar archivos grandes como fotos o vídeos, se usa **Amazon S3** + el *SQS Extended Client* o se envía en SQS solo la referencia/URL al objeto en S3).
- **Retención de mensajes:** por defecto **4 días** (configurable desde **1 minuto hasta 14 días**).

##### 1. Tipos de colas: Standard vs. FIFO

| Característica | SQS Standard Queue | SQS FIFO Queue (First-In, First-Out) |
| :--- | :--- | :--- |
| **Orden de mensajes** | *Best-effort* (casi ordenado, pero no garantizado) | **Estricto** (orden garantizado por `MessageGroupId`) |
| **Entrega** | *At-least-once* (al menos una vez; puede haber duplicados) | *Exactly-once* (una sola vez, sin duplicados durante 5 min) |
| **Rendimiento (Throughput)** | Prácticamente **ilimitado** | Limitado: 300 msg/s sin batching (3.000 msg/s con batching; mayor con *High Throughput mode*) |
| **Nombre de la cola** | Cualquier nombre válido | Debe terminar obligatoriamente en **`.fifo`** |
| **Uso / Cuándo elegirla** | Máximo rendimiento y la app tolera duplicados o desorden | Operaciones financieras, comandos secuenciales o cero duplicados |

*Nota sobre FIFO:* Usa **`MessageGroupId`** (obligatorio; garantiza orden estricto dentro de cada grupo) y **`MessageDeduplicationId`** (o deduplicación basada en contenido durante 5 minutos).

##### 2. Priorización en SQS (Paid vs. Free)
- **Regla clave:** Amazon SQS **no tiene prioridad nativa de mensajes dentro de una misma cola**.
- **Cómo implementarlo:** Se crean **dos colas separadas** (una para usuarios de pago y otra para gratuitos) y se configura la **aplicación consumidora** (por ejemplo, en EC2) para que haga polling primero de la cola prioritaria (*paid*) y solo consulte la cola secundaria (*free*) cuando la prioritaria esté vacía o según una proporción definida.

##### 3. Visibility Timeout (Tiempo de espera de visibilidad)
- Cuando un consumidor recoge un mensaje de SQS, el mensaje **no se borra automáticamente**; queda **invisible** para otros consumidores durante el *Visibility Timeout* mientras se procesa.
- **Por defecto:** 30 segundos (rango: **0 segundos a 12 horas**).
- Si el consumidor termina, llama a `DeleteMessage`. Si falla o tarda más que el *Visibility Timeout*, el mensaje vuelve a ser visible para que otro consumidor lo intente.
- **Trampa de examen:** Poner el *Visibility Timeout* a `0` **no** da prioridad; provoca que el mensaje reaparezca inmediatamente y sea procesado varias veces por distintos workers.

##### 4. Short Polling vs. Long Polling

| Característica | Short Polling (Sondeo corto) | Long Polling (Sondeo largo) |
| :--- | :--- | :--- |
| **Configuración** | `WaitTimeSeconds = 0` (por defecto) | `WaitTimeSeconds` entre **1 y 20 segundos** (recomendado: 20 s) |
| **Cómo funciona** | Consulta solo un subconjunto de servidores y responde al instante (aunque esté vacío) | Espera hasta que llegue un mensaje o venza el tiempo antes de responder |
| **Ventaja / Uso** | Respuesta inmediata | **Reduce llamadas vacías, latencia de entrega y costes** (menos peticiones `ReceiveMessage`) |

##### 5. Delay Queues (`DelaySeconds`) vs. Visibility Timeout
- **Delay Queue (`DelaySeconds`):** Retrasa el momento en que un mensaje nuevo **se vuelve visible por primera vez** para los consumidores (**0 segundos a 15 minutos**, por defecto 0). Útil si necesitas dar tiempo a que otra operación termine antes de procesar el mensaje.
- **Diferencia clave:** *Delay Queue* retrasa la **primera lectura**; *Visibility Timeout* oculta el mensaje **después** de que alguien lo ha recogido.

##### 6. Dead-Letter Queue (DLQ)
- Cola secundaria donde SQS envía automáticamente los mensajes que no se pudieron procesar correctamente tras superar el número máximo de reintentos (`maxReceiveCount`). Sirve para aislar mensajes problemáticos (*poison pills*) y depurarlos sin bloquear la cola principal.
- **Regla de examen:** Una DLQ debe ser del **mismo tipo** que la cola origen (Standard → Standard, FIFO → FIFO) y estar en la **misma cuenta y región**.

##### 7. Auto Scaling con SQS + Seguridad
- **Auto Scaling por profundidad de cola:** Se puede escalar un **EC2 Auto Scaling Group** usando una alarma de CloudWatch sobre la métrica **`ApproximateNumberOfMessagesVisible`** (muy típico en arquitectura desacoplada).
- **Cifrado:** En tránsito con **HTTPS** y en reposo con **SSE-SQS** (gestionado por SQS) o **SSE-KMS** (AWS KMS).
- **Permisos:** Además de **IAM Policies**, existe la **SQS Queue Policy** (política basada en recursos), obligatoria para permitir que otros servicios (como **Amazon S3** o **Amazon SNS**) o cuentas externas envíen mensajes a tu cola.

##### 8. Comparativa rápida: SQS vs. SNS vs. Kinesis Data Streams

| Servicio | Modelo | Caso de uso principal |
| :--- | :--- | :--- |
| **Amazon SQS** | **Pull** (1 consumidor procesa cada mensaje) | Desacoplar productor y consumidor, absorber picos de tráfico, colas de trabajo |
| **Amazon SNS** | **Push** (Pub/Sub, 1 a muchos) | Enviar el mismo mensaje/notificación a múltiples suscriptores a la vez (Email, HTTP, Lambda, varias colas SQS) |
| **Kinesis Data Streams** | **Streaming** en tiempo real | Ingesta masiva continua de eventos con orden estricto por *Partition Key*, replay de datos y múltiples consumidores analíticos (EMR, Flink) |

##### 🎯 Palabras clave de examen (*Exam Triggers*)
- *"Desacoplar microservicios / absorber picos de tráfico / buffer antes de EC2 o RDS"* → **Amazon SQS**.
- *"Priorizar mensajes (ej. clientes de pago vs. gratuitos)"* → **Dos colas SQS separadas** + lógica de prioridad en los **consumidores** (nunca *Visibility Timeout* ni *Polling*).
- *"Orden estricto y sin duplicados"* → **SQS FIFO**.
- *"Reducir costes y respuestas vacías en SQS"* → **Long Polling** (`WaitTimeSeconds = 20`).
- *"Aislar mensajes que fallan repetidamente para no bloquear la cola"* → **Dead-Letter Queue (DLQ)**.
- *"Retrasar el inicio del procesamiento de un mensaje recién enviado"* → **Delay Queue (`DelaySeconds`, máx. 15 min)**.
- *"Escalar instancias EC2 según la carga de trabajo pendiente"* → **Auto Scaling Group + métrica SQS (`ApproximateNumberOfMessagesVisible`)**.
- *"Enviar mensajes mayores de 256 KB"* → **Guardar payload en S3 y enviar la referencia en SQS**.
- *"Enviar un evento a múltiples destinos distintos a la vez (fan-out)"* → **SNS + SQS**.

#### Amazon SNS (Simple Notification Service)

**¿Qué es y para qué sirve?**
Es un servicio de mensajería **Pub/Sub (Publicador / Suscriptor)** totalmente gestionado basado en modelo **Push**.
- Un productor publica un mensaje en un **Topic** (tema/canal) de SNS y SNS **empuja automáticamente** una copia de ese mensaje a **todos los suscriptores** apuntados a ese Topic a la vez.
- A diferencia de SQS (donde los consumidores van a buscar los mensajes y solo uno procesa cada mensaje), en SNS **no hay retención de mensajes por defecto**: si el suscriptor no está disponible (y no es una cola SQS), tras los reintentos el mensaje se descarta (salvo que configures una DLQ en la suscripción).

##### 1. Suscriptores soportados por SNS
Un Topic de SNS puede enviar mensajes a muchos destinos distintos simultáneamente:
- **Colas Amazon SQS** (el patrón más usado en arquitectura).
- **AWS Lambda** (disparar funciones serverless ante un evento).
- **Endpoints HTTP / HTTPS** (webhooks de aplicaciones propias o de terceros).
- **Email / Email-JSON** (alertas de CloudWatch, presupuestos, etc.).
- **SMS** y **Notificaciones Push móviles** (APNs, FCM).
- **Amazon Data Firehose** (para enviar eventos directamente a S3, Redshift, OpenSearch).

##### 2. SNS Standard vs. SNS FIFO

| Característica | SNS Standard | SNS FIFO |
| :--- | :--- | :--- |
| **Orden y duplicados** | Sin orden estricto garantizado; entrega *at-least-once* | **Orden estricto** y **deduplicación** (5 min, por ID o contenido) |
| **Suscriptores permitidos** | Todos (SQS Standard, Lambda, HTTP/S, Email, SMS, Firehose) | **Solo colas SQS FIFO** |
| **Nombre del Topic** | Cualquier nombre válido | Debe terminar en **`.fifo`** |
| **Uso típico** | Alertas, notificaciones, fan-out general | Eventos financieros o de inventario que requieren orden exacto hacia múltiples colas SQS FIFO |

##### 3. Patrón Fan-Out (SNS + múltiples colas SQS) — ⭐ Muy preguntado
- **Problema:** S3 (o una app de pedidos) solo permite enviar un evento a un destino o quieres que varios microservicios independientes (Facturación, Envío, Analítica) procesen el **mismo evento**, pero cada uno a su ritmo y sin perder datos si uno se cae.
- **Solución:** El productor publica **una sola vez** en un **SNS Topic**, y a ese Topic se suscriben **varias colas SQS** (una por microservicio). Así combinas el reparto 1-a-muchos de SNS con la durabilidad y desacoplamiento de SQS.

##### 4. Message Filtering (Filtrado de mensajes)
- Permite poner una **política de filtro en JSON** en cada suscripción del Topic.
- Así, aunque se publiquen muchos tipos de mensajes en el mismo Topic (ej. `"tipo": "compra"` y `"tipo": "cancelacion"`), cada suscriptor recibe **únicamente** los mensajes que cumplen su filtro, sin tener que escribir código de filtrado en Lambda/EC2 ni pagar por procesar mensajes que no necesita.

##### 5. Seguridad y Permisos
- **Cifrado en tránsito:** HTTPS por defecto.
- **Cifrado en reposo:** Integración con **AWS KMS** (SSE).
- **Control de acceso:**
  - **IAM Policies:** controlan qué usuarios/roles pueden publicar o suscribirse.
  - **SNS Topic Policy (basada en recursos):** necesaria cuando otro servicio de AWS (como **Amazon S3**, **CloudWatch Alarms** o **EventBridge**) o **otra cuenta de AWS** necesita permisos para publicar en tu Topic.

##### 6. Comparativa rápida: SNS vs. SQS vs. EventBridge

| Servicio | Modelo | Qué hace mejor |
| :--- | :--- | :--- |
| **Amazon SNS** | **Push (Pub/Sub)** 1 a muchos | Enviar notificaciones rápidas (SMS, Email, HTTP) y hacer **Fan-Out** hacia varias colas SQS o Lambdas |
| **Amazon SQS** | **Pull (Cola)** 1 a 1 | Almacenar trabajos de forma durable y desacoplar productores de consumidores |
| **Amazon EventBridge** | **Bus de eventos** | Enrutar eventos complejos de AWS, apps propias o SaaS (Zendesk, Datadog) mediante reglas avanzadas hacia más de 20 destinos distintos |

##### 🎯 Palabras clave de examen (*Exam Triggers*)
- *"Enviar notificaciones por Email / SMS / Push móvil ante una alarma de CloudWatch"* → **Amazon SNS**.
- *"Un mismo evento (ej. subida a S3 o nuevo pedido) debe procesarse por varios sistemas independientes sin perder mensajes"* → **Patrón Fan-Out (SNS + múltiples colas SQS)**.
- *"Que cada suscriptor reciba solo un subconjunto de mensajes de un Topic sin cambiar el código"* → **SNS Message Filtering (Filter Policy)**.
- *"Orden estricto en Pub/Sub hacia múltiples colas"* → **SNS FIFO + SQS FIFO**.
- *"Enrutar eventos de servicios SaaS o reglas complejas entre servicios AWS"* → **Amazon EventBridge** (antes que SNS).

### Alta Disponibilidad, Multi-AZ y Multi-Región

*(Aquí iremos añadiendo la teoría de Multi-AZ, Read Replicas, Route 53, Auto Scaling, DR strategies, etc.)*

### Almacenamiento y Copias de Seguridad

*(Aquí iremos añadiendo la teoría de S3 CRR/SRR, Versioning, Object Lock/WORM, AWS Backup, Storage Gateway, etc.)*

---

## 3. Domain 3: Design High-Performing Architectures (24%)

### Cómputo, Escalado y Balanceo de Carga (EC2, ECS, Lambda, ALB/NLB)

#### Amazon API Gateway
**¿Qué es y para qué sirve?**
Es un servicio **totalmente gestionado y serverless** para crear, publicar, asegurar y escalar APIs (REST, HTTP y WebSocket) que actúan como "puerta de entrada" (*front door*) hacia tu backend.
- **Integración directa con servicios AWS (AWS Service Integration):** API Gateway puede enviar peticiones directamente a **AWS Lambda**, **Amazon SQS**, **Amazon SNS**, **Kinesis** o **Step Functions** sin necesidad de poner un servidor EC2 en medio.
- **Funciones clave para el examen:**
  - **Throttling / Rate Limiting:** protege el backend limitando peticiones por segundo.
  - **Caché de respuestas** (en REST API) para reducir carga al backend.
  - **Autenticación/Autorización:** IAM, Amazon Cognito o Lambda Authorizers.
  - **CORS:** necesario si un front-end alojado en otro dominio (ej. S3) llama a tu API.

| Tipo de API Gateway | Cuándo elegirlo |
| :--- | :--- |
| **HTTP API** | APIs REST sencillas con Lambda o backends HTTP: **más barata (~70% menos)** y menor latencia |
| **REST API** | Cuando necesitas funciones avanzadas: caché integrada, WAF, API Keys/Usage Plans o integración directa con servicios AWS (como **SQS**) |
| **WebSocket API** | Comunicación bidireccional en tiempo real (chats, paneles en vivo, juegos) |

#### EC2 Auto Scaling Groups (ASG)
**¿Qué es y para qué sirve?**
Un **Auto Scaling Group** añade o elimina instancias EC2 automáticamente según la demanda, manteniendo la capacidad deseada (mínimo, deseado, máximo) y reemplazando instancias defectuosas.
- Usa un **Launch Template** (plantilla de lanzamiento: AMI, tipo de instancia, Security Groups, User Data).
- **Políticas de escalado principales:**
  - **Target Tracking (Seguimiento de objetivo):** La más sencilla y recomendada (ej. *"mantener CPU media al 50%"* o *"mantener X mensajes por instancia en SQS"*).
  - **Step / Simple Scaling:** Reglas del tipo *"si CPU > 80%, añade 2 instancias"*.
  - **Scheduled Scaling:** Escalar a horas fijas conocidas (ej. lunes a las 9:00 AM).
  - **Predictive Scaling:** Usa Machine Learning para anticipar picos recurrentes.
- **Escalado por cola SQS:** Para arquitecturas desacopladas, se escala el ASG usando la métrica **`ApproximateNumberOfMessagesVisible`** (profundidad/longitud de la cola) o la relación *backlog per instance*.

##### 🎯 Palabras clave de examen (*Exam Triggers*)
- *"Front-end estático enviando peticiones a SQS sin servidor intermedio"* → **Amazon API Gateway → SQS**.
- *"Backend en EC2 que escale según el trabajo pendiente"* → **Auto Scaling Group + métrica de profundidad de cola SQS**.
- *"API barata y rápida solo con Lambda/HTTP"* → **API Gateway HTTP API**; si pide caché, API Keys o integración directa a SQS → **REST API**.

### Almacenamiento de Alto Rendimiento (EBS, EFS, FSx, S3)

#### Amazon S3 – Static Website Hosting (Alojamiento web estático)
**¿Qué es y para qué sirve?**
Permite servir archivos estáticos (**HTML, CSS, JavaScript, imágenes, fuentes**) directamente desde un bucket de **Amazon S3** sin necesidad de mantener ningún servidor web EC2.
- **Ventajas:** Serverless (cero administración), escalabilidad prácticamente ilimitada ante picos de tráfico, 99,999999999% (11 nueves) de durabilidad y coste muy bajo (solo pagas por almacenamiento y transferencia).
- **Limitación importante:** Solo sirve **contenido estático** (en el navegador del usuario); no ejecuta código de servidor (PHP, Python, Node.js en servidor).
- **Nota de seguridad/rendimiento:** El endpoint nativo de S3 Static Website Hosting solo soporta **HTTP**. Si el examen pide **HTTPS con dominio propio**, menor latencia global o mantener el bucket **privado**, se coloca **Amazon CloudFront** delante con **OAC (Origin Access Control)**.

##### 🎯 Palabras clave de examen (*Exam Triggers*)
- *"Desacoplar y escalar un front-end estático que hoy corre en EC2"* → **Mover el front-end estático a Amazon S3**.
- *"Web estática en S3 con HTTPS y caché global sin hacer público el bucket"* → **S3 + CloudFront (OAC)**.

### Caché, CDN y Bases de Datos (ElastiCache, CloudFront, RDS, DynamoDB)

*(Aquí iremos añadiendo la teoría de ElastiCache Redis vs Memcached, CloudFront, RDS Enhanced Monitoring, DynamoDB, etc.)*

---

## 4. Domain 4: Design Cost-Optimized Architectures (20%)

### Modelos de Compra y Facturación (EC2, EBS, EIP, Transferencia)

*(Aquí iremos añadiendo la teoría de instancias paradas vs terminadas, costes de EBS/EIP, On-Demand vs Reserved vs Spot vs Savings Plans, Data Transfer, etc.)*

### Optimización de Almacenamiento y Bases de Datos

*(Aquí iremos añadiendo la teoría de S3 Storage Classes, Lifecycle Policies, Intelligent-Tiering, etc.)*
