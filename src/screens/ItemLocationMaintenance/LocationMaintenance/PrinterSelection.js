import {
  ActivityIndicator,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useContext, useEffect, useState} from 'react';
import Globalstyle from '../../../style/globalstyle';
import HeaderBar from '../../../components/HeaderBar/HeaderBar';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import Gap from '../../../components/Gap';
import {Checkbox} from 'react-native-paper';
import SearchBar from '../../../components/ItemLocation/LocationMaintenance/SearchBar';
import IconFilter from '../../../components/ItemLocation/LocationMaintenance/IconFilter';
import ModalFilterGudang from '../../../components/ItemLocation/LocationMaintenance/ModalFilterGudang';
import {GlobalContext} from '../../../context/GlobalContext';
import DataItemLocation from '../../../components/ItemLocation/LocationMaintenance/DataItemLocation';
import DataLocationPrint from '../../../components/ItemLocation/LocationMaintenance/DataLocationPrint';
import axios from 'axios';
import BottomActionPrint from '../../../components/ItemLocation/LocationMaintenance/BottomActionPrint';
import SkeletonLoaderPrintSelectedItemLocation from '../../../components/SkeletonLoader/SkeletonLoaderPrintSelectedItemLocation';
import EncryptedStorage from 'react-native-encrypted-storage';
import BaseApi from '../../../API/BaseApi';
import Toast from 'react-native-toast-message';

