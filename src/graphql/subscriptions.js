/* eslint-disable */
// this is an auto generated file. This will be overwritten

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
export const onCreateNotification = /* GraphQL */ `
  subscription OnCreateNotification(
    $filter: ModelSubscriptionNotificationFilterInput
  ) {
    onCreateNotification(filter: $filter) {
      id
      message
      notified
      notifier
      readby
      type
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onUpdateNotification = /* GraphQL */ `
  subscription OnUpdateNotification(
    $filter: ModelSubscriptionNotificationFilterInput
  ) {
    onUpdateNotification(filter: $filter) {
      id
      message
      notified
      notifier
      readby
      type
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onDeleteNotification = /* GraphQL */ `
  subscription OnDeleteNotification(
    $filter: ModelSubscriptionNotificationFilterInput
  ) {
    onDeleteNotification(filter: $filter) {
      id
      message
      notified
      notifier
      readby
      type
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onCreateMessage = /* GraphQL */ `
  subscription OnCreateMessage($filter: ModelSubscriptionMessageFilterInput) {
    onCreateMessage(filter: $filter) {
      id
      message
      sender
      receiver
      status
      roomID
      usersID
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onUpdateMessage = /* GraphQL */ `
  subscription OnUpdateMessage($filter: ModelSubscriptionMessageFilterInput) {
    onUpdateMessage(filter: $filter) {
      id
      message
      sender
      receiver
      status
      roomID
      usersID
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onDeleteMessage = /* GraphQL */ `
  subscription OnDeleteMessage($filter: ModelSubscriptionMessageFilterInput) {
    onDeleteMessage(filter: $filter) {
      id
      message
      sender
      receiver
      status
      roomID
      usersID
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onCreateRoom = /* GraphQL */ `
  subscription OnCreateRoom($filter: ModelSubscriptionRoomFilterInput) {
    onCreateRoom(filter: $filter) {
      id
      firstmember
      secondmember
      status
      Messages {
        nextToken
        __typename
      }
      usersID
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onUpdateRoom = /* GraphQL */ `
  subscription OnUpdateRoom($filter: ModelSubscriptionRoomFilterInput) {
    onUpdateRoom(filter: $filter) {
      id
      firstmember
      secondmember
      status
      Messages {
        nextToken
        __typename
      }
      usersID
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onDeleteRoom = /* GraphQL */ `
  subscription OnDeleteRoom($filter: ModelSubscriptionRoomFilterInput) {
    onDeleteRoom(filter: $filter) {
      id
      firstmember
      secondmember
      status
      Messages {
        nextToken
        __typename
      }
      usersID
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
export const onCreateReview = /* GraphQL */ `
  subscription OnCreateReview($filter: ModelSubscriptionReviewFilterInput) {
    onCreateReview(filter: $filter) {
      id
      review
      postid
      likes
      usersID
      rating
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onUpdateReview = /* GraphQL */ `
  subscription OnUpdateReview($filter: ModelSubscriptionReviewFilterInput) {
    onUpdateReview(filter: $filter) {
      id
      review
      postid
      likes
      usersID
      rating
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onDeleteReview = /* GraphQL */ `
  subscription OnDeleteReview($filter: ModelSubscriptionReviewFilterInput) {
    onDeleteReview(filter: $filter) {
      id
      review
      postid
      likes
      usersID
      rating
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onCreateRating = /* GraphQL */ `
  subscription OnCreateRating($filter: ModelSubscriptionRatingFilterInput) {
    onCreateRating(filter: $filter) {
      id
      rating
      postid
      usersID
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onUpdateRating = /* GraphQL */ `
  subscription OnUpdateRating($filter: ModelSubscriptionRatingFilterInput) {
    onUpdateRating(filter: $filter) {
      id
      rating
      postid
      usersID
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onDeleteRating = /* GraphQL */ `
  subscription OnDeleteRating($filter: ModelSubscriptionRatingFilterInput) {
    onDeleteRating(filter: $filter) {
      id
      rating
      postid
      usersID
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onCreateReport = /* GraphQL */ `
  subscription OnCreateReport($filter: ModelSubscriptionReportFilterInput) {
    onCreateReport(filter: $filter) {
      id
      report
      reporter
      reported
      issueid
      usersID
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onUpdateReport = /* GraphQL */ `
  subscription OnUpdateReport($filter: ModelSubscriptionReportFilterInput) {
    onUpdateReport(filter: $filter) {
      id
      report
      reporter
      reported
      issueid
      usersID
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onDeleteReport = /* GraphQL */ `
  subscription OnDeleteReport($filter: ModelSubscriptionReportFilterInput) {
    onDeleteReport(filter: $filter) {
      id
      report
      reporter
      reported
      issueid
      usersID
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
      Reports {
        nextToken
        __typename
      }
      Ratings {
        nextToken
        __typename
      }
      Reviews {
        nextToken
        __typename
      }
      Sales {
        nextToken
        __typename
      }
      Orders {
        nextToken
        __typename
      }
      Rooms {
        nextToken
        __typename
      }
      Messages {
        nextToken
        __typename
      }
      Cart {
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
      Sellers {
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
      Reports {
        nextToken
        __typename
      }
      Ratings {
        nextToken
        __typename
      }
      Reviews {
        nextToken
        __typename
      }
      Sales {
        nextToken
        __typename
      }
      Orders {
        nextToken
        __typename
      }
      Rooms {
        nextToken
        __typename
      }
      Messages {
        nextToken
        __typename
      }
      Cart {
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
      Sellers {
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
      Reports {
        nextToken
        __typename
      }
      Ratings {
        nextToken
        __typename
      }
      Reviews {
        nextToken
        __typename
      }
      Sales {
        nextToken
        __typename
      }
      Orders {
        nextToken
        __typename
      }
      Rooms {
        nextToken
        __typename
      }
      Messages {
        nextToken
        __typename
      }
      Cart {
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
      Sellers {
        nextToken
        __typename
      }
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onCreateTodo = /* GraphQL */ `
  subscription OnCreateTodo($filter: ModelSubscriptionTodoFilterInput) {
    onCreateTodo(filter: $filter) {
      id
      name
      description
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onUpdateTodo = /* GraphQL */ `
  subscription OnUpdateTodo($filter: ModelSubscriptionTodoFilterInput) {
    onUpdateTodo(filter: $filter) {
      id
      name
      description
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onDeleteTodo = /* GraphQL */ `
  subscription OnDeleteTodo($filter: ModelSubscriptionTodoFilterInput) {
    onDeleteTodo(filter: $filter) {
      id
      name
      description
      createdAt
      updatedAt
      __typename
    }
  }
`;
