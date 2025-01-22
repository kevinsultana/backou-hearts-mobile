import React, {useEffect, useState} from 'react';
import {
  ActivityIndicator,
  Alert,
  SafeAreaView,
  StyleSheet,
  View,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import HeaderBar from '../components/HeaderBar/HeaderBar';
import PackingStats from '../components/PackingStats/PackingStats';
import SearchBar from '../components/SearchBar/SearchBar';
import ModalFilter from '../components/ModalFilter/ModalFilter';
import PickingListItem from '../components/PickingListItem/PickingListItem';
import BottomAction from '../components/BottomAction/BottomAction';
import IconFilter from '../components/IconFilter/IconFilter';
import IconCamera from '../components/IconCamera/IconCamera';
import Gap from '../components/Gap';
import Globalstyle from '../style/globalstyle';
import APIURL from '../API/APIURL';
import APIUserInfo from '../API/APIUserInfo';
import APIHeaders from '../API/APIHeaders';
import {isAxiosError} from 'axios';
import ModalCamera from '../components/ModalCamera/ModalCamera';

export default function PickingList({navigation, route}) {
  const data = route.params?.qrCode;

  const [modalFilter, setModalFilter] = useState(false);
  const [pickingData, setPickingData] = useState([]);
  const [originalData, setOriginalData] = useState([]);
  const [checkedItems, setCheckedItems] = useState([]);
  const [selectAll, setSelectAll] = useState(false);
  const [loadingData, setLoadingData] = useState(false);
  const [sortOption, setSortOption] = useState('A-Z');
  const [sortField, setSortField] = useState('PickingListDocNo');
  const [searchQuery, setSearchQuery] = useState('');

  const todaysDate = new Date().toISOString().split('T')[0];

  const sortData = (data, field, order) => {
    return data.sort((a, b) => {
      let valA, valB;

      switch (field) {
        case 'PickingListDocNo':
          valA = a.PickingListDocNo.toLowerCase();
          valB = b.PickingListDocNo.toLowerCase();
          break;
        case 'SoDocNo':
          valA = a.SoDocNo.toLowerCase();
          valB = b.SoDocNo.toLowerCase();
          break;
        case 'CustomerName':
          valA = a.CustomerName.toLowerCase();
          valB = b.CustomerName.toLowerCase();
          break;
        case 'Tanggal Packing':
          valA = new Date(a.PickingListDate);
          valB = new Date(b.PickingListDate);
          break;
        default:
          valA = a[field];
          valB = b[field];
      }

      return order === 'A-Z' ? (valA > valB ? 1 : -1) : valA < valB ? 1 : -1;
    });
  };

  const handleSelectFilter = (selectedSortOption, selectedSortField) => {
    setSortOption(selectedSortOption);
    setSortField(selectedSortField);
    setModalFilter(false);
  };

  const GetPickingListData = async () => {
    setLoadingData(true);
    try {
      const response = await APIURL.post(
        '/pickinglistsummary/list',
        {
          CompanyCode: '102041000',
          StartDate: '',
          EndDate: '',
          LastUpdateDate: '2015-01-01',
          PickingListDocNo: '',
          PickingListSysNo: '',
          SoDocNo: '',
          SoSysNo: '',
          SoStatus: '20',
          WhsGroup: '',
          WhsCode: '',
          ProfitCenter: '',
          Status: '20',
          DealerRepCode: '',
          UserInfo: [APIUserInfo],
        },
        {
          headers: APIHeaders.APIHeaders.pickingSummary,
        },
      );
      const fetchedData = response.data.GetPickingListSummaryRegisterResult;
      setOriginalData(fetchedData);
      setPickingData(sortData(fetchedData, 'PickingListDocNo', 'A-Z'));
    } catch (error) {
      if (isAxiosError(error)) {
        console.error('Axios Error:', error.response.data);
      } else {
        console.error(error);
      }
    } finally {
      setLoadingData(false);
    }
  };

  useEffect(() => {
    GetPickingListData();
  }, []);

  useEffect(() => {
    if (sortField && sortOption) {
      setPickingData(sortData([...pickingData], sortField, sortOption));
    }
  }, [sortOption, sortField]);

  const [scanQRData, setScanQRData] = useState('');

  useEffect(() => {
    if (scanQRData) {
      Alert.alert('QR Code berhasil di scan', scanQRData);
      const sortQRdata = [
        ...pickingData.filter(item => item.PickingListDocNo === scanQRData),
        ...pickingData.filter(item => item.PickingListDocNo !== scanQRData),
      ];
      setPickingData(sortQRdata);
    }
  }, [scanQRData]);

  const formatDate = date => {
    return new Intl.DateTimeFormat('id-ID', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    }).format(new Date(date));
  };

  // console.log(JSON.stringify(originalData, null, 2));

  const filterDataBySearch = query => {
    setSearchQuery(query);
    if (query) {
      const filtered = originalData.filter(item => {
        const formatDated = formatDate(item.PickingListDate);
        return (
          item.PickingListDocNo.toLowerCase().includes(query.toLowerCase()) ||
          item.CustomerName.toLowerCase().includes(query.toLowerCase()) ||
          item.TransactionName.toLowerCase().includes(query.toLowerCase()) ||
          item.SoDocNo.toLowerCase().includes(query.toLowerCase()) ||
          formatDated.toLowerCase().includes(query.toLowerCase()) ||
          item.WhCode.toLowerCase().includes(query.toLowerCase()) ||
          item.TransactionName.toLowerCase().includes(query.toLowerCase())
        );
      });
      setPickingData(filtered);
    } else {
      setPickingData(originalData);
    }
  };

  const [modalCameraVisible, setModalCameraVisible] = useState(false);
  // console.log(checkedItems);

  return (
    <SafeAreaView style={{backgroundColor: 'white', flex: 1}}>
      <HeaderBar onPress={() => navigation.goBack()} />

      <View style={styles.statsContainer}>
        <PackingStats currentStep={1} />
      </View>

      <View
        style={{
          marginHorizontal: wp(4),
          flexDirection: 'row',
          alignItems: 'center',
        }}>
        <View style={{flex: 1}}>
          <SearchBar value={searchQuery} onChangeText={filterDataBySearch} />
        </View>
        <View style={{marginHorizontal: wp(4)}}>
          <IconCamera onPress={() => setModalCameraVisible(true)} />
        </View>
        <View>
          <IconFilter onPress={() => setModalFilter(true)} />
        </View>
      </View>

      <ModalCamera
        visible={modalCameraVisible}
        onPressVisible={() => setModalCameraVisible(false)}
        scannedData={data => {
          if (data) {
            setScanQRData(data);
          } else {
            console.log('data tidak valid');
          }
        }}
      />

      <ModalFilter
        noSalesOrder={true}
        noPickinglist={true}
        visible={modalFilter}
        onPressVisible={() => setModalFilter(false)}
        onSelectFilter={handleSelectFilter}
      />

      <View style={styles.pickingListContainer}>
        {loadingData ? (
          <View>
            <Gap height={wp(5)} />
            <ActivityIndicator size="large" color={Globalstyle.redColor} />
          </View>
        ) : (
          <PickingListItem
            // onCheckItem={itemId => {
            //   setCheckedItems(prev =>
            //     prev.includes(itemId)
            //       ? prev.filter(id => id !== itemId)
            //       : [...prev, itemId],
            //   );
            // }}
            onCheckItem={itemId => {
              setCheckedItems(prev => {
                const isAlreadyChecked = prev.includes(itemId);
                const updatedCheckedItems = isAlreadyChecked
                  ? prev.filter(id => id !== itemId)
                  : [...prev, itemId];

                if (!isAlreadyChecked) {
                  const selectedItem = pickingData.find(
                    item => item.PickingListDocNo === itemId,
                  );
                  const sameSoDocItems = pickingData.filter(
                    item =>
                      item.SoDocNo === selectedItem.SoDocNo &&
                      item.PickingListDocNo !== itemId,
                  );
                  const otherItems = pickingData.filter(
                    item => item.SoDocNo !== selectedItem.SoDocNo,
                  );

                  setPickingData([
                    selectedItem,
                    ...sameSoDocItems,
                    ...otherItems,
                  ]);
                }

                return updatedCheckedItems;
              });
            }}
            checkedItems={checkedItems}
            data={pickingData}
          />
        )}
      </View>

      <View style={styles.botAction}>
        <BottomAction
          checkBox={true}
          textTotal={true}
          totalChecked={checkedItems.length}
          onPress={() => {
            const checkedItemsData = pickingData.filter(item =>
              checkedItems.includes(item.PickingListDocNo),
            );
            navigation.navigate('KonfirmasiItem', {checkedItemsData});
          }}
          // selectAll={selectAll}
          // onSelectAll={() => {
          //   if (selectAll) {
          //     setCheckedItems([]);
          //   } else {
          //     setCheckedItems(pickingData.map(item => item.PickingListDocNo));
          //   }
          //   setSelectAll(!selectAll);
          // }}
          textAction="Next"
          Arrow={true}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  statsContainer: {
    marginTop: hp(2.5),
    marginBottom: hp(1.5),
    marginHorizontal: wp(6.5),
  },
  pickingListContainer: {
    marginHorizontal: 16,
  },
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
