import {
  ActivityIndicator,
  Alert,
  AppState,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Styles } from '../utils/Styles';
import CustomButtons from '../components/CustomButtons';
import { createPayment, createPaymentTable } from '../Storage/Payment';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import NetInfo from '@react-native-community/netinfo';

const { style2, Height, Width, Colors } = Styles();

const PaymentPage = (route: any) => {
  const navigation = useNavigation<NavigationProp<any>>();
  const [disable, setdisable] = useState(false);
  const [Loading, setLoading] = useState(false);
  const { params } = route.route;

  const Items = params.Items;

  useEffect(() => {
    createPaymentTable();
  }, []);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      if (!state.isConnected) {
        Alert.alert('No Internet', 'Payment cannot be processed');
        setLoading(false);
        setdisable(true);
        return false;
      } else {
        setdisable(false);
      }
    });

    return () => unsubscribe();
  }, [Loading]);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', nextAppState => {
      if (nextAppState === 'inactive' || nextAppState === 'background') {
        if (Loading) {
          // If payment was processing and app goes to background
          createPayment(Items.name, Items.price, 'FAILED');
        }
      }
    });

    return () => subscription.remove();
  }, [Loading]);

  const startPayment = async () => {
    setLoading(true);

    // checking just for making sure payment won't continue

    const state = await NetInfo.fetch();
    if (!state.isConnected) {
      Alert.alert('No Internet', 'Payment cannot be processed');
      setLoading(false);
      createPayment(Items.name, Items.price, 'FAILED');
      return;
    }

    try {
      setTimeout(() => {
        createPayment(Items.name, Items.price, 'COMPLETED');
        setLoading(false);
        Alert.alert('SUCCESS', 'Payment Completed Successfully', [
          {
            text: 'OK',
            onPress: () => {
              navigation.goBack();
            },
          },
        ]);
      }, 5000);
    } catch (error) {
      Alert.alert('ERROR', 'Something Went wrong ! Try Again');
      createPayment(Items.name, Items.price, 'FAILED');
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={[{ ...style2.GlobalContainer }]}>
      <Text style={[{ ...style2.title }]}>Payment Page</Text>
      <Text style={[{ ...style2.title }]}>$ {Items.price}</Text>
      {!Loading && (
        <CustomButtons
          disabled={disable}
          title="Complete Payment"
          onPress={() => {
            startPayment();
          }}
        />
      )}
      {Loading && (
        <View
          style={[{ ...style2.flexBox }, { justifyContent: 'space-evenly' }]}
        >
          <ActivityIndicator size={(Width / 100) * 8} />
          <Text style={[{ ...style2.title_3 }]}>Processing Payemnt</Text>
        </View>
      )}
    </SafeAreaView>
  );
};

export default PaymentPage;

const styles = StyleSheet.create({});
