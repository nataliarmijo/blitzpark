import {Pressable, Text, ViewStyle} from 'react-native';
import {colors,radius} from '../theme/theme';
export function PrimaryButton({label,onPress,disabled,style}:{label:string;onPress?:()=>void;disabled?:boolean;style?:ViewStyle}){
 return <Pressable accessibilityRole="button" accessibilityLabel={label} disabled={disabled} onPress={onPress} style={({pressed})=>[{height:56,borderRadius:radius.md,backgroundColor:disabled?'#D3DCE8':colors.primary,alignItems:'center',justifyContent:'center',opacity:pressed?.96:1,shadowColor:'#000',shadowOpacity:.12,shadowRadius:8,elevation:3},style]}><Text style={{color:colors.white,fontWeight:'800',letterSpacing:.5}}>{label}</Text></Pressable>
}
