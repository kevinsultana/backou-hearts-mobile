import React, {createContext, useState} from 'react';

export const GlobalContext = createContext();

export const GlobalProvider = ({children}) => {
  // const [packingListSummary, setPackingListSummary] = useState(null);
  // const [pickingListSummary, setPickingListSummary] = useState(null);
  // const [packingListData, setPackingListData] = useState(null);
  // const [pickingListData, setpickingListData] = useState(null);
  const [QRValue, setQRValue] = useState('');
  const [userProfile, setUserProfile] = useState([]);
  const [userLogin, setUserLogin] = useState([]);
  const [responApiInsert, setResponApiInsert] = useState(null);
  const [warehouseAuth, setWarehouseAuth] = useState(null);
  const [userPrivilege, setUserPrivilege] = useState(null);
  const [selectedDashboardData, setSelectedDashboardData] = useState([]);
  const [selectedTileDasboard, setSelectedTileDasboard] = useState('');
  const [timeStampCreate, setTimeStampCreate] = useState('');

  return (
    <GlobalContext.Provider
      value={{
        // packingListSummary,
        // setPackingListSummary,
        // pickingListSummary,
        // setPickingListSummary,
        // packingListData,
        // setPackingListData,
        // pickingListData,
        // setpickingListData,
        QRValue,
        setQRValue,
        userProfile,
        setUserProfile,
        userLogin,
        setUserLogin,
        responApiInsert,
        setResponApiInsert,
        warehouseAuth,
        setWarehouseAuth,
        userPrivilege,
        setUserPrivilege,
        selectedDashboardData,
        setSelectedDashboardData,
        selectedTileDasboard,
        setSelectedTileDasboard,
        timeStampCreate,
        setTimeStampCreate,
      }}>
      {children}
    </GlobalContext.Provider>
  );
};
