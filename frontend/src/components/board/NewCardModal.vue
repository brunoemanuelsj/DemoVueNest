<script setup lang="ts">
import { ref, computed } from 'vue'
import type { Priority } from '@/types/board'

const emit = defineEmits<{
  close: []
  create: [
    payload: {
      title: string
      description: string
      priority: Priority | null
      dueDate: string | null
    },
  ]
}>()

const title = ref('')
const description = ref('')
const priority = ref<Priority | null>(null)
const dueDate = ref('')
const submitting = ref(false)

const isValid = computed(() => title.value.trim().length > 0)

const priorityOptions: { label: string; value: Priority }[] = [
  { label: 'Baixa', value: 'Baixa' },
  { label: 'Media', value: 'Media' },
  { label: 'Alta', value: 'Alta' },
]

function selectPriority(value: Priority) {
  priority.value = priority.value === value ? null : value
}

async function handleSubmit() {
  if (!isValid.value || submitting.value) return

  submitting.value = true
  emit('create', {
    title: title.value.trim(),
    description: description.value.trim(),
    priority: priority.value,
    dueDate: dueDate.value || null,
  })
}

function handleOverlayClick(event: MouseEvent) {
  if (event.target === event.currentTarget) {
    emit('close')
  }
}

function resetSubmitting() {
  submitting.value = false
}

defineExpose({ resetSubmitting })
</script>

<template>
  <div class="modal-overlay" @click="handleOverlayClick">
    <div class="modal-container">
      <div class="modal-header">
        <h2>Novo Card</h2>
        <button class="close-btn" @click="$emit('close')">
          <span class="material-symbols-outlined">close</span>
        </button>
      </div>

      <form class="modal-body" @submit.prevent="handleSubmit">
        <div class="form-group">
          <label for="card-title">Titulo *</label>
          <input
            id="card-title"
            v-model="title"
            type="text"
            placeholder="Digite o titulo do card"
            autofocus
          />
        </div>

        <div class="form-group">
          <label for="card-description">Descricao</label>
          <textarea
            id="card-description"
            v-model="description"
            placeholder="Descreva o card (opcional)"
            rows="3"
          />
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>Prioridade</label>
            <div class="priority-options">
              <button
                v-for="opt in priorityOptions"
                :key="opt.value"
                type="button"
                class="priority-btn"
                :class="{ active: priority === opt.value, [opt.value.toLowerCase()]: true }"
                @click="selectPriority(opt.value)"
              >
                {{ opt.label }}
              </button>
            </div>
          </div>

          <div class="form-group">
            <label for="card-due-date">Data de entrega</label>
            <input id="card-due-date" v-model="dueDate" type="date" />
          </div>
        </div>

        <div class="modal-footer">
          <button type="button" class="btn-cancel" @click="$emit('close')">Cancelar</button>
          <button type="submit" class="btn-submit" :disabled="!isValid || submitting">
            <span v-if="submitting" class="material-symbols-outlined spin">progress_activity</span>
            <template v-else>Criar Card</template>
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(9, 30, 66, 0.54);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  animation: fadeIn 0.15s ease;
}

.modal-container {
  background: #ffffff;
  border-radius: 12px;
  width: 100%;
  max-width: 520px;
  margin: 1rem;
  box-shadow:
    0 8px 16px rgba(9, 30, 66, 0.25),
    0 0 1px rgba(9, 30, 66, 0.31);
  animation: slideUp 0.2s ease;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.25rem 1.5rem;
  border-bottom: 1px solid #dfe1e6;
}

.modal-header h2 {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 600;
  color: #172b4d;
}

.close-btn {
  background: transparent;
  border: none;
  cursor: pointer;
  color: #6b778c;
  display: flex;
  align-items: center;
  justify-content: center;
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
  gap: 1.25rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.form-group label {
  font-size: 0.8rem;
  font-weight: 600;
  color: #44546f;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.form-group input[type='text'],
.form-group input[type='date'],
.form-group textarea {
  padding: 0.6rem 0.75rem;
  border: 1px solid #dfe1e6;
  border-radius: 6px;
  font-size: 0.9rem;
  color: #172b4d;
  background: #fafbfc;
  transition:
    border-color 0.2s,
    background-color 0.2s;
  font-family: inherit;
  resize: vertical;
}

.form-group input[type='text']:focus,
.form-group input[type='date']:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #0c66e4;
  background: #ffffff;
  box-shadow: 0 0 0 1px #0c66e4;
}

.form-row {
  display: flex;
  gap: 1.25rem;
}

.form-row .form-group {
  flex: 1;
}

.priority-options {
  display: flex;
  gap: 0.5rem;
}

.priority-btn {
  flex: 1;
  padding: 0.45rem 0.5rem;
  border: 1px solid #dfe1e6;
  border-radius: 6px;
  background: #fafbfc;
  color: #44546f;
  font-size: 0.8rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s;
}

.priority-btn:hover {
  background: #f1f2f4;
}

.priority-btn.active.baixa {
  background: #e9f2ff;
  border-color: #0c66e4;
  color: #0c66e4;
}

.priority-btn.active.media {
  background: #fff7e6;
  border-color: #cf9f02;
  color: #946f00;
}

.priority-btn.active.alta {
  background: #ffebe6;
  border-color: #c9372c;
  color: #c9372c;
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;
  padding-top: 0.5rem;
}

.btn-cancel {
  padding: 0.5rem 1rem;
  border: 1px solid #dfe1e6;
  border-radius: 6px;
  background: #ffffff;
  color: #42526e;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s;
}

.btn-cancel:hover {
  background: #f4f5f7;
}

.btn-submit {
  padding: 0.5rem 1.25rem;
  border: none;
  border-radius: 6px;
  background: #0c66e4;
  color: #ffffff;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 100px;
}

.btn-submit:hover:not(:disabled) {
  background: #0052cc;
}

.btn-submit:disabled {
  background: #091e4214;
  color: #a5adba;
  cursor: not-allowed;
}

.spin {
  font-size: 1.2rem;
  animation: spin 1s linear infinite;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@media (max-width: 560px) {
  .form-row {
    flex-direction: column;
  }
}
</style>
