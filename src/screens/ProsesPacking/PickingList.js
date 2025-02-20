import React, {useContext, useEffect, useState} from 'react';
import {
  ActivityIndicator,
  Alert,
  BackHandler,
  Modal,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import HeaderBar from '../../components/HeaderBar/HeaderBar';
import PackingStats from '../../components/PackingStats/PackingStats';
import SearchBar from '../../components/SearchBar/SearchBar';
import ModalFilter from '../../components/ModalFilter/ModalFilter';
import PickingListItem from '../../components/PickingListItem/PickingListItem';
import BottomAction from '../../components/BottomAction/BottomAction';
import IconFilter from '../../components/IconFilter/IconFilter';
import IconCamera from '../../components/IconCamera/IconCamera';
import Gap from '../../components/Gap';
import Globalstyle from '../../style/globalstyle';
import APIURL from '../../API/APIURL';
import APIUserInfo from '../../API/APIUserInfo';
import APIHeaders from '../../API/APIHeaders';
import {isAxiosError} from 'axios';
import ModalCamera from '../../components/ModalCamera/ModalCamera';
import SkeletonLoaderPicking from '../../components/SkeletonLoader/SkeletonLoaderPicking';
import Toast from 'react-native-toast-message';
import EncryptedStorage from 'react-native-encrypted-storage';
import BaseApi from '../../API/BaseApi';
import {GlobalContext} from '../../context/GlobalContext';
import {useFocusEffect} from '@react-navigation/native';

export default function PickingList({navigation}) {
  const [modalFilter, setModalFilter] = useState(false);
  const [pickingData, setPickingData] = useState([]);
  const [originalData, setOriginalData] = useState([]);
  const [checkedItems, setCheckedItems] = useState([]);
  const [exitModalVisible, setExitModalVisible] = useState(false);
  const [loadingData, setLoadingData] = useState(false);
  const [sortOption, setSortOption] = useState('A-Z');
  const [sortField, setSortField] = useState('PickingListDocNo');
  const [searchQuery, setSearchQuery] = useState('');

  const todaysDate = new Date().toISOString().split('T')[0];

  // console.log(JSON.stringify(pickingData, null, 2));

  const reorderData = (data, checkedItems) => {
    const checked = data.filter(item =>
      checkedItems.includes(item.PickingListDocNo),
    );

    const sameSoDocItems = data.filter(
      item =>
        !checkedItems.includes(item.PickingListDocNo) &&
        checked.some(checkedItem => checkedItem.SoDocNo === item.SoDocNo),
    );

    const otherItems = data.filter(
      item =>
        !checkedItems.includes(item.PickingListDocNo) &&
        !sameSoDocItems.includes(item),
    );

    return [...checked, ...sameSoDocItems, ...otherItems];
  };

  const sortData = (data, field, order) => {
    return data.sort((a, b) => {
      let valA, valB;

      if (field === 'PickingListDate') {
        valA = new Date(a.PickingListDate);
        valB = new Date(b.PickingListDate);
      } else if (field === 'PickingListDocNo') {
        valA = a.PickingListDocNo.toLowerCase();
        valB = b.PickingListDocNo.toLowerCase();
      } else if (field === 'SoDocNo') {
        valA = a.SoDocNo.toLowerCase();
        valB = b.SoDocNo.toLowerCase();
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

  const handleSelectFilter = (selectedSortOption, selectedSortField) => {
    setSortOption(selectedSortOption);
    setSortField(selectedSortField);
    setModalFilter(false);
  };

  const {warehouseAuth} = useContext(GlobalContext);
  const userWhGroup = warehouseAuth.map(item => item.WHGroup);
  const userWhCode = warehouseAuth.map(item => item.WHCode);

  const getPickingListData = async () => {
    setLoadingData(true);
    try {
      const token = await EncryptedStorage.getItem('token');
      const userToken = JSON.parse(token);
      const response = await BaseApi.get('/picking-list-summary', {
        headers: {
          Authorization: `Bearer ${userToken.accessToken}`,
        },
      });

      const fetchedData =
        response.data.picking_list
          .GetOustandingPickingListSummaryRegisterResult;

      // Filter berdasarkan userWhGroup dan userWhCode
      const filterWhGroupCode = fetchedData?.filter(
        item => userWhGroup.includes(item.WhGroupCode), // Cek apakah WhGroupCode ada dalam userWhGroup
      );

      const filterWhCode = filterWhGroupCode?.filter(
        item => userWhCode.includes(item.WhCode), // Cek apakah WhCode ada dalam userWhCode
      );

      // Filter PR yang tidak bernilai 'True'
      const filterPRData = filterWhCode.filter(item => item.PR !== 'True');

      setOriginalData(filterPRData);
      setPickingData(
        reorderData(
          sortData(filterPRData, 'PickingListDate', 'A-Z'),
          checkedItems,
        ),
      );

      setLoadingData(false);
    } catch (error) {
      setLoadingData(false);
      console.log(error);
    }
  };

  useEffect(() => {
    getPickingListData();
  }, []);

  useFocusEffect(
    React.useCallback(() => {
      const backAction = () => {
        if (checkedItems.length > 0) {
          setExitModalVisible(true);
          return true; // Mencegah keluar langsung
        }
        return false; // Jika tidak ada item yang diceklis, lanjutkan keluar
      };

      const backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        backAction,
      );

      return () => backHandler.remove(); // Cleanup saat unmount
    }, [checkedItems]),
  );

  useEffect(() => {
    if (sortField && sortOption) {
      setPickingData(
        reorderData(
          sortData([...pickingData], sortField, sortOption),
          checkedItems,
        ),
      );
    }
  }, [sortOption, sortField]);

  const [scanQRData, setScanQRData] = useState('');

  useEffect(() => {
    if (scanQRData) {
      Toast.show({
        type: 'success',
        text1: 'QR Code Berhasil Discan',
        text2: `Nomor Picking List : ${scanQRData}`,
        visibilityTime: 4000,
      });
      // Cari item yang discan
      const scannedItem = pickingData.find(
        item => item.PickingListDocNo === scanQRData,
      );

      // Jika item tidak ditemukan, tampilkan pesan error
      if (!scannedItem) {
        Toast.show({
          type: 'error',
          text1: 'Data Tidak Tersedia',
          text2: ` Nomor Picking List : ${scanQRData}`,
          text2Style: {flexWrap: 'nowrap', maxWidth: wp('80%')},
          visibilityTime: 4000,
        });
        return; // Hentikan eksekusi jika item tidak ditemukan
      }

      // Validasi: Periksa apakah `SoDocNo` dari item yang discan cocok dengan yang sudah di-checked
      const checkedSoDocNos = checkedItems.map(checkedId => {
        const checkedItem = pickingData.find(
          item => item.PickingListDocNo === checkedId,
        );
        return checkedItem?.SoDocNo;
      });

      const hasDifferentSoDocNo = checkedSoDocNos.some(
        soDocNo => soDocNo && soDocNo !== scannedItem.SoDocNo,
      );

      if (hasDifferentSoDocNo) {
        Toast.show({
          type: 'error',
          text1: 'Validasi Gagal',
          text2: 'Item yang discan tidak memiliki Nomor SO yang sama',
          visibilityTime: 4000,
        });
        return; // Jangan lanjutkan proses jika validasi gagal
      }

      // Sorting sesuai dengan kebutuhan (scan item, SoDocNo yang sama, sisanya)
      const sortedData = [
        scannedItem,
        ...pickingData.filter(
          item =>
            item.SoDocNo === scannedItem.SoDocNo &&
            item.PickingListDocNo !== scanQRData,
        ),
        ...pickingData.filter(item => item.SoDocNo !== scannedItem.SoDocNo),
      ];

      setPickingData(sortedData);

      // Update `checkedItems` setelah validasi berhasil
      setCheckedItems(prev => {
        if (prev.includes(scanQRData)) {
          return prev.filter(item => item !== scanQRData);
        } else {
          return [...prev, scanQRData];
        }
      });
    }

    setScanQRData('');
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
      const matched = [];
      const unmatched = [];

      originalData.forEach(item => {
        const formatDated = formatDate(item.PickingListDate);
        const isMatch =
          item.PickingListDocNo.toLowerCase().includes(query.toLowerCase()) ||
          item.CustomerName.toLowerCase().includes(query.toLowerCase()) ||
          item.TransactionName.toLowerCase().includes(query.toLowerCase()) ||
          item.SoDocNo.toLowerCase().includes(query.toLowerCase()) ||
          formatDated.toLowerCase().includes(query.toLowerCase()) ||
          item.WhCode.toLowerCase().includes(query.toLowerCase());

        if (isMatch) {
          matched.push(item);
        } else {
          // unmatched.push(item);
        }
      });

      setPickingData(reorderData([...matched, ...unmatched], checkedItems));
    } else {
      setPickingData(reorderData([...originalData], checkedItems));
    }
  };

  const [modalCameraVisible, setModalCameraVisible] = useState(false);
  // console.log(checkedItems);
  const [resetTrigger, setResetTrigger] = useState(0);
  const handleRefresh = () => setResetTrigger(prev => prev + 1);

  return (
    <SafeAreaView style={{backgroundColor: 'white', flex: 1}}>
      <HeaderBar
        onPress={() => {
          if (checkedItems.length > 0) {
            setExitModalVisible(true);
          } else {
            navigation.goBack();
          }
        }}
      />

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
          <SearchBar
            editable={!loadingData}
            value={searchQuery}
            onChangeText={filterDataBySearch}
          />
        </View>
        <View style={{marginHorizontal: wp(4)}}>
          <IconCamera
            disabled={loadingData}
            onPress={() => setModalCameraVisible(true)}
          />
        </View>
        <View>
          <IconFilter
            disabled={loadingData}
            onPress={() => setModalFilter(true)}
          />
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
        pickListDate={true}
        resetTrigger={resetTrigger}
      />

      <View style={styles.pickingListContainer}>
        {loadingData ? (
          <View>
            <Gap height={wp(3)} />
            <SkeletonLoaderPicking />
          </View>
        ) : (
          <PickingListItem
            onCheckItem={itemId => {
              setCheckedItems(prev => {
                const isAlreadyChecked = prev.includes(itemId);
                const selectedItem = pickingData.find(
                  item => item.PickingListDocNo === itemId,
                );

                if (!isAlreadyChecked) {
                  // Validasi SoDocNo
                  const checkedSoDocNos = prev.map(checkedId => {
                    const checkedItem = pickingData.find(
                      item => item.PickingListDocNo === checkedId,
                    );
                    return checkedItem?.SoDocNo;
                  });

                  const hasDifferentSoDocNo = checkedSoDocNos.some(
                    soDocNo => soDocNo && soDocNo !== selectedItem.SoDocNo,
                  );

                  if (hasDifferentSoDocNo) {
                    Toast.show({
                      type: 'error',
                      text1: 'Validasi Gagal',
                      text2:
                        'Nomor Picking List harus berasal dari Nomor SO yang sama',
                    });
                    return prev; // Jangan lanjutkan jika validasi gagal
                  }

                  // Sorting data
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
                  return [...prev, itemId];
                } else {
                  return prev.filter(id => id !== itemId);
                }
              });
            }}
            checkedItems={checkedItems}
            data={pickingData}
            onRefresh={() => {
              getPickingListData();
              setSearchQuery('');
              handleRefresh();
              setSortField('PickingListDate');
              setSortOption('A-Z');
            }}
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
          textAction="Next"
          Arrow={true}
        />
      </View>
      <Modal animationType="fade" transparent={true} visible={exitModalVisible}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <View
              style={{
                marginBottom: wp(3),
              }}>
              <Text style={styles.modalTextHeader}>Konfirmasi</Text>
            </View>
            <Text style={styles.modalText}>
              Apakah anda yakin ingin kembali? Perubahan yang sudah dilakukan
              tidak akan disimpan
            </Text>
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => {
                  setExitModalVisible(false);
                  navigation.goBack();
                }}>
                <Text
                  style={[
                    styles.buttonText,
                    {color: Globalstyle.blackColor, fontWeight: '400'},
                  ]}>
                  Kembali
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.confirmButton}
                onPress={() => setExitModalVisible(false)}>
                <Text style={styles.buttonText}>Tetap Di halaman</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    width: wp(80),
    padding: wp(5),
    backgroundColor: 'white',
    borderRadius: wp(2.5),
  },
  modalTextHeader: {
    fontSize: wp(4),
    marginBottom: wp(3),
    textAlign: 'center',
    fontWeight: 'bold',
    color: Globalstyle.blackColor,
  },
  modalText: {
    fontSize: wp(4),
    marginBottom: wp(8),
    textAlign: 'center',
    color: Globalstyle.blackColor,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  cancelButton: {
    flex: 1,
    padding: wp(3),
    alignItems: 'center',
    borderColor: Globalstyle.lightGreyColor,
    borderWidth: wp(0.25),
    borderRadius: wp(3),
    marginRight: wp(1.5),
  },
  confirmButton: {
    flex: 1,
    padding: wp(3),
    alignItems: 'center',
    backgroundColor: Globalstyle.redColor,
    borderRadius: wp(3),
    marginLeft: wp(1.5),
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: wp(3),
    fontWeight: '600',
  },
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
