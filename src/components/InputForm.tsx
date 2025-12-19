import React from 'react';
import {
  StyleSheet,
  Text,
  TextInputProps,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native';
import { Input, IconProps } from '@rneui/themed';
import { Styles } from '../utils/Styles';

const { style2, Height, Width, Colors } = Styles();

interface InputFormProps {
  title?: string;
  customStyles?: ViewStyle;
  defaultValue?: string;
  keyboardType?: TextInputProps['keyboardType'];
  onChangeText: (text: string) => void;
  textAlignVertical?: 'auto' | 'top' | 'bottom' | 'center';
  maxLength?: number;
  onPressIn?: () => void;
  containerStyle?: ViewStyle;
  subLineText?: string;
  secureText?: boolean;
  placeholder?: string;
  rightIcon?: ViewStyle;
  disabledInput?: boolean;
  numberOfLines?: number;
  inputTextStyle?: TextStyle;
  onSubmitEditing?: () => void;
  textContentType?: TextInputProps['textContentType'];
  multiline?: boolean;
}

const InputForm: React.FC<InputFormProps> = ({
  title = '',
  customStyles = {},
  defaultValue = '',
  keyboardType = 'default',
  onChangeText,
  textAlignVertical = 'center',
  maxLength,
  onPressIn,
  containerStyle = {},
  subLineText = '',
  secureText = false,
  placeholder = '',
  rightIcon = {},
  disabledInput = false,
  numberOfLines = 1,
  inputTextStyle = {},
  onSubmitEditing,
  textContentType = 'none',
  multiline = false,
}) => {
  return (
    <SafeAreaView
      style={[
        {
          display: 'flex',
          alignItems: 'flex-start',
          // marginTop: (Height / 100) * 2.5,
        },
        customStyles,
      ]}
    >
      {title ? (
        <Text
          style={{
            ...style2.title,
            marginBottom: (Height / 100) * 1,
            fontSize: (Width / 100) * 4,
            color: Colors.Color_Black,
          }}
        >
          {title}
        </Text>
      ) : null}

      <Input
        disabled={disabledInput}
        multiline={multiline}
        textAlignVertical={textAlignVertical}
        numberOfLines={numberOfLines}
        placeholder={placeholder}
        rightIcon={rightIcon}
        secureTextEntry={secureText}
        onPressIn={onPressIn}
        maxLength={maxLength}
        textContentType={textContentType}
        onEndEditing={onSubmitEditing}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
        defaultValue={defaultValue}
        placeholderTextColor={Colors.Color_lightGrey2}
        inputContainerStyle={{ borderBottomWidth: 0 }}
        inputStyle={[
          {
            ...style2.button_text,
            textAlign: 'justify',
            fontSize: (Width / 100) * 4,
            color: Colors.Color_lightGrey2,
            padding: 0,
          },
          inputTextStyle,
        ]}
        containerStyle={[styles.inputContainer, containerStyle]}
      />
    </SafeAreaView>
  );
};

export default InputForm;

const styles = StyleSheet.create({
  inputContainer: {
    backgroundColor: Colors.Color_White,
    borderStyle: 'solid',
    borderWidth: (Width / 100) * 0.3,
    width: '100%',
    borderRadius: (Width / 100) * 1.5,
    height: (Height / 100) * 6,
    borderColor: Colors.Color_lightGrey2,
    elevation: 2,
    overflow: 'hidden',
    alignItems: 'center',
  },
});
