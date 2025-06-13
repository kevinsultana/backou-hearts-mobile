import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useContext} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Globalstyle from '../../../style/globalstyle';
import Gap from '../../Gap';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import FA6 from 'react-native-vector-icons/FontAwesome6';
import {GlobalContext} from '../../../context/GlobalContext';
import Svg, {Path} from 'react-native-svg';

export default function DataDetailDashboard({data, onPressTitle}) {
  const {
    selectedDashboardData,
    setSelectedDashboardData,
    selectedTileDasboard,
    setSelectedTileDasboard,
  } = useContext(GlobalContext);

  // console.log(JSON.stringify(data, null, 2));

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
            <Svg width={wp(7)} height={wp(7)} viewBox="0 0 24 24">
              <Path d="M16.434 3a2 2 0 0 1 1.626.836l.089.135 2.424 4.04a3 3 0 0 1 .418 1.31l.009.233V19a2 2 0 0 1-1.85 1.995L19 21H5a2 2 0 0 1-1.995-1.85L3 19V9.554a3 3 0 0 1 .316-1.34l.112-.204L5.85 3.971a2 2 0 0 1 1.554-.965L7.566 3zm0 2H13v4h5.834zM11 5H7.566l-2.4 4H11z" />
            </Svg>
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

            <FA6 name="box-open" size={wp(6)} color={Globalstyle.blackColor} />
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
            <Svg width={wp(7)} height={wp(7)} viewBox="0 0 24 24">
              <Path d="M12.916 3.244a3 3 0 0 0-1.832 0L4.55 5.34a.998.998 0 0 0-.556.45L1.757 9.654a1 1 0 0 0 .56 1.453l7.14 2.292a1 1 0 0 0 1.171-.451l.372-.642v2.317a1 1 0 0 1-1.306.952l-5.838-1.873v3.278a2 2 0 0 0 1.388 1.905l5.84 1.872a3 3 0 0 0 1.832 0l5.84-1.872a2 2 0 0 0 1.389-1.905l-.002-3.278-5.837 1.873A1 1 0 0 1 13 14.622v-2.317l.371.642a1 1 0 0 0 1.171.45l7.141-2.29a1 1 0 0 0 .56-1.454L20.006 5.79a.998.998 0 0 0-.556-.45V5.34zm2.953 3.048L12 7.533 8.13 6.292l3.564-1.144a1 1 0 0 1 .611 0z" />
            </Svg>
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
