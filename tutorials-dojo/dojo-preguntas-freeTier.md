# Preguntas de Práctica – AWS CSAA (SAA-C03)

Recopilación de las 15 preguntas repasadas, con sus opciones y respuestas correctas.

---

## 1. S3 Cross-Region Replication (CRR)
**Category:** CSAA – Design Resilient Architectures

A Solutions Architect is trying to enable Cross-Region Replication to an Amazon S3 bucket but this option is disabled. The bucket has been configured with a Multi-Region Access Point to manage incoming requests.

Which of the following options is a valid reason for this?

- This is a premium feature which is only for AWS Enterprise accounts.
- **In order to use the Cross-Region Replication feature in S3, you need to first enable versioning on the bucket.** ✅
- The Cross-Region Replication feature is only available for S3 – Infrequent Access.
- The Cross-Region Replication feature is only available for S3 – One Zone-IA.

**Respuesta correcta:** `In order to use the Cross-Region Replication feature in S3, you need to first enable versioning on the bucket.`

---

## 2. Custom Messaging Service + Amazon EMR
**Category:** CSAA – Design High-Performing Architectures

A company plans to develop a custom messaging service that will be used to train an AI for an automatic response feature. The service is expected to receive thousands of messages per day, all of which will be processed by an Amazon EMR cluster. It is crucial that none of the messages are lost, no duplicates are produced, and that the messages are processed in EMR in the same order as arrival.

Which of the following options can satisfy the given requirement?

- Set up an Amazon SNS Topic to handle the messages.
- Create an Amazon Data Firehose to handle the messages.
- Set up an Amazon SQS standard queue and configure a dead-letter queue (DLQ) to handle failed messages.
- **Create an Amazon Kinesis Data Stream to collect the messages.** ✅

**Respuesta correcta:** `Create an Amazon Kinesis Data Stream to collect the messages.`

---

## 3. Private Communication Between Two Custom VPCs (Select TWO)
**Category:** CSAA – Design Secure Architectures

An operations team has an application running on EC2 instances inside two custom VPCs. The VPCs are located in the Ohio and N.Virginia Region respectively. The team wants to transfer data between the instances without traversing the public internet.

Which combination of steps will achieve this? (Select TWO.)

- Launch a NAT Gateway in the public subnet of each VPC.
- Create an Egress-only Internet Gateway.
- **Set up a VPC peering connection between the VPCs.** ✅
- **Re-configure the route table’s target and destination of the instances’ subnet.** ✅
- Deploy a VPC endpoint on each region to enable a private connection.

**Respuestas correctas:**
1. `Set up a VPC peering connection between the VPCs.`
2. `Re-configure the route table’s target and destination of the instances’ subnet.`

---

## 4. ALB + Path/Host-based Routing + gRPC
**Category:** CSAA – Design Resilient Architectures

A DevOps Engineer is required to design a cloud architecture in AWS. The Engineer is planning to develop a highly available and fault-tolerant architecture consisting of an Elastic Load Balancer and an Auto Scaling group of EC2 instances deployed across multiple Availability Zones. This will be used by an online accounting application that requires path-based routing, host-based routing, and bi-directional streaming using Remote Procedure Call (gRPC).

Which configuration will satisfy the given requirement?

- Configure a Network Load Balancer in front of the auto-scaling group. Use a UDP listener for routing.
- Configure a Gateway Load Balancer in front of the auto-scaling group. Ensure that the IP Listener Routing uses the GENEVE protocol on port 6081 to allow gRPC response traffic.
- Configure a Network Load Balancer in front of the auto-scaling group. Create an AWS Global Accelerator accelerator and set the load balancer as an endpoint.
- **Configure an Application Load Balancer in front of the auto-scaling group. Select gRPC as the protocol version.** ✅

**Respuesta correcta:** `Configure an Application Load Balancer in front of the auto-scaling group. Select gRPC as the protocol version.`

---

## 5. IAM Policy for AWS Lambda (Explicit Deny by IP)
**Category:** CSAA – Design Secure Architectures

