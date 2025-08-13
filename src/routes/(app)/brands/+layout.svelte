<script lang="ts">
  let { children } = $props();
</script>

<div class="sm:gradient flex flex-1 flex-col bg-none">
  {@render children()}
</div>
