import { Dimensions, StyleSheet } from 'react-native';
const Width = Dimensions.get('window').width;
const Height = Dimensions.get('window').height;

const Colors = {
  Color_lightGrey2: '#737373',
  Color_White: 'white',
  Color_Black: '#000000',
  Color_Brown: '#C1342A',
  Color_Blue: '#325E69',
  Color_Blue_2: '#207DD6',
};

const style2 = StyleSheet.create({
  key_Card: {
    backgroundColor: Colors.Color_White,
    width: (Width / 100) * 46,
    borderStyle: 'solid',
    borderWidth: (Width / 100) * 0.5,
    height: (Height / 100) * 25,
    borderColor: Colors.Color_lightGrey2,
    borderRadius: (Width / 100) * 2.5,
    elevation: 3,
    padding: (Width / 100) * 2.5,
    justifyContent: 'space-between',
  },

  GlobalContainer: {
    flex: 1,
    width: Width,
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.Color_White,
  },

  Container: {
    width: Width,
    flex: 1,
    backgroundColor: Colors.Color_White,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },

  ///////////////////////////////////////
  button: {
    width: (Width / 100) * 50,
    // padding: (Width / 100) * 0.5,
    borderRadius: (Width / 100) * 2.5,
    padding: (Width / 100) * 0.6,
    backgroundColor: Colors.Color_Green,
  },

  ////////////////////////////////////////

  flexBox: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
  },

  button_text: {
    fontSize: (Width / 100) * 4.5,
    color: Colors.Color_White,
    fontFamily: 'Poppins-SemiBold',
    textTransform: 'uppercase', // 👈 added
  },

  title: {
    fontSize: (Width / 100) * 4.5,
    color: Colors.Color_Black,
    fontFamily: 'Poppins-SemiBold',
    textTransform: 'uppercase', // 👈 added
  },

  title_2: {
    fontSize: (Width / 100) * 6,
    color: Colors.Color_Blue,
    textTransform: 'uppercase', // 👈 changed from 'capitalize'
    fontFamily: 'Poppins-Bold',
  },

  title_3: {
    fontSize: (Width / 100) * 4,
    color: Colors.Color_Blue,
    fontFamily: 'Poppins-Bold',
    textTransform: 'uppercase', // 👈 changed from 'capitalize'
  },

  sub_title: {
    fontSize: (Width / 100) * 3.5,
    color: Colors.Color_Black,
    fontFamily: 'Poppins-Light',
    textTransform: 'uppercase', // 👈 changed from 'capitalize'
  },

  form: {
    backgroundColor: Colors.Color_White,
    gap: (Height / 100) * 1.5,
    padding: (Width / 100) * 3,
    width: (Width / 100) * 94,
    borderRadius: (Width / 100) * 2.5,
    elevation: 5,
    overflow: 'hidden',
    paddingBottom: (Height / 100) * 4,
    margin: 'auto',
  },
});

export const Styles = () => {
  return {
    // Fortablet: Height > 1000 && Width > 800,
    style2: style2,
    Width: Width,
    Height: Height,
    Colors: Colors,
    iconSizes_1: (Width / 100) * 6.5,
    fontFamily: 'poppins-SemiBold',
    iconColor_Pofile: '#CE5100',
    color_1: '#FFFFFF',
    color_2: '#8FBEEB',
    color_3: '#207DD6',
    graidantLoaction: [0.1, 0.5, 0.8],
  };
};
