const config = {
  "aws_project_region": "us-east-1",
  "aws_appsync_graphqlEndpoint": "https://pvhxvgwmujcz7hutyk7ujrhmh4.appsync-api.us-east-1.amazonaws.com/graphql",
  "aws_appsync_region": "us-east-1",
  "aws_appsync_authenticationType": "API_KEY",
  "aws_appsync_apiKey": "da2-zv3xnfrogfgixmrq3jx7x2lmdm",
  "aws_cognito_identity_pool_id": "us-east-1:4c7bd443-2f84-44ec-9cae-851779bdb654",
  "aws_cognito_region": "us-east-1",
  "aws_user_pools_id": "us-east-1_UPuLqbUQT",
  "aws_user_pools_web_client_id": "207mvsakq6knm9vt4p9qld692d",
  "oauth": {},
  "aws_cognito_username_attributes": [
    "EMAIL",
    "PHONE_NUMBER"
  ],
  "aws_cognito_social_providers": [],
  "aws_cognito_signup_attributes": [
    "EMAIL"
  ],
  "aws_cognito_mfa_configuration": "OFF",
  "aws_cognito_mfa_types": [
    "SMS"
  ],
  "aws_cognito_password_protection_settings": {
    "passwordPolicyMinLength": 8,
    "passwordPolicyCharacters": []
  },
  "aws_cognito_verification_mechanisms": [
    "EMAIL"
  ],
  "aws_user_files_s3_bucket": "varsitychats-storage-6a479c00160431-dev",
  "aws_user_files_s3_bucket_region": "us-east-1"
  }

  export default config;