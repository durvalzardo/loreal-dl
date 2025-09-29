<script lang="ts">
  import { onMount } from 'svelte';
  import { isTokenExpired } from '$lib/services/api';
  import { browser } from '$app/environment';
  import { goto } from '$app/navigation';
  import { PUBLIC_API_URL } from '$env/static/public';
  import { drawer } from '$lib/stores/Drawer/state.svelte';

  let { children, data } = $props();

  onMount(async () => {
    if (typeof window !== 'undefined') {
      const sso = localStorage.getItem('sso');
      const token = localStorage.getItem('token');
      const role = localStorage.getItem('role');
      drawer.indirect = role === 'indirect';

      if (!sso && (!token || isTokenExpired(token))) {
        console.log('token expired');
        await goto('/login');
        return;
      }
    }

    if (!browser) return;

    if (data.prefetchImages) {
      data.prefetchImages.forEach((image) => {
        const link = document.createElement('link');
        link.rel = 'prefetch';
        link.href = `${PUBLIC_API_URL}/assets/${image}`;
        link.as = 'image';
        document.head.appendChild(link);
      });
    }
  });
</script>

<div class="gradient flex flex-1 flex-col">
  <svelte:boundary>
    {@render children()}
    {#snippet pending()}
      <div class="font-essentielle w-full py-8 text-center">Carregando...</div>
    {/snippet}
  </svelte:boundary>
</div>
