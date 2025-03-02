import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import Globalstyle from '../../style/globalstyle';
import Gap from '../Gap';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';

export default function Riwayat({data, onPressNavigation, loading}) {
  const formatTanggal = datetimeStr => {
    const date = new Date(datetimeStr);
    const options = {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    };
    return date.toLocaleString('id-ID', options);
  };

  const historyCreateDate = formatTanggal(data.CreationDatetime);
  const changeDate = formatTanggal(data.ChangeDatetime);

  return (
    <View style={styles.gapPackHist}>
      <Text style={[styles.textBlack, Globalstyle.text12700]}>Riwayat</Text>
      <View style={styles.itemContainer}>
        <View>
          <View style={styles.radio} />
          {data.Deliverystatus === 'DLV' && (
            <>
              <View style={styles.radioLine} />

              <View style={styles.radio} />
            </>
          )}
        </View>
        <Gap width={wp(3)} />
        <View>
          {data.Deliverystatus === 'DLV' && (
            <>
              {data.DeliveryMethod === 'DLV' ? (
                <Text style={[styles.textBlack, Globalstyle.text12400]}>
                  Paket telah di kirim
                </Text>
              ) : (
                <Text style={[styles.textBlack, Globalstyle.text12400]}>
                  Paket telah di ambil
                </Text>
              )}
              <Gap height={wp(2)} />
              {data.DeliveryMethod === 'DLV' ? (
                <Text style={[styles.textBlack, Globalstyle.text12700]}>
                  {changeDate}
                  {'  '}
                  {data.ChangeUserName}
                </Text>
              ) : (
                <Text style={[styles.textBlack, Globalstyle.text12700]}>
                  {changeDate}
                  {'  '}
                  {data.DlvrCp}
                </Text>
              )}
              <Gap height={wp(2)} />
              <TouchableOpacity onPress={onPressNavigation} disabled={loading}>
                <Text
                  style={[
                    [styles.textBlack, Globalstyle.text12400],
                    {textDecorationLine: 'underline'},
                  ]}>
                  Lihat Detail
                </Text>
              </TouchableOpacity>
              <Gap height={wp(4)} />
            </>
          )}
          <Text style={[styles.textBlack, Globalstyle.text12400]}>
            Paket telah di buat
          </Text>
          <Gap height={wp(2)} />
          <Text style={[styles.textBlack, Globalstyle.text12700]}>
            {historyCreateDate} {'  '}
            {data.CreationUserName}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  radioLine: {
    width: wp(0.5),
    height: wp(14.2),
    marginLeft: wp(1.8),
    backgroundColor: Globalstyle.yellowColor,
  },
  radio: {
    width: wp(4),
    height: wp(4),
    borderRadius: wp(2),
    backgroundColor: Globalstyle.yellowColor,
  },
  itemContainer: {
    flexDirection: 'row',
    marginTop: wp(4),
  },
  textBlack: {
    color: Globalstyle.blackColor,
  },
  gapPackHist: {
    marginHorizontal: wp(6),
    marginTop: wp(6),
  },
});
