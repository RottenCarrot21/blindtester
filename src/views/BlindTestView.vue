<template>
  <div class="blind-test-view">
    <h2 class="text-h4 mb-4">Blind Test</h2>
    <p class="text-body-1 mb-6">
      Participate in a blind test to evaluate different options without bias.
    </p>

    <v-card v-for="(option, index) in options" :key="index" class="mb-4" elevation="2">
      <v-card-text>
        <h3 class="text-h6 mb-2">Option {{ index + 1 }}</h3>
        <p class="text-body-2 mb-4">{{ option.description }}</p>

        <v-rating
          v-model="ratings[index]"
          hover
          color="primary"
          active-color="primary"
          class="mb-2"
        ></v-rating>
      </v-card-text>
    </v-card>

    <v-alert v-if="allRated" type="info" class="mb-4">
      All options have been rated. You can proceed to see the results.
    </v-alert>

    <div class="d-flex justify-space-between">
      <v-btn size="large" @click="handleBack">
        <v-icon start>mdi-arrow-left</v-icon>
        Back
      </v-btn>
      <v-btn color="primary" size="large" :disabled="!allRated" @click="handleNext">
        View Results
        <v-icon end>mdi-arrow-right</v-icon>
      </v-btn>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '@/stores/app'

const router = useRouter()
const appStore = useAppStore()

const options = [
  { description: 'This is a sample option for blind testing. Rate your experience.' },
  { description: 'Another option to evaluate. Consider all aspects carefully.' },
  { description: 'A third option for comparison. Your honest feedback matters.' },
]

const ratings = ref<number[]>([0, 0, 0])

const allRated = computed(() => {
  return ratings.value.every(rating => rating > 0)
})

function handleBack() {
  router.push('/questionnaire')
}

function handleNext() {
  if (allRated.value) {
    appStore.setTestResults({
      ratings: ratings.value,
      timestamp: new Date().toISOString(),
    })
    router.push('/results')
  }
}
</script>
