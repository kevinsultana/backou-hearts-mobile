import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useContext} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Globalstyle from '../../../style/globalstyle';
import Gap from '../../Gap';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {GlobalContext} from '../../../context/GlobalContext';

export default function DataDetailDashboard({data, onPressTitle}) {
  const {
    selectedDashboardData,
    setSelectedDashboardData,
    selectedTileDasboard,
    setSelectedTileDasboard,
  } = useContext(GlobalContext);

  const locTerpakai = Math.round(
    ((Number(data[0]?.TotalItemNonZeroQty) +
      Number(data[0]?.TotalItemZeroQty)) /
      Number(data[0]?.TotalWhsLocation)) *
      100,
  );

  const locTersedia = 100 - locTerpakai;

  const zeroQty = Math.round(
    (Number(data[0]?.TotalItemZeroQty) / Number(data[0]?.TotalWhsLocation)) *
      100,
  );

  const mc0Qty = Math.round(
    (Number(data[0]?.TotalItemMc0) / Number(data[0]?.TotalWhsLocation)) * 100,
  );

  const mc1mc2Qty = Math.round(
    ((Number(data[0]?.TotalItemMc1) + Number(data[0]?.TotalItemMc2)) /
      Number(data[0]?.TotalWhsLocation)) *
      100,
  );

  const mc3Qty = Math.round(
    (Number(data[0]?.TotalItemMc3) / Number(data[0]?.TotalWhsLocation)) * 100,
  );

  const mc4Qty = Math.round(
    (Number(data[0]?.TotalItemMc4) / Number(data[0]?.TotalWhsLocation)) * 100,
  );

  const mc5mc12Qty = Math.round(
    ((Number(data[0]?.TotalItemMc5) +
      Number(data[0]?.TotalItemMc6) +
      Number(data[0]?.TotalItemMc7) +
      Number(data[0]?.TotalItemMc8) +
      Number(data[0]?.TotalItemMc9) +
      Number(data[0]?.TotalItemMc10) +
      Number(data[0]?.TotalItemMc11) +
      Number(data[0]?.TotalItemMc12)) /
      Number(data[0]?.TotalWhsLocation)) *
      100,
  );

  const handleOnPressTitle = type => {
    setSelectedDashboardData([]);
    setSelectedTileDasboard('');
    setSelectedDashboardData(data);
    setSelectedTileDasboard(type);
    onPressTitle();
  };

  return (
    <View>
      {/* data available */}
      <View style={styles.container}>
        <TouchableOpacity
          onPress={() => handleOnPressTitle('Lokasi Tersedia')}
          style={styles.containerData}>
          <Text style={[Globalstyle.text32700, styles.textBlack]}>
            {locTersedia} %
          </Text>
          <Gap height={wp(9)} />
          <View style={styles.viewContent}>
            <View>
              <Text style={[Globalstyle.text12400, styles.textBlack]}>
                Lokasi
              </Text>
              <Text style={[Globalstyle.text14700, styles.textBlack]}>
                Tersedia
              </Text>
            </View>
            <Icon
              name="format-list-bulleted"
              size={wp(6)}
              color={Globalstyle.blackColor}
            />
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => handleOnPressTitle('Lokasi Terpakai')}
          style={styles.containerData}>
          <Text style={[Globalstyle.text32700, styles.textBlack]}>
            {locTerpakai} %
          </Text>
          <Gap height={wp(9)} />
          <View style={styles.viewContent}>
            <View>
              <Text style={[Globalstyle.text12400, styles.textBlack]}>
                Lokasi
              </Text>
              <Text style={[Globalstyle.text14700, styles.textBlack]}>
                Terpakai
              </Text>
            </View>
            <Icon
              name="format-list-bulleted"
              size={wp(6)}
              color={Globalstyle.blackColor}
            />
          </View>
        </TouchableOpacity>
      </View>

      <Gap height={wp(4)} />
      <Text style={[Globalstyle.text12700, styles.textBlack]}>
        Lokasi Terpakai
      </Text>

      {/* lokasi terpakai zero and mc0 */}
      <View style={styles.container}>
        <TouchableOpacity
          onPress={() => handleOnPressTitle('Zero Quantity')}
          style={styles.containerData}>
          <Text style={[Globalstyle.text32700, styles.textBlack]}>
            {zeroQty} %
          </Text>
          <Gap height={wp(9)} />
          <View style={styles.viewContent}>
            <View>
              <Text style={[Globalstyle.text12400, styles.textBlack]}>
                Lokasi
              </Text>
              <Text style={[Globalstyle.text14700, styles.textBlack]}>
                Zero Quantity
              </Text>
            </View>
            <Icon
              name="format-list-bulleted"
              size={wp(6)}
              color={Globalstyle.blackColor}
            />
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => handleOnPressTitle('Lokasi MC 0')}
          style={styles.containerData}>
          <Text style={[Globalstyle.text32700, styles.textBlack]}>
            {mc0Qty} %
          </Text>
          <Gap height={wp(9)} />
          <View style={styles.viewContent}>
            <View>
              <Text style={[Globalstyle.text12400, styles.textBlack]}>
                Lokasi
              </Text>
              <Text style={[Globalstyle.text14700, styles.textBlack]}>
                MC 0
              </Text>
            </View>
            <View
              style={{
                width: wp(6),
                borderColor: Globalstyle.borderColor,
                borderWidth: wp(0.25),
                height: wp(6),
                borderRadius: wp(3),
                backgroundColor: Globalstyle.mc0Color,
              }}
            />
          </View>
        </TouchableOpacity>
      </View>

      {/* lokasi terpakai mc1mc2 dan mc3 */}
      <View style={styles.container}>
        <TouchableOpacity
          onPress={() => handleOnPressTitle('Lokasi MC 1 - MC 2')}
          style={styles.containerData}>
          <Text style={[Globalstyle.text32700, styles.textBlack]}>
            {mc1mc2Qty} %
          </Text>
          <Gap height={wp(9)} />
          <View style={styles.viewContent}>
            <View>
              <Text style={[Globalstyle.text12400, styles.textBlack]}>
                Lokasi
              </Text>
              <Text style={[Globalstyle.text14700, styles.textBlack]}>
                MC 1 - MC 2
              </Text>
            </View>
            <View
              style={{
                width: wp(6),
                borderColor: Globalstyle.borderColor,
                borderWidth: wp(0.25),
                height: wp(6),
                borderRadius: wp(3),
                backgroundColor: Globalstyle.mc1mc2Color,
              }}
            />
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => handleOnPressTitle('Lokasi MC 3')}
          style={styles.containerData}>
          <Text style={[Globalstyle.text32700, styles.textBlack]}>
            {mc3Qty} %
          </Text>
          <Gap height={wp(9)} />
          <View style={styles.viewContent}>
            <View>
              <Text style={[Globalstyle.text12400, styles.textBlack]}>
                Lokasi
              </Text>
              <Text style={[Globalstyle.text14700, styles.textBlack]}>
                MC 3
              </Text>
            </View>
            <View
              style={{
                width: wp(6),
                borderColor: Globalstyle.borderColor,
                borderWidth: wp(0.25),
                height: wp(6),
                borderRadius: wp(3),
                backgroundColor: Globalstyle.mc3Color,
              }}
            />
          </View>
        </TouchableOpacity>
      </View>

      {/* lokasi terpakai mc4 dan mc5 */}
      <View style={styles.container}>
        <TouchableOpacity
          onPress={() => handleOnPressTitle('Lokasi MC 4')}
          style={styles.containerData}>
          <Text style={[Globalstyle.text32700, styles.textBlack]}>
            {mc4Qty} %
          </Text>
          <Gap height={wp(9)} />
          <View style={styles.viewContent}>
            <View>
              <Text style={[Globalstyle.text12400, styles.textBlack]}>
                Lokasi
              </Text>
              <Text style={[Globalstyle.text14700, styles.textBlack]}>
                MC 4
              </Text>
            </View>
            <View
              style={{
                width: wp(6),
                borderColor: Globalstyle.borderColor,
                borderWidth: wp(0.25),
                height: wp(6),
                borderRadius: wp(3),
                backgroundColor: Globalstyle.mc4Color,
              }}
            />
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => handleOnPressTitle('Lokasi MC 5 - MC 12')}
          style={styles.containerData}>
          <Text style={[Globalstyle.text32700, styles.textBlack]}>
            {mc5mc12Qty} %
          </Text>
          <Gap height={wp(9)} />
          <View style={styles.viewContent}>
            <View>
              <Text style={[Globalstyle.text12400, styles.textBlack]}>
                Lokasi
              </Text>
              <Text style={[Globalstyle.text14700, styles.textBlack]}>
                MC 5 - MC 12
              </Text>
            </View>
            <View
              style={{
                width: wp(6),
                borderColor: Globalstyle.borderColor,
                borderWidth: wp(0.25),
                height: wp(6),
                borderRadius: wp(3),
                backgroundColor: Globalstyle.mc5Color,
              }}
            />
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: wp(4),
  },
  viewContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginRight: wp(3),
    marginBottom: wp(6),
  },
  textBlack: {
    color: Globalstyle.blackColor,
  },
  containerData: {
    borderWidth: wp(0.5),
    borderColor: Globalstyle.borderColor,
    maxWidth: wp(44),
    paddingTop: wp(6),
    paddingLeft: wp(4),
    width: wp(44),
    borderRadius: wp(2),
  },
});
