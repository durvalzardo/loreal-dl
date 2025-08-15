<script lang="ts">
  let { children } = $props();
</script>

<div class="flex flex-1 flex-col bg-white">
  {@render children()}
</div>
