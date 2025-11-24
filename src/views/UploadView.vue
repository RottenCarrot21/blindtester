<template>
  <div class="upload-view">
    <h2 class="text-h4 mb-4">Upload Files</h2>
    <p class="text-body-1 mb-6">Upload your files to get started with the application.</p>

    <v-file-input
      v-model="files"
      label="Select files"
      multiple
      prepend-icon="mdi-cloud-upload"
      show-size
      counter
      chips
      class="mb-4"
    ></v-file-input>

    <v-alert v-if="files && files.length > 0" type="success" class="mb-4">
      {{ files.length }} file(s) selected
    </v-alert>

    <div class="d-flex justify-end">
      <v-btn
        color="primary"
        size="large"
        :disabled="!files || files.length === 0"
        @click="handleNext"
      >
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
const files = ref<File[]>([])

function handleNext() {
  if (files.value && files.value.length > 0) {
    appStore.setUploadedFiles(files.value)
    router.push('/questionnaire')
  }
}
</script>
