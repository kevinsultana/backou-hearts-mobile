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

  // console.log(JSON.stringify(data, null, 2));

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
    console.log('Delete:', JSON.stringify(selectedItem, null, 2)); // Handle delete
    handleCloseMenu(); // Menutup menu setelah delete
  };

  const deleteThis = (item, index) => {
    // data.filter(item => item);
    console.log(item, index);
  };
  const renderItem = ({item, index}) => {
    // console.log('item', JSON.stringify(item, null, 2));
    const totalPacked = item.reduce((total, item) => total + item.Qty, 0);
    return (
      <View
        style={{
          marginVertical: wp(2),
          borderWidth: wp(0.25),
          borderRadius: wp(2.5),
          borderColor: Globalstyle.borderColor,
        }}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottomWidth: wp(0.25),
            borderColor: Globalstyle.borderColor,
            padding: wp(3),
            backgroundColor: Globalstyle.lightWhiteColor,
            borderEndStartRadius: wp(2.5),
            borderTopStartRadius: wp(2.5),
          }}>
          <View>
            <Text
              style={{fontSize: wp(3.5), fontWeight: '700', color: 'black'}}>
              Packing {index + 1}
            </Text>
            <Text style={styles.textDesc}>Total {totalPacked} Item</Text>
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
          </View>
        )}
        {showMenu === index && (
          <Pressable style={styles.menuBackdrop} onPress={handleCloseMenu} />
        )}

        <View>
          {item.map((item, index) => (
            <View
              key={index}
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                paddingVertical: wp(3),
                borderTopWidth: index === 0 ? 0 : wp(0.25),
                borderColor: Globalstyle.borderColor,
                marginHorizontal: wp(3),
              }}>
              <View>
                <Text
                  style={{
                    fontSize: wp(3.5),
                    fontWeight: '700',
                    color: 'black',
                  }}>
                  {item.ItemCode}
                </Text>
                <Text style={styles.textDesc}>{item.ItemName}</Text>
                <Text style={styles.textDesc}>{item.Qty} Qty</Text>
              </View>
              <TouchableOpacity onPress={() => deleteThis(item, index)}>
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
          ))}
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
      showsVerticalScrollIndicator={false}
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
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
});
