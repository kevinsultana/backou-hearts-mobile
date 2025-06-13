import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Globalstyle from '../../../style/globalstyle';

export default function ModalFilterStatusGudangMC({
  visible,
  onPressAction,
  onPressVisible,
  dataGudang,
}) {
  const dataStatus = [
    {id: 1, name: 'Label Tercetak'},
    {id: 2, name: 'Label Belum Dicetak'},
    {id: 3, name: 'Label Diunduh'},
    {id: 4, name: 'Belum Ada Item'},
  ];
  const dataMC = [
    {id: 1, name: 'MC 0', value: '0', desc: 'NEW ITEM'},
    {id: 2, name: 'MC 1', value: '1', desc: 'FAST MOVING'},
    {id: 3, name: 'MC 2', value: '2', desc: 'MEDIUM MOVING'},
    {id: 4, name: 'MC 3', value: '3', desc: 'SLOW MOVING'},
    {id: 5, name: 'MC 4', value: '4', desc: 'INACTIVE MOVING'},
    {id: 6, name: 'MC 5', value: '5', desc: 'NON MOVING'},
    {id: 7, name: 'MC 6', value: '6', desc: 'NON MOVING Aging > 1 thn'},
    {id: 8, name: 'MC 7', value: '7', desc: 'NON MOVING Aging > 2 thn'},
    {id: 9, name: 'MC 8', value: '8', desc: 'NON MOVING Aging > 3 thn'},
    {id: 10, name: 'MC 9', value: '9', desc: 'NON MOVING Aging > 4 thn'},
    {id: 11, name: 'MC 10', value: '10', desc: 'NON MOVING Aging > 5 thn'},
    {id: 12, name: 'MC 11', value: '11', desc: 'NON MOVING Aging > 6 thn'},
    {id: 13, name: 'MC 12', value: '12', desc: 'NON MOVING Aging > 7 thn'},
  ];
  const [sortFieldGudang, setSortFieldGudang] = useState(`RP000`);
  const [sortFieldStatus, setSortFieldStatus] = useState([]);
  const [sortFieldMC, setSortFieldMC] = useState([]);

  const targetIndex = dataGudang.findIndex(item => item.WHCode === 'RP000');

  if (targetIndex !== -1) {
    // Ambil item tersebut
    const [targetItem] = dataGudang.splice(targetIndex, 1);

    // Masukkan item ke index 0
    dataGudang.unshift(targetItem);
  }

  // console.log(sortFieldStatus);

  const handleSelectStatus = item => {
    setSortFieldStatus(
      prev =>
        prev.includes(item)
          ? prev.filter(status => status !== item) // Jika sudah dipilih, hapus dari array
          : [...prev, item], // Jika belum dipilih, tambahkan ke array
    );
  };

  const handleSelectMC = item => {
    setSortFieldMC(prev =>
      prev.includes(item) ? prev.filter(mc => mc !== item) : [...prev, item],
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
                setSortFieldMC([]);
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
              {dataGudang?.map((item, index) => (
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

          {/* list Moving code */}
          <View style={{marginHorizontal: wp(4), marginBottom: hp(2)}}>
            <Text style={styles.modalTitle}>Moving Code</Text>

            <ScrollView style={{maxHeight: hp(60), marginTop: hp(1)}}>
              {dataMC?.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => handleSelectMC(item.value)}
                  style={{
                    paddingVertical: hp(1),
                    paddingHorizontal: wp(1),
                    borderWidth: sortFieldMC.includes(item.value)
                      ? wp(0.25)
                      : 0,
                    borderColor: Globalstyle.redColor,
                    borderRadius: wp(2),
                  }}>
                  <View style={styles.viewTextSort}>
                    <Text style={styles.textSort}>
                      {item.name} - {item.desc}
                    </Text>
                    <View
                      style={
                        sortFieldMC.includes(item.value)
                          ? styles.radioBtnSelected
                          : styles.radioBtn
                      }>
                      {sortFieldMC.includes(item.value) && (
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
            onPressAction(sortFieldGudang, sortFieldStatus, sortFieldMC);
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
    // paddingBottom: hp(3),
    maxHeight: hp(60),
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
    paddingVertical: hp(1.5),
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
