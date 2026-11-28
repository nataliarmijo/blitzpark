import {APP_CONFIG} from '../constants/config';
import type {Parking} from '../data/mock';
export function recommend(parkings:Parking[]) {
  const nearby=parkings.filter(p=>p.distanceKm<=APP_CONFIG.searchRadiusKm);
  return {
    standard:[...nearby].sort((a,b)=>(a.price+a.distanceKm*2)-(b.price+b.distanceKm*2))[0],
    compact:[...nearby].sort((a,b)=>a.price-b.price)[0],
    premium:[...nearby].sort((a,b)=>b.rating-a.rating||a.eta-b.eta)[0],
  };
}
