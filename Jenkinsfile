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
            archiveArtifacts artifacts: 'playwright-report-*/**', allowEmptyArchive: true
        }
    }
}