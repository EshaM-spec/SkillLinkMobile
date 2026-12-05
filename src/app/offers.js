import { Platform, StyleSheet, Text, View, Pressable, FlatList } from 'react-native';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useState } from 'react';
export default function offerScreen() {
    const [offers, setOffers] = useState([
        {
            id: "1",
            workerName: "Imran",
            price: 2000,
            proposedTime: "10:35:00",
            estimatedDuration: 200,
            message: "I can complete the electrical work efficiently.",
            status: "Pending"
        },
        {
            id: "2",
            workerName: "Ahmed",
            price: 2500,
            proposedTime: "12:00:00",
            estimatedDuration: 120,
            message: "I am available at your preferred time.",
            status: "Accepted"
        },
        {
            id: "3",
            workerName: "Usman",
            price: 1800,
            proposedTime: "15:30:00",
            estimatedDuration: 150,
            message: "I have experience with electrical repairs.",
            status: "Rejected"
        }
    ]);
    function updateStatus(id, newStatus) {
        setOffers(
            offers.map(item =>
                item.id === id
                    ? { ...item, status: newStatus }
                    : item
            )
        );
    }
    return (
        <View style={styles.container}>
            <FlatList
                data={offers}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => {
                    return (
                        <View style={{ backgroundColor: "white", margin: 20, padding: 20, borderRadius: 10, shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.25, shadowRadius: 3.84, elevation: 5 }}>
                            <Text style={{ fontSize: 18, fontWeight: 'bold', marginVertical: 10 }} >{item.workerName}</Text>

                            <Text style={{ marginBottom: 10 }}>
                                <Text style={styles.requestCard}> Price:  </Text>
                                {item.price}
                            </Text>
                            <Text style={{ marginBottom: 10 }}>
                                <Text style={styles.requestCard}>Proposed Time: </Text>
                                {item.proposedTime}
                            </Text>
                            <Text style={{ marginBottom: 10 }}>
                                <Text style={styles.requestCard}>Estimated Duration: </Text>
                                {item.estimatedDuration} minutes
                            </Text>
                            <Text style={{ marginBottom: 10 }}>
                                <Text style={styles.requestCard}>Message: </Text>
                                {item.message}
                            </Text>{item.status === "Pending" ? (

                                <View style={{ flexDirection: "row", gap: 10, marginTop: 10 }}>

                                    <Pressable
                                        style={{
                                            backgroundColor: "#08541f",
                                            flex: 1,
                                            padding: 12,
                                            borderRadius: 8,
                                            alignItems: "center"
                                        }}
                                        onPress={() => updateStatus(item.id, "Accepted")}
                                    >
                                        <Text style={{ color: "white", fontWeight: "bold" }}>
                                            Accept
                                        </Text>
                                    </Pressable>

                                    <Pressable
                                        style={{
                                            backgroundColor: "#B84040",
                                            flex: 1,
                                            padding: 12,
                                            borderRadius: 8,
                                            alignItems: "center"
                                        }}
                                        onPress={() => updateStatus(item.id, "Rejected")}
                                    >
                                        <Text style={{ color: "white", fontWeight: "bold" }}>
                                            Reject
                                        </Text>
                                    </Pressable>

                                </View>

                            ) : (

                                <Text style={{ fontWeight: "bold", marginTop: 10 }}>
                                    Status: {item.status}
                                </Text>

                            )}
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
    offerCard: {
        fontSize: 16, fontWeight: 'bold',
    },

});
