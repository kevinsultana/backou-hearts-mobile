import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useContext, useEffect, useState} from 'react';
import axios from 'axios';
import {GlobalContext} from '../../../context/GlobalContext';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Globalstyle from '../../../style/globalstyle';
import ModalPilihGudang from '../../../components/ItemLocation/Dashboard/ModalPilihGudang';
import DataDetailDashboard from '../../../components/ItemLocation/Dashboard/DataDetailDashboard';
import Gap from '../../../components/Gap';
import SkeletonLoaderDashboard from '../../../components/ItemLocation/Dashboard/SkeletonLoaderDashboard';
import IconFilter from '../../../components/ItemLocation/Dashboard/IconFilter';
import EncryptedStorage from 'react-native-encrypted-storage';
import BaseApi from '../../../API/BaseApi';
import Icon from 'react-native-vector-icons/Ionicons';
export default function Dashboard({onPressNavigate}) {
  const {userProfile} = useContext(GlobalContext);

  const [modalPilihGudang, setModalPilihGudang] = useState(false);

  const [warehouseData, setWarehouseData] = useState([]);
  const [dataDashboard, setdataDashboard] = useState([]);
  const [WHCode, setWHCode] = useState('RP000');
  const [loading, setLoading] = useState(false);

  const getData = async WHCode => {
    setLoading(true);
    try {
      // const token = await EncryptedStorage.getItem('token');
      // const userToken = JSON.parse(token);
      // const response = await BaseApi.get(
      //   '/warehouse_location_item_summary',
      //   {
      //     CompanyCode: `${userProfile[0].CompanyCode}`,
      //     WarehouseGroup: '',
      //     WarehouseCode: `${WHCode}`,
      //     IsStockOpname: '0',
      //     UserInfo: [
      //       {
      //         LoginID: 'MYHINO001',
      //         Password: 'password123',
      //       },
      //     ],
      //   },
      //   {
      //     headers: {
      //       Authorization: `Bearer ${userToken.accessToken}`,
      //     },
      //   },
      // );
      const response = await axios.post(
        'https://hdcs.hinodms.co.id/restapitest/frontend/web/index.php/warehouselocationitemsummary/list',
        {
          CompanyCode: `${userProfile[0].CompanyCode}`,
          WarehouseGroup: '',
          WarehouseCode: `${WHCode}`,
          IsStockOpname: '0',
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
            ProcFlag: 'GetWarehouseLocationItemSummary',
            'Content-Type': 'application/json',
          },
        },
      );
      const data = response.data.GetWarehouseLocationItemSummaryResult;
      setdataDashboard(data);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.log(error);
    }
  };

  const getWarehouseData = async () => {
    try {
      const response = await axios.post(
        'https://hdcs.hinodms.co.id/restapitest/frontend/web/index.php/warehousemaster/list',
        {
          CompanyCode: `${userProfile[0].CompanyCode}`,
          WarehouseGroup: '',
          WarehouseCode: '',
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
            ProcFlag: 'GetWarehouseMaster',
            'Content-Type': 'application/json',
          },
        },
      );
      const data = response.data.GetWarehouseMasterResult;
      setWarehouseData(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getWarehouseData();
  }, []);

  useEffect(() => {
    getData(WHCode);
  }, [WHCode]);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
        <Text style={[Globalstyle.text12400, styles.textBlack]}>
          Item Location Overview
        </Text>

        <View style={{flexDirection: 'row', alignItems: 'center', gap: wp(4)}}>
          <TouchableOpacity onPress={() => getData(WHCode)} disabled={loading}>
            <Icon name="reload" size={hp(2.5)} color="black" />
          </TouchableOpacity>

          <IconFilter
            disabled={loading}
            onPress={() => setModalPilihGudang(true)}
          />
        </View>

        <ModalPilihGudang
          visible={modalPilihGudang}
          onPressVisible={() => setModalPilihGudang(false)}
          dataGudang={warehouseData ? warehouseData : []}
          onPressAction={item => setWHCode(item)}
          stateActive={WHCode}
        />
      </View>
      {loading ? (
        <SkeletonLoaderDashboard />
      ) : dataDashboard.length === 0 ? (
        <View
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            height: hp(66),
          }}>
          <Image
            source={require('../../../assets/empty.png')}
            style={{width: wp(40), height: wp(40), resizeMode: 'contain'}}
          />
          <Text style={[Globalstyle.text12400, styles.textBlack]}>
            Data Belum Tersedia
          </Text>
        </View>
      ) : (
        <DataDetailDashboard
          onPressTitle={onPressNavigate}
          data={dataDashboard}
        />
      )}

      <Gap height={hp(2)} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  textBlack: {
    color: Globalstyle.blackColor,
  },
  container: {
    margin: wp(4),
  },
});
