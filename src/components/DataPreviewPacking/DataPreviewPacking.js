import {
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useContext, useState} from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Globalstyle from '../../style/globalstyle';
import IconAnt from 'react-native-vector-icons/AntDesign';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {GlobalContext} from '../../context/GlobalContext';
import ModalEditData from '../ModalEditData/ModalEditData';

export default function DataPreviewPacking({
  processPackingData,
  pickingSummaryData,
  dataPacking,
  handleDataEdit,
}) {
  // console.log(
  //   'datapreviewpacking flatlist',
  //   JSON.stringify(processPackingData, null, 2),
  // );

  // console.log('datapreviewpacking', JSON.stringify(dataPacking, null, 2));

  const {userProfile} = useContext(GlobalContext);

  const [data, setData] = useState(Object.values(processPackingData));

  // console.log('newdata', JSON.stringify(data, null, 2));

  const [expandedItems, setExpandedItems] = useState(
    Array(data.length).fill(true),
  );

  const toggleExpand = index => {
    setExpandedItems(prevState => {
      const updatedState = [...prevState];
      updatedState[index] = !updatedState[index]; // Toggle item tertentu
      return updatedState;
    });
  };

  const [modalEdit, setModalEdit] = useState(false);
  const [editingIndex, setEditingIndex] = useState(null);

  const renderItem = ({item, index}) => {
    const date = new Date(item.TanggalPengiriman);
    const options = {year: 'numeric', month: 'long', day: 'numeric'};
    const formattedDate = date.toLocaleDateString('id-ID', options);

    const {TransactionName, CustomerName} = pickingSummaryData[0] || {};

    const isExpanded = expandedItems[index];

    return (
      <View
        style={{
          borderWidth: wp(0.25),
          borderRadius: wp(3),
          marginBottom: wp(5),
          borderColor: Globalstyle.borderColor,
        }}>
        {/* Header Packing */}
        <Pressable onPress={() => toggleExpand(index)}>
          <View
            style={{
              padding: wp(3),
              backgroundColor: Globalstyle.lightWhiteColor,
              borderTopLeftRadius: wp(3),
              borderTopRightRadius: wp(3),
            }}>
            <View
              style={{flexDirection: 'row', justifyContent: 'space-between'}}>
              <Text style={styles.textPacking}>Packing {index + 1}</Text>
              <TouchableOpacity onPress={() => toggleExpand(index)}>
                <Icon
                  name={isExpanded ? 'chevron-up' : 'chevron-down'}
                  size={wp(6)}
                  color={Globalstyle.redColor}
                />
              </TouchableOpacity>
            </View>
            <Text style={[styles.textItemForm, {marginTop: wp(3)}]}>
              {TransactionName} - {CustomerName}
            </Text>
          </View>
          {isExpanded && (
            <View
              style={{
                borderBottomWidth: wp(0.25),
                borderColor: Globalstyle.borderColor,
              }}
            />
          )}
        </Pressable>

        {/* List Item */}
        {isExpanded && (
          <View style={{padding: wp(3)}}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginBottom: wp(4),
              }}>
              <Text style={styles.textListItems}>List Item</Text>
              {/* <IconAnt name="edit" size={wp(5)} color={Globalstyle.redColor} /> */}
            </View>
            <View style={{padding: wp(2)}}>
              {item.ItemPacked.map((subItem, subIndex) => (
                <View key={subIndex} style={{marginBottom: wp(4)}}>
                  <Text style={styles.textListItems}>{subItem.ItemCode}</Text>
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      marginTop: wp(3),
                    }}>
                    <Text style={styles.textItemForm}>{subItem.ItemName}</Text>
                    <Text style={styles.textItemForm}>{subItem.Qty} Qty</Text>
                  </View>
                </View>
              ))}
            </View>
            <View
              style={{
                marginTop: wp(4),
                borderBottomWidth: wp(0.25),
                borderColor: Globalstyle.borderColor,
              }}></View>

            {/* Informasi Data */}
            <View
              style={{
                marginTop: wp(6),
                flexDirection: 'row',
                marginBottom: wp(4),
                justifyContent: 'space-between',
              }}>
              <Text style={styles.textListItems}>Informasi Data</Text>
              <TouchableOpacity onPress={() => setEditingIndex(index)}>
                <IconAnt
                  name="edit"
                  size={wp(5)}
                  color={Globalstyle.redColor}
                />
              </TouchableOpacity>
            </View>
            <View>
              <View style={{flexDirection: 'row'}}>
                <View style={{flex: 2}}>
                  <Text style={styles.textItemForm}>Dibuat Oleh</Text>
                  <View style={{marginTop: wp(2)}} />
                  <Text style={styles.textListItems}>
                    {userProfile[0].ChangeUserName}
                  </Text>
                </View>
                <View style={{flex: 1.2}}>
                  <Text style={styles.textItemForm}>Tanggal Packing</Text>
                  <View style={{marginTop: wp(2)}} />
                  <Text style={styles.textListItems}>{formattedDate}</Text>
                </View>
              </View>
              <View style={{flexDirection: 'row', marginTop: wp(4)}}>
                <View style={{flex: 2}}>
                  <Text style={styles.textItemForm}>Metode Pengiriman</Text>
                  <View style={{marginTop: wp(2)}} />
                  <Text style={styles.textListItems}>
                    {item.MetodePengiriman}
                  </Text>
                </View>
                {item.MetodePengiriman === 'Delivery' && (
                  <View style={{flex: 1.2}}>
                    <Text style={styles.textItemForm}>Metode Expedisi</Text>
                    <View style={{marginTop: wp(2)}} />
                    <Text style={styles.textListItems}>{item.Expedisi}</Text>
                  </View>
                )}
              </View>
              <View style={{flexDirection: 'row', marginTop: 16}}>
                <View style={{flex: 2}}>
                  <Text style={styles.textItemForm}>Nama Kontak</Text>
                  <View style={{marginTop: wp(2)}} />
                  <Text style={styles.textListItems}>{item.NamaKontak}</Text>
                </View>
                <View style={{flex: 1.2}}>
                  <Text style={styles.textItemForm}>Nomor Kontak</Text>
                  <View style={{marginTop: wp(2)}} />
                  <Text style={styles.textListItems}>{item.NomorKontak}</Text>
                </View>
              </View>
              <View style={{marginTop: wp(4)}}>
                <View style={{flex: 2}}>
                  <Text style={styles.textItemForm}>Tanggal Pengiriman</Text>
                  <View style={{marginTop: wp(2)}} />
                  <Text style={styles.textListItems}>{formattedDate}</Text>
                </View>
              </View>
              <View style={{marginTop: wp(4)}}>
                <View style={{flex: 2}}>
                  <Text style={styles.textItemForm}>Alamat Pengiriman</Text>
                  <View style={{marginTop: wp(2)}} />
                  <Text style={styles.textListItems}>
                    {item.AlamatPengiriman}
                  </Text>
                </View>
              </View>
              <View style={{marginTop: wp(4), flexDirection: 'row'}}>
                <View style={{flex: 2}}>
                  <Text style={styles.textItemForm}>Berat</Text>
                  <View style={{marginTop: wp(2)}} />
                  <Text style={styles.textListItems}>{item.Berat} kg</Text>
                </View>
                {item.MetodePengiriman === 'Delivery' && (
                  <View style={{flex: 1.5}}>
                    <Text style={styles.textItemForm}>Estimasi Tiba</Text>
                    <View style={{marginTop: wp(2)}} />
                    <Text style={styles.textListItems}>{item.ETA} Hari</Text>
                  </View>
                )}
              </View>
              <View style={{marginTop: wp(4)}}>
                <View style={{flex: 2}}>
                  <Text style={styles.textItemForm}>Keterangan</Text>
                  <View style={{marginTop: wp(2)}} />
                  <Text style={styles.textListItems}>{item.Keterangan}</Text>
                </View>
              </View>
            </View>
          </View>
        )}
      </View>
    );
  };

  return (
    <>
      <FlatList
        data={data}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        // keyExtractor={item => item.id.toString()}
        ListEmptyComponent={() => <Text>Data Kosong</Text>}
      />
      {editingIndex !== null && (
        <ModalEditData
          visible={editingIndex !== null}
          onRequestClose={() => setEditingIndex(null)}
          data={data[editingIndex]}
          onSave={updatedData => {
            const updatedDataList = [...data];
            updatedDataList[editingIndex] = updatedData;
            setData(updatedDataList);
            // handleDataEdit(updatedData);
            // setEditingIndex(null);
          }}
        />
      )}
    </>
  );
}

const styles = StyleSheet.create({
  textListItems: {
    fontSize: wp(3),
    fontWeight: '700',
    fontFamily: 'Roboto',
    color: 'black',
  },
  textItemForm: {
    fontSize: wp(3),
    fontWeight: '400',
    color: 'black',
    fontFamily: 'Roboto',
  },
  textPacking: {
    fontSize: wp(3.5),
    fontWeight: '700',
    fontFamily: 'Roboto',
    color: 'black',
  },
});
