
      import React from 'react';
      import ReactDOM from 'react-dom';
      import { Area } from '@evershop/evershop/components/common';
      import {HydrateAdmin} from '@evershop/evershop/components/common';
      
import ec9ace1d167cd5d2b6f3fe361756d0971 from 'file:///C:/Users/User/MY_EVERSHOP/node_modules/@evershop/evershop/dist/modules/auth/pages/admin/all/AdminUser.js';
import e1e11eebebdcfbe12c5f218517d11cae8 from 'file:///C:/Users/User/MY_EVERSHOP/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/all/CatalogMenuGroup.js';
import e4a67d27fd3c529ee5b1987f3293e2d00 from 'file:///C:/Users/User/MY_EVERSHOP/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/all/NewProductQuickLink.js';
import edd196645891ea9f3c9cdb92fb5acb7a9 from 'file:///C:/Users/User/MY_EVERSHOP/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/categoryEdit/CategoryEditForm.js';
import e2a5629084b922a203e4e0927b15a8e91 from 'file:///C:/Users/User/MY_EVERSHOP/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/categoryEdit/Products.js';
import e15d913a16a71c3091a1c1710ed1e7207 from 'file:///C:/Users/User/MY_EVERSHOP/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/categoryEdit+categoryNew/FormContent.js';
import e8c7f0223b44b2a4a6ea85407a0d651ea from 'file:///C:/Users/User/MY_EVERSHOP/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/categoryEdit+categoryNew/General.js';
import e825a27d593be5dca3aa9ef2c184a9779 from 'file:///C:/Users/User/MY_EVERSHOP/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/categoryEdit+categoryNew/Image.js';
import e42f3b385c41abed0a5e21a383aa88cc0 from 'file:///C:/Users/User/MY_EVERSHOP/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/categoryEdit+categoryNew/PageHeading.js';
import e26f30e499b2be0c3278e642e8894970c from 'file:///C:/Users/User/MY_EVERSHOP/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/categoryEdit+categoryNew/Seo.js';
import e5dc7d0c6481aa5028ef23847fc4e6c7a from 'file:///C:/Users/User/MY_EVERSHOP/node_modules/@evershop/evershop/dist/modules/catalog/pages/admin/categoryEdit+categoryNew/Status.js';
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
  content: {
    edd196645891ea9f3c9cdb92fb5acb7a9: {
      id: 'edd196645891ea9f3c9cdb92fb5acb7a9',
      sortOrder: 10,
      component: { default: edd196645891ea9f3c9cdb92fb5acb7a9 }
    },
    e42f3b385c41abed0a5e21a383aa88cc0: {
      id: 'e42f3b385c41abed0a5e21a383aa88cc0',
      sortOrder: 5,
      component: { default: e42f3b385c41abed0a5e21a383aa88cc0 }
    }
  },
  leftSide: {
    e2a5629084b922a203e4e0927b15a8e91: {
      id: 'e2a5629084b922a203e4e0927b15a8e91',
      sortOrder: 15,
      component: { default: e2a5629084b922a203e4e0927b15a8e91 }
    },
    e8c7f0223b44b2a4a6ea85407a0d651ea: {
      id: 'e8c7f0223b44b2a4a6ea85407a0d651ea',
      sortOrder: 10,
      component: { default: e8c7f0223b44b2a4a6ea85407a0d651ea }
    },
    e26f30e499b2be0c3278e642e8894970c: {
      id: 'e26f30e499b2be0c3278e642e8894970c',
      sortOrder: 60,
      component: { default: e26f30e499b2be0c3278e642e8894970c }
    }
  },
  categoryForm: {
    e15d913a16a71c3091a1c1710ed1e7207: {
      id: 'e15d913a16a71c3091a1c1710ed1e7207',
      sortOrder: 10,
      component: { default: e15d913a16a71c3091a1c1710ed1e7207 }
    }
  },
  rightSide: {
    e825a27d593be5dca3aa9ef2c184a9779: {
      id: 'e825a27d593be5dca3aa9ef2c184a9779',
      sortOrder: 10,
      component: { default: e825a27d593be5dca3aa9ef2c184a9779 }
    },
    e5dc7d0c6481aa5028ef23847fc4e6c7a: {
      id: 'e5dc7d0c6481aa5028ef23847fc4e6c7a',
      sortOrder: 15,
      component: { default: e5dc7d0c6481aa5028ef23847fc4e6c7a }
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