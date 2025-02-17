import {ActivityIndicator, SafeAreaView, StyleSheet, View} from 'react-native';
import React, {useCallback, useContext, useEffect, useState} from 'react';
import HeaderBar from '../../components/HeaderBar/HeaderBar';
import SearchBar from '../../components/SearchBar/SearchBar';
import DataPicker from '../../components/DataPicker/DataPicker';
import PackingListItem from '../../components/PackingListItem/PackingListItem';
import PackingBtn from '../../components/PackingBtn/PackingBtn';
import ModalFilter from '../../components/ModalFilter/ModalFilter';
import IconFilter from '../../components/IconFilter/IconFilter';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Globalstyle from '../../style/globalstyle';
import {isAxiosError} from 'axios';
import APIURL from '../../API/APIURL';
import APIUserInfo from '../../API/APIUserInfo';
import APIHeaders from '../../API/APIHeaders';
import {GlobalContext} from '../../context/GlobalContext';
import SkeletonLoaderPacking from '../../components/SkeletonLoader/SkeletonLoaderPacking';
import BaseApi from '../../API/BaseApi';
import EncryptedStorage from 'react-native-encrypted-storage';
import {useFocusEffect} from '@react-navigation/native';

export default function PackingList({navigation}) {
  const [modalFilter, setModalFilter] = useState(false);
  const [loading, setLoading] = useState(false);
  const [dataPackingList, setDataPackingList] = useState([]);
  const [filteredData, setFilteredData] = useState([]);

  const [filterOption, setFilterOption] = useState(null);
  const [filterField, setFilterField] = useState(null);

  const {setPackingListSummary} = useContext(GlobalContext);

  const handleSelectFilter = (sortOption, sortField) => {
    setFilterOption(sortOption);
    setFilterField(sortField);
  };

  const sortDataPackingList = (data, field, order) => {
    return data.sort((a, b) => {
      let valA, valB;

      if (field === 'PackListDate') {
        valA = new Date(a.PackListDate);
        valB = new Date(b.PackListDate);
      } else if (field === 'PackListDocNo') {
        valA = a.PackListDocNo.toLowerCase();
        valB = b.PackListDocNo.toLowerCase();
      } else if (field === 'CustomerName') {
        valA = a.CustomerName.toLowerCase();
        valB = b.CustomerName.toLowerCase();
      }
      if (order === 'A-Z' || order === 'asc') {
        return valA > valB ? 1 : -1; // Ascending order
      } else if (order === 'Z-A' || order === 'desc') {
        return valA < valB ? 1 : -1; // Descending order
      }

      return 0;
    });
  };

  // const getDataPackingList = async () => {
  //   setLoading(true);
  //   try {
  //     const response = await APIURL.post(
  //       'packinglistsummary/list',
  //       {
  //         CompanyCode: '102041000',
  //         StartDate: '',
  //         EndDate: '',
  //         LastUpdateDate: '2015-01-01',
  //         PackListDocNo: '',
  //         PackListSysNo: '',
  //         SoDocNo: '',
  //         SoSysNo: '',
  //         WhsGroup: '',
  //         WhsCode: '',
  //         ProfitCenter: '',
  //         Status: '',
  //         DealerRepCode: '01030',
  //         ExternalApp: 'Mobile-Pack',
  //         UserInfo: [APIUserInfo],
  //       },
  //       {
  //         headers: APIHeaders.APIHeaders.packingSummary,
  //       },
  //     );
  //     const fetchedData = response.data.GetPackingListSummaryRegisterResult;
  // setDataPackingList(
  //   sortDataPackingList(fetchedData, 'PackListDate', 'A-Z'),
  // );
  // setFilteredData(sortDataPackingList(fetchedData, 'PackListDocNo', 'A-Z'));
  // setPackingListSummary(
  //   sortDataPackingList(fetchedData, 'PackListDate', 'A-Z'),
  // );
  //     setLoading(false);
  //   } catch (error) {
  //     setLoading(false);

  //   if (isAxiosError(error)) {
  //     console.log('error axios', error);
  //   } else console.log('error syntax', error);
  // }
  // };

  const getDataPackingList = async () => {
    setLoading(true);
    try {
      const token = await EncryptedStorage.getItem('token');
      const userToken = JSON.parse(token);
      const response = await BaseApi.get('/packing-list-summary', {
        headers: {
          Authorization: `Bearer ${userToken.accessToken}`,
        },
      });
      const fetchedData =
        response.data.packing_list_summary.GetPackingListSummaryRegisterResult;
      setDataPackingList(
        sortDataPackingList(fetchedData, 'PackListDate', 'A-Z'),
      );
      setFilteredData(sortDataPackingList(fetchedData, 'PackListDocNo', 'A-Z'));
      setPackingListSummary(
        sortDataPackingList(fetchedData, 'PackListDate', 'A-Z'),
      );
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.log(error);
      if (isAxiosError(error)) {
        console.log('error axios', error);
      } else console.log('error syntax', error);
    }
  };

  // console.log(JSON.stringify(filteredData, null, 2));

  const filterDataByStatus = status => {
    if (status) {
      const filtered = dataPackingList.filter(
        item => item.Deliverystatus === status,
      );
      setFilteredData(sortDataPackingList(filtered, filterField, filterOption));
    } else {
      setFilteredData(
        sortDataPackingList(dataPackingList, filterField, filterOption),
      );
    }
  };

  useFocusEffect(
    useCallback(() => {
      getDataPackingList();
      handleRefresh();
      handleRefreshModal();
    }, []),
  );

  // console.log(filterField, filterOption);

  useEffect(() => {
    if (filterField && filterOption) {
      const sortedData = sortDataPackingList(
        [...filteredData],
        filterField,
        filterOption,
      );
      setFilteredData(sortedData);
    }
  }, [filterField, filterOption]);

  const [searchQuery, setSearchQuery] = useState('');

  const formatDate = date => {
    return new Intl.DateTimeFormat('id-ID', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    }).format(new Date(date));
  };

  const statusMapping = {
    PRP: 'Menunggu Pengiriman',
    DLV: 'Selesai',
  };

  const flterDataBySearch = query => {
    setSearchQuery(query);
    if (query) {
      const filtered = dataPackingList.filter(item => {
        const formattedDate = formatDate(item.PackListDate);
        const statusDescription = statusMapping[item.DeliveryStatus] || '';

        return (
          item.PackListDocNo.toLowerCase().includes(query.toLowerCase()) ||
          item.CustomerName.toLowerCase().includes(query.toLowerCase()) ||
          item.DlvrCp.toLowerCase().includes(query.toLowerCase()) ||
          formattedDate.toLowerCase().includes(query.toLowerCase()) ||
          statusDescription.toLowerCase().includes(query.toLowerCase())
        );
      });
      setFilteredData(filtered);
    } else {
      setFilteredData(dataPackingList);
    }
  };

  const [resetTrigger, setResetTrigger] = useState(0);
  const handleRefresh = () => setResetTrigger(prev => prev + 1);
  const handleRefreshModal = () => setResetTrigger(prev => prev + 1);

  const {userPrivilege} = useContext(GlobalContext);

  const privilegePacking = userPrivilege?.menus.find(
    menu => menu.menu_name === 'PACKING',
  );

  // console.log(JSON.stringify(privilegePacking, null, 2));

  return (
    <SafeAreaView style={styles.screen}>
      {/* header Navigation */}
      <HeaderBar onPress={() => navigation.goBack()} />

      {/* search filter bar */}
      <View style={styles.searchBarContainer}>
        <View style={styles.searchBarView}>
          <View style={{width: '45%'}}>
            <SearchBar
              editable={loading ? false : true}
              value={searchQuery}
              onChangeText={flterDataBySearch}
            />
          </View>
          <View style={{width: '45%'}}>
            <DataPicker
              disable={loading ? true : false}
              resetTrigger={resetTrigger}
              onSelectStatus={filterDataByStatus}
            />
          </View>
          <View>
            <IconFilter
              disabled={loading ? true : false}
              onPress={() => setModalFilter(true)}
            />
          </View>
        </View>
      </View>

      {/* modal filter */}
      <View>
        <ModalFilter
          noPickinglist={false}
          onSelectFilter={handleSelectFilter}
          onPressVisible={() => setModalFilter(false)}
          visible={modalFilter}
          resetTrigger={resetTrigger}
          pickListDate={false}
        />
      </View>

      {/* packing list */}
      <View style={styles.viewPackingList}>
        {loading && (
          <SkeletonLoaderPacking />
          // <ActivityIndicator size={'large'} color={Globalstyle.redColor} />
        )}
        <PackingListItem
          onRefresh={() => {
            getDataPackingList();
            handleRefresh();
            handleRefreshModal();
            setFilterField(null);
            setFilterOption(null);
            setSearchQuery('');
          }}
          data={filteredData}
          onPressLihat={item =>
            navigation.navigate('LihatDokumenPacking', {data: item})
          }
          onPressUbah={item =>
            navigation.navigate('UbahDokumenPacking', {data: item})
          }
        />
      </View>

      {/* footer action */}
      {privilegePacking.allow_create === false ? null : (
        <View style={styles.btnAction}>
          <PackingBtn onPress={() => navigation.navigate('PickingList')} />
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  btnAction: {
    position: 'absolute',
    bottom: hp(6),
    right: wp(4),
  },
  viewPackingList: {
    marginTop: wp(2),
    marginHorizontal: wp(4),
    flex: 1,
  },
  searchBarView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  searchBarContainer: {
    marginTop: hp(2.5),
    marginHorizontal: wp(4),
  },
  screen: {
    backgroundColor: Globalstyle.whiteColor,
    flex: 1,
  },
});
