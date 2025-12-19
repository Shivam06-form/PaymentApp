import { StyleSheet } from 'react-native';
import React from 'react';
import { Button } from '@rneui/base';
import { Styles } from '../utils/Styles';

const { Colors, Width, style2, Height } = Styles();

interface CustomButtonProps {
  title: string;
  onPress: () => void;
  disabled?: boolean;
}

const CustomButton: React.FC<CustomButtonProps> = ({
  title,
  onPress,
  disabled = false,
}) => {
  return (
    <Button
      disabled={disabled}
      title={title}
      buttonStyle={styles.button}
      titleStyle={[{ ...style2.title, color: Colors.Color_White }]}
      onPress={onPress}
    />
  );
};

export default CustomButton;

const styles = StyleSheet.create({
  button: {
    backgroundColor: Colors.Color_Blue,
    width: (Width / 100) * 95,
    borderRadius: (Width / 100) * 2,
    height: (Height / 100) * 5,
  },
});
