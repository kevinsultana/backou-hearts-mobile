import {
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import Globalstyle from '../../style/globalstyle';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

export default function ModalKonsolidasi({
  visible,
  onPressVisible,
  data,
  konsolidasiData,
}) {
  const DataItems = data.data;

  const [modifiedData, setModifiedData] = useState(DataItems);

  const updateQty = (index, change) => {
    const newData = [...modifiedData];
    newData[index].updatedQty = Math.max(0, newData[index].updatedQty + change);
    setModifiedData(newData);
  };

  const handleSave = () => {
    konsolidasiData(modifiedData);
    onPressVisible(); // Tutup modal setelah data disimpan
  };

  const renderItem = ({item, index}) => {
    return (
      <View style={styles.card}>
        <View style={styles.content}>
          <Text style={styles.textHeader}>{item.PickingListSysNo}</Text>
          <View style={{flexDirection: 'row', marginBottom: 16}}>
            <View style={{flex: 1}}>
              <Text style={styles.textDesc}>{item.OrderTypeDesc}</Text>
              <Text style={styles.textDesc1}>
                A01 - 1 - AA2 - ({item.WhCode})
              </Text>
              <Text style={styles.textDesc}>
                {Math.floor(item.TotalPackingQty)} Qty
              </Text>
            </View>
            <View style={styles.viewQty}>
              <TouchableOpacity
                onPress={() => updateQty(index, -1)}
                style={{marginRight: 8}}>
                <Icon name="minus-circle-outline" size={16} color={'black'} />
              </TouchableOpacity>

              <Text style={styles.textDesc}>{item.updatedQty}</Text>
              <TouchableOpacity
                onPress={() => updateQty(index, 1)}
                style={{marginLeft: 8}}>
                <Icon name="plus-circle-outline" size={16} color={'black'} />
              </TouchableOpacity>
              <Text style={styles.textOF}>of</Text>
              <Text style={styles.textQTY}>
                {Math.floor(item.TotalPackingQty)}
              </Text>
            </View>
          </View>
        </View>
      </View>
    );
  };

  return (
    <Modal
      visible={visible}
      onRequestClose={onPressVisible}
      animationType="fade"
      transparent={true}>
      <Pressable style={styles.modalBackdrop} onPress={onPressVisible} />
      <View style={styles.modalContainer}>
        <View style={{borderBottomWidth: 1, borderColor: '#EFEFEF'}}>
          <View style={styles.viewHeader}>
            <Text style={styles.textModalHeader}>Packing 1</Text>
            <Text style={styles.textModalSubHeader}>
              Pilih item dan atur untuk Packing 1
            </Text>
          </View>
        </View>
        <View style={{flex: 1}}>
          <FlatList
            data={DataItems}
            renderItem={renderItem}
            ListEmptyComponent={<Text>Belum ada item</Text>}
          />
        </View>
        <View style={{marginHorizontal: 20, marginTop: 30, marginBottom: 20}}>
          <TouchableOpacity style={styles.btnContinue}>
            <Text style={styles.textContinue}>Simpan dan Lanjutkan</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={handleSave}
            style={[styles.btnContinue, {backgroundColor: 'white'}]}>
            <Text
              style={[
                styles.textContinue,
                {color: 'black', fontWeight: '400'},
              ]}>
              Simpan
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  textContinue: {
    color: 'white',
    fontSize: 12,
    fontWeight: '700',
    fontFamily: 'Roboto',
  },
  btnContinue: {
    backgroundColor: Globalstyle.redColor,
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  textModalSubHeader: {
    fontSize: 12,
    fontWeight: '400',
    fontFamily: 'Roboto',
    color: 'black',
  },
  textModalHeader: {
    fontSize: 16,
    fontWeight: '700',
    fontFamily: 'Roboto',
    color: Globalstyle.redColor,
    marginBottom: 12,
  },
  viewHeader: {
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 12,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'white',
    marginHorizontal: 35,
    marginVertical: 150,
    borderRadius: 12,
  },
  modalBackdrop: {
    height: '100%',
    width: '100%',
    position: 'absolute',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  textQTY: {
    fontWeight: '400',
    fontSize: 12,
    fontFamily: 'Roboto',
    color: '#B1B1B1',
  },
  textOF: {
    fontWeight: '400',
    fontSize: 12,
    fontFamily: 'Roboto',
    color: '#B1B1B1',
    marginLeft: 8,
    marginRight: 4,
  },
  viewQty: {
    alignSelf: 'flex-end',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textHeader: {
    fontSize: 14,
    fontWeight: '700',
    color: 'black',
    fontFamily: 'Roboto',
    marginBottom: 12,
  },
  content: {
    borderBottomWidth: 1,
    borderColor: '#EFEFEF',
  },
  card: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  textDesc1: {
    fontWeight: '400',
    fontSize: 12,
    fontFamily: 'Roboto',
    color: 'black',
    marginVertical: 8,
  },
  textDesc: {
    fontWeight: '400',
    fontSize: 12,
    fontFamily: 'Roboto',
    color: 'black',
  },
});
