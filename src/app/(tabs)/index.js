import * as Device from 'expo-device';
import { Platform, StyleSheet, Text, View,Pressable } from 'react-native';
import { SafeAreaView, } from 'react-native-safe-area-context';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faHouse, faStar, faWrench } from '@fortawesome/free-solid-svg-icons';
import { HintRow } from '@/components/hint-row';
import { useRouter } from "expo-router";
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { WebBadge } from '@/components/web-badge';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import {AuthContext,AuthProvider} from "../../context/authContext";
import { useState, useContext } from "react";


export default function HomeScreen() {
  const router=useRouter();
  const{user}=useContext(AuthContext);
  return (
    <View style={styles.container}>
      <Text style={[styles.normalTextStyling, { marginTop: 40 }]}>WELCOME BACK,</Text>
      <Text style={[styles.headingTextStyling, { marginTop: 10 }]}>{user.name}</Text>
      <Text style={[styles.normalTextStyling, { marginTop: 10 }]}>What can we help you with today?</Text>

      <Text style={[styles.normalTextStyling, { marginTop: 25 }]}>What we do</Text>
      <Text style={[styles.headingTextStyling, { marginTop: 10, fontSize: 24 }]}>Services for your home</Text>
      <Text style={[styles.normalTextStyling, { marginTop: 10 }]}>Find the kind of support that fits your space.</Text>

      <View style={styles.servicesBoxes}>

        <View style={[styles.iconStyling, { backgroundColor: '#DCE9D8' }]}>
          <FontAwesomeIcon
            icon={faWrench}
            color="#183B32"
            size={18}
          />
        </View>

        <View style={{ flexDirection: 'column', flex: 1 }}>
        <Pressable onPress={()=>router.push('/maintainanceService')}>
           <Text style={[styles.headingTextStyling, {
            marginTop: 15,
            fontSize: 20,
            marginStart: 5
          }]}>
            Maintenance Services
          </Text>
        </Pressable>
      
         

          <Text style={[styles.normalTextStyling, {
            marginTop: 5,
            marginStart: 5, flex: 1
          }]}>
            Practical care and repairs to keep everything running smoothly.
          </Text>

        </View>

      </View>
      <View style={styles.servicesBoxes}>

        <View style={[styles.iconStyling, { backgroundColor: '#F7E8CC' }]}>
          <FontAwesomeIcon
            icon={faStar}
            color="#956337"
            size={24}
          />
        </View>

        <View style={{ flexDirection: 'column', flex: 1 }}>
        <Pressable onPress={()=>router.push('/cleaningService')}>

          <Text style={[styles.headingTextStyling, {
            marginTop: 15,
            fontSize: 20,
            marginStart: 5
          }]}>
            Cleaning Services
          </Text>
</Pressable>
          <Text style={[styles.normalTextStyling, {
            marginTop: 5,
            marginStart: 5, flex: 1
          }]}>
            Fresh, welcoming spaces with cleaning that makes a difference.
          </Text>

        </View>

      </View>
      <View style={styles.servicesBoxes}>

        <View style={[styles.iconStyling, { backgroundColor: '#DFE8EA' }]}>
          <FontAwesomeIcon
            icon={faHouse}
            color="#426D7B"
            size={35}
          />
        </View>

        <View style={{ flexDirection: 'column', flex: 1 }}>
        <Pressable onPress={()=>router.push('/constructionService')}>

          <Text style={[styles.headingTextStyling, {
            marginTop: 15,
            fontSize: 20,
            marginStart: 5
          }]}>
            Construction Services
          </Text>

</Pressable>
          <Text style={[styles.normalTextStyling, {
            marginTop: 5,
            marginStart: 5, flex: 1
          }]}>
           From improvements to bigger builds, make room for what’s next.
          </Text>

        </View>

      </View>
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
  }

});
