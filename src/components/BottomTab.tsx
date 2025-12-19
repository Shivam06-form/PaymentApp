import { Pressable, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { Styles } from '../utils/Styles';
import { NavigationProp, useNavigation } from '@react-navigation/native';

const { style2, Height, Width, Colors } = Styles();

let Tab_List = [
  {
    name: 'Home',
    to: 'MainPage',
  },
  {
    name: 'Tansactions',
    to: 'Tansactions',
  },
];

const BottomTab = ({ selected = 0 }) => {
  const navigation = useNavigation<NavigationProp<any>>();

  return (
    <View style={[{ ...styles.Bottom }]}>
      {Tab_List.map((item, id) => {
        return (
          <Text
            onPress={() => {
              navigation.navigate(item.to);
            }}
            key={id}
            style={[
              {
                ...styles.text,
                color: selected == id ? Colors.Color_White : Colors.Color_Black,
              },
            ]}
          >
            {item.name}
          </Text>
        );
      })}
    </View>
  );
};

export default BottomTab;

const styles = StyleSheet.create({
  Bottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    backgroundColor: Colors.Color_Blue_2,
    elevation: 10,
  },

  text: {
    ...style2.title,
    padding: (Width / 100) * 2,
  },
});
