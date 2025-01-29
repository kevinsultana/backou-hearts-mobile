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
import HeaderBar from '../components/HeaderBar/HeaderBar';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import APIHeaders from '../API/APIHeaders';
import APIUserInfo from '../API/APIUserInfo';
import APIURL from '../API/APIURL';
import ViewData from '../components/ViewData/ViewData';
import Globalstyle from '../style/globalstyle';
import BottomActionPC from '../components/BottomActionPC/BottomActionPC';
import Gap from '../components/Gap';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Clipboard from '@react-native-clipboard/clipboard';
import ModalKonfirmasiPengiriman from '../components/ModalKonfirmasiPengiriman/ModalKonfirmasiPengiriman';
import SkeletonLoaderItemPacking from '../components/SkeletonLoader/SkeletonLoaderItemPacking';

export default function LihatDokumenPacking({navigation, route}) {
  const {data} = route.params || [];
  // console.log('data', JSON.stringify(data, null, 2));
  const packlistdocno = data.PackListDocNo;

  const [dataItems, setDataItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const getPackingListRegister = async () => {
    // console.log('packlistdocno', packlistdocno);
    try {
      const response = await APIURL.post(
        'packinglist/list',
        {
          CompanyCode: '102041000',
          StartDate: '2024-12-01',
          EndDate: '2025-12-31',
          LastUpdateDate: '',
          PackListDocNo: `${packlistdocno}`,
          PackListSysNo: '',
          SoDocNo: '',
          SoSysNo: '',
          WhsGroup: '',
          WhsCode: '',
          ProfitCenter: '',
          Status: '',
          DealerRepCode: '01030',
          DeliveryStatus: '',
          // "ExternalApp":"Mobile-Pack",
          UserInfo: [APIUserInfo],
        },
        {
          headers: APIHeaders.APIHeaders.packinglist,
        },
      );
      const fetchedData = response.data.GetPackingListRegisterResult;
      //   console.log('packinglist', JSON.stringify(fetchedData, null, 2));
      setDataItems(fetchedData);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.log(error);
      if (isAxiosError(error)) {
        console.log(error.response.data);
      }
    }
  };

  useEffect(() => {
    getPackingListRegister();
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
        QtyPack: item.QtyPack,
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
  // console.log('formattedDateTime', JSON.stringify(combinedResult, null, 2));
  const historyCreateDate = formatTanggal(data.CreationDatetime);
  const changeDate = formatTanggal(data.ChangeDatetime);
  // console.log(JSON.stringify(data, null, 2));

  const copyToClipboard = text => {
    Clipboard.setString(text);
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
          <TouchableOpacity onPress={() => copyToClipboard(data.PackListDocNo)}>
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
              <ViewData title="Expedisi" value={data.DeliveryExpedition} />
            )}
          </View>
          {/* nama kontak dan nomor kontak */}
          <View style={{flexDirection: 'row', marginTop: wp(4)}}>
            <ViewData title="Nama Kontak" value={data.DlvrCp} flex={2} />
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
              flex={0.7}
            />
          </View>

          <View style={{flexDirection: 'row', marginTop: wp(4)}}>
            <ViewData
              title="Alamat Pengirim"
              value={data.DeliverySenderAddress}
              flex={0.7}
            />
          </View>

          <View style={{flexDirection: 'row', marginTop: wp(4)}}>
            <ViewData
              title={'Berat'}
              value={`${data.DeliveryWeight} Kg`}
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
                  <Text style={styles.textItemForm}>
                    {Math.floor(item.QtyPack)} Qty
                  </Text>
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
            <View
              style={{
                width: wp(4),
                height: wp(4),
                borderRadius: wp(2),
                backgroundColor: '#E8F91D',
              }}
            />
            <Gap width={wp(2)} />
            <View>
              <Text style={styles.textItemForm}>Paket telah di ambil</Text>
              <Gap height={wp(2)} />
              <Text style={styles.textListItems}>
                {changeDate}
                {'  '}
                {data.ChangeUserName}
              </Text>
              <Gap height={wp(2)} />
              <Text style={styles.textItemForm}>Lihat Detail</Text>
              <Gap height={wp(2)} />
              <Text style={styles.textItemForm}>Paket telah di buat</Text>
              <Gap height={wp(2)} />
              <Text style={styles.textListItems}>
                {historyCreateDate} {'  '}
                {data.CreationUserName}
              </Text>
            </View>
          </View>

          <View
            style={{
              position: 'absolute',
              bottom: 30,
              width: wp(0.5),
              height: wp(20),
              marginLeft: wp(2),
              backgroundColor: '#E8F91D',
            }}
          />
          <Gap height={wp(2)} />
          <View
            style={{
              position: 'absolute',
              bottom: 30,
              width: wp(4),
              height: wp(4),
              borderRadius: wp(2),
              backgroundColor: '#E8F91D',
            }}
          />
        </View>
        <Gap height={wp(20)} />
      </ScrollView>
      <View style={styles.botAction}>
        <BottomActionPC
          textAction={'Qr Code'}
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
