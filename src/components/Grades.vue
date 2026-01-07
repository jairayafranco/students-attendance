<script setup>
import { ref, computed } from 'vue'
import { useAppStore } from '../stores/app'

const store = useAppStore()

const newGrade = ref({
  subject: '',
  score: '',
  description: ''
})

const subjects = computed(() => {
  const grouped = {}
  store.grades.forEach(g => {
    if (!grouped[g.subject]) {
      grouped[g.subject] = {
        name: g.subject,
        grades: [],
        average: 0
      }
    }
    grouped[g.subject].grades.push(g)
  })
  
  // Calculate averages
  Object.keys(grouped).forEach(key => {
    const s = grouped[key]
    const sum = s.grades.reduce((acc, curr) => acc + parseFloat(curr.score), 0)
    s.average = (sum / s.grades.length).toFixed(1)
  })
  
  return grouped
})

const overallAverage = computed(() => {
  if (store.grades.length === 0) return 0
  const sum = store.grades.reduce((acc, curr) => acc + parseFloat(curr.score), 0)
  return (sum / store.grades.length).toFixed(1)
})

function addGrade() {
  if (!newGrade.value.subject || !newGrade.value.score) return
  
  store.addGrade({
    subject: newGrade.value.subject,
    score: parseFloat(newGrade.value.score),
    description: newGrade.value.description || 'Sin descripción',
    date: new Date().toISOString().split('T')[0]
  })
  
  newGrade.value.score = ''
  newGrade.value.description = ''
  // Keep subject for easier entry
}

function getScoreColor(score) {
  if (score >= 90) return 'text-green-600'
  if (score >= 70) return 'text-indigo-600'
  if (score >= 60) return 'text-orange-500'
  return 'text-red-500'
}
</script>

<template>
  <div class="grid grid-cols-1 md:grid-cols-12 gap-6">
    <!-- Sidebar / Add Grade -->
    <div class="md:col-span-4 space-y-6">
      <!-- Overall Stats -->
      <div class="bg-white dark:bg-zinc-800 p-6 rounded-lg shadow border border-gray-100 dark:border-zinc-700 text-center">
        <h2 class="text-gray-500 font-medium mb-2">Promedio General</h2>
        <div class="text-5xl font-bold" :class="getScoreColor(overallAverage)">
          {{ overallAverage }}
        </div>
        <p class="text-sm text-gray-400 mt-2">{{ store.grades.length }} calificaciones registradas</p>
      </div>

      <!-- Add Form -->
      <div class="bg-white dark:bg-zinc-800 p-6 rounded-lg shadow border border-gray-100 dark:border-zinc-700">
        <h3 class="text-lg font-bold mb-4">Registrar Nota</h3>
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Materia</label>
            <input 
              v-model="newGrade.subject" 
              type="text" 
              placeholder="Ej. Matemáticas" 
              list="subjects-list"
              class="w-full p-2 rounded border border-gray-300 dark:border-zinc-600 bg-transparent focus:border-indigo-500 focus:outline-none"
            >
            <datalist id="subjects-list">
              <option v-for="(subj, key) in subjects" :key="key" :value="subj.name"></option>
            </datalist>
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Calificación (0-100)</label>
            <input 
              v-model="newGrade.score" 
              type="number" 
              min="0" 
              max="100" 
              placeholder="Ej. 85" 
              class="w-full p-2 rounded border border-gray-300 dark:border-zinc-600 bg-transparent focus:border-indigo-500 focus:outline-none"
            >
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Descripción</label>
            <input 
              v-model="newGrade.description" 
              type="text" 
              placeholder="Ej. Examen Parcial" 
              class="w-full p-2 rounded border border-gray-300 dark:border-zinc-600 bg-transparent focus:border-indigo-500 focus:outline-none"
            >
          </div>

          <button 
            @click="addGrade"
            class="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 transition font-medium"
          >
            Guardar
          </button>
        </div>
      </div>
    </div>

    <!-- Main Content / Grades List -->
    <div class="md:col-span-8 space-y-6">
      <div v-if="Object.keys(subjects).length === 0" class="text-center py-12 bg-white dark:bg-zinc-800 rounded-lg border border-dashed border-gray-300 dark:border-zinc-700">
        <p class="text-gray-500 text-lg">No hay calificaciones registradas aún.</p>
        <p class="text-gray-400 text-sm">Comienza agregando una nota en el panel izquierdo.</p>
      </div>

      <div v-for="(subject, name) in subjects" :key="name" class="bg-white dark:bg-zinc-800 rounded-lg shadow border border-gray-100 dark:border-zinc-700 overflow-hidden">
        <div class="p-4 bg-gray-50 dark:bg-zinc-700/50 border-b border-gray-100 dark:border-zinc-700 flex justify-between items-center">
          <h3 class="text-lg font-bold">{{ name }}</h3>
          <div class="flex items-center gap-2">
            <span class="text-sm text-gray-500">Promedio:</span>
            <span class="font-bold text-lg" :class="getScoreColor(subject.average)">{{ subject.average }}</span>
          </div>
        </div>
        <div class="divide-y divide-gray-100 dark:divide-zinc-700">
          <div v-for="grade in subject.grades" :key="grade.id" class="p-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-zinc-700/30 transition group">
            <div>
              <p class="font-medium">{{ grade.description }}</p>
              <p class="text-xs text-gray-400">{{ grade.date }}</p>
            </div>
            <div class="flex items-center gap-4">
              <span class="font-bold" :class="getScoreColor(grade.score)">{{ grade.score }}</span>
              <button 
                @click="store.deleteGrade(grade.id)"
                class="text-gray-300 hover:text-red-500 transition opacity-0 group-hover:opacity-100"
              >
                Eliminar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
