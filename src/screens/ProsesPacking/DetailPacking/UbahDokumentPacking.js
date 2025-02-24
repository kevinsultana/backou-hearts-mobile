import {
  ActivityIndicator,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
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
import ModalKonfirmasiPengiriman from '../../../components/ModalKonfirmasiPengiriman/ModalKonfirmasiPengiriman';
import SkeletonLoaderItemPacking from '../../../components/SkeletonLoader/SkeletonLoaderItemPacking';
import EncryptedStorage from 'react-native-encrypted-storage';
import BaseApi from '../../../API/BaseApi';

export default function UbahDokumentPacking({navigation, route}) {
  const {data} = route.params;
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

  const [expedisi, setExpedisi] = useState([]);
  const getExpedisi = async () => {
    try {
      const response = await APIURL.post(
        '/expeditionmaster/list',
        {
          CompanyCode: '102041000',
          ExpeditionCode: '',
          UserInfo: [
            {
              LoginID: '38834',
              Password: 'password1',
            },
          ],
        },
        {
          headers: APIHeaders.APIHeaders.expeditionMaster,
        },
      );
      const fetchedData = response.data.GetExpeditionMasterResult;
      // console.log(JSON.stringify(fetchedData, null, 2));
      setExpedisi(fetchedData);
    } catch (error) {
      if (isAxiosError(error)) {
        console.log(error.response.data);
      }
    }
  };

  // console.log(expedisi);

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

  // console.log('combinedResult', JSON.stringify(combinedResult, null, 2));

  // console.log('dataItems', JSON.stringify(dataItems, null, 2));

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
  // console.log('formattedDateTime', JSON.stringify(data, null, 2));
  const historyCreateDate = formatTanggal(data.CreationDatetime);
  const changeDate = formatTanggal(data.ChangeDatetime);

  const [modal, setModal] = useState(false);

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
          }}>
          <Text
            style={{
              fontSize: wp(3),
              color: 'black',
              fontWeight: '400',
            }}>
            No. {data.PackListDocNo}
          </Text>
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
              <ViewData title="Ekspedisi" value={data.DeliveryExpeditionName} />
            )}
          </View>
          {/* nama kontak dan nomor kontak */}
          <View style={{flexDirection: 'row', marginTop: wp(4)}}>
            <ViewData
              title="Nama Kontak"
              value={`${data.DlvrCp} - ${data.CustomerName}`}
              flex={2}
            />
            <ViewData title="Nomor Kontak" value={data.DlvrPhoneNo} />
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
            {combinedResult[0].ItemData.map((item, index) => (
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
