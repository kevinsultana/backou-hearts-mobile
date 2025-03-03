import {
  Image,
  Modal,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, {useState} from 'react';
import HeaderBar from '../../../components/HeaderBar/HeaderBar';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import Gap from '../../../components/Gap';
import BottomActionPC from '../../../components/BottomActionPC/BottomActionPC';
import Globalstyle from '../../../style/globalstyle';
import Riwayat from '../../../components/Riwayat/Riwayat';

export default function DetailRiwayat({navigation, route}) {
  const {data, dataItems} = route.params;

  const [modalVisible, setModalVisible] = useState(true);
  const [modalGambar, setModalGambar] = useState(false);

  const base64Image = dataItems[0].DeliveryAttachment;

  const formatDate = dateString => {
    const date = new Date(dateString);

    const dayFormatter = new Intl.DateTimeFormat('id-ID', {weekday: 'long'});
    const dateFormatter = new Intl.DateTimeFormat('id-ID', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });

    const time = date.toTimeString().split(' ')[0];

    return `${dayFormatter.format(date)}, ${dateFormatter.format(
      date,
    )} ${time}`;
  };

  const tanngalDiterima = formatDate(data.ChangeDatetime);

  return (
    <SafeAreaView style={Globalstyle.safeAreaViewBackground}>
      <HeaderBar onPress={() => navigation.goBack()} title="Detail Riwayat" />
      <Riwayat data={data} />

      {/* modal detail barang */}
      <Modal visible={modalVisible} animationType="fade" transparent>
        <Pressable style={styles.modalBackdrop} />
        <View style={styles.container}>
          <View style={styles.modalContainer}>
            <Text style={[Globalstyle.text16700, styles.textBlack]}>
              Detail Barang
            </Text>
            <Gap height={wp(6)} />
            {dataItems[0].DeliveryAttachment === '' ? (
              <Pressable onPress={() => setModalGambar(true)}>
                <Image
                  style={styles.image}
                  source={require('../../../assets/datatidaktersedia.png')}
                />
              </Pressable>
            ) : (
              <Pressable onPress={() => setModalGambar(true)}>
                <Image
                  style={styles.image}
                  source={{
                    uri: `data:image/png;base64,${base64Image}`,
                  }}
                />
              </Pressable>
            )}
            <Gap height={wp(4)} />
            {data.DeliveryMethod === 'SPU' ? (
              <Text style={[Globalstyle.text14400, styles.textDesc]}>
                Diambil oleh {dataItems[0].DlvrCp.toUpperCase()} Pada Hari{' '}
                {tanngalDiterima}
              </Text>
            ) : (
              <Text style={[Globalstyle.text14400, styles.textDesc]}>
                Dikirim Pada Hari {tanngalDiterima} oleh{' '}
                {dataItems[0].ChangeUserName.toUpperCase()}
              </Text>
            )}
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
        <View style={styles.viewImagePopUp}>
          {dataItems[0].DeliveryAttachment === '' ? (
            <Pressable onPress={() => setModalGambar(false)}>
              <Image
                style={styles.imagePopUp}
                source={require('../../../assets/datatidaktersedia.png')}
              />
            </Pressable>
          ) : (
            <Pressable onPress={() => setModalGambar(false)}>
              <Image
                style={styles.imagePopUp}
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
  imagePopUp: {
    width: wp(90),
    height: wp(90),
    resizeMode: 'contain',
    borderRadius: wp(3),
  },
  viewImagePopUp: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: wp(30),
    height: wp(30),
    resizeMode: 'cover',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
  },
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
  textBlack: {
    color: Globalstyle.blackColor,
  },
  textDesc: {
    marginLeft: wp(2),
    color: Globalstyle.blackColor,
  },
});
