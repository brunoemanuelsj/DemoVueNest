<template>
  <div class="board-card">
    <div class="card-top-row">
      <h3 class="card-title">{{ card.title }}</h3>
      <button class="detail-btn" title="Ver detalhes" @click.stop="showDetail = true">
        <span class="material-symbols-outlined">open_in_new</span>
      </button>
    </div>

    <div class="card-badges" v-if="card.description || card.dueDate || card.priority">
      <div class="badge description-badge" v-if="card.description" title="Possui descricao">
        <span class="material-symbols-outlined">subject</span>
      </div>

      <div
        class="badge due-date-badge"
        v-if="card.dueDate"
        :class="{ overdue: isOverdue(card.dueDate) }"
      >
        <span class="material-symbols-outlined">schedule</span>
        {{ formatDate(card.dueDate) }}
      </div>

      <span class="priority-badge" v-if="card.priority" :class="card.priority.toLowerCase()">
        <span class="material-symbols-outlined priority-icon" v-if="card.priority === 'Alta'"
          >keyboard_double_arrow_up</span
        >
        <span class="material-symbols-outlined priority-icon" v-else-if="card.priority === 'Media'"
          >equal</span
        >
        <span class="material-symbols-outlined priority-icon" v-else>keyboard_arrow_down</span>
        {{ card.priority }}
      </span>
    </div>

    <Teleport to="body">
      <CardDetailModal v-if="showDetail" :card="card" @close="showDetail = false" />
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { BoardCard } from '@/types/board'
import CardDetailModal from './CardDetailModal.vue'

const props = defineProps<{
  card: BoardCard
}>()

const showDetail = ref(false)

const formatDate = (dateStr: string) => {
  const [year, month, day] = dateStr.split('-')
  return `${day}/${month}`
}

const isOverdue = (dateStr: string) => {
  return new Date(dateStr) < new Date()
}
</script>

<style scoped>
.board-card {
  background-color: #ffffff;
  padding: 0.75rem 1rem;
  border-radius: 8px;
  box-shadow:
    0 1px 1px #091e4240,
    0 0 1px #091e424f;
  margin-bottom: 0.5rem;
  cursor: grab;
  user-select: none;
  border: 1px solid transparent;
  transition:
    border-color 0.2s,
    box-shadow 0.2s;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.board-card:hover {
  border-color: #0c66e4;
  box-shadow:
    0 1px 2px #091e4240,
    0 0 1px #0c66e4;
}

.board-card:active {
  cursor: grabbing;
}

.card-top-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 0.25rem;
}

.card-title {
  font-size: 0.875rem;
  font-weight: 400;
  margin: 0;
  color: #172b4d;
  line-height: 1.4;
  flex: 1;
}

.detail-btn {
  background: transparent;
  border: none;
  cursor: pointer;
  color: #6b778c;
  padding: 2px;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition:
    opacity 0.15s,
    background-color 0.15s;
  flex-shrink: 0;
}

.detail-btn .material-symbols-outlined {
  font-size: 1.1rem;
}

.board-card:hover .detail-btn {
  opacity: 1;
}

.detail-btn:hover {
  background-color: #091e4214;
  color: #172b4d;
}

.card-badges {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #44546f;
}

.badge {
  display: flex;
  align-items: center;
  gap: 4px;
}

.badge .material-symbols-outlined {
  font-size: 1rem;
}

.due-date-badge {
  font-size: 0.75rem;
}

.due-date-badge.overdue {
  color: #c9372c;
  background: #ffebe6;
  padding: 0 4px;
  border-radius: 3px;
}

.priority-badge {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  font-size: 0.7rem;
  font-weight: 600;
  padding: 0.1rem 0.4rem;
  border-radius: 4px;
  line-height: 1.2;
}

.priority-badge .priority-icon {
  font-size: 0.85rem;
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
</style>
