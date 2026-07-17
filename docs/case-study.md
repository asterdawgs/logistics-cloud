# Cloud-Native Smart Logistics System

## Description
Designed and deployed a scalable cloud infrastructure using Kubernetes, Docker, Terraform, and CI/CD pipelines.

## Key Achievements
- Built Order, Driver, and Dispatch Node.js microservices.
- Connected the Order Service to PostgreSQL.
- Deployed the system to Minikube Kubernetes.
- Configured an HPA for the Order Service.
- Integrated n8n automation with Ollama AI insights.
- Exposed Prometheus metrics and used Grafana dashboards.
- Created Terraform infrastructure code.
- Built a GitHub Actions CI/CD pipeline.
- Published a live AWS EC2 gateway.

## Architecture Decision
A hybrid training architecture was used. AWS EC2 hosts the lightweight public API while Minikube, Ollama, n8n, Prometheus, and Grafana run locally because a Free Tier micro instance cannot reliably host every component together.

## Resume Entry
**Cloud-Native Smart Logistics System - Capstone Project**

Designed and deployed a logistics platform using Node.js microservices, PostgreSQL, Docker, Kubernetes, Terraform, GitHub Actions, n8n, Ollama, Prometheus, and Grafana. Implemented orchestration, autoscaling, AI-assisted dispatch automation, monitoring, and automated AWS deployment.
