import React, { useEffect } from 'react';
import { StyleSheet, ViewComponent } from 'react-native';
import {
  createStaticNavigation,
  NavigationContainer,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginPage from './LoginPage';
import { useDispatch, useSelector } from 'react-redux';
import MainPage from './MainPage';
import { createTokenTable, getToken } from '../Storage/tokenDB';
import { isLoggedIn } from '../hooks/Redux';
import { createUsersTable, insertUsers } from '../Storage/UsersDB';
import DetailsPage from './DetailsPage';
import PaymentPage from './PaymentPage';
import Tansactions from './Tansactions';

/** Define stack param list */
export type RootStackParamList = {
  Login: undefined;
  MainPage: undefined;
  DetailsPage: ViewComponent;
  PaymentPage: ViewComponent;
  Tansactions: ViewComponent;
};

type Users = {
  Login: any;
};

const Navigation: React.FC = () => {
  const Dispatch = useDispatch();

  const User = useSelector((user: Users) => user.Login);

  useEffect(() => {
    getToken().then(token => {
      if (token) {
        console.log('User already logged in:', token);
        Dispatch(isLoggedIn({ LoggedIn: true }));
      } else {
        console.log('No token found');
      }
    });
  }, []);

  useEffect(() => {
    /////////// Just for adding data in dataBase //////////////
    createUsersTable();
    insertUsers([
      {
        id: 1,
        name: 'Shivam',
        password: '1234',
      },
      {
        id: 2,
        name: 'Amit',
        password: '1234',
      },
      {
        id: 3,
        name: 'Rohan',
        password: '5678',
      },
      {
        id: 4,
        name: 'Anuj',
        password: '1234',
      },
    ]);
  }, []);

  const Stack = createNativeStackNavigator<RootStackParamList>();

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!User.LoggedIn && <Stack.Screen name="Login" component={LoginPage} />}
        {User.LoggedIn && <Stack.Screen name="MainPage" component={MainPage} />}
        {User.LoggedIn && (
          <Stack.Screen name="DetailsPage" component={DetailsPage} />
        )}
        {User.LoggedIn && (
          <Stack.Screen name="PaymentPage" component={PaymentPage} />
        )}
        {User.LoggedIn && (
          <Stack.Screen name="Tansactions" component={Tansactions} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Navigation;

const styles = StyleSheet.create({});
