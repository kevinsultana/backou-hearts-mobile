import {Image, SafeAreaView, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import HeaderBar from '../../components/HeaderBar/HeaderBar';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import Gap from '../../components/Gap';

export default function CalendarEvent({navigation}) {
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: 'white'}}>
      <HeaderBar
        onPress={() => {
          navigation.goBack();
        }}
        title="Coming Soon"
      />
      <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
        <Image
          source={require('../../assets/comingSoon.png')}
          style={{width: wp(27), height: wp(27), resizeMode: 'cover'}}
        />
        <Gap height={wp(4)} />
        <Text style={styles.text14700}>Coming Soon</Text>
        <Gap height={wp(2)} />
        <Text style={styles.text12400}>
          We'll be here soon with exceptional service
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  text14700: {
    fontSize: wp(4),
    fontWeight: '700',
    fontFamily: 'Roboto',
    color: 'black',
  },
  text12400: {
    fontSize: wp(3),
    fontWeight: '400',
    fontFamily: 'Roboto',
    color: 'black',
  },
});