A company is using AWS IAM to manage access to AWS services. The Solutions Architect of the company created the following IAM policy for AWS Lambda:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "lambda:CreateFunction",
        "lambda:DeleteFunction"
      ],
      "Resource": "*"
    },
    {
      "Effect": "Deny",
      "Action": [
        "lambda:CreateFunction",
        "lambda:DeleteFunction",
        "lambda:InvokeFunction",
        "lambda:TagResource"
      ],
      "Resource": "*",
      "Condition": {
        "IpAddress": {
          "aws:SourceIp": "187.5.104.11/32"
        }
      }
    }
  ]
}
```

Which of the following options is allowed by this policy?

- Create an AWS Lambda function using the 187.5.104.11/32 address.
- Delete an AWS Lambda function using the 187.5.104.11/32 address.
- **Create an AWS Lambda function using the 100.220.0.11/32 address.** ✅
- Delete an AWS Lambda function from any network address.

**Respuesta correcta:** `Create an AWS Lambda function using the 100.220.0.11/32 address.`

---

## 6. AWS Storage Gateway + iSCSI + On-Premises Analytics
**Category:** CSAA – Design Resilient Architectures

A data analytics company keeps a massive volume of data stored in its on-premises data center. The company uses AWS PrivateLink through a VPC endpoint to establish private connectivity to AWS services.

To scale its storage systems, the company looking for cloud-backed storage volumes that can be mounted using Internet Small Computer System Interface (iSCSI) devices from its on-premises application servers. Its on-site data analytics application frequently accesses the latest data subsets locally, while older data is rarely accessed. The solution must minimize the need to scale the on-premises storage infrastructure while still providing the application with low-latency access to the data.

Which type of AWS Storage Gateway solution should be used to meet the above requirements?

- **Volume Gateway in cached mode** ✅
- Tape Gateway
- File Gateway
- Volume Gateway in stored mode

**Respuesta correcta:** `Volume Gateway in cached mode`

---

## 7. RDS Enhanced Monitoring Metrics (Select TWO)
**Category:** CSAA – Design Resilient Architectures

A company deployed an online enrollment system database on a prestigious university, which is hosted in RDS. The Solutions Architect is required to monitor the database metrics in Amazon CloudWatch to ensure the availability of the enrollment system.

What are the enhanced monitoring metrics that Amazon CloudWatch gathers from Amazon RDS DB instances which provide more accurate information? (Select TWO.)

- Database Connections
- CPU Utilization
- Freeable Memory
- **RDS child processes** ✅
- **OS processes** ✅

**Respuestas correctas:**
1. `RDS child processes`
2. `OS processes`

---

## 8. AWS Resource Costs (Select TWO)
**Category:** CSAA – Design Cost-Optimized Architectures

To save costs, your manager instructed you to analyze and review the setup of your AWS cloud infrastructure. You should also provide an estimate of how much your company will pay for all of the AWS resources that they are using.

In this scenario, which of the following will incur costs? (Select TWO.)

- A stopped On-Demand EC2 Instance
- **A running EC2 Instance** ✅
- Public Data Set
- Using an Amazon VPC
- **EBS Volumes attached to stopped EC2 Instances** ✅

**Respuestas correctas:**
1. `A running EC2 Instance`
2. `EBS Volumes attached to stopped EC2 Instances`

---

## 9. Audit Logs 5-Year Retention (WORM)
**Category:** CSAA – Design Secure Architectures

A Solutions Architect is designing a monitoring application that generates audit logs of all operational activities of the company’s cloud infrastructure. The IT Security and Compliance team mandates that the application retain the logs for 5 years before the data can be deleted.

How can the Architect meet the above requirement?

- Store the audit logs in an Amazon EBS volume and then take EBS snapshots every month.
- Store the audit logs in an Amazon EFS volume and use Network File System version 4 (NFSv4) file-locking mechanism.
- **Store the audit logs in an Amazon S3 bucket with versioning and S3 Object Lock enabled in Compliance mode.** ✅
- Store the audit logs in an Amazon S3 bucket and enable Multi-Factor Authentication Delete (MFA Delete) on the S3 bucket.

**Respuesta correcta:** `Store the audit logs in an Amazon S3 bucket with versioning and S3 Object Lock enabled in Compliance mode.`

---

## 10. Windows EC2 + FSx Startup Time & Hibernation
**Category:** CSAA – Design Cost-Optimized Architectures

A solutions architect is managing an application that runs on a Windows EC2 instance with an attached Amazon FSx for Windows File Server. To save cost, management has decided to stop the instance during off-hours and restart it only when needed. It has been observed that the application takes several minutes to become fully operational which impacts productivity.

How can the solutions architect speed up the instance’s loading time without driving the cost up?

- **Migrate the application to an EC2 instance with hibernation enabled.** ✅
- Disable the Instance Metadata Service to reduce the things that need to be loaded at startup.
- Enable the hibernation mode on the EC2 instance.
- Migrate the application to a Linux-based EC2 instance.

**Respuesta correcta:** `Migrate the application to an EC2 instance with hibernation enabled.`

---

## 11. Multiple HTTPS Domains on ALB (SNI)
**Category:** CSAA – Design Secure Architectures

A travel company has a suite of web applications hosted in an Auto Scaling group of On-Demand EC2 instances behind an Application Load Balancer that handles traffic from various web domains such as i-love-manila.com, i-love-boracay.com, i-love-cebu.com and many others. To improve security and lessen the overall cost, you are instructed to secure the system by allowing multiple domains to serve SSL traffic without the need to reauthenticate and reprovision your certificate everytime you add a new domain. This migration from HTTP to HTTPS will help improve their SEO and Google search ranking.

Which of the following is the most cost-effective solution to meet the above requirement?

- Use a wildcard certificate to handle multiple sub-domains and different domains.
- **Upload all SSL certificates of the domains in the ALB using the console and bind multiple certificates to the same secure listener on your load balancer. ALB will automatically choose the optimal TLS certificate for each client using Server Name Indication (SNI).** ✅
- Add a Subject Alternative Name (SAN) for each additional domain to your certificate.
- Create a new CloudFront web distribution and configure it to serve HTTPS requests using dedicated IP addresses in order to associate your alternate domain names with a dedicated IP address in each CloudFront edge location.

**Respuesta correcta:** `Upload all SSL certificates of the domains in the ALB using the console and bind multiple certificates to the same secure listener on your load balancer. ALB will automatically choose the optimal TLS certificate for each client using Server Name Indication (SNI).`

---

## 12. Block Traffic from a Specific Country (Geo-blocking)
**Category:** CSAA – Design Secure Architectures

A logistics company based in the USA runs its web application on a fleet of Amazon EC2 instances in an Auto Scaling group. The company uses an Application Load Balancer to distribute traffic among the EC2 instances. The company runs the same application in multiple AWS regions to cater to clients across several countries. A recent government policy has been enacted that prohibits the company from servicing a specific country.

Which of the following options is the recommended action to comply with the government requirement?

- Update the Network Access Control Lists of all subnets used by the Amazon EC2 instances to “deny” all IP addresses from the specific country.
- Update the route tables to forward all outbound traffic to AWS Network Firewall and configure a stateful domain list rule group to block the specified country.
- Update the Network Access Control Lists of all subnets used by the Application Load Balancers to “deny” all IP addresses from the specific country.
- **Create a Web ACL rule in AWS WAF to block the specified country. Associate the rule to the Application Load Balancers.** ✅

**Respuesta correcta:** `Create a Web ACL rule in AWS WAF to block the specified country. Associate the rule to the Application Load Balancers.`

---

## 13. Service Quotas Automatic Management + AWS User Notifications (Select TWO)
**Category:** CSAA – Design High-Performing Architectures

A company has multiple research departments that independently provision AWS resources for its projects. As resource usage continues to increase, the company wants to proactively monitor AWS service quota utilization and prevent unexpected disruptions caused by reaching service quota limits.
The solution must automatically monitor supported service quotas, notify cloud administrators when utilization approaches the configured thresholds, and minimize operational overhead. The company does not require automatic quota increases.

Which combination of actions should a Solutions Architect implement to meet these requirements? (Select TWO.)

- Query the AWS Trusted Advisor Service Limits check every 24 hours by calling the DescribeTrustedAdvisorChecks API operation. Ensure that your AWS account has a Business Support+ plan.
- **Enable AWS Service Quotas Automatic Management in Notify Only mode to continuously monitor supported service quota utilization and identify when configured thresholds are reached.** ✅
- Utilize the AWS managed rule on AWS Config to monitor AWS resource service quotas. Schedule this checking using an AWS Lambda function.
- Create an Amazon Simple Notification Service (Amazon SNS) topic and configure it as a target for notifications.
- **Configure AWS User Notifications with the preferred notification channels to alert cloud administrators when AWS Service Quotas Automatic Management detects quota utilization thresholds being reached.** ✅

**Respuestas correctas:**
1. `Enable AWS Service Quotas Automatic Management in Notify Only mode to continuously monitor supported service quota utilization and identify when configured thresholds are reached.`
2. `Configure AWS User Notifications with the preferred notification channels to alert cloud administrators when AWS Service Quotas Automatic Management detects quota utilization thresholds being reached.`

---

## 14. ElastiCache for Memcached with Auto Discovery
**Category:** CSAA – Design High-Performing Architectures

A company has a fleet of running Spot EC2 instances behind an Application Load Balancer. The incoming traffic comes from various users across multiple AWS regions, and you would like to have the user’s session shared among the fleet of instances.

A Solutions Architect is required to set up a distributed session management layer that will provide scalable and shared data storage for the user sessions that supports multithreaded performance. The cache layer must also detect any node failures and replace the failed ones automatically.

Which of the following would be the best choice to meet the requirement while still providing sub-millisecond latency for the users?

- AWS ELB sticky sessions
- **Amazon ElastiCache for Memcached with Auto Discovery** ✅
- Amazon ElastiCache for Redis Global Datastore
- Amazon RDS database with RDS Proxy

**Respuesta correcta:** `Amazon ElastiCache for Memcached with Auto Discovery`

---

## 15. Amazon SQS Queue Prioritization (Paid vs. Free)
**Category:** CSAA

An online photo application lets users upload photos and perform image editing operations. The application is built on Amazon EC2 instances and offers two classes of service: free and paid. Photos submitted by paid users are processed before those submitted by free users. Photos are uploaded to Amazon S3 and the job information is sent to Amazon SQS.

Which configuration should a solutions architect recommend?

- A. Use one SQS standard queue. Set the visibility timeout of the photos from paid users to zero. Configure the application on the Amazon EC2 instances to prioritize visibility settings so photos from paid users are processed first.
- B. Use one SQS FIFO queue. Assign a higher priority to the photos from paid users so they are processed first.
- C. Use two SQS FIFO queues: one for paid users and one for free users. Set the free queue to use short polling and the paid queue to use long polling.
- **D. Use two SQS standard queues: one for paid users and one for free users. Configure the application on the Amazon EC2 instances to prioritize polling for the paid queue over the free queue.** ✅

**Respuesta correcta:** `D. Use two SQS standard queues: one for paid users and one for free users. Configure the application on the Amazon EC2 instances to prioritize polling for the paid queue over the free queue.`
