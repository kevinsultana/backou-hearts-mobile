// DataKonsolidasiItem.js
import React, {useState} from 'react';
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import Globalstyle from '../../style/globalstyle';
import Gap from '../Gap';

export default function DataKonsolidasiItem({
  data,
  onEditGroup,
  onDeleteGroup,
  onDeleteItem,
}) {
  const [showMenu, setShowMenu] = useState(null);
  const [selectedGroupIndex, setSelectedGroupIndex] = useState(null);

  const handleShowMenu = index => {
    setSelectedGroupIndex(index);
    setShowMenu(index);
  };

  const handleCloseMenu = () => {
    setShowMenu(null);
  };

  const handleEdit = () => {
    if (onEditGroup && selectedGroupIndex !== null) {
      onEditGroup(selectedGroupIndex);
    }
    handleCloseMenu();
  };

  const handleDelete = () => {
    if (onDeleteGroup && selectedGroupIndex !== null) {
      onDeleteGroup(selectedGroupIndex);
    }
    handleCloseMenu();
  };

  // Agregasi data di dalam setiap grup (array) berdasarkan ItemCode dan ItemName
  const renderGroup = ({item, index}) => {
    // "item" adalah satu grup packing (array of objek)
    const aggregated = item.reduce((acc, curr) => {
      const key = `${curr.ItemCode}-${curr.ItemName}`;
      if (!acc[key]) {
        acc[key] = {
          ...curr,
          Qty: Number(curr.Qty),
        };
      } else {
        acc[key].Qty += Number(curr.Qty);
      }
      return acc;
    }, {});
    const aggregatedItems = Object.values(aggregated);
    const totalQty = aggregatedItems.reduce(
      (sum, item) => sum + Number(item.Qty),
      0,
    );
    const isLocked = aggregatedItems.every(item => item.locked);

    return (
      <View key={index} style={styles.groupContainer}>
        <View style={styles.groupHeader}>
          <View>
            <Text style={styles.groupTitle}>Packing {index + 1}</Text>
            <Text style={styles.groupDesc}>
              Total {aggregatedItems.length} Item {totalQty} Qty
            </Text>
          </View>
          {!isLocked && (
            <TouchableOpacity onPress={() => handleShowMenu(index)}>
              <Icon name="dots-vertical" color="black" size={wp(6)} />
            </TouchableOpacity>
          )}
        </View>
        {showMenu === index && !isLocked && (
          <>
            <Pressable style={styles.menuBackdrop} onPress={handleCloseMenu} />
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
          </>
        )}
        <View>
          {aggregatedItems.map((aggItem, aggIndex) => (
            <View key={aggIndex} style={styles.itemContainer}>
              <View style={{flex: 1}}>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                  }}>
                  <Text style={styles.itemCode}>{aggItem.ItemCode}</Text>
                  {!isLocked && (
                    <TouchableOpacity
                      onPress={() => onDeleteItem(index, aggIndex)}>
                      <Text
                        style={{
                          color: Globalstyle.redColor,
                          fontSize: wp(3.5),
                        }}>
                        Delete
                      </Text>
                    </TouchableOpacity>
                  )}
                </View>
                <Text style={styles.textDesc}>{aggItem.ItemName}</Text>
                <Text style={styles.textDesc}>{aggItem.Qty} Qty</Text>
              </View>
            </View>
          ))}
        </View>
      </View>
    );
  };

  const ListEmptyComponent = () => (
    <View style={styles.emptyContainer}>
      <Image
        source={require('../../assets/empty.png')}
        style={styles.emptyImage}
      />
      <Text style={styles.emptyText}>Data Belum Tersedia,</Text>
      <Text style={styles.emptyText}>
        Silakan Buat Konsolidasi Item Packing Terlebih Dahulu
      </Text>
    </View>
  );

  return (
    <View>
      <FlatList
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        data={data}
        renderItem={renderGroup}
        keyExtractor={(item, index) => `group-${index}`}
        ListEmptyComponent={ListEmptyComponent}
        ListFooterComponent={() => <Gap height={wp(20)} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  groupContainer: {
    marginVertical: wp(2),
    borderWidth: wp(0.25),
    borderRadius: wp(2.5),
    borderColor: Globalstyle.borderColor,
    marginHorizontal: wp(2),
  },
  groupHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: wp(0.25),
    borderColor: Globalstyle.borderColor,
    padding: wp(3),
    backgroundColor: Globalstyle.lightWhiteColor,
    borderEndStartRadius: wp(2.5),
    borderTopStartRadius: wp(2.5),
  },
  groupTitle: {
    fontSize: wp(3.5),
    fontWeight: '700',
    color: 'black',
  },
  groupDesc: {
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
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    zIndex: 0,
  },
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: wp(3),
    borderTopWidth: wp(0.25),
    borderColor: Globalstyle.borderColor,
    marginHorizontal: wp(3),
  },
  itemCode: {
    fontSize: wp(3.5),
    fontWeight: '700',
    color: 'black',
  },
  textDesc: {
    fontSize: wp(3),
    fontWeight: '400',
    fontFamily: 'Roboto',
    color: Globalstyle.blackColor,
    marginTop: wp(2),
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    height: hp(66),
  },
  emptyImage: {
    width: wp(50),
    height: hp(20),
    resizeMode: 'cover',
  },
  emptyText: {
    fontSize: hp(1.6),
    fontFamily: 'Roboto',
    textAlign: 'center',
    color: Globalstyle.blackColor,
  },
});
