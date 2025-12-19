import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import React, { useState } from 'react';
import InputForm from '../components/InputForm';
import { Icon } from '@rneui/base';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Styles } from '../utils/Styles';
import { POST_API } from '../api/apiServices';
import CustomButtons from '../components/CustomButtons';
import { Image } from '@rneui/themed';
import { createTokenTable, saveToken } from '../Storage/tokenDB';
import { useDispatch } from 'react-redux';
import { isLoggedIn } from '../hooks/Redux';

const { style2, Height, Width, Colors } = Styles();

const LoginPage = () => {
  const Dispatch = useDispatch();

  const [Creds, setCreds] = useState({
    name: '',
    pass: '',
  });

  const LoginUser = async () => {
    createTokenTable();
    try {
      const res: any = await POST_API({
        body: {
          name: Creds.name,
          password: Creds.pass,
        },
      });

      console.log('Login Success:', res);
      saveToken(res.token);
      Dispatch(isLoggedIn({ LoggedIn: true }));

      Alert.alert('Success', 'Login Success:');
    } catch (err) {
      console.log('Login Failed:', err);
      Alert.alert('Error', 'Name or Password is wrong !');
    }
  };

  return (
    <SafeAreaView
      style={[{ ...style2.GlobalContainer }, { justifyContent: 'center' }]}
    >
      <ScrollView>
        <View style={[{ ...styles.Form }]}>
          <Image
            resizeMode="cover"
            source={require('../Pictures/online-payment.jpg')}
            style={[{ width: (Width / 100) * 45, height: (Width / 100) * 45 }]}
          />
          <Text style={[{ ...style2.title_2 }]}>Login to get Started</Text>
          <InputForm
            onChangeText={e => {
              setCreds({ ...Creds, name: e });
            }}
            title="Name"
            placeholder="Enter Your Name"
          />
          <InputForm
            onChangeText={e => {
              setCreds({ ...Creds, pass: e });
            }}
            title="Password"
            placeholder="Password"
          />
          <CustomButtons
            title="Submit"
            onPress={() => {
              console.log('Login');
              LoginUser();
            }}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default LoginPage;

const styles = StyleSheet.create({
  Form: {
    ...style2.Container,
    width: (Width / 100) * 95,
    gap: (Height / 100) * 4,
    justifyContent: 'flex-start',
    marginTop: (Height / 100) * 5,
  },
});
