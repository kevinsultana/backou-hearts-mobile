import {SafeAreaView, ScrollView, StyleSheet, Text, View} from 'react-native';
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
import ModalKonfirmasiPengiriman from '../../../components/ModalKonfirmasiPengiriman/ModalKonfirmasiPengiriman';
import SkeletonLoaderItemPacking from '../../../components/SkeletonLoader/SkeletonLoaderItemPacking';
import EncryptedStorage from 'react-native-encrypted-storage';
import BaseApi from '../../../API/BaseApi';
import ItemPacking from '../../../components/ItemPacking/ItemPacking';

export default function UbahDokumentPacking({navigation, route}) {
  const {data} = route.params;
  const PackListSysNo = data.PackListSysNo;

  const [dataItems, setDataItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);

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

  const [expedisi, setExpedisi] = useState([]);
  const getExpedisi = async () => {
    try {
      const userToken = await EncryptedStorage.getItem('token');
      const token = JSON.parse(userToken);
      const response = await BaseApi.post(
        '/expedition-master',
        {},
        {headers: {Authorization: `Bearer ${token.accessToken}`}},
      );
      const fetchedData = response.data.GetExpeditionMasterResult;
      setExpedisi(fetchedData);
    } catch (error) {
      if (isAxiosError(error)) {
        console.log(error.response.data);
      }
    }
  };

  useEffect(() => {
    getPackingListRegister();
    getExpedisi();
  }, []);

  const combineData = data => {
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

  const formattedDateTime = formatTanggal(data.PackListDate);

  return (
    <SafeAreaView style={Globalstyle.safeAreaViewBackground}>
      <HeaderBar onPress={() => navigation.goBack()} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* no Packling List */}
        <View style={styles.noPCBorder}>
          <Text style={[styles.textBlack, Globalstyle.text12400]}>
            No. {data.PackListDocNo}
          </Text>
        </View>

        {/* detail Packing List */}
        <View style={styles.viewContainer}>
          {/* dibuat oleh dan tanggal */}
          <View style={styles.viewData}>
            <ViewData
              title="Dibuat Oleh"
              value={data.CreationUserName}
              flex={2}
            />
            <ViewData title="Tanggal Packing" value={formattedDate} />
          </View>

          {/* metode dan expedisi */}
          <View style={styles.viewData}>
            <ViewData
              title="Metode Pengiriman"
              value={data.DeliveryMethodDesc}
              flex={2}
            />
            {data.DeliveryMethod === 'DLV' && (
              <ViewData title="Ekspedisi" value={data.DeliveryExpeditionName} />
            )}
          </View>
          {/* nama kontak dan nomor kontak */}
          <View style={styles.viewData}>
            <ViewData
              title="Nama Kontak"
              value={`${data.DlvrCp} - ${data.CustomerName}`}
              flex={2}
            />
            <ViewData title="Nomor Kontak" value={data.DlvrPhoneNo} />
          </View>
          {/* tanggal pengiriman */}
          <View style={styles.viewData}>
            <ViewData title="Tanggal Pengiriman" value={formatDateDlvr} />
          </View>
          {/* alamat pengiriman */}
          <View style={styles.viewData}>
            <ViewData
              title="Alamat Pengiriman"
              value={data.DlvrAddr}
              flex={1}
            />
          </View>

          <View style={styles.viewData}>
            <ViewData
              title="Alamat Pengirim"
              value={data.DeliverySenderAddress}
              flex={1}
            />
          </View>

          <View style={styles.viewData}>
            <ViewData
              title={'Berat'}
              value={`${
                data.DeliveryWeight === '0.00' || data.DeliveryWeight === '0'
                  ? '-'
                  : data.DeliveryWeight + 'Kg'
              }`}
              flex={2}
            />
            <ViewData
              title={'Terakhir Diubah oleh'}
              value={data.ChangeUserName}
            />
          </View>
          <View style={styles.viewData}>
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

        <Gap height={wp(25)} />
      </ScrollView>
      {loading ? null : (
        <View style={styles.botAction}>
          <BottomActionPC
            backBtn={true}
            backBtnTitle={'QR Code'}
            onPressBackBtn={() =>
              navigation.navigate('PrintLabelDokumenPC', {data, dataItems})
            }
            textAction={
              data.DeliveryMethod === 'DLV' ? 'Delivery' : 'Self Pick-Up'
            }
            onPress={() => setModal(true)}
          />
        </View>
      )}

      {/* modal Konfirmasi pengiriman */}
      <ModalKonfirmasiPengiriman
        data={data}
        visible={modal}
        onRequestClose={() => setModal(false)}
        todaysDate={formattedTodaysDate}
        navigatePackScreen={() => navigation.popTo('PackingList')}
        expedisi={expedisi}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  viewData: {
    flexDirection: 'row',
    marginTop: wp(4),
  },
  viewContainer: {
    marginHorizontal: wp(6),
  },
  textBlack: {
    color: Globalstyle.blackColor,
  },
  noPCBorder: {
    borderWidth: wp(0.25),
    borderColor: Globalstyle.lightGreyColor,
    borderRadius: wp(2),
    marginTop: wp(4),
    marginHorizontal: wp(4),
    padding: wp(2),
  },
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
});
