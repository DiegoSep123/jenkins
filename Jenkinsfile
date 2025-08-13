pipeline {
  agent any

  environment {
    IMAGE_NAME    = "sample-app:latest"
    CONTAINER_NAME= "sample-app"
    HOST_PORT     = "8888"
    APP_PORT      = "8888"
  }

  stages {
    stage('Checkout') {
      steps {
        checkout scm
      }
    }

    stage('Build Docker image') {
      steps {
        sh '''
          echo "Construyendo imagen Docker..."
          docker build -t $IMAGE_NAME .
        '''
      }
    }

    stage('Deploy container') {
      steps {
        sh '''
          echo "Recreando contenedor..."
          (docker rm -f $CONTAINER_NAME || true)
          docker run -d --name $CONTAINER_NAME -p ${HOST_PORT}:${APP_PORT} $IMAGE_NAME
        '''
      }
    }

    stage('Smoke test') {
      steps {
        sh '''
          echo "Validando disponibilidad en http://localhost:${HOST_PORT}"
          for i in $(seq 1 10); do
            if curl -fsS "http://localhost:${HOST_PORT}/" >/dev/null; then
              echo "OK"
              exit 0
            fi
            echo "Reintentando ($i/10)..."
            sleep 2
          done
          echo "Fallo smoke test"
          docker logs $CONTAINER_NAME || true
          exit 1
        '''
      }
    }
  }

  post {
    success {
      echo "Pipeline OK: imagen construida y app disponible en puerto ${HOST_PORT}"
    }
    failure {
      echo "Pipeline FALLÓ: revisa consola y logs del contenedor"
    }
  }
}
