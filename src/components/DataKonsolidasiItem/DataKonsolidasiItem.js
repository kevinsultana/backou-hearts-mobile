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
          marginVertical: 8,
          borderWidth: 1,
          borderRadius: 10,
        }}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottomWidth: 1,
            padding: 12,
          }}>
          <View>
            <Text style={{fontSize: 14, fontWeight: '700', color: 'black'}}>
              Packing {index + 1}
            </Text>
            <Text>Tesedia {item.TotalSupplyQty - item.updatedQty} Item</Text>
          </View>
          <TouchableOpacity onPress={() => handleShowMenu(item, index)}>
            <Icon name="dots-vertical" color="black" size={24} />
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
            padding: 12,
          }}>
          <View>
            <Text style={{fontSize: 14, fontWeight: '700', color: 'black'}}>
              {item.PickingListSysNo}
            </Text>
            <Text>{item.OrderTypeDesc}</Text>
            <Text>{item.updatedQty} Qty</Text>
          </View>
          <TouchableOpacity>
            <Text
              style={{
                fontSize: 12,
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
  menu: {
    position: 'absolute',
    top: 30,
    right: 40,
    backgroundColor: 'white',
    borderRadius: 8,
    elevation: 5,
    shadowColor: 'black',
    shadowOpacity: 0.2,
    shadowRadius: 5,
    width: 90,
    zIndex: 999,
  },
  menuItem: {
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderColor: '#ddd',
  },
  menuText: {
    fontSize: 16,
    color: 'black',
  },
  menuBackdrop: {
    width: '100%',
    height: '100%',
  },
});
