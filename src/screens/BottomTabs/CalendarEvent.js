import {Image, SafeAreaView, StyleSheet, Text, View} from 'react-native';
import React, {useEffect} from 'react';
import HeaderBar from '../../components/HeaderBar/HeaderBar';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import Gap from '../../components/Gap';
import Globalstyle from '../../style/globalstyle';
import axios from 'axios';
import {useFocusEffect} from '@react-navigation/native';

export default function CalendarEvent({navigation}) {
  return (
    <SafeAreaView style={Globalstyle.safeAreaViewBackground}>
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
        <Text style={[Globalstyle.text16700, styles.textBlack]}>
          Coming Soon
        </Text>
        <Gap height={wp(2)} />
        <Text style={[Globalstyle.text12400, styles.textBlack]}>
          We'll be here soon with exceptional service
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  textBlack: {
    color: Globalstyle.blackColor,
  },
});
