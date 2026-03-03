import { ref, computed } from 'vue';
import { defineStore } from 'pinia';
import { api, setAccessToken } from '@/services/api';

interface AuthUser {
  email: string;
}

interface LoginPayload {
  email: string;
  password: string;
}

interface LoginResponse {
  accessToken: string;
}

export const useAuthStore = defineStore('auth', () => {
  const user = ref<AuthUser | null>(null);
  const isAuthenticated = computed(() => user.value !== null);

  function setUser(email: string): void {
    user.value = { email };
  }

  function clearUser(): void {
    user.value = null;
    setAccessToken(null);
  }

  async function login(payload: LoginPayload): Promise<void> {
    const data = await api<LoginResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    });

    setAccessToken(data.accessToken);
    setUser(payload.email);
  }

  async function logout(): Promise<void> {
    try {
      await api('/auth/logout', { method: 'POST' });
    } finally {
      clearUser();
    }
  }

  // Tenta restaurar a sessao via refresh token (cookie httpOnly)
  async function tryRestoreSession(): Promise<boolean> {
    try {
      const data = await api<LoginResponse>('/auth/refresh', {
        method: 'POST',
      });

      setAccessToken(data.accessToken);

      // Decodifica o payload do JWT para obter o email
      const payload = JSON.parse(atob(data.accessToken.split('.')[1]!)) as {
        email: string;
      };
      setUser(payload.email);
      return true;
    } catch {
      clearUser();
      return false;
    }
  }

  return {
    user,
    isAuthenticated,
    login,
    logout,
    tryRestoreSession,
  };
});
