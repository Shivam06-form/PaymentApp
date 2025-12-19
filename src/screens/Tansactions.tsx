import React, { useEffect, useState } from 'react';
import {
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import BottomTab from '../components/BottomTab';
import { Styles } from '../utils/Styles';
import { getAllPayments, updatePayment } from '../Storage/Payment';

const { style2, Colors, Width, Height } = Styles();

type Transaction = {
  id: number;
  price: number;
  item: string;
  status?: string;
};

const Transactions: React.FC = () => {
  const [itemsList, setItemsList] = useState<Transaction[]>([]);

  const getAllTransactions = async (): Promise<void> => {
    const data: Transaction[] = await getAllPayments();
    console.log(data, 'data');
    setItemsList(data);
  };

  const updateItem = (id: number, updatedFields: Partial<Transaction>) => {
    setItemsList(prevItems =>
      prevItems.map(item =>
        item.id === id ? { ...item, ...updatedFields } : item,
      ),
    );
  };

  useEffect(() => {
    getAllTransactions();
  }, []);

  const renderItems = ({ item }: { item: Transaction }) => {
    return (
      <Pressable
        onPress={() => {
          if (item.status !== 'COMPLETED') {
            Alert.alert('Payment', 'Complete Payment', [
              {
                text: 'OK',
                onPress: () => {
                  updatePayment(item.id, item.item, item.price, 'COMPLETED');
                  updateItem(item.id,{status:"COMPLETED"})
                },
              },
              {
                text: 'Cancle',
                onPress: () => {},
              },
            ]);
          }
        }}
        style={[{ ...styles.card }]}
      >
        <View style={[{ ...style2.flexBox }]}>
          <Text style={[{ ...style2.title_3 }, { color: Colors.Color_White }]}>
            {item.item}
          </Text>
          <Text style={[{ ...style2.title_3 }, { color: Colors.Color_White }]}>
            $ {item.price}
          </Text>
        </View>
        <Text
          style={[
            { ...style2.title_3 },
            { color: item.status == 'COMPLETED' ? 'darkgreen' : 'red' },
          ]}
        >
          {item.status}
        </Text>
      </Pressable>
    );
  };

  return (
    <SafeAreaView style={style2.GlobalContainer}>
      <Text style={[{ ...style2.title }]}>Transactions</Text>
      <FlatList
        contentContainerStyle={[{ gap: (Width / 100) * 2 }]}
        initialNumToRender={10}
        maxToRenderPerBatch={20}
        windowSize={10}
        removeClippedSubviews={false}
        data={itemsList as Transaction[]}
        keyExtractor={item => item.id.toString()}
        renderItem={renderItems}
      />
      <BottomTab selected={1} />
    </SafeAreaView>
  );
};

export default Transactions;

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.Color_Blue_2,
    width: (Width / 100) * 95,
    padding: (Width / 100) * 2,
    borderRadius: (Width / 100) * 2,
    elevation: 10,
  },
});
