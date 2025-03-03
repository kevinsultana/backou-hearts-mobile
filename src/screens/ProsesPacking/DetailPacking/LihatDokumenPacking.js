import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import HeaderBar from '../../../components/HeaderBar/HeaderBar';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import ViewData from '../../../components/ViewData/ViewData';
import Globalstyle from '../../../style/globalstyle';
import BottomActionPC from '../../../components/BottomActionPC/BottomActionPC';
import Gap from '../../../components/Gap';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Clipboard from '@react-native-clipboard/clipboard';
import SkeletonLoaderItemPacking from '../../../components/SkeletonLoader/SkeletonLoaderItemPacking';
import EncryptedStorage from 'react-native-encrypted-storage';
import BaseApi from '../../../API/BaseApi';
import Toast from 'react-native-toast-message';
import ItemPacking from '../../../components/ItemPacking/ItemPacking';
import Riwayat from '../../../components/Riwayat/Riwayat';

export default function LihatDokumenPacking({navigation, route}) {
  const {data} = route.params || [];
  const PackListSysNo = data.PackListSysNo;
  const [dataItems, setDataItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const getPackingListRegister = async () => {
    try {
      const token = await EncryptedStorage.getItem('token');
      const userToken = JSON.parse(token);
      const response = await BaseApi.get('/packing-list-register', {
        params: {pack_list_sys_no: PackListSysNo},
        headers: {
          Authorization: `Bearer ${userToken.accessToken}`,
        },
      });
      const fetchedData =
        response.data.packing_list_register.GetPackingListRegisterResult;
      setDataItems(fetchedData);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.log(error);
    }
  };

  useEffect(() => {
    getPackingListRegister();
  }, []);

  const combineData = data => {
    if (!Array.isArray(data)) {
      return []; // Return array kosong jika data bukan array
    }
    const grouped = {};

    data.forEach(item => {
      const key = item.CompanyCode; // Grouping key
      if (!grouped[key]) {
        grouped[key] = {
          ...item,
          ItemData: [],
        };
      }

      grouped[key].ItemData.push({
        PickListSysNo: item.PickListSysNo,
        PickListDocNo: item.PickListDocNo,
        PickListDate: item.PickListDate,
        PickListStatus: item.PickListStatus,
        PickListStatusDesc: item.PickListStatusDesc,
        ItemCode: item.ItemCode,
        ItemName: item.ItemName,
        LocCode: item.LocCode,
        QtyPick: item.QtyPick,
        QtyPack: item.QtyPack ? parseFloat(item.QtyPack) : item.QtyPack,
        PackListLineNo: item.PackListLineNo,
      });
    });

    return Object.values(grouped);
  };

  const combinedResult = combineData(dataItems);

  function formatDate(dateString) {
    const months = [
      'Januari',
      'Februari',
      'Maret',
      'April',
      'Mei',
      'Juni',
      'Juli',
      'Agustus',
      'September',
      'Oktober',
      'November',
      'Desember',
    ];

    const date = new Date(dateString);
    const day = date.getDate();
    const month = months[date.getMonth()];
    const year = date.getFullYear();

    return `${day} ${month} ${year}`;
  }

  const formattedDate = formatDate(data.PackListDate);
  const formatDateDlvr = formatDate(data.DlvrDate);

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

  const formattedDateTime = formatTanggal(data.ChangeDatetime);

  const copyToClipboard = (text, title) => {
    Clipboard.setString(text);
    Toast.show({
      type: 'success',
      text1: `${title} berhasil disalin`,
    });
  };

  return (
    <SafeAreaView style={Globalstyle.safeAreaViewBackground}>
      <HeaderBar onPress={() => navigation.goBack()} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* no Packling List */}
        <View style={styles.noPCBorder}>
          <Text
            style={[Globalstyle.text12400, {color: Globalstyle.blackColor}]}>
            No. {data.PackListDocNo}
          </Text>
          <TouchableOpacity
            onPress={() =>
              copyToClipboard(data.PackListDocNo, 'Nomor Packing')
            }>
            <Icon
              name={'content-copy'}
              size={wp(5)}
              color={Globalstyle.blackColor}
            />
          </TouchableOpacity>
        </View>

        {/* detail Packing List */}
        <View
          style={{
            marginHorizontal: wp(6),
          }}>
          {/* dibuat oleh dan tanggal */}
          <View style={styles.infoDetail}>
            <ViewData
              title="Dibuat Oleh"
              value={data.CreationUserName}
              flex={2}
            />
            <ViewData title="Tanggal Packing" value={formattedDate} />
          </View>

          {/* metode dan expedisi */}
          <View style={styles.infoDetail}>
            <ViewData
              title="Metode Pengiriman"
              value={data.DeliveryMethodDesc}
              flex={2}
            />
            {data.DeliveryMethod === 'DLV' && (
              <ViewData title="Ekspedisi" value={data.DeliveryExpeditionName} />
            )}
          </View>
          {/* nomer resi */}
          {data.DeliverystatusDesc === 'Delivered' &&
          data.DeliveryMethod === 'DLV' ? (
            <View style={{marginTop: wp(4)}}>
              <TouchableOpacity
                style={{flexDirection: 'row'}}
                onPress={() => copyToClipboard(data.ResiNo, 'Nomer Resi')}>
                <ViewData
                  title="No. Resi"
                  value={data.ResiNo === '0' ? '-' : data.ResiNo}
                  flex={0.25}
                />
                {data.ResiNo === '0' ? null : (
                  <Icon
                    name={'content-copy'}
                    size={wp(5)}
                    color={Globalstyle.blackColor}
                  />
                )}
              </TouchableOpacity>
            </View>
          ) : null}
          {/* nama kontak dan nomor kontak */}
          <View style={styles.infoDetail}>
            <ViewData
              title="Nama Kontak"
              value={`${data.DlvrCp} - ${data.CustomerName}`}
              flex={2}
            />
            <TouchableOpacity
              onPress={() => copyToClipboard(data.DlvrPhoneNo, 'Nomor Kontak')}>
              <View style={{flexDirection: 'row', width: wp(29)}}>
                <ViewData title="Nomor Kontak" value={data.DlvrPhoneNo} />
                <Icon
                  name={'content-copy'}
                  size={wp(5)}
                  color={Globalstyle.blackColor}
                />
              </View>
            </TouchableOpacity>
          </View>
          {/* tanggal pengiriman */}
          <View style={styles.infoDetail}>
            <ViewData title="Tanggal Pengiriman" value={formatDateDlvr} />
          </View>
          {/* alamat pengiriman */}
          <View style={styles.infoDetail}>
            <ViewData
              title="Alamat Pengiriman"
              value={data.DlvrAddr}
              flex={1}
            />
          </View>

          <View style={styles.infoDetail}>
            <ViewData
              title="Alamat Pengirim"
              value={data.DeliverySenderAddress}
              flex={1}
            />
          </View>

          <View style={styles.infoDetail}>
            <ViewData
              title={'Berat'}
              value={`${
                data.DeliveryWeight === '0.00' || data.DeliveryWeight === '0'
                  ? '-'
                  : data.DeliveryWeight + ' Kg'
              }`}
              flex={2}
            />
            <ViewData
              title={'Terakhir Diubah oleh'}
              value={`${data.ChangeUserName}`}
            />
          </View>
          <View style={styles.infoDetail}>
            <ViewData
              title={'Keterangan'}
              value={data.Remark ? data.Remark : '-'}
              flex={2}
            />
            <ViewData title={'Terakhir Diubah'} value={formattedDateTime} />
          </View>
        </View>

        {/* item Packing */}
        {loading ? (
          <SkeletonLoaderItemPacking />
        ) : (
          <ItemPacking combinedResult={combinedResult} />
        )}

        {/* Riwayat */}
        <Riwayat
          data={data}
          onPressNavigation={() =>
            navigation.navigate('DetailRiwayat', {data, dataItems})
          }
          loading={loading}
        />

        <Gap height={wp(25)} />
      </ScrollView>
      <View style={styles.botAction}>
        <BottomActionPC
          textAction={'Qr Code'}
          disabled={loading}
          onPress={() =>
            navigation.navigate('PrintLabelDokumenPC', {
              data,
              dataItems,
            })
          }
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  noPCBorder: {
    borderWidth: wp(0.25),
    borderColor: Globalstyle.lightGreyColor,
    borderRadius: wp(2),
    marginTop: wp(4),
    marginHorizontal: wp(4),
    padding: wp(2),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  infoDetail: {
    flexDirection: 'row',
    marginTop: wp(4),
  },
  botAction: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: hp(9),
    backgroundColor: Globalstyle.whiteColor,
    paddingHorizontal: wp(4),
    paddingVertical: hp(1.5),
    elevation: 5,
  },
});
