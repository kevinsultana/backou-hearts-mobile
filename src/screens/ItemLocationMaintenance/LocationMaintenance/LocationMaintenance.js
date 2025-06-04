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
import axios from 'axios';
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

  const [loading, setLoading] = useState(false);

  const warehouseData = warehouseAuth?.map((item, index) => {
    return {
      id: index,
      CompanyCode: item.CompanyCode,
      WHGroup: item.WHGroup,
      WHGroupName: item.WHGroupName,
      WHCode: item.WHCode,
      WHCodeName: item.WHCodeName,
    };
  });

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
          UserInfo: [{}],
        },
        {
          headers: {
            Authorization: `Bearer ${userToken.accessToken}`,
          },
        },
      );
      // const response = await axios.post(
      //   'https://hdcs.hinodms.co.id/restapitest/frontend/web/index.php/warehouselocationitem/list',
      //   {
      //     CompanyCode: `${userProfile[0].CompanyCode}`,
      //     WarehouseGroup: '',
      //     WarehouseCode: whCode,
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
      const data = response.data.GetWarehouseLocationItemResult;
      // console.log(data.length);
      const filterStockOpname = data.filter(item => item.IsStockOpname === '0');
      // console.log(filterStockOpname.length);
      const sortedData = handleSort(
        filterStockOpname,
        selectedSortOption,
        selectedSortField,
      );
      setRawData(data);
      setLoading(false);
      return sortedData;
    } catch (error) {
      setLoading(false);
      console.log(error);
      return [];
    }
  };

  const handleFilter = async (
    sortFieldGudang,
    sortFieldStatus,
    sortFieldMC,
  ) => {
    let data = rawData;

    if (sortFieldGudang !== selectedGudang) {
      data = await getData(sortFieldGudang);
      setSelectedGudang(sortFieldGudang);
    }

    const filtered = data.filter(item => {
      const statusMatch =
        sortFieldStatus.length > 0
          ? sortFieldStatus.some(status => {
              if (status === 'Label Tercetak') {
                // return item.ItemCode && item.ItemCode.trim() !== '';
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

  const handleSort = (data, order, field) => {
    // console.log(order, field);
    if (!Array.isArray(data)) {
      console.error('Data yang diberikan ke handleSort bukan array:', data);
      return;
    }
    const sorted = [...data].sort((a, b) => {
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

  useEffect(() => {
    handleSort(filteredData, selectedSortOption, selectedSortField);
  }, [selectedSortField, selectedSortOption]);

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setDisplayedData(filteredData);
    } else {
      const lowerQuery = searchQuery.toLowerCase();
      const searched = filteredData.filter(item => {
        return (
          (item.LocationCode &&
            item.LocationCode.toLowerCase().includes(lowerQuery)) ||
          (item.ItemName && item.ItemName.toLowerCase().includes(lowerQuery)) ||
          (item.ItemCode && item.ItemCode.toLowerCase().includes(lowerQuery)) ||
          (item.WarehouseCode &&
            item.WarehouseCode.toLowerCase().includes(lowerQuery)) ||
          (item.WarehouseName &&
            item.WarehouseName.toLowerCase().includes(lowerQuery)) ||
          (item.MovingCode &&
            item.MovingCode.toLowerCase().includes(lowerQuery))
        );
      });
      setDisplayedData(searched);
    }
  }, [filteredData, searchQuery]);

  // console.log(JSON.stringify(warehouseAuth, null, 2));

  useEffect(() => {
    if (warehouseData.length === 1) {
      handleFilter(`${warehouseData[0].WHCode}`, '', '');
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      getData(selectedGudang);
      // console.log('useFocusEffect', selectedGudang);
    }, []),
  );

  const handleSortData = (sortOption, sortField) => {
    setSelectedSortOption(sortOption);
    setSelectedSortField(sortField);

    const fieldMap = {
      Lokasi: 'LocationCode',
      Item: 'ItemCode',
      'Moving Code': 'MovingCode',
      Kuantiti: 'QtyOnHand',
    };

    const key = fieldMap[sortField] || 'LocationCode';

    const sorted = [...filteredData].sort((a, b) => {
      const aValue = a[key] ?? '';
      const bValue = b[key] ?? '';
      if (sortOption === 'A-Z') return aValue.localeCompare(bValue);
      else return bValue.localeCompare(aValue);
    });

    setDisplayedData(sorted);
  };

  return (
    <View style={styles.container}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: hp(1.5),
        }}>
        <SearchBar
          value={searchQuery}
          onChangeText={text => setSearchQuery(text)}
        />
        <IconSort onPress={() => setModalSort(true)} />
        <IconFilter onPress={() => setModalFilter(true)} />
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
        onPressAction={(sortFieldGudang, sortFieldStatus, sortFieldMC) =>
          handleFilter(sortFieldGudang, sortFieldStatus, sortFieldMC)
        }
      />
      <ModalSortItemLoc
        visible={modalSort}
        onPressVisible={() => setModalSort(false)}
        onSelectFilter={handleSortData}
        // selectedSortField={selectedSortField}
        // selectedSortOption={selectedSortOption}
        // setSelectedSortField={setSelectedSortField}
        // setSelectedSortOption={setSelectedSortOption}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: hp(2),
    marginHorizontal: wp(4),
  },
});
