import React, {createContext, useState} from 'react';

export const GlobalContext = createContext();

export const GlobalProvider = ({children}) => {
  const [packingListSummary, setPackingListSummary] = useState(null);
  const [pickingListSummary, setPickingListSummary] = useState(null);
  const [packingListData, setPackingListData] = useState(null);
  const [pickingListData, setpickingListData] = useState(null);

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
      }}>
      {children}
    </GlobalContext.Provider>
  );
};
