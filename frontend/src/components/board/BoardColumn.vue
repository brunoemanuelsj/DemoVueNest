<script setup lang="ts">
import { computed } from 'vue'
import draggable from 'vuedraggable'
import type { BoardColumn, BoardCard } from '@/types/board'
import { useBoardStore } from '@/stores/board'
import BoardCardComponent from './BoardCard.vue'

const props = defineProps<{
  column: BoardColumn
  filteredCards: BoardCard[]
}>()

const boardStore = useBoardStore()

// Writable computed: o setter atualiza o store sincronamente, permitindo
// que o vuedraggable persista a mudanca antes do Vue re-renderizar.
const columnCards = computed({
  get: () => props.filteredCards,
  set: (newList: BoardCard[]) => {
    // Cards desta coluna que estao ocultos pelo filtro ativo devem ser preservados
    const managedIds = new Set(props.filteredCards.map((c) => c.id))
    const hiddenCards = boardStore.cards.filter(
      (c) => c.columnId === props.column.id && !managedIds.has(c.id),
    )
    boardStore.setColumnCards(props.column.id, [...newList, ...hiddenCards])
  },
})

const handleChange = (e: any) => {
  if (e.added) {
    boardStore.moveCard(e.added.element.id, props.column.id, e.added.newIndex)
  } else if (e.moved) {
    boardStore.moveCard(e.moved.element.id, props.column.id, e.moved.newIndex)
  }
}
</script>

<template>
  <div class="board-column">
    <div class="column-header" :style="{ borderTopColor: column.color || '#dfe1e6' }">
      <div class="header-title">
        <h2>{{ column.title }}</h2>
        <span class="card-count">{{ columnCards.length }}</span>
      </div>
      <button class="menu-btn"><span class="material-symbols-outlined">more_horiz</span></button>
    </div>

    <div class="column-content">
      <draggable
        v-model="columnCards"
        group="cards"
        item-key="id"
        class="drag-area"
        ghost-class="ghost-card"
        @change="handleChange"
      >
        <template #item="{ element }">
          <BoardCardComponent :card="element" />
        </template>
      </draggable>
    </div>
  </div>
</template>

<style scoped>
.board-column {
  background-color: #f1f2f4;
  border-radius: 12px;
  width: 320px;
  min-width: 320px;
  display: flex;
  flex-direction: column;
  max-height: 100%;
  box-shadow:
    0 1px 1px #091e4240,
    0 0 1px #091e424f;
}

.column-header {
  padding: 1rem 1rem 0.5rem 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 4px solid transparent;
  border-radius: 12px 12px 0 0;
}

.header-title {
  display: flex;
  align-items: center;
  gap: 8px;
}

.header-title h2 {
  font-size: 1rem;
  font-weight: 600;
  margin: 0;
  color: #172b4d;
}

.card-count {
  background-color: #091e420f;
  color: #172b4d;
  padding: 0.1rem 0.5rem;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 600;
}

.menu-btn {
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

.menu-btn:hover {
  background-color: #091e4214;
  color: #172b4d;
}

.column-content {
  flex: 1;
  padding: 0.5rem 0.5rem 0 0.5rem;
  overflow-y: auto;
}

.column-content::-webkit-scrollbar {
  width: 8px;
}
.column-content::-webkit-scrollbar-track {
  background: transparent;
}
.column-content::-webkit-scrollbar-thumb {
  background-color: #091e4224;
  border-radius: 8px;
}

.drag-area {
  min-height: 20px;
  height: 100%;
}

.ghost-card {
  opacity: 0.3;
  background-color: #091e420f;
  transform: rotate(2deg);
}
</style>
