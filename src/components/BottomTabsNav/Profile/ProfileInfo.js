import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import Gap from '../../Gap';
import Globalstyle from '../../../style/globalstyle';

export default function ProfileInfo({title1, title2, desc1, desc2}) {
  return (
    <View style={{flexDirection: 'row', marginTop: wp(4)}}>
      <View style={{width: wp(55)}}>
        <Text style={[Globalstyle.text12400, styles.textBlack]}>{title1}</Text>
        <Gap height={wp(2)} />
        <Text style={[Globalstyle.text12700, styles.textBlack]}>{desc1}</Text>
      </View>
      <View>
        <Text style={[Globalstyle.text12400, styles.textBlack]}>{title2}</Text>
        <Gap height={wp(2)} />
        <Text
          style={[Globalstyle.text12700, styles.textBlack, {flexWrap: 'wrap'}]}>
          {desc2}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  textBlack: {
    color: Globalstyle.blackColor,
  },
});
