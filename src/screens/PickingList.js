import {ActivityIndicator, StyleSheet, Text, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import HeaderBar from '../components/HeaderBar/HeaderBar';
import PackingStats from '../components/PackingStats/PackingStats';
import SearchBar from '../components/SearchBar/SearchBar';
import ModalFilter from '../components/ModalFilter/ModalFilter';
import PickingListItem from '../components/PickingListItem/PickingListItem';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import BottomAction from '../components/BottomAction/BottomAction';
import {isAxiosError} from 'axios';
import APIURL from '../API/APIURL';
import IconFilter from '../components/IconFilter/IconFilter';
import Gap from '../components/Gap';
import IconCamera from '../components/IconCamera/IconCamera';
import Globalstyle from '../style/globalstyle';

export default function PickingList({navigation, route}) {
  const data = route.params;
  // console.log('picking list', data?.qrCode);

  const [modalFilter, setModalFilter] = useState(false);
  const [pickingData, setPickingData] = useState([]);
  const [checkedItems, setCheckedItems] = useState([]);
  const [selectAll, setSelectAll] = useState(false);

  const [loadingData, setLoadingData] = useState(false);

  const [sortOption, setSortOption] = useState('A-Z');
  const [sortField, setSortField] = useState('Nomor Packing');

  const date = new Date();
  const todaysDate = date.toISOString().split('T')[0];

  const lastWeek = new Date(date);
  lastWeek.setDate(lastWeek.getDate() - 7);
  const lastWeekDate = lastWeek.toISOString().split('T')[0];

  const GetPickingListData = async () => {
    setLoadingData(true);
    try {
      const response = await APIURL.post(
        '/pickinglistsummary/list',
        {
          CompanyCode: '103070000',
          StartDate: todaysDate,
          EndDate: todaysDate,
          LastUpdateDate: '',
          PickingListDocNo: '',
          PickingListSysNo: '',
          SoDocNo: '',
          SoSysNo: '',
          WhsGroup: '',
          WhsCode: '',
          ProfitCenter: '',
          Status: '',
          DealerRepCode: '',
          UserInfo: [
            {
              LoginID: '38834',
              Password: 'P4ssw0rd-01',
            },
          ],
        },
        {
          headers: {
            id: 'hmsi',
            Pwd: 'hmsi:hmsipassword123',
            ProcFlag: 'GetPickingListSummaryRegister',
          },
        },
      );
      // console.log(response.data.GetPickingListSummaryRegisterResult);
      setPickingData(response.data.GetPickingListSummaryRegisterResult);
      setLoadingData(false);
    } catch (error) {
      setLoadingData(false);

      if (isAxiosError(error)) {
        console.log('error axios', error.response.data);
      }
      console.log(error);
    }
  };

  const sortData = (data, field, order) => {
    return data.sort((a, b) => {
      const valA =
        field === 'Tanggal Packing' ? new Date(a.PackListDate) : a.CustomerName;
      const valB =
        field === 'Tanggal Packing' ? new Date(b.PackListDate) : b.CustomerName;
      if (order === 'A-Z') return valA > valB ? 1 : -1;
      else return valA < valB ? 1 : -1;
    });
  };

  useEffect(() => {
    GetPickingListData();
  }, []);

  useEffect(() => {
    if (sortField && sortOption) {
      const sortedData = sortData([...pickingData], sortField, sortOption);
      setPickingData(sortedData);
    }
  }, [sortOption, sortField]);

  const handleSelectFilter = (selectedSortOption, selectedSortField) => {
    setSortOption(selectedSortOption);
    setSortField(selectedSortField);
    setModalFilter(false);
  };

  // const handleCheckItem = itemId => {
  //   setCheckedItems(prevCheckedItems => {
  //     if (prevCheckedItems.includes(itemId)) {
  //       return prevCheckedItems.filter(id => id !== itemId);
  //     } else {
  //       return [...prevCheckedItems, itemId];
  //     }
  //   });
  // };

  const handleCheckItem = itemId => {
    setCheckedItems(prevCheckedItems => {
      const updatedCheckedItems = prevCheckedItems.includes(itemId)
        ? prevCheckedItems.filter(id => id !== itemId)
        : [...prevCheckedItems, itemId];

      return updatedCheckedItems;
    });
  };

  const handleNavigateToKonfirmasiItem = () => {
    const checkedItemsData = pickingData.filter(item =>
      checkedItems.includes(item.PickingListDocNo),
    );

    navigation.navigate('KonfirmasiItem', {checkedItemsData});
  };

  const handleSelectAll = () => {
    if (selectAll) {
      setCheckedItems([]);
    } else {
      const allItemIds = pickingData.map(item => item.PickingListDocNo);
      setCheckedItems(allItemIds);
    }
    setSelectAll(!selectAll);
  };

  useEffect(() => {
    if (checkedItems.length === pickingData.length) {
      setSelectAll(true);
    } else {
      setSelectAll(false);
    }
  }, [checkedItems, pickingData]);

  return (
    <View style={{backgroundColor: 'white', flex: 1}}>
      <HeaderBar onPress={() => navigation.goBack()} />

      {/* pakcing stats */}
      <View style={{marginTop: 20, marginBottom: 12, marginHorizontal: 26}}>
        <PackingStats currentStep={1} />
      </View>

      {/* serachbar */}
      <View
        style={{
          marginHorizontal: 16,
          marginBottom: 0,
          flexDirection: 'row',
          alignItems: 'center',
        }}>
        <View style={{flex: 1}}>
          <SearchBar />
        </View>
        <View style={{marginHorizontal: 16}}>
          <IconCamera onPress={() => navigation.navigate('QRCodeScanner')} />
        </View>
        <View>
          <IconFilter onPress={() => setModalFilter(true)} />
        </View>
      </View>

      {/* modal filter */}
      <View>
        <ModalFilter
          noSalesOrder={true}
          visible={modalFilter}
          onPressVisible={() => setModalFilter(false)}
          onSelectFilter={handleSelectFilter}
        />
      </View>

      {/* picking list Item */}
      <View style={{marginHorizontal: 16}}>
        {loadingData ? (
          <View>
            <Gap height={30} />
            <ActivityIndicator size={'large'} color={Globalstyle.redColor} />
          </View>
        ) : (
          <PickingListItem
            onCheckItem={handleCheckItem}
            checkedItems={checkedItems}
            data={pickingData}
          />
        )}
      </View>

      {/* Bottom Action */}
      <View style={styles.botAction}>
        <BottomAction
          checkBox={true}
          textTotal={true}
          totalChecked={checkedItems.length}
          onPress={handleNavigateToKonfirmasiItem}
          selectAll={selectAll}
          onSelectAll={handleSelectAll}
          textAction={'Next'}
          Arrow={true}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  botAction: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: hp(9),
    backgroundColor: 'white',
    paddingHorizontal: wp(4),
    paddingVertical: hp(1.5),
  },
});
