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
    return(
        <View>
            <Text>Home Screen</Text>
        </View>
    );
}
