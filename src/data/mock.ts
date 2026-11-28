export type Parking = {
  id:string; name:string; latitude:number; longitude:number; slots:number; price:number;
  rating:number; distanceKm:number; eta:number; type:'compacto'|'estándar'|'premium'; slotNumber:number;
  image:string;
};
export const destinations = [
  {name:'Museo Soumaya', address:'Miguel de Cervantes Saavedra, CDMX', latitude:19.4409, longitude:-99.2057},
  {name:'Centro Histórico', address:'Plaza de la Constitución, CDMX', latitude:19.4326, longitude:-99.1332},
  {name:'Parque México', address:'Hipódromo, CDMX', latitude:19.4118, longitude:-99.1697},
];
export const parkings: Parking[] = [
  {id:'p1',name:'Estacionamiento Reforma',latitude:19.4342,longitude:-99.1402,slots:8,price:18,rating:4.8,distanceKm:0.7,eta:7,type:'premium',slotNumber:12,image:'https://images.unsplash.com/photo-1590674899484-d5640e854abe?auto=format&fit=crop&w=900&q=80'},
  {id:'p2',name:'Garage Alameda',latitude:19.4310,longitude:-99.1398,slots:5,price:15,rating:4.5,distanceKm:1.1,eta:10,type:'compacto',slotNumber:8,image:'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=900&q=80'},
  {id:'p3',name:'Park Centro',latitude:19.4298,longitude:-99.1288,slots:12,price:18,rating:4.6,distanceKm:1.4,eta:13,type:'estándar',slotNumber:21,image:'https://images.unsplash.com/photo-1548343361-3e49a9bf1c8d?auto=format&fit=crop&w=900&q=80'},
];
