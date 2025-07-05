import {StyleSheet, View} from 'react-native';
import React, {useCallback, useContext, useEffect, useState} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import SearchBar from '../../../components/ItemLocation/LocationMaintenance/SearchBar';
import IconSort from '../../../components/ItemLocation/LocationMaintenance/IconSort';
import IconFilter from '../../../components/ItemLocation/LocationMaintenance/IconFilter';
import DataItemLocation from '../../../components/ItemLocation/LocationMaintenance/DataItemLocation';
import ModalFilterStatusGudangMC from '../../../components/ItemLocation/LocationMaintenance/ModalFilterStatusGudangMC';
import SkeletonLoaderItemLoc from '../../../components/ItemLocation/LocationMaintenance/SkeletonLoaderItemLoc';
import Gap from '../../../components/Gap';
import ModalSortItemLoc from '../../../components/ItemLocation/LocationMaintenance/ModalSortItemLoc';
import {GlobalContext} from '../../../context/GlobalContext';
import {useFocusEffect} from '@react-navigation/native';
import EncryptedStorage from 'react-native-encrypted-storage';
import BaseApi from '../../../API/BaseApi';

export default function LocationMaintenance({
  onPressLihatAction,
  onPressUbahAction,
}) {
  const {userProfile, warehouseAuth} = useContext(GlobalContext);
  const [searchQuery, setSearchQuery] = useState('');
  const [modalSort, setModalSort] = useState(false);
  const [modalFilter, setModalFilter] = useState(false);

  const [rawData, setRawData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [displayedData, setDisplayedData] = useState([]);

  const [selectedSortOption, setSelectedSortOption] = useState('A-Z');
  const [selectedSortField, setSelectedSortField] = useState('Lokasi');

  const [selectedGudang, setSelectedGudang] = useState('RP000');
  const [selectedStatus, setSelectedStatus] = useState([]);
  const [selectedMC, setSelectedMC] = useState([]);

  const [loading, setLoading] = useState(false);

  const warehouseData = warehouseAuth?.map((item, index) => ({
    id: index,
    CompanyCode: item.CompanyCode,
    WHGroup: item.WHGroup,
    WHGroupName: item.WHGroupName,
    WHCode: item.WHCode,
    WHCodeName: item.WHCodeName,
  }));

  const getData = async whCode => {
    setLoading(true);
    try {
      const token = await EncryptedStorage.getItem('token');
      const userToken = JSON.parse(token);
      const response = await BaseApi.post(
        '/warehouse-location-item',
        {
          CompanyCode: '',
          WarehouseGroup: '',
          WarehouseCode: whCode,
          LocationCode: '',
          MovingCode: '',
          ItemCode: '',
          QtyOnHand: '',
          IsAvailable: '',
          IsStockOpname: '0',
          ExcWarehouseCode: '',
          UserInfo: [{}],
        },
        {
          headers: {
            Authorization: `Bearer ${userToken.accessToken}`,
          },
        },
      );
      const data = response.data.GetWarehouseLocationItemResult;
      setRawData(data);
      setLoading(false);
      return data;
    } catch (error) {
      console.log(error);
      setLoading(false);
      return [];
    }
  };

  const filterData = (data, statusList, mcList) => {
    return data.filter(item => {
      const statusMatch = statusList.length
        ? statusList.includes(item.Status)
        : true;
      const mcMatch = mcList.length ? mcList.includes(item.MovingCode) : true;
      return statusMatch && mcMatch;
    });
  };

  const sortData = (data, order, field) => {
    const fieldMap = {
      Lokasi: 'LocationCode',
      Item: 'ItemName',
      'Moving Code': 'MovingCode',
      Kuantiti: 'QtyAvailable',
    };

    const key = fieldMap[field] || 'LocationCode';

    return [...data].sort((a, b) => {
      let aVal = a[key] ?? '';
      let bVal = b[key] ?? '';

      if (field === 'Kuantiti') {
        aVal = parseFloat(aVal);
        bVal = parseFloat(bVal);
        return order === 'A-Z' ? aVal - bVal : bVal - aVal;
      }

      aVal = String(aVal).toLowerCase();
      bVal = String(bVal).toLowerCase();

      if (aVal < bVal) return order === 'A-Z' ? -1 : 1;
      if (aVal > bVal) return order === 'A-Z' ? 1 : -1;
      return 0;
    });
  };

  useEffect(() => {
    const filtered = filterData(rawData, selectedStatus, selectedMC);
    const sorted = sortData(filtered, selectedSortOption, selectedSortField);
    setFilteredData(sorted);
  }, [
    rawData,
    selectedStatus,
    selectedMC,
    selectedSortOption,
    selectedSortField,
  ]);

  useEffect(() => {
    const normalize = str => str.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (!searchQuery.trim()) {
      setDisplayedData(filteredData);
    } else {
      const normalizedQuery = normalize(searchQuery);
      const result = filteredData.filter(item => {
        return (
          (item.LocationCode &&
            normalize(item.LocationCode).includes(normalizedQuery)) ||
          (item.ItemName &&
            item.ItemName.toLowerCase().includes(searchQuery.toLowerCase())) ||
          (item.ItemCode &&
            item.ItemCode.toLowerCase().includes(searchQuery.toLowerCase())) ||
          (item.WarehouseCode &&
            item.WarehouseCode.toLowerCase().includes(
              searchQuery.toLowerCase(),
            )) ||
          (item.WarehouseName &&
            item.WarehouseName.toLowerCase().includes(
              searchQuery.toLowerCase(),
            )) ||
          (item.MovingCode &&
            item.MovingCode.toLowerCase().includes(searchQuery.toLowerCase()))
        );
      });
      setDisplayedData(result);
    }
  }, [searchQuery, filteredData]);

  useEffect(() => {
    if (warehouseData.length === 1) {
      getData(warehouseData[0].WHCode).then(setRawData);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      getData(selectedGudang);
      setSelectedSortOption('A-Z');
      setSelectedSortField('Lokasi');
    }, [selectedGudang]),
  );

  const handleSortData = (option, field) => {
    setSelectedSortOption(option);
    setSelectedSortField(field);
  };

  // const handleFilterAction = async (gudang, status, mc) => {
  //   if (gudang !== selectedGudang) {
  //     setSelectedGudang(gudang);
  //     // const newData =
  //     await getData(gudang);
  //     setSelectedStatus(status);
  //     setSelectedMC(mc);
  //     // setRawData(newData);
  //   } else {
  //     setSelectedStatus(status);
  //     setSelectedMC(mc);
  //   }
  //   console.log('selectedgudang: ', selectedGudang);
  // };

  const handleFilterAction = (gudang, status, mc) => {
    if (gudang !== selectedGudang) {
      setSelectedGudang(gudang);
    }
    setSelectedStatus(status);
    setSelectedMC(mc);
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <SearchBar
          value={searchQuery}
          onChangeText={text => setSearchQuery(text)}
          editable={!loading}
        />
        <IconSort
          onPress={() => setModalSort(true)}
          disabled={loading || modalFilter === true}
        />
        <IconFilter
          onPress={() => setModalFilter(true)}
          disabled={loading || modalSort === true}
        />
      </View>
      {loading ? (
        <>
          <Gap height={hp(1)} />
          <SkeletonLoaderItemLoc />
        </>
      ) : (
        <DataItemLocation
          data={displayedData}
          onPressUbah={onPressUbahAction}
          onPressLihat={onPressLihatAction}
          onRefresh={() => getData(selectedGudang)}
        />
      )}
      <ModalFilterStatusGudangMC
        visible={modalFilter}
        onPressVisible={() => setModalFilter(false)}
        dataGudang={warehouseData}
        onPressAction={handleFilterAction}
      />
      <ModalSortItemLoc
        selectedSortField={selectedSortField}
        selectedSortOption={selectedSortOption}
        visible={modalSort}
        onPressVisible={() => setModalSort(false)}
        onSelectFilter={handleSortData}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: hp(2),
    marginHorizontal: wp(4),
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: hp(1.5),
  },
});
