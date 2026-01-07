import { defineStore } from 'pinia'

export const useAppStore = defineStore('app', {
  state: () => {
    // Load from localStorage if available
    const saved = localStorage.getItem('student-attendance-store')
    if (saved) {
      return JSON.parse(saved)
    }
    return {
      user: null,
      tasks: [],
      events: [],
      grades: []
    }
  },
  actions: {
    // Helper to sync with localStorage
    saveState() {
      localStorage.setItem('student-attendance-store', JSON.stringify({
        user: this.user,
        tasks: this.tasks,
        events: this.events,
        grades: this.grades
      }))
    },
    setUser(u) {
      this.user = u
      this.saveState()
    },
    addTask(task) {
      this.tasks.push({ 
        id: crypto.randomUUID(), 
        status: 'pending', 
        date: task.date || new Date().toISOString().split('T')[0],
        ...task 
      })
      this.saveState()
    },
    addEvent(event) {
      this.events.push({ id: crypto.randomUUID(), ...event })
      this.saveState()
    },
    addGrade(grade) {
      this.grades.push({ id: crypto.randomUUID(), ...grade })
      this.saveState()
    },
    deleteGrade(id) {
      this.grades = this.grades.filter(g => g.id !== id)
      this.saveState()
    },
    toggleTask(id) {
      const task = this.tasks.find(t => t.id === id)
      if (task) {
        task.status = task.status === 'completed' ? 'pending' : 'completed'
        this.saveState()
      }
    },
    deleteTask(id) {
      this.tasks = this.tasks.filter(t => t.id !== id)
      this.saveState()
    }
  }
})
