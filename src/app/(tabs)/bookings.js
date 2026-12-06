import { Platform, StyleSheet, Text, View, Pressable, FlatList } from 'react-native';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useRouter } from "expo-router";
export default function bookingScreen() {
    const router = useRouter();
    const bookings = [
        {
            id: "1",
            serviceName: "Electrician",
            description: "My fan is not working properly",
            address: "Defence Phase 5",
            workerName: "Ali",
            requestedOn: "01 Dec 2026",
            status: "Confirmed"
        },
        {
            id: "2",
            serviceName: "Plumber",
            description: "Water leakage in the kitchen",
            address: "DHA Phase 6",
            workerName: "Ahmed",
            requestedOn: "03 Dec 2026",
            status: "Confirmed"
        },
        {
            id: "3",
            serviceName: "AC Technician",
            description: "AC needs servicing and maintenance",
            address: "Johar Town",
            workerName: "Usman",
            requestedOn: "04 Dec 2026",
            status: "Confirmed"
        }
    ];
    return (
        <View style={styles.container}>
             
                         <Text style={styles.heading}>
                             My Bookings
                         </Text>
             
                         <Text style={styles.subtitle}>
                             Manage your confirmed bookings.
             
                         </Text>   
            <FlatList
                data={bookings}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => {
                    return (
                        <View style={{ backgroundColor: "white", margin: 20, padding: 20, borderRadius: 10, shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.25, shadowRadius: 3.84, elevation: 5 }}>
                            <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginVertical: 10 }}>

                                <Text style={{ fontSize: 18, fontWeight: 'bold' }}>
                                    {item.serviceName}
                                </Text>

                                <View style={styles.badge}>
                                    <Text style={styles.badgeText}>
                                        {item.status}
                                    </Text>
                                </View>

                            </View> 
                             <Text style={{ marginBottom: 10 }}>
                                <Text style={styles.requestCard}> Description:  </Text>
                                {item.description}
                            </Text>
                            <Text style={{ marginBottom: 10 }}>
                                <Text style={styles.requestCard}>Address: </Text>
                                {item.address}</Text>
                            <Text style={{ marginBottom: 10 }}>
                                <Text style={styles.requestCard}>Requested On: </Text>
                                {item.requestedOn}
                            </Text>
                            <Text style={{ marginBottom: 10 }}>
                                <Text style={styles.requestCard}>Worker: </Text>
                                {item.workerName}
                            </Text>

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
    heading: {
        fontSize: 23,
        fontWeight: "bold",
        color: "#183B32",
        marginBottom: 5,
        marginStart: 20,
        marginTop: 20,
    },
    subtitle: {
        fontSize: 16,
        color: "#183B32",
        marginBottom: 20,
        marginStart: 20,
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
    requestCard: {
        fontSize: 16, fontWeight: 'bold',
    }, badge: {
        backgroundColor: "#1877F2",
        paddingVertical: 3,
        paddingHorizontal: 8,
        borderRadius: 15,
        alignSelf: "flex-start"
    },

    badgeText: {
        color: "white",
        fontWeight: "bold",
        fontSize: 11
    }

});
