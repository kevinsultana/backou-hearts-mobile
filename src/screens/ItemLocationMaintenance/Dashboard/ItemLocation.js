import {SafeAreaView, StyleSheet, Text, View} from 'react-native';
import React, {useContext, useEffect, useState} from 'react';
import {GlobalContext} from '../../../context/GlobalContext';
import Globalstyle from '../../../style/globalstyle';
import HeaderBar from '../../../components/HeaderBar/HeaderBar';
import axios from 'axios';
import SearchBar from '../../../components/ItemLocation/LocationMaintenance/SearchBar';
import IconSort from '../../../components/ItemLocation/LocationMaintenance/IconSort';
import IconFilter from '../../../components/ItemLocation/Dashboard/IconFilter';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import DataItemLocation from '../../../components/ItemLocation/Dashboard/DataItemLocation';
import SkeletonLoaderItemLoc from '../../../components/ItemLocation/LocationMaintenance/SkeletonLoaderItemLoc';
import Gap from '../../../components/Gap';
import ModalSortItemLoc from '../../../components/ItemLocation/Dashboard/ModalSortItemLoc';
import ModalFilterStatusMC from '../../../components/ItemLocation/Dashboard/ModalFilterStatusMC';
import EncryptedStorage from 'react-native-encrypted-storage';
import BaseApi from '../../../API/BaseApi';

