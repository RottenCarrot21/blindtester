<template>
  <div class="questionnaire-view">
    <h2 class="text-h4 mb-4">Questionnaire</h2>
    <p class="text-body-1 mb-6">
      Please answer the following questions to customize your experience.
    </p>

    <v-form ref="form" v-model="valid">
      <v-text-field
        v-model="formData.name"
        label="Your Name"
        :rules="[rules.required]"
        class="mb-4"
      ></v-text-field>

      <v-text-field
        v-model="formData.email"
        label="Email Address"
        type="email"
        :rules="[rules.required, rules.email]"
        class="mb-4"
      ></v-text-field>

      <v-select
        v-model="formData.preference"
        label="Preference"
        :items="preferences"
        :rules="[rules.required]"
        class="mb-4"
      ></v-select>

      <v-textarea
        v-model="formData.comments"
        label="Additional Comments"
        rows="3"
        class="mb-4"
      ></v-textarea>
    </v-form>

    <div class="d-flex justify-space-between">
      <v-btn size="large" @click="handleBack">
        <v-icon start>mdi-arrow-left</v-icon>
        Back
      </v-btn>
      <v-btn color="primary" size="large" :disabled="!valid" @click="handleNext">
        Next
        <v-icon end>mdi-arrow-right</v-icon>
      </v-btn>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '@/stores/app'

const router = useRouter()
const appStore = useAppStore()
const valid = ref(false)
const form = ref()

const formData = ref({
  name: '',
  email: '',
  preference: '',
  comments: '',
})

const preferences = ['Option A', 'Option B', 'Option C']

const rules = {
  required: (value: string) => !!value || 'This field is required',
  email: (value: string) => {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return pattern.test(value) || 'Invalid email address'
  },
}

function handleBack() {
  router.push('/upload')
}

function handleNext() {
  if (valid.value) {
    appStore.updateQuestionnaireData(formData.value)
    router.push('/blind-test')
  }
}
</script>
