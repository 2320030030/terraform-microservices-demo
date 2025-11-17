pipeline {
    agent any

    stages {

        stage('Clone Repository') {
            steps {
                echo 'Repository will be automatically checked out by Jenkins.'
            }
        }

        stage('Run Build Script') {
            steps {
                // Run Windows batch script
                bat 'build.bat'
            }
        }
    }
}
