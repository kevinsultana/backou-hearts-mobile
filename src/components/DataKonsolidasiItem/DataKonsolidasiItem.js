import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import Globalstyle from '../../style/globalstyle';

export default function DataKonsolidasiItem(data) {
  const [showMenu, setShowMenu] = useState(null); // Menyimpan state menu per item
  const [selectedItem, setSelectedItem] = useState(null); // Menyimpan item yang dipilih

  const handleShowMenu = (item, index) => {
    setSelectedItem(item); // Menyimpan item yang dipilih
    setShowMenu(index); // Menampilkan menu berdasarkan index
  };

  const handleCloseMenu = () => {
    setShowMenu(null); // Menutup menu
  };

  const handleEdit = () => {
    console.log('Edit:', selectedItem); // Handle edit
    handleCloseMenu(); // Menutup menu setelah edit
  };

  const handleDelete = () => {
    console.log('Delete:', selectedItem); // Handle delete
    handleCloseMenu(); // Menutup menu setelah delete
  };
  const renderItem = ({item, index}) => {
    return (
      <View
        style={{
          marginVertical: wp(2),
          borderWidth: wp(0.25),
          borderRadius: wp(2.5),
        }}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottomWidth: wp(0.25),
            padding: wp(3),
          }}>
          <View>
            <Text
              style={{fontSize: wp(3.5), fontWeight: '700', color: 'black'}}>
              Packing {index + 1}
            </Text>
            <Text style={styles.textDesc}>
              Tesedia {item.TotalSupplyQty - item.updatedQty} Item
            </Text>
          </View>
          <TouchableOpacity onPress={() => handleShowMenu(item, index)}>
            <Icon name="dots-vertical" color="black" size={wp(6)} />
          </TouchableOpacity>
        </View>

        {/* Menampilkan menu pilihan edit dan delete jika showMenu sesuai */}
        {showMenu === index && (
          <View style={styles.menu}>
            <TouchableOpacity onPress={handleEdit} style={styles.menuItem}>
              <Text style={styles.menuText}>Edit</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={handleDelete} style={styles.menuItem}>
              <Text style={[styles.menuText, {color: Globalstyle.redColor}]}>
                Delete
              </Text>
            </TouchableOpacity>
            <Pressable style={styles.menuBackdrop} onPress={handleCloseMenu} />
          </View>
        )}

        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            padding: wp(3),
          }}>
          <View>
            <Text
              style={{fontSize: wp(3.5), fontWeight: '700', color: 'black'}}>
              {item.PickingListSysNo}
            </Text>
            <Text style={styles.textDesc}>{item.OrderTypeDesc}</Text>
            <Text style={styles.textDesc}>{item.updatedQty} Qty</Text>
          </View>
          <TouchableOpacity>
            <Text
              style={{
                fontSize: wp(3),
                fontWeight: '400',
                color: Globalstyle.redColor,
              }}>
              Delete
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };
  const ListEmptyComponent = () => {
    return (
      <View
        style={{
          alignItems: 'center',
          //   marginTop: 166,
          justifyContent: 'center',
          height: hp(66),
        }}>
        <Image
          source={require('../../assets/empty.png')}
          style={{
            width: wp(50),
            height: hp(20),
            resizeMode: 'cover',
          }}
        />
        <Text
          style={{
            fontSize: hp(1.6),
            fontFamily: 'Roboto',
            textAlign: 'center',
          }}>
          Data Belum Tersedia,
        </Text>
        <Text
          style={{
            fontSize: hp(1.6),
            fontFamily: 'Roboto',
            textAlign: 'center',
          }}>
          Silakan Buat Konsolidasi Item Packing Terlebih Dahulu
        </Text>
      </View>
    );
  };

  return (
    <FlatList
      data={data.data}
      renderItem={renderItem}
      ListEmptyComponent={ListEmptyComponent}
    />
  );
}

const styles = StyleSheet.create({
  textDesc: {
    fontSize: wp(3),
    fontWeight: '400',
    fontFamily: 'Roboto',
    color: Globalstyle.blackColor,
    marginTop: wp(2),
  },
  menu: {
    position: 'absolute',
    top: wp(7.5),
    right: wp(10),
    backgroundColor: 'white',
    borderRadius: wp(2),
    elevation: wp(1),
    shadowColor: 'black',
    shadowOpacity: 0.3,
    shadowRadius: wp(1),
    width: wp(22.5),
    zIndex: 999,
  },
  menuItem: {
    paddingVertical: wp(2),
    paddingHorizontal: wp(3),
    borderBottomWidth: wp(0.25),
    borderColor: Globalstyle.lightGreyColor,
  },
  menuText: {
    fontSize: wp(3.5),
    color: 'black',
  },
  menuBackdrop: {
    width: '100%',
    height: '100%',
  },
});
