import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Globalstyle from '../../style/globalstyle';
import IconAnt from 'react-native-vector-icons/AntDesign';

export default function DataPreviewPacking({data}) {
  // console.log(JSON.stringify(data, null, 2));

  const [collapse, setCollapse] = useState(false);

  const renderItem = ({item, index}) => {
    const date = new Date(item.TanggalPengiriman);
    const options = {year: 'numeric', month: 'long', day: 'numeric'};
    const formattedDate = date.toLocaleDateString('id-ID', options);

    return (
      <View style={{borderWidth: 1, borderRadius: 12, marginBottom: 20}}>
        {/* Header Packing */}
        <Pressable onPress={() => setCollapse(!collapse)}>
          <View style={{padding: 12}}>
            <View
              style={{flexDirection: 'row', justifyContent: 'space-between'}}>
              <Text style={styles.textPacking}>Packing {index + 1}</Text>
              <TouchableOpacity onPress={() => setCollapse(!collapse)}>
                <Icon
                  name={collapse ? 'chevron-up' : 'chevron-down'}
                  size={24}
                  color={Globalstyle.redColor}
                />
              </TouchableOpacity>
            </View>
            <Text style={[styles.textItemForm, {marginTop: 12}]}>
              {item.TransactionName} - {item.CustomerName}
            </Text>
          </View>
          {collapse && (
            <View style={{borderBottomWidth: 1, borderColor: '#EFEFEF'}} />
          )}
        </Pressable>

        {/* List Item */}
        {collapse && (
          <View style={{padding: 12}}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginBottom: 16,
              }}>
              <Text style={styles.textListItems}>List Item</Text>
              <IconAnt name="edit" size={20} color={Globalstyle.redColor} />
            </View>
            <View style={{padding: 8}}>
              <Text style={styles.textListItems}>{item.PickingListSysNo}</Text>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  marginTop: 12,
                }}>
                <Text style={styles.textItemForm}>{item.OrderTypeDesc}</Text>
                <Text style={styles.textItemForm}>{item.updatedQty} Qty</Text>
              </View>
            </View>
            <View
              style={{
                marginTop: 16,
                borderBottomWidth: 1,
                borderColor: '#EFEFEF',
              }}>
              <Text
                style={{
                  textAlign: 'center',
                  color: Globalstyle.redColor,
                  fontSize: 12,
                  fontWeight: '400',
                  fontFamily: 'Roboto',
                  marginBottom: 16,
                }}>
                Lihat Lainnya
              </Text>
            </View>

            {/* Informasi Data */}
            <View
              style={{
                marginTop: 24,
                flexDirection: 'row',
                marginBottom: 16,
                justifyContent: 'space-between',
              }}>
              <Text style={styles.textListItems}>Informasi Data</Text>
              <IconAnt name="edit" size={20} color={Globalstyle.redColor} />
            </View>
            <View>
              <View style={{flexDirection: 'row'}}>
                <View style={{flex: 2}}>
                  <Text style={styles.textItemForm}>Dibuat Oleh</Text>
                  <View style={{marginTop: 8}} />
                  <Text style={styles.textListItems}>"item.NamaCreated"</Text>
                </View>
                <View style={{flex: 1.2}}>
                  <Text style={styles.textItemForm}>Tanggal Packing</Text>
                  <View style={{marginTop: 8}} />
                  <Text style={styles.textListItems}>{formattedDate}</Text>
                </View>
              </View>
              <View style={{flexDirection: 'row', marginTop: 16}}>
                <View style={{flex: 2}}>
                  <Text style={styles.textItemForm}>Metode Pengiriman</Text>
                  <View style={{marginTop: 8}} />
                  <Text style={styles.textListItems}>
                    {item.MetodePengiriman}
                  </Text>
                </View>
                <View style={{flex: 1.2}}>
                  <Text style={styles.textItemForm}>Metode Expedisi</Text>
                  <View style={{marginTop: 8}} />
                  <Text style={styles.textListItems}>{item.Expedisi}</Text>
                </View>
              </View>
              <View style={{flexDirection: 'row', marginTop: 16}}>
                <View style={{flex: 2}}>
                  <Text style={styles.textItemForm}>Nama Kontak</Text>
                  <View style={{marginTop: 8}} />
                  <Text style={styles.textListItems}>{item.NamaKontak}</Text>
                </View>
                <View style={{flex: 1.2}}>
                  <Text style={styles.textItemForm}>Nomor Kontak</Text>
                  <View style={{marginTop: 8}} />
                  <Text style={styles.textListItems}>{item.NomorKontak}</Text>
                </View>
              </View>
              <View style={{marginTop: 16}}>
                <View style={{flex: 2}}>
                  <Text style={styles.textItemForm}>Tanggal Pengiriman</Text>
                  <View style={{marginTop: 8}} />
                  <Text style={styles.textListItems}>{formattedDate}</Text>
                </View>
              </View>
              <View style={{marginTop: 16}}>
                <View style={{flex: 2}}>
                  <Text style={styles.textItemForm}>Alamat Pengirim</Text>
                  <View style={{marginTop: 8}} />
                  <Text style={styles.textListItems}>
                    {item.AlamatPengirim}
                  </Text>
                </View>
              </View>
              <View style={{marginTop: 16}}>
                <View style={{flex: 2}}>
                  <Text style={styles.textItemForm}>Berat</Text>
                  <View style={{marginTop: 8}} />
                  <Text style={styles.textListItems}>{item.Berat} kg</Text>
                </View>
              </View>
              <View style={{marginTop: 16}}>
                <View style={{flex: 2}}>
                  <Text style={styles.textItemForm}>Keterangan</Text>
                  <View style={{marginTop: 8}} />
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
    <FlatList
      data={data}
      renderItem={renderItem}
      showsVerticalScrollIndicator={false}
      // keyExtractor={item => item.id.toString()}
      ListEmptyComponent={() => <Text>Data Kosong</Text>}
    />
  );
}

const styles = StyleSheet.create({
  textListItems: {
    fontSize: 12,
    fontWeight: '700',
    fontFamily: 'Roboto',
    color: 'black',
  },
  textItemForm: {
    fontSize: 12,
    fontWeight: '400',
    color: 'black',
    fontFamily: 'Roboto',
  },
  textPacking: {
    fontSize: 14,
    fontWeight: '700',
    fontFamily: 'Roboto',
    color: 'black',
  },
});
