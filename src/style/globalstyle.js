import {StyleSheet} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const Globalstyle = StyleSheet.create({
  greyColor: '#444444',
  redColor: '#E60012',
  greenColor: '#1CC70D',
  blueColor: '#18B4F6',
  greenColorBG: '#E9FFE8',
  blueColorBG: '#EBF9FF',
  whiteColor: '#FFFFFF',
  blackColor: '#000000',
  lightGreyColor: '#D9D9D9',
  lightWhiteColor: '#F9F9F9',
  yellowColor: '#FFF70F',
  orangeColor: '#FF9B0F',
  borderColor: '#EFEFEF',
  placeholderTextColor: '#B1B1B1',
  dotBubbleBG: '#E0E0E0',
  blackColor: '#000000',
  dotBubbleActive: '#EAFD0D',
  dotBubbleCompleted: '#1CC70D',
  bgColorCard: '#F8F8F8',
  redColorBG: '#FFF0F1',
  yellowColor: '#E8F91D',
  backdropColor: '#00000066',
  mc0Color: '#FAFAFA',
  mc1mc2Color: '#1CC70D',
  mc3Color: '#257BED',
  mc4Color: '#ED1B1B',
  mc5Color: '#000000',
  safeAreaViewBackground: {
    backgroundColor: 'white',
    flex: 1,
  },
  text10400: {
    fontSize: wp(2.5),
    fontWeight: '400',
    fontFamily: 'Roboto',
  },
  text12400: {
    fontSize: wp(3.1),
    fontWeight: '400',
    fontFamily: 'Roboto',
  },
  text12700: {
    fontSize: wp(3.1),
    fontWeight: '700',
    fontFamily: 'Roboto',
  },
  text14400: {
    fontSize: wp(3.6),
    fontWeight: '400',
    fontFamily: 'Roboto',
  },
  text14700: {
    fontSize: wp(3.6),
    fontWeight: '700',
    fontFamily: 'Roboto',
  },
  text16700: {
    fontSize: wp(4.1),
    fontWeight: '700',
    fontFamily: 'Roboto',
  },
  text20700: {
    fontSize: wp(5.1),
    fontWeight: '700',
    fontFamily: 'Roboto',
  },
  text32700: {
    fontSize: wp(8.2),
    fontWeight: '700',
    fontFamily: 'Roboto',
  },
});

export default Globalstyle;
