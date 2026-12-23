pipeline {
    agent any

    options {
        timeout(time: 20, unit: 'MINUTES')
    }

    environment {
        CI = 'true'
        PW_TEST_HTML_REPORT_OPEN = 'never'
    }

    stages {
        stage('Installation') {
            steps {
                bat 'node -v'
                bat 'npm ci'
                bat 'npx playwright install chromium'
            }
        }

        stage('Tests API (Postman)') {
            steps {
                catchError(buildResult: 'FAILURE', stageResult: 'FAILURE') {
                    bat 'npx --yes newman run "postman/Automation Exercise API.postman_collection.json" --reporters cli,junit --reporter-junit-export newman-results/junit.xml'
                }
            }
        }

        stage('Tests Playwright (code)') {
            environment {
                PLAYWRIGHT_HTML_REPORT = 'playwright-report-code'
            }
            steps {
                catchError(buildResult: 'FAILURE', stageResult: 'FAILURE') {
                    bat 'npx playwright test --project=chromium'
                }
            }
        }

        stage('Tests Gherkin') {
            environment {
                PLAYWRIGHT_HTML_REPORT = 'playwright-report-gherkin'
            }
            steps {
                bat 'npx bddgen -c playwright.bdd.config.ts'
                catchError(buildResult: 'FAILURE', stageResult: 'FAILURE') {
                    bat 'npx playwright test -c playwright.bdd.config.ts'
                }
            }
        }
    }

    post {
        always {
            junit allowEmptyResults: true, testResults: 'newman-results/*.xml'
            archiveArtifacts artifacts: 'playwright-report-*/**, newman-results/**', allowEmptyArchive: true
        }
    }
}