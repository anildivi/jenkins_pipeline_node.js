# Jenkins CI/CD Pipeline Demo (Beginner Project)

A minimal Node.js app wired up to a Jenkins pipeline that builds, tests,
dockerizes, pushes the image, and deploys it. Good first hands-on
CI/CD project for a Cloud/DevOps portfolio.

## What this pipeline does

1. **Checkout** – pulls code from GitHub
2. **Install Dependencies** – `npm install`
3. **Run Tests** – `npm test` (Jest + Supertest)
4. **Build Docker Image** – packages the app into a container
5. **Push Docker Image** – pushes to Docker Hub
6. **Deploy** – runs the container (locally on the agent for this demo)

## Prerequisites

- A GitHub account (to host this repo)
- A Docker Hub account (to push images)
- Jenkins installed (locally via Docker, or on an EC2 instance)
- Docker installed on the Jenkins agent/host
- Jenkins plugins: **Git**, **Docker Pipeline**, **Pipeline**

## Step-by-step setup

### 1. Push this project to GitHub
```bash
git init
git add .
git commit -m "Initial commit: Jenkins CI/CD demo"
git remote add origin https://github.com/your-username/jenkins-cicd-demo.git
git push -u origin main
```

### 2. Run Jenkins locally (quickest way)
```bash
docker run -d --name jenkins -p 8080:8080 -p 50000:50000 \
  -v jenkins_home:/var/jenkins_home \
  -v /var/run/docker.sock:/var/run/docker.sock \
  jenkins/jenkins:lts
```
Visit `http://localhost:8080` and follow the setup wizard (it'll give you
an initial admin password in the container logs: `docker logs jenkins`).

### 3. Install required plugins
Manage Jenkins → Plugins → install **Docker Pipeline** and **Git** (Pipeline
is included by default).

### 4. Add Docker Hub credentials in Jenkins
Manage Jenkins → Credentials → Add Credentials
- Kind: Username with password
- ID: `dockerhub-creds` (must match the Jenkinsfile)
- Username/Password: your Docker Hub login

### 5. Update the Jenkinsfile
Replace:
- `your-username/jenkins-cicd-demo` (Git URL) with your actual repo
- `yourdockerhubuser/jenkins-cicd-demo` (IMAGE_NAME) with your Docker Hub username

### 6. Create the pipeline job
New Item → Pipeline → name it `jenkins-cicd-demo`
→ Pipeline section → Definition: "Pipeline script from SCM"
→ SCM: Git → paste your repo URL → Script Path: `Jenkinsfile`
→ Save → **Build Now**

### 7. Verify
Once the build succeeds, visit `http://localhost:3000` (or your Jenkins
host's IP) to see the app running, and `http://localhost:3000/health`
for the health check endpoint.

## Next steps to level this up

- Add a **webhook** so Jenkins triggers automatically on every Git push
- Add a **linting stage** (ESLint) before tests
- Replace the local `docker run` deploy step with a real deploy to
  **AWS ECS/EKS** using Terraform or the AWS CLI
- Add **Slack/email notifications** in the `post` block
- Add a **staging vs production** branch strategy (deploy only on `main`)
