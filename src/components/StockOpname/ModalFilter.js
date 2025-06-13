import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useContext, useState} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Globalstyle from '../../style/globalstyle';
import {GlobalContext} from '../../context/GlobalContext';

export default function ModalFilter({visible, onPressAction, onPressVisible}) {
  const {warehouseAuth} = useContext(GlobalContext);
  const datagudang = warehouseAuth.map(item => {
    return {
      WHCode: item.WHCode,
      WHCodeName: item.WHCodeName,
    };
  });

  const targetIndex = datagudang.findIndex(item => item.WHCode === 'RP000');

  if (targetIndex !== -1) {
    const [targetItem] = datagudang.splice(targetIndex, 1);

    datagudang.unshift(targetItem);
  }

  const dataStatus = [
    {id: '20', name: 'Selesai'},
    {id: '15', name: 'Dalam Proses'},
    {id: '02', name: 'Menunggu'},
  ];

  const [sortFieldGudang, setSortFieldGudang] = useState('RP000');
  const [sortFieldStatus, setSortFieldStatus] = useState([]);

  const handleSelectStatus = item => {
    setSortFieldStatus(
      prev =>
        prev.includes(item)
          ? prev.filter(status => status !== item) // Jika sudah dipilih, hapus dari array
          : [...prev, item], // Jika belum dipilih, tambahkan ke array
    );
  };

  return (
    <Modal
      transparent
      visible={visible}
      onRequestClose={onPressVisible}
      animationType="slide">
      <Pressable style={styles.modalBackdrop} onPress={onPressVisible} />
      <View style={{flex: 1}} />
      <ScrollView style={styles.modalContainer}>
        <View>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Status</Text>
            <TouchableOpacity
              onPress={() => {
                setSortFieldStatus([]);
                setSortFieldGudang('RP000');
              }}>
              <Text style={styles.resetText}>Reset Filter</Text>
            </TouchableOpacity>
          </View>

          {/* list status*/}
          <View style={{marginHorizontal: wp(4), marginBottom: hp(2)}}>
            {dataStatus?.map((item, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => handleSelectStatus(item.name)}
                style={{
                  paddingVertical: hp(1),
                  paddingHorizontal: wp(1),
                  borderWidth: sortFieldStatus.includes(item.name)
                    ? wp(0.25)
                    : 0,
                  borderColor: Globalstyle.redColor,
                  borderRadius: wp(2),
                }}>
                <View style={styles.viewTextSort}>
                  <Text style={styles.textSort}>{item.name}</Text>
                  <View
                    style={
                      sortFieldStatus.includes(item.name)
                        ? styles.radioBtnSelected
                        : styles.radioBtn
                    }>
                    {sortFieldStatus.includes(item.name) && (
                      <View style={styles.radioBtnDotSelected} />
                    )}
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>

          {/* list gudang*/}
          <View style={{marginHorizontal: wp(4), marginBottom: hp(2)}}>
            <Text style={styles.modalTitle}>Gudang</Text>

            <ScrollView style={{marginTop: hp(1)}}>
              {datagudang?.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => setSortFieldGudang(item.WHCode)}
                  style={{
                    paddingVertical: hp(1),
                    paddingHorizontal: wp(1),
                    borderWidth: sortFieldGudang === item.WHCode ? wp(0.25) : 0,
                    borderColor: Globalstyle.redColor,
                    borderRadius: wp(2),
                  }}>
                  <View style={styles.viewTextSort}>
                    <Text style={styles.textSort}>
                      {item.WHCode} - {item.WHCodeName}
                    </Text>
                    <View
                      style={
                        sortFieldGudang === item.WHCode
                          ? styles.radioBtnSelected
                          : styles.radioBtn
                      }>
                      {sortFieldGudang === item.WHCode && (
                        <View style={styles.radioBtnDotSelected} />
                      )}
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* Add Filter Button */}
        </View>
      </ScrollView>
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => {
            onPressAction(sortFieldGudang, sortFieldStatus);
            onPressVisible();
          }}>
          <Text style={styles.addButtonText}>Terapkan</Text>
        </TouchableOpacity>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  radioBtnDotSelected: {
    padding: wp(1),
    backgroundColor: Globalstyle.redColor,
    borderRadius: 10,
  },
  radioBtnSelected: {
    width: wp(4),
    height: wp(4),
    borderWidth: 1,
    borderRadius: 20,
    borderColor: Globalstyle.redColor,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioBtn: {
    width: wp(4),
    height: wp(4),
    borderWidth: 1,
    borderRadius: 20,
    borderColor: Globalstyle.greyColor,
    justifyContent: 'center',
    alignItems: 'center',
  },
  viewTextSort: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  textSort: {
    fontWeight: '400',
    color: 'black',
    fontSize: wp(3),
    fontFamily: 'Roboto',
    maxWidth: wp(85),
  },
  modalBackdrop: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    backgroundColor: '#00000066',
  },
  modalContainer: {
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: hp(50),
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: wp(4),
    alignItems: 'center',
    marginTop: hp(3),
    marginBottom: hp(1.5),
  },
  modalTitle: {
    fontWeight: '700',
    fontSize: hp(2.5),
    fontFamily: 'Roboto',
    color: 'black',
  },
  resetText: {
    color: Globalstyle.redColor,
    fontSize: hp(2),
    fontFamily: 'Roboto',
  },
  buttonContainer: {
    paddingVertical: hp(1),
    paddingHorizontal: wp(4),
    alignItems: 'center',
    backgroundColor: Globalstyle.whiteColor,
  },
  addButton: {
    backgroundColor: Globalstyle.redColor,
    paddingHorizontal: wp(35),
    paddingVertical: hp(1.6),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
  },
  addButtonText: {
    color: 'white',
    fontSize: hp(2),
    fontWeight: '700',
    fontFamily: 'Roboto',
  },
});
