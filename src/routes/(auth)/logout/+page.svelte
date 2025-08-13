<script lang="ts">
  import { onMount } from 'svelte';
  import { logout } from '$lib/services/auth';

  onMount(async () => {
    await logout();
    // force reload
    window.location.href = '/login';
  });
</script>
