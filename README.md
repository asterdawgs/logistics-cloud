# Cloud-Native Smart Logistics System

This capstone demonstrates Node.js microservices, PostgreSQL, Docker, Kubernetes, HPA, n8n, Ollama, Prometheus, Grafana, Terraform, and GitHub Actions.

## Fast local start

1. Keep Ollama running on port 11434.
2. Keep the published n8n webhook running on port 5678 at `/webhook/dispatch`.
3. Run:

```powershell
docker compose up -d --build
docker compose ps
```

Endpoints:
- http://localhost:3001/health
- http://localhost:3002/health
- http://localhost:3003/health
- http://localhost:9091
- http://localhost:3005

## Kubernetes

```powershell
minikube start --driver=docker
minikube addons enable metrics-server
minikube image build -t order-service:v1 .\services\order-service
minikube image build -t driver-service:v1 .\services\driver-service
minikube image build -t dispatch-service:v1 .\services\dispatch-service
kubectl apply -f .\k8s
kubectl get pods -n logistics
kubectl get svc -n logistics
kubectl get hpa -n logistics
minikube service logistics-gateway -n logistics --url
```

## Public AWS deployment

See `docs/aws-live-deployment.md`.
