// Konsolidasi.js
import React, {useState} from 'react';
import {SafeAreaView, StyleSheet, View} from 'react-native';
import HeaderBar from '../../components/HeaderBar/HeaderBar';
import PackingStats from '../../components/PackingStats/PackingStats';
import KonsolidasiItemPacking from '../../components/KonsolidasiItemPacking/KonsolidasiItemPacking';
import ModalKonsolidasi from '../../components/ModalKonsolidasi/ModalKonsolidasi';
import DataKonsolidasiItem from '../../components/DataKonsolidasiItem/DataKonsolidasiItem';
import BottomAction from '../../components/BottomAction/BottomAction';
import ModalEditPacking from '../../components/ModalEditPacking/ModalEditPacking';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import Globalstyle from '../../style/globalstyle';

export default function Konsolidasi({navigation, route}) {
  const {pickingListRegister, pickingSummaryData} = route.params || {};

  // Inisialisasi mainData dan locked group (untuk item full packing)
  const initialMainData = pickingListRegister.map(item => ({
    ...item,
    PackedQty: item.SetOrder === 'True' ? Number(item.ConfirmItemQty) : 0,
  }));

  const initialLockedGroups = pickingListRegister
    .filter(item => item.SetOrder === 'True')
    .map(item => [
      {
        PickingListNo: item.PickingListDocNo,
        ItemName: item.ItemName,
        ItemCode: item.ItemCode,
        Qty: Number(item.ConfirmItemQty),
        SetOrder: item.SetOrder,
        locked: true,
      },
    ]);

  const [mainData, setMainData] = useState(initialMainData);
  const [groupData, setGroupData] = useState(initialLockedGroups);
  const [modalVisible, setModalVisible] = useState(false);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [editingGroupIndex, setEditingGroupIndex] = useState(null);

  // Data untuk modal input packing (penambahan grup baru)
  const modalDataAvailable = mainData.filter(
    item =>
      item.SetOrder !== 'True' &&
      (Number(item.ConfirmItemQty) || 0) > (Number(item.PackedQty) || 0),
  );

  const modalDataGrouped = Object.values(
    modalDataAvailable.reduce((acc, item) => {
      const key = `${item.ItemCode}-${item.ItemName}`;
      if (!acc[key]) {
        acc[key] = {
          ItemCode: item.ItemCode,
          ItemName: item.ItemName,
          items: [item],
          totalMaxQty: Number(item.ConfirmItemQty) || 0,
          totalPackedQty: Number(item.PackedQty) || 0,
        };
      } else {
        acc[key].items.push(item);
        acc[key].totalMaxQty += Number(item.ConfirmItemQty) || 0;
        acc[key].totalPackedQty += Number(item.PackedQty) || 0;
      }
      return acc;
    }, {}),
  );

  // Fungsi untuk menyimpan input packing baru (menambahkan grup baru)
  const handleSavePacking = (updatedData, continuePacking) => {
    const nonZeroUpdates = updatedData.filter(
      group => Number(group.inputPackedQty) > 0,
    );
    if (nonZeroUpdates.length === 0) return;

    let newMainData = mainData.map(item => ({...item}));
    let groupForThisPacking = [];

    nonZeroUpdates.forEach(group => {
      let remaining = Number(group.inputPackedQty);
      for (let i = 0; i < newMainData.length && remaining > 0; i++) {
        if (
          newMainData[i].ItemCode === group.ItemCode &&
          newMainData[i].ItemName === group.ItemName &&
          (Number(newMainData[i].ConfirmItemQty) || 0) >
            (Number(newMainData[i].PackedQty) || 0)
        ) {
          const available =
            (Number(newMainData[i].ConfirmItemQty) || 0) -
            (Number(newMainData[i].PackedQty) || 0);
          const addQty = Math.min(available, remaining);
          newMainData[i].PackedQty =
            (Number(newMainData[i].PackedQty) || 0) + addQty;
          if (addQty > 0) {
            groupForThisPacking.push({
              PickingListNo: newMainData[i].PickingListDocNo,
              ItemName: group.ItemName,
              ItemCode: group.ItemCode,
              Qty: addQty,
              SetOrder: 'False',
              locked: false,
            });
          }
          remaining -= addQty;
        }
      }
    });
    setMainData(newMainData);
    if (groupForThisPacking.length > 0) {
      setGroupData(prev => [...prev, groupForThisPacking]);
    }
    if (!continuePacking) setModalVisible(false);
  };

  // Fungsi untuk menghapus grup packing
  const handleDeleteGroup = groupIndex => {
    const groupToDelete = groupData[groupIndex];
    if (!groupToDelete || groupToDelete[0].locked) return;
    let newMainData = mainData.map(item => ({...item}));
    groupToDelete.forEach(groupItem => {
      const index = newMainData.findIndex(
        mi =>
          mi.PickingListDocNo === groupItem.PickingListNo &&
          mi.ItemCode === groupItem.ItemCode,
      );
      if (index !== -1) {
        newMainData[index].PackedQty =
          Number(newMainData[index].PackedQty) - Number(groupItem.Qty);
      }
    });
    setMainData(newMainData);
    setGroupData(prev => prev.filter((_, index) => index !== groupIndex));
  };

  // Fungsi untuk membuka modal edit pada grup yang dipilih
  const handleEditGroup = groupIndex => {
    if (groupData[groupIndex] && !groupData[groupIndex][0].locked) {
      setEditingGroupIndex(groupIndex);
      setEditModalVisible(true);
    }
  };

  // Fungsi untuk menyimpan hasil edit
  const handleSaveEditPacking = editedAggregatedData => {
    // 1. Rollback nilai lama dari grup yang akan diedit
    const oldGroup = groupData[editingGroupIndex];
    let newMainData = mainData.map(item => ({...item}));
    oldGroup.forEach(groupItem => {
      const index = newMainData.findIndex(
        mi =>
          mi.PickingListDocNo === groupItem.PickingListNo &&
          mi.ItemCode === groupItem.ItemCode,
      );
      if (index !== -1) {
        newMainData[index].PackedQty =
          Number(newMainData[index].PackedQty) - Number(groupItem.Qty);
      }
    });
    // 2. Distribusikan ulang qty berdasarkan data edit baru
    let newGroupForThisPacking = [];
    editedAggregatedData.forEach(aggItem => {
      let remaining = Number(aggItem.inputPackedQty);
      for (let i = 0; i < newMainData.length && remaining > 0; i++) {
        if (
          newMainData[i].ItemCode === aggItem.ItemCode &&
          newMainData[i].ItemName === aggItem.ItemName &&
          (Number(newMainData[i].ConfirmItemQty) || 0) >
            (Number(newMainData[i].PackedQty) || 0)
        ) {
          const available =
            (Number(newMainData[i].ConfirmItemQty) || 0) -
            (Number(newMainData[i].PackedQty) || 0);
          const addQty = Math.min(available, remaining);
          newMainData[i].PackedQty =
            (Number(newMainData[i].PackedQty) || 0) + addQty;
          if (addQty > 0) {
            newGroupForThisPacking.push({
              PickingListNo: newMainData[i].PickingListDocNo,
              ItemName: aggItem.ItemName,
              ItemCode: aggItem.ItemCode,
              Qty: addQty,
              SetOrder: 'False',
              locked: false,
            });
          }
          remaining -= addQty;
        }
      }
    });
    setMainData(newMainData);
    setGroupData(prev =>
      prev.map((group, idx) =>
        idx === editingGroupIndex ? newGroupForThisPacking : group,
      ),
    );
    setEditModalVisible(false);
    setEditingGroupIndex(null);
  };

  // console.log(JSON.stringify(groupData, null, 2));

  return (
    <SafeAreaView style={{backgroundColor: Globalstyle.whiteColor, flex: 1}}>
      <HeaderBar onPress={() => navigation.goBack()} />
      <View style={styles.statsContainer}>
        <PackingStats currentStep={3} />
      </View>
      {/* Tombol untuk membuka modal input packing */}
      <View style={styles.modalButtonContainer}>
        <KonsolidasiItemPacking
          disabled={modalDataGrouped.length === 0}
          onPress={() => setModalVisible(true)}
        />
      </View>
      {/* Modal input packing untuk penambahan grup baru */}
      <ModalKonsolidasi
        data={modalDataGrouped}
        visible={modalVisible}
        onPressVisible={() => setModalVisible(false)}
        onSave={handleSavePacking}
        packingIndex={groupData.length + 1}
      />
      {/* Tampilan daftar grup packing */}
      <View style={styles.dataContainer}>
        <DataKonsolidasiItem
          data={groupData}
          onEditGroup={handleEditGroup}
          onDeleteGroup={handleDeleteGroup}
        />
      </View>
      {/* Modal edit packing */}
      {editModalVisible && editingGroupIndex !== null && (
        <ModalEditPacking
          visible={editModalVisible}
          onClose={() => {
            setEditModalVisible(false);
            setEditingGroupIndex(null);
          }}
          group={groupData[editingGroupIndex]}
          mainData={mainData}
          onSave={handleSaveEditPacking}
          packingIndex={editingGroupIndex + 1}
        />
      )}
      {/* Tombol aksi bawah */}
      {groupData.length > 0 && (
        <View style={styles.bottomActionContainer}>
          <BottomAction
            backBtn={true}
            textAction={'Confirm Data Packing'}
            onPressBackBtn={() => navigation.goBack()}
            disabled={modalDataGrouped.length > 0}
            onPress={() =>
              navigation.navigate('ProcessPacking', {
                dataPacking: groupData,
                pickingSummaryData: pickingSummaryData,
              })
            }
          />
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  statsContainer: {
    marginTop: wp(5),
    marginBottom: wp(2),
    marginHorizontal: wp(6),
  },
  modalButtonContainer: {
    marginHorizontal: wp(4.5),
  },
  dataContainer: {
    marginHorizontal: wp(4.5),
    flex: 1,
  },
  bottomActionContainer: {
    marginHorizontal: wp(4),
    marginVertical: wp(3.5),
  },
});
