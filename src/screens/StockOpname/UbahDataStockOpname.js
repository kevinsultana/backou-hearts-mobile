import {StyleSheet, Text, View} from 'react-native';
import React, {useContext, useEffect, useState} from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import HeaderBar from '../../components/HeaderBar/HeaderBar';
import Globalstyle from '../../style/globalstyle';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import SearchBar from '../../components/SearchBar/SearchBar';
import IconCamera from '../../components/IconCamera/IconCamera';
import IconFilter from '../../components/IconFilter/IconFilter';
import ListDataStockOpname from '../../components/StockOpname/ListDataStockOpname';
import axios from 'axios';
import {GlobalContext} from '../../context/GlobalContext';
import ModalEditStockOpname from '../../components/ModalEditStockOpname/ModalEditStockOpname';
import SkeletonLoaderStockOpnameData from '../../components/SkeletonLoader/SkeletonLoaderStockOpnameData';
import ProgressBar from '../../components/ProgressBar/ProgressBar';
import ModalCamera from '../../components/ItemLocation/ModalCameraItemLocation';

export default function UbahDataStockOpname({route, navigation}) {
  const data = route.params.item.item;
  const [listData, setListData] = useState([]);
  const [Loading, setLoading] = useState(false);
  const {userProfile} = useContext(GlobalContext);
  const [modalVisibleStockOpname, setModalVisibleStockOpname] = useState(false);
  const [indexStockOpname, setIndexStockOpname] = useState(null);
  const [modalCamera, setModalCamera] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredData, setFilteredData] = useState([]);

  const getDataRegisterStock = async () => {
    setLoading(true);
    try {
      const response = await axios.post(
        'https://hdcs.hinodms.co.id/restapitest/frontend/web/index.php/stockopname/list',
        {
          CompanyCode: `${userProfile[0]?.CompanyCode}`,
          CreationDatetimeFrom: '',
          CreationDatetimeTo: '',
          LastUpdateDate: '',
          StockOpnameNo: `${data.StockOpnameDocNo}`,
          WhsGroup: '',
          WhsCode: `${data.WhsCode}`,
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
            ProcFlag: 'GetStockOpnameRegister',
            'Content-Type': 'application/json',
          },
        },
      );
      setListData(response.data.GetStockOpnameRegisterResult);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getDataRegisterStock();
  }, []);

  useEffect(() => {
    setFilteredData(listData);
  }, [listData]);

  // console.log(JSON.stringify(listData, null, 2));

  const originalData = listData;
  const data1 = listData.length;
  const data2 = originalData.filter(item => item.IsInputted === '1').length;
  const dataAvg = (data2 / data1) * 100;
  // console.log(data2);

  const openModalStockOpname = index => {
    setModalVisibleStockOpname(true);
    setIndexStockOpname(index);
  };

  // jac90
  // 041001002
  // 00755
  // 003hb
  // 8ev010
  // 421003
  // 87039

  const updateData = async (LocationCode, ItemCode, FoundQty, BrokenQty) => {
    try {
      const response = await axios.post(
        'https://apitest.hinodms.co.id/Request.ashx',
        {
          CompanyCode: `${userProfile[0]?.CompanyCode}`,
          StockOpnameNo: data.StockOpnameDocNo,
          ItemCode: `${ItemCode}`,
          LocationCode: `${LocationCode}`,
          FoundQty: `${FoundQty}`,
          BrokenQty: `${BrokenQty}`,
          ModifiedUserId: `${userProfile[0].ChangeUserId}`,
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
            ProcFlag: 'UpdateStockOpnameDetail',
            'Content-Type': 'application/json',
          },
        },
      );
      return response.data.UpdateStockOpnameDetailResult;
    } catch (error) {
      console.log(error);
    }
  };

  const handleSimpan = async (LocationCode, ItemCode, FoundQty, BrokenQty) => {
    try {
      const response = await updateData(
        LocationCode,
        ItemCode,
        FoundQty,
        BrokenQty,
      );
      if (response.StatusCode == '200') {
        setModalVisibleStockOpname(false);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleSimpanLanjut = async (
    LocationCode,
    ItemCode,
    FoundQty,
    BrokenQty,
  ) => {
    try {
      const response = await updateData(
        LocationCode,
        ItemCode,
        FoundQty,
        BrokenQty,
      );
      if (response.StatusCode == '200') {
        const nextIndex = indexStockOpname + 1;
        if (nextIndex < listData.length) {
          setIndexStockOpname(nextIndex);
        } else {
          setModalVisibleStockOpname(false);
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleSebelumnya = () => {
    const prevIndex = indexStockOpname - 1;
    if (prevIndex >= 0) {
      setIndexStockOpname(prevIndex);
    } else {
      setModalVisibleStockOpname(false);
    }
  };

  const handleSearch = text => {
    setSearchQuery(text);
    if (text.trim() === '') {
      setFilteredData(listData);
      return;
    }

    const filtered = listData.filter(item =>
      `${item.ItemCode} ${item.ItemDesc} ${item.LocationCode}`
        .toLowerCase()
        .includes(text.toLowerCase()),
    );
    setFilteredData(filtered);
  };

  const formatTanggal = dateString => {
    const date = new Date(dateString);
    return {
      day: date.getDate(),
      month: date.toLocaleString('id-ID', {month: 'long'}),
      year: date.getFullYear(),
    };
  };

  const from = formatTanggal(data.ExecutionDateFrom);
  const to = formatTanggal(data.ExecutionDateTo);

  let fromToTanggal = '';
  if (from.month === to.month && from.year === to.year) {
    fromToTanggal = `${from.day} - ${to.day} ${from.month} ${from.year}`;
  } else if (from.month !== to.month && from.year === to.year) {
    fromToTanggal = `${from.day} ${from.month} - ${to.day} ${to.month} ${from.year}`;
  } else {
    fromToTanggal = `${from.day} ${from.month} ${from.year} - ${to.day} ${to.month} ${to.year}`;
  }

  return (
    <SafeAreaView style={Globalstyle.safeAreaViewBackground}>
      <HeaderBar title={'Stock Opname'} onPress={() => navigation.goBack()} />
      <View style={styles.containerHeader}>
        <Text style={[Globalstyle.text16700, styles.textBlack]}>
          {data.StockOpnameDocNo}
        </Text>
        <Text style={[Globalstyle.text12400, styles.textBlack]}>
          {data.WhsCode} - {data.WhsGroupDesc}
        </Text>
        <Text style={[Globalstyle.text12400, styles.textBlack]}>
          {fromToTanggal}
        </Text>
        <ProgressBar data1={data1} data2={data2} dataAvg={dataAvg} />
      </View>

      <View style={styles.searchContainer}>
        <View style={styles.flex1}>
          <SearchBar
            editable={!Loading}
            value={searchQuery}
            onChangeText={handleSearch}
          />
        </View>
        <View style={styles.iconMargin}>
          <IconFilter disabled={Loading} />
        </View>
        <View>
          <IconCamera disabled={Loading} onPress={() => setModalCamera(true)} />
        </View>
      </View>

      {Loading && <SkeletonLoaderStockOpnameData />}
      <View style={styles.dataContainer}>
        <ListDataStockOpname
          data={filteredData}
          onPressEdit={i => openModalStockOpname(i)}
          LihatData={true}
        />
      </View>

      <ModalEditStockOpname
        visible={modalVisibleStockOpname}
        data={listData[indexStockOpname]}
        onRequestClose={() => setModalVisibleStockOpname(false)}
        onPressSebelumnya={handleSebelumnya}
        onPressSimpanLanjut={handleSimpanLanjut}
        onPressSimpan={handleSimpan}
      />

      <ModalCamera
        visible={modalCamera}
        onPressVisible={() => setModalCamera(false)}
        scannedData={scanData => handleSearch(scanData)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  textBlack: {
    color: Globalstyle.blackColor,
  },
  containerHeader: {
    margin: wp(4),
    gap: hp(0.5),
  },
  searchContainer: {
    marginHorizontal: wp(4),
    flexDirection: 'row',
    alignItems: 'center',
  },
  flex1: {
    flex: 1,
  },
  iconMargin: {
    marginHorizontal: wp(4),
  },
  dataContainer: {
    margin: wp(4),
  },
});
