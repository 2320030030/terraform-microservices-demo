pipeline {
    agent any

    stages {
        stage('Clone Repository') {
            steps {
                // The built-in git step will clone the repo for Pipeline jobs configured "Pipeline script from SCM".
                echo 'Repository will be checked out by Jenkins (if using Pipeline script from SCM).'
            }
        }

        stage('Run Build Script') {
            steps {
                script {
                    if (isUnix()) {
                        sh 'chmod +x build.sh || true'
                        sh './build.sh'
                    } else {
                        // For Windows agents you can create and call a build.bat, otherwise use Git Bash on agent
                        bat 'bash build.sh'
                    }
                }
            }
        }
    }
}
