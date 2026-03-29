import { films, gallery, packages, pricingRules } from '@/lib/data/mock';
export async function getHomeData() { return { packages, gallery, films, pricingRules }; }
