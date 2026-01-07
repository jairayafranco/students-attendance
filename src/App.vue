<script setup>
import { ref } from 'vue'
import Dashboard from './components/Dashboard.vue'
import Grades from './components/Grades.vue'

const currentTab = ref('dashboard')
</script>

<template>
  <div class="min-h-screen bg-gray-50 dark:bg-zinc-900 text-gray-800 dark:text-gray-100">
    <div class="container mx-auto p-4 md:p-8">
      <header class="mb-8">
        <div class="flex items-center justify-between mb-6">
          <div class="flex items-center gap-3">
            <img src="/vite.svg" class="h-8 w-8" alt="Logo" />
            <h1 class="text-2xl font-bold tracking-tight">Student Attendance</h1>
          </div>
          <div class="flex gap-4">
            <!-- Placeholder for User Menu -->
            <div class="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold">
              U
            </div>
          </div>
        </div>

        <!-- Navigation Tabs -->
        <nav class="flex gap-4 border-b border-gray-200 dark:border-zinc-700">
          <button 
            @click="currentTab = 'dashboard'"
            class="pb-2 px-1 font-medium transition border-b-2"
            :class="currentTab === 'dashboard' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'"
          >
            Dashboard
          </button>
          <button 
            @click="currentTab = 'grades'"
            class="pb-2 px-1 font-medium transition border-b-2"
            :class="currentTab === 'grades' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'"
          >
            Calificaciones
          </button>
        </nav>
      </header>
      
      <main>
        <KeepAlive>
          <component :is="currentTab === 'dashboard' ? Dashboard : Grades" />
        </KeepAlive>
      </main>
    </div>
  </div>
</template>

<style>
/* Global overrides if needed */
body {
  background-color: transparent; /* Handled by container */
}
</style>
