import React from 'react';
import {Platform} from 'react-native';
export type MapProps={center:{latitude:number;longitude:number};zoom?:number;pins?:any[];solidRoute?:any[];dashedRoute?:any[];userLocation?:{latitude:number;longitude:number};onPinPress?:(pin:any)=>void};
export function Map(props:MapProps){
  const Impl: React.ComponentType<MapProps> = Platform.OS==='web'
    ? require('./Map.web').Map
    : require('./Map.native').Map;
  return <Impl {...props}/>;
}
