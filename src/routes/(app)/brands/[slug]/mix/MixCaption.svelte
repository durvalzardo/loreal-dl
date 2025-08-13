<script lang="ts">
  let {
    items,
    sku = $bindable(true),
    inovacao = $bindable(true),
    ideal = $bindable(true)
  } = $props();

  const btnClass =
    'text-xxs flex items-center gap-1 rounded-full border border-black px-2 py-1 sm:text-sm md:px-6';
  const getProductsLength = (type: 1 | 2 | 3) => {
    return items.reduce(
      (acc, item) => acc + item.products.filter((product) => product.type === type).length,
      0
    );
  };
</script>

<div class="flex items-center justify-between px-4 pt-4 text-xs md:justify-center md:gap-x-6">
  <button class={btnClass} class:filtered={sku} onclick={() => (sku = !sku)}>
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="#fde047"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M7.5 18.75L8.75 12.5L3.75 10.625L12.5 1.25L11.25 7.5L16.25 9.375L7.5 18.75Z"
        stroke="#3D3D3D"
        stroke-width="1.4"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
    Power SKU
    <div class="border-sand-muted rounded border p-[1.5px]">{getProductsLength(1)}</div>
  </button>

  <button class={btnClass} class:filtered={inovacao} onclick={() => (inovacao = !inovacao)}>
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="#fde047"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M6.875 18.125H13.125"
        stroke="#3D3D3D"
        stroke-width="1.4"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M10 15.625V11.25"
        stroke="#3D3D3D"
        stroke-width="1.4"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M7.5 8.75L10 11.25L12.5 8.75"
        stroke="#3D3D3D"
        stroke-width="1.4"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M6.1485 13.0469C5.40444 12.4683 4.8018 11.728 4.38626 10.882C3.97071 10.036 3.75315 9.10657 3.75007 8.16405C3.73444 4.77342 6.461 1.95311 9.85163 1.87499C11.1639 1.84388 12.4526 2.22671 13.535 2.96918C14.6175 3.71165 15.4387 4.77607 15.8822 6.01148C16.3257 7.24689 16.369 8.59058 16.0059 9.85198C15.6428 11.1134 14.8918 12.2284 13.8594 13.039C13.6314 13.2153 13.4466 13.4414 13.3194 13.7001C13.1921 13.9587 13.1256 14.243 13.1251 14.5312V15C13.1251 15.1657 13.0592 15.3247 12.942 15.4419C12.8248 15.5591 12.6658 15.625 12.5001 15.625H7.50007C7.33431 15.625 7.17534 15.5591 7.05813 15.4419C6.94091 15.3247 6.87507 15.1657 6.87507 15V14.5312C6.87311 14.2452 6.80679 13.9632 6.68101 13.7062C6.55524 13.4493 6.37324 13.2239 6.1485 13.0469V13.0469Z"
        stroke="#3D3D3D"
        stroke-width="1.4"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
    Inovação
    <div class="border-sand-muted rounded border p-[1.5px]">{getProductsLength(2)}</div>
  </button>

  <button class={btnClass} class:filtered={ideal} onclick={() => (ideal = !ideal)}>
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M10 17.5C14.1421 17.5 17.5 14.1421 17.5 10C17.5 5.85786 14.1421 2.5 10 2.5C5.85786 2.5 2.5 5.85786 2.5 10C2.5 14.1421 5.85786 17.5 10 17.5Z"
        stroke="#3D3D3D"
        fill="white"
        stroke-width="1.4"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M13.4375 8.125L8.85156 12.5L6.5625 10.3125"
        stroke="#3D3D3D"
        stroke-width="1.4"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
    <span class="sm:hidden"> Sort. Ideal </span>
    <span class="hidden sm:inline"> Sortimento Ideal </span>
    <div class="border-sand-muted rounded border p-[1.5px]">{getProductsLength(3)}</div>
  </button>
</div>
