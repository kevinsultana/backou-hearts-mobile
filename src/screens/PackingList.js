import {ActivityIndicator, SafeAreaView, StyleSheet, View} from 'react-native';
import React, {useContext, useEffect, useState} from 'react';
import HeaderBar from '../components/HeaderBar/HeaderBar';
import SearchBar from '../components/SearchBar/SearchBar';
import DataPicker from '../components/DataPicker/DataPicker';
import PackingListItem from '../components/PackingListItem/PackingListItem';
import PackingBtn from '../components/PackingBtn/PackingBtn';
import ModalFilter from '../components/ModalFilter/ModalFilter';
import IconFilter from '../components/IconFilter/IconFilter';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Globalstyle from '../style/globalstyle';
import {isAxiosError} from 'axios';
import APIURL from '../API/APIURL';
import APIUserInfo from '../API/APIUserInfo';
import APIHeaders from '../API/APIHeaders';
import {GlobalContext} from '../context/GlobalContext';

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

  useEffect(() => {
    handleSelectFilter('A-Z', 'PackListDocNo');
  }, []);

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
      if (order === 'A-Z') return valA > valB ? 1 : -1;
      else return valA < valB ? 1 : -1;
    });
  };

  const date = new Date();
  const todaysDate = date.toISOString().split('T')[0];

  const lastWeek = new Date(date);
  lastWeek.setDate(lastWeek.getDate() - 31);
  const lastWeekDate = lastWeek.toISOString().split('T')[0];

  const getDataPackingList = async () => {
    setLoading(true);
    try {
      const response = await APIURL.post(
        'packinglistsummary/list',
        {
          CompanyCode: '102041000',
          StartDate: '2015-01-01',
          EndDate: todaysDate,
          LastUpdateDate: '',
          PackListDocNo: '',
          PackListSysNo: '',
          SoDocNo: '',
          SoSysNo: '',
          WhsGroup: '',
          WhsCode: '',
          ProfitCenter: '',
          Status: '',
          DealerRepCode: '01030',
          ExternalApp: 'Mobile-Pack',
          UserInfo: [APIUserInfo],
        },
        {
          headers: APIHeaders.APIHeaders.packingSummary,
        },
      );
      const fetchedData = response.data.GetPackingListSummaryRegisterResult;
      setDataPackingList(fetchedData);
      setFilteredData(fetchedData);
      setPackingListSummary(fetchedData);
      setLoading(false);
    } catch (error) {
      setLoading(false);

      if (isAxiosError(error)) {
        console.log('error axios', error);
      } else console.log('error syntax', error);
    }
  };

  const filterDataByStatus = status => {
    if (status) {
      const filtered = dataPackingList.filter(
        item => item.PackListStatusDesc.toLowerCase() === status.toLowerCase(),
      );
      setFilteredData(filtered);
    } else {
      setFilteredData(dataPackingList);
    }
  };

  useEffect(() => {
    getDataPackingList();
  }, []);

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

  const flterDataBySearch = query => {
    setSearchQuery(query);
    if (query) {
      const filtered = dataPackingList.filter(
        item =>
          item.PackListDocNo.toLowerCase().includes(query.toLowerCase()) ||
          item.CustomerName.toLowerCase().includes(query.toLowerCase()) ||
          item.DlvrCp.toLowerCase().includes(query.toLowerCase()),
      );
      setFilteredData(filtered);
    } else {
      setFilteredData(dataPackingList);
    }
  };

  return (
    <SafeAreaView style={styles.screen}>
      {/* header Navigation */}
      <HeaderBar onPress={() => navigation.goBack()} />

      {/* search filter bar */}
      <View style={styles.searchBarContainer}>
        <View style={styles.searchBarView}>
          <View style={{width: '45%'}}>
            <SearchBar value={searchQuery} onChangeText={flterDataBySearch} />
          </View>
          <View style={{width: '45%'}}>
            <DataPicker onSelectStatus={filterDataByStatus} />
          </View>
          <View>
            <IconFilter onPress={() => setModalFilter(true)} />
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
        />
      </View>

      {/* packing list */}
      <View style={styles.viewPackingList}>
        {loading && (
          <ActivityIndicator size={'large'} color={Globalstyle.redColor} />
        )}
        <PackingListItem
          data={filteredData}
          onPressLihat={
            item => navigation.navigate('DataDokumenPacking', {data: item})
            //  data => setfirst(data)
          }
        />
      </View>

      {/* footer action */}
      <View style={styles.btnAction}>
        <PackingBtn onPress={() => navigation.navigate('PickingList')} />
      </View>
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
