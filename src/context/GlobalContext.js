import React, {createContext, useState} from 'react';

export const GlobalContext = createContext();

export const GlobalProvider = ({children}) => {
  const [packingListSummary, setPackingListSummary] = useState(null);
  const [pickingListSummary, setPickingListSummary] = useState(null);
  const [packingListData, setPackingListData] = useState(null);
  const [pickingListData, setpickingListData] = useState(null);
  const [QRValue, setQRValue] = useState('');
  const [userProfile, setUserProfile] = useState([]);

  return (
    <GlobalContext.Provider
      value={{
        packingListSummary,
        setPackingListSummary,
        pickingListSummary,
        setPickingListSummary,
        packingListData,
        setPackingListData,
        pickingListData,
        setpickingListData,
        QRValue,
        setQRValue,
        userProfile,
        setUserProfile,
      }}>
      {children}
    </GlobalContext.Provider>
  );
};
