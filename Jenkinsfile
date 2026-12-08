pipeline {
    agent any

    environment {
        DOCKER_NETWORK = 'govcon-net'
        BACKEND_IMAGE  = 'govcon-product-springboot:latest'
        FRONTEND_IMAGE = 'govcon-product-ui:latest'
        BACKEND_CONT   = 'product-springboot-app'
        FRONTEND_CONT  = 'product-ui-app'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build Docker Images') {
            parallel {
                stage('Build Spring Boot Image') {
                    steps {
                        sh "docker build -t ${BACKEND_IMAGE} ./product-springboot"
                    }
                }
                stage('Build React UI Image') {
                    steps {
                        sh "docker build -t ${FRONTEND_IMAGE} ./product-ui"
                    }
                }
            }
        }

        stage('Deploy on govcon-net') {
            steps {
                sh """
                    docker network inspect ${DOCKER_NETWORK} >/dev/null 2>&1 || docker network create ${DOCKER_NETWORK}

                    docker rm -f ${BACKEND_CONT} 2>/dev/null || true
                    docker run -d \
                      --name ${BACKEND_CONT} \
                      --restart unless-stopped \
                      --network ${DOCKER_NETWORK} \
                      -e SPRING_PROFILES_ACTIVE=dev \
                      -p 8081:8081 \
                      ${BACKEND_IMAGE}

                    docker rm -f ${FRONTEND_CONT} 2>/dev/null || true
                    docker run -d \
                      --name ${FRONTEND_CONT} \
                      --restart unless-stopped \
                      --network ${DOCKER_NETWORK} \
                      -p 3000:80 \
                      ${FRONTEND_IMAGE}
                """
            }
        }

        stage('Verify & Cleanup') {
            steps {
                sh """
                    docker ps --filter "name=${BACKEND_CONT}" --filter "name=${FRONTEND_CONT}"
                    docker image prune -f
                """
            }
        }
    }
}
