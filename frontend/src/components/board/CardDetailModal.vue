<script setup lang="ts">
import type { BoardCard } from '@/types/board'

defineProps<{
  card: BoardCard
}>()

const emit = defineEmits<{
  close: []
}>()

function handleOverlayClick(event: MouseEvent) {
  if (event.target === event.currentTarget) {
    emit('close')
  }
}

function formatDate(dateStr: string): string {
  const [year, month, day] = dateStr.split('-')
  return `${day}/${month}/${year}`
}

function isOverdue(dateStr: string): boolean {
  return new Date(dateStr) < new Date()
}
</script>

<template>
  <div class="modal-overlay" @click="handleOverlayClick">
    <div class="modal-container">
      <div class="modal-header">
        <h2>{{ card.title }}</h2>
        <button class="close-btn" @click="$emit('close')">
          <span class="material-symbols-outlined">close</span>
        </button>
      </div>

      <div class="modal-body">
        <div class="detail-section" v-if="card.description">
          <div class="section-label">
            <span class="material-symbols-outlined">subject</span>
            Descricao
          </div>
          <p class="description-text">{{ card.description }}</p>
        </div>

        <div class="detail-row">
          <div class="detail-section" v-if="card.priority">
            <div class="section-label">
              <span class="material-symbols-outlined">flag</span>
              Prioridade
            </div>
            <span class="priority-badge" :class="card.priority.toLowerCase()">
              <span class="material-symbols-outlined priority-icon" v-if="card.priority === 'Alta'"
                >keyboard_double_arrow_up</span
              >
              <span
                class="material-symbols-outlined priority-icon"
                v-else-if="card.priority === 'Media'"
                >equal</span
              >
              <span class="material-symbols-outlined priority-icon" v-else
                >keyboard_arrow_down</span
              >
              {{ card.priority }}
            </span>
          </div>

          <div class="detail-section" v-if="card.dueDate">
            <div class="section-label">
              <span class="material-symbols-outlined">calendar_today</span>
              Data de entrega
            </div>
            <span class="due-date" :class="{ overdue: isOverdue(card.dueDate) }">
              {{ formatDate(card.dueDate) }}
            </span>
          </div>
        </div>

        <div class="empty-state" v-if="!card.description && !card.priority && !card.dueDate">
          <span class="material-symbols-outlined">info</span>
          <p>Nenhum detalhe adicionado a este card.</p>
        </div>
      </div>

      <div class="modal-footer">
        <button class="btn-close" @click="$emit('close')">Fechar</button>
      </div>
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
  max-width: 560px;
  margin: 1rem;
  box-shadow:
    0 8px 16px rgba(9, 30, 66, 0.25),
    0 0 1px rgba(9, 30, 66, 0.31);
  animation: slideUp 0.2s ease;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 1.25rem 1.5rem;
  border-bottom: 1px solid #dfe1e6;
  gap: 1rem;
}

.modal-header h2 {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 600;
  color: #172b4d;
  line-height: 1.4;
  word-break: break-word;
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
  flex-shrink: 0;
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

.detail-section {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.section-label {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.8rem;
  font-weight: 600;
  color: #44546f;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.section-label .material-symbols-outlined {
  font-size: 1.1rem;
}

.description-text {
  margin: 0;
  font-size: 0.9rem;
  color: #172b4d;
  line-height: 1.6;
  white-space: pre-wrap;
  word-break: break-word;
  background: #f7f8f9;
  padding: 0.75rem 1rem;
  border-radius: 8px;
  border: 1px solid #ebecf0;
}

.detail-row {
  display: flex;
  gap: 2rem;
}

.priority-badge {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  font-size: 0.8rem;
  font-weight: 600;
  padding: 0.2rem 0.6rem;
  border-radius: 4px;
  width: fit-content;
}

.priority-badge .priority-icon {
  font-size: 1rem;
}

.priority-badge.alta {
  background: #ffebe6;
  color: #c9372c;
}

.priority-badge.media {
  background: #fff7e6;
  color: #946f00;
}

.priority-badge.baixa {
  background: #e9f2ff;
  color: #0c66e4;
}

.due-date {
  font-size: 0.9rem;
  color: #172b4d;
  font-weight: 500;
}

.due-date.overdue {
  color: #c9372c;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  color: #6b778c;
  padding: 1rem 0;
}

.empty-state .material-symbols-outlined {
  font-size: 2rem;
}

.empty-state p {
  margin: 0;
  font-size: 0.9rem;
}

.modal-footer {
  padding: 1rem 1.5rem;
  border-top: 1px solid #dfe1e6;
  display: flex;
  justify-content: flex-end;
}

.btn-close {
  padding: 0.5rem 1rem;
  border: 1px solid #dfe1e6;
  border-radius: 6px;
  background: #ffffff;
  color: #42526e;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s;
}

.btn-close:hover {
  background: #f4f5f7;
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

@media (max-width: 560px) {
  .detail-row {
    flex-direction: column;
    gap: 1.25rem;
  }
}
</style>
