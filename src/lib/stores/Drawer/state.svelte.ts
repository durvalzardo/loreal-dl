import type { MenuItem } from '$lib/types/types';
import { brandStore } from '$lib/stores/brands.svelte';
import { get } from 'svelte/store';

const menu: MenuItem[] = [
  // {
  //   id: 0,
  //   name: 'Ambientes',
  //   url: '',
  //   children: [],
  //   hasChildren: false
  // },
  // {
  //   id: 1,
  //   name: 'Categorias',
  //   url: '',
  //   children: [],
  //   hasChildren: false
  // },
  // {
  //   id: 0,
  //   name: 'Orientações de Ciclo',
  //   url: '/stories/cycle',
  //   children: [],
  //   hasChildren: false
  // },
  {
    id: 0,
    name: 'Marcas',
    url: '',
    children: [],
    hasChildren: true
  },
  {
    id: 1,
    name: 'Regras de Ouro',
    url: '/stories/rules',
    children: [],
    hasChildren: false
  },
  {
    id: 2,
    name: 'Visuais',
    url: '/stories/visuals',
    children: [],
    hasChildren: false
  },
  {
    id: 3,
    name: 'Manutenção',
    url: '/forms',
    children: [],
    hasChildren: false
  },
  {
    id: 4,
    name: 'Pílulas de Conteúdo',
    url: '/pills',
    children: [],
    hasChildren: false
  },
  {
    id: 5,
    name: 'Perguntas Frequentes',
    url: '/faq',
    children: [],
    hasChildren: false
  }
];

export const drawer: {
  appBanner: {
    outcome: 'dismissed' | 'accepted' | null;
    state: boolean;
  };
  installApp: Event | null;
  menu: MenuItem[];
  indirect: boolean;
  status: boolean;
  vertical?: number;
} = $state({
  appBanner: {
    outcome: null,
    state: false
  },
  installApp: null,
  menu,
  indirect: false,
  status: false,
  vertical: undefined
});
