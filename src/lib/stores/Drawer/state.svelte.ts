import type { MenuItem } from '$lib/types/types';

const menu: MenuItem[] = [
  {
    id: 0,
    name: 'Ambientes',
    url: '',
    children: [],
    hasChildren: false
  },
  {
    id: 1,
    name: 'Categorias',
    url: '',
    children: [],
    hasChildren: false
  },
  {
    id: 2,
    name: 'Prioridade por Canal',
    url: '/priority',
    children: [],
    hasChildren: false
  },
  {
    id: 3,
    name: 'Guia Promotor',
    url: '/store',
    children: [],
    hasChildren: false
  },
  {
    id: 4,
    name: 'Móveis',
    url: '',
    children: [],
    hasChildren: false
  },
  {
    id: 5,
    name: 'Pesquisar ambiente',
    url: '/places',
    children: [],
    hasChildren: false
  },
  {
    id: 6,
    name: 'Pílulas de Conteúdo',
    url: '/pills',
    children: [],
    hasChildren: false
  },
  {
    id: 7,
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
