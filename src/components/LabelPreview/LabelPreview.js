import {FlatList, Image, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import Globalstyle from '../../style/globalstyle';
import Gap from '../Gap';
import QRCode from 'react-native-qrcode-svg';

export default function LabelPreview({data}) {
  const renderItem = ({item, index}) => {
    // const tanggal = new Date(item.TanggalPengiriman);
    // const options = {year: 'numeric', month: 'long', day: 'numeric'};
    // const formattedDate = tanggal.toLocaleDateString('id-ID', options);
    // console.log(formattedDate);
    return (
      <View
        style={{
          borderWidth: 1,
          borderRadius: 12,
          borderColor: Globalstyle.borderColor,
        }}>
        <View style={{padding: 12}}>
          <Text style={styles.textPacking}>Packing {index + 1}</Text>
          <View style={{marginTop: 12}} />
          <Text style={styles.textDetails}>
            {item.TransactionName} - {item.CustomerName}
          </Text>
        </View>
        <View
          style={{borderBottomWidth: 1, borderColor: Globalstyle.borderColor}}
        />
        <View style={{marginHorizontal: 14, backgroundColor: 'white'}}>
          <View
            style={{
              marginVertical: 16,
              borderWidth: 1,
              borderRadius: 4,
              borderColor: 'black',
            }}>
            {/* header dan Logo container */}
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                borderBottomWidth: 1,
              }}>
              {/* Header Name and Address */}
              <View
                style={{
                  borderRightWidth: 1,
                  marginLeft: 12,
                  flex: 2,
                }}>
                <Text
                  style={{
                    marginRight: 8,
                    marginTop: 12,
                    fontSize: 12,
                    fontWeight: '700',
                    fontFamily: 'Roboto',
                    color: 'black',
                  }}>
                  {item.CustomerName} "item.wharehouseName"
                </Text>
                <Text
                  style={{
                    marginRight: 8,
                    marginTop: 4,
                    marginBottom: 12,
                    fontSize: 11,
                    fontWeight: '400',
                    fontFamily: 'Roboto',
                    color: 'black',
                  }}>
                  {item.CustomerCode} "item.wharehouseAddress" Lorem ipsum dolor
                  sit amet, consectetur adipiscing elit, sed do eiusmod tempor
                </Text>
              </View>

              {/* Logo Label Hino */}
              <View style={{flex: 1}}>
                <Image
                  source={require('../../assets/LogoLabelHino.png')}
                  style={{
                    width: 88,
                    height: 16,
                    resizeMode: 'cover',
                  }}
                />
              </View>
            </View>

            {/* alamat and Qrcode Container */}
            <View style={{marginTop: 8, borderBottomWidth: 1}}>
              {/* alamat */}
              <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <View style={{flex: 2, marginLeft: 12}}>
                  <Text
                    style={{
                      fontSize: 10,
                      fontWeight: '400',
                      color: 'black',
                      fontFamily: 'Roboto',
                    }}>
                    Kepada Yth.
                  </Text>
                  <Gap marginTop={8} />
                  <Text
                    style={{
                      fontSize: 12,
                      fontWeight: '700',
                      color: 'black',
                      fontFamily: 'Roboto',
                    }}>
                    {item.CompanyName} "item.companyName"
                  </Text>
                  <Gap marginTop={8} />
                  <Text
                    style={{
                      fontSize: 11,
                      fontWeight: '400',
                      color: 'black',
                      fontFamily: 'Roboto',
                    }}>
                    {item.CompanyCode} "item.CompanyAddress" lorem ipsum dolor
                    sit amet, consectetur adipiscing elit, sed do eiusmod tempor
                  </Text>
                </View>
                <View style={{flex: 1, alignItems: 'center'}}>
                  <Text
                    style={{
                      fontSize: 10,
                      fontWeight: '400',
                      color: 'black',
                      fontFamily: 'Roboto',
                    }}>
                    {item.PackingListDocNo}
                  </Text>
                  <View style={{marginVertical: 4}}>
                    <QRCode
                      value={item.PackingListDocNo}
                      size={50}
                      color="black"
                      backgroundColor="white"
                    />
                  </View>
                  <Text
                    style={{
                      fontSize: 10,
                      fontWeight: '400',
                      color: 'black',
                      fontFamily: 'Roboto',
                    }}>
                    {item.TanggalPengiriman}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </View>
      </View>
    );
  };
  return <FlatList data={data} renderItem={renderItem} />;
}

const styles = StyleSheet.create({
  textPacking: {
    fontSize: 14,
    fontWeight: '700',
    color: 'black',
    fontFamily: 'Roboto',
  },
  textDetails: {
    fontSize: 12,
    fontWeight: '400',
    color: 'black',
    fontFamily: 'Roboto',
  },
});
