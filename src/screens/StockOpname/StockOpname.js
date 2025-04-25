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

export default function StockOpname({navigation}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [modalSort, setModalSort] = useState(false);
  const [modalFilter, setModalFilter] = useState(false);
  const [data, setdata] = useState([]);
  const [originalData, setOriginalData] = useState([]);

  const {userProfile} = useContext(GlobalContext);

  const filteredData = data.filter(item => {
    const searchLower = searchQuery.toLowerCase();
    return (
      item.StockOpnameDocNo?.toLowerCase().includes(searchLower) ||
      item.ExecutionDateFrom?.toLowerCase().includes(searchLower) ||
      item.WhsCode?.toLowerCase().includes(searchLower) ||
      item.WhsDesc?.toLowerCase().includes(searchLower)
    );
  });

  const getDataStockOpname = async () => {
    try {
      const response = await axios.post(
        'https://hdcs.hinodms.co.id/restapitest/frontend/web/index.php/stockopnamesummary/list',
        {
          CompanyCode: `${userProfile[0].CompanyCode}`,
          CreationDatetimeFrom: '',
          CreationDatetimeTo: '',
          LastUpdateDate: '2015-01-01',
          StockOpnameNo: '',
          WhsGroup: '',
          WhsCode: '',
          Stat: '',
          EmployeeNo: '',
          UserInfo: [
            {
              LoginID: 'MYHINO001',
              Password: 'password123',
            },
          ],
        },
        {
          headers: {
            Id: 'hmsi',
            Pwd: 'hmsi:hmsipassword123',
            ProcFlag: 'GetStockOpnameRegisterSummary',
            'Content-Type': 'application/json',
          },
        },
      );
      const fetchData = response.data.GetStockOpnameRegisterSummaryResult;

      const sortdate = fetchData.sort((a, b) => {
        const dateA = new Date(a.ExecutionDateFrom);
        const dateB = new Date(b.ExecutionDateFrom);
        return dateB - dateA;
      });

      setdata(sortdate);
      setOriginalData(sortdate);
    } catch (error) {
      console.log(error);
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      getDataStockOpname();
    }, []),
  );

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

  const handleFilter = (sortFieldGudang, sortFieldStatus) => {
    let filtered = originalData;

    if (sortFieldGudang) {
      filtered = filtered.filter(item => item.WhsCode === sortFieldGudang);
    }

    if (sortFieldStatus.length > 0) {
      filtered = filtered.filter(item => sortFieldStatus.includes(item.Status));
    }

    setdata(filtered);
  };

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
        />
        <IconSort onPress={() => setModalSort(true)} />
        <IconFilter onPress={() => setModalFilter(true)} />
      </View>

      <View style={{marginHorizontal: wp(4)}}>
        <DataStockOpname
          data={filteredData}
          onPressLihat={
            item => {
              if (item.item.Status === '20') {
                navigation.navigate('LihatDataStockOpname', {item: item});
              } else {
                navigation.navigate('UbahDataStockOpname', {item: item});
              }
            }
            // navigation.navigate('LihatDataStockOpname', {item: item})
          }
        />
      </View>

      <ModalSort
        visible={modalSort}
        onPressVisible={() => setModalSort(false)}
        onSelectFilter={handleSort}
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
