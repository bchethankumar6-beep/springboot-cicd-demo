
pipeline {
    agent any

    environment {
        MAVEN = 'C:\\Program Files\\Apache\\apache-maven-3.10.1\\bin\\mvn.cmd'
        DOCKER = 'C:\\Users\\ADMIN\\AppData\\Local\\Programs\\DockerDesktop\\resources\\bin\\docker.exe'

        BACKEND_IMAGE = 'springboot-cicd-demo-backend'
        FRONTEND_IMAGE = 'springboot-cicd-demo-frontend'

        DOCKERHUB_USER = 'chethan123444'
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build and Test Backend') {
            steps {
                bat "\"${MAVEN}\" -B clean verify"
            }
        }

        stage('Build Frontend and Backend Docker Images') {
    steps {
        bat '''
            "%DOCKER%" build -t "%BACKEND_IMAGE%:latest" -f Dockerfile .
            if errorlevel 1 exit /b 1

            "%DOCKER%" build -t "%FRONTEND_IMAGE%:latest" -f frontend/Dockerfile frontend
            if errorlevel 1 exit /b 1
        '''
    }
}


        stage('Tag Docker Images') {
            steps {
                bat '''
                    "%DOCKER%" tag "%BACKEND_IMAGE%:latest" "%DOCKERHUB_USER%/%BACKEND_IMAGE%:%BUILD_NUMBER%"
                    if errorlevel 1 exit /b 1

                    "%DOCKER%" tag "%FRONTEND_IMAGE%:latest" "%DOCKERHUB_USER%/%FRONTEND_IMAGE%:%BUILD_NUMBER%"
                    if errorlevel 1 exit /b 1
                '''
            }
        }

        stage('Validate Docker Images') {
            steps {
                bat '''
                    "%DOCKER%" image inspect "%DOCKERHUB_USER%/%BACKEND_IMAGE%:%BUILD_NUMBER%"
                    if errorlevel 1 exit /b 1

                    "%DOCKER%" image inspect "%DOCKERHUB_USER%/%FRONTEND_IMAGE%:%BUILD_NUMBER%"
                    if errorlevel 1 exit /b 1
                '''
            }
        }

        stage('Push Both Images to Docker Hub') {
            steps {
                withCredentials([string(
                    credentialsId: 'dockerhub-token-secret',
                    variable: 'DOCKERHUB_TOKEN'
                )]) {
                    bat '''
                        powershell.exe -NoProfile -NonInteractive -Command "$token = $env:DOCKERHUB_TOKEN.Trim(); $token | & $env:DOCKER login -u 'chethan123444' --password-stdin; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }"
                        if errorlevel 1 exit /b 1

                        "%DOCKER%" push "%DOCKERHUB_USER%/%BACKEND_IMAGE%:%BUILD_NUMBER%"
                        if errorlevel 1 exit /b 1

                        "%DOCKER%" push "%DOCKERHUB_USER%/%FRONTEND_IMAGE%:%BUILD_NUMBER%"
                        if errorlevel 1 exit /b 1

                        "%DOCKER%" logout
                    '''
                }
            }
        }
    }

    post {
        success {
            echo 'Full-stack CI/CD pipeline completed successfully!'
        }

        failure {
            echo 'CI/CD pipeline failed. Check the console output.'
        }
    }
}

