import React from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  View,
  Image,
  Pressable,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Items from '../Storage/items.json';
import { Styles } from '../utils/Styles';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import BottomTab from '../components/BottomTab';

const { style2, Height, Width, Colors } = Styles();

// Define TypeScript type for your item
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

type RootStackParamList = {
  MainPage: undefined;
  DetailsPage: { item: Item }; // pass the item object
};

type MainPageNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'MainPage'
>;

const MainPage: React.FC = () => {
  const navigation = useNavigation<MainPageNavigationProp>();

  // Render function for each item
  const renderItem = ({ item }: { item: Item }) => {
    return (
      <Pressable
        style={styles.itemContainer}
        onPress={() => {
          navigation.navigate('DetailsPage', { item });
        }}
      >
        <Image source={{ uri: item.imageUrl }} style={styles.itemImage} />
        <View style={styles.itemInfo}>
          <Text style={styles.itemName}>{item.name}</Text>
          <Text style={styles.itemBrand}>{item.brand}</Text>
          <Text style={styles.itemPrice}>₹{item.price}</Text>
          <Text style={{ color: item.inStock ? 'green' : 'red' }}>
            {item.inStock ? 'In Stock' : 'Out of Stock'}
          </Text>
        </View>
      </Pressable>
    );
  };

  return (
    <SafeAreaView style={[{ ...style2.GlobalContainer }]}>
      <Text style={[{ ...style2.title }, { marginBottom: (Height / 100) * 2 }]}>
        Item's List
      </Text>
      <View style={[style2.Container]}>
        <FlatList
          columnWrapperStyle={[{ gap: (Width / 100) * 2 }]}
          contentContainerStyle={[{ gap: (Width / 100) * 2 }]}
          initialNumToRender={10}
          maxToRenderPerBatch={20}
          windowSize={10}
          removeClippedSubviews={false}
          numColumns={2}
          data={Items as Item[]}
          keyExtractor={item => item.id.toString()}
          renderItem={renderItem}
        />
      </View>
      <BottomTab />
    </SafeAreaView>
  );
};

export default MainPage;

const styles = StyleSheet.create({
  itemContainer: {
    ...style2.key_Card,
    height: 'auto',
  },
  itemImage: {
    width: (Width / 100) * 40,
    height: (Width / 100) * 40,
    borderRadius: (Width / 100) * 2,
  },
  itemInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  itemName: {
    ...style2.title_2,
    fontSize: (Width / 100) * 4,
  },
  itemBrand: {
    ...style2.title_3,
    color: Colors.Color_lightGrey2,
    // marginVertical: 2,
  },
  itemPrice: {
    ...style2.title_3,
    fontWeight: 'bold',
    fontSize: (Width / 100) * 3.5,
    marginVertical: (Height / 100) * 0.5,
  },
});
