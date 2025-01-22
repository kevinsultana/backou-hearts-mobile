import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import Gap from '../Gap';

export default function ProfileInfo({title1, title2, desc1, desc2}) {
  return (
    <View style={{flexDirection: 'row', marginTop: wp(4)}}>
      <View style={{width: wp(55)}}>
        <Text style={styles.text12400}>{title1}</Text>
        <Gap height={wp(2)} />
        <Text style={styles.text12700}>{desc1}</Text>
      </View>
      <View style={{marginLeft: wp(4)}}>
        <Text style={styles.text12400}>{title2}</Text>
        <Gap height={wp(2)} />
        <Text style={styles.text12700}>{desc2}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  text12700: {
    fontSize: wp(3),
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
