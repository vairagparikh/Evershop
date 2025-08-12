
      import React from 'react';
      import ReactDOM from 'react-dom';
      import { Area } from '@evershop/evershop/components/common';
      import {HydrateAdmin} from '@evershop/evershop/components/common';
      
import ec9ace1d167cd5d2b6f3fe361756d0971 from 'file:///C:/Users/User/MY_EVERSHOP/node_modules/@evershop/evershop/dist/modules/auth/pages/admin/all/AdminUser.js';
import e1e11eebebdcfbe12c5f218517d11cae8 from 'file:///C:/Users/User/MY_EVERSHOP/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/all/CatalogMenuGroup.js';
import e4a67d27fd3c529ee5b1987f3293e2d00 from 'file:///C:/Users/User/MY_EVERSHOP/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/all/NewProductQuickLink.js';
import ec94eae03833bc7f005af829ce4c4e995 from 'file:///C:/Users/User/MY_EVERSHOP/node_modules/@evershop/evershop/dist/modules/checkout/pages/admin/all/ShippingSettingMenu.js';
import e249fa93c65a4bcc4e9d73da860924d0c from 'file:///C:/Users/User/MY_EVERSHOP/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/all/CmsMenuGroup.js';
import e878644449622273c3a419c936db35e08 from 'file:///C:/Users/User/MY_EVERSHOP/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/all/CopyRight.js';
import e58f8d3d82ea079742f5225d4c56561b2 from 'file:///C:/Users/User/MY_EVERSHOP/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/all/Layout.js';
import eca0ca249773152c7338b031506f68ec2 from 'file:///C:/Users/User/MY_EVERSHOP/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/all/Logo.js';
import edeecf324475928be5d950a2eab4ef112 from 'file:///C:/Users/User/MY_EVERSHOP/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/all/Meta.js';
import e4666f0600aedfecaab7109ae5c3f3158 from 'file:///C:/Users/User/MY_EVERSHOP/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/all/Navigation.js';
import e51a45b2362f32545ff05cfa4448b013f from 'file:///C:/Users/User/MY_EVERSHOP/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/all/Notification.js';
import ecf81708313a4530bd137f2ed3267b428 from 'file:///C:/Users/User/MY_EVERSHOP/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/all/QuickLinks.js';
import e60ff2d567be21157a6db302680576f4d from 'file:///C:/Users/User/MY_EVERSHOP/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/all/SearchBox.js';
import ee58a314f8134d14687303f8ae3af5d32 from 'file:///C:/Users/User/MY_EVERSHOP/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/all/Version.js';
import e13f4547cc9229e4224035a7ccc505af3 from 'file:///C:/Users/User/MY_EVERSHOP/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/cmsPageEdit/PageEditForm.js';
import ee56cb3274e2dc84a57c9b1d22e4f88f5 from 'file:///C:/Users/User/MY_EVERSHOP/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/cmsPageEdit+cmsPageNew/FormContent.js';
import e66b4c76d503322b2834da6fed07c9e4a from 'file:///C:/Users/User/MY_EVERSHOP/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/cmsPageEdit+cmsPageNew/General.js';
import e5307656fb4ebccd9ffe2047afb87a141 from 'file:///C:/Users/User/MY_EVERSHOP/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/cmsPageEdit+cmsPageNew/PageHeading.js';
import ec75aa0ce125ebbd0f602bcabbc99e4a6 from 'file:///C:/Users/User/MY_EVERSHOP/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/cmsPageEdit+cmsPageNew/Seo.js';
import e1859d1ff9c1bd0a6f76a64e6916e97bc from 'file:///C:/Users/User/MY_EVERSHOP/node_modules/@evershop/evershop/dist/modules/cms/pages/admin/cmsPageEdit+cmsPageNew/Status.js';
import e2ce896c3ff0c6866dc4e497705de4835 from 'file:///C:/Users/User/MY_EVERSHOP/node_modules/@evershop/evershop/dist/modules/customer/pages/admin/all/CustomerMenuGroup.js';
import e360b699673ca51971c11c17132c02e90 from 'file:///C:/Users/User/MY_EVERSHOP/node_modules/@evershop/evershop/dist/modules/oms/pages/admin/all/OmsMenuGroup.js';
import ec71a08767a248a9cbbe2dc1f90994fc7 from 'file:///C:/Users/User/MY_EVERSHOP/node_modules/@evershop/evershop/dist/modules/promotion/pages/admin/all/CouponMenuGroup.js';
import e830b1c863a5e51e495a2972cb20f6cda from 'file:///C:/Users/User/MY_EVERSHOP/node_modules/@evershop/evershop/dist/modules/promotion/pages/admin/all/NewCouponQuickLink.js';
import e779037d05353261211611cd4fe677c5d from 'file:///C:/Users/User/MY_EVERSHOP/node_modules/@evershop/evershop/dist/modules/setting/pages/admin/all/PaymentSettingMenu.js';
import e0d0e104ff75fc7e094c46b0e7c13b00f from 'file:///C:/Users/User/MY_EVERSHOP/node_modules/@evershop/evershop/dist/modules/setting/pages/admin/all/SettingMenuGroup.js';
import e53d9010a8ddf884323e646102fcff81b from 'file:///C:/Users/User/MY_EVERSHOP/node_modules/@evershop/evershop/dist/modules/setting/pages/admin/all/StoreSettingMenu.js';
import e241c1bf1cff3abd1568496c9d3ea53cb from 'file:///C:/Users/User/MY_EVERSHOP/node_modules/@evershop/evershop/dist/modules/tax/pages/admin/all/TaxSettingMenu.js';
import collection_products from 'file:///C:/Users/User/MY_EVERSHOP/node_modules/@evershop/evershop/dist/components/admin/widgets/CollectionProductsSetting.js';
import text_block from 'file:///C:/Users/User/MY_EVERSHOP/node_modules/@evershop/evershop/dist/components/admin/widgets/TextBlockSetting.js';
import basic_menu from 'file:///C:/Users/User/MY_EVERSHOP/node_modules/@evershop/evershop/dist/components/admin/widgets/BasicMenuSetting.js';
Area.defaultProps.components = {
  header: {
    ec9ace1d167cd5d2b6f3fe361756d0971: {
      id: 'ec9ace1d167cd5d2b6f3fe361756d0971',
      sortOrder: 50,
      component: { default: ec9ace1d167cd5d2b6f3fe361756d0971 }
    },
    eca0ca249773152c7338b031506f68ec2: {
      id: 'eca0ca249773152c7338b031506f68ec2',
      sortOrder: 10,
      component: { default: eca0ca249773152c7338b031506f68ec2 }
    },
    e60ff2d567be21157a6db302680576f4d: {
      id: 'e60ff2d567be21157a6db302680576f4d',
      sortOrder: 20,
      component: { default: e60ff2d567be21157a6db302680576f4d }
    }
  },
  adminMenu: {
    e1e11eebebdcfbe12c5f218517d11cae8: {
      id: 'e1e11eebebdcfbe12c5f218517d11cae8',
      sortOrder: 20,
      component: { default: e1e11eebebdcfbe12c5f218517d11cae8 }
    },
    e249fa93c65a4bcc4e9d73da860924d0c: {
      id: 'e249fa93c65a4bcc4e9d73da860924d0c',
      sortOrder: 60,
      component: { default: e249fa93c65a4bcc4e9d73da860924d0c }
    },
    ecf81708313a4530bd137f2ed3267b428: {
      id: 'ecf81708313a4530bd137f2ed3267b428',
      sortOrder: 10,
      component: { default: ecf81708313a4530bd137f2ed3267b428 }
    },
    e2ce896c3ff0c6866dc4e497705de4835: {
      id: 'e2ce896c3ff0c6866dc4e497705de4835',
      sortOrder: 40,
      component: { default: e2ce896c3ff0c6866dc4e497705de4835 }
    },
    e360b699673ca51971c11c17132c02e90: {
      id: 'e360b699673ca51971c11c17132c02e90',
      sortOrder: 30,
      component: { default: e360b699673ca51971c11c17132c02e90 }
    },
    ec71a08767a248a9cbbe2dc1f90994fc7: {
      id: 'ec71a08767a248a9cbbe2dc1f90994fc7',
      sortOrder: 50,
      component: { default: ec71a08767a248a9cbbe2dc1f90994fc7 }
    },
    e0d0e104ff75fc7e094c46b0e7c13b00f: {
      id: 'e0d0e104ff75fc7e094c46b0e7c13b00f',
      sortOrder: 500,
      component: { default: e0d0e104ff75fc7e094c46b0e7c13b00f }
    }
  },
  quickLinks: {
    e4a67d27fd3c529ee5b1987f3293e2d00: {
      id: 'e4a67d27fd3c529ee5b1987f3293e2d00',
      sortOrder: 20,
      component: { default: e4a67d27fd3c529ee5b1987f3293e2d00 }
    },
    e830b1c863a5e51e495a2972cb20f6cda: {
      id: 'e830b1c863a5e51e495a2972cb20f6cda',
      sortOrder: 30,
      component: { default: e830b1c863a5e51e495a2972cb20f6cda }
    }
  },
  settingPageMenu: {
    ec94eae03833bc7f005af829ce4c4e995: {
      id: 'ec94eae03833bc7f005af829ce4c4e995',
      sortOrder: 15,
      component: { default: ec94eae03833bc7f005af829ce4c4e995 }
    },
    e779037d05353261211611cd4fe677c5d: {
      id: 'e779037d05353261211611cd4fe677c5d',
      sortOrder: 10,
      component: { default: e779037d05353261211611cd4fe677c5d }
    },
    e53d9010a8ddf884323e646102fcff81b: {
      id: 'e53d9010a8ddf884323e646102fcff81b',
      sortOrder: 5,
      component: { default: e53d9010a8ddf884323e646102fcff81b }
    },
    e241c1bf1cff3abd1568496c9d3ea53cb: {
      id: 'e241c1bf1cff3abd1568496c9d3ea53cb',
      sortOrder: 20,
      component: { default: e241c1bf1cff3abd1568496c9d3ea53cb }
    }
  },
  footerLeft: {
    e878644449622273c3a419c936db35e08: {
      id: 'e878644449622273c3a419c936db35e08',
      sortOrder: 10,
      component: { default: e878644449622273c3a419c936db35e08 }
    },
    ee58a314f8134d14687303f8ae3af5d32: {
      id: 'ee58a314f8134d14687303f8ae3af5d32',
      sortOrder: 20,
      component: { default: ee58a314f8134d14687303f8ae3af5d32 }
    }
  },
  body: {
    e58f8d3d82ea079742f5225d4c56561b2: {
      id: 'e58f8d3d82ea079742f5225d4c56561b2',
      sortOrder: 10,
      component: { default: e58f8d3d82ea079742f5225d4c56561b2 }
    },
    e51a45b2362f32545ff05cfa4448b013f: {
      id: 'e51a45b2362f32545ff05cfa4448b013f',
      sortOrder: 10,
      component: { default: e51a45b2362f32545ff05cfa4448b013f }
    }
  },
  head: {
    edeecf324475928be5d950a2eab4ef112: {
      id: 'edeecf324475928be5d950a2eab4ef112',
      sortOrder: 5,
      component: { default: edeecf324475928be5d950a2eab4ef112 }
    }
  },
  adminNavigation: {
    e4666f0600aedfecaab7109ae5c3f3158: {
      id: 'e4666f0600aedfecaab7109ae5c3f3158',
      sortOrder: 10,
      component: { default: e4666f0600aedfecaab7109ae5c3f3158 }
    }
  },
  content: {
    e13f4547cc9229e4224035a7ccc505af3: {
      id: 'e13f4547cc9229e4224035a7ccc505af3',
      sortOrder: 10,
      component: { default: e13f4547cc9229e4224035a7ccc505af3 }
    },
    e5307656fb4ebccd9ffe2047afb87a141: {
      id: 'e5307656fb4ebccd9ffe2047afb87a141',
      sortOrder: 5,
      component: { default: e5307656fb4ebccd9ffe2047afb87a141 }
    }
  },
  cmsPageForm: {
    ee56cb3274e2dc84a57c9b1d22e4f88f5: {
      id: 'ee56cb3274e2dc84a57c9b1d22e4f88f5',
      sortOrder: 10,
      component: { default: ee56cb3274e2dc84a57c9b1d22e4f88f5 }
    }
  },
  wideScreen: {
    e66b4c76d503322b2834da6fed07c9e4a: {
      id: 'e66b4c76d503322b2834da6fed07c9e4a',
      sortOrder: 10,
      component: { default: e66b4c76d503322b2834da6fed07c9e4a }
    },
    ec75aa0ce125ebbd0f602bcabbc99e4a6: {
      id: 'ec75aa0ce125ebbd0f602bcabbc99e4a6',
      sortOrder: 30,
      component: { default: ec75aa0ce125ebbd0f602bcabbc99e4a6 }
    }
  },
  pageEditGeneral: {
    e1859d1ff9c1bd0a6f76a64e6916e97bc: {
      id: 'e1859d1ff9c1bd0a6f76a64e6916e97bc',
      sortOrder: 15,
      component: { default: e1859d1ff9c1bd0a6f76a64e6916e97bc }
    }
  },
  '*': {
    collection_products: {
      id: 'collection_products',
      sortOrder: 0,
      component: { default: collection_products }
    },
    text_block: {
      id: 'text_block',
      sortOrder: 0,
      component: { default: text_block }
    },
    basic_menu: {
      id: 'basic_menu',
      sortOrder: 0,
      component: { default: basic_menu }
    }
  }
} 
ReactDOM.hydrate(
        React.createElement(HydrateAdmin, null),
        document.getElementById('app')
      );