<script setup lang="ts">
import { ref } from 'vue'
import type { Priority, BoardFilters } from '@/types/board'

const props = defineProps<{
  currentFilters: BoardFilters
}>()

const emit = defineEmits<{
  close: []
  apply: [filters: BoardFilters]
}>()

const priority = ref<Priority | null>(props.currentFilters.priority)
const dueDateFrom = ref(props.currentFilters.dueDateFrom ?? '')
const dueDateTo = ref(props.currentFilters.dueDateTo ?? '')

const priorityOptions: { label: string; value: Priority; icon: string }[] = [
  { label: 'Baixa', value: 'Baixa', icon: 'keyboard_arrow_down' },
  { label: 'Media', value: 'Media', icon: 'equal' },
  { label: 'Alta', value: 'Alta', icon: 'keyboard_double_arrow_up' },
]

function selectPriority(value: Priority) {
  priority.value = priority.value === value ? null : value
}

function handleApply() {
  emit('apply', {
    priority: priority.value,
    dueDateFrom: dueDateFrom.value || null,
    dueDateTo: dueDateTo.value || null,
  })
}

function handleClear() {
  emit('apply', {
    priority: null,
    dueDateFrom: null,
    dueDateTo: null,
  })
}

function handleOverlayClick(event: MouseEvent) {
  if (event.target === event.currentTarget) {
    emit('close')
  }
}
</script>

<template>
  <div class="modal-overlay" @click="handleOverlayClick">
    <div class="modal-content">
      <div class="modal-header">
        <h3>Filtros</h3>
        <button class="close-btn" @click="$emit('close')">
          <span class="material-symbols-outlined">close</span>
        </button>
      </div>

      <div class="modal-body">
        <!-- Prioridade -->
        <div class="filter-section">
          <label class="filter-label">Prioridade</label>
          <div class="priority-options">
            <button
              v-for="opt in priorityOptions"
              :key="opt.value"
              class="priority-btn"
              :class="[opt.value.toLowerCase(), { active: priority === opt.value }]"
              @click="selectPriority(opt.value)"
            >
              <span class="material-symbols-outlined priority-icon">{{ opt.icon }}</span>
              {{ opt.label }}
            </button>
          </div>
        </div>

        <!-- Data -->
        <div class="filter-section">
          <label class="filter-label">Data de entrega</label>
          <div class="date-range">
            <div class="date-field">
              <label class="date-label">De</label>
              <input type="date" v-model="dueDateFrom" class="date-input" />
            </div>
            <div class="date-field">
              <label class="date-label">Ate</label>
              <input type="date" v-model="dueDateTo" class="date-input" />
            </div>
          </div>
        </div>
      </div>

      <div class="modal-footer">
        <button class="btn-clear" @click="handleClear">
          <span class="material-symbols-outlined">filter_list_off</span>
          Limpar filtros
        </button>
        <button class="btn-apply" @click="handleApply">Aplicar</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  padding: 1rem;
}

.modal-content {
  background: #ffffff;
  border-radius: 12px;
  width: 100%;
  max-width: 420px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  display: flex;
  flex-direction: column;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.25rem 1.5rem;
  border-bottom: 1px solid #dfe1e6;
}

.modal-header h3 {
  margin: 0;
  font-size: 1.125rem;
  font-weight: 600;
  color: #172b4d;
}

.close-btn {
  background: transparent;
  border: none;
  cursor: pointer;
  color: #6b778c;
  display: flex;
  padding: 4px;
  border-radius: 4px;
}

.close-btn:hover {
  background-color: #091e4214;
  color: #172b4d;
}

.modal-body {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.filter-section {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.filter-label {
  font-size: 0.8rem;
  font-weight: 600;
  color: #44546f;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.priority-options {
  display: flex;
  gap: 0.5rem;
}

.priority-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 0.5rem 0.75rem;
  border-radius: 6px;
  border: 2px solid #dfe1e6;
  background: #ffffff;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s;
  color: #44546f;
}

.priority-btn:hover {
  border-color: #b3bac5;
}

.priority-btn .priority-icon {
  font-size: 1rem;
}

.priority-btn.alta.active {
  border-color: #c9372c;
  background: #ffebe6;
  color: #c9372c;
}

.priority-btn.media.active {
  border-color: #946f00;
  background: #fff7e6;
  color: #946f00;
}

.priority-btn.baixa.active {
  border-color: #0c66e4;
  background: #e9f2ff;
  color: #0c66e4;
}

.date-range {
  display: flex;
  gap: 0.75rem;
}

.date-field {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.date-label {
  font-size: 0.75rem;
  color: #6b778c;
}

.date-input {
  padding: 0.5rem 0.625rem;
  border: 1px solid #dfe1e6;
  border-radius: 6px;
  font-size: 0.875rem;
  color: #172b4d;
  background: #fafbfc;
  width: 100%;
  box-sizing: border-box;
}

.date-input:focus {
  outline: none;
  border-color: #0c66e4;
  box-shadow: 0 0 0 1px #0c66e4;
}

.modal-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 1.5rem;
  border-top: 1px solid #dfe1e6;
}

.btn-clear {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  background: transparent;
  border: none;
  color: #6b778c;
  font-size: 0.85rem;
  font-weight: 500;
  cursor: pointer;
  padding: 0.5rem 0.75rem;
  border-radius: 6px;
  transition: all 0.15s;
}

.btn-clear:hover {
  background-color: #f4f5f7;
  color: #172b4d;
}

.btn-clear .material-symbols-outlined {
  font-size: 1.1rem;
}

.btn-apply {
  background-color: #0c66e4;
  color: #ffffff;
  border: none;
  padding: 0.5rem 1.5rem;
  border-radius: 6px;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.15s;
}

.btn-apply:hover {
  background-color: #0052cc;
}

@media (max-width: 480px) {
  .priority-options {
    flex-direction: column;
  }

  .date-range {
    flex-direction: column;
  }
}
</style>
