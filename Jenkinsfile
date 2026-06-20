pipeline {
    agent any

    environment {
        IMAGE_NAME = "yourdockerhubuser/jenkins-cicd-demo"
        IMAGE_TAG  = "${env.BUILD_NUMBER}"
    }

    stages {

        stage('Checkout') {
            steps {
                // Pulls the source code from your Git repo
                git branch: 'main', url: 'https://github.com/your-username/jenkins-cicd-demo.git'
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm install'
            }
        }

        stage('Run Tests') {
            steps {
                sh 'npm test'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh "docker build -t ${IMAGE_NAME}:${IMAGE_TAG} ."
            }
        }

        stage('Push Docker Image') {
            steps {
                withCredentials([usernamePassword(credentialsId: 'dockerhub-creds',
                                                    usernameVariable: 'DOCKER_USER',
                                                    passwordVariable: 'DOCKER_PASS')]) {
                    sh """
                        echo \$DOCKER_PASS | docker login -u \$DOCKER_USER --password-stdin
                        docker push ${IMAGE_NAME}:${IMAGE_TAG}
                    """
                }
            }
        }

        stage('Deploy') {
            steps {
                // Beginner version: just run the container locally on the Jenkins agent.
                // Later you can swap this for a deploy to AWS ECS/EKS, etc.
                sh """
                    docker rm -f jenkins-cicd-demo || true
                    docker run -d --name jenkins-cicd-demo -p 3000:3000 ${IMAGE_NAME}:${IMAGE_TAG}
                """
            }
        }
    }

    post {
        success {
            echo "Pipeline succeeded! App deployed on port 3000."
        }
        failure {
            echo "Pipeline failed. Check the stage logs above."
        }
    }
}
