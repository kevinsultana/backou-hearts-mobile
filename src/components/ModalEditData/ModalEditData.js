import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
  Button,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import FormInputPacking from '../FormInputPacking/FormInputPacking';
import Globalstyle from '../../style/globalstyle';
import {Dropdown} from 'react-native-element-dropdown';
import APIURL from '../../API/APIURL';
import APIHeaders from '../../API/APIHeaders';
import Gap from '../Gap';

export default function ModalEditData({visible, onRequestClose, data, onSave}) {
  const [localData, setLocalData] = useState(data); // State untuk menyimpan data sementara
  const [expedisi, setExpedisi] = useState([]);

  console.log(JSON.stringify(localData, null, 2));

  useEffect(() => {
    setLocalData(data); // Reset local data saat data berubah
    getExpedisi();
  }, [data]);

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
      setExpedisi(fetchedData);
    } catch (error) {
      console.log(error);
    }
  };

  const metodePengiriman = [
    {label: 'Delivery', value: 'Delivery'},
    {label: 'Pickup', value: 'Self Pick Up'},
  ];

  const handleInputChange = (key, value) => {
    setLocalData(prevState => ({...prevState, [key]: value}));
  };

  const handleMetodePengirimanChange = value => {
    // Reset data jika metode pengiriman adalah Pickup
    if (value === 'Self Pick Up') {
      setLocalData(prevState => ({
        ...prevState,
        Expedisi: '',
        ExpedisiCode: '',
        ETA: '',
      }));
    }
    handleInputChange('MetodePengiriman', value);
  };

  const handleSave = () => {
    const isSelfPickUp = localData.MetodePengiriman === 'Self Pick Up';
    const isDelivery = localData.MetodePengiriman === 'Delivery';

    // Validasi untuk Self Pick Up
    if (isSelfPickUp) {
      if (
        !localData.NamaKontak.trim() ||
        !localData.NomorKontak.trim() ||
        !localData.AlamatPengiriman.trim()
      ) {
        alert(
          'Nama Kontak, Nomor Kontak, dan Alamat Pengiriman tidak boleh kosong untuk metode Self Pick Up.',
        );
        return;
      }
    }

    // Validasi untuk Delivery
    if (isDelivery) {
      if (
        !localData.Expedisi.trim() ||
        !localData.NamaKontak.trim() ||
        !localData.NomorKontak.trim() ||
        !localData.AlamatPengiriman.trim() ||
        !localData.ETA.trim()
      ) {
        alert(
          'Ekspedisi, Nama Kontak, Nomor Kontak, Alamat Pengiriman, dan Estimasi Tiba tidak boleh kosong untuk metode Delivery.',
        );
        return;
      }
    }

    // Jika lolos validasi, simpan data
    onSave(localData);
    onRequestClose(); // Tutup modal setelah data disimpan
  };

  return (
    <Modal visible={visible} transparent onRequestClose={onRequestClose}>
      <Pressable style={styles.overlay} onPress={onRequestClose} />
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <View style={styles.header}>
            <Text style={styles.text14700}>Edit Informasi Data</Text>
            <Icon
              name="close"
              size={wp(6)}
              color="black"
              onPress={onRequestClose}
            />
          </View>
          <ScrollView
            style={{maxHeight: wp(85)}}
            showsVerticalScrollIndicator={false}>
            <View>
              <Text style={styles.text12400}>Metode Pengiriman</Text>
              <Dropdown
                style={styles.dropdown}
                itemTextStyle={styles.text12400}
                selectedTextStyle={styles.text12400}
                placeholderStyle={styles.text12400}
                placeholder="Pilih Pengiriman"
                data={metodePengiriman}
                labelField="label"
                valueField="value"
                value={localData.MetodePengiriman}
                onChange={item => handleMetodePengirimanChange(item.value)}
              />

              {localData.MetodePengiriman !== 'Self Pick Up' && (
                <>
                  <Text style={styles.text12400}>Ekspedisi</Text>
                  <Dropdown
                    style={styles.dropdown}
                    itemTextStyle={styles.text12400}
                    selectedTextStyle={styles.text12400}
                    placeholderStyle={styles.text12400}
                    placeholder="Pilih Expedisi"
                    data={expedisi.map(item => ({
                      label: item.ExpeditionName,
                      value: item.ExpeditionCode,
                    }))}
                    labelField="label"
                    valueField="value"
                    value={localData.ExpedisiCode}
                    onChange={item => {
                      handleInputChange('Expedisi', item.label);
                      handleInputChange('ExpedisiCode', item.value);
                    }}
                  />
                </>
              )}

              <FormInputPacking
                title="Nama Kontak"
                value={localData.NamaKontak}
                onChangeText={value => handleInputChange('NamaKontak', value)}
                required={false}
              />
              <Gap height={wp(2)} />
              <FormInputPacking
                title="Nomor Kontak"
                value={localData.NomorKontak}
                onChangeText={value => handleInputChange('NomorKontak', value)}
                required={false}
              />
              <Gap height={wp(2)} />

              <FormInputPacking
                title="Alamat Pengiriman"
                value={localData.AlamatPengiriman}
                onChangeText={value =>
                  handleInputChange('AlamatPengiriman', value)
                }
                required={false}
              />
              <Gap height={wp(2)} />

              <FormInputPacking
                title="Berat (Kg)"
                value={localData.Berat}
                onChangeText={value => handleInputChange('Berat', value)}
                required={false}
              />

              {localData.MetodePengiriman !== 'Self Pick Up' && (
                <>
                  <Gap height={wp(2)} />
                  <FormInputPacking
                    title="Estimasi Tiba (Hari)"
                    value={localData.ETA}
                    onChangeText={value => handleInputChange('ETA', value)}
                    required={false}
                  />
                </>
              )}

              <Gap height={wp(2)} />

              <FormInputPacking
                title="Keterangan"
                value={localData.Keterangan}
                onChangeText={value => handleInputChange('Keterangan', value)}
                required={false}
              />
              <Gap height={wp(2)} />
            </View>
          </ScrollView>
          <TouchableOpacity
            style={{borderTopWidth: wp(0.25)}}
            onPress={handleSave}>
            <View style={styles.button}>
              <Text style={styles.textSimpan}>Simpan</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  textSimpan: {
    fontSize: wp(3.5),
    fontWeight: '700',
    color: Globalstyle.whiteColor,
    fontFamily: 'Roboto',
  },
  button: {
    backgroundColor: Globalstyle.redColor,
    paddingVertical: wp(3),
    borderRadius: wp(2),
    alignItems: 'center',
    marginTop: wp(4),
  },
  overlay: {
    position: 'absolute',
    backgroundColor: 'rgba(0,0,0,0.5)',
    width: '100%',
    height: '100%',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  modalContent: {
    backgroundColor: 'white',
    padding: wp(5),
    borderRadius: wp(2.5),
    marginHorizontal: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderBottomWidth: wp(0.25),
    borderBottomColor: Globalstyle.greyColor,
  },
  text12400: {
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
  dropdown: {
    backgroundColor: Globalstyle.lightWhiteColor,
    paddingVertical: wp(2.5),
    width: wp(40),
    borderRadius: wp(2),
    marginBottom: wp(4),
  },
});
