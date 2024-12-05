import {Image, View} from 'react-native';
import React from 'react';
import {
  widthPercentageToDP,
  heightPercentageToDP,
} from 'react-native-responsive-screen';

export default function Background() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      }}>
      <Image
        source={require('../assets/background.png')}
        style={{
          // marginRight: widthPercentageToDP(1),
          resizeMode: 'contain',
          width: '100%',
          height: '100%',
          opacity: 0.5,
        }}
      />
    </View>
  );
}
