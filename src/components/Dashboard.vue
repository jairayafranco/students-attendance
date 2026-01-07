<script setup>
import { computed, ref } from 'vue'
import { useAppStore } from '../stores/app'

const store = useAppStore()
const newTaskTitle = ref('')

// Calendar Helpers
const currentDate = new Date()
const currentMonth = currentDate.toLocaleString('default', { month: 'long' })
const currentYear = currentDate.getFullYear()
const daysInMonth = new Date(currentYear, currentDate.getMonth() + 1, 0).getDate()
const firstDayOfMonth = new Date(currentYear, currentDate.getMonth(), 1).getDay()

// State
const selectedDate = ref(new Date().toISOString().split('T')[0]) // YYYY-MM-DD format

function selectDate(day) {
  if (!day) return
  const month = (currentDate.getMonth() + 1).toString().padStart(2, '0')
  const d = day.toString().padStart(2, '0')
  selectedDate.value = `${currentYear}-${month}-${d}`
}

const days = computed(() => {
  const d = []
  // Padding for empty days at start of month
  for (let i = 0; i < firstDayOfMonth; i++) {
    d.push({ day: '', empty: true })
  }
  // Days of month
  for (let i = 1; i <= daysInMonth; i++) {
    const month = (currentDate.getMonth() + 1).toString().padStart(2, '0')
    const dayStr = i.toString().padStart(2, '0')
    const fullDate = `${currentYear}-${month}-${dayStr}`
    
    const isToday = i === currentDate.getDate()
    const isSelected = fullDate === selectedDate.value
    // Check if day has tasks
    const hasTasks = store.tasks.some(t => t.date === fullDate && t.status === 'pending')
    
    d.push({ day: i, empty: false, isToday, isSelected, hasTasks })
  }
  return d
})

const filteredTasks = computed(() => {
  return store.tasks.filter(t => t.date === selectedDate.value)
})

const stats = computed(() => ({
  pending: filteredTasks.value.filter(t => t.status === 'pending').length,
  completed: filteredTasks.value.filter(t => t.status === 'completed').length,
  total: filteredTasks.value.length
}))

function addNewTask() {
  if (!newTaskTitle.value.trim()) return
  store.addTask({ 
    title: newTaskTitle.value,
    date: selectedDate.value
  })
  newTaskTitle.value = ''
}
</script>

<template>
  <div class="grid grid-cols-1 md:grid-cols-12 gap-6">
    <!-- Sidebar / Summary (Mobile: Top, Desktop: Left Col) -->
    <div class="md:col-span-3 space-y-4">
      <div class="bg-white dark:bg-zinc-800 p-4 rounded-lg shadow border border-gray-100 dark:border-zinc-700">
        <h2 class="text-xl font-bold mb-2">Resumen</h2>
        <div class="flex justify-between items-center mb-2">
          <span class="text-gray-500">Pendientes</span>
          <span class="font-bold text-orange-500">{{ stats.pending }}</span>
        </div>
        <div class="flex justify-between items-center">
          <span class="text-gray-500">Completadas</span>
          <span class="font-bold text-green-500">{{ stats.completed }}</span>
        </div>
        <div class="mt-4 pt-4 border-t border-gray-100 dark:border-zinc-700">
          <div class="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
            <div class="bg-indigo-600 h-2.5 rounded-full" :style="{ width: stats.total ? (stats.completed / stats.total) * 100 + '%' : '0%' }"></div>
          </div>
        </div>
      </div>
    </div>

    <!-- Main Content -->
    <div class="md:col-span-9 space-y-6">
      
      <!-- Calendar Section -->
      <section class="bg-white dark:bg-zinc-800 p-6 rounded-lg shadow border border-gray-100 dark:border-zinc-700">
        <div class="flex justify-between items-center mb-4">
          <h2 class="text-xl font-bold capitalize">{{ currentMonth }} {{ currentYear }}</h2>
          <button class="text-sm text-indigo-500 hover:underline">Ver completo</button>
        </div>
        <div class="grid grid-cols-7 gap-2 text-center text-sm mb-2 text-gray-400 font-medium">
          <div>D</div><div>L</div><div>M</div><div>M</div><div>J</div><div>V</div><div>S</div>
        </div>
        <div class="grid grid-cols-7 gap-2 text-sm">
          <div 
            v-for="(day, idx) in days" 
            :key="idx" 
            @click="selectDate(day.day)"
            class="h-10 flex flex-col items-center justify-center rounded-md relative transition-all duration-200"
            :class="[
              day.empty ? 'invisible' : 'cursor-pointer',
              day.isSelected ? 'bg-indigo-600 text-white font-bold shadow-md transform scale-105' : 'hover:bg-gray-50 dark:hover:bg-zinc-700',
              day.isToday && !day.isSelected ? 'border border-indigo-600 text-indigo-600 font-bold' : ''
            ]"
          >
            <span>{{ day.day }}</span>
            <span v-if="day.hasTasks && !day.isSelected" class="w-1.5 h-1.5 bg-orange-400 rounded-full mt-0.5"></span>
          </div>
        </div>
      </section>

      <!-- Tasks Section -->
      <section class="bg-white dark:bg-zinc-800 p-6 rounded-lg shadow border border-gray-100 dark:border-zinc-700">
        <div class="flex justify-between items-center mb-4">
          <h2 class="text-xl font-bold">Tareas del {{ selectedDate }}</h2>
          <span class="text-xs bg-gray-100 dark:bg-zinc-700 px-2 py-1 rounded text-gray-500">{{ stats.pending }} pendientes</span>
        </div>

        <!-- Add Task Input -->
        <div class="flex gap-2 mb-4">
          <input 
            v-model="newTaskTitle" 
            @keyup.enter="addNewTask"
            type="text" 
            placeholder="Nueva tarea para este día..." 
            class="flex-1 p-2 rounded border border-gray-300 dark:border-zinc-600 bg-transparent focus:border-indigo-500 focus:outline-none"
          >
          <button 
            @click="addNewTask"
            class="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition"
          >
            +
          </button>
        </div>

        <!-- Task List -->
        <div class="space-y-2 max-h-60 overflow-y-auto">
          <div 
            v-for="task in filteredTasks" 
            :key="task.id" 
            class="flex items-center gap-3 p-3 rounded border border-gray-100 dark:border-zinc-700 hover:shadow-sm transition group"
            :class="{'opacity-60': task.status === 'completed'}"
          >
            <input 
              type="checkbox" 
              :checked="task.status === 'completed'" 
              @change="store.toggleTask(task.id)"
              class="w-5 h-5 text-indigo-600 rounded focus:ring-indigo-500"
            >
            <span 
              class="flex-1" 
              :class="{'line-through text-gray-400': task.status === 'completed'}"
            >
              {{ task.title }}
            </span>
            <button 
              @click="store.deleteTask(task.id)"
              class="text-red-400 opacity-0 group-hover:opacity-100 hover:text-red-600 transition"
            >
              ×
            </button>
          </div>
          <p v-if="filteredTasks.length === 0" class="text-center text-gray-400 py-4 italic">
            No hay tareas pendientes. ¡Buen trabajo!
          </p>
        </div>
      </section>
    </div>
  </div>
</template>
