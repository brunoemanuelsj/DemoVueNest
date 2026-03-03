<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useBoardStore } from '@/stores/board'
import BoardColumn from './BoardColumn.vue'
import NewCardModal from './NewCardModal.vue'
import FilterModal from './FilterModal.vue'
import type { Priority, BoardFilters, BoardCard } from '@/types/board'

const boardStore = useBoardStore()
const showNewCardModal = ref(false)
const showFilterModal = ref(false)
const modalRef = ref<InstanceType<typeof NewCardModal> | null>(null)
const createError = ref<string | null>(null)

const filters = ref<BoardFilters>({
  priority: null,
  dueDateFrom: null,
  dueDateTo: null,
})

const hasActiveFilters = computed(() => {
  return (
    filters.value.priority !== null ||
    filters.value.dueDateFrom !== null ||
    filters.value.dueDateTo !== null
  )
})

const activeFilterCount = computed(() => {
  let count = 0
  if (filters.value.priority) count++
  if (filters.value.dueDateFrom || filters.value.dueDateTo) count++
  return count
})

const filteredCards = computed(() => {
  let result = boardStore.cards

  if (filters.value.priority) {
    result = result.filter((card: BoardCard) => card.priority === filters.value.priority)
  }

  if (filters.value.dueDateFrom) {
    result = result.filter((card: BoardCard) => {
      if (!card.dueDate) return false
      return card.dueDate >= filters.value.dueDateFrom!
    })
  }

  if (filters.value.dueDateTo) {
    result = result.filter((card: BoardCard) => {
      if (!card.dueDate) return false
      return card.dueDate <= filters.value.dueDateTo!
    })
  }

  return result
})

function getFilteredCardsByColumn(columnId: string): BoardCard[] {
  return filteredCards.value
    .filter((card: BoardCard) => card.columnId === columnId)
    .sort((a: BoardCard, b: BoardCard) => a.position - b.position)
}

function handleApplyFilters(newFilters: BoardFilters) {
  filters.value = newFilters
  showFilterModal.value = false
}

function clearFilters() {
  filters.value = { priority: null, dueDateFrom: null, dueDateTo: null }
}

onMounted(() => {
  boardStore.loadBoard()
})

async function handleCreateCard(payload: {
  title: string
  description: string
  priority: Priority | null
  dueDate: string | null
}) {
  createError.value = null
  try {
    await boardStore.createCard(payload)
    showNewCardModal.value = false
  } catch (err) {
    createError.value = err instanceof Error ? err.message : 'Erro ao criar card'
    modalRef.value?.resetSubmitting()
  }
}
</script>

<template>
  <div class="board-container">
    <div class="board-header-info">
      <h2>Roadmap do Produto</h2>
      <div class="board-filters">
        <button
          class="filter-btn"
          :class="{ 'filter-active': hasActiveFilters }"
          @click="showFilterModal = true"
        >
          <span class="material-symbols-outlined">filter_list</span>
          Filtros
          <span v-if="activeFilterCount > 0" class="filter-badge">{{ activeFilterCount }}</span>
        </button>
        <button v-if="hasActiveFilters" class="filter-btn clear-btn" @click="clearFilters">
          <span class="material-symbols-outlined">filter_list_off</span> Limpar
        </button>
        <button class="filter-btn primary" @click="showNewCardModal = true">
          <span class="material-symbols-outlined">add</span> Novo Card
        </button>
      </div>
    </div>

    <!-- Loading -->
    <div v-if="boardStore.loading" class="board-status">
      <span class="material-symbols-outlined spin">progress_activity</span>
      <p>Carregando board...</p>
    </div>

    <!-- Erro -->
    <div v-else-if="boardStore.error" class="board-status board-error">
      <span class="material-symbols-outlined">error</span>
      <p>{{ boardStore.error }}</p>
      <button class="filter-btn primary" @click="boardStore.loadBoard()">Tentar novamente</button>
    </div>

    <!-- Board -->
    <div v-else class="board-scroll-area">
      <BoardColumn
        v-for="column in boardStore.columns"
        :key="column.id"
        :column="column"
        :filtered-cards="getFilteredCardsByColumn(column.id)"
      />

      <div class="add-column-ghost">
        <span class="material-symbols-outlined">add</span> Adicionar Coluna
      </div>
    </div>

    <NewCardModal
      v-if="showNewCardModal"
      ref="modalRef"
      @close="showNewCardModal = false"
      @create="handleCreateCard"
    />

    <Teleport to="body">
      <FilterModal
        v-if="showFilterModal"
        :current-filters="filters"
        @close="showFilterModal = false"
        @apply="handleApplyFilters"
      />
    </Teleport>
  </div>
