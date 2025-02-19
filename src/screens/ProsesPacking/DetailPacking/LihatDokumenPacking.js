import {
  ActivityIndicator,
  Alert,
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
import APIHeaders from '../../../API/APIHeaders';
import APIUserInfo from '../../../API/APIUserInfo';
import APIURL from '../../../API/APIURL';
import ViewData from '../../../components/ViewData/ViewData';
import Globalstyle from '../../../style/globalstyle';
import BottomActionPC from '../../../components/BottomActionPC/BottomActionPC';
import Gap from '../../../components/Gap';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Clipboard from '@react-native-clipboard/clipboard';
import ModalKonfirmasiPengiriman from '../../../components/ModalKonfirmasiPengiriman/ModalKonfirmasiPengiriman';
import SkeletonLoaderItemPacking from '../../../components/SkeletonLoader/SkeletonLoaderItemPacking';
import EncryptedStorage from 'react-native-encrypted-storage';
import BaseApi from '../../../API/BaseApi';
import Toast from 'react-native-toast-message';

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

  // console.log('combinedResult', JSON.stringify(combinedResult, null, 2));

  // console.log('data', JSON.stringify(data, null, 2));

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
  const todaysDate = new Date().toISOString().split('T')[0];
  const formattedTodaysDate = formatDate(todaysDate);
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
  // console.log('formattedDateTime', JSON.stringify(combinedResult, null, 2));
  const historyCreateDate = formatTanggal(data.CreationDatetime);
  const changeDate = formatTanggal(data.ChangeDatetime);

  // console.log(JSON.stringify(data, null, 2));

  const copyToClipboard = (text, title) => {
    Clipboard.setString(text);
    Toast.show({
      type: 'success',
      text1: `${title} berhasil disalin`,
    });
  };
  return (
    <SafeAreaView style={{backgroundColor: 'white', flex: 1}}>
      <HeaderBar onPress={() => navigation.goBack()} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* no Packling List */}
        <View
          style={{
            borderWidth: 1,
            borderColor: '#D9D9D9',
            borderRadius: 8,
            marginTop: wp(4),
            marginHorizontal: wp(4),
            padding: wp(2),
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
          <Text
            style={{
              fontSize: wp(3),
              color: 'black',
              fontWeight: '400',
            }}>
            No. {data.PackListDocNo}
          </Text>
          <TouchableOpacity
            onPress={() =>
              copyToClipboard(data.PackListDocNo, 'Nomor Packing')
            }>
            <Icon name={'content-copy'} size={wp(5)} color={'black'} />
          </TouchableOpacity>
        </View>

        {/* detail Packing List */}
        <View
          style={{
            marginHorizontal: wp(6),
          }}>
          {/* dibuat oleh dan tanggal */}
          <View style={{flexDirection: 'row', marginTop: wp(4)}}>
            <ViewData
              title="Dibuat Oleh"
              value={data.CreationUserName}
              flex={2}
            />
            <ViewData title="Tanggal Packing" value={formattedDate} />
          </View>

          {/* metode dan expedisi */}
          <View
            style={{
              flexDirection: 'row',
              marginTop: wp(4),
            }}>
            <ViewData
              title="Metode Pengiriman"
              value={data.DeliveryMethodDesc}
              flex={2}
            />
            {data.DeliveryMethod === 'DLV' && (
              <ViewData title="Ekspedisi" value={data.DeliveryExpedition} />
            )}
          </View>
          {/* nomer resi */}
          {
            data.DeliverystatusDesc === 'Delivered' ? (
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
                    <Icon name={'content-copy'} size={wp(5)} color={'black'} />
                  )}
                </TouchableOpacity>
              </View>
            ) : null
            // <View style={{marginTop: wp(4)}}>
            //   <TouchableOpacity
            //     style={{flexDirection: 'row'}}
            //     onPress={() => copyToClipboard(data.ResiNo)}>
            //     <ViewData title="No. Resi" value={data.ResiNo} flex={0.25} />
            //     <Icon name={'content-copy'} size={wp(5)} color={'black'} />
            //   </TouchableOpacity>
            // </View>
          }
          {/* nama kontak dan nomor kontak */}
          <View style={{flexDirection: 'row', marginTop: wp(4)}}>
            <ViewData
              title="Nama Kontak"
              value={`${data.DlvrCp} - ${data.CustomerName}`}
              flex={2}
            />
            <TouchableOpacity
              onPress={() => copyToClipboard(data.DlvrPhoneNo, 'Nomor Kontak')}>
              <View style={{flexDirection: 'row', width: wp(29)}}>
                <ViewData title="Nomor Kontak" value={data.DlvrPhoneNo} />
                <Icon name={'content-copy'} size={wp(5)} color={'black'} />
              </View>
            </TouchableOpacity>
          </View>
          {/* tanggal pengiriman */}
          <View style={{flexDirection: 'row', marginTop: wp(4)}}>
            <ViewData title="Tanggal Pengiriman" value={formatDateDlvr} />
          </View>
          {/* alamat pengiriman */}
          <View style={{flexDirection: 'row', marginTop: wp(4)}}>
            <ViewData
              title="Alamat Pengiriman"
              value={data.DlvrAddr}
              flex={1}
            />
          </View>

          <View style={{flexDirection: 'row', marginTop: wp(4)}}>
            <ViewData
              title="Alamat Pengirim"
              value={data.DeliverySenderAddress}
              flex={1}
            />
          </View>

          <View style={{flexDirection: 'row', marginTop: wp(4)}}>
            <ViewData
              title={'Berat'}
              value={`${
                data.DeliveryWeight === '0.00'
                  ? '-'
                  : data.DeliveryWeight + 'Kg'
              }`}
              flex={2}
            />
            <ViewData
              title={'Terakhir Diubah oleh'}
              value={`${data.ChangeUserName}`}
            />
          </View>
          <View style={{flexDirection: 'row', marginTop: wp(4)}}>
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
          <View style={{marginHorizontal: wp(6), marginTop: wp(6)}}>
            <Text style={styles.textTitle}>Item Packing</Text>
            {combinedResult[0]?.ItemData.map((item, index) => (
              <View
                key={index}
                style={{
                  paddingVertical: wp(3),
                  borderBottomWidth: wp(0.25),
                  borderBottomColor: Globalstyle.lightGreyColor,
                }}>
                <Text style={styles.textListItems}>{item.ItemCode}</Text>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                  }}>
                  <Text style={styles.textItemForm}>{item.ItemName}</Text>
                  <Text style={styles.textItemForm}>{item.QtyPack} Qty</Text>
                </View>
              </View>
            ))}
          </View>
        )}

        {/* Riwayat */}
        <View style={{marginHorizontal: wp(6), marginTop: wp(6)}}>
          <Text style={styles.textDescription}>Riwayat</Text>
          <View
            style={{
              flexDirection: 'row',
              marginTop: wp(4),
              // alignItems: 'center',
            }}>
            <View>
              <View
                style={{
                  width: wp(4),
                  height: wp(4),
                  borderRadius: wp(2),
                  backgroundColor: '#E8F91D',
                }}
              />
              {data.Deliverystatus === 'DLV' && (
                <>
                  <View
                    style={{
                      width: wp(0.5),
                      height: wp(14.2),
                      marginLeft: wp(1.8),
                      backgroundColor: '#E8F91D',
                    }}
                  />

                  <View
                    style={{
                      width: wp(4),
                      height: wp(4),
                      borderRadius: wp(2),
                      backgroundColor: '#E8F91D',
                    }}
                  />
                </>
              )}
            </View>
            <Gap width={wp(3)} />
            <View>
              {data.Deliverystatus === 'DLV' && (
                <>
                  {data.DeliveryMethod === 'DLV' ? (
                    <Text style={styles.textItemForm}>
                      Paket telah di kirim
                    </Text>
                  ) : (
                    <Text style={styles.textItemForm}>
                      Paket telah di ambil
                    </Text>
                  )}
                  <Gap height={wp(2)} />
                  {data.DeliveryMethod === 'DLV' ? (
                    <Text style={styles.textListItems}>
                      {changeDate}
                      {'  '}
                      {data.ChangeUserName}
                    </Text>
                  ) : (
                    <Text style={styles.textListItems}>
                      {changeDate}
                      {'  '}
                      {data.DlvrCp}
                    </Text>
                  )}
                  <Gap height={wp(2)} />
                  <TouchableOpacity
                    onPress={() =>
                      navigation.navigate('DetailRiwayat', {data, dataItems})
                    }
                    disabled={loading}>
                    <Text
                      style={[
                        styles.textItemForm,
                        {textDecorationLine: 'underline'},
                      ]}>
                      Lihat Detail
                    </Text>
                  </TouchableOpacity>
                  <Gap height={wp(4)} />
                </>
              )}
              <Text style={styles.textItemForm}>Paket telah di buat</Text>
              <Gap height={wp(2)} />
              <Text style={styles.textListItems}>
                {historyCreateDate} {'  '}
                {data.CreationUserName}
              </Text>
            </View>
          </View>
        </View>
        <Gap height={wp(20)} />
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
  botAction: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: hp(9),
    backgroundColor: 'white',
    paddingHorizontal: wp(4),
    paddingVertical: hp(1.5),
    elevation: 5,
  },
  textListItems: {
    fontSize: wp(3),
    fontWeight: '700',
    fontFamily: 'Roboto',
    color: 'black',
  },
  textItemForm: {
    fontSize: wp(3),
    fontWeight: '400',
    color: 'black',
    fontFamily: 'Roboto',
  },
  textTitle: {
    fontWeight: '400',
    fontSize: wp(3),
    color: 'black',
    fontFamily: 'Roboto',
  },
  textDescription: {
    fontWeight: '700',
    fontSize: wp(3),
    color: 'black',
    fontFamily: 'Roboto',
  },
});
