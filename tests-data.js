// Auto-generated from source markdown files in tutorials-dojo/ and skill-builder/
// and enriched with Spanish SAA-C03 mentor metadata (domain, services, hint, explanation, promptAfter).
window.AWS_TESTS_DATA = [
  {
    "id": "dojo-free",
    "name": "Tutorials Dojo – Free Tier",
    "shortName": "Tutorials Dojo",
    "sourceFile": "tutorials-dojo/dojo-preguntas-freeTier.md",
    "description": "15 preguntas de práctica SAA-C03 (Free Tier).",
    "questions": [
      {
        "id": "dojo-1",
        "number": 1,
        "title": "S3 Cross-Region Replication (CRR)",
        "category": "CSAA – Design Resilient Architectures",
        "domain": "D2",
        "services": [
          "S3",
          "CRR",
          "Versioning"
        ],
        "prompt": "A Solutions Architect is trying to enable Cross-Region Replication to an Amazon S3 bucket but this option is disabled. The bucket has been configured with a Multi-Region Access Point to manage incoming requests.\n\nWhich of the following options is a valid reason for this?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "This is a premium feature which is only for AWS Enterprise accounts."
          },
          {
            "key": "B",
            "text": "In order to use the Cross-Region Replication feature in S3, you need to first enable versioning on the bucket."
          },
          {
            "key": "C",
            "text": "The Cross-Region Replication feature is only available for S3 – Infrequent Access."
          },
          {
            "key": "D",
            "text": "The Cross-Region Replication feature is only available for S3 – One Zone-IA."
          }
        ],
        "correctKeys": [
          "B"
        ],
        "hint": "Piensa en el requisito previo obligatorio que Amazon S3 exige en el bucket antes de poder rastrear y replicar cambios de objetos entre Regiones.",
        "explanation": "Para habilitar Cross-Region Replication (CRR) en Amazon S3 es obligatorio activar primero S3 Versioning en los buckets de origen y destino; por eso la opción aparece deshabilitada. Trigger de examen: replicación S3 (CRR/SRR) → exige Versioning. Los distractores son falsos porque CRR no requiere plan Enterprise ni está restringido a S3 Standard-IA o One Zone-IA."
      },
      {
        "id": "dojo-2",
        "number": 2,
        "title": "Custom Messaging Service + Amazon EMR",
        "category": "CSAA – Design High-Performing Architectures",
        "domain": "D3",
        "services": [
          "Kinesis Data Streams",
          "EMR",
          "SQS"
        ],
        "prompt": "A company plans to develop a custom messaging service that will be used to train an AI for an automatic response feature. The service is expected to receive thousands of messages per day, all of which will be processed by an Amazon EMR cluster. It is crucial that none of the messages are lost, no duplicates are produced, and that the messages are processed in EMR in the same order as arrival.\n\nWhich of the following options can satisfy the given requirement?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Set up an Amazon SNS Topic to handle the messages."
          },
          {
            "key": "B",
            "text": "Create an Amazon Data Firehose to handle the messages."
          },
          {
            "key": "C",
            "text": "Set up an Amazon SQS standard queue and configure a dead-letter queue (DLQ) to handle failed messages."
          },
          {
            "key": "D",
            "text": "Create an Amazon Kinesis Data Stream to collect the messages."
          }
        ],
        "correctKeys": [
          "D"
        ],
        "hint": "Fíjate en los tres requisitos clave juntos: sin pérdida de mensajes, sin duplicados, en orden de llegada y procesados por un clúster Amazon EMR.",
        "explanation": "Amazon Kinesis Data Streams ingiere datos en streaming en tiempo real de forma duradera, mantiene el orden dentro de cada shard y se integra nativamente con Amazon EMR para procesamiento secuencial. Trigger de examen: streaming ordenado + EMR/analytics sin pérdida ni duplicados → Kinesis Data Streams. SNS no almacena ni garantiza orden por sí solo, Data Firehose entrega en lotes (near real-time) sin permitir consumidores EMR directos sobre el stream, y SQS Standard no garantiza orden ni ausencia de duplicados."
      },
      {
        "id": "dojo-3",
        "number": 3,
        "title": "Private Communication Between Two Custom VPCs (Select TWO)",
        "category": "CSAA – Design Secure Architectures",
        "domain": "D1",
        "services": [
          "VPC Peering",
          "Route Tables",
          "VPC"
        ],
        "prompt": "An operations team has an application running on EC2 instances inside two custom VPCs. The VPCs are located in the Ohio and N.Virginia Region respectively. The team wants to transfer data between the instances without traversing the public internet.\n\nWhich combination of steps will achieve this? (Select TWO.)",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 2,
        "options": [
          {
            "key": "A",
            "text": "Launch a NAT Gateway in the public subnet of each VPC."
          },
          {
            "key": "B",
            "text": "Create an Egress-only Internet Gateway."
          },
          {
            "key": "C",
            "text": "Set up a VPC peering connection between the VPCs."
          },
          {
            "key": "D",
            "text": "Re-configure the route table’s target and destination of the instances’ subnet."
          },
          {
            "key": "E",
            "text": "Deploy a VPC endpoint on each region to enable a private connection."
          }
        ],
        "correctKeys": [
          "C",
          "D"
        ],
        "hint": "Comunicar dos VPCs de forma privada entre Regiones distintas requiere primero crear el enlace directo entre ellas y luego decirle al tráfico por dónde salir.",
        "explanation": "Inter-Region VPC Peering permite enrutar tráfico de forma privada entre VPCs de distintas Regiones a través del backbone de AWS sin pasar por Internet público. Además de crear la conexión de peering, es indispensable actualizar las route tables de las subredes implicadas para apuntar el CIDR remoto al peering connection (`pcx-`). NAT Gateway y Egress-only IGW son solo para salida a Internet (IPv4/IPv6), y un VPC endpoint conecta con servicios AWS/PrivateLink, no une directamente dos VPCs."
      },
      {
        "id": "dojo-4",
        "number": 4,
        "title": "ALB + Path/Host-based Routing + gRPC",
        "category": "CSAA – Design Resilient Architectures",
        "domain": "D2",
        "services": [
          "ALB",
          "gRPC",
          "Auto Scaling"
        ],
        "prompt": "A DevOps Engineer is required to design a cloud architecture in AWS. The Engineer is planning to develop a highly available and fault-tolerant architecture consisting of an Elastic Load Balancer and an Auto Scaling group of EC2 instances deployed across multiple Availability Zones. This will be used by an online accounting application that requires path-based routing, host-based routing, and bi-directional streaming using Remote Procedure Call (gRPC).\n\nWhich configuration will satisfy the given requirement?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Configure a Network Load Balancer in front of the auto-scaling group. Use a UDP listener for routing."
          },
          {
            "key": "B",
            "text": "Configure a Gateway Load Balancer in front of the auto-scaling group. Ensure that the IP Listener Routing uses the GENEVE protocol on port 6081 to allow gRPC response traffic."
          },
          {
            "key": "C",
            "text": "Configure a Network Load Balancer in front of the auto-scaling group. Create an AWS Global Accelerator accelerator and set the load balancer as an endpoint."
          },
          {
            "key": "D",
            "text": "Configure an Application Load Balancer in front of the auto-scaling group. Select gRPC as the protocol version."
          }
        ],
        "correctKeys": [
          "D"
        ],
        "hint": "Identifica qué balanceador opera en capa 7 (HTTP/HTTPS) para soportar enrutamiento por path/host y además admite tráfico gRPC nativamente.",
        "explanation": "Application Load Balancer (ALB) opera en capa 7 y soporta enrutamiento basado en path y host, además del protocolo gRPC para streaming bidireccional sobre HTTP/2. Trigger de examen: path/host-based routing o gRPC → ALB. Network Load Balancer (NLB) trabaja en capa 4 (no enruta por path/host ni usa UDP para gRPC), y Gateway Load Balancer (GWLB) se usa con GENEVE (puerto 6081) para appliances de seguridad de terceros, no para aplicaciones web gRPC."
      },
      {
        "id": "dojo-5",
        "number": 5,
        "title": "IAM Policy for AWS Lambda (Explicit Deny by IP)",
        "category": "CSAA – Design Secure Architectures",
        "domain": "D1",
        "services": [
          "IAM",
          "Lambda"
        ],
        "prompt": "A company is using AWS IAM to manage access to AWS services. The Solutions Architect of the company created the following IAM policy for AWS Lambda:",
        "codeBlock": "{\n  \"Version\": \"2012-10-17\",\n  \"Statement\": [\n    {\n      \"Effect\": \"Allow\",\n      \"Action\": [\n        \"lambda:CreateFunction\",\n        \"lambda:DeleteFunction\"\n      ],\n      \"Resource\": \"*\"\n    },\n    {\n      \"Effect\": \"Deny\",\n      \"Action\": [\n        \"lambda:CreateFunction\",\n        \"lambda:DeleteFunction\",\n        \"lambda:InvokeFunction\",\n        \"lambda:TagResource\"\n      ],\n      \"Resource\": \"*\",\n      \"Condition\": {\n        \"IpAddress\": {\n          \"aws:SourceIp\": \"187.5.104.11/32\"\n        }\n      }\n    }\n  ]\n}",
        "promptAfter": "Which of the following options is allowed by this policy?",
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Create an AWS Lambda function using the 187.5.104.11/32 address."
          },
          {
            "key": "B",
            "text": "Delete an AWS Lambda function using the 187.5.104.11/32 address."
          },
          {
            "key": "C",
            "text": "Create an AWS Lambda function using the 100.220.0.11/32 address."
          },
          {
            "key": "D",
            "text": "Delete an AWS Lambda function from any network address."
          }
        ],
        "correctKeys": [
          "C"
        ],
        "hint": "En la evaluación de políticas IAM, recuerda la regla de oro cuando coexisten un Allow y un Deny para la misma acción y condición.",
        "explanation": "En IAM un Explicit Deny siempre prevalece sobre cualquier Allow. El segundo bloque deniega `lambda:CreateFunction` y `lambda:DeleteFunction` solo cuando `aws:SourceIp` coincide con `187.5.104.11/32`; por tanto, cualquier petición de creación desde otra IP como `100.220.0.11/32` sí queda permitida por el primer statement Allow. Las acciones desde `187.5.104.11/32` quedan bloqueadas y afirmar que se puede borrar desde cualquier red ignora ese Deny explícito."
      },
      {
        "id": "dojo-6",
        "number": 6,
        "title": "AWS Storage Gateway + iSCSI + On-Premises Analytics",
        "category": "CSAA – Design Resilient Architectures",
        "domain": "D2",
        "services": [
          "Storage Gateway",
          "Volume Gateway",
          "iSCSI"
        ],
        "prompt": "A data analytics company keeps a massive volume of data stored in its on-premises data center. The company uses AWS PrivateLink through a VPC endpoint to establish private connectivity to AWS services.\n\nTo scale its storage systems, the company looking for cloud-backed storage volumes that can be mounted using Internet Small Computer System Interface (iSCSI) devices from its on-premises application servers. Its on-site data analytics application frequently accesses the latest data subsets locally, while older data is rarely accessed. The solution must minimize the need to scale the on-premises storage infrastructure while still providing the application with low-latency access to the data.\n\nWhich type of AWS Storage Gateway solution should be used to meet the above requirements?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Volume Gateway in cached mode"
          },
          {
            "key": "B",
            "text": "Tape Gateway"
          },
          {
            "key": "C",
            "text": "File Gateway"
          },
          {
            "key": "D",
            "text": "Volume Gateway in stored mode"
          }
        ],
        "correctKeys": [
          "A"
        ],
        "hint": "El enunciado menciona volúmenes montables por iSCSI, acceso frecuente a los datos recientes en local y minimizar el almacenamiento on-premises.",
        "explanation": "Volume Gateway en modo Cached expone volúmenes en la nube por iSCSI manteniendo en caché local solo los datos usados con frecuencia, mientras almacena el conjunto completo en AWS para no seguir ampliando discos on-premises. Trigger de examen: iSCSI + baja latencia local + minimizar almacenamiento físico → Volume Gateway (cached mode). Stored mode exige guardar todo el dataset en local; File Gateway usa NFS/SMB y Tape Gateway es para respaldos en cintas virtuales (VTL)."
      },
      {
        "id": "dojo-7",
        "number": 7,
        "title": "RDS Enhanced Monitoring Metrics (Select TWO)",
        "category": "CSAA – Design Resilient Architectures",
        "domain": "D2",
        "services": [
          "RDS",
          "CloudWatch",
          "Enhanced Monitoring"
        ],
        "prompt": "A company deployed an online enrollment system database on a prestigious university, which is hosted in RDS. The Solutions Architect is required to monitor the database metrics in Amazon CloudWatch to ensure the availability of the enrollment system.\n\nWhat are the enhanced monitoring metrics that Amazon CloudWatch gathers from Amazon RDS DB instances which provide more accurate information? (Select TWO.)",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 2,
        "options": [
          {
            "key": "A",
            "text": "Database Connections"
          },
          {
            "key": "B",
            "text": "CPU Utilization"
          },
          {
            "key": "C",
            "text": "Freeable Memory"
          },
          {
            "key": "D",
            "text": "RDS child processes"
          },
          {
            "key": "E",
            "text": "OS processes"
          }
        ],
        "correctKeys": [
          "D",
          "E"
        ],
        "hint": "Distingue entre métricas básicas de CloudWatch (hipervisor) y las que captura el agente de Enhanced Monitoring dentro del sistema operativo.",
        "explanation": "RDS Enhanced Monitoring instala un agente en el host que reporta métricas granulares del sistema operativo y de los procesos (incluidos `RDS child processes` y `OS processes`) con intervalos de hasta 1 segundo. Trigger de examen: granularidad a nivel OS / lista de procesos en RDS → Enhanced Monitoring. `Database Connections`, `CPU Utilization` y `Freeable Memory` son métricas estándar de CloudWatch que no requieren Enhanced Monitoring."
      },
      {
        "id": "dojo-8",
        "number": 8,
        "title": "AWS Resource Costs (Select TWO)",
        "category": "CSAA – Design Cost-Optimized Architectures",
        "domain": "D4",
        "services": [
          "EC2",
          "EBS",
          "VPC"
        ],
        "prompt": "To save costs, your manager instructed you to analyze and review the setup of your AWS cloud infrastructure. You should also provide an estimate of how much your company will pay for all of the AWS resources that they are using.\n\nIn this scenario, which of the following will incur costs? (Select TWO.)",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 2,
        "options": [
          {
            "key": "A",
            "text": "A stopped On-Demand EC2 Instance"
          },
          {
            "key": "B",
            "text": "A running EC2 Instance"
          },
          {
            "key": "C",
            "text": "Public Data Set"
          },
          {
            "key": "D",
            "text": "Using an Amazon VPC"
          },
          {
            "key": "E",
            "text": "EBS Volumes attached to stopped EC2 Instances"
          }
        ],
        "correctKeys": [
          "B",
          "E"
        ],
        "hint": "Diferencia entre recursos de red gratuitos o datos públicos y recursos de cómputo/almacenamiento que siguen aprovisionados aunque detengas la instancia.",
        "explanation": "Una instancia EC2 en ejecución se factura por cómputo mientras está encendida, y los volúmenes EBS asociados continúan incurriendo en cargos de almacenamiento aunque la instancia EC2 esté detenida (`stopped`). En cambio, la instancia On-Demand detenida no cobra cómputo, usar una Amazon VPC estándar es gratuito y los AWS Public Data Sets no cobran por el acceso al dataset en sí."
      },
      {
        "id": "dojo-9",
        "number": 9,
        "title": "Audit Logs 5-Year Retention (WORM)",
        "category": "CSAA – Design Secure Architectures",
        "domain": "D1",
        "services": [
          "S3",
          "Object Lock",
          "Versioning"
        ],
        "prompt": "A Solutions Architect is designing a monitoring application that generates audit logs of all operational activities of the company’s cloud infrastructure. The IT Security and Compliance team mandates that the application retain the logs for 5 years before the data can be deleted.\n\nHow can the Architect meet the above requirement?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Store the audit logs in an Amazon EBS volume and then take EBS snapshots every month."
          },
          {
            "key": "B",
            "text": "Store the audit logs in an Amazon EFS volume and use Network File System version 4 (NFSv4) file-locking mechanism."
          },
          {
            "key": "C",
            "text": "Store the audit logs in an Amazon S3 bucket with versioning and S3 Object Lock enabled in Compliance mode."
          },
          {
            "key": "D",
            "text": "Store the audit logs in an Amazon S3 bucket and enable Multi-Factor Authentication Delete (MFA Delete) on the S3 bucket."
          }
        ],
        "correctKeys": [
          "C"
        ],
        "hint": "Busca el mecanismo WORM (Write Once, Read Many) de AWS diseñado específicamente para cumplimiento normativo que impide borrar objetos durante un plazo fijo.",
        "explanation": "Amazon S3 Object Lock en modo Compliance con Versioning habilitado impone una retención WORM inmutable: ni siquiera el usuario root puede borrar ni sobrescribir los logs durante los 5 años fijados. Trigger de examen: retención regulatoria / logs inmutables / WORM → S3 Object Lock (Compliance mode). MFA Delete solo añade un factor extra al borrado (no impone retención temporal), los snapshots EBS no son WORM y NFSv4 file locking no garantiza retención de cumplimiento por años."
      },
      {
        "id": "dojo-10",
        "number": 10,
        "title": "Windows EC2 + FSx Startup Time & Hibernation",
        "category": "CSAA – Design Cost-Optimized Architectures",
        "domain": "D4",
        "services": [
          "EC2",
          "Hibernation",
          "FSx for Windows"
        ],
        "prompt": "A solutions architect is managing an application that runs on a Windows EC2 instance with an attached Amazon FSx for Windows File Server. To save cost, management has decided to stop the instance during off-hours and restart it only when needed. It has been observed that the application takes several minutes to become fully operational which impacts productivity.\n\nHow can the solutions architect speed up the instance’s loading time without driving the cost up?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Migrate the application to an EC2 instance with hibernation enabled."
          },
          {
            "key": "B",
            "text": "Disable the Instance Metadata Service to reduce the things that need to be loaded at startup."
          },
          {
            "key": "C",
            "text": "Enable the hibernation mode on the EC2 instance."
          },
          {
            "key": "D",
            "text": "Migrate the application to a Linux-based EC2 instance."
          }
        ],
        "correctKeys": [
          "A"
        ],
        "hint": "Para evitar arrancar Windows desde cero cada mañana, hay una función de EC2 que guarda el estado de la RAM en el volumen root… pero ojo con un detalle al activarla.",
        "explanation": "EC2 Hibernation guarda el contenido de la RAM en el volumen root EBS cifrado para reanudar rápidamente sin perder el estado de la aplicación ni pagar cómputo mientras está hibernada. Un detalle clave de examen es que Hibernation debe habilitarse al lanzar la instancia (no puede activarse sobre una instancia ya creada), por eso la solución correcta es migrar a una instancia con hibernación habilitada. Desactivar IMDS no resuelve el arranque y migrar a Linux no aplica por tratarse de una app Windows."
      },
      {
        "id": "dojo-11",
        "number": 11,
        "title": "Multiple HTTPS Domains on ALB (SNI)",
        "category": "CSAA – Design Secure Architectures",
        "domain": "D1",
        "services": [
          "ALB",
          "SNI",
          "ACM"
        ],
        "prompt": "A travel company has a suite of web applications hosted in an Auto Scaling group of On-Demand EC2 instances behind an Application Load Balancer that handles traffic from various web domains such as i-love-manila.com, i-love-boracay.com, i-love-cebu.com and many others. To improve security and lessen the overall cost, you are instructed to secure the system by allowing multiple domains to serve SSL traffic without the need to reauthenticate and reprovision your certificate everytime you add a new domain. This migration from HTTP to HTTPS will help improve their SEO and Google search ranking.\n\nWhich of the following is the most cost-effective solution to meet the above requirement?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Use a wildcard certificate to handle multiple sub-domains and different domains."
          },
          {
            "key": "B",
            "text": "Upload all SSL certificates of the domains in the ALB using the console and bind multiple certificates to the same secure listener on your load balancer. ALB will automatically choose the optimal TLS certificate for each client using Server Name Indication (SNI)."
          },
          {
            "key": "C",
            "text": "Add a Subject Alternative Name (SAN) for each additional domain to your certificate."
          },
          {
            "key": "D",
            "text": "Create a new CloudFront web distribution and configure it to serve HTTPS requests using dedicated IP addresses in order to associate your alternate domain names with a dedicated IP address in each CloudFront edge location."
          }
        ],
        "correctKeys": [
          "B"
        ],
        "hint": "Piensa en la extensión de TLS que permite asociar varios certificados independientes a un mismo listener HTTPS en un ALB sin regenerar certificados.",
        "explanation": "Server Name Indication (SNI) permite vincular múltiples certificados SSL/TLS al mismo listener HTTPS de un Application Load Balancer y servir automáticamente el certificado correcto según el dominio solicitado, sin coste extra por añadir nuevos dominios ni reemitir un certificado compartido. Un certificado wildcard solo cubre subdominios de un mismo dominio raíz; añadir SAN obliga a reemitir/reautenticar el certificado cada vez; y las IPs dedicadas de CloudFront son muy costosas (600 USD/mes)."
      },
      {
        "id": "dojo-12",
        "number": 12,
        "title": "Block Traffic from a Specific Country (Geo-blocking)",
        "category": "CSAA – Design Secure Architectures",
        "domain": "D1",
        "services": [
          "WAF",
          "ALB"
        ],
        "prompt": "A logistics company based in the USA runs its web application on a fleet of Amazon EC2 instances in an Auto Scaling group. The company uses an Application Load Balancer to distribute traffic among the EC2 instances. The company runs the same application in multiple AWS regions to cater to clients across several countries. A recent government policy has been enacted that prohibits the company from servicing a specific country.\n\nWhich of the following options is the recommended action to comply with the government requirement?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Update the Network Access Control Lists of all subnets used by the Amazon EC2 instances to “deny” all IP addresses from the specific country."
          },
          {
            "key": "B",
            "text": "Update the route tables to forward all outbound traffic to AWS Network Firewall and configure a stateful domain list rule group to block the specified country."
          },
          {
            "key": "C",
            "text": "Update the Network Access Control Lists of all subnets used by the Application Load Balancers to “deny” all IP addresses from the specific country."
          },
          {
            "key": "D",
            "text": "Create a Web ACL rule in AWS WAF to block the specified country. Associate the rule to the Application Load Balancers."
          }
        ],
        "correctKeys": [
          "D"
        ],
        "hint": "Bloquear tráfico por país entero requiere un servicio de capa 7 que mantenga listas actualizadas de geolocalización IP y se integre directo con el ALB.",
        "explanation": "AWS WAF permite crear una regla de *geo match* (geo-blocking) dentro de un Web ACL para bloquear peticiones de un país específico y asociarla directamente a los Application Load Balancers. Trigger de examen: bloquear un país / geo-blocking en ALB o CloudFront → AWS WAF. Los NACLs tienen límites reducidos de reglas y mantener manualmente rangos IP por país es inviable; Network Firewall con lista de dominios de salida no bloquea tráfico web entrante por país."
      },
      {
        "id": "dojo-13",
        "number": 13,
        "title": "Service Quotas Automatic Management + AWS User Notifications (Select TWO)",
        "category": "CSAA – Design High-Performing Architectures",
        "domain": "D3",
        "services": [
          "Service Quotas",
          "User Notifications"
        ],
        "prompt": "A company has multiple research departments that independently provision AWS resources for its projects. As resource usage continues to increase, the company wants to proactively monitor AWS service quota utilization and prevent unexpected disruptions caused by reaching service quota limits.\nThe solution must automatically monitor supported service quotas, notify cloud administrators when utilization approaches the configured thresholds, and minimize operational overhead. The company does not require automatic quota increases.\n\nWhich combination of actions should a Solutions Architect implement to meet these requirements? (Select TWO.)",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 2,
        "options": [
          {
            "key": "A",
            "text": "Query the AWS Trusted Advisor Service Limits check every 24 hours by calling the DescribeTrustedAdvisorChecks API operation. Ensure that your AWS account has a Business Support+ plan."
          },
          {
            "key": "B",
            "text": "Enable AWS Service Quotas Automatic Management in Notify Only mode to continuously monitor supported service quota utilization and identify when configured thresholds are reached."
          },
          {
            "key": "C",
            "text": "Utilize the AWS managed rule on AWS Config to monitor AWS resource service quotas. Schedule this checking using an AWS Lambda function."
          },
          {
            "key": "D",
            "text": "Create an Amazon Simple Notification Service (Amazon SNS) topic and configure it as a target for notifications."
          },
          {
            "key": "E",
            "text": "Configure AWS User Notifications with the preferred notification channels to alert cloud administrators when AWS Service Quotas Automatic Management detects quota utilization thresholds being reached."
          }
        ],
        "correctKeys": [
          "B",
          "E"
        ],
        "hint": "El enunciado exige monitoreo continuo y automático de cuotas con avisos al acercarse al umbral, sin aumentar cuotas automáticamente y con mínimo esfuerzo operativo.",
        "explanation": "AWS Service Quotas Automatic Management en modo *Notify Only* supervisa continuamente la utilización de las cuotas compatibles y detecta cuando alcanzan los umbrales sin solicitar aumentos automáticos. Combinado con AWS User Notifications, envía alertas directas por los canales elegidos con mínima carga operativa. Hacer polling diario a Trusted Advisor requiere Business Support+ y código propio, AWS Config + Lambda añade complejidad innecesaria, y SNS aislado no es la integración directa que exige este flujo administrado."
      },
      {
        "id": "dojo-14",
        "number": 14,
        "title": "ElastiCache for Memcached with Auto Discovery",
        "category": "CSAA – Design High-Performing Architectures",
        "domain": "D3",
        "services": [
          "ElastiCache",
          "Memcached",
          "ALB"
        ],
        "prompt": "A company has a fleet of running Spot EC2 instances behind an Application Load Balancer. The incoming traffic comes from various users across multiple AWS regions, and you would like to have the user’s session shared among the fleet of instances.\n\nA Solutions Architect is required to set up a distributed session management layer that will provide scalable and shared data storage for the user sessions that supports multithreaded performance. The cache layer must also detect any node failures and replace the failed ones automatically.\n\nWhich of the following would be the best choice to meet the requirement while still providing sub-millisecond latency for the users?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "AWS ELB sticky sessions"
          },
          {
            "key": "B",
            "text": "Amazon ElastiCache for Memcached with Auto Discovery"
          },
          {
            "key": "C",
            "text": "Amazon ElastiCache for Redis Global Datastore"
          },
          {
            "key": "D",
            "text": "Amazon RDS database with RDS Proxy"
          }
        ],
        "correctKeys": [
          "B"
        ],
        "hint": "Fíjate en las palabras clave: caché distribuida para sesiones, rendimiento *multithreaded*, latencia sub-milisegundo y detección/reemplazo automático de nodos.",
        "explanation": "Amazon ElastiCache for Memcached con Auto Discovery es ideal para almacenamiento efímero de sesiones compartidas con latencia sub-milisegundo, arquitectura *multithreaded* y escalado horizontal con detección automática de nodos. Trigger de examen: caché simple + multithreaded + sin persistencia/replicación → Memcached. Sticky sessions fallan cuando se interrumpen instancias Spot; Redis se elige cuando hace falta persistencia, replicación Multi-AZ o Global Datastore; y RDS con RDS Proxy no ofrece latencia sub-milisegundo."
      },
      {
        "id": "dojo-15",
        "number": 15,
        "title": "Amazon SQS Queue Prioritization (Paid vs. Free)",
        "category": "CSAA",
        "domain": "D2",
        "services": [
          "SQS",
          "S3",
          "EC2"
        ],
        "prompt": "An online photo application lets users upload photos and perform image editing operations. The application is built on Amazon EC2 instances and offers two classes of service: free and paid. Photos submitted by paid users are processed before those submitted by free users. Photos are uploaded to Amazon S3 and the job information is sent to Amazon SQS.\n\nWhich configuration should a solutions architect recommend?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Use one SQS standard queue. Set the visibility timeout of the photos from paid users to zero. Configure the application on the Amazon EC2 instances to prioritize visibility settings so photos from paid users are processed first."
          },
          {
            "key": "B",
            "text": "Use one SQS FIFO queue. Assign a higher priority to the photos from paid users so they are processed first."
          },
          {
            "key": "C",
            "text": "Use two SQS FIFO queues: one for paid users and one for free users. Set the free queue to use short polling and the paid queue to use long polling."
          },
          {
            "key": "D",
            "text": "Use two SQS standard queues: one for paid users and one for free users. Configure the application on the Amazon EC2 instances to prioritize polling for the paid queue over the free queue."
          }
        ],
        "correctKeys": [
          "D"
        ],
        "hint": "Amazon SQS no soporta prioridades de mensajes dentro de una misma cola. ¿Cómo separarías entonces dos niveles de servicio (pago vs gratis)?",
        "explanation": "Como Amazon SQS no ofrece priorización nativa de mensajes en una sola cola, la arquitectura estándar consiste en crear dos colas SQS Standard separadas (una para usuarios de pago y otra para gratuitos) y programar a los workers en EC2 para hacer polling primero de la cola de pago. Trigger de examen: priorizar mensajes en SQS → colas separadas. Las colas FIFO no tienen prioridad por mensaje ni hace falta su orden estricto aquí, y poner Visibility Timeout a 0 haría que los mensajes se reprocesaran en bucle."
      }
    ]
  },
  {
    "id": "skill-builder",
    "name": "AWS Skill Builder – Official Practice Exam",
    "shortName": "Skill Builder",
    "sourceFile": "skill-builder/official-practice-exam-saa-c03.md",
    "description": "65 preguntas del examen oficial de práctica SAA-C03.",
    "questions": [
      {
        "id": "sb-1",
        "number": 1,
        "title": "Question 1",
        "category": null,
        "domain": "D2",
        "services": [
          "SQS",
          "S3",
          "EC2"
        ],
        "prompt": "An online photo application lets users upload photos and perform image editing operations. The application is built on Amazon EC2 instances and offers two classes of service: free and paid. Photos submitted by paid users are processed before those submitted by free users. Photos are uploaded to Amazon S3 and the job information is sent to Amazon SQS.\nWhich configuration should a solutions architect recommend?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Use one SQS standard queue. Set the visibility timeout of the photos from paid users to zero. Configure the application on the Amazon EC2 instances to prioritize visibility settings so photos from paid users are processed first."
          },
          {
            "key": "B",
            "text": "Use one SQS FIFO queue. Assign a higher priority to the photos from paid users so they are processed first."
          },
          {
            "key": "C",
            "text": "Use two SQS FIFO queues: one for paid users and one for free users. Set the free queue to use short polling and the paid queue to use long polling."
          },
          {
            "key": "D",
            "text": "Use two SQS standard queues: one for paid users and one for free users. Configure the application on the Amazon EC2 instances to prioritize polling for the paid queue over the free queue."
          }
        ],
        "correctKeys": [
          "D"
        ],
        "hint": "Recuerda que una cola Amazon SQS no permite asignar prioridad a mensajes individuales. ¿Qué patrón de diseño resuelve procesar trabajos *paid* antes que *free*?",
        "explanation": "El patrón oficial en SQS para manejar prioridades es usar colas separadas: dos colas SQS Standard (una para pagos y otra para gratuitos) y configurar la aplicación en EC2 para consultar primero la cola de usuarios de pago. Una sola cola FIFO no soporta prioridad por mensaje, usar Visibility Timeout en 0 provoca reentregas duplicadas inmediatas, y mezclar short/long polling no establece prioridad entre colas."
      },
      {
        "id": "sb-2",
        "number": 2,
        "title": "Question 2",
        "category": null,
        "domain": "D4",
        "services": [
          "EC2",
          "EBS",
          "Elastic IP"
        ],
        "prompt": "A company stops a cluster of Amazon EC2 instances over a weekend. The costs decrease, but they do not drop to zero.\nWhich resources could still be generating costs? (Select TWO)",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 2,
        "options": [
          {
            "key": "A",
            "text": "AWS Auto Scaling"
          },
          {
            "key": "B",
            "text": "Regional data transfers"
          },
          {
            "key": "C",
            "text": "Amazon Elastic Block Store (Amazon EBS) volumes"
          },
          {
            "key": "D",
            "text": "Data transfer out"
          },
          {
            "key": "E",
            "text": "Elastic IP addresses"
          }
        ],
        "correctKeys": [
          "C",
          "E"
        ],
        "hint": "Al detener instancias EC2 dejas de pagar cómputo, pero ¿qué dos recursos asociados siguen generando factura mientras permanecen aprovisionados o sin asociar?",
        "explanation": "Cuando las instancias EC2 están detenidas, los volúmenes Amazon EBS siguen facturando por el almacenamiento aprovisionado y las Elastic IP addresses (IPv4 públicas) también generan costes (tanto asociadas como inactivas según las tarifas vigentes de IPv4 públicas en AWS). AWS Auto Scaling es gratuito, y al detener el tráfico desaparecen los cargos de transferencia de datos regional y de salida."
      },
      {
        "id": "sb-3",
        "number": 3,
        "title": "Question 3",
        "category": null,
        "domain": "D2",
        "services": [
          "S3",
          "API Gateway",
          "SQS",
          "Auto Scaling"
        ],
        "prompt": "A company built a food ordering application that captures user data and stores it for future analysis. The application's static front-end is deployed on an Amazon EC2 instance. The front-end application sends the requests to the backend application running on a separate EC2 instance. The backend application then stores the data in Amazon RDS.\nWhat should a solutions architect do to decouple the architecture and make it scalable?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Use Amazon S3 to serve the static front-end application and write requests to an Amazon Simple Notification Service (Amazon SNS) topic. Subscribe the backend Amazon EC2 instance HTTP/S endpoint to the topic, and process and store the data in Amazon RDS."
          },
          {
            "key": "B",
            "text": "Use Amazon S3 to serve the static front-end application and send requests to Amazon API Gateway, which writes the requests to an Amazon SQS queue. Place the backend instances in an Auto Scaling group, and scale based on the queue length to process and store the data in Amazon RDS."
          },
          {
            "key": "C",
            "text": "Use an EC2 instance to serve the static front-end application and write requests to an Amazon SQS queue. Place the backend instance in an Auto Scaling group, and scale based on the queue depth to process and store the data in Amazon RDS."
          },
          {
            "key": "D",
            "text": "Use Amazon S3 to serve the static front-end application, which sends requests to Amazon EC2 to run the backend application. The backend application will process and store the data in Amazon RDS."
          }
        ],
        "correctKeys": [
          "B"
        ],
        "hint": "Para desacoplar y escalar de verdad un front-end estático y un backend de procesamiento hacia RDS, saca los estáticos de EC2 y pon una cola duradera en medio.",
        "explanation": "Alojar el front-end estático en Amazon S3 elimina la necesidad de EC2 para servir HTML/JS/CSS; colocar API Gateway delante de una cola Amazon SQS desacopla la recepción de pedidos y absorbe picos, permitiendo que un Auto Scaling group escale según la profundidad de la cola. SNS hacia un endpoint HTTP/S acopla el backend sin buffer duradero si una instancia falla, dejar el front-end en EC2 limita escalabilidad y conectar S3 directo a EC2 no desacopla los picos."
      },
      {
        "id": "sb-4",
        "number": 4,
        "title": "Question 4",
        "category": null,
        "domain": "D1",
        "services": [
          "S3",
          "KMS",
          "SSE-KMS"
        ],
        "prompt": "A company is planning to use Amazon S3 to store images uploaded by its users. The images must be encrypted at rest in Amazon S3. The company does not want to spend time managing and rotating the keys, but it does want to control who can access those keys.\nWhat should a solutions architect use to accomplish this?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Server-Side Encryption with encryption keys stored in AWS Systems Manager Parameter Store"
          },
          {
            "key": "B",
            "text": "Server-Side Encryption with AWS KMS-Managed Keys (SSE-KMS)"
          },
          {
            "key": "C",
            "text": "Server-Side Encryption with encryption keys stored in an S3 bucket"
          },
          {
            "key": "D",
            "text": "Server-Side Encryption with Customer-Provided Keys (SSE-C)"
          }
        ],
        "correctKeys": [
          "B"
        ],
        "hint": "La empresa quiere cifrado en reposo en S3 sin gestionar ni rotar claves manualmente, pero SÍ quiere controlar quién tiene permiso para usarlas.",
        "explanation": "SSE-KMS delega el almacenamiento y la rotación de las claves en AWS KMS, al mismo tiempo que permite definir políticas de acceso y auditar cada uso de la clave mediante CloudTrail. Trigger de examen: sin gestionar rotación + control de acceso/auditoría sobre claves en S3 → SSE-KMS. SSE-C obliga al cliente a gestionar sus propias claves en cada petición, y guardar claves en Parameter Store o en un bucket S3 no son métodos soportados ni seguros para cifrado nativo de S3."
      },
      {
        "id": "sb-5",
        "number": 5,
        "title": "Question 5",
        "category": null,
        "domain": "D4",
        "services": [
          "EC2",
          "EBS",
          "Cost Explorer"
        ],
        "prompt": "A company runs an application on three very large Amazon EC2 instances in a single Availability Zone in the us-east-1 Region. Multiple 16 TB Amazon Elastic Block Store (Amazon EBS) volumes are attached to each EC2 instance. The operations team uses an AWS Lambda script triggered by a schedule-based Amazon EventBridge rule to stop the instances on evenings and weekends, and start the instances on weekday mornings.\nBefore deploying the solution, the company used the public AWS pricing documentation to estimate the overall costs of running this data warehouse solution 5 days a week for 10 hours a day. When looking at monthly Cost Explorer charges for this new account, the overall charges are higher than the estimate.\nWhat is the MOST likely cost factor that the company overlooked?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "EC2 and EBS rates are higher in us-east-1 than most other AWS Regions."
          },
          {
            "key": "B",
            "text": "EC2 data transfer charges between the instances are much higher than expected."
          },
          {
            "key": "C",
            "text": "The company is being billed for the EBS storage on nights and weekends."
          },
          {
            "key": "D",
            "text": "The Lambda charges to stop and start the instances are much higher than expected."
          }
        ],
        "correctKeys": [
          "C"
        ],
        "hint": "Tienes instancias EC2 gigantes que se apagan noches y fines de semana, pero adjuntan varios volúmenes de 16 TB. ¿Qué sigue cobrando AWS durante las horas apagadas?",
        "explanation": "Detener instancias EC2 únicamente pausa el cargo por cómputo; los múltiples volúmenes Amazon EBS de 16 TB siguen aprovisionados y se facturan 24/7, incluso por las noches y fines de semana. Trigger de examen: factura más alta de lo previsto tras apagar EC2 → revisar costes persistentes de EBS. Las tarifas de us-east-1 suelen ser de las más bajas, las invocaciones de Lambda dos veces al día son prácticamente gratuitas y las instancias apagadas no generan tráfico inter-instancia."
      },
      {
        "id": "sb-6",
        "number": 6,
        "title": "Question 6",
        "category": null,
        "domain": "D1",
        "services": [
          "S3",
          "Presigned URL"
        ],
        "prompt": "An application provides a feature that allows users to securely download private and personal files. The web server is currently overwhelmed with serving files for download. A solutions architect must find a more effective solution to reduce the web server load and cost, and must allow users to download only their own files.\nWhich solution meets all requirements?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Store the files in an encrypted Amazon Elastic Block Store (Amazon EBS) volume, and use a separate set of servers to serve the downloads."
          },
          {
            "key": "B",
            "text": "Store the files securely on Amazon S3 and have the application generate an Amazon S3 presigned URL for the user to download."
          },
          {
            "key": "C",
            "text": "Create an Amazon CloudFront distribution to distribute and cache the files."
          },
          {
            "key": "D",
            "text": "Have the application encrypt the files and store them in the local Amazon EC2 instance store prior to serving them up for download."
          }
        ],
        "correctKeys": [
          "B"
        ],
        "hint": "Quieres descargar archivos privados de cada usuario directamente sin sobrecargar el servidor web y garantizando acceso temporal solo al propietario.",
        "explanation": "Almacenar los archivos en Amazon S3 (privados) y generar S3 presigned URLs con expiración limitada desde la aplicación descarga todo el ancho de banda fuera del servidor web mientras autoriza únicamente al usuario autenticado. Trigger de examen: descarga privada/temporal sin cargar servidores web → S3 presigned URL. CloudFront por sí solo cachea archivos sin resolver la autorización por usuario privado, y usar EBS o instance store mantiene la carga de descarga en los servidores."
      },
      {
        "id": "sb-7",
        "number": 7,
        "title": "Question 7",
        "category": null,
        "domain": "D3",
        "services": [
          "CloudFront"
        ],
        "prompt": "A company runs an online media site, hosted on-premises. An employee posted a product review that contained videos and pictures. The review went viral, and the company needs to handle the resulting spike in website traffic.\nWhat action would provide an immediate solution?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Serve the images and videos using an Amazon CloudFront distribution created using the media site as the origin."
          },
          {
            "key": "B",
            "text": "Use Amazon ElastiCache (Redis OSS) for caching and reducing the load requests from the origin."
          },
          {
            "key": "C",
            "text": "Add server instances using Amazon EC2 and use Amazon Route 53 with a failover routing policy."
          },
          {
            "key": "D",
            "text": "Redesign the website to use Amazon API Gateway, and use AWS Lambda to deliver content."
          }
        ],
        "correctKeys": [
          "A"
        ],
        "hint": "El sitio está on-premises y ya está recibiendo un pico viral de vídeos e imágenes. Necesitas absorber el tráfico de inmediato sin rediseñar la app.",
        "explanation": "Crear una distribución de Amazon CloudFront usando el sitio on-premises como origen cachea imágenes y vídeos en las Edge Locations globales, absorbiendo el pico viral de forma inmediata y protegiendo al origen. Trigger de examen: pico repentino de contenido estático/multimedia on-premises → CloudFront delante del origen. ElastiCache es para consultas/sesiones internas (no sirve vídeo al navegador), y añadir EC2 o rediseñar en API Gateway + Lambda no es una solución inmediata."
      },
      {
        "id": "sb-8",
        "number": 8,
        "title": "Question 8",
        "category": null,
        "domain": "D3",
        "services": [
          "EFS",
          "ECS",
          "Provisioned Throughput"
        ],
        "prompt": "A solutions architect is designing a solution that involves orchestrating a series of Amazon Elastic Container Service (Amazon ECS) tasks. The tasks run on an ECS cluster that uses Amazon EC2 instances across multiple Availability Zones. The output and state data for all tasks must be stored. The amount of data that each task outputs is approximately 10 MB, and hundreds of tasks can run at a time. As old outputs are archived and deleted, the storage size will not exceed 1 TB.\nWhich storage solution should the solutions architect recommend to meet these requirements with the HIGHEST throughput?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "An Amazon Elastic Block Store (Amazon EBS) volume that is mounted to the ECS cluster instances"
          },
          {
            "key": "B",
            "text": "An Amazon DynamoDB table that is accessible by all ECS cluster instances"
          },
          {
            "key": "C",
            "text": "An Amazon Elastic File System (Amazon EFS) file system with Provisioned Throughput mode"
          },
          {
            "key": "D",
            "text": "An Amazon Elastic File System (Amazon EFS) file system with Bursting Throughput mode"
          }
        ],
        "correctKeys": [
          "C"
        ],
        "hint": "Necesitas almacenamiento compartido entre cientos de tareas ECS repartidas en varias AZs (menos de 1 TB en total) pero con el mayor throughput posible.",
        "explanation": "Amazon EFS permite montaje NFS simultáneo desde instancias EC2/ECS en múltiples Availability Zones. Con menos de 1 TB almacenado, el modo Bursting Throughput ofrece muy pocos créditos de throughput sostenido; elegir Provisioned Throughput garantiza el rendimiento máximo independientemente del tamaño almacenado. EBS no es multi-AZ y DynamoDB no es almacenamiento de archivos para salidas compartidas de 10 MB por tarea."
      },
      {
        "id": "sb-9",
        "number": 9,
        "title": "Question 9",
        "category": null,
        "domain": "D1",
        "services": [
          "DynamoDB",
          "VPC Endpoint"
        ],
        "prompt": "An application running in a private subnet accesses an Amazon DynamoDB table. The data cannot leave the AWS network to meet security requirements.\nHow should this requirement be met?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Enable DynamoDB encryption at rest using an AWS Key Management Service (AWS KMS) key."
          },
          {
            "key": "B",
            "text": "Create a VPC endpoint for DynamoDB and configure the endpoint policy."
          },
          {
            "key": "C",
            "text": "Configure a network ACL on DynamoDB to limit traffic to the private subnet."
          },
          {
            "key": "D",
            "text": "Add a NAT gateway and configure the route table on the private subnet."
          }
        ],
        "correctKeys": [
          "B"
        ],
        "hint": "La aplicación está en una subred privada y la regla exige que el tráfico hacia DynamoDB nunca salga de la red interna de AWS.",
        "explanation": "Un VPC Gateway Endpoint para Amazon DynamoDB enruta el tráfico desde la subred privada directamente por la red privada de AWS sin atravesar Internet, y permite aplicar una endpoint policy para controlar el acceso. Trigger de examen: S3 o DynamoDB privado sin salir de la red AWS → VPC Gateway Endpoint. NAT Gateway envía tráfico a través de Internet Gateway (no cumple la restricción), KMS solo cifra en reposo y DynamoDB no soporta Network ACLs propias."
      },
      {
        "id": "sb-10",
        "number": 10,
        "title": "Question 10",
        "category": null,
        "domain": "D1",
        "services": [
          "RDS",
          "KMS",
          "Snapshots"
        ],
        "prompt": "A company currently operates a web application backed by an Amazon RDS MySQL database. It has automated backups that run daily and are not encrypted. A security audit requires future backups to be encrypted and the unencrypted backups to be destroyed. The company will make at least one encrypted backup before destroying the old backups.\nWhat should be done to set up encryption for future backups?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Modify the backup section of the database configuration to toggle the Enable encryption check box."
          },
          {
            "key": "B",
            "text": "Turn on default encryption for the Amazon S3 bucket where backups are stored."
          },
          {
            "key": "C",
            "text": "Configure an encrypted read replica on RDS for MySQL. Promote the encrypted read replica to primary. Remove the original database instance."
          },
          {
            "key": "D",
            "text": "Create a snapshot of the database. Copy it to an encrypted snapshot. Restore the database from the encrypted snapshot."
          }
        ],
        "correctKeys": [
          "D"
        ],
        "hint": "En Amazon RDS no puedes activar el cifrado directamente sobre una instancia existente. ¿Cuál es el procedimiento oficial usando copias de seguridad?",
        "explanation": "RDS no permite cifrar *in-place* una instancia existente ni habilitar cifrado con una casilla sobre backups futuros. El procedimiento correcto es tomar un snapshot manual, copiarlo habilitando cifrado con AWS KMS y restaurar una nueva instancia RDS desde ese snapshot cifrado (luego se destruyen los backups antiguos). Además, no es posible crear una read replica cifrada directamente a partir de una instancia primaria sin cifrar, y S3 default encryption no aplica al backup interno gestionado por RDS."
      },
      {
        "id": "sb-11",
        "number": 11,
        "title": "Question 11",
        "category": null,
        "domain": "D4",
        "services": [
          "Auto Scaling",
          "EC2"
        ],
        "prompt": "A company hosts its website on AWS. To address the highly variable demand, the company has implemented Amazon EC2 Auto Scaling. Management is concerned that the company is over-provisioning its infrastructure, especially at the front end of the three-tier application. A solutions architect needs to ensure costs are optimized without impacting performance.\nWhat should the solutions architect do to accomplish this?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Use Auto Scaling with Reserved Instances."
          },
          {
            "key": "B",
            "text": "Use Auto Scaling with the suspend-resume feature."
          },
          {
            "key": "C",
            "text": "Use Auto Scaling with a scheduled scaling policy."
          },
          {
            "key": "D",
            "text": "Use Auto Scaling with a target tracking scaling policy."
          }
        ],
        "correctKeys": [
          "D"
        ],
        "hint": "Cuando la demanda es muy variable y quieres evitar sobreaprovisionamiento sin perder rendimiento, ¿qué política de escalado se adapta automáticamente a una métrica objetivo?",
        "explanation": "Una política de *target tracking scaling* ajusta dinámicamente la capacidad del Auto Scaling group para mantener una métrica clave (por ejemplo, CPU media en 50%) evitando sobreaprovisionar en valles y escalando en picos sin intervención manual. *Scheduled scaling* solo sirve para patrones predecibles; *suspend-resume* detiene el escalado y perjudica la disponibilidad; y Reserved Instances reducen tarifa pero no corrigen el sobreaprovisionamiento."
      },
      {
        "id": "sb-12",
        "number": 12,
        "title": "Question 12",
        "category": null,
        "domain": "D3",
        "services": [
          "EBS",
          "Provisioned IOPS"
        ],
        "prompt": "A solutions architect is designing a database solution that must support a high rate of random disk reads and writes. It must provide consistent performance, and requires long-term persistence.\nWhich storage solution meets these requirements?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "An Amazon Elastic Block Store (Amazon EBS) magnetic volume"
          },
          {
            "key": "B",
            "text": "An Amazon EC2 instance store"
          },
          {
            "key": "C",
            "text": "An Amazon Elastic Block Store (Amazon EBS) Provisioned IOPS volume"
          },
          {
            "key": "D",
            "text": "An Amazon Elastic Block Store (Amazon EBS) General Purpose volume"
          }
        ],
        "correctKeys": [
          "C"
        ],
        "hint": "Una base de datos necesita lecturas/escrituras aleatorias muy altas, rendimiento constante y persistencia a largo plazo. ¿Qué almacenamiento cumple todo a la vez?",
        "explanation": "Los volúmenes Amazon EBS Provisioned IOPS SSD (`io1`/`io2`) están diseñados para cargas de bases de datos críticas con altísimas tasas de IOPS aleatorias, rendimiento consistente de baja latencia y almacenamiento persistente. Trigger de examen: alta tasa IOPS aleatoria + consistente + persistente → EBS Provisioned IOPS. EC2 instance store ofrece alta velocidad pero es efímero (se pierde al detener la instancia); EBS magnético es lento para acceso aleatorio y General Purpose no garantiza el mismo nivel extremo de consistencia/IOPS."
      },
      {
        "id": "sb-13",
        "number": 13,
        "title": "Question 13",
        "category": null,
        "domain": "D3",
        "services": [
          "Global Accelerator"
        ],
        "prompt": "A company has a well-architected application that streams audio data by using UDP in the AWS Cloud. The company hosts the application in the eu-central-1 Region. The company plans to offer services to North American users. A solutions architect must improve application network performance for the North American users.\nWhich of the following is the MOST cost-effective solution?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Create an Amazon CloudFront distribution and use the North America (United States, Mexico, Canada) and Europe and Israel price classes."
          },
          {
            "key": "B",
            "text": "Use AWS CloudFormation to deploy additional application infrastructure in the us-east-1 Region and the us-west-1 Region."
          },
          {
            "key": "C",
            "text": "Create an AWS Global Accelerator standard accelerator with an endpoint group in eu-central-1."
          },
          {
            "key": "D",
            "text": "Configure the application to use an Amazon Route 53 latency-based routing policy."
          }
        ],
        "correctKeys": [
          "C"
        ],
        "hint": "El servicio hace streaming de audio sobre UDP desde una sola Región (eu-central-1) hacia Norteamérica. Descarta servicios exclusivos de HTTP/TCP o que dupliquen toda la infraestructura.",
        "explanation": "AWS Global Accelerator acelera tráfico TCP y UDP usando Anycast IP y el backbone privado global de AWS desde la Edge Location más cercana hasta `eu-central-1`, sin desplegar infraestructura adicional en otras Regiones. Trigger de examen: mejorar latencia global en UDP/TCP no-HTTP → Global Accelerator. CloudFront solo soporta HTTP/HTTPS (no UDP); desplegar en dos Regiones nuevas es mucho más caro y Route 53 latency routing no acelera el trayecto ni sirve con un solo origen."
      },
      {
        "id": "sb-14",
        "number": 14,
        "title": "Question 14",
        "category": null,
        "domain": "D1",
        "services": [
          "SSM Parameter Store",
          "Lambda",
          "KMS"
        ],
        "prompt": "An application running on AWS Lambda requires an API key to access a third-party service. The key must be stored securely with audited access to the Lambda function only.\nWhat is the MOST secure way to store the key?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "As an object in Amazon S3"
          },
          {
            "key": "B",
            "text": "Inside a secrets file stored on Amazon EFS"
          },
          {
            "key": "C",
            "text": "Inside a file on an Amazon EBS volume attached to the Lambda function"
          },
          {
            "key": "D",
            "text": "As a secure string in AWS Systems Manager Parameter Store"
          }
        ],
        "correctKeys": [
          "D"
        ],
        "hint": "Evita guardar credenciales o API keys en archivos sueltos o almacenamiento de objetos; piensa en el servicio nativo de AWS diseñado para secretos cifrados y auditables.",
        "explanation": "Guardar la API key como `SecureString` en AWS Systems Manager Parameter Store la cifra con AWS KMS, permite otorgar acceso de mínimo privilegio mediante IAM solo al rol de la función Lambda y audita cada lectura con CloudTrail. Trigger de examen: almacenar API keys/secretos para Lambda → SSM Parameter Store (`SecureString`) o Secrets Manager. Almacenar secretos en S3, EFS o EBS añade superficie de ataque y complejidad innecesaria (además Lambda necesita red/config extra para EFS y no monta EBS directo)."
      },
      {
        "id": "sb-15",
        "number": 15,
        "title": "Question 15",
        "category": null,
        "domain": "D4",
        "services": [
          "S3 Standard-IA",
          "DynamoDB"
        ],
        "prompt": "A company has a three-tier web application on AWS for document storage and retrieval. The application stores documents on a shared NFS volume and references documents by using a Multi-AZ deployment of an Amazon RDS for MySQL DB instance. The document metadata is consulted regularly. The documents are not accessed more than one time a year, but they must remain immediately available. A solutions architect needs to optimize the workload and implement application modifications.\nWhich solution will meet these requirements MOST cost-effectively?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Use an Amazon S3 bucket with the S3 Standard-Infrequent Access (S3 Standard-IA) storage class for document storage. Use an Amazon DynamoDB table to keep document metadata."
          },
          {
            "key": "B",
            "text": "Use an Amazon Elastic File System (Amazon EFS) file system with the EFS Standard-Infrequent Access (EFS Standard-IA) storage class for document storage. Use a Multi-AZ deployment of an RDS for MySQL DB instance to keep document metadata."
          },
          {
            "key": "C",
            "text": "Use an Amazon S3 bucket with the S3 Glacier Deep Archive storage class for document storage. Use an Amazon DynamoDB table to keep document metadata."
          },
          {
            "key": "D",
            "text": "Use an Amazon FSx for Lustre shared volume for document storage. Use a Multi-AZ deployment of an RDS for MySQL DB instance to keep document metadata."
          }
        ],
        "correctKeys": [
          "A"
        ],
        "hint": "Los documentos se leen como máximo una vez al año pero exigen acceso inmediato, mientras que los metadatos se consultan constantemente. Busca la combinación más barata.",
        "explanation": "Amazon S3 Standard-IA reduce drásticamente el coste de almacenamiento para objetos accedidos con poca frecuencia manteniendo recuperación inmediata en milisegundos, y DynamoDB sustituye con mucho menor coste operativo un RDS Multi-AZ para metadatos clave-valor consultados a menudo. S3 Glacier Deep Archive tarda horas en restaurar (no es inmediato), y EFS Standard-IA o FSx for Lustre con RDS Multi-AZ son significativamente más caros para este caso."
      },
      {
        "id": "sb-16",
        "number": 16,
        "title": "Question 16",
        "category": null,
        "domain": "D3",
        "services": [
          "Polly"
        ],
        "prompt": "A company wants to create an audio version of its product manual. The product manual contains custom product names and abbreviations. The product manual is divided into sections.\nWhich solution will meet these requirements with the LEAST operational overhead?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Use Amazon Polly. Build custom lexicons for the product names and abbreviations. Use the StartSpeechSynthesisTask API operation for each section of the product manual."
          },
          {
            "key": "B",
            "text": "Use Amazon Textract. Build custom Speech Synthesis Markup Language (SSML) for the product names and abbreviations. Use the StartDocumentTextDetection API operation for each section of the product manual."
          },
          {
            "key": "C",
            "text": "Use Amazon Textract. Build custom lexicons for the product names and abbreviations. Use the StartTranscriptionJob API operation for each section of the product manual."
          },
          {
            "key": "D",
            "text": "Use Amazon Polly. Build custom Speech Synthesis Markup Language (SSML) for the product names and abbreviations. Use the StartDocumentTextDetection API operation for each section of the product manual."
          }
        ],
        "correctKeys": [
          "A"
        ],
        "hint": "Necesitas convertir texto a audio (text-to-speech) pronunciando bien nombres propios y abreviaturas con el mínimo esfuerzo operativo.",
        "explanation": "Amazon Polly convierte texto en voz realista; los *custom lexicons* definen la pronunciación exacta de nombres propios y abreviaturas sin modificar el texto, y `StartSpeechSynthesisTask` procesa secciones largas de forma asíncrona guardando el audio en S3. Amazon Textract sirve para extraer texto de documentos (OCR), `StartTranscriptionJob` es de Amazon Transcribe (audio a texto) y mezclar Polly con `StartDocumentTextDetection` es inválido."
      },
      {
        "id": "sb-17",
        "number": 17,
        "title": "Question 17",
        "category": null,
        "domain": "D3",
        "services": [
          "Transit Gateway",
          "Site-to-Site VPN",
          "ECMP"
        ],
        "prompt": "A company is using AWS Site-to-Site VPN connections for secure connectivity to its AWS Cloud resources from on-premises locations. Due to an increase in traffic across the VPN connections to the Amazon EC2 instances, users are experiencing slower VPN connectivity. The network team reports that the internet connection used for the VPN has additional unused throughput.\nWhich solution will improve the VPN throughput?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Implement multiple customer gateways for the same network."
          },
          {
            "key": "B",
            "text": "Configure a virtual private gateway with equal cost multipath routing and multiple channels."
          },
          {
            "key": "C",
            "text": "Use a transit gateway with equal cost multipath routing and add additional VPN tunnels."
          },
          {
            "key": "D",
            "text": "Increase the number of tunnels in the VPN configuration."
          }
        ],
        "correctKeys": [
          "C"
        ],
        "hint": "Un único túnel VPN tiene un límite de ancho de banda (~1.25 Gbps). ¿Qué servicio de AWS permite agregar el ancho de banda de múltiples túneles en paralelo?",
        "explanation": "AWS Transit Gateway soporta Equal Cost Multipath (ECMP) routing, lo que permite combinar múltiples túneles Site-to-Site VPN en paralelo y sumar su ancho de banda cuando el enlace a Internet local tiene capacidad disponible. Trigger de examen: escalar throughput de VPN → Transit Gateway + ECMP + más túneles. Virtual Private Gateway (VGW) no soporta ECMP para sumar throughput entre túneles, y añadir túneles sin ECMP ni múltiples Customer Gateways por sí solo resuelve el cuello de botella."
      },
      {
        "id": "sb-18",
        "number": 18,
        "title": "Question 18",
        "category": null,
        "domain": "D2",
        "services": [
          "SQS",
          "DLQ"
        ],
        "prompt": "A solutions architect is redesigning a monolithic application to be a loosely coupled application composed of two microservices: Microservice A and Microservice B.\nMicroservice A places messages in a main Amazon Simple Queue Service (Amazon SQS) queue for Microservice B to consume. When Microservice B fails to process a message after four retries, the message needs to be removed from the queue and stored for further investigation.\nWhat should the solutions architect do to meet these requirements?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Create an SQS dead-letter queue. Configure the main SQS queue to deliver messages to the dead-letter queue after the message has been received four times."
          },
          {
            "key": "B",
            "text": "Create an SQS queue for failed messages. Microservice A adds failed messages to that queue after Microservice B receives and fails to process the message four times."
          },
          {
            "key": "C",
            "text": "Create an SQS queue for failed messages. Configure the SQS queue for failed messages to pull messages from the main SQS queue after the original message has been received four times."
          },
          {
            "key": "D",
            "text": "Create an SQS dead-letter queue. Microservice B adds failed messages to that queue after it receives and fails to process the message four times."
          }
        ],
        "correctKeys": [
          "A"
        ],
        "hint": "Cuando un consumidor falla repetidamente con un mensaje venenoso, SQS ofrece una función nativa para apartarlo automáticamente tras un número máximo de intentos.",
        "explanation": "Configurar una SQS Dead-Letter Queue (DLQ) y asociarla como política de *redrive* en la cola principal con `maxReceiveCount` = 4 hace que SQS mueva automáticamente el mensaje fallido tras 4 recepciones para su análisis sin bloquear el procesamiento. Es una función gestionada por SQS: ni el productor (Microservice A) ni el consumidor (Microservice B) deben encargarse de mover manualmente mensajes fallidos, y una cola no puede hacer *pull* de otra."
      },
      {
        "id": "sb-19",
        "number": 19,
        "title": "Question 19",
        "category": null,
        "domain": "D1",
        "services": [
          "Directory Service",
          "Managed Microsoft AD",
          "EC2"
        ],
        "prompt": "A company is performing an AWS Well-Architected Framework review of an existing workload deployed on AWS. The review identified a public-facing website running on the same Amazon EC2 instance as a Microsoft Active Directory domain controller that was installed recently to support other AWS services. A solutions architect needs to recommend a new design that would improve the security of the architecture and minimize the administrative demand on IT staff.\nWhat should the solutions architect recommend?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Use AWS Managed Microsoft AD to create a managed Active Directory. Uninstall Active Directory on the current EC2 instance."
          },
          {
            "key": "B",
            "text": "Create another EC2 instance in the same subnet and reinstall Active Directory on it. Uninstall Active Directory on the current EC2 instance."
          },
          {
            "key": "C",
            "text": "Use AWS Directory Service to create an Active Directory connector. Proxy Active Directory requests to the Active Directory domain controller running on the current EC2 instance."
          },
          {
            "key": "D",
            "text": "Configure AWS IAM Identity Center with Security Assertion Markup Language (SAML) 2.0 federation with the current Active Directory controller. Modify the EC2 instance's security group to deny public access to Active Directory."
          }
        ],
        "correctKeys": [
          "A"
        ],
        "hint": "Tener un controlador de Active Directory en el mismo EC2 público que la web es un riesgo grave y da mucho trabajo operativo. ¿Qué servicio administrado lo reemplaza?",
        "explanation": "AWS Managed Microsoft AD proporciona un Active Directory completamente gestionado, redundante y seguro sin mezclar un controlador de dominio con un servidor web público ni obligar al equipo de TI a parchear o administrar la infraestructura. Mover AD a otro EC2 sigue imponiendo gestión manual; AD Connector es solo un proxy (no elimina el controlador vulnerable); y federar IAM Identity Center contra ese mismo controlador tampoco corrige la exposición ni la carga operativa."
      },
      {
        "id": "sb-20",
        "number": 20,
        "title": "Question 20",
        "category": null,
        "domain": "D2",
        "services": [
          "Route 53",
          "S3",
          "Failover Routing"
        ],
        "prompt": "A company runs a website on Amazon EC2 instances behind an ELB Application Load Balancer. Amazon Route 53 is used for the DNS. The company wants to set up a backup website with a message including a phone number and email address that users can reach if the primary website is down.\nHow should the company deploy this solution?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Deploy the application in another AWS Region and use ELB health checks for failover routing."
          },
          {
            "key": "B",
            "text": "Use Amazon S3 website hosting for the backup website and a Route 53 latency routing policy."
          },
          {
            "key": "C",
            "text": "Use Amazon S3 website hosting for the backup website and a Route 53 failover routing policy."
          },
          {
            "key": "D",
            "text": "Deploy the application in another AWS Region and use server-side redirection on the primary website."
          }
        ],
        "correctKeys": [
          "C"
        ],
        "hint": "El respaldo solo debe mostrar una página estática con un teléfono y correo si el sitio principal cae. Piensa en la combinación más simple y económica.",
        "explanation": "Alojar la página estática de contingencia en Amazon S3 (website hosting) y usar Amazon Route 53 con política de enrutamiento *Failover* (primario con health check al ALB y secundario apuntando al bucket S3) redirige automáticamente a los usuarios si cae la web principal. Latency routing no sirve para contingencia activa/pasiva, y desplegar la aplicación completa en otra Región es innecesariamente caro para un simple mensaje de contacto."
      },
      {
        "id": "sb-21",
        "number": 21,
        "title": "Question 21",
        "category": null,
        "domain": "D2",
        "services": [
          "SQS",
          "Lambda",
          "ALB"
        ],
        "prompt": "A web application runs on Amazon EC2 instances behind an Application Load Balancer (ALB). The application allows users to create custom reports of historical weather data. Generating a report can take up to 5 minutes. These long-running requests use many of the available incoming connections, making the system unresponsive to other users.\nHow can a solutions architect make the system more responsive?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Update the client-side application code to increase its request timeout to 5 minutes."
          },
          {
            "key": "B",
            "text": "Increase the idle timeout on the ALB to 5 minutes."
          },
          {
            "key": "C",
            "text": "Use Amazon SQS with AWS Lambda to generate reports."
          },
          {
            "key": "D",
            "text": "Publish the reports to Amazon S3 and use Amazon CloudFront for downloading to the user."
          }
        ],
        "correctKeys": [
          "C"
        ],
        "hint": "Las tareas de hasta 5 minutos están bloqueando las conexiones entrantes de tu aplicación web. ¿Cómo sacarías ese procesamiento fuera del ciclo HTTP síncrono?",
        "explanation": "Desacoplar la generación de informes mediante Amazon SQS y procesarlos de forma asíncrona con AWS Lambda (que admite ejecuciones de hasta 15 minutos) libera inmediatamente las conexiones del ALB y los EC2 para responder rápido al resto de usuarios. Subir timeouts en el cliente o en el ALB solo mantiene las conexiones ocupadas más tiempo y empeora la saturación; publicar en S3/CloudFront solo ayuda a la descarga posterior, no a la generación pesada."
      },
      {
        "id": "sb-22",
        "number": 22,
        "title": "Question 22",
        "category": null,
        "domain": "D1",
        "services": [
          "IAM",
          "Lambda",
          "DynamoDB"
        ],
        "prompt": "A solutions architect is designing a new workload in which an AWS Lambda function will access an Amazon DynamoDB table.\nWhat is the MOST secure means of granting the Lambda function access to the DynamoDB table?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Create an IAM role allowing access from AWS Lambda. Assign the role to the DynamoDB table."
          },
          {
            "key": "B",
            "text": "Create an IAM role with the necessary permissions to access the DynamoDB table. Assign the role to the Lambda function."
          },
          {
            "key": "C",
            "text": "Create a DynamoDB user name and password and give them to the developer to use in the Lambda function."
          },
          {
            "key": "D",
            "text": "Create an IAM user, and create access and secret keys for the user. Give the user the necessary permissions to access the DynamoDB table. Have the developer use these keys to access the resources."
          }
        ],
        "correctKeys": [
          "B"
        ],
        "hint": "En AWS nunca se incrustan claves de acceso permanentes dentro del código de cómputo. ¿A qué recurso debes asignar los permisos temporales?",
        "explanation": "La forma más segura es crear un IAM role (execution role) con los permisos mínimos necesarios sobre DynamoDB y asignarlo a la función AWS Lambda para que obtenga credenciales temporales rotadas automáticamente. Nunca deben crearse IAM users con access/secret keys fijas ni contraseñas en código; además los roles de ejecución se asignan a Lambda (quien llama a la API), no a la tabla DynamoDB."
      },
      {
        "id": "sb-23",
        "number": 23,
        "title": "Question 23",
        "category": null,
        "domain": "D3",
        "services": [
          "S3",
          "Lambda"
        ],
        "prompt": "A user is designing a new service that receives location updates from 3,600 rental cars every hour. The cars upload their location to an Amazon S3 bucket. Each location must be checked for distance from the original rental location.\nWhich services will process the updates and automatically scale?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Amazon ECS and Amazon RDS"
          },
          {
            "key": "B",
            "text": "Amazon S3 events and AWS Lambda"
          },
          {
            "key": "C",
            "text": "Amazon EC2 and Amazon EBS"
          },
          {
            "key": "D",
            "text": "Amazon Data Firehose and Amazon S3"
          }
        ],
        "correctKeys": [
          "B"
        ],
        "hint": "Cada coche sube archivos a S3 y hay que ejecutar un cálculo rápido por cada llegada con escalado automático y sin mantener servidores.",
        "explanation": "Configurar notificaciones de eventos de Amazon S3 (`s3:ObjectCreated`) para invocar AWS Lambda procesa cada actualización de ubicación de forma orientada a eventos y escala automáticamente sin administrar servidores. Trigger de examen: archivo sube a S3 + procesar cada uno automáticamente → S3 Events + Lambda. ECS/EC2 exigen gestionar capacidad/escalado innecesario para 3.600 eventos/hora, y Data Firehose ingiere y agrupa hacia almacenes pero no sustituye una lógica personalizada de cálculo de distancia."
      },
      {
        "id": "sb-24",
        "number": 24,
        "title": "Question 24",
        "category": null,
        "domain": "D3",
        "services": [
          "DynamoDB",
          "On-Demand"
        ],
        "prompt": "A company is using Amazon DynamoDB with provisioned throughput for the inventory database tier of its ecommerce website. During flash sales, customers experience periods of time when the database cannot handle the high number of transactions taking place. This causes the company to lose transactions. During normal periods, the database performs appropriately.\nWhich solution solves the performance problem the company faces?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Switch DynamoDB to on-demand mode during flash sales."
          },
          {
            "key": "B",
            "text": "Use Amazon Kinesis to queue transactions for processing to DynamoDB."
          },
          {
            "key": "C",
            "text": "Implement DynamoDB Accelerator (DAX)."
          },
          {
            "key": "D",
            "text": "Use Amazon Simple Queue Service (Amazon SQS) to queue transactions to DynamoDB."
          }
        ],
        "correctKeys": [
          "A"
        ],
        "hint": "Durante las *flash sales* se pierden transacciones de escritura/lectura porque la capacidad aprovisionada se queda corta de golpe. ¿Qué modo de capacidad evita throttling en picos impredecibles?",
        "explanation": "Cambiar Amazon DynamoDB al modo On-Demand permite que la tabla absorba picos repentinos de lecturas y escrituras (como ventas flash) automáticamente sin throttling ni pérdida de transacciones, pagando solo por petición. DAX acelera lecturas pero no resuelve picos de escritura transaccional; encolar con SQS o Kinesis introduce latencia y complejidad adicional innecesaria cuando DynamoDB puede escalar de forma nativa."
      },
      {
        "id": "sb-25",
        "number": 25,
        "title": "Question 25",
        "category": null,
        "domain": "D2",
        "services": [
          "Auto Scaling",
          "EC2"
        ],
        "prompt": "An environment has an Auto Scaling group across two Availability Zones referred to as AZ-a and AZ-b. AZ-a has four Amazon EC2 instances, and AZ-b has three EC2 instances. The Auto Scaling group uses a default termination policy. None of the instances are protected from a scale-in event.\nHow will Auto Scaling proceed if there is a scale-in event?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Auto Scaling terminates the instance with the oldest launch configuration of all instances."
          },
          {
            "key": "B",
            "text": "Auto Scaling terminates the instance with the closest next billing hour of all instances."
          },
          {
            "key": "C",
            "text": "Auto Scaling selects the Availability Zone with four EC2 instances, and then continues to evaluate."
          },
          {
            "key": "D",
            "text": "Auto Scaling selects an instance to terminate randomly."
          }
        ],
        "correctKeys": [
          "C"
        ],
        "hint": "Recuerda el primer paso de la política de terminación por defecto (*Default Termination Policy*) de un Auto Scaling group cuando las AZs están desbalanceadas.",
        "explanation": "La política de terminación por defecto de EC2 Auto Scaling siempre prioriza el equilibrio entre zonas: primero selecciona la Availability Zone que tiene más instancias (AZ-a, con 4 frente a 3) y después evalúa criterios como la plantilla/configuración de lanzamiento más antigua o la próxima hora de facturación. Por tanto no elige al azar ni mira primero el launch configuration en todo el grupo antes de equilibrar AZs."
      },
      {
        "id": "sb-26",
        "number": 26,
        "title": "Question 26",
        "category": null,
        "domain": "D2",
        "services": [
          "SQS",
          "ALB",
          "EC2"
        ],
        "prompt": "A company has a web application that makes requests to a backend API service. The API service runs on Amazon EC2 instances accessed behind an Application Load Balancer.\nMost backend API service endpoint calls finish very quickly, but one endpoint that makes calls to create objects in an external service takes a long time to complete. These long-running calls are causing client timeouts and increasing overall system latency.\nWhat should be done to minimize the system throughput impact of the slow-running endpoint?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Change the EC2 instance size to increase memory and compute capacity."
          },
          {
            "key": "B",
            "text": "Increase the load balancer idle timeout to allow the long-running requests to complete."
          },
          {
            "key": "C",
            "text": "Use Amazon ElastiCache (Redis OSS) to cache responses from the external service."
          },
          {
            "key": "D",
            "text": "Use Amazon Simple Queue Service (Amazon SQS) to offload the long-running requests for asynchronous processing by separate workers."
          }
        ],
        "correctKeys": [
          "D"
        ],
        "hint": "Solo un endpoint que llama a un servicio externo lento está degradando toda la API. ¿Cómo aíslas esa operación para no bloquear al resto?",
        "explanation": "Desacoplar el endpoint lento enviando las solicitudes a Amazon SQS para que workers separados las procesen de forma asíncrona protege el throughput de los endpoints rápidos y evita timeouts en los clientes. Aumentar el tamaño de EC2 no acelera al servicio externo, subir el idle timeout del ALB agrava el bloqueo de hilos/conexiones y ElastiCache no ayuda porque la operación *crea* objetos nuevos en vez de leer respuestas repetibles."
      },
      {
        "id": "sb-27",
        "number": 27,
        "title": "Question 27",
        "category": null,
        "domain": "D2",
        "services": [
          "Service Quotas",
          "EC2",
          "Auto Scaling"
        ],
        "prompt": "A company has decided to use AWS to achieve high availability. The company's architecture consists of an Application Load Balancer in front of an Auto Scaling group that consists of Amazon EC2 instances. The company uses Amazon CloudWatch metrics and alarms to monitor the architecture. A solutions architect notices that the company is not able to launch some instances. The solutions architect finds the following message: EC2 QUOTA EXCEEDED.\nHow can the solutions architect ensure that the company is able to launch all the EC2 instances correctly?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Recreate the Auto Scaling group to ensure the Auto Scaling group is connected to the Application Load Balancer."
          },
          {
            "key": "B",
            "text": "Use Service Quotas to request an increase to the number of EC2 instances that the company can launch."
          },
          {
            "key": "C",
            "text": "Modify the Auto Scaling group to raise the maximum number of instances that the company can launch."
          },
          {
            "key": "D",
            "text": "Modify the CloudWatch metric that the company monitors to launch the instances."
          }
        ],
        "correctKeys": [
          "B"
        ],
        "hint": "Mira exactamente el mensaje de error: `EC2 QUOTA EXCEEDED`. No es un problema de configuración del Auto Scaling group, sino un límite de cuenta.",
        "explanation": "El error `EC2 QUOTA EXCEEDED` indica que la cuenta/Región alcanzó el límite máximo de instancias EC2 permitido por AWS. La solución es abrir AWS Service Quotas y solicitar un incremento en la cuota correspondiente. Subir el valor *Max* del Auto Scaling group no sirve si la cuenta sigue topando el límite de AWS, y recrear el ASG o modificar métricas de CloudWatch no elimina la cuota."
      },
      {
        "id": "sb-28",
        "number": 28,
        "title": "Question 28",
        "category": null,
        "domain": "D4",
        "services": [
          "S3",
          "Intelligent-Tiering"
        ],
        "prompt": "A solutions architect at an ecommerce company wants to store application log data using Amazon S3. The solutions architect is unsure how frequently the logs will be accessed or which logs will be accessed the most. The company wants to keep costs as low as possible by using the appropriate S3 storage class.\nWhich S3 storage class should be implemented to meet these requirements?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "S3 Standard-Infrequent Access (S3 Standard-IA)"
          },
          {
            "key": "B",
            "text": "S3 One Zone-Infrequent Access (S3 One Zone-IA)"
          },
          {
            "key": "C",
            "text": "S3 Glacier Flexible Retrieval (formerly S3 Glacier)"
          },
          {
            "key": "D",
            "text": "S3 Intelligent-Tiering"
          }
        ],
        "correctKeys": [
          "D"
        ],
        "hint": "La pista decisiva está en que no sabes con qué frecuencia ni qué logs serán accedidos más. ¿Qué clase de S3 mueve objetos automáticamente según su uso?",
        "explanation": "Amazon S3 Intelligent-Tiering monitoriza los patrones de acceso y mueve automáticamente los objetos entre niveles frecuentes e infrecuentes para minimizar costes sin cargos por recuperación cuando el acceso es desconocido o cambiante. Trigger de examen: patrón de acceso impredecible/desconocido en S3 → S3 Intelligent-Tiering. S3 Standard-IA y One Zone-IA penalizan si se accede más de lo esperado (y One Zone-IA reduce resiliencia), y Glacier Flexible Retrieval impide acceso inmediato."
      },
      {
        "id": "sb-29",
        "number": 29,
        "title": "Question 29",
        "category": null,
        "domain": "D2",
        "services": [
          "SQS",
          "FIFO"
        ],
        "prompt": "A restaurant reservation application needs to access a waiting list. When a customer tries to reserve a table, and none are available, the customer application will put the user on the waiting list, and the application will notify the customer when a table becomes free. The waiting list must preserve the order in which customers were added to the waiting list.\nWhich service should the solutions architect recommend to store this waiting list?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "A FIFO queue in Amazon Simple Queue Service (Amazon SQS)"
          },
          {
            "key": "B",
            "text": "AWS Step Functions invoking AWS Lambda functions"
          },
          {
            "key": "C",
            "text": "Amazon Simple Notification Service (Amazon SNS)"
          },
          {
            "key": "D",
            "text": "A standard queue in Amazon Simple Queue Service (Amazon SQS)"
          }
        ],
        "correctKeys": [
          "A"
        ],
        "hint": "El requisito fundamental de la lista de espera del restaurante es preservar estrictamente el orden de llegada de cada cliente.",
        "explanation": "Una cola FIFO (*First-In, First-Out*) de Amazon SQS garantiza orden estricto de procesamiento y entrega exactamente una vez, ideal para listas de espera donde el orden de llegada es crítico. Trigger de examen: desacoplar + orden estricto garantizado → SQS FIFO. SQS Standard solo ofrece orden de *best-effort*; SNS es pub/sub sin persistencia ni orden tipo cola; y Step Functions orquesta flujos de trabajo, no actúa como cola de espera."
      },
      {
        "id": "sb-30",
        "number": 30,
        "title": "Question 30",
        "category": null,
        "domain": "D1",
        "services": [
          "VPC Endpoint",
          "VPC",
          "PrivateLink"
        ],
        "prompt": "A solutions architect is designing a secure cloud-based application that uses Amazon EC2 instances within a VPC. The application uses other supported AWS services within the same Region. The network traffic between the instances and AWS services must remain private and must not travel across the public internet.\nWhich service or resource will meet the security requirement with the MOST operational efficiency?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Internet gateway"
          },
          {
            "key": "B",
            "text": "AWS Direct Connect"
          },
          {
            "key": "C",
            "text": "VPC endpoint"
          },
          {
            "key": "D",
            "text": "NAT gateway"
          }
        ],
        "correctKeys": [
          "C"
        ],
        "hint": "Quieres acceder desde EC2 a otros servicios soportados de AWS dentro de la misma Región sin atravesar Internet público y con máxima eficiencia operativa.",
        "explanation": "Un VPC Endpoint (Gateway para S3/DynamoDB o Interface con AWS PrivateLink para el resto de servicios soportados) mantiene el tráfico 100% dentro de la red privada de AWS sin Internet ni dispositivos que administrar. Trigger de examen: comunicación privada VPC → servicios AWS en la misma Región → VPC Endpoint. Internet Gateway y NAT Gateway sacan tráfico a Internet (NAT tampoco cumple el requisito privado), y Direct Connect es para conectividad híbrida on-premises."
      },
      {
        "id": "sb-31",
        "number": 31,
        "title": "Question 31",
        "category": null,
        "domain": "D3",
        "services": [
          "DynamoDB",
          "Aurora",
          "RDS",
          "Neptune"
        ],
        "prompt": "A database architect is designing an online gaming application that uses a simple, unstructured data format. The database must have the ability to store user information and to track the progress of each user. The database must have the ability to scale to millions of users throughout the week.\nWhich database service will meet these requirements with the LEAST amount of operational support?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Amazon Neptune"
          },
          {
            "key": "B",
            "text": "Amazon Aurora"
          },
          {
            "key": "C",
            "text": "Amazon RDS Multi-AZ"
          },
          {
            "key": "D",
            "text": "Amazon DynamoDB"
          }
        ],
        "correctKeys": [
          "D"
        ],
        "hint": "Fíjate en el formato de datos (simple y no estructurado), el escalado a millones de usuarios y el requisito de menor soporte operativo. ¿Qué base de datos serverless de AWS está diseñada exactamente para ese caso?",
        "explanation": "La opción correcta es Amazon DynamoDB, una base de datos NoSQL clave-valor/documento totalmente administrada (serverless) que escala automáticamente a millones de peticiones con latencia de un solo dígito de milisegundos y mínima operación. Regla de examen: datos no estructurados + gran escala + mínimo mantenimiento → DynamoDB. Se descartan Amazon Aurora y Amazon RDS Multi-AZ porque son bases de datos relacionales con más carga operativa para este modelo simple, y Amazon Neptune porque está pensada para grafos de relaciones complejas."
      },
      {
        "id": "sb-32",
        "number": 32,
        "title": "Question 32",
        "category": null,
        "domain": "D2",
        "services": [
          "Direct Connect",
          "VPN"
        ],
        "prompt": "A solutions architect is designing a hybrid application using the AWS Cloud. The network between the on-premises data center and AWS will use an AWS Direct Connect (DX) connection. The application connectivity between AWS and the on-premises data center must be highly resilient.\nWhich DX configuration should be implemented to meet these requirements?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Configure a DX connection with a VPN on top of it."
          },
          {
            "key": "B",
            "text": "Configure DX connections at multiple DX locations."
          },
          {
            "key": "C",
            "text": "Configure multiple virtual interfaces on top of a DX connection."
          },
          {
            "key": "D",
            "text": "Configure a DX connection using the most reliable DX partner."
          }
        ],
        "correctKeys": [
          "B"
        ],
        "hint": "Piensa en dónde están los puntos únicos de fallo (SPOF) de una conexión dedicada física entre tu centro de datos y AWS. ¿Basta con añadir elementos lógicos sobre el mismo enlace físico?",
        "explanation": "La respuesta correcta es configurar conexiones de AWS Direct Connect (DX) en múltiples ubicaciones de DX, eliminando así el punto único de fallo físico en una sede o enlace. Regla de examen: alta resiliencia en Direct Connect → conexiones redundantes en múltiples ubicaciones DX (o DX + Site-to-Site VPN como respaldo externo). Montar una VPN sobre el mismo DX o crear varias virtual interfaces (VIF) sobre una única conexión sigue dependiendo del mismo cable y ubicación física, y confiar solo en el \"mejor proveedor\" no garantiza tolerancia a fallos."
      },
      {
        "id": "sb-33",
        "number": 33,
        "title": "Question 33",
        "category": null,
        "domain": "D1",
        "services": [
          "VPC",
          "Security Groups",
          "EC2"
        ],
        "prompt": "A solutions architect needs to allow developers to have SSH connectivity to web servers. The requirements are as follows:\n- Limit access to users originating from the corporate network.\n- Web servers cannot have SSH access directly from the internet.\n- Web servers reside in a private subnet.\n\nWhich combination of steps must the architect complete to meet these requirements? (Select TWO)",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 2,
        "options": [
          {
            "key": "A",
            "text": "Create a bastion host that authenticates users against the corporate directory."
          },
          {
            "key": "B",
            "text": "Deny all SSH traffic from the corporate network in the inbound network ACL."
          },
          {
            "key": "C",
            "text": "Configure the web servers' security group to allow SSH traffic from a bastion host."
          },
          {
            "key": "D",
            "text": "Create a bastion host with security group rules that only allow traffic from the corporate network."
          },
          {
            "key": "E",
            "text": "Attach an IAM role to the bastion host with relevant permissions."
          }
        ],
        "correctKeys": [
          "C",
          "D"
        ],
        "hint": "Recuerda el patrón clásico de salto seguro (bastion host) en una VPC: necesitas controlar quién entra desde la red corporativa al bastion y quién puede entrar por SSH a los servidores web en la subred privada.",
        "explanation": "Las opciones correctas son configurar un bastion host con reglas de Security Group que solo permitan tráfico desde la red corporativa, y ajustar el Security Group de los servidores web para aceptar SSH únicamente desde ese bastion host. Regla de examen: acceso SSH seguro a subredes privadas → encadenar Security Groups (red corporativa → bastion → instancias privadas). Se descartan denegar SSH desde la red corporativa en la NACL (bloquearía el acceso legítimo), autenticar contra el directorio corporativo (innecesario y no satisface el aislamiento de red pedido) y añadir un IAM role (IAM no controla el tráfico de red SSH)."
      },
      {
        "id": "sb-34",
        "number": 34,
        "title": "Question 34",
        "category": null,
        "domain": "D3",
        "services": [
          "ElastiCache",
          "RDS"
        ],
        "prompt": "A company has a three-tier architecture solution in which an application writes to a relational database. Because of frequent requests, the company wants to cache data whenever the application writes data to the database. The company's priority is to minimize latency for data retrieval and to ensure that data in the cache is never stale.\nWhich caching strategy should the company use to meet these requirements?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Amazon ElastiCache with lazy loading"
          },
          {
            "key": "B",
            "text": "Amazon DynamoDB Accelerator (DAX)"
          },
          {
            "key": "C",
            "text": "Amazon ElastiCache with write-through"
          },
          {
            "key": "D",
            "text": "Amazon Simple Queue Service (Amazon SQS)"
          }
        ],
        "correctKeys": [
          "C"
        ],
        "hint": "La pista clave está en la relación temporal: el caché debe actualizarse *cada vez que la aplicación escribe* en la base de datos relacional para evitar datos obsoletos (stale data).",
        "explanation": "La respuesta correcta es Amazon ElastiCache con estrategia write-through, que escribe/actualiza los datos en la caché al mismo tiempo que se escriben en la base de datos relacional, garantizando lecturas ultrarrápidas y sin datos desactualizados. Regla de examen: \"nunca datos obsoletos\" + \"escribir en caché al escribir en BD\" → write-through (a cambio de un ligero aumento en latencia de escritura). Lazy loading puede devolver datos obsoletos o sufrir cache misses iniciales, DAX es exclusivo de DynamoDB (no sirve para BD relacionales) y Amazon SQS es una cola de mensajes, no una caché."
      },
      {
        "id": "sb-35",
        "number": 35,
        "title": "Question 35",
        "category": null,
        "domain": "D3",
        "services": [
          "DynamoDB",
          "DAX"
        ],
        "prompt": "A company is using Amazon DynamoDB to stage its product catalog, which is 1 TB in size. A product entry consists of an average of 100 KB of data, and the average traffic is about 250 requests each second. A database administrator has provisioned 3,000 read capacity units (RCUs) of throughput.\nHowever, some products are popular among users. Users are experiencing delays or timeouts because of throttling. The popularity is expected to continue to increase, but the number of products will stay constant.\nWhat should a solutions architect do as a long-term solution to this problem?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Use DynamoDB Accelerator (DAX) to maintain the frequently read items."
          },
          {
            "key": "B",
            "text": "Change the partition key to consist of a hash of the product key and product type instead of just the product key."
          },
          {
            "key": "C",
            "text": "Augment DynamoDB by storing only the key product attributes, with the details stored in Amazon S3."
          },
          {
            "key": "D",
            "text": "Increase the provisioned throughput to 6,000 RCUs."
          }
        ],
        "correctKeys": [
          "A"
        ],
        "hint": "Cuando unos pocos productos se vuelven muchísimo más populares que el resto, el tráfico se concentra en ciertas claves (hot items). ¿Qué servicio de AWS almacena en memoria las lecturas frecuentes de DynamoDB para absorber picos sin rediseñar la tabla?",
        "explanation": "La respuesta correcta es usar Amazon DynamoDB Accelerator (DAX) para mantener en caché en memoria los artículos más leídos y reducir drásticamente la latencia y el throttling de lectura a largo plazo. Regla de examen: DynamoDB con lecturas intensivas repetidas o elementos muy populares (hot keys) → DAX (latencia en microsegundos). Solo subir a 6.000 RCUs no escala bien si la popularidad sigue creciendo sobre las mismas claves (y con ítems de ~100 KB y 250 req/s ya superabas ~3.250 RCUs eventuales o ~6.250 fuertes); cambiar la partition key o mover detalles a S3 añade complejidad arquitectónica innecesaria."
      },
      {
        "id": "sb-36",
        "number": 36,
        "title": "Question 36",
        "category": null,
        "domain": "D1",
        "services": [
          "S3",
          "CloudFront",
          "OAC"
        ],
        "prompt": "A company is designing a website that will be hosted on Amazon S3.\nHow should users be prevented from linking directly to the assets in the S3 bucket?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Create a static website, then update the bucket policy to require users to access the resources with the static website URL."
          },
          {
            "key": "B",
            "text": "Create an Amazon CloudFront distribution with an AWS WAF web ACL that permits access to the origin server through the distribution only."
          },
          {
            "key": "C",
            "text": "Create a static website, then configure an Amazon Route 53 record set with an alias pointing to the static website. Provide this URL to users."
          },
          {
            "key": "D",
            "text": "Create an Amazon CloudFront distribution with an origin access control (OAC) and update the bucket policy to grant permission to the OAC only."
          }
        ],
        "correctKeys": [
          "D"
        ],
        "hint": "Si solo sirves archivos desde un bucket público o con Route 53, cualquiera puede enlazar directamente al endpoint de S3. ¿Qué combinación permite que únicamente la CDN pueda leer del bucket privado?",
        "explanation": "La respuesta correcta es crear una distribución de Amazon CloudFront con Origin Access Control (OAC) y actualizar la bucket policy de S3 para conceder permisos exclusivamente al OAC (bloqueando el acceso directo al bucket). Regla de examen: impedir acceso directo a S3 y forzar paso por CloudFront → CloudFront + OAC + S3 bucket policy (OAC es el sucesor recomendado de OAI). Usar el endpoint de static website o un alias de Route 53 no oculta la URL directa de S3, y AWS WAF por sí solo no bloquea las peticiones que evitan CloudFront y van directo al bucket."
      },
      {
        "id": "sb-37",
        "number": 37,
        "title": "Question 37",
        "category": null,
        "domain": "D2",
        "services": [
          "CloudFormation",
          "Route 53"
        ],
        "prompt": "A company wants to build an immutable infrastructure for its software applications. The company wants to test the software applications before sending traffic to them. The company seeks an efficient solution that limits the effects of application bugs.\nWhich combination of steps should a solutions architect recommend? (Select TWO)",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 2,
        "options": [
          {
            "key": "A",
            "text": "Use AWS CloudFormation to deploy the staging environment with a snapshot deletion policy and reuse the resources in the production environment if the tests pass."
          },
          {
            "key": "B",
            "text": "Apply Amazon Route 53 failover routing to test the staging environment and fail over to the production environment if the tests pass."
          },
          {
            "key": "C",
            "text": "Use AWS CloudFormation with a parameter set to the staging value in a separate environment other than the production environment."
          },
          {
            "key": "D",
            "text": "Use AWS CloudFormation to update the production infrastructure and roll back the stack if the update fails."
          },
          {
            "key": "E",
            "text": "Apply Amazon Route 53 weighted routing to test the staging environment and gradually increase the traffic as the tests pass."
          }
        ],
        "correctKeys": [
          "C",
          "E"
        ],
        "hint": "Una infraestructura inmutable nunca se parchea \"en caliente\" en producción: se levanta una copia limpia y aislada para probarla, y luego se mueve el tráfico poco a poco para limitar el impacto de posibles bugs.",
        "explanation": "Las respuestas correctas son usar AWS CloudFormation con un parámetro de staging en un entorno completamente separado de producción, y aplicar Amazon Route 53 weighted routing para probar staging y aumentar gradualmente el tráfico a medida que pasan las pruebas (canary/blue-green). Regla de examen: infraestructura inmutable + validación progresiva → entornos aislados con IaC (CloudFormation) + envío gradual de tráfico (Route 53 weighted). Actualizar producción directamente aunque tenga rollback no es inmutable, reutilizar recursos de staging tampoco cumple el aislamiento, y failover routing es para conmutación por error, no para pruebas graduales."
      },
      {
        "id": "sb-38",
        "number": 38,
        "title": "Question 38",
        "category": null,
        "domain": "D2",
        "services": [
          "DMS",
          "RDS",
          "Elastic Beanstalk"
        ],
        "prompt": "During a review of business applications, a solutions architect identifies a critical application with a relational database that was built by a business user and is running on the user's desktop. To reduce the risk of a business interruption, the solutions architect wants to migrate the application to a highly available, multi-tiered solution in AWS.\nWhat should the solutions architect do to accomplish this with the LEAST amount of disruption to the business?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Create an image of the user's desktop and migrate it to Amazon EC2 using VM Import. Place the EC2 instance in an Auto Scaling group."
          },
          {
            "key": "B",
            "text": "Use AWS Database Migration Service (AWS DMS) to migrate the backend database to an Amazon RDS Multi-AZ DB instance. Migrate the application code to AWS Elastic Beanstalk."
          },
          {
            "key": "C",
            "text": "Create an import package of the application code for upload to AWS Lambda, and include a function to create another Lambda function to migrate data into an Amazon RDS database."
          },
          {
            "key": "D",
            "text": "Pre-stage new Amazon EC2 instances running the application code on AWS behind an Application Load Balancer and an Amazon RDS Multi-AZ DB instance."
          }
        ],
        "correctKeys": [
          "B"
        ],
        "hint": "Para minimizar la interrupción del negocio al migrar una aplicación crítica con base de datos relacional desde un escritorio local, combina un servicio gestionado de migración continua de datos con un PaaS rápido para desplegar el código.",
        "explanation": "La respuesta correcta es usar AWS Database Migration Service (AWS DMS) para migrar la base de datos a Amazon RDS Multi-AZ con mínima caída (replicación continua) y desplegar la aplicación en AWS Elastic Beanstalk (que automatiza infraestructura, balanceo y alta disponibilidad). Regla de examen: migrar BD relacional con mínima interrupción → AWS DMS + RDS Multi-AZ. Hacer VM Import del escritorio arrastra la configuración frágil y no separa capas; reescribir a Lambda añade esfuerzo y riesgo; y levantar EC2/ALB manualmente no ofrece migración guiada ni continua de los datos existentes."
      },
      {
        "id": "sb-39",
        "number": 39,
        "title": "Question 39",
        "category": null,
        "domain": "D4",
        "services": [
          "EBS",
          "CloudWatch",
          "Cost Explorer"
        ],
        "prompt": "Cost Explorer is showing charges higher than expected for Amazon Elastic Block Store (Amazon EBS) volumes connected to application servers in a production account. A significant portion of the charges from Amazon EBS are from volumes that were created as Provisioned IOPS SSD (io2) volume types. Controlling costs is the highest priority for this application.\nWhich steps should the user take to analyze and reduce the EBS costs without incurring any application downtime? (Select TWO)",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 2,
        "options": [
          {
            "key": "A",
            "text": "Use the Amazon EC2 ModifyVolume action to reduce the size of the underutilized io2 volumes."
          },
          {
            "key": "B",
            "text": "Use an Amazon S3 PutBucketPolicy action to migrate existing volume snapshots to Amazon S3 Glacier Flexible Retrieval."
          },
          {
            "key": "C",
            "text": "Use the Amazon CloudWatch GetMetricData action to evaluate the read/write operations and read/write bytes of each volume."
          },
          {
            "key": "D",
            "text": "Use the Amazon EC2 ModifyInstanceAttribute action to enable EBS optimization on the application server instances."
          },
          {
            "key": "E",
            "text": "Use the Amazon EC2 ModifyVolume action to change the volume type of the underutilized io2 volumes to General Purpose SSD (gp3)."
          }
        ],
        "correctKeys": [
          "C",
          "E"
        ],
        "hint": "Primero necesitas *medir* cuánto rinden realmente los volúmenes `io2`, y después cambiar el tipo de volumen a uno más económico que permita ajustarse en caliente sin detener las instancias.",
        "explanation": "Las opciones correctas son usar Amazon CloudWatch (`GetMetricData`) para evaluar las operaciones y bytes de lectura/escritura reales, y después ejecutar `ModifyVolume` de EC2 para cambiar en caliente los volúmenes `io2` infrautilizados a `gp3` sin tiempo de inactividad. Regla de examen: optimizar costes de EBS `io2` sobreaprovisionados → auditar IOPS/throughput en CloudWatch y migrar online a `gp3` (mucho más barato con rendimiento independiente). Reducir el *tamaño* de un volumen EBS no es posible con `ModifyVolume` (solo se puede ampliar), las snapshot policies no se gestionan con S3 `PutBucketPolicy`, y habilitar EBS optimization mejora rendimiento pero no reduce el coste de los `io2`."
      },
      {
        "id": "sb-40",
        "number": 40,
        "title": "Question 40",
        "category": null,
        "domain": "D2",
        "services": [
          "Aurora",
          "RDS",
          "DynamoDB"
        ],
        "prompt": "A company needs to implement a relational database with a multi-Region disaster recovery Recovery Point Objective (RPO) of 1 second and a Recovery Time Objective (RTO) of 1 minute.\nWhich AWS solution can achieve this?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Amazon RDS for MySQL with Multi-AZ turned on"
          },
          {
            "key": "B",
            "text": "Amazon RDS for MySQL with a cross-Region snapshot copy"
          },
          {
            "key": "C",
            "text": "Amazon Aurora Global Database"
          },
          {
            "key": "D",
            "text": "Amazon DynamoDB global tables"
          }
        ],
        "correctKeys": [
          "C"
        ],
        "hint": "Presta atención a dos requisitos muy estrictos a la vez: la base de datos debe ser *relacional* y necesita recuperación *multi-Region* con RPO de 1 segundo y RTO de 1 minuto.",
        "explanation": "La respuesta correcta es Amazon Aurora Global Database, que replica el almacenamiento a nivel físico hacia regiones secundarias con latencia típica inferior a 1 segundo (RPO ~1 s) y permite promover una región secundaria en menos de 1 minuto (RTO ~1 min). Regla de examen: BD relacional + DR multi-Region ultrarrápido (RPO segundos / RTO < 1 min) → Aurora Global Database. RDS Multi-AZ solo cubre fallos dentro de una misma Región (no es multi-Region), la copia de snapshots entre regiones implica un RPO/RTO de minutos u horas, y DynamoDB global tables es NoSQL, no relacional."
      },
      {
        "id": "sb-41",
        "number": 41,
        "title": "Question 41",
        "category": null,
        "domain": "D3",
        "services": [
          "EFS",
          "EC2"
        ],
        "prompt": "A solutions architect is designing an elastic application that will have between 10 and 50 Amazon EC2 concurrent instances running, depending on the load. Each instance must mount storage that will read and write to the same 50 GB folder.\nWhich storage type meets the requirements?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Amazon Elastic File System (Amazon EFS)"
          },
          {
            "key": "B",
            "text": "Amazon S3"
          },
          {
            "key": "C",
            "text": "Amazon EC2 instance store"
          },
          {
            "key": "D",
            "text": "Amazon Elastic Block Store (Amazon EBS) volumes"
          }
        ],
        "correctKeys": [
          "A"
        ],
        "hint": "Decenas de instancias EC2 escalables necesitan *montar* un sistema de archivos compartido y leer/escribir al mismo tiempo en la misma carpeta de 50 GB. ¿Qué almacenamiento de AWS ofrece NFS compartido elástico?",
        "explanation": "La respuesta correcta es Amazon Elastic File System (Amazon EFS), un sistema de archivos NFS totalmente administrado que puede montarse simultáneamente en decenas o miles de instancias EC2 (incluso en múltiples AZ) con lectura/escritura concurrente. Regla de examen: múltiples EC2 montando y escribiendo en la misma carpeta → Amazon EFS (Linux/NFS). Amazon S3 es almacenamiento de objetos (no montable nativamente como carpeta POSIX para EC2 sin capas extra), instance store es almacenamiento efímero local a un único host y EBS estándar se acopla a una sola instancia dentro de la misma AZ."
      },
      {
        "id": "sb-42",
        "number": 42,
        "title": "Question 42",
        "category": null,
        "domain": "D2",
        "services": [
          "VPC",
          "VPC Peering"
        ],
        "prompt": "A company is planning to use a third-party service for application analytics. A solutions architect sets up a VPC peering connection between the company's VPC on AWS and the third-party analytics provider's VPC on AWS.\nWhich additional step should the solutions architect take so that network traffic can flow between the two VPCs?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Resolve any overlapping CIDR ranges."
          },
          {
            "key": "B",
            "text": "Configure the route tables for both VPCs."
          },
          {
            "key": "C",
            "text": "Verify that neither VPC has additional peering connections."
          },
          {
            "key": "D",
            "text": "Verify that internet gateways are attached to each VPC."
          }
        ],
        "correctKeys": [
          "B"
        ],
        "hint": "Crear y aceptar el peering entre dos VPC es solo la mitad del trabajo: aunque el túnel lógico ya exista, las subredes no saben por dónde enviar los paquetes hacia la otra red.",
        "explanation": "La respuesta correcta es configurar las route tables de ambas VPC para añadir una ruta que apunte al bloque CIDR de la VPC remota a través de la conexión de VPC peering (`pcx-...`). Regla de examen: tras establecer un VPC peering, actualiza siempre las route tables en *ambos* lados (y asegúrate de que los Security Groups permitan el tráfico). No hace falta un Internet Gateway para el peering (es tráfico privado de AWS), las VPC sí pueden tener múltiples peerings a la vez (solo no hay enrutamiento transitivo), y si los CIDR se solaparan AWS ni siquiera permitiría crear la conexión correctamente (el enunciado pide el paso adicional tras crearla)."
      },
      {
        "id": "sb-43",
        "number": 43,
        "title": "Question 43",
        "category": null,
        "domain": "D4",
        "services": [
          "Aurora Serverless",
          "Aurora"
        ],
        "prompt": "A solutions architect finds that an Amazon Aurora cluster with On-Demand Instance pricing is being underutilized for a blog application. The application is used only for a few minutes several times each day for reads.\nWhat should a solutions architect do to optimize utilization MOST cost-effectively?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Turn on Auto Scaling on the original Aurora database."
          },
          {
            "key": "B",
            "text": "Refactor the blog application to use Aurora parallel query."
          },
          {
            "key": "C",
            "text": "Convert the original Aurora database to an Aurora global database."
          },
          {
            "key": "D",
            "text": "Convert the original Aurora database to Amazon Aurora Serverless."
          }
        ],
        "correctKeys": [
          "D"
        ],
        "hint": "Un blog que solo recibe lecturas durante pocos minutos varias veces al día no justifica mantener instancias On-Demand encendidas las 24 horas. ¿Qué modalidad de Aurora escala a cero o al mínimo cuando no hay uso?",
        "explanation": "La respuesta correcta es convertir el clúster a Amazon Aurora Serverless, que ajusta automáticamente su capacidad (e incluso puede pausarse en v1/escalado automático en Serverless) para cargas intermitentes o impredecibles, pagando únicamente por el consumo real. Regla de examen: Aurora usado pocos minutos al día o en entornos esporádicos → Aurora Serverless. Auto Scaling tradicional sigue manteniendo al menos una instancia encendida 24/7, parallel query acelera consultas analíticas pesadas y global database añade replicación multi-Region (lo que encarece aún más el coste)."
      },
      {
        "id": "sb-44",
        "number": 44,
        "title": "Question 44",
        "category": null,
        "domain": "D1",
        "services": [
          "PrivateLink",
          "VPC Endpoint",
          "VPC"
        ],
        "prompt": "A company wants to create an application that will transmit protected health information (PHI) to thousands of service consumers in different AWS accounts. The application servers will sit in private VPC subnets. The routing for the application must be fault tolerant.\nWhat should be done to meet these requirements?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Create an internal Application Load Balancer in the service provider VPC and put application servers behind it."
          },
          {
            "key": "B",
            "text": "Create a virtual private gateway connection between each pair of service provider VPCs and service consumer VPCs."
          },
          {
            "key": "C",
            "text": "Create a VPC endpoint service and grant permissions to specific service consumers to create a connection."
          },
          {
            "key": "D",
            "text": "Create a proxy server in the service provider VPC to route requests from service consumers to the application servers."
          }
        ],
        "correctKeys": [
          "C"
        ],
        "hint": "Necesitas exponer un servicio interno con datos sensibles (PHI) a *miles* de consumidores en diferentes cuentas AWS, todo sin salir de la red privada ni enredarte con cientos de conexiones punto a punto.",
        "explanation": "La respuesta correcta es crear un VPC endpoint service (basado en AWS PrivateLink y un Network Load Balancer) y autorizar únicamente a las cuentas consumidoras específicas a conectarse mediante endpoints de interfaz privados. Regla de examen: exponer un servicio SaaS/interno de forma privada y escalable a miles de VPC/cuentas (sin tráfico por internet y tolerante a fallos) → AWS PrivateLink (VPC endpoint service). Un ALB interno no es accesible directamente desde miles de VPC externas, crear un VGW por cada par no escala ni aplica para comunicaciones VPC-a-VPC, y un proxy único introduce un cuello de botella y punto único de fallo."
      },
      {
        "id": "sb-45",
        "number": 45,
        "title": "Question 45",
        "category": null,
        "domain": "D2",
        "services": [
          "EC2",
          "ALB",
          "RDS"
        ],
        "prompt": "A solutions architect is responsible for a new highly available three-tier architecture on AWS. An Application Load Balancer distributes traffic to two different Availability Zones with an auto scaling group that consists of Amazon EC2 instances and a Multi-AZ Amazon RDS DB instance. The solutions architect must recommend a multi-Region recovery plan with a recovery time objective (RTO) of 30 minutes. Because of budget constraints, the solutions architect cannot recommend a plan that replicates the entire architecture. The recovery plan should not use the secondary Region unless necessary.\nWhich disaster recovery strategy will meet these requirements?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Multi-site active/active"
          },
          {
            "key": "B",
            "text": "Warm standby"
          },
          {
            "key": "C",
            "text": "Pilot light"
          },
          {
            "key": "D",
            "text": "Backup and restore"
          }
        ],
        "correctKeys": [
          "C"
        ],
        "hint": "Tienes un RTO de 30 minutos y presupuesto ajustado: no puedes replicar *toda* la arquitectura ni usar la región secundaria en operación normal. ¿Qué estrategia DR mantiene solo el núcleo de datos y levanta el cómputo en caso de desastre?",
        "explanation": "La respuesta correcta es Pilot light, donde los datos críticos (por ejemplo, la BD replicada) se mantienen actualizados en la región secundaria mientras los servidores de aplicación permanecen apagados o con una huella mínima lista para escalar rápidamente ante un desastre (RTO de decenas de minutos, menor coste). Regla de examen: comparar las 4 estrategias DR por coste/RTO → Backup & restore (más barato, RTO horas), Pilot light (solo datos/núcleo activo, RTO decenas de min), Warm standby (copia reducida siempre encendida, RTO minutos) y Multi-site active/active (todo activo, coste máximo, RTO casi cero). El enunciado descarta replicar toda la arquitectura y usar la región secundaria normalmente, dejando fuera Active/Active y Warm standby."
      },
      {
        "id": "sb-46",
        "number": 46,
        "title": "Question 46",
        "category": null,
        "domain": "D1",
        "services": [
          "RDS",
          "KMS"
        ],
        "prompt": "A company's legacy application is currently relying on a single-instance Amazon RDS MySQL database without encryption. Due to new compliance requirements, all existing and new data in this database must be encrypted.\nHow should this be accomplished?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Create an Amazon S3 bucket with server-side encryption turned on. Move all the data to Amazon S3. Delete the RDS instance."
          },
          {
            "key": "B",
            "text": "Take a snapshot of the RDS instance. Create an encrypted copy of the snapshot. Restore the RDS instance from the encrypted snapshot."
          },
          {
            "key": "C",
            "text": "Create an RDS read replica with encryption at rest turned on. Promote the read replica to primary and switch the application over to the new primary. Delete the old RDS instance."
          },
          {
            "key": "D",
            "text": "Configure RDS Multi-AZ mode with encryption at rest turned on. Perform a failover to the standby instance to delete the original instance."
          }
        ],
        "correctKeys": [
          "B"
        ],
        "hint": "En Amazon RDS no puedes activar el cifrado en reposo directamente sobre una instancia existente sin cifrar. ¿Cuál es el procedimiento oficial de tres pasos usando copias de seguridad?",
        "explanation": "La respuesta correcta es tomar un snapshot de la instancia RDS sin cifrar, crear una copia cifrada de ese snapshot (usando AWS KMS) y restaurar una nueva instancia RDS cifrada a partir de esa copia. Regla de examen: cifrar una BD RDS existente no cifrada → Snapshot → Copy (Encrypted) → Restore. No es posible habilitar cifrado directo creando una read replica cifrada desde un origen sin cifrar ni activando Multi-AZ sobre una instancia no cifrada; mover todo a S3 eliminaría la base de datos relacional requerida por la aplicación heredada."
      },
      {
        "id": "sb-47",
        "number": 47,
        "title": "Question 47",
        "category": null,
        "domain": "D1",
        "services": [
          "Cognito",
          "IAM",
          "MFA"
        ],
        "prompt": "A company designs a mobile app for its customers to upload photos to a website. The app needs a secure login with multi-factor authentication (MFA). The company wants to limit the initial build time and the maintenance of the solution.\nWhich solution should a solutions architect recommend to meet these requirements?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Federate IAM against the corporate Active Directory that requires MFA."
          },
          {
            "key": "B",
            "text": "Use Amazon API Gateway and require server-side encryption (SSE) for photos."
          },
          {
            "key": "C",
            "text": "Edit IAM policies to require MFA for all users."
          },
          {
            "key": "D",
            "text": "Use Amazon Cognito Identity with SMS-based MFA."
          }
        ],
        "correctKeys": [
          "D"
        ],
        "hint": "Son *clientes finales* de una app móvil (no empleados de oficina) y la empresa quiere ahorrar tiempo de desarrollo y mantenimiento implementando login seguro con MFA.",
        "explanation": "La respuesta correcta es usar Amazon Cognito (con autenticación de usuarios y MFA por SMS), un servicio administrado diseñado específicamente para gestionar registro, inicio de sesión, MFA y credenciales temporales para apps móviles y web con mínimo mantenimiento. Regla de examen: autenticación de clientes en apps móviles/web con MFA → Amazon Cognito. Federar IAM contra un Active Directory corporativo sirve para empleados internos (no para clientes públicos), API Gateway + SSE protege datos pero no gestiona logins de usuarios, y las políticas IAM están pensadas para identidades de AWS, no para cuentas de clientes finales."
      },
      {
        "id": "sb-48",
        "number": 48,
        "title": "Question 48",
        "category": null,
        "domain": "D1",
        "services": [
          "S3",
          "IAM"
        ],
        "prompt": "An administrator wants to apply a resource-based policy to the S3 bucket named \"iam-policy-testbucket\" to restrict access and to allow accounts to only write objects to the bucket. When the administrator tries to apply the following policy to the \"iam-policy-testbucket\" bucket, the S3 bucket presents an error.",
        "codeBlock": "{\n    \"Version\": \"2012-10-17\",\n    \"Id\": \"Policy1646946718956\",\n    \"Statement\": [\n        {\n            \"Sid\": \"Stmt1646946717210\",\n            \"Effect\": \"Allow\",\n            \"Action\": \"s3:PutObject\",\n            \"Resource\": \"arn:aws:s3:::iam-policy-testbucket/*\"\n        }\n    ]\n}",
        "promptAfter": "How can the administrator correct the policy to resolve the error and successfully apply the policy?",
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Change the Resource element to NotResource."
          },
          {
            "key": "B",
            "text": "Add a Principal element to the policy to declare which accounts have access."
          },
          {
            "key": "C",
            "text": "Remove the Resource element because it is unnecessary for resource-based policies."
          },
          {
            "key": "D",
            "text": "Change the Action element from s3:PutObject to s3:*."
          }
        ],
        "correctKeys": [
          "B"
        ],
        "hint": "Compara una *identity-based policy* (pegada a un usuario/rol) con una *resource-based policy* (pegada a un bucket S3). ¿Qué elemento obligatorio le falta al JSON para saber *a quién* se le permite subir objetos?",
        "explanation": "La respuesta correcta es añadir el elemento `Principal` al statement para declarar explícitamente qué cuentas, usuarios o roles pueden realizar `s3:PutObject`. Regla de examen: toda resource-based policy (como una S3 bucket policy) *exige* incluir `Principal`; las identity-based policies no lo llevan porque el principal implícito es la identidad a la que se adjunta. Cambiar `Resource` a `NotResource` o eliminarlo rompe o invalida la política (en resource-based policies de S3 también es obligatorio `Resource`), y pasar a `s3:*` viola el principio de mínimo privilegio sin corregir el error de sintaxis."
      },
      {
        "id": "sb-49",
        "number": 49,
        "title": "Question 49",
        "category": null,
        "domain": "D2",
        "services": [
          "RDS",
          "Lambda",
          "DynamoDB",
          "S3"
        ],
        "prompt": "A team has an application that detects when new objects are uploaded into an Amazon S3 bucket. The uploads invoke an AWS Lambda function to write object metadata into an Amazon DynamoDB table and an Amazon RDS for PostgreSQL database.\nWhich action should the team take to ensure high availability?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Enable Cross-Region Replication in the S3 bucket."
          },
          {
            "key": "B",
            "text": "Create a DynamoDB stream for the DynamoDB table."
          },
          {
            "key": "C",
            "text": "Enable Multi-AZ on the RDS for PostgreSQL database."
          },
          {
            "key": "D",
            "text": "Create a Lambda function for each Availability Zone the application is deployed in."
          }
        ],
        "correctKeys": [
          "C"
        ],
        "hint": "Revisa uno a uno los 4 servicios de la arquitectura: S3, Lambda, DynamoDB y RDS. ¿Cuál de ellos NO es Multi-AZ por defecto y necesita configuración explícita para tener alta disponibilidad?",
        "explanation": "La respuesta correcta es habilitar Multi-AZ en la base de datos Amazon RDS for PostgreSQL, que crea una réplica en espera sincrónica en otra Availability Zone con conmutación por error automática. Regla de examen: en arquitecturas serverless con S3 + Lambda + DynamoDB, esos tres servicios ya son Multi-AZ/altamente disponibles de forma nativa; el eslabón débil suele ser RDS single-AZ. Habilitar CRR en S3 es para DR multi-Region (no HA intra-región), DynamoDB Streams sirve para reaccionar a cambios (no para HA), y no se crean funciones Lambda \"por AZ\" porque AWS gestiona su redundancia automáticamente."
      },
      {
        "id": "sb-50",
        "number": 50,
        "title": "Question 50",
        "category": null,
        "domain": "D1",
        "services": [
          "PrivateLink",
          "SNS",
          "VPC"
        ],
        "prompt": "An application launched on Amazon EC2 instances needs to publish personally identifiable information (PII) about customers using Amazon Simple Notification Service (Amazon SNS). The application is launched in private subnets within an Amazon VPC.\nWhat is the MOST secure way to allow the application to access service endpoints in the same AWS Region?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Use an internet gateway."
          },
          {
            "key": "B",
            "text": "Use a NAT gateway."
          },
          {
            "key": "C",
            "text": "Use a proxy instance."
          },
          {
            "key": "D",
            "text": "Use AWS PrivateLink."
          }
        ],
        "correctKeys": [
          "D"
        ],
        "hint": "Las instancias están en subredes privadas y deben publicar datos PII en Amazon SNS *sin* exponer el tráfico a internet pública. ¿Qué opción mantiene toda la comunicación dentro de la red troncal privada de AWS?",
        "explanation": "La respuesta correcta es usar AWS PrivateLink (un interface VPC endpoint para Amazon SNS), de modo que el tráfico hacia SNS permanezca completamente privado dentro de la red de AWS sin salir a internet. Regla de examen: subred privada → servicio AWS con máxima seguridad / sin salida a internet (PII, HIPAA, PCI) → AWS PrivateLink / VPC Endpoint. Un Internet Gateway requiere exposición pública; un NAT Gateway y una instancia proxy en subred pública envían tráfico hacia el exterior usando IP pública y añaden superficie de exposición innecesaria para un servicio regional de AWS."
      },
      {
        "id": "sb-51",
        "number": 51,
        "title": "Question 51",
        "category": null,
        "domain": "D4",
        "services": [
          "Lambda"
        ],
        "prompt": "A development team is deploying a new product on AWS and is using AWS Lambda as part of the deployment. The team allocates 512 MB of memory for one of the Lambda functions. With this memory allocation, the function is completed in 2 minutes. The function runs millions of times monthly, and the development team is concerned about cost. The team conducts tests to see how different Lambda memory allocations affect the cost of the function.\nWhich steps will reduce the Lambda costs for the product? (Select TWO)",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 2,
        "options": [
          {
            "key": "A",
            "text": "Reduce the memory allocation for this Lambda function to 256 MB if this change causes the run time of each function to be less than 5 minutes."
          },
          {
            "key": "B",
            "text": "Increase the memory allocation for this Lambda function to 1,024 MB if this change causes the run time of each function to be less than 1 minute."
          },
          {
            "key": "C",
            "text": "Increase the memory allocation for this Lambda function to 2,048 MB if this change causes the run time of each function to be less than 1 minute."
          },
          {
            "key": "D",
            "text": "Reduce the memory allocation for this Lambda function to 256 MB if this change causes the run time of each function to be less than 4 minutes."
          },
          {
            "key": "E",
            "text": "Increase the memory allocation for this Lambda function to 1,024 MB if this change causes the run time of each function to be less than 90 seconds."
          }
        ],
        "correctKeys": [
          "B",
          "D"
        ],
        "hint": "AWS Lambda factura en **GB-segundos** (memoria asignada × duración). Calcula primero el consumo base actual (`0,5 GB × 120 s = 60 GB-s`) y busca qué combinaciones garantizan quedar *estrictamente por debajo* de esa cifra.",
        "explanation": "Las opciones correctas son subir a 1.024 MB (1 GB) si el tiempo baja de 1 minuto (< 60 s ⇒ **< 60 GB-s**) y bajar a 256 MB (0,25 GB) si el tiempo queda por debajo de 4 minutos (< 240 s ⇒ **< 60 GB-s**). Regla de examen: en AWS Lambda más memoria también asigna más CPU proporcionalmente, así que duplicar memoria puede *abaratar* el coste si reduce la duración a más de la mitad. Se descartan: 256 MB < 5 min (hasta 75 GB-s), 2.048 MB < 1 min (hasta 120 GB-s) y 1.024 MB < 90 s (hasta 90 GB-s), ya que todas pueden superar los 60 GB-s actuales."
      },
      {
        "id": "sb-52",
        "number": 52,
        "title": "Question 52",
        "category": null,
        "domain": "D1",
        "services": [
          "IAM",
          "DynamoDB",
          "Lambda"
        ],
        "prompt": "A company has implemented one of its microservices on AWS Lambda that accesses an Amazon DynamoDB table named \"Books\". A solutions architect is designing an IAM policy to be attached to the Lambda function's IAM role giving it access to put, update, and delete items in the \"Books\" table. The IAM policy must prevent the function from performing any other actions on the \"Books\" table and any other table.\nWhich IAM policy would fulfill these needs and provide the LEAST privileged access?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "`Action: \"dynamodb:*\"`, `Resource: \"arn:aws:dynamodb:us-west-2:123456789012:table/Books\"`"
          },
          {
            "key": "B",
            "text": "`Action: [\"dynamodb:PutItem\", \"dynamodb:UpdateItem\", \"dynamodb:DeleteItem\"]`, `Resource: \"arn:aws:dynamodb:us-west-2:123456789012:table/*\"`"
          },
          {
            "key": "C",
            "text": "`Action: [\"dynamodb:PutItem\", \"dynamodb:UpdateItem\", \"dynamodb:DeleteItem\"]`, `Resource: \"arn:aws:dynamodb:us-west-2:123456789012:table/Books\"`"
          },
          {
            "key": "D",
            "text": "`Allow` `Action: \"dynamodb:*\"` on `table/Books` and `Deny` `Action: \"dynamodb:*:*\"` on `table/Books`"
          }
        ],
        "correctKeys": [
          "C"
        ],
        "hint": "Aplica el principio de *least privilege* en dos dimensiones: por un lado, solo las acciones exactas necesarias (ni comodines); por otro, el ARN exacto de la tabla `Books`.",
        "explanation": "La respuesta correcta es la política que concede únicamente `[\"dynamodb:PutItem\", \"dynamodb:UpdateItem\", \"dynamodb:DeleteItem\"]` sobre el ARN exacto `arn:aws:dynamodb:us-west-2:123456789012:table/Books`. Regla de examen: mínimo privilegio (least privilege) en IAM = acciones explícitas + recurso exacto, evitando comodines (`*`). Usar `dynamodb:*` otorga permisos de borrado o lectura de tabla innecesarios, `table/*` expone todas las demás tablas de la cuenta, y combinar `Allow dynamodb:*` con un `Deny dynamodb:*:*` es erróneo/ineficaz y no sigue el estándar de acciones mínimas explícitas."
      },
      {
        "id": "sb-53",
        "number": 53,
        "title": "Question 53",
        "category": null,
        "domain": "D1",
        "services": [
          "Security Groups",
          "EC2",
          "VPC"
        ],
        "prompt": "A company is reviewing a recent migration of a three-tier application to a VPC. The security team discovers that the principle of least privilege is not being applied to Amazon EC2 security group ingress and egress rules between the application tiers.\nWhat should a solutions architect do to correct this issue?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Create security group rules using the instance ID as the source or destination."
          },
          {
            "key": "B",
            "text": "Create security group rules using the security group ID as the source or destination."
          },
          {
            "key": "C",
            "text": "Create security group rules using the VPC CIDR blocks as the source or destination."
          },
          {
            "key": "D",
            "text": "Create security group rules using the subnet CIDR blocks as the source or destination."
          }
        ],
        "correctKeys": [
          "B"
        ],
        "hint": "Las instancias EC2 nacen y mueren constantemente (y cambian de IP). ¿Qué referencia dinámica permite autorizar únicamente a los recursos pertenecientes a otra capa de la aplicación sin depender de rangos amplios ni IDs individuales?",
        "explanation": "La respuesta correcta es crear las reglas de los Security Groups utilizando el **ID del Security Group** de la capa correspondiente como origen o destino. Regla de examen: entre capas de una aplicación en VPC (ALB → Web → App → BD), referencia siempre Security Groups entre sí para lograr mínimo privilegio dinámico y escalable con Auto Scaling. Los bloques CIDR de VPC o subred son demasiado permisivos (incluyen recursos ajenos), y los Security Groups no aceptan Instance IDs como origen/destino."
      },
      {
        "id": "sb-54",
        "number": 54,
        "title": "Question 54",
        "category": null,
        "domain": "D2",
        "services": [
          "S3",
          "EBS",
          "EC2"
        ],
        "prompt": "A company is building a document storage application on AWS. The application runs on Amazon EC2 instances in multiple Availability Zones. The company requires the document store to be highly available. The documents need to be available to all EC2 instances hosting the application and returned immediately when requested multiple times per month. The lead engineer has configured the application to use Amazon Elastic Block Store (Amazon EBS) to store the documents, but is willing to consider other options to meet the availability requirement.\nWhat should a solutions architect recommend?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Use Amazon EBS for the EC2 instance root volumes. Configure the application to build the document store on Amazon S3 Glacier Flexible Retrieval."
          },
          {
            "key": "B",
            "text": "Use at least three Provisioned IOPS EBS volumes for EC2 instances. Mount the volumes to the EC2 instances in a RAID 5 configuration."
          },
          {
            "key": "C",
            "text": "Snapshot the EBS volumes regularly and build new volumes using those snapshots in additional Availability Zones."
          },
          {
            "key": "D",
            "text": "Use Amazon EBS for the EC2 instance root volumes. Configure the application to build the document store on Amazon S3 Standard."
          }
        ],
        "correctKeys": [
          "D"
        ],
        "hint": "Necesitas que *todas* las instancias EC2 repartidas en múltiples AZ accedan a los mismos documentos con recuperación *inmediata* y alta disponibilidad. ¿Por qué EBS no sirve bien aquí y qué almacén regional ofrece durabilidad y acceso inmediato?",
        "explanation": "La respuesta correcta es mantener EBS únicamente para el volumen raíz de cada EC2 y almacenar los documentos compartidos en **Amazon S3 Standard**, que es un servicio regional altamente disponible (durabilidad 99,999999999%), accesible desde todas las AZ al instante y sin coste de recuperación. Regla de examen: almacenamiento compartido entre múltiples AZ con acceso inmediato frecuente → Amazon S3 Standard (o EFS si se requiere montaje POSIX). S3 Glacier Flexible Retrieval no ofrece acceso inmediato (tarda minutos u horas), RAID 5 con EBS sigue atado a una única AZ, y copiar snapshots entre AZ añade complejidad operativa y no sincroniza escrituras en vivo."
      },
      {
        "id": "sb-55",
        "number": 55,
        "title": "Question 55",
        "category": null,
        "domain": "D4",
        "services": [
          "DynamoDB",
          "GSI",
          "TTL"
        ],
        "prompt": "A company is creating a three-tier web application consisting of a web server, an application server, and a database server. The application will track GPS coordinates of packages as they are being delivered. The application will update the database every 0.5 seconds.\nThe tracking will need to be read as fast as possible for users to check the status of their packages. Only a few packages might be tracked on some days, whereas millions of packages might be tracked on other days. Tracking will need to be searchable by tracking ID, customer ID, and order ID. Orders older than 1 month no longer need to be tracked.\nWhat should a solutions architect recommend to accomplish this with minimal total cost of ownership?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Use Amazon DynamoDB. Activate Auto Scaling for the DynamoDB table. Schedule an automatic deletion script for items older than 1 month."
          },
          {
            "key": "B",
            "text": "Use an Amazon RDS On-Demand Instance with Provisioned IOPS (PIOPS). Configure Amazon CloudWatch alarms to send notifications when PIOPS are exceeded. Increase and decrease PIOPS as needed."
          },
          {
            "key": "C",
            "text": "Use Amazon DynamoDB with global secondary indexes. Activate Auto Scaling for the DynamoDB table and the global secondary indexes. Turn on TTL for the DynamoDB table."
          },
          {
            "key": "D",
            "text": "Use an Amazon RDS Reserved Instance with Provisioned IOPS (PIOPS). Configure Amazon CloudWatch alarms to send notifications when PIOPS are exceeded. Increase and decrease PIOPS as needed."
          }
        ],
        "correctKeys": [
          "C"
        ],
        "hint": "Hay tres pistas muy claras para un almacén NoSQL de bajo coste operativo: tráfico extremadamente variable (de unos pocos a millones), búsquedas por 3 identificadores distintos y borrado automático de registros mayores a 1 mes.",
        "explanation": "La respuesta correcta es Amazon DynamoDB con Global Secondary Indexes (GSI) para consultar por tracking ID, customer ID y order ID, Auto Scaling tanto en la tabla como en los GSI, y **Time to Live (TTL)** habilitado para expirar automáticamente ítems con más de 1 mes sin consumir WCU ni mantener scripts. Regla de examen: expiración automática gratuita de datos antiguos en DynamoDB → TTL. Programar un script de borrado manual añade mantenimiento y consume capacidad de escritura; Amazon RDS con PIOPS obligaría a sobreaprovisionar y gestionar alarmas manualmente frente a picos impredecibles."
      },
      {
        "id": "sb-56",
        "number": 56,
        "title": "Question 56",
        "category": null,
        "domain": "D3",
        "services": [
          "Athena",
          "Glue",
          "S3"
        ],
        "prompt": "A company wants to measure the effectiveness of its recent marketing campaigns. The company performs batch processing on .csv files of sales data and stores the results in an Amazon S3 bucket once every hour. The S3 bucket contains petabytes of objects. The company runs one-time queries in Amazon Athena to determine which products are most popular on a particular date for a particular region. Queries sometimes fail or take longer than expected to finish running.\nWhich actions should a solutions architect take to improve the query performance and reliability? (Select TWO)",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 2,
        "options": [
          {
            "key": "A",
            "text": "Partition the data by date and region in Amazon S3."
          },
          {
            "key": "B",
            "text": "Use an AWS Glue extract, transform, and load (ETL) process to convert the .csv files into Apache Parquet format."
          },
          {
            "key": "C",
            "text": "Use Amazon Managed Service for Apache Flink to run the queries as part of the batch processing operation."
          },
          {
            "key": "D",
            "text": "Store the files as large, single objects in Amazon S3."
          },
          {
            "key": "E",
            "text": "Reduce the S3 object sizes to less than 128 MB."
          }
        ],
        "correctKeys": [
          "A",
          "B"
        ],
        "hint": "Athena escanea menos datos (y falla menos) cuando aplicas dos optimizaciones clásicas de Data Lake en S3: organizar las rutas según los filtros frecuentes y cambiar `.csv` de texto por un formato columnar comprimido.",
        "explanation": "Las opciones correctas son **particionar los datos por fecha y región en S3** (para que Athena ignore carpetas irrelevantes) y usar un trabajo ETL de **AWS Glue para convertir los `.csv` a Apache Parquet** (formato columnar comprimido que reduce drásticamente el volumen escaneado, la latencia y el coste). Regla de examen: acelerar y abaratar Amazon Athena → Particionado + Parquet/ORC con AWS Glue. Apache Flink es para streaming (no consultas batch puntuales), guardar todo en un único objeto enorme empeora el paralelismo y limitar objetos a < 128 MB no resuelve el formato ni el particionado."
      },
      {
        "id": "sb-57",
        "number": 57,
        "title": "Question 57",
        "category": null,
        "domain": "D4",
        "services": [
          "Aurora Serverless",
          "Aurora"
        ],
        "prompt": "A company wants to deploy an additional Amazon Aurora MySQL DB cluster for development purposes. This cluster will be used several times a week for a few minutes upon request to debug production query issues. The company wants to keep overhead low for this resource.\nWhich solution meets the company's requirements MOST cost-effectively?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Purchase a Reserved Instance for the DB instances."
          },
          {
            "key": "B",
            "text": "Run the DB instances on Aurora Serverless."
          },
          {
            "key": "C",
            "text": "Create a stop/start schedule for the DB instances."
          },
          {
            "key": "D",
            "text": "Create an AWS Lambda function to stop DB instances if there are no active connections."
          }
        ],
        "correctKeys": [
          "B"
        ],
        "hint": "Es una base de datos de *desarrollo* usada solo unos minutos varias veces por semana bajo demanda, y se busca el mínimo mantenimiento y el menor coste posible.",
        "explanation": "La respuesta correcta es ejecutar el clúster en **Amazon Aurora Serverless**, que se adapta bajo demanda y ahorra costes automáticamente durante los largos periodos de inactividad sin necesidad de programación manual. Regla de examen: entornos dev/test en Aurora con uso esporádico y bajo mantenimiento → Aurora Serverless. Una Reserved Instance solo compensa con uso constante 24/7 (compromiso de 1-3 años); tanto los schedules de start/stop como una Lambda para apagar instancias añaden carga operativa y fricción si el uso ocurre \"bajo petición\" en cualquier momento."
      },
      {
        "id": "sb-58",
        "number": 58,
        "title": "Question 58",
        "category": null,
        "domain": "D3",
        "services": [
          "Kinesis",
          "Apache Flink",
          "Firehose",
          "S3"
        ],
        "prompt": "A media company has an application that tracks user clicks on its websites and performs analytics to provide near-real-time recommendations. The application has a fleet of Amazon EC2 instances that receive data from the websites and send the data to an Amazon RDS DB instance for long-term retention. Another fleet of EC2 instances hosts the portion of the application that is continuously checking changes in the database and running SQL queries to provide recommendations.\nManagement has requested a redesign to decouple the infrastructure. The solution must ensure that data analysts are writing SQL to analyze the new data only. No data can be lost during the deployment.\nWhat should a solutions architect recommend to meet these requirements and to provide the FASTEST access to the user activity?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Use Amazon Kinesis Data Streams to capture the data from the websites, Amazon Managed Service for Apache Flink to query the data, and Amazon Data Firehose to persist the data on Amazon S3."
          },
          {
            "key": "B",
            "text": "Use Amazon Simple Notification Service (Amazon SNS) to receive data from the websites and proxy the messages to AWS Lambda functions that run the queries and persist the data. Change Amazon RDS to Amazon Aurora Serverless to persist the data."
          },
          {
            "key": "C",
            "text": "Use Amazon Simple Queue Service (Amazon SQS) to capture the data from the websites, keep the fleet of EC2 instances, and change to a bigger instance type in the Auto Scaling group configuration."
          },
          {
            "key": "D",
            "text": "Use Amazon Kinesis Data Streams to capture the data from the websites, Amazon Data Firehose to persist the data on Amazon S3, and Amazon Athena to query the data."
          }
        ],
        "correctKeys": [
          "A"
        ],
        "hint": "El enunciado exige desacoplar la ingesta de clics y ejecutar consultas **SQL casi en tiempo real** *antes* de depender de archivos en S3. ¿Qué servicio de AWS permite consultar el stream al vuelo?",
        "explanation": "La respuesta correcta es ingerir los clics con **Amazon Kinesis Data Streams**, consultarlos al vuelo con SQL en tiempo real mediante **Amazon Managed Service for Apache Flink** (antes Kinesis Data Analytics) y persistir el stream en Amazon S3 con **Amazon Data Firehose**. Regla de examen: analítica SQL en streaming de baja latencia + almacenamiento histórico en S3 → Kinesis Data Streams + Apache Flink + Data Firehose → S3. Consultar con Athena sobre S3 añade latencia batch (no es lo más rápido para recomendaciones casi en tiempo real), SNS+Lambda no está diseñado para consultas SQL sobre ventanas de streaming con retención replayable, y SQS no soporta consultas SQL continuas ni múltiples consumidores analíticos independientes."
      },
      {
        "id": "sb-59",
        "number": 59,
        "title": "Question 59",
        "category": null,
        "domain": "D1",
        "services": [
          "Security Groups",
          "VPC",
          "RDS"
        ],
        "prompt": "A solutions architect is creating a new VPC design. There are two public subnets for the load balancer, two private subnets for web servers, and two private subnets for MySQL. The web servers use only HTTPS. The solutions architect has already created a security group for the load balancer allowing port 443 from 0.0.0.0/0. Company policy requires that each resource has the least access required to still be able to perform its tasks.\nWhich additional configuration strategy should the solutions architect use to meet these requirements?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Create a network ACL for the web servers and allow port 443 from 0.0.0.0/0. Create a network ACL for the MySQL servers and allow port 3306 from the web servers security group."
          },
          {
            "key": "B",
            "text": "Create a network ACL for the web servers and allow port 443 from the load balancer. Create a network ACL for the MySQL servers and allow port 3306 from the web servers security group."
          },
          {
            "key": "C",
            "text": "Create a security group for the web servers and allow port 443 from the load balancer. Create a security group for the MySQL servers and allow port 3306 from the web servers security group."
          },
          {
            "key": "D",
            "text": "Create a security group for the web servers and allow port 443 from 0.0.0.0/0. Create a security group for the MySQL servers and allow port 3306 from the web servers security group."
          }
        ],
        "correctKeys": [
          "C"
        ],
        "hint": "Fíjate bien en qué tipo de firewall de VPC te permite referenciar **otro Security Group** como origen (y además es stateful), frente a cuál solo trabaja con rangos CIDR y es stateless.",
        "explanation": "La respuesta correcta es crear un Security Group para los servidores web permitiendo el puerto 443 únicamente desde el **Security Group del load balancer**, y otro Security Group para MySQL permitiendo el puerto 3306 únicamente desde el **Security Group de los servidores web**. Regla de examen: encadenamiento de mínimo privilegio entre capas → siempre Security Groups (stateful y referencian SG IDs), nunca NACLs (las NACLs no pueden referenciar Security Groups ni nombres de recursos). Permitir 443 desde `0.0.0.0/0` en los servidores web saltaría la protección del load balancer."
      },
      {
        "id": "sb-60",
        "number": 60,
        "title": "Question 60",
        "category": null,
        "domain": "D3",
        "services": [
          "Kinesis Data Streams",
          "SQS"
        ],
        "prompt": "A company's website receives 50,000 requests each second. The company wants to use multiple applications to analyze the navigation patterns of the website users so that the experience can be personalized.\nWhich AWS service or feature should a solutions architect use to collect page clicks for the website and process them sequentially for each user?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Amazon Simple Queue Service (Amazon SQS) standard queue"
          },
          {
            "key": "B",
            "text": "AWS CloudTrail"
          },
          {
            "key": "C",
            "text": "Amazon Simple Queue Service (Amazon SQS) FIFO queue"
          },
          {
            "key": "D",
            "text": "Amazon Kinesis Data Streams"
          }
        ],
        "correctKeys": [
          "D"
        ],
        "hint": "Necesitas ingestar 50.000 eventos por segundo, mantener el **orden por usuario** y permitir que **múltiples aplicaciones** lean y analicen esos mismos datos de forma independiente.",
        "explanation": "La respuesta correcta es **Amazon Kinesis Data Streams**, diseñado para ingesta masiva en tiempo real (escalable mediante shards), preservación estricta de orden por partition key (ej. `userId`) y **múltiples consumidores independientes** que pueden releer los datos. Regla de examen: streaming masivo + orden por clave + múltiples consumidores (fan-out) → Kinesis Data Streams. SQS Standard no garantiza orden ni múltiples lectores independientes del mismo mensaje; SQS FIFO tiene límite de throughput mucho menor (sin alta capacidad batching/particionado extremo para streaming) y elimina el mensaje al ser consumido por una app; CloudTrail audita llamadas a la API de AWS, no clics de usuarios web."
      },
      {
        "id": "sb-61",
        "number": 61,
        "title": "Question 61",
        "category": null,
        "domain": "D1",
        "services": [
          "AWS Config",
          "AWS Organizations"
        ],
        "prompt": "A company's cloud operations team wants to standardize resource remediation. The company wants to provide a standard set of governance evaluations and remediations to all member accounts in its organization in AWS Organizations.\nWhich self-managed AWS service can the company use to meet these requirements with the LEAST amount of operational effort?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "AWS Config conformance packs"
          },
          {
            "key": "B",
            "text": "AWS Trusted Advisor"
          },
          {
            "key": "C",
            "text": "AWS Security Hub compliance standards"
          },
          {
            "key": "D",
            "text": "AWS CloudTrail"
          }
        ],
        "correctKeys": [
          "A"
        ],
        "hint": "El equipo busca un servicio *autogestionado* para desplegar en bloque un conjunto estándar de reglas de evaluación y **remediaciones** a todas las cuentas miembro de AWS Organizations con mínimo esfuerzo.",
        "explanation": "La respuesta correcta es **AWS Config conformance packs**, que empaquetan reglas de evaluación y acciones de remediación como una sola entidad desplegable de forma centralizada en todas las cuentas de AWS Organizations (organization conformance packs). Regla de examen: gobernanza + evaluaciones + remediaciones estandarizadas en AWS Organizations → AWS Config conformance packs. AWS Trusted Advisor da recomendaciones pero no automatiza remediaciones personalizables en bloque, Security Hub centraliza hallazgos de cumplimiento/seguridad pero no sustituye el despliegue de remediaciones personalizadas como paquete de reglas de Config, y CloudTrail solo registra auditoría de APIs."
      },
      {
        "id": "sb-62",
        "number": 62,
        "title": "Question 62",
        "category": null,
        "domain": "D4",
        "services": [
          "VPC Endpoint",
          "S3",
          "EMR",
          "NAT Gateway"
        ],
        "prompt": "An application team has started using Amazon EMR to run batch jobs, using datasets located in Amazon S3. During the initial testing of the workload, a solutions architect notices that the account is starting to accrue NAT gateway data processing costs.\nHow can the team optimize the cost of the workload?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Detach the NAT gateway from the subnet where the Amazon EMR clusters are running."
          },
          {
            "key": "B",
            "text": "Replace the NAT gateway with an S3 VPC endpoint."
          },
          {
            "key": "C",
            "text": "Configure a network ACL on the subnets where the Amazon EMR clusters are running to open access to Amazon S3."
          },
          {
            "key": "D",
            "text": "Replace the NAT gateway with a customer gateway."
          }
        ],
        "correctKeys": [
          "B"
        ],
        "hint": "Los clusters EMR en subredes privadas están pagando cargos por procesar gigabytes hacia Amazon S3 a través de un NAT Gateway. ¿Qué componente **gratuito** de VPC enruta el tráfico a S3 por la red privada de AWS?",
        "explanation": "La respuesta correcta es sustituir el paso por el NAT Gateway utilizando un **S3 VPC endpoint** (Gateway Endpoint), que es completamente **gratuito** y mantiene el tráfico entre EMR y S3 dentro de la red privada de AWS sin cargos por procesamiento de datos. Regla de examen: costes altos de NAT Gateway por tráfico hacia S3 o DynamoDB → Gateway VPC Endpoint (gratuito). Simplemente desconectar el NAT Gateway rompería la conectividad a S3, abrir una NACL no crea una ruta privada ni evita el NAT, y un customer gateway se usa para VPN on-premises, no para acceder a S3."
      },
      {
        "id": "sb-63",
        "number": 63,
        "title": "Question 63",
        "category": null,
        "domain": "D1",
        "services": [
          "Security Groups",
          "RDS",
          "VPC"
        ],
        "prompt": "A company hosts a popular web application. The web application connects to a database running in a private VPC subnet. The web servers must be accessible only to customers on an SSL connection. The Amazon RDS for MySQL database server must be accessible only from the web servers.\nHow should a solutions architect design a solution to meet the requirements without impacting running applications?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Open an HTTPS port on the security group for web servers and set the source to 0.0.0.0/0. Open the MySQL port on the database security group and attach it to the MySQL instance. Set the source to web server security group."
          },
          {
            "key": "B",
            "text": "Open the MySQL port on the security group for web servers and set the source to 0.0.0.0/0. Open the HTTPS port on the database security group and attach it to the MySQL instance. Set the source to web server security group."
          },
          {
            "key": "C",
            "text": "Create a network ACL on the web server's subnet; allow HTTPS inbound, and specify the source as 0.0.0.0/0. Create a network ACL on a database subnet, allow MySQL port inbound for web servers, and deny all outbound traffic."
          },
          {
            "key": "D",
            "text": "Create a network ACL on the web server's subnet, and allow HTTPS inbound and MySQL outbound. Place both database and web servers on the same subnet."
          }
        ],
        "correctKeys": [
          "A"
        ],
        "hint": "Asegúrate de no cruzar los puertos: los clientes solo entran por **HTTPS (443)** a los servidores web, y únicamente esos servidores web deben hablar por el puerto de **MySQL (3306)** con la instancia RDS.",
        "explanation": "La respuesta correcta es abrir el puerto HTTPS (443) desde `0.0.0.0/0` en el Security Group de los servidores web, y abrir el puerto de MySQL (3306) en el Security Group de RDS estableciendo como origen el **Security Group de los servidores web**. Regla de examen: aislamiento web → RDS en subred privada → Security Groups por capas con puertos exactos y referencia a SG ID. La segunda opción invierte erróneamente los puertos MySQL y HTTPS; las opciones con NACL son incompletas o peligrosas (denegar todo el tráfico de salida en la subred de BD bloquea las respuestas stateless, y poner BD y web en la misma subred rompe la segmentación)."
      },
      {
        "id": "sb-64",
        "number": 64,
        "title": "Question 64",
        "category": null,
        "domain": "D4",
        "services": [
          "Athena",
          "S3"
        ],
        "prompt": "A company is developing a data lake solution in Amazon S3 to analyze large-scale datasets. The solution makes infrequent SQL queries only. In addition, the company wants to minimize infrastructure costs.\nWhich AWS service should be used to meet these requirements?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Amazon RDS for PostgreSQL"
          },
          {
            "key": "B",
            "text": "Amazon Aurora"
          },
          {
            "key": "C",
            "text": "Amazon Athena"
          },
          {
            "key": "D",
            "text": "Amazon Redshift Spectrum"
          }
        ],
        "correctKeys": [
          "C"
        ],
        "hint": "Los datos ya viven en Amazon S3 y solo se lanzan consultas SQL *ocasionales*. ¿Qué servicio serverless te permite pagar únicamente por los datos escaneados sin mantener clústeres ni instancias encendidas?",
        "explanation": "La respuesta correcta es **Amazon Athena**, un motor de consultas SQL interactivo y serverless que lee directamente desde Amazon S3 y cobra solo por los terabytes escaneados (coste cero de infraestructura inactiva). Regla de examen: consultas SQL ad-hoc o poco frecuentes sobre un data lake en S3 con coste mínimo → Amazon Athena. RDS for PostgreSQL y Amazon Aurora cobran por instancias continuas y requieren cargar/gestionar los datos; Amazon Redshift Spectrum exige mantener y pagar un clúster de Redshift activo en paralelo."
      },
      {
        "id": "sb-65",
        "number": 65,
        "title": "Question 65",
        "category": null,
        "domain": "D1",
        "services": [
          "ECS",
          "IAM",
          "SQS"
        ],
        "prompt": "A company has an application running as a service in Amazon Elastic Container Service (Amazon ECS) using the Amazon EC2 launch type. The application code makes AWS API calls to publish messages to Amazon Simple Queue Service (Amazon SQS).\nWhat is the MOST secure method of giving the application permission to publish messages to Amazon SQS?",
        "codeBlock": null,
        "promptAfter": null,
        "selectCount": 1,
        "options": [
          {
            "key": "A",
            "text": "Create a new IAM user with SQS permissions. Then update the task definition to declare the access key ID and secret access key as environment variables."
          },
          {
            "key": "B",
            "text": "Update the security group used by the ECS cluster to allow access to Amazon SQS."
          },
          {
            "key": "C",
            "text": "Use AWS Identity and Access Management (IAM) to grant SQS permissions to the role used by the launch configuration for the Auto Scaling group of the ECS cluster."
          },
          {
            "key": "D",
            "text": "Create a new IAM role with SQS permissions. Then update the task definition to use this role for the task role setting."
          }
        ],
        "correctKeys": [
          "D"
        ],
        "hint": "En Amazon ECS nunca guardes claves de acceso fijas en variables de entorno ni sobreprivilegies a todo el host EC2 si solo una aplicación necesita publicar en SQS. ¿Qué mecanismo da credenciales temporales *por tarea*?",
        "explanation": "La respuesta correcta es crear un **IAM role** con permisos específicos de publicación en SQS y asignarlo como **task role** en la task definition de ECS, aplicando mínimo privilegio con credenciales temporales rotadas automáticamente. Regla de examen: permisos AWS para una aplicación específica en ECS → IAM task role (el *task execution role* es para que el agente ECS haga pull de imágenes/logs; el rol de la instancia EC2 otorga esos permisos a *todos* los contenedores del host). Guardar access keys en variables de entorno es una mala práctica crítica de seguridad, y los Security Groups controlan tráfico de red, no autorización de APIs IAM."
      }
    ]
  }
];