export default function ItemLocation({navigation}) {
  const {selectedDashboardData, selectedTileDasboard, warehouseAuth} =
    useContext(GlobalContext);

  // console.log(JSON.stringify(warehouseAuth, null, 2));
  const isWarehouseAuthorized = () => {
    return warehouseAuth.some(
      auth => auth.WHCode === selectedDashboardData[0].WarehouseCode,
    );
  };

  // console.log(isWarehouseAuthorized());

  const [loading, setloading] = useState(false);
  const [dataItemLocation, setdataItemLocation] = useState([]);
  const [baseFilteredData, setBaseFilteredData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [modalSort, setModalSort] = useState(false);
  const [modalFilter, setModalFilter] = useState(false);

  const getDataLocationItem = async () => {
    setloading(true);
    try {
      // const response = await axios.post(
      //   'https://hdcs.hinodms.co.id/restapitest/frontend/web/index.php/warehouselocationitem/list',
      //   {
      //     CompanyCode: `${selectedDashboardData[0].CompanyCode}`,
      //     WarehouseGroup: `${selectedDashboardData[0].WarehouseGroup}`,
      //     WarehouseCode: `${selectedDashboardData[0].WarehouseCode}`,
      //     LocationCode: '',
      //     MovingCode: '',
      //     ItemCode: '',
      //     QtyOnHand: '',
      //     IsAvailable: '',
      //     UserInfo: [
      //       {
      //         LoginID: 'MYHINO001',
      //         Password: 'password123',
      //       },
      //     ],
      //   },
      //   {
      //     headers: {
      //       Id: 'hmsi',
      //       Pwd: 'hmsi:hmsipassword123',
      //       ProcFlag: 'GetWarehouseLocationItem',
      //       'Content-Type': 'application/json',
      //     },
      //   },
      // );
      const token = await EncryptedStorage.getItem('token');
      const userToken = JSON.parse(token);
      const response = await BaseApi.post(
        '/warehouse-location-item',
        {
          CompanyCode: `${selectedDashboardData[0].CompanyCode}`,
          WarehouseGroup: `${selectedDashboardData[0].WarehouseGroup}`,
          WarehouseCode: `${selectedDashboardData[0].WarehouseCode}`,
          LocationCode: '',
          MovingCode: '',
          ItemCode: '',
          QtyOnHand: '',
          IsAvailable: '',
          IsStockOpname: '0',
          UserInfo: [{}],
        },
        {
          headers: {
            Authorization: `Bearer ${userToken.accessToken}`,
          },
        },
      );

      const data = response.data.GetWarehouseLocationItemResult;
      setdataItemLocation(data);
    } catch (error) {
      console.log(error);
    }
    setloading(false);
  };

  useEffect(() => {
    getDataLocationItem();
  }, []);

  // console.log(JSON.stringify(dataItemLocation[0], null, 2));
  // console.log(JSON.stringify(selectedDashboardData, null, 2));

  useEffect(() => {
    let filtered = dataItemLocation.filter(item => {
      if (selectedTileDasboard === 'Lokasi Tersedia') {
        return item.IsAvailable === '1';
      } else if (selectedTileDasboard === 'Lokasi Terpakai') {
        return item.IsAvailable === '0';
      } else if (selectedTileDasboard === 'Zero Quantity') {
        return item.QtyOnHand === '.00' && item.IsAvailable === '0';
      } else if (selectedTileDasboard === 'Lokasi MC 0') {
        return item.MovingCode === '0' && item.QtyOnHand !== '.00';
      } else if (selectedTileDasboard === 'Lokasi MC 1 - MC 2') {
        return (
          (item.MovingCode === '1' || item.MovingCode === '2') &&
          item.QtyOnHand !== '.00'
        );
      } else if (selectedTileDasboard === 'Lokasi MC 3') {
        return item.MovingCode === '3' && item.QtyOnHand !== '.00';
      } else if (selectedTileDasboard === 'Lokasi MC 4') {
        return item.MovingCode === '4' && item.QtyOnHand !== '.00';
      } else if (selectedTileDasboard === 'Lokasi MC 5 - MC 12') {
        return (
          ['5', '6', '7', '8', '9', '10', '11', '12'].includes(
            item.MovingCode,
          ) && item.QtyOnHand !== '.00'
        );
      }
      return true;
    });

    const normalize = str => str.toLowerCase().replace(/[^a-z0-9]/g, '');

    if (!searchQuery.trim()) {
    } else {
      const normalizedQuery = normalize(searchQuery);
      const results = filtered.filter(item => {
        const normalizedLocation = normalize(item.LocationCode);
        const normalizedItem = normalize(item.ItemCode);
        const normalizedMC = normalize(item.MovingCode);
        const normalizedItemName = normalize(item.ItemName);
        return (
          normalizedLocation.includes(normalizedQuery) ||
          normalizedItem.includes(normalizedQuery) ||
          normalizedMC.includes(normalizedQuery) ||
          normalizedItemName.includes(normalizedQuery)
        );
      });
      filtered = results;
    }

    setBaseFilteredData(filtered);
    setFilteredData(filtered);
  }, [dataItemLocation, selectedTileDasboard, searchQuery]);

  const handleSort = (order, field) => {
    const sorted = [...filteredData].sort((a, b) => {
      let valA, valB;

      if (field === 'Lokasi') {
        valA = a.LocationCode.toLowerCase();
        valB = b.LocationCode.toLowerCase();
      } else if (field === 'Item') {
        valA = a.ItemName.toLowerCase();
        valB = b.ItemName.toLowerCase();
      } else if (field === 'Moving Code') {
        valA = parseFloat(a.MovingCode);
        valB = parseFloat(b.MovingCode);
      } else if (field === 'Kuantiti') {
        valA = parseFloat(a.QtyOnHand);
        valB = parseFloat(b.QtyOnHand);
      }

      if (order === 'A-Z' || order === 'asc') {
        return valA > valB ? 1 : -1;
      } else if (order === 'Z-A' || order === 'desc') {
        return valA < valB ? 1 : -1;
      }
      return 0;
    });
    setFilteredData(sorted);
  };

  // console.log(JSON.stringify(filteredData[0], null, 2));

  const handleFilter = (sortFieldStatus, sortFieldMC) => {
    if (
      (!sortFieldStatus || sortFieldStatus.length === 0) &&
      (!sortFieldMC || sortFieldMC.length === 0)
    ) {
      setFilteredData(baseFilteredData);
      return;
    }

    const filtered = baseFilteredData.filter(item => {
      const statusMatch =
        sortFieldStatus && sortFieldStatus.length > 0
          ? sortFieldStatus.some(status => {
              if (status === 'Label Tercetak') {
                return item.Status === 'Label Tercetak';
              }
              if (status === 'Label Belum Dicetak') {
                return item.Status === 'Label Belum Dicetak';
              }
              if (status === 'Belum Ada Item') {
                return item.Status === 'Belum Ada Item';
              }
              return false;
            })
          : true;

      const mcMatch =
        sortFieldMC && sortFieldMC.length > 0
          ? sortFieldMC.includes(item.MovingCode)
          : true;

      return statusMatch && mcMatch;
    });

    setFilteredData(filtered);
  };

  const handleLihatBtn = item => {
    navigation.navigate('LihatDetailItem', {item: item.item});
  };

  const handleUbahBtn = item => {
    const data = item.item;
    if (data.ItemName === '') {
      // console.log('kosong');
      navigation.navigate('UbahTambahanItem', {item: data});
    } else if (data.ItemName !== '' && data.QtyOnHand === '.00') {
      // console.log('ada tapi nol');
      navigation.navigate('UbahPindahItem', {item: data});
    } else if (data.ItemName !== '' && data.QtyOnHand !== '.00') {
      // console.log('Pindahkan item di lokasi ini');
      navigation.navigate('UbahPindahItem', {item: data});
    }
  };

  return (
    <SafeAreaView style={Globalstyle.safeAreaViewBackground}>
      <HeaderBar onPress={() => navigation.goBack()} title={'Item Location'} />

      <View style={{marginHorizontal: wp(4), marginTop: hp(2)}}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
          <SearchBar value={searchQuery} onChangeText={setSearchQuery} />
          <IconSort onPress={() => setModalSort(true)} />
          <IconFilter onPress={() => setModalFilter(true)} />
        </View>

        <ModalSortItemLoc
          visible={modalSort}
          onPressVisible={() => setModalSort(false)}
          onSelectFilter={handleSort}
        />

        <ModalFilterStatusMC
          visible={modalFilter}
          onPressVisible={() => setModalFilter(false)}
          onPressAction={handleFilter}
        />

        {!loading && (
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginVertical: hp(1.5),
            }}>
            <View style={{gap: wp(2), maxWidth: wp(60)}}>
              <Text style={[Globalstyle.text12400, styles.textBlack]}>
                {selectedTileDasboard}
              </Text>
              <Text style={[Globalstyle.text12400, styles.textBlack]}>
                {dataItemLocation[0]?.WarehouseCode}
              </Text>
            </View>
            <View style={{justifyContent: 'flex-end'}}>
              <Text style={[Globalstyle.text12400, styles.textBlack]}>
                {filteredData.length} dari {dataItemLocation.length} {'('}
                {Number(
                  (filteredData.length / dataItemLocation.length) * 100,
                ).toFixed(0)}
                %{')'}
              </Text>
            </View>
          </View>
        )}

        {loading ? (
          <>
            <Gap height={hp(2)} />
            <SkeletonLoaderItemLoc />
          </>
        ) : (
          <DataItemLocation
            data={filteredData}
            onPressLihat={handleLihatBtn}
            onPressUbah={handleUbahBtn}
            disableUbah={isWarehouseAuthorized()}
            onRefresh={() => getDataLocationItem()}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  textBlack: {
    color: Globalstyle.blackColor,
  },
});
