# AWS Live Deployment

Reuse the Week 12 Ubuntu EC2 instance if it is still running.

```bash
sudo apt update
sudo apt install docker.io docker-compose-v2 git nginx -y
sudo systemctl enable --now docker
cd ~
git clone https://github.com/YOUR_USERNAME/logistics-cloud.git
cd logistics-cloud
sudo docker compose -f docker-compose.live.yml up -d --build
```

Create `/etc/nginx/sites-available/logistics`:

```nginx
server {
  listen 80 default_server;
  server_name _;
  location /order/ { proxy_pass http://127.0.0.1:3001/; }
  location /driver/ { proxy_pass http://127.0.0.1:3002/; }
  location /dispatch/ { proxy_pass http://127.0.0.1:3003/; }
  location / { default_type text/html; return 200 '<h1>Cloud-Native Smart Logistics System</h1><p>Microservices deployed on AWS.</p>'; }
}
```

Enable it:

```bash
sudo rm -f /etc/nginx/sites-enabled/default
sudo ln -sf /etc/nginx/sites-available/logistics /etc/nginx/sites-enabled/logistics
sudo nginx -t
sudo systemctl reload nginx
```

Test:
- `http://PUBLIC_IP/`
- `http://PUBLIC_IP/order/health`
- `http://PUBLIC_IP/driver/health`
- `http://PUBLIC_IP/dispatch/health`

The public Free Tier instance hosts the lightweight services. Ollama, n8n, Prometheus, Grafana, and Minikube remain local because they are too resource-heavy for a micro instance.
