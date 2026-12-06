import * as Device from 'expo-device';
import { Platform, StyleSheet, Text, View,Pressable,FlatList } from 'react-native';
import { SafeAreaView, } from 'react-native-safe-area-context';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faHouse, faStar, faWrench } from '@fortawesome/free-solid-svg-icons';
import { HintRow } from '@/components/hint-row';
import { useRouter } from "expo-router";
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { WebBadge } from '@/components/web-badge';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';

export default function maintenanceServiceScreen()
{
    const router = useRouter();

    const maintenanceServices = [
  { id: "1", name: "AC Technician" },
  { id: "2", name: "Handyman" },
  { id: "3", name: "Pest Control" },
  { id: "4", name: "Solar Technician" },
  { id: "5", name: "Plumber" },
  { id: "6", name: "Home Appliances" },
  { id: "7", name: "Electrician" },
  { id: "8", name: "Carpenter" },
];
function openRequestForm(item) {
  router.push({
    pathname: "/request-form",
    params: {
      serviceId: item.id,
      serviceName: item.name
    }
  });
}
    return(
<View style={{  backgroundColor: "#F7F5EF", flex:1, flexDirection: "column", justifyContent:"flex-start", alignItems: "center",}}>
            <Text style={myDesign.textStyle}>MAINTENANCE SERVICES</Text>
            <FlatList
             style={{ width: "100%" }}
            data={maintenanceServices}
            keyExtractor={(item)=>item.id}
            renderItem={({item})=>{
                return(
            <View style={{backgroundColor:"#DFE8EA",height:75,width:"95%",margin:10,borderRadius:12}}>
                <View style={{
  flexDirection: "row",
  flex: 1,
  justifyContent: "space-between",
  alignItems: "center"
}}>         
       <Text style={[myDesign.textStyle,{paddingTop:20}]}>{item.name}</Text>
<Pressable style={{
  backgroundColor: "#183B32",
  paddingHorizontal: 15,
  height: 50,
  width: 110,
  borderRadius: 8,
  justifyContent: "center",
  alignItems: "center"
}} onPress={() => openRequestForm(item)}>
  <Text style={{
    color: "#F7F5EF",
    fontSize: 16,
    fontWeight: "bold"
  }}>
    Request
  </Text>
</Pressable>
             </View>
            </View>
                );
            }}>


            </FlatList>
          
        </View>
    );
}
const myDesign=StyleSheet.create({
    textStyle:{
fontWeight:"bold",
padding:9,
fontSize:18,
fontFamily:"YAD1aU3sLnI,0",color:"#183B32",
    },
})