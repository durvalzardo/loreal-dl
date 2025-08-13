import type { Company, Place } from '$lib/types/types';
import { db, fetchOrLoad } from '$lib/db';
import { get } from './api';

const fields = ['id', 'title', 'description', 'image', 'product_place.*'];

export const getPlaces = async (): Promise<Place[]> =>
  (
    await fetchOrLoad('places', () =>
      get(`items/places?fields=${fields.join(',')}&sort=title`).then((places) => places?.data ?? [])
    )
  )?.toSorted((a, b) => a.title.localeCompare(b.title));

export const getCompanies = async (): Promise<Company[]> =>
  await fetchOrLoad('companies', () =>
    get(`items/cnpjs?fields=cnpj,name,size,vertical&sort=name`).then(({ data }) => data)
  );

export const searchCompany = async (query: string): Promise<Company[]> =>
  await db.companies.where('cnpj').startsWith(query).toArray();
