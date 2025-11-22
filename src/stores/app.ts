import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAppStore = defineStore('app', () => {
  const currentStep = ref(1)
  const uploadedFiles = ref<File[]>([])
  const questionnaireData = ref<Record<string, unknown>>({})
  const testResults = ref<Record<string, unknown>>({})

  function setCurrentStep(step: number) {
    currentStep.value = step
  }

  function setUploadedFiles(files: File[]) {
    uploadedFiles.value = files
  }

  function updateQuestionnaireData(data: Record<string, unknown>) {
    questionnaireData.value = { ...questionnaireData.value, ...data }
  }

  function setTestResults(results: Record<string, unknown>) {
    testResults.value = results
  }

  function resetStore() {
    currentStep.value = 1
    uploadedFiles.value = []
    questionnaireData.value = {}
    testResults.value = {}
  }

  return {
    currentStep,
    uploadedFiles,
    questionnaireData,
    testResults,
    setCurrentStep,
    setUploadedFiles,
    updateQuestionnaireData,
    setTestResults,
    resetStore,
  }
})
