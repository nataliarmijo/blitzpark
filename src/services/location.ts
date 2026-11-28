import {Platform} from 'react-native';
import {APP_CONFIG} from '../constants/config';
export async function getLocation() {
  if (Platform.OS==='web') {
    return new Promise<{latitude:number;longitude:number}>((resolve)=>{
      if (!navigator.geolocation) return resolve(APP_CONFIG.defaultLocation);
      const timer=setTimeout(()=>resolve(APP_CONFIG.defaultLocation),APP_CONFIG.locationTimeoutMs);
      navigator.geolocation.getCurrentPosition(p=>{clearTimeout(timer);resolve({latitude:p.coords.latitude,longitude:p.coords.longitude})},()=>{clearTimeout(timer);resolve(APP_CONFIG.defaultLocation)},{enableHighAccuracy:true,timeout:APP_CONFIG.locationTimeoutMs});
    });
  }
  const Location=await import('expo-location');
  const {status}=await Location.requestForegroundPermissionsAsync();
  if(status!=='granted') return APP_CONFIG.defaultLocation;
  const pos=await Location.getCurrentPositionAsync({});
  return {latitude:pos.coords.latitude,longitude:pos.coords.longitude};
}
