import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Icon from 'react-native-vector-icons/Octicons';

import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

import Gap from '../Gap';
import Globalstyle from '../../style/globalstyle';

export default function ModalFilter({
  visible,
  onPressVisible,
  onSelectFilter,
  noSalesOrder,
  noPickinglist,
  pickListDate,
  resetTrigger,
}) {
  const defaultSortField = noPickinglist ? 'PickingListDocNo' : 'PackListDocNo';

  const [sortOption, setSortOption] = useState('A-Z');
  const [sortField, setSortField] = useState(defaultSortField);

  useEffect(() => {
    setSortOption('A-Z');
    setSortField(defaultSortField);
  }, [resetTrigger]);

  return (
    <Modal
      transparent
      visible={visible}
      onRequestClose={onPressVisible}
      animationType="slide">
      <Pressable style={styles.modalBackdrop} onPress={onPressVisible} />
      <View style={{flex: 1}} />
      <View style={styles.modalContainer}>
        <View style={styles.modalHeader}>
          <Text style={styles.modalTitle}>Filter</Text>
          {noPickinglist === false ? (
            <TouchableOpacity
              onPress={() => {
                setSortOption('A-Z');
                setSortField('PackListDocNo');
              }}>
              <Text style={styles.resetText}>Reset Filter</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              onPress={() => {
                setSortOption('A-Z');
                setSortField('PickingListDocNo');
              }}>
              <Text style={styles.resetText}>Reset Filter</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Sort Option */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Urutkan data</Text>
          <View style={styles.radioGroup}>
            <TouchableOpacity
              onPress={() => setSortOption('A-Z')}
              style={
                sortOption === 'A-Z' ? styles.sortBtnSelected : styles.sortBtn
              }>
              <View style={{transform: [{rotate: '90deg'}]}}>
                <Icon
                  name="arrow-switch"
                  size={hp(3)}
                  color={
                    sortOption === 'A-Z'
                      ? Globalstyle.redColor
                      : Globalstyle.greyColor
                  }
                />
              </View>
              <Gap width={hp(1)} />
              <Text
                style={
                  sortOption === 'A-Z' ? styles.textBtnSelected : styles.textBtn
                }>
                Ascending Sort
              </Text>
            </TouchableOpacity>

            <Gap width={hp(1.2)} />

            <TouchableOpacity
              onPress={() => setSortOption('Z-A')}
              style={
                sortOption === 'Z-A' ? styles.sortBtnSelected : styles.sortBtn
              }>
              <View style={{transform: [{rotate: '90deg'}]}}>
                <Icon
                  name="arrow-switch"
                  size={24}
                  color={
                    sortOption === 'Z-A'
                      ? Globalstyle.redColor
                      : Globalstyle.greyColor
                  }
                />
              </View>
              <Gap width={hp(1)} />
              <Text
                style={
                  sortOption === 'Z-A' ? styles.textBtnSelected : styles.textBtn
                }>
                Descending Sort
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* list ascending dan descending Nama Nomor Tanggal*/}
        <View style={{marginHorizontal: wp(4), marginBottom: hp(2)}}>
          {noPickinglist === false && (
            <TouchableOpacity
              onPress={() => setSortField('PackListDocNo')}
              style={{marginVertical: hp(1)}}>
              <View style={styles.viewTextSort}>
                <Text style={styles.textSort}>Nomor Packing</Text>
                <View
                  style={
                    sortField === 'PackListDocNo'
                      ? styles.radioBtnSelected
                      : styles.radioBtn
                  }>
                  {sortField === 'PackListDocNo' && (
                    <View style={styles.radioBtnDotSelected} />
                  )}
                </View>
              </View>
            </TouchableOpacity>
          )}

          {noPickinglist === true && (
            <TouchableOpacity
              onPress={() => setSortField('PickingListDocNo')}
              style={{marginVertical: hp(1)}}>
              <View style={styles.viewTextSort}>
                <Text style={styles.textSort}>Nomor Picking</Text>
                <View
                  style={
                    sortField === 'PickingListDocNo'
                      ? styles.radioBtnSelected
                      : styles.radioBtn
                  }>
                  {sortField === 'PickingListDocNo' && (
                    <View style={styles.radioBtnDotSelected} />
                  )}
                </View>
              </View>
            </TouchableOpacity>
          )}
          {noSalesOrder && (
            <TouchableOpacity
              onPress={() => setSortField('SoDocNo')}
              style={{marginVertical: hp(1)}}>
              <View style={styles.viewTextSort}>
                <Text style={styles.textSort}>Nomor Sales Order</Text>
                <View
                  style={
                    sortField === 'SoDocNo'
                      ? styles.radioBtnSelected
                      : styles.radioBtn
                  }>
                  {sortField === 'SoDocNo' && (
                    <View style={styles.radioBtnDotSelected} />
                  )}
                </View>
              </View>
            </TouchableOpacity>
          )}
          <TouchableOpacity
            onPress={() => setSortField('CustomerName')}
            style={{marginVertical: hp(1)}}>
            <View style={styles.viewTextSort}>
              <Text style={styles.textSort}>Nama Customer</Text>
              <View
                style={
                  sortField === 'CustomerName'
                    ? styles.radioBtnSelected
                    : styles.radioBtn
                }>
                {sortField === 'CustomerName' && (
                  <View style={styles.radioBtnDotSelected} />
                )}
              </View>
            </View>
          </TouchableOpacity>
          {pickListDate === true ? (
            <TouchableOpacity
              onPress={() => setSortField('PickingListDate')}
              style={{marginVertical: hp(1)}}>
              <View style={styles.viewTextSort}>
                <Text style={styles.textSort}>Tanggal Picking</Text>
                <View
                  style={
                    sortField === 'PickingListDate'
                      ? styles.radioBtnSelected
                      : styles.radioBtn
                  }>
                  {sortField === 'PickingListDate' && (
                    <View style={styles.radioBtnDotSelected} />
                  )}
                </View>
              </View>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              onPress={() => setSortField('PackListDate')}
              style={{marginVertical: hp(1)}}>
              <View style={styles.viewTextSort}>
                <Text style={styles.textSort}>Tanggal Packing</Text>
                <View
                  style={
                    sortField === 'PackListDate'
                      ? styles.radioBtnSelected
                      : styles.radioBtn
                  }>
                  {sortField === 'PackListDate' && (
                    <View style={styles.radioBtnDotSelected} />
                  )}
                </View>
              </View>
            </TouchableOpacity>
          )}
        </View>

        {/* Add Filter Button */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => {
              onSelectFilter(sortOption, sortField); // Kirim opsi filter ke komponen induk
              onPressVisible(); // Tutup modal
            }}>
            <Text style={styles.addButtonText}>Add Filter</Text>
          </TouchableOpacity>
        </View>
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
    fontSize: hp(2),
    fontFamily: 'Roboto',
  },
  textBtn: {
    color: Globalstyle.greyColor,
    fontSize: hp(1.5),
    fontFamily: 'Roboto',
    fontWeight: '400',
  },
  textBtnSelected: {
    color: Globalstyle.redColor,
    fontSize: hp(1.6),
    fontFamily: 'Roboto',
    fontWeight: '400',
  },
  sortBtn: {
    paddingHorizontal: wp(7),
    paddingVertical: hp(1.5),
    borderWidth: 1,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  sortBtnSelected: {
    paddingHorizontal: wp(7),
    paddingVertical: hp(1.5),
    borderWidth: 1,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: Globalstyle.redColor,
    flex: 1,
  },
  dateContainer: {marginHorizontal: 16},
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
    paddingBottom: hp(3),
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
  sectionContainer: {
    marginHorizontal: wp(4),
    marginVertical: hp(1),
  },
  sectionTitle: {
    fontSize: hp(1.8),
    fontFamily: 'Roboto',
    fontWeight: '400',
    color: 'black',
  },
  radioGroup: {
    marginVertical: hp(1.2),
    flexDirection: 'row',
  },
  buttonContainer: {
    // marginVertical: hp(1),
    marginHorizontal: wp(4),
    alignItems: 'center',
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
