<template>
  <v-app>
    <v-app-bar color="primary" prominent>
      <v-app-bar-title class="text-h5">Vue Application</v-app-bar-title>
      <v-spacer></v-spacer>
      <v-btn icon @click="handleReset">
        <v-icon>mdi-refresh</v-icon>
      </v-btn>
    </v-app-bar>

    <v-main>
      <v-container fluid class="fill-height">
        <v-row>
          <v-col cols="12">
            <v-card class="mx-auto" max-width="1200">
              <v-card-text>
                <v-stepper
                  v-model="currentStep"
                  :items="steps"
                  flat
                  class="elevation-0"
                  hide-actions
                >
                </v-stepper>
              </v-card-text>

              <v-divider></v-divider>

              <v-card-text class="pa-6">
                <router-view></router-view>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup lang="ts">
import { computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAppStore } from '@/stores/app'

const route = useRoute()
const router = useRouter()
const appStore = useAppStore()

const steps = [
  { title: 'Upload', value: 1 },
  { title: 'Questionnaire', value: 2 },
  { title: 'Blind Test', value: 3 },
  { title: 'Results', value: 4 },
]

const currentStep = computed(() => {
  return (route.meta.step as number) || 1
})

watch(currentStep, newStep => {
  appStore.setCurrentStep(newStep)
})

function handleReset() {
  appStore.resetStore()
  router.push('/upload')
}
</script>

<style scoped>
.fill-height {
  min-height: calc(100vh - 64px);
}
</style>
