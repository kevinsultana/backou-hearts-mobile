import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Globalstyle from '../../style/globalstyle';

export default function ProgressBar({data1, data2, dataAvg}) {
  return (
    <View>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginTop: hp(0.5),
          marginBottom: hp(1.5),
        }}>
        <Text style={[Globalstyle.text12400, styles.textBlack]}>
          Progress {data2} / {data1}
        </Text>
        <Text style={[Globalstyle.text12400, styles.textBlack]}>
          {dataAvg ? Number(dataAvg).toFixed(1) : 0}%
        </Text>
      </View>
      <View>
        <View
          style={{
            width: wp(90),
            height: hp(1),
            borderWidth: wp(0.25),
            borderColor: Globalstyle.lightGreyColor,
            borderRadius: wp(5),
          }}>
          <View
            style={{
              width: `${dataAvg ? dataAvg : 0}%`,
              height: hp(0.8),
              borderRadius: wp(5),
              backgroundColor:
                dataAvg <= 50
                  ? Globalstyle.redColor
                  : dataAvg <= 75
                  ? Globalstyle.yellowColor
                  : dataAvg < 100
                  ? Globalstyle.orangeColor
                  : Globalstyle.greenColor,
            }}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  textBlack: {
    color: Globalstyle.blackColor,
  },
});
