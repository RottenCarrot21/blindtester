<template>
  <div class="results-view">
    <h2 class="text-h4 mb-4">Results</h2>
    <p class="text-body-1 mb-6">Here are your results based on the blind test and questionnaire.</p>

    <v-card class="mb-4" elevation="2">
      <v-card-title>Uploaded Files</v-card-title>
      <v-card-text>
        <v-chip
          v-for="(file, index) in appStore.uploadedFiles"
          :key="index"
          class="ma-1"
          color="primary"
          variant="outlined"
        >
          {{ file.name }}
        </v-chip>
        <p v-if="appStore.uploadedFiles.length === 0" class="text-body-2 text-grey">
          No files uploaded
        </p>
      </v-card-text>
    </v-card>

    <v-card class="mb-4" elevation="2">
      <v-card-title>Questionnaire Data</v-card-title>
      <v-card-text>
        <v-list dense>
          <v-list-item v-for="(value, key) in appStore.questionnaireData" :key="key">
            <template v-slot:prepend>
              <v-icon>mdi-circle-small</v-icon>
            </template>
            <v-list-item-title>{{ key }}</v-list-item-title>
            <v-list-item-subtitle>{{ value }}</v-list-item-subtitle>
          </v-list-item>
        </v-list>
        <p
          v-if="Object.keys(appStore.questionnaireData).length === 0"
          class="text-body-2 text-grey"
        >
          No questionnaire data available
        </p>
      </v-card-text>
    </v-card>

    <v-card class="mb-4" elevation="2">
      <v-card-title>Test Results</v-card-title>
      <v-card-text>
        <div v-if="appStore.testResults.ratings">
          <p class="text-body-2 mb-2">
            Ratings: {{ (appStore.testResults.ratings as number[]).join(', ') }}
          </p>
          <p class="text-body-2">
            Average: {{ calculateAverage(appStore.testResults.ratings as number[]) }}
          </p>
        </div>
        <p v-else class="text-body-2 text-grey">No test results available</p>
      </v-card-text>
    </v-card>

    <v-alert type="success" class="mb-4"> Thank you for completing the process! </v-alert>

    <div class="d-flex justify-space-between">
      <v-btn size="large" @click="handleBack">
        <v-icon start>mdi-arrow-left</v-icon>
        Back
      </v-btn>
      <v-btn color="primary" size="large" @click="handleStartOver">
        Start Over
        <v-icon end>mdi-refresh</v-icon>
      </v-btn>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useAppStore } from '@/stores/app'

const router = useRouter()
const appStore = useAppStore()

function calculateAverage(ratings: number[]): string {
  if (!ratings || ratings.length === 0) return '0'
  const sum = ratings.reduce((acc, rating) => acc + rating, 0)
  return (sum / ratings.length).toFixed(2)
}

function handleBack() {
  router.push('/blind-test')
}

function handleStartOver() {
  appStore.resetStore()
  router.push('/upload')
}
</script>
