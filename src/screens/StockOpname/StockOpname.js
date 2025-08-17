import {SafeAreaView, StyleSheet, Text, View} from 'react-native';
import React, {useContext, useEffect, useState} from 'react';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import HeaderBar from '../../components/HeaderBar/HeaderBar';
import SearchBar from '../../components/ItemLocation/LocationMaintenance/SearchBar';
import IconSort from '../../components/ItemLocation/LocationMaintenance/IconSort';
import Globalstyle from '../../style/globalstyle';
import IconFilter from '../../components/ItemLocation/Dashboard/IconFilter';
import DataStockOpname from '../../components/StockOpname/DataStockOpname';
import axios from 'axios';
import {GlobalContext} from '../../context/GlobalContext';
import {useFocusEffect} from '@react-navigation/native';
import ModalSort from '../../components/StockOpname/ModalSort';
import ModalFilter from '../../components/StockOpname/ModalFilter';
import SkeletonLoaderItemLoc from '../../components/ItemLocation/LocationMaintenance/SkeletonLoaderItemLoc';
import EncryptedStorage from 'react-native-encrypted-storage';
import BaseApi from '../../API/BaseApi';

export default function StockOpname({navigation}) {
  const {userProfile} = useContext(GlobalContext);
  const [searchQuery, setSearchQuery] = useState('');
  const [modalSort, setModalSort] = useState(false);
  const [modalFilter, setModalFilter] = useState(false);

  const [data, setdata] = useState([]);
  const [originalData, setOriginalData] = useState([]);
  const [selectedGudang, setSelectedGudang] = useState('RP000');
  const [selectedOption, setSelectedOption] = useState('A-Z');
  const [selectedField, setSelectedField] = useState('ExecutionDateFrom');

  const [loading, setLoading] = useState(false);

  const todayDate = new Date().toISOString().split('T')[0];

  const getDataStockOpname = async whCode => {
    setLoading(true);
    setdata([]);
    setOriginalData([]);
    try {
      const token = await EncryptedStorage.getItem('token');
      const userToken = JSON.parse(token);
      const response = await BaseApi.post(
        '/stock_opname_register_summary',
        {
          CompanyCode: `${userProfile[0].CompanyCode}`,
          CreationDatetimeFrom: '2015-01-01',
          CreationDatetimeTo: `${todayDate}`,
          LastUpdateDate: '2015-01-01',
          StockOpnameNo: '',
          WhsGroup: '',
          WhsCode: `${whCode}`,
          ProfitCenter: '',
          Stat: '',
          EmployeeNo: `${userProfile[0].EmployeeNo}`,
          UserInfo: [{}],
        },
        {
          headers: {
            Authorization: `Bearer ${userToken.accessToken}`,
          },
        },
      );
      const fetchData =
        response.data.stock_opname_register_summary
          .GetStockOpnameRegisterSummaryResult;
      const filterStatus01 = fetchData.filter(item => item.Status !== '01');
      const sortdate = filterStatus01.sort((a, b) => {
        const dateA = new Date(a.ExecutionDateFrom);
        const dateB = new Date(b.ExecutionDateFrom);
        return dateA - dateB;
      });

      setdata(sortdate);
      setOriginalData(sortdate);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.log(error);
    }
  };

  const filteredData = data.filter(item => {
    const normalize = str => str.toLowerCase().replace(/[^a-z0-9]/g, '');
    const searchLower = searchQuery.toLowerCase();
    const normalizedSearch = normalize(searchQuery);

    const normalizedDocNo = normalize(item.StockOpnameDocNo || '');

    return (
      normalizedDocNo.includes(normalizedSearch) || // untuk StockOpnameDocNo
      item.ExecutionDateFrom?.toLowerCase().includes(searchLower) ||
      item.WhsCode?.toLowerCase().includes(searchLower) ||
      item.WhsDesc?.toLowerCase().includes(searchLower)
    );
  });

  const handleSort = (sortOption, sortField) => {
    const sortedData = [...data].sort((a, b) => {
      const valA = a[sortField]?.toString()?.toLowerCase?.() || '';
      const valB = b[sortField]?.toString()?.toLowerCase?.() || '';

      if (sortOption === 'A-Z') {
        return valA.localeCompare(valB);
      } else {
        return valB.localeCompare(valA);
      }
    });

    setdata(sortedData);
  };

  const handleFilter = async (sortFieldGudang, sortFieldStatus) => {
    let filtered = originalData;

    if (sortFieldGudang !== selectedGudang) {
      setSelectedGudang(sortFieldGudang);
      await getDataStockOpname(sortFieldGudang);
      return;
    }

    if (sortFieldStatus?.length > 0) {
      filtered = filtered.filter(item => {
        const status = item.Status;
        const totalInput = parseFloat(item.TotalIsInputted);

        const isSelesai = status === '15' || status === '20';
        const isDalamProses = status === '02' && totalInput > 0;
        const isMenunggu = !isSelesai && !isDalamProses;

        return (
          (sortFieldStatus.includes('Selesai') && isSelesai) ||
          (sortFieldStatus.includes('Dalam Proses') && isDalamProses) ||
          (sortFieldStatus.includes('Menunggu') && isMenunggu)
        );
      });
    }

    setdata(filtered);
  };

  const {userPrivilege} = useContext(GlobalContext);

  const privilegeStockOpname = (userPrivilege?.menus || []).find(
    menu => menu.menu_name === 'Stock Opname',
  );

  useFocusEffect(
    React.useCallback(() => {
      console.log(selectedGudang);
      getDataStockOpname(selectedGudang);
      setSelectedField('ExecutionDateFrom');
      setSelectedOption('A-Z');
    }, []),
  );

  return (
    <SafeAreaView style={Globalstyle.safeAreaViewBackground}>
      <HeaderBar
        title={'Stock Opname'}
        onPress={() => {
          navigation.goBack();
        }}
      />
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          margin: hp(1.5),
        }}>
        <SearchBar
          value={searchQuery}
          onChangeText={text => setSearchQuery(text)}
          editable={!loading}
        />
        <IconSort onPress={() => setModalSort(true)} disabled={loading} />
        <IconFilter onPress={() => setModalFilter(true)} disabled={loading} />
      </View>

      <View style={{marginHorizontal: wp(4)}}>
        {loading ? (
          <SkeletonLoaderItemLoc />
        ) : (
          <DataStockOpname
            onRefresh={() => getDataStockOpname(selectedGudang)}
            data={filteredData}
            onPressLihat={
              item => {
                if (privilegeStockOpname?.allow_update === false) {
                  navigation.navigate('LihatDataStockOpname', {item: item});
                } else if (
                  item.item.Status === '15' ||
                  item.item.Status === '20'
                ) {
                  navigation.navigate('LihatDataStockOpname', {item: item});
                } else {
                  navigation.navigate('UbahDataStockOpname', {item: item});
                }
              }
              // navigation.navigate('LihatDataStockOpname', {item: item})
            }
          />
        )}
      </View>

      <ModalSort
        visible={modalSort}
        onPressVisible={() => setModalSort(false)}
        onSelectFilter={handleSort}
        selectedField={selectedField}
        selectedOption={selectedOption}
      />

      <ModalFilter
        visible={modalFilter}
        onPressVisible={() => setModalFilter(false)}
        onPressAction={handleFilter}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({});
