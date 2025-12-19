import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { Styles } from '../utils/Styles';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from '@rneui/themed';
import CustomButtons from '../components/CustomButtons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';

const { style2, Height, Width, Colors } = Styles();

interface Item {
  id: number;
  name: string;
  brand: string;
  model: string;
  price: number;
  category: string;
  inStock: boolean;
  imageUrl: string;
}

const DetailsPage = (route: any) => {
  type RootStackParamList = {
    DetailsPage: undefined;
    PaymentPage: { Items: Item }; // pass the item object
  };

  type MainPageNavigationProp = NativeStackNavigationProp<
    RootStackParamList,
    'DetailsPage'
  >;

  const navigation = useNavigation<MainPageNavigationProp>();

  const { params } = route.route;   
  const Items = params.item;

  console.log(Items);

  return (
    <SafeAreaView style={[{ ...style2.GlobalContainer }]}>
      <View style={[{ ...style2.Container }]}>
        <Image source={{ uri: Items.imageUrl }} style={[{ ...styles.Image }]} />
        <Text style={[{ ...style2.title_2 }]}>{Items.model}</Text>
        <Text style={[{ ...style2.title }]}>{Items.name}</Text>
        <Text style={[{ ...style2.title_3 }]}>{Items.brand}</Text>
      </View>
      <CustomButtons
        title={`Payment of $ ${Items.price}`}
        onPress={() => {
          navigation.navigate('PaymentPage', { Items });
        }}
      />
    </SafeAreaView>
  );
};

export default DetailsPage;

const styles = StyleSheet.create({
  Image: {
    width: (Width / 100) * 95,
    height: (Width / 100) * 95,
    borderRadius: (Width / 100) * 5,
  },
});
