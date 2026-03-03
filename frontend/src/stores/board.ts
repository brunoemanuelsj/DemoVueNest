import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { BoardColumn, BoardCard } from '../types/board'
import { api } from '@/services/api'

export const useBoardStore = defineStore('board', () => {
  const columns = ref<BoardColumn[]>([])
  const cards = ref<BoardCard[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function fetchColumns(): Promise<void> {
    const data = await api<BoardColumn[]>('/board/columns')
    columns.value = data
  }

  async function fetchCards(): Promise<void> {
    const data = await api<BoardCard[]>('/board/cards')
    cards.value = data
  }

  async function loadBoard(): Promise<void> {
    loading.value = true
    error.value = null
    try {
      await Promise.all([fetchColumns(), fetchCards()])
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Erro ao carregar board'
    } finally {
      loading.value = false
    }
  }

  const getCardsByColumn = computed(() => {
    return (columnId: string) => {
      return cards.value
        .filter(card => card.columnId === columnId)
        .sort((a, b) => a.position - b.position)
    }
  })

  // Snapshot dos cards antes da ultima acao de drag para rollback local.
  let cardsSnapshot: BoardCard[] = []

  // Atualiza o array de cards para refletir a nova composicao de uma coluna.
  // Chamado sincronamente pelo setter do v-model do vuedraggable.
  function setColumnCards(columnId: string, newColumnCards: BoardCard[]): void {
    cardsSnapshot = [...cards.value]
    const movedIds = new Set(newColumnCards.map(c => c.id))
    const otherCards = cards.value.filter(c => c.columnId !== columnId && !movedIds.has(c.id))
    const updated = newColumnCards.map((c, i) => ({
      ...c,
      columnId,
      position: i + 1,
    }))
    cards.value = [...otherCards, ...updated]
  }

  // Envia a mudanca de posicao para a API. Se falhar, reverte o estado local.
  async function moveCard(cardId: string, newColumnId: string, newIndex: number): Promise<void> {
    try {
      await api(`/board/cards/${cardId}/move`, {
        method: 'PATCH',
        body: JSON.stringify({ columnId: newColumnId, position: newIndex + 1 }),
      })
    } catch {
      cards.value = cardsSnapshot
    }
  }

  async function createCard(payload: {
    title: string
    description: string
    priority: string | null
    dueDate: string | null
  }): Promise<void> {
    const body: Record<string, string> = { title: payload.title }
    if (payload.description) body.description = payload.description
    if (payload.priority) body.priority = payload.priority
    if (payload.dueDate) body.dueDate = payload.dueDate

    const newCard = await api<BoardCard>('/board/cards', {
      method: 'POST',
      body: JSON.stringify(body),
    })

    cards.value.push(newCard)
  }

  return {
    columns,
    cards,
    loading,
    error,
    getCardsByColumn,
    loadBoard,
    setColumnCards,
    moveCard,
    createCard,
  }
})