export default function PrinterSelection({navigation}) {
  const [selectedOption, setSelectedOption] = useState('');
  const [selectAll, setSelectAll] = useState(false);
  const [modalFilterVisible, setModalFilterVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [dataLocation, setDataLocation] = useState([]);
  const [selectedData, setSelectedData] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [originalDataLocation, setOriginalDataLocation] = useState([]);
  const [checkedItems, setCheckedItems] = useState({});
  const [selectedWhCode, setSelectedWhCode] = useState('RP000');

  const {warehouseAuth, userProfile} = useContext(GlobalContext);

  const getData = async whCode => {
    setLoading(true);
    try {
      const token = await EncryptedStorage.getItem('token');
      const userToken = JSON.parse(token);
      const response = await BaseApi.post(
        '/warehouse-location-item',
        {
          CompanyCode: `${userProfile[0].CompanyCode}`,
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
        {headers: {Authorization: `Bearer ${userToken.accessToken}`}},
      );
      const dataRaw = response.data.GetWarehouseLocationItemResult;
      const data = dataRaw.filter(item => item.IsStockOpname === '0');
      const sortedData = [...data].sort((a, b) => {
        return a.LocationCode.toLowerCase().localeCompare(
          b.LocationCode.toLowerCase(),
        );
      });

      const addPropData = sortedData.map(item => ({
        ...item,
        checked: false,
      }));

      setDataLocation(addPropData);
      setOriginalDataLocation(addPropData);
      setLoading(false);
      return sortedData;
    } catch (error) {
      setLoading(false);
      console.log(error);
      return [];
    }
  };

  useEffect(() => {
    getData(selectedWhCode);
  }, []);

  useEffect(() => {
    if (selectedOption === 'Semua Label' || selectedOption === 'Label Item') {
      const data = dataLocation.filter(item => item.ItemCode !== '');
      setDataLocation(data);
      setSearchQuery('');
    } else if (selectedOption === 'Label Lokasi') {
      setDataLocation(originalDataLocation);
      setSearchQuery('');
    }
  }, [selectedOption]);

  const handleChecked = locationCode => {
    if (selectedOption === '') {
      Toast.show({
        type: 'error',
        text1: 'Silahkan pilih opsi cetak label terlebih dahulu',
      });
      return;
    }
    setCheckedItems(prev => {
      const newCheckedItems = {
        ...prev,
        [locationCode]: !prev[locationCode],
      };

      setDataLocation(prevData => {
        const updatedData = prevData.map(item => ({
          ...item,
          checked: newCheckedItems[item.LocationCode] || false,
        }));

        const newSelectedData = updatedData.filter(item => item.checked);
        setSelectedData(newSelectedData);

        setSelectAll(newSelectedData.length === prevData.length);

        return updatedData;
      });

      return newCheckedItems;
    });
  };

  const toggleSelectAll = () => {
    const newSelectAll = !selectAll;
    setSelectAll(newSelectAll);

    setDataLocation(prevData => {
      const updatedData = prevData.map(item => ({
        ...item,
        checked: newSelectAll,
      }));

      setSelectedData(newSelectAll ? updatedData : []);

      setCheckedItems(
        Object.fromEntries(
          updatedData.map(item => [item.LocationCode, newSelectAll]),
        ),
      );

      return updatedData;
    });
  };

  useEffect(() => {
    if (dataLocation.length > 0) {
      setSelectAll(selectedData.length === dataLocation.length);
    }
  }, [selectedData, dataLocation]);

  const handleSearch = query => {
    setSearchQuery(query);
    const normalize = str => str.toLowerCase().replace(/[^a-z0-9]/g, '');

    const normalizedQuery = normalize(query);

    const newData = dataLocation;

    if (query.trim() === '') {
      setDataLocation(
        newData.map(item => ({
          ...item,
          checked: checkedItems[item.LocationCode] || false,
        })),
      );
    } else {
      const filteredData = newData
        .filter(item => {
          const normalizedLocationCode = normalize(item.LocationCode);
          const normalizedItemCode = item.ItemCode
            ? normalize(item.ItemCode)
            : '';
          return (
            normalizedLocationCode.includes(normalizedQuery) ||
            normalizedItemCode.includes(normalizedQuery)
          );
        })
        .map(item => ({
          ...item,
          checked: checkedItems[item.LocationCode] || false,
        }));

      setDataLocation(filteredData);
    }
  };

  useEffect(() => {
    handleSearch(searchQuery);
  }, [searchQuery]);

  return (
    <SafeAreaView style={Globalstyle.safeAreaViewBackground}>
      <HeaderBar
        title="Printer Selection"
        onPress={() => navigation.goBack()}
      />
      {/* opsi cetak label */}
      <View
        style={{
          marginTop: hp(2),
          marginBottom: hp(1),
          marginHorizontal: wp(4),
          borderBottomWidth: wp(0.25),
          borderBottomColor: Globalstyle.lightGreyColor,
        }}>
        <View style={{marginBottom: hp(2)}}>
          <Text style={[Globalstyle.text12700, styles.textBlack]}>
            Cetak Label
          </Text>
        </View>
        <TouchableOpacity
          onPress={() => setSelectedOption('Semua Label')}
          style={
            selectedOption === 'Semua Label'
              ? styles.printOptionSelected
              : styles.printOption
          }>
          <Text style={[Globalstyle.text12400, styles.textBlack]}>
            Cetak Semua Label
          </Text>
          <View
            style={
              selectedOption === 'Semua Label'
                ? styles.radioBtnSelected
                : styles.radioBtn
            }>
            {selectedOption === 'Semua Label' && (
              <View style={styles.radioBtnDotSelected} />
            )}
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setSelectedOption('Label Lokasi')}
          style={
            selectedOption === 'Label Lokasi'
              ? styles.printOptionSelected
              : styles.printOption
          }>
          <Text style={[Globalstyle.text12400, styles.textBlack]}>
            Cetak Label Lokasi
          </Text>
          <View
            style={
              selectedOption === 'Label Lokasi'
                ? styles.radioBtnSelected
                : styles.radioBtn
            }>
            {selectedOption === 'Label Lokasi' && (
              <View style={styles.radioBtnDotSelected} />
            )}
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setSelectedOption('Label Item')}
          style={
            selectedOption === 'Label Item'
              ? styles.printOptionSelected
              : styles.printOption
          }>
          <Text style={[Globalstyle.text12400, styles.textBlack]}>
            Cetak Label Item
          </Text>
          <View
            style={
              selectedOption === 'Label Item'
                ? styles.radioBtnSelected
                : styles.radioBtn
            }>
            {selectedOption === 'Label Item' && (
              <View style={styles.radioBtnDotSelected} />
            )}
          </View>
        </TouchableOpacity>
      </View>

      {/* pilih yang mau di cetak  */}
      <View
        style={{
          marginHorizontal: wp(4),
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: hp(1),
          // backgroundColor: Globalstyle.redColor,
        }}>
        <View style={{alignItems: 'center', flexDirection: 'row'}}>
          <Checkbox
            status={selectAll === true ? 'checked' : 'unchecked'}
            onPress={toggleSelectAll}
            color={Globalstyle.greenColor}
            uncheckedColor={Globalstyle.lightGreyColor}
            disabled={dataLocation.length === 0}
          />
          <Text style={[Globalstyle.text12700, styles.textBlack]}>
            Pilih Semua Data
          </Text>
        </View>
        <Text style={[Globalstyle.text12700, styles.textBlack]}>
          Data Terpilih {selectedData.length}
        </Text>
      </View>

      {/* search bar dan icon filter */}
      <View
        style={{
          marginHorizontal: wp(4),
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: hp(2),
        }}>
        <SearchBar
          placeholder="Cari Data"
          width={wp(82)}
          value={searchQuery}
          onChangeText={handleSearch}
          editable={selectedOption === '' ? false : true}
        />
        <IconFilter
          disabled={false}
          onPress={() => {
            setModalFilterVisible(true);
          }}
        />
      </View>

      {/* modal filter gudang */}
      <ModalFilterGudang
        visible={modalFilterVisible}
        onPressVisible={() => {
          setModalFilterVisible(false);
        }}
        dataGudang={warehouseAuth}
        selectedWhCode={selectedWhCode}
        onPressAction={item => {
          setSelectedWhCode(item);
          getData(`${item}`);
        }}
      />

      {/* data itemlocation */}
      <View style={{marginHorizontal: wp(4)}}>
        {loading ? (
          <SkeletonLoaderPrintSelectedItemLocation />
        ) : (
          <DataLocationPrint
            data={dataLocation.map(item => ({
              ...item,
              checked: checkedItems[item.LocationCode] || false,
            }))}
            onChecked={handleChecked}
            selectAll={selectAll}
          />
        )}
      </View>

      {/* bottom action */}
      {dataLocation.length > 0 && (
        <View style={{position: 'absolute', bottom: 0, width: '100%'}}>
          <BottomActionPrint
            onPressBack={() => navigation.goBack()}
            onPressAction={() =>
              navigation.navigate('PreviewPrinter', {
                selectedOption: selectedOption,
                selectedData: selectedData,
              })
            }
            printDisabled={selectedData.length > 0 && selectedOption !== ''}
          />
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  textBlack: {
    color: Globalstyle.blackColor,
  },
  radioBtnDotSelected: {
    padding: wp(1),
    backgroundColor: Globalstyle.redColor,
    borderRadius: 10,
  },
  radioBtnSelected: {
    width: wp(4),
    height: wp(4),
    borderWidth: 1,
    borderRadius: 20,
    borderColor: Globalstyle.redColor,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioBtn: {
    width: wp(4),
    height: wp(4),
    borderWidth: 1,
    borderRadius: 20,
    borderColor: Globalstyle.greyColor,
    justifyContent: 'center',
    alignItems: 'center',
  },
  printOption: {
    marginBottom: hp(2),
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: hp(0.25),
    paddingHorizontal: wp(1),
  },
  printOptionSelected: {
    marginBottom: hp(2),
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: hp(0.25),
    paddingHorizontal: wp(1),
    borderWidth: wp(0.25),
    borderRadius: wp(2),
    alignItems: 'center',
    borderColor: Globalstyle.redColor,
  },
});
