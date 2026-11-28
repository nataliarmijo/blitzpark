import {create} from 'zustand';
import type {Parking} from '../data/mock';
import {APP_CONFIG} from '../constants/config';
type State={location:{latitude:number;longitude:number}; destination:any|null; selected:Parking|null; entered:boolean; upsell:boolean; setLocation:(v:any)=>void; setDestination:(v:any)=>void; select:(v:Parking)=>void; setEntered:(v:boolean)=>void; setUpsell:(v:boolean)=>void; reset:()=>void};
export const useBlitzparkStore=create<State>((set)=>({
 location:APP_CONFIG.defaultLocation,destination:null,selected:null,entered:false,upsell:false,
 setLocation:(location)=>set({location}),setDestination:(destination)=>set({destination}),select:(selected)=>set({selected}),setEntered:(entered)=>set({entered}),setUpsell:(upsell)=>set({upsell}),
 reset:()=>set({destination:null,selected:null,entered:false,upsell:false}),
}));
