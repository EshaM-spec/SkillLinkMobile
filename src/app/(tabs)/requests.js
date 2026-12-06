import { Platform, StyleSheet, Text, View,Pressable,FlatList } from 'react-native';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import {useRouter} from "expo-router";

export default function requestScreen()

{
    const router=useRouter();
    const requests = [
  {
    id: "1",
    serviceName: "Electrician",
    description: "My fan is not working properly",
    address: "Defence Phase 5",
    preferredDate: "09 Dec 2026",
    preferredTime: "12:22",
    status: "Confirmed"
  },
  {
    id: "2",
    serviceName: "Plumber",
    description: "Water leakage in the kitchen",
    address: "DHA Phase 6",
    preferredDate: "12 Dec 2026",
    preferredTime: "10:30",
    status: "Pending"
  },
  {
    id: "3",
    serviceName: "AC Technician",
    description: "AC needs cleaning and maintenance",
    address: "Johar Town",
    preferredDate: "15 Dec 2026",
    preferredTime: "14:00",
    status: "pending"
  }
];
    return(
        <View style={styles.container}>
            <Text style={styles.heading}>
                My Service Requests
            </Text>
            <FlatList
            data={requests}
            keyExtractor={(item)=>item.id}
            renderItem={({item})=>{
                return(
                    <View style={{backgroundColor:"white", margin:20,padding:20,borderRadius:10,shadowColor:"#000",shadowOffset:{width:0,height:2},shadowOpacity:0.25,shadowRadius:3.84,elevation:5}}>
                        <Text style={{fontSize: 18, fontWeight: 'bold',marginVertical: 10}} >{item.serviceName}</Text>
                        
                        <Text style={{marginBottom: 10}}>
                            <Text style={styles.requestCard}> Description:  </Text> 
                            {item.description}
                        </Text>
                        <Text style={{marginBottom: 10}}>
                            <Text style={styles.requestCard}>Address: </Text>
                         {item.address}</Text>
                        <Text   style={{marginBottom: 10}}>
                            <Text style={styles.requestCard }>Preferred Date: </Text>
                            {item.preferredDate}
                        </Text>
                        <Text style={{marginBottom: 10}}>
                            <Text style={styles.requestCard}>Preferred Time: </Text>
                            {item.preferredTime}
                        </Text>
                        <Text style={{marginBottom: 10}}>
                            <Text style={styles.requestCard}>Status: </Text>
                            {item.status}
                        </Text>
                        <View style={{margin:"auto",marginBottom: 10,backgroundColor:"#08541f",width:"90%",height:30,justifyContent:"center",alignItems:"center"}}>
                            <Pressable onPress={() => router.push("/offers")}>
                                <Text style={{color:"white",fontWeight:"bold"}}>View Offers</Text>
                            </Pressable>
                        </View>
                    </View>
                );
            }
            }></FlatList>

        </View>
    );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,

    flexDirection: 'column',
    backgroundColor: '#F7F5EF',
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    alignItems: 'center',
    gap: Spacing.three,
    paddingBottom: BottomTabInset + Spacing.three,
    maxWidth: MaxContentWidth,
  },
  heroSection: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingHorizontal: Spacing.four,
    gap: Spacing.four,
  },
  title: {
    textAlign: 'center',
  }, heading: {
    fontSize: 23,
    fontWeight: "bold",
    color: "#183B32",
    marginBottom: 5
  },

  code: {
    textTransform: 'uppercase',
  },
  stepContainer: {
    gap: Spacing.three,
    alignSelf: 'stretch',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.four,
    borderRadius: Spacing.four,
  },
  normalTextStyling: {
    fontSize: 15,
    fontFamily: "YAD1aU3sLnI,0",
    color: "#183B32",
    marginStart: 30,
  },
  headingTextStyling: {
    fontSize: 28,
    fontFamily: "fraunces",
    color: "#183B32",
    marginStart: 30,
    fontWeight: "bold",
  },
  servicesBoxes: {
    backgroundColor: "white",
    width: 330,
    height: 100,
    borderRadius: 15,
    marginStart: 30,
    marginTop: 20,
    display: "flex",
    flexDirection: "row",
  },

  iconStyling: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginStart: 10,
    marginTop: 15,
    flexDirection: 'row',
  }, 
  requestCard:{
    fontSize: 16, fontWeight: 'bold', 
  },

    heading: {
        fontSize: 23,
        fontWeight: "bold",
        color: "#183B32",
        marginBottom: 5,
        marginStart: 20,
        marginTop: 20,
    },
});
