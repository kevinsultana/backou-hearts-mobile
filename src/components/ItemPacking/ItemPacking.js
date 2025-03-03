import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import Globalstyle from '../../style/globalstyle';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';

export default function ItemPacking({combinedResult}) {
  return (
    <View style={styles.gapPackHist}>
      <Text style={[styles.textBlack, Globalstyle.text12400]}>
        Item Packing
      </Text>
      {combinedResult[0]?.ItemData.map((item, index) => (
        <View key={index} style={styles.itemContainer}>
          <Text style={[styles.textBlack, Globalstyle.text12700]}>
            {item.ItemCode}
          </Text>
          <View style={styles.viewItem}>
            <Text style={[styles.textBlack, Globalstyle.text12400]}>
              {item.ItemName}
            </Text>
            <Text style={[styles.textBlack, Globalstyle.text12400]}>
              {item.QtyPack} Qty
            </Text>
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  viewItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  itemContainer: {
    paddingVertical: wp(3),
    borderBottomWidth: wp(0.25),
    borderBottomColor: Globalstyle.lightGreyColor,
  },
  gapPackHist: {
    marginHorizontal: wp(6),
    marginTop: wp(6),
  },
  textBlack: {
    color: Globalstyle.blackColor,
  },
});
