/* eslint-disable */
// this is an auto generated file. This will be overwritten

export const getProduct = /* GraphQL */ `
  query GetProduct($id: ID!) {
    getProduct(id: $id) {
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
export const listProducts = /* GraphQL */ `
  query ListProducts(
    $filter: ModelProductFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listProducts(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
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
      nextToken
      __typename
    }
  }
`;
export const getVibe = /* GraphQL */ `
  query GetVibe($id: ID!) {
    getVibe(id: $id) {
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
export const listVibes = /* GraphQL */ `
  query ListVibes(
    $filter: ModelVibeFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listVibes(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
        id
        name
        gender
        limit
        type
        status
        images
        tags
        usersID
        createdAt
        updatedAt
        __typename
      }
      nextToken
      __typename
    }
  }
`;
export const getCart = /* GraphQL */ `
  query GetCart($id: ID!) {
    getCart(id: $id) {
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
export const listCarts = /* GraphQL */ `
  query ListCarts(
    $filter: ModelCartFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listCarts(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
        id
        products
        usersID
        checkout
        total
        createdAt
        updatedAt
        __typename
      }
      nextToken
      __typename
    }
  }
`;
export const getSale = /* GraphQL */ `
  query GetSale($id: ID!) {
    getSale(id: $id) {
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
export const listSales = /* GraphQL */ `
  query ListSales(
    $filter: ModelSaleFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listSales(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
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
      nextToken
      __typename
    }
  }
`;
export const getOrder = /* GraphQL */ `
  query GetOrder($id: ID!) {
    getOrder(id: $id) {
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
export const listOrders = /* GraphQL */ `
  query ListOrders(
    $filter: ModelOrderFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listOrders(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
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
      nextToken
      __typename
    }
  }
`;
export const getSeller = /* GraphQL */ `
  query GetSeller($id: ID!) {
    getSeller(id: $id) {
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
export const listSellers = /* GraphQL */ `
  query ListSellers(
    $filter: ModelSellerFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listSellers(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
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
      nextToken
      __typename
    }
  }
`;
export const getUsers = /* GraphQL */ `
  query GetUsers($id: ID!) {
    getUsers(id: $id) {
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
export const listUsers = /* GraphQL */ `
  query ListUsers(
    $filter: ModelUsersFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listUsers(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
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
        createdAt
        updatedAt
        __typename
      }
      nextToken
      __typename
    }
  }
`;
export const productsByUsersID = /* GraphQL */ `
  query ProductsByUsersID(
    $usersID: ID!
    $sortDirection: ModelSortDirection
    $filter: ModelProductFilterInput
    $limit: Int
    $nextToken: String
  ) {
    productsByUsersID(
      usersID: $usersID
      sortDirection: $sortDirection
      filter: $filter
      limit: $limit
      nextToken: $nextToken
    ) {
      items {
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
      nextToken
      __typename
    }
  }
`;
export const productsByVibeID = /* GraphQL */ `
  query ProductsByVibeID(
    $vibeID: ID!
    $sortDirection: ModelSortDirection
    $filter: ModelProductFilterInput
    $limit: Int
    $nextToken: String
  ) {
    productsByVibeID(
      vibeID: $vibeID
      sortDirection: $sortDirection
      filter: $filter
      limit: $limit
      nextToken: $nextToken
    ) {
      items {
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
      nextToken
      __typename
    }
  }
`;
export const vibesByUsersID = /* GraphQL */ `
  query VibesByUsersID(
    $usersID: ID!
    $sortDirection: ModelSortDirection
    $filter: ModelVibeFilterInput
    $limit: Int
    $nextToken: String
  ) {
    vibesByUsersID(
      usersID: $usersID
      sortDirection: $sortDirection
      filter: $filter
      limit: $limit
      nextToken: $nextToken
    ) {
      items {
        id
        name
        gender
        limit
        type
        status
        images
        tags
        usersID
        createdAt
        updatedAt
        __typename
      }
      nextToken
      __typename
    }
  }
`;
export const cartsByUsersID = /* GraphQL */ `
  query CartsByUsersID(
    $usersID: ID!
    $sortDirection: ModelSortDirection
    $filter: ModelCartFilterInput
    $limit: Int
    $nextToken: String
  ) {
    cartsByUsersID(
      usersID: $usersID
      sortDirection: $sortDirection
      filter: $filter
      limit: $limit
      nextToken: $nextToken
    ) {
      items {
        id
        products
        usersID
        checkout
        total
        createdAt
        updatedAt
        __typename
      }
      nextToken
      __typename
    }
  }
`;
export const salesByUsersID = /* GraphQL */ `
  query SalesByUsersID(
    $usersID: ID!
    $sortDirection: ModelSortDirection
    $filter: ModelSaleFilterInput
    $limit: Int
    $nextToken: String
  ) {
    salesByUsersID(
      usersID: $usersID
      sortDirection: $sortDirection
      filter: $filter
      limit: $limit
      nextToken: $nextToken
    ) {
      items {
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
      nextToken
      __typename
    }
  }
`;
export const ordersByUsersID = /* GraphQL */ `
  query OrdersByUsersID(
    $usersID: ID!
    $sortDirection: ModelSortDirection
    $filter: ModelOrderFilterInput
    $limit: Int
    $nextToken: String
  ) {
    ordersByUsersID(
      usersID: $usersID
      sortDirection: $sortDirection
      filter: $filter
      limit: $limit
      nextToken: $nextToken
    ) {
      items {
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
      nextToken
      __typename
    }
  }
`;
export const sellersByUsersID = /* GraphQL */ `
  query SellersByUsersID(
    $usersID: ID!
    $sortDirection: ModelSortDirection
    $filter: ModelSellerFilterInput
    $limit: Int
    $nextToken: String
  ) {
    sellersByUsersID(
      usersID: $usersID
      sortDirection: $sortDirection
      filter: $filter
      limit: $limit
      nextToken: $nextToken
    ) {
      items {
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
      nextToken
      __typename
    }
  }
`;