</template>

<style scoped>
.board-container {
  height: calc(100vh - 80px); /* Subtrai o header da home */
  width: 100%;
  display: flex;
  flex-direction: column;
  background: linear-gradient(180deg, #f4f5f7 0%, #eef0f3 100%);
  overflow: hidden;
}

.board-header-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem 2rem 0.5rem 2rem;
}

.board-header-info h2 {
  font-size: 1.5rem;
  font-weight: 700;
  color: #172b4d;
  margin: 0;
}

.board-filters {
  display: flex;
  gap: 0.75rem;
}

.filter-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background-color: #ffffff;
  border: 1px solid #dfe1e6;
  padding: 0.4rem 1rem;
  border-radius: 4px;
  font-weight: 500;
  color: #42526e;
  cursor: pointer;
  transition: background-color 0.2s;
}

.filter-btn:hover {
  background-color: #f4f5f7;
}

.filter-btn.primary {
  background-color: #0c66e4;
  color: white;
  border-color: #0c66e4;
}

.filter-btn.primary:hover {
  background-color: #0052cc;
}

.filter-btn.filter-active {
  background-color: #e9f2ff;
  border-color: #0c66e4;
  color: #0c66e4;
}

.filter-btn.filter-active:hover {
  background-color: #cce0ff;
}

.filter-badge {
  background-color: #0c66e4;
  color: #ffffff;
  font-size: 0.7rem;
  font-weight: 700;
  min-width: 18px;
  height: 18px;
  border-radius: 9px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  line-height: 1;
}

.filter-btn.clear-btn {
  color: #ae2a19;
  border-color: #ffd5d2;
  background-color: #fff5f5;
}

.filter-btn.clear-btn:hover {
  background-color: #ffebe6;
  border-color: #ae2a19;
}

.board-scroll-area {
  display: flex;
  gap: 1.25rem;
  height: 100%;
  align-items: flex-start;
  padding: 1rem 2rem 2rem 2rem;
  overflow-x: auto;
  overflow-y: hidden;
}

/* Custom scrollbar for horizontal scroll */
.board-scroll-area::-webkit-scrollbar {
  height: 12px;
}
.board-scroll-area::-webkit-scrollbar-track {
  background: #dfe1e6;
  border-radius: 8px;
  margin: 0 1rem;
}
.board-scroll-area::-webkit-scrollbar-thumb {
  background-color: #b3bac5;
  border-radius: 8px;
  border: 2px solid #dfe1e6;
}

.add-column-ghost {
  min-width: 320px;
  background-color: rgba(255, 255, 255, 0.5);
  border: 2px dashed #c1c7d0;
  border-radius: 12px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: #5e6c84;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.add-column-ghost:hover {
  background-color: rgba(255, 255, 255, 0.8);
  color: #172b4d;
  border-color: #5e6c84;
}

.board-status {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  flex: 1;
  color: #5e6c84;
}

.board-status .spin {
  font-size: 2.5rem;
  animation: spin 1s linear infinite;
}

.board-status p {
  font-size: 1rem;
  margin: 0;
}

.board-error {
  color: #ae2a19;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
</style>
