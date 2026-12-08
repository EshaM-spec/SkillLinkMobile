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
import { useLocalSearchParams, router } from "expo-router";

export default function cleaningServiceScreen()
{
  const router = useRouter();

const cleaningServices = [
  { id: "1", name: "Bed & Mattress Cleaning" },
  { id: "2", name: "Carpet Cleaning Service" },
  { id: "3", name: "Cement Water Tank Cleaning" },
  { id: "4", name: "Chair Cleaning Service" },
  { id: "5", name: "Curtain Cleaning" },
  { id: "6", name: "Deep Cleaning Service" },
  { id: "7", name: "Plastic Water Tank Cleaning" },
  { id: "8", name: "Sofa Cleaning Service" },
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
<View style={{  backgroundColor: "#F7F5EF",  flexDirection: "column", justifyContent:"flex-start", alignItems: "center",flex:1}}>
            <Text style={myDesign.textStyle}>CLEANING SERVICES</Text>
            <FlatList
             style={{ width: "100%" }}
            data={cleaningServices}
            keyExtractor={(item)=>item.id}
           renderItem={({ item }) => {
    return (
        <View style={{
            backgroundColor: "#DFE8EA",
            minHeight: 75,
            width: "95%",
            margin: 10,
            borderRadius: 12,
            paddingHorizontal: 12,
            paddingVertical: 10
        }}>
            <View style={{
                flexDirection: "row",
                flex: 1,
                justifyContent: "space-between",
                alignItems: "center"
            }}>
                <Text
                    style={[myDesign.textStyle, {
                        flex: 1,
                        padding: 5,
                        marginRight: 8
                    }]}
                    numberOfLines={2}
                >
                    {item.name}
                </Text>

                <Pressable
                    style={{
                        backgroundColor: "#183B32",
                        height: 45,
                        width: 100,
                        borderRadius: 8,
                        justifyContent: "center",
                        alignItems: "center",
                        flexShrink: 0
                    }}
                    onPress={() => openRequestForm(item)}
                >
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