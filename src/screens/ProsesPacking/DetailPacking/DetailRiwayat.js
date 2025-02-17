import {
  Image,
  Modal,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import HeaderBar from '../../../components/HeaderBar/HeaderBar';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import Gap from '../../../components/Gap';
import BottomActionPC from '../../../components/BottomActionPC/BottomActionPC';
import {parseString} from 'react-native-xml2js';

export default function DetailRiwayat({navigation, route}) {
  const {data, dataItems} = route.params;

  // console.log(JSON.stringify(data, null, 2));

  const base64Image = dataItems[0].DeliveryAttachment;
  // console.log('base64Image', base64Image);

  // const [imageBase64, setImageBase64] = useState('');

  // console.log('imageBase64', imageBase64);

  // useEffect(() => {
  //   parseString(base64Image, (err, result) => {
  //     if (err) {
  //       console.error('Error parsing XML:', err);
  //       return;
  //     }

  //     // Mengakses FILE_DATA dari hasil parsing
  //     const base64String = result?.atPackList0_Attachment?.$?.FILE_DATA;
  //     if (base64String) {
  //       setImageBase64(base64String);
  //     } else {
  //       // console.error('Base64 data not found');
  //     }
  //   });
  // }, []);

  // console.log(base64Image);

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

  const formatDate = dateString => {
    const date = new Date(dateString);

    // Format hari dan tanggal
    const dayFormatter = new Intl.DateTimeFormat('id-ID', {weekday: 'long'});
    const dateFormatter = new Intl.DateTimeFormat('id-ID', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });

    // Ambil jam, menit, dan detik dari tanggal asli
    const time = date.toTimeString().split(' ')[0];

    return `${dayFormatter.format(date)}, ${dateFormatter.format(
      date,
    )} ${time}`;
  };

  const tanngalDiterima = formatDate(data.ChangeDatetime);

  const createDate = formatTanggal(data.CreationDatetime);
  const changeDate = formatTanggal(data.ChangeDatetime);

  const [modalVisible, setModalVisible] = useState(true);
  const [modalGambar, setModalGambar] = useState(false);
  return (
    <SafeAreaView style={{backgroundColor: 'white', flex: 1}}>
      <HeaderBar onPress={() => navigation.goBack()} title="Detail Riwayat" />
      <View style={{marginHorizontal: wp(4), marginVertical: wp(6)}}>
        <Text style={styles.text14700}>Riwayat</Text>
        <View>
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
                      height: wp(16.5),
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
                  {data.DeliveryMethod === 'SPU' ? (
                    <Text style={styles.textItemForm}>
                      Paket telah di ambil
                    </Text>
                  ) : (
                    <Text style={styles.textItemForm}>
                      Paket telah di kirim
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
                  <TouchableOpacity onPress={() => setModalVisible(true)}>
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
                {createDate} {'  '}
                {data.ChangeUserName}
              </Text>
            </View>
          </View>
        </View>
      </View>
      {/* modal detail barang */}
      <Modal visible={modalVisible} animationType="fade" transparent>
        <Pressable style={styles.modalBackdrop} />
        <View style={{flex: 1, justifyContent: 'center'}}>
          <View style={styles.modalContainer}>
            <Text style={styles.text16700}>Detail Barang</Text>
            <Gap height={wp(6)} />
            {dataItems[0].DeliveryAttachment === '' ? (
              <Pressable onPress={() => setModalGambar(true)}>
                <Image
                  style={{width: wp(25), height: wp(25), resizeMode: 'contain'}}
                  source={require('../../../assets/datatidaktersedia.png')}
                />
              </Pressable>
            ) : (
              <Pressable onPress={() => setModalGambar(true)}>
                <Image
                  style={{width: wp(30), height: wp(30), resizeMode: 'cover'}}
                  source={{
                    uri: `data:image/png;base64,${base64Image}`,
                  }}
                />
              </Pressable>
            )}
            <Gap height={wp(4)} />
            {data.DeliveryMethod === 'SPU' ? (
              <Text style={[styles.text14400, {marginLeft: wp(2)}]}>
                Diambil oleh {dataItems[0].DlvrCp.toUpperCase()} Pada Hari{' '}
                {tanngalDiterima}
              </Text>
            ) : (
              <Text style={[styles.text14400, {marginLeft: wp(2)}]}>
                Dikirim Pada Hari {tanngalDiterima} oleh{' '}
                {dataItems[0].ChangeUserName.toUpperCase()}
              </Text>
            )}
            {/* <Text style={[styles.text14400, {marginLeft: wp(2)}]}>
              {data.DeliveryMethod === 'SPU' ? 'Diambil' : 'Dikirim'} Pada Hari{' '}
              {tanngalDiterima} oleh {dataItems[0].DlvrCp.toUpperCase()}
            </Text> */}
            <Gap height={wp(6)} />
            <View style={{marginRight: wp(4)}}>
              <BottomActionPC
                textAction={'Tutup'}
                onPress={() => {
                  setModalVisible(false);
                  navigation.goBack();
                }}
              />
            </View>
          </View>
        </View>
      </Modal>

      {/* modal Gambar */}
      <Modal
        visible={modalGambar}
        animationType="fade"
        onRequestClose={() => setModalGambar(false)}
        transparent>
        <Pressable
          style={styles.modalBackdrop}
          onPress={() => setModalGambar(false)}
        />
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
          {dataItems[0].DeliveryAttachment === '' ? (
            <Pressable onPress={() => setModalGambar(false)}>
              <Image
                style={{
                  width: wp(90),
                  height: wp(90),
                  resizeMode: 'contain',
                  borderRadius: wp(3),
                }}
                source={require('../../../assets/datatidaktersedia.png')}
              />
            </Pressable>
          ) : (
            <Pressable onPress={() => setModalGambar(false)}>
              <Image
                style={{
                  width: wp(90),
                  height: wp(90),
                  resizeMode: 'contain',
                  borderRadius: wp(3),
                }}
                source={{
                  uri: `data:image/jpeg;base64,${base64Image}`,
                }}
              />
            </Pressable>
          )}
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  modalContainer: {
    backgroundColor: 'white',
    padding: wp(4),
    borderRadius: wp(2),
    marginHorizontal: wp(6),
  },
  modalBackdrop: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0,0,0,0.5)',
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
  text14700: {
    fontSize: wp(3.5),
    fontWeight: '700',
    fontFamily: 'Roboto',
    color: 'black',
  },
  text16700: {
    fontSize: wp(4),
    fontWeight: '700',
    fontFamily: 'Roboto',
    color: 'black',
  },
  text14400: {
    fontSize: wp(3.5),
    fontWeight: '400',
    fontFamily: 'Roboto',
    color: 'black',
  },
});
