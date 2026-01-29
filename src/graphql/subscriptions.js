/* eslint-disable */
// this is an auto generated file. This will be overwritten

export const onCreateProduct = /* GraphQL */ `
  subscription OnCreateProduct($filter: ModelSubscriptionProductFilterInput) {
    onCreateProduct(filter: $filter) {
      id
      name
      description
      condition
      images
      price
      discount
      delivery
      fee
      collection
      address
      collectionfee
      type
      sizes
      tag
      gender
      samedaydelivery
      usersID
      vibeID
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onUpdateProduct = /* GraphQL */ `
  subscription OnUpdateProduct($filter: ModelSubscriptionProductFilterInput) {
    onUpdateProduct(filter: $filter) {
      id
      name
      description
      condition
      images
      price
      discount
      delivery
      fee
      collection
      address
      collectionfee
      type
      sizes
      tag
      gender
      samedaydelivery
      usersID
      vibeID
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onDeleteProduct = /* GraphQL */ `
  subscription OnDeleteProduct($filter: ModelSubscriptionProductFilterInput) {
    onDeleteProduct(filter: $filter) {
      id
      name
      description
      condition
      images
      price
      discount
      delivery
      fee
      collection
      address
      collectionfee
      type
      sizes
      tag
      gender
      samedaydelivery
      usersID
      vibeID
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onCreateVibe = /* GraphQL */ `
  subscription OnCreateVibe($filter: ModelSubscriptionVibeFilterInput) {
    onCreateVibe(filter: $filter) {
      id
      name
      gender
      limit
      type
      status
      images
      tags
      usersID
      Products {
        nextToken
        __typename
      }
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onUpdateVibe = /* GraphQL */ `
  subscription OnUpdateVibe($filter: ModelSubscriptionVibeFilterInput) {
    onUpdateVibe(filter: $filter) {
      id
      name
      gender
      limit
      type
      status
      images
      tags
      usersID
      Products {
        nextToken
        __typename
      }
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onDeleteVibe = /* GraphQL */ `
  subscription OnDeleteVibe($filter: ModelSubscriptionVibeFilterInput) {
    onDeleteVibe(filter: $filter) {
      id
      name
      gender
      limit
      type
      status
      images
      tags
      usersID
      Products {
        nextToken
        __typename
      }
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onCreateCart = /* GraphQL */ `
  subscription OnCreateCart($filter: ModelSubscriptionCartFilterInput) {
    onCreateCart(filter: $filter) {
      id
      products
      usersID
      checkout
      total
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onUpdateCart = /* GraphQL */ `
  subscription OnUpdateCart($filter: ModelSubscriptionCartFilterInput) {
    onUpdateCart(filter: $filter) {
      id
      products
      usersID
      checkout
      total
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onDeleteCart = /* GraphQL */ `
  subscription OnDeleteCart($filter: ModelSubscriptionCartFilterInput) {
    onDeleteCart(filter: $filter) {
      id
      products
      usersID
      checkout
      total
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onCreateSale = /* GraphQL */ `
  subscription OnCreateSale($filter: ModelSubscriptionSaleFilterInput) {
    onCreateSale(filter: $filter) {
      id
      buyer
      seller
      product
      shipping
      delivery
      delivered
      collection
      collected
      pin
      usersID
      orderid
      colour
      size
      count
      shippingfrom
      estimatedelivery
      estimatecollection
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onUpdateSale = /* GraphQL */ `
  subscription OnUpdateSale($filter: ModelSubscriptionSaleFilterInput) {
    onUpdateSale(filter: $filter) {
      id
      buyer
      seller
      product
      shipping
      delivery
      delivered
      collection
      collected
      pin
      usersID
      orderid
      colour
      size
      count
      shippingfrom
      estimatedelivery
      estimatecollection
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onDeleteSale = /* GraphQL */ `
  subscription OnDeleteSale($filter: ModelSubscriptionSaleFilterInput) {
    onDeleteSale(filter: $filter) {
      id
      buyer
      seller
      product
      shipping
      delivery
      delivered
      collection
      collected
      pin
      usersID
      orderid
      colour
      size
      count
      shippingfrom
      estimatedelivery
      estimatecollection
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onCreateOrder = /* GraphQL */ `
  subscription OnCreateOrder($filter: ModelSubscriptionOrderFilterInput) {
    onCreateOrder(filter: $filter) {
      id
      pin
      product
      seller
      buyer
      saleid
      usersID
      colour
      size
      count
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onUpdateOrder = /* GraphQL */ `
  subscription OnUpdateOrder($filter: ModelSubscriptionOrderFilterInput) {
    onUpdateOrder(filter: $filter) {
      id
      pin
      product
      seller
      buyer
      saleid
      usersID
      colour
      size
      count
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onDeleteOrder = /* GraphQL */ `
  subscription OnDeleteOrder($filter: ModelSubscriptionOrderFilterInput) {
    onDeleteOrder(filter: $filter) {
      id
      pin
      product
      seller
      buyer
      saleid
      usersID
      colour
      size
      count
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onCreateSeller = /* GraphQL */ `
  subscription OnCreateSeller($filter: ModelSubscriptionSellerFilterInput) {
    onCreateSeller(filter: $filter) {
      id
      brand
      products
      reason
      usersID
      status
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onUpdateSeller = /* GraphQL */ `
  subscription OnUpdateSeller($filter: ModelSubscriptionSellerFilterInput) {
    onUpdateSeller(filter: $filter) {
      id
      brand
      products
      reason
      usersID
      status
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onDeleteSeller = /* GraphQL */ `
  subscription OnDeleteSeller($filter: ModelSubscriptionSellerFilterInput) {
    onDeleteSeller(filter: $filter) {
      id
      brand
      products
      reason
      usersID
      status
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onCreateUsers = /* GraphQL */ `
  subscription OnCreateUsers($filter: ModelSubscriptionUsersFilterInput) {
    onCreateUsers(filter: $filter) {
      id
      email
      phone
      address
      profile
      gender
      ethnicity
      birthday
      country
      isFirstLogin
      followers
      status
      products
      account
      username
      fullname
      interests
      Sellers {
        nextToken
        __typename
      }
      Orders {
        nextToken
        __typename
      }
      Sales {
        nextToken
        __typename
      }
      Carts {
        nextToken
        __typename
      }
      Vibes {
        nextToken
        __typename
      }
      Products {
        nextToken
        __typename
      }
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onUpdateUsers = /* GraphQL */ `
  subscription OnUpdateUsers($filter: ModelSubscriptionUsersFilterInput) {
    onUpdateUsers(filter: $filter) {
      id
      email
      phone
      address
      profile
      gender
      ethnicity
      birthday
      country
      isFirstLogin
      followers
      status
      products
      account
      username
      fullname
      interests
      Sellers {
        nextToken
        __typename
      }
      Orders {
        nextToken
        __typename
      }
      Sales {
        nextToken
        __typename
      }
      Carts {
        nextToken
        __typename
      }
      Vibes {
        nextToken
        __typename
      }
      Products {
        nextToken
        __typename
      }
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onDeleteUsers = /* GraphQL */ `
  subscription OnDeleteUsers($filter: ModelSubscriptionUsersFilterInput) {
    onDeleteUsers(filter: $filter) {
      id
      email
      phone
      address
      profile
      gender
      ethnicity
      birthday
      country
      isFirstLogin
      followers
      status
      products
      account
      username
      fullname
      interests
      Sellers {
        nextToken
        __typename
      }
      Orders {
        nextToken
        __typename
      }
      Sales {
        nextToken
        __typename
      }
      Carts {
        nextToken
        __typename
      }
      Vibes {
        nextToken
        __typename
      }
      Products {
        nextToken
        __typename
      }
      createdAt
      updatedAt
      __typename
    }
  }
`;
