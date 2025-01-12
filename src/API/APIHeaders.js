const APIHeadersPackingSummary = {
  id: 'hmsi',
  Pwd: 'hmsi:hmsipassword123',
  ProcFlag: 'GetPackingListSummaryRegister',
};

const APIHeadersPicking = {
  id: 'hmsi',
  Pwd: 'hmsi:hmsipassword123',
  ProcFlag: 'GetPickingListRegister',
};

const APIHeaders = {
  packingSummary: {
    id: 'hmsi',
    Pwd: 'hmsi:hmsipassword123',
    ProcFlag: 'GetPackingListSummaryRegister',
  },
  pickingSummary: {
    id: 'hmsi',
    Pwd: 'hmsi:hmsipassword123',
    ProcFlag: 'GetPickingListSummaryRegister',
  },
  expeditionMaster: {
    id: 'hmsi',
    Pwd: 'hmsi:hmsipassword123',
    ProcFlag: 'GetExpeditionMaster',
  },
  packinglist: {
    id: 'hmsi',
    Pwd: 'hmsi:hmsipassword123',
    ProcFlag: 'GetPackingListRegister',
  },
};

export default {APIHeadersPackingSummary, APIHeadersPicking, APIHeaders};
