/* eslint-disable */
// this is an auto generated file. This will be overwritten

export const createSeller = /* GraphQL */ `
  mutation CreateSeller(
    $input: CreateSellerInput!
    $condition: ModelSellerConditionInput
  ) {
    createSeller(input: $input, condition: $condition) {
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
export const updateSeller = /* GraphQL */ `
  mutation UpdateSeller(
    $input: UpdateSellerInput!
    $condition: ModelSellerConditionInput
  ) {
    updateSeller(input: $input, condition: $condition) {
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
export const deleteSeller = /* GraphQL */ `
  mutation DeleteSeller(
    $input: DeleteSellerInput!
    $condition: ModelSellerConditionInput
  ) {
    deleteSeller(input: $input, condition: $condition) {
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
export const createProduct = /* GraphQL */ `
  mutation CreateProduct(
    $input: CreateProductInput!
    $condition: ModelProductConditionInput
  ) {
    createProduct(input: $input, condition: $condition) {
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
export const updateProduct = /* GraphQL */ `
  mutation UpdateProduct(
    $input: UpdateProductInput!
    $condition: ModelProductConditionInput
  ) {
    updateProduct(input: $input, condition: $condition) {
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
export const deleteProduct = /* GraphQL */ `
  mutation DeleteProduct(
    $input: DeleteProductInput!
    $condition: ModelProductConditionInput
  ) {
    deleteProduct(input: $input, condition: $condition) {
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
export const createVibe = /* GraphQL */ `
  mutation CreateVibe(
    $input: CreateVibeInput!
    $condition: ModelVibeConditionInput
  ) {
    createVibe(input: $input, condition: $condition) {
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
export const updateVibe = /* GraphQL */ `
  mutation UpdateVibe(
    $input: UpdateVibeInput!
    $condition: ModelVibeConditionInput
  ) {
    updateVibe(input: $input, condition: $condition) {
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
export const deleteVibe = /* GraphQL */ `
  mutation DeleteVibe(
    $input: DeleteVibeInput!
    $condition: ModelVibeConditionInput
  ) {
    deleteVibe(input: $input, condition: $condition) {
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
export const createCart = /* GraphQL */ `
  mutation CreateCart(
    $input: CreateCartInput!
    $condition: ModelCartConditionInput
  ) {
    createCart(input: $input, condition: $condition) {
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
export const updateCart = /* GraphQL */ `
  mutation UpdateCart(
    $input: UpdateCartInput!
    $condition: ModelCartConditionInput
  ) {
    updateCart(input: $input, condition: $condition) {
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
export const deleteCart = /* GraphQL */ `
  mutation DeleteCart(
    $input: DeleteCartInput!
    $condition: ModelCartConditionInput
  ) {
    deleteCart(input: $input, condition: $condition) {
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
export const createNotification = /* GraphQL */ `
  mutation CreateNotification(
    $input: CreateNotificationInput!
    $condition: ModelNotificationConditionInput
  ) {
    createNotification(input: $input, condition: $condition) {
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
export const updateNotification = /* GraphQL */ `
  mutation UpdateNotification(
    $input: UpdateNotificationInput!
    $condition: ModelNotificationConditionInput
  ) {
    updateNotification(input: $input, condition: $condition) {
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
export const deleteNotification = /* GraphQL */ `
  mutation DeleteNotification(
    $input: DeleteNotificationInput!
    $condition: ModelNotificationConditionInput
  ) {
    deleteNotification(input: $input, condition: $condition) {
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
export const createMessage = /* GraphQL */ `
  mutation CreateMessage(
    $input: CreateMessageInput!
    $condition: ModelMessageConditionInput
  ) {
    createMessage(input: $input, condition: $condition) {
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
export const updateMessage = /* GraphQL */ `
  mutation UpdateMessage(
    $input: UpdateMessageInput!
    $condition: ModelMessageConditionInput
  ) {
    updateMessage(input: $input, condition: $condition) {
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
export const deleteMessage = /* GraphQL */ `
  mutation DeleteMessage(
    $input: DeleteMessageInput!
    $condition: ModelMessageConditionInput
  ) {
    deleteMessage(input: $input, condition: $condition) {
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
export const createRoom = /* GraphQL */ `
  mutation CreateRoom(
    $input: CreateRoomInput!
    $condition: ModelRoomConditionInput
  ) {
    createRoom(input: $input, condition: $condition) {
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
export const updateRoom = /* GraphQL */ `
  mutation UpdateRoom(
    $input: UpdateRoomInput!
    $condition: ModelRoomConditionInput
  ) {
    updateRoom(input: $input, condition: $condition) {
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
export const deleteRoom = /* GraphQL */ `
  mutation DeleteRoom(
    $input: DeleteRoomInput!
    $condition: ModelRoomConditionInput
  ) {
    deleteRoom(input: $input, condition: $condition) {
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
export const createOrder = /* GraphQL */ `
  mutation CreateOrder(
    $input: CreateOrderInput!
    $condition: ModelOrderConditionInput
  ) {
    createOrder(input: $input, condition: $condition) {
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
export const updateOrder = /* GraphQL */ `
  mutation UpdateOrder(
    $input: UpdateOrderInput!
    $condition: ModelOrderConditionInput
  ) {
    updateOrder(input: $input, condition: $condition) {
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
export const deleteOrder = /* GraphQL */ `
  mutation DeleteOrder(
    $input: DeleteOrderInput!
    $condition: ModelOrderConditionInput
  ) {
    deleteOrder(input: $input, condition: $condition) {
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
export const createSale = /* GraphQL */ `
  mutation CreateSale(
    $input: CreateSaleInput!
    $condition: ModelSaleConditionInput
  ) {
    createSale(input: $input, condition: $condition) {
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
export const updateSale = /* GraphQL */ `
  mutation UpdateSale(
    $input: UpdateSaleInput!
    $condition: ModelSaleConditionInput
  ) {
    updateSale(input: $input, condition: $condition) {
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
export const deleteSale = /* GraphQL */ `
  mutation DeleteSale(
    $input: DeleteSaleInput!
    $condition: ModelSaleConditionInput
  ) {
    deleteSale(input: $input, condition: $condition) {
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
export const createReview = /* GraphQL */ `
  mutation CreateReview(
    $input: CreateReviewInput!
    $condition: ModelReviewConditionInput
  ) {
    createReview(input: $input, condition: $condition) {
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
export const updateReview = /* GraphQL */ `
  mutation UpdateReview(
    $input: UpdateReviewInput!
    $condition: ModelReviewConditionInput
  ) {
    updateReview(input: $input, condition: $condition) {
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
export const deleteReview = /* GraphQL */ `
  mutation DeleteReview(
    $input: DeleteReviewInput!
    $condition: ModelReviewConditionInput
  ) {
    deleteReview(input: $input, condition: $condition) {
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
export const createRating = /* GraphQL */ `
  mutation CreateRating(
    $input: CreateRatingInput!
    $condition: ModelRatingConditionInput
  ) {
    createRating(input: $input, condition: $condition) {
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
export const updateRating = /* GraphQL */ `
  mutation UpdateRating(
    $input: UpdateRatingInput!
    $condition: ModelRatingConditionInput
  ) {
    updateRating(input: $input, condition: $condition) {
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
export const deleteRating = /* GraphQL */ `
  mutation DeleteRating(
    $input: DeleteRatingInput!
    $condition: ModelRatingConditionInput
  ) {
    deleteRating(input: $input, condition: $condition) {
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
export const createReport = /* GraphQL */ `
  mutation CreateReport(
    $input: CreateReportInput!
    $condition: ModelReportConditionInput
  ) {
    createReport(input: $input, condition: $condition) {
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
export const updateReport = /* GraphQL */ `
  mutation UpdateReport(
    $input: UpdateReportInput!
    $condition: ModelReportConditionInput
  ) {
    updateReport(input: $input, condition: $condition) {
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
export const deleteReport = /* GraphQL */ `
  mutation DeleteReport(
    $input: DeleteReportInput!
    $condition: ModelReportConditionInput
  ) {
    deleteReport(input: $input, condition: $condition) {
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
export const createUsers = /* GraphQL */ `
  mutation CreateUsers(
    $input: CreateUsersInput!
    $condition: ModelUsersConditionInput
  ) {
    createUsers(input: $input, condition: $condition) {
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
export const updateUsers = /* GraphQL */ `
  mutation UpdateUsers(
    $input: UpdateUsersInput!
    $condition: ModelUsersConditionInput
  ) {
    updateUsers(input: $input, condition: $condition) {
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
export const deleteUsers = /* GraphQL */ `
  mutation DeleteUsers(
    $input: DeleteUsersInput!
    $condition: ModelUsersConditionInput
  ) {
    deleteUsers(input: $input, condition: $condition) {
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
export const createTodo = /* GraphQL */ `
  mutation CreateTodo(
    $input: CreateTodoInput!
    $condition: ModelTodoConditionInput
  ) {
    createTodo(input: $input, condition: $condition) {
      id
      name
      description
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const updateTodo = /* GraphQL */ `
  mutation UpdateTodo(
    $input: UpdateTodoInput!
    $condition: ModelTodoConditionInput
  ) {
    updateTodo(input: $input, condition: $condition) {
      id
      name
      description
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const deleteTodo = /* GraphQL */ `
  mutation DeleteTodo(
    $input: DeleteTodoInput!
    $condition: ModelTodoConditionInput
  ) {
    deleteTodo(input: $input, condition: $condition) {
      id
      name
      description
      createdAt
      updatedAt
      __typename
    }
  }
`;
