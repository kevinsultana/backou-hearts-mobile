import {
  FlatList,
  StyleSheet,
  Text,
  View,
  Image,
  Pressable,
  TouchableOpacity,
} from 'react-native';
import React, {useState, useEffect} from 'react';
import Globalstyle from '../../../style/globalstyle';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Gap from '../../Gap';
import {Checkbox} from 'react-native-paper';

export default function DataLocationPrint({data, onChecked, selectAll}) {
  const toggleCheckbox = locationCode => {
    onChecked(locationCode); // Kirim hanya kode lokasi, bukan seluruh array
  };

  const renderItem = ({item}) => {
    return (
      <TouchableOpacity
        onPress={() => toggleCheckbox(item.LocationCode)}
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          marginBottom: hp(2),
          paddingBottom: hp(1),
          borderBottomWidth: wp(0.25),
          borderColor: Globalstyle.borderColor,
        }}>
        <Checkbox
          status={item.checked ? 'checked' : 'unchecked'}
          color={Globalstyle.greenColor}
          uncheckedColor={Globalstyle.lightGreyColor}
          onPress={() => toggleCheckbox(item.LocationCode)}
        />
        <Text style={[Globalstyle.text12400, styles.textblack]}>
          {item.LocationCode} - {item.WarehouseCode}
        </Text>
      </TouchableOpacity>
    );
  };

  const ListEmptyComponent = () => (
    <View
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        height: hp(46),
      }}>
      <Image
        source={require('../../../assets/empty.png')}
        style={{width: wp(40), height: hp(20), resizeMode: 'contain'}}
      />
      <Text style={[Globalstyle.text12400, styles.textblack]}>
        Data Belum Tersedia
      </Text>
    </View>
  );

  return (
    <FlatList
      data={data}
      renderItem={renderItem}
      ListEmptyComponent={ListEmptyComponent}
      keyExtractor={(item, index) =>
        `${item.LocationCode}-${item.WarehouseCode}-${index}`
      }
      showsVerticalScrollIndicator={false}
      ListFooterComponent={() => <Gap height={hp(40)} />}
    />
  );
}

const styles = StyleSheet.create({
  textblack: {
    color: Globalstyle.blackColor,
  },
});
