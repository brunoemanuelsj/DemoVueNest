<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import BoardContainer from '@/components/board/BoardContainer.vue'

const router = useRouter()
const authStore = useAuthStore()

const handleLogout = async () => {
  await authStore.logout()
  router.push('/login')
}
</script>

<template>
  <div class="home-container">
    <header class="home-header">
      <h1>Demo Vue e Nest - Pedidos</h1>
      <div class="header-actions">
        <span class="user-email">{{ authStore.user?.email }}</span>
        <button class="logout-button" @click="handleLogout">Sair</button>
      </div>
    </header>

    <main class="home-content">
      <BoardContainer />
    </main>
  </div>
</template>

<style scoped>
.home-container {
  min-height: 100vh;
  background-color: #f5f5f5;
}

.home-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 2rem;
  background-color: #ffffff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
}

.home-header h1 {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 600;
  color: #333333;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.user-email {
  font-size: 0.875rem;
  color: #666666;
}

.logout-button {
  background: none;
  border: 1px solid #cccccc;
  border-radius: 8px;
  padding: 0.5rem 1rem;
  font-size: 0.875rem;
  color: #333333;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.logout-button:hover {
  background-color: #f0f0f0;
}

.home-content {
  display: flex;
  flex-direction: column;
  height: calc(100vh - 65px); /* Header approximate height */
  overflow: hidden;
}

.welcome-card {
  background-color: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  padding: 2.5rem;
  max-width: 500px;
  width: 100%;
  text-align: center;
}

.welcome-card h2 {
  margin: 0 0 0.5rem;
  font-size: 1.5rem;
  font-weight: 600;
  color: #333333;
}

.welcome-card p {
  margin: 0.5rem 0 0;
  color: #666666;
  font-size: 0.95rem;
}

.info-text {
  margin-top: 1.5rem;
  font-size: 0.8rem;
  color: #999999;
}

@media (min-width: 768px) {
  .home-header {
    padding: 1rem 3rem;
  }
}
</style>
