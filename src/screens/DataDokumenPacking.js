import {SafeAreaView, StyleSheet, Text, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import HeaderBar from '../components/HeaderBar/HeaderBar';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import APIHeaders from '../API/APIHeaders';
import APIUserInfo from '../API/APIUserInfo';
import APIURL from '../API/APIURL';

export default function DataDokumenPacking({navigation, route}) {
  const {data} = route.params || [];
  //   console.log('data', JSON.stringify(data, null, 2));
  const packlistdocno = data.PackListDocNo;

  const [dataItems, setDataItems] = useState([]);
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
    } catch (error) {
      console.log(error);
      if (isAxiosError(error)) {
        console.log(error.response.data);
      }
    }
  };

  useEffect(() => {
    getPackingListRegister();
  }, []);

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
  return (
    <SafeAreaView>
      <HeaderBar onPress={() => navigation.goBack()} />
      <View
        style={{
          borderWidth: 1,
          borderColor: '#D9D9D9',
          borderRadius: 6,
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
      <View style={{marginHorizontal: wp(4), marginTop: wp(4)}}>
        <View style={{flexDirection: 'row'}}>
          <View style={{flex: 2}}>
            <Text style={styles.textItemForm}>Dibuat Oleh</Text>
            <View style={{marginTop: wp(2)}} />
            <Text style={styles.textListItems}>{data.DlvrCp}</Text>
          </View>
          <View style={{flex: 1.2}}>
            <Text style={styles.textItemForm}>Tanggal Packing</Text>
            <View style={{marginTop: wp(2)}} />
            <Text style={styles.textListItems}>{formattedDate}</Text>
          </View>
        </View>
        <View style={{flexDirection: 'row', marginTop: wp(4)}}>
          <View style={{flex: 2}}>
            <Text style={styles.textItemForm}>Metode Pengiriman</Text>
            <View style={{marginTop: wp(2)}} />
            <Text style={styles.textListItems}>{data.DeliveryMethod}</Text>
          </View>
          <View style={{flex: 1.2}}>
            <Text style={styles.textItemForm}>Expedisi</Text>
            <View style={{marginTop: wp(2)}} />
            <Text style={styles.textListItems}>{data.DeliveryExpedition}</Text>
          </View>
        </View>
        <View style={{flexDirection: 'row', marginTop: wp(4)}}>
          <View style={{flex: 2}}>
            <Text style={styles.textItemForm}>Nama Kontak</Text>
            <View style={{marginTop: wp(2)}} />
            <Text style={styles.textListItems}>{data.DlvrCp}</Text>
          </View>
          <View style={{flex: 1.2}}>
            <Text style={styles.textItemForm}>Nomor Kontak</Text>
            <View style={{marginTop: wp(2)}} />
            <Text style={styles.textListItems}>{data.DlvrPhoneNo}</Text>
          </View>
        </View>
        <View style={{flexDirection: 'row', marginTop: wp(4)}}>
          <View style={{flex: 2}}>
            <Text style={styles.textItemForm}>Tanggal Pengiriman</Text>
            <View style={{marginTop: wp(2)}} />
            <Text style={styles.textListItems}>{formattedDate}</Text>
          </View>
        </View>
        <View style={{flexDirection: 'row', marginTop: wp(4)}}>
          <View style={{flex: 2}}>
            <Text style={styles.textItemForm}>Alamat Pengiriman</Text>
            <View style={{marginTop: wp(2)}} />
            <Text style={styles.textListItems}>{data.DlvrAddr}</Text>
          </View>
        </View>

        <View style={{flexDirection: 'row', marginTop: wp(4)}}>
          <View style={{flex: 2}}>
            <Text style={styles.textItemForm}>Alamat Pengirim</Text>
            <View style={{marginTop: wp(2)}} />
            <Text style={styles.textListItems}>{data.CompAddress1}</Text>
            <Text style={styles.textListItems}>{data.CompAddress2}</Text>
            <Text style={styles.textListItems}>{data.CompAddress3}</Text>
          </View>
        </View>
        <View style={{flexDirection: 'row', marginTop: wp(4)}}>
          <View style={{flex: 2}}>
            <Text style={styles.textItemForm}>Berat</Text>
            <View style={{marginTop: wp(2)}} />
            <Text style={styles.textListItems}>"data.berat" kg</Text>
          </View>
        </View>
      </View>
      {/* <Text>DataDokumenPacking</Text> */}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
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
