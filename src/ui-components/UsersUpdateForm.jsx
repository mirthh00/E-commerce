/***************************************************************************
 * The contents of this file were generated with Amplify Studio.           *
 * Please refrain from making any modifications to this file.              *
 * Any changes to this file will be overwritten when running amplify pull. *
 **************************************************************************/

/* eslint-disable */
import * as React from "react";
import {
  Badge,
  Button,
  Divider,
  Flex,
  Grid,
  Icon,
  ScrollView,
  Text,
  TextField,
  useTheme,
} from "@aws-amplify/ui-react";
import { fetchByPath, getOverrideProps, validateField } from "./utils";
import { generateClient } from "aws-amplify/api";
import { getUsers } from "../graphql/queries";
import { updateUsers } from "../graphql/mutations";
const client = generateClient();
function ArrayField({
  items = [],
  onChange,
  label,
  inputFieldRef,
  children,
  hasError,
  setFieldValue,
  currentFieldValue,
  defaultFieldValue,
  lengthLimit,
  getBadgeText,
  runValidationTasks,
  errorMessage,
}) {
  const labelElement = <Text>{label}</Text>;
  const {
    tokens: {
      components: {
        fieldmessages: { error: errorStyles },
      },
    },
  } = useTheme();
  const [selectedBadgeIndex, setSelectedBadgeIndex] = React.useState();
  const [isEditing, setIsEditing] = React.useState();
  React.useEffect(() => {
    if (isEditing) {
      inputFieldRef?.current?.focus();
    }
  }, [isEditing]);
  const removeItem = async (removeIndex) => {
    const newItems = items.filter((value, index) => index !== removeIndex);
    await onChange(newItems);
    setSelectedBadgeIndex(undefined);
  };
  const addItem = async () => {
    const { hasError } = runValidationTasks();
    if (
      currentFieldValue !== undefined &&
      currentFieldValue !== null &&
      currentFieldValue !== "" &&
      !hasError
    ) {
      const newItems = [...items];
      if (selectedBadgeIndex !== undefined) {
        newItems[selectedBadgeIndex] = currentFieldValue;
        setSelectedBadgeIndex(undefined);
      } else {
        newItems.push(currentFieldValue);
      }
      await onChange(newItems);
      setIsEditing(false);
    }
  };
  const arraySection = (
    <React.Fragment>
      {!!items?.length && (
        <ScrollView height="inherit" width="inherit" maxHeight={"7rem"}>
          {items.map((value, index) => {
            return (
              <Badge
                key={index}
                style={{
                  cursor: "pointer",
                  alignItems: "center",
                  marginRight: 3,
                  marginTop: 3,
                  backgroundColor:
                    index === selectedBadgeIndex ? "#B8CEF9" : "",
                }}
                onClick={() => {
                  setSelectedBadgeIndex(index);
                  setFieldValue(items[index]);
                  setIsEditing(true);
                }}
              >
                {getBadgeText ? getBadgeText(value) : value.toString()}
                <Icon
                  style={{
                    cursor: "pointer",
                    paddingLeft: 3,
                    width: 20,
                    height: 20,
                  }}
                  viewBox={{ width: 20, height: 20 }}
                  paths={[
                    {
                      d: "M10 10l5.09-5.09L10 10l5.09 5.09L10 10zm0 0L4.91 4.91 10 10l-5.09 5.09L10 10z",
                      stroke: "black",
                    },
                  ]}
                  ariaLabel="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    removeItem(index);
                  }}
                />
              </Badge>
            );
          })}
        </ScrollView>
      )}
      <Divider orientation="horizontal" marginTop={5} />
    </React.Fragment>
  );
  if (lengthLimit !== undefined && items.length >= lengthLimit && !isEditing) {
    return (
      <React.Fragment>
        {labelElement}
        {arraySection}
      </React.Fragment>
    );
  }
  return (
    <React.Fragment>
      {labelElement}
      {isEditing && children}
      {!isEditing ? (
        <>
          <Button
            onClick={() => {
              setIsEditing(true);
            }}
          >
            Add item
          </Button>
          {errorMessage && hasError && (
            <Text color={errorStyles.color} fontSize={errorStyles.fontSize}>
              {errorMessage}
            </Text>
          )}
        </>
      ) : (
        <Flex justifyContent="flex-end">
          {(currentFieldValue || isEditing) && (
            <Button
              children="Cancel"
              type="button"
              size="small"
              onClick={() => {
                setFieldValue(defaultFieldValue);
                setIsEditing(false);
                setSelectedBadgeIndex(undefined);
              }}
            ></Button>
          )}
          <Button size="small" variation="link" onClick={addItem}>
            {selectedBadgeIndex !== undefined ? "Save" : "Add"}
          </Button>
        </Flex>
      )}
      {arraySection}
    </React.Fragment>
  );
}
export default function UsersUpdateForm(props) {
  const {
    id: idProp,
    users: usersModelProp,
    onSuccess,
    onError,
    onSubmit,
    onValidate,
    onChange,
    overrides,
    ...rest
  } = props;
  const initialValues = {
    email: "",
    phone: "",
    address: "",
    profile: "",
    gender: "",
    ethnicity: "",
    birthday: "",
    country: "",
    isFirstLogin: "",
    followers: [],
    status: "",
    products: [],
    account: "",
    username: "",
    fullname: "",
    interests: [],
  };
  const [email, setEmail] = React.useState(initialValues.email);
  const [phone, setPhone] = React.useState(initialValues.phone);
  const [address, setAddress] = React.useState(initialValues.address);
  const [profile, setProfile] = React.useState(initialValues.profile);
  const [gender, setGender] = React.useState(initialValues.gender);
  const [ethnicity, setEthnicity] = React.useState(initialValues.ethnicity);
  const [birthday, setBirthday] = React.useState(initialValues.birthday);
  const [country, setCountry] = React.useState(initialValues.country);
  const [isFirstLogin, setIsFirstLogin] = React.useState(
    initialValues.isFirstLogin
  );
  const [followers, setFollowers] = React.useState(initialValues.followers);
  const [status, setStatus] = React.useState(initialValues.status);
  const [products, setProducts] = React.useState(initialValues.products);
  const [account, setAccount] = React.useState(initialValues.account);
  const [username, setUsername] = React.useState(initialValues.username);
  const [fullname, setFullname] = React.useState(initialValues.fullname);
  const [interests, setInterests] = React.useState(initialValues.interests);
  const [errors, setErrors] = React.useState({});
  const resetStateValues = () => {
    const cleanValues = usersRecord
      ? { ...initialValues, ...usersRecord }
      : initialValues;
    setEmail(cleanValues.email);
    setPhone(cleanValues.phone);
    setAddress(cleanValues.address);
    setProfile(cleanValues.profile);
    setGender(cleanValues.gender);
    setEthnicity(cleanValues.ethnicity);
    setBirthday(cleanValues.birthday);
    setCountry(cleanValues.country);
    setIsFirstLogin(cleanValues.isFirstLogin);
    setFollowers(cleanValues.followers ?? []);
    setCurrentFollowersValue("");
    setStatus(cleanValues.status);
    setProducts(cleanValues.products ?? []);
    setCurrentProductsValue("");
    setAccount(cleanValues.account);
    setUsername(cleanValues.username);
    setFullname(cleanValues.fullname);
    setInterests(cleanValues.interests ?? []);
    setCurrentInterestsValue("");
    setErrors({});
  };
  const [usersRecord, setUsersRecord] = React.useState(usersModelProp);
  React.useEffect(() => {
    const queryData = async () => {
      const record = idProp
        ? (
            await client.graphql({
              query: getUsers.replaceAll("__typename", ""),
              variables: { id: idProp },
            })
          )?.data?.getUsers
        : usersModelProp;
      setUsersRecord(record);
    };
    queryData();
  }, [idProp, usersModelProp]);
  React.useEffect(resetStateValues, [usersRecord]);
  const [currentFollowersValue, setCurrentFollowersValue] = React.useState("");
  const followersRef = React.createRef();
  const [currentProductsValue, setCurrentProductsValue] = React.useState("");
  const productsRef = React.createRef();
  const [currentInterestsValue, setCurrentInterestsValue] = React.useState("");
  const interestsRef = React.createRef();
  const validations = {
    email: [],
    phone: [],
    address: [],
    profile: [],
    gender: [],
    ethnicity: [],
    birthday: [],
    country: [],
    isFirstLogin: [],
    followers: [],
    status: [],
    products: [],
    account: [],
    username: [],
    fullname: [],
    interests: [],
  };
  const runValidationTasks = async (
    fieldName,
    currentValue,
    getDisplayValue
  ) => {
    const value =
      currentValue && getDisplayValue
        ? getDisplayValue(currentValue)
        : currentValue;
    let validationResponse = validateField(value, validations[fieldName]);
    const customValidator = fetchByPath(onValidate, fieldName);
    if (customValidator) {
      validationResponse = await customValidator(value, validationResponse);
    }
    setErrors((errors) => ({ ...errors, [fieldName]: validationResponse }));
    return validationResponse;
  };
  return (
    <Grid
      as="form"
      rowGap="15px"
      columnGap="15px"
      padding="20px"
      onSubmit={async (event) => {
        event.preventDefault();
        let modelFields = {
          email: email ?? null,
          phone: phone ?? null,
          address: address ?? null,
          profile: profile ?? null,
          gender: gender ?? null,
          ethnicity: ethnicity ?? null,
          birthday: birthday ?? null,
          country: country ?? null,
          isFirstLogin: isFirstLogin ?? null,
          followers: followers ?? null,
          status: status ?? null,
          products: products ?? null,
          account: account ?? null,
          username: username ?? null,
          fullname: fullname ?? null,
          interests: interests ?? null,
        };
        const validationResponses = await Promise.all(
          Object.keys(validations).reduce((promises, fieldName) => {
            if (Array.isArray(modelFields[fieldName])) {
              promises.push(
                ...modelFields[fieldName].map((item) =>
                  runValidationTasks(fieldName, item)
                )
              );
              return promises;
            }
            promises.push(
              runValidationTasks(fieldName, modelFields[fieldName])
            );
            return promises;
          }, [])
        );
        if (validationResponses.some((r) => r.hasError)) {
          return;
        }
        if (onSubmit) {
          modelFields = onSubmit(modelFields);
        }
        try {
          Object.entries(modelFields).forEach(([key, value]) => {
            if (typeof value === "string" && value === "") {
              modelFields[key] = null;
            }
          });
          await client.graphql({
            query: updateUsers.replaceAll("__typename", ""),
            variables: {
              input: {
                id: usersRecord.id,
                ...modelFields,
              },
            },
          });
          if (onSuccess) {
            onSuccess(modelFields);
          }
        } catch (err) {
          if (onError) {
            const messages = err.errors.map((e) => e.message).join("\n");
            onError(modelFields, messages);
          }
        }
      }}
      {...getOverrideProps(overrides, "UsersUpdateForm")}
      {...rest}
    >
      <TextField
        label="Email"
        isRequired={false}
        isReadOnly={false}
        value={email}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              email: value,
              phone,
              address,
              profile,
              gender,
              ethnicity,
              birthday,
              country,
              isFirstLogin,
              followers,
              status,
              products,
              account,
              username,
              fullname,
              interests,
            };
            const result = onChange(modelFields);
            value = result?.email ?? value;
          }
          if (errors.email?.hasError) {
            runValidationTasks("email", value);
          }
          setEmail(value);
        }}
        onBlur={() => runValidationTasks("email", email)}
        errorMessage={errors.email?.errorMessage}
        hasError={errors.email?.hasError}
        {...getOverrideProps(overrides, "email")}
      ></TextField>
      <TextField
        label="Phone"
        isRequired={false}
        isReadOnly={false}
        value={phone}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              email,
              phone: value,
              address,
              profile,
              gender,
              ethnicity,
              birthday,
              country,
              isFirstLogin,
              followers,
              status,
              products,
              account,
              username,
              fullname,
              interests,
            };
            const result = onChange(modelFields);
            value = result?.phone ?? value;
          }
          if (errors.phone?.hasError) {
            runValidationTasks("phone", value);
          }
          setPhone(value);
        }}
        onBlur={() => runValidationTasks("phone", phone)}
        errorMessage={errors.phone?.errorMessage}
        hasError={errors.phone?.hasError}
        {...getOverrideProps(overrides, "phone")}
      ></TextField>
      <TextField
        label="Address"
        isRequired={false}
        isReadOnly={false}
        value={address}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              email,
              phone,
              address: value,
              profile,
              gender,
              ethnicity,
              birthday,
              country,
              isFirstLogin,
              followers,
              status,
              products,
              account,
              username,
              fullname,
              interests,
            };
            const result = onChange(modelFields);
            value = result?.address ?? value;
          }
          if (errors.address?.hasError) {
            runValidationTasks("address", value);
          }
          setAddress(value);
        }}
        onBlur={() => runValidationTasks("address", address)}
        errorMessage={errors.address?.errorMessage}
        hasError={errors.address?.hasError}
        {...getOverrideProps(overrides, "address")}
      ></TextField>
      <TextField
        label="Profile"
        isRequired={false}
        isReadOnly={false}
        value={profile}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              email,
              phone,
              address,
              profile: value,
              gender,
              ethnicity,
              birthday,
              country,
              isFirstLogin,
              followers,
              status,
              products,
              account,
              username,
              fullname,
              interests,
            };
            const result = onChange(modelFields);
            value = result?.profile ?? value;
          }
          if (errors.profile?.hasError) {
            runValidationTasks("profile", value);
          }
          setProfile(value);
        }}
        onBlur={() => runValidationTasks("profile", profile)}
        errorMessage={errors.profile?.errorMessage}
        hasError={errors.profile?.hasError}
        {...getOverrideProps(overrides, "profile")}
      ></TextField>
      <TextField
        label="Gender"
        isRequired={false}
        isReadOnly={false}
        value={gender}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              email,
              phone,
              address,
              profile,
              gender: value,
              ethnicity,
              birthday,
              country,
              isFirstLogin,
              followers,
              status,
              products,
              account,
              username,
              fullname,
              interests,
            };
            const result = onChange(modelFields);
            value = result?.gender ?? value;
          }
          if (errors.gender?.hasError) {
            runValidationTasks("gender", value);
          }
          setGender(value);
        }}
        onBlur={() => runValidationTasks("gender", gender)}
        errorMessage={errors.gender?.errorMessage}
        hasError={errors.gender?.hasError}
        {...getOverrideProps(overrides, "gender")}
      ></TextField>
      <TextField
        label="Ethnicity"
        isRequired={false}
        isReadOnly={false}
        value={ethnicity}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              email,
              phone,
              address,
              profile,
              gender,
              ethnicity: value,
              birthday,
              country,
              isFirstLogin,
              followers,
              status,
              products,
              account,
              username,
              fullname,
              interests,
            };
            const result = onChange(modelFields);
            value = result?.ethnicity ?? value;
          }
          if (errors.ethnicity?.hasError) {
            runValidationTasks("ethnicity", value);
          }
          setEthnicity(value);
        }}
        onBlur={() => runValidationTasks("ethnicity", ethnicity)}
        errorMessage={errors.ethnicity?.errorMessage}
        hasError={errors.ethnicity?.hasError}
        {...getOverrideProps(overrides, "ethnicity")}
      ></TextField>
      <TextField
        label="Birthday"
        isRequired={false}
        isReadOnly={false}
        value={birthday}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              email,
              phone,
              address,
              profile,
              gender,
              ethnicity,
              birthday: value,
              country,
              isFirstLogin,
              followers,
              status,
              products,
              account,
              username,
              fullname,
              interests,
            };
            const result = onChange(modelFields);
            value = result?.birthday ?? value;
          }
          if (errors.birthday?.hasError) {
            runValidationTasks("birthday", value);
          }
          setBirthday(value);
        }}
        onBlur={() => runValidationTasks("birthday", birthday)}
        errorMessage={errors.birthday?.errorMessage}
        hasError={errors.birthday?.hasError}
        {...getOverrideProps(overrides, "birthday")}
      ></TextField>
      <TextField
        label="Country"
        isRequired={false}
        isReadOnly={false}
        value={country}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              email,
              phone,
              address,
              profile,
              gender,
              ethnicity,
              birthday,
              country: value,
              isFirstLogin,
              followers,
              status,
              products,
              account,
              username,
              fullname,
              interests,
            };
            const result = onChange(modelFields);
            value = result?.country ?? value;
          }
          if (errors.country?.hasError) {
            runValidationTasks("country", value);
          }
          setCountry(value);
        }}
        onBlur={() => runValidationTasks("country", country)}
        errorMessage={errors.country?.errorMessage}
        hasError={errors.country?.hasError}
        {...getOverrideProps(overrides, "country")}
      ></TextField>
      <TextField
        label="Is first login"
        isRequired={false}
        isReadOnly={false}
        value={isFirstLogin}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              email,
              phone,
              address,
              profile,
              gender,
              ethnicity,
              birthday,
              country,
              isFirstLogin: value,
              followers,
              status,
              products,
              account,
              username,
              fullname,
              interests,
            };
            const result = onChange(modelFields);
            value = result?.isFirstLogin ?? value;
          }
          if (errors.isFirstLogin?.hasError) {
            runValidationTasks("isFirstLogin", value);
          }
          setIsFirstLogin(value);
        }}
        onBlur={() => runValidationTasks("isFirstLogin", isFirstLogin)}
        errorMessage={errors.isFirstLogin?.errorMessage}
        hasError={errors.isFirstLogin?.hasError}
        {...getOverrideProps(overrides, "isFirstLogin")}
      ></TextField>
      <ArrayField
        onChange={async (items) => {
          let values = items;
          if (onChange) {
            const modelFields = {
              email,
              phone,
              address,
              profile,
              gender,
              ethnicity,
              birthday,
              country,
              isFirstLogin,
              followers: values,
              status,
              products,
              account,
              username,
              fullname,
              interests,
            };
            const result = onChange(modelFields);
            values = result?.followers ?? values;
          }
          setFollowers(values);
          setCurrentFollowersValue("");
        }}
        currentFieldValue={currentFollowersValue}
        label={"Followers"}
        items={followers}
        hasError={errors?.followers?.hasError}
        runValidationTasks={async () =>
          await runValidationTasks("followers", currentFollowersValue)
        }
        errorMessage={errors?.followers?.errorMessage}
        setFieldValue={setCurrentFollowersValue}
        inputFieldRef={followersRef}
        defaultFieldValue={""}
      >
        <TextField
          label="Followers"
          isRequired={false}
          isReadOnly={false}
          value={currentFollowersValue}
          onChange={(e) => {
            let { value } = e.target;
            if (errors.followers?.hasError) {
              runValidationTasks("followers", value);
            }
            setCurrentFollowersValue(value);
          }}
          onBlur={() => runValidationTasks("followers", currentFollowersValue)}
          errorMessage={errors.followers?.errorMessage}
          hasError={errors.followers?.hasError}
          ref={followersRef}
          labelHidden={true}
          {...getOverrideProps(overrides, "followers")}
        ></TextField>
      </ArrayField>
      <TextField
        label="Status"
        isRequired={false}
        isReadOnly={false}
        value={status}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              email,
              phone,
              address,
              profile,
              gender,
              ethnicity,
              birthday,
              country,
              isFirstLogin,
              followers,
              status: value,
              products,
              account,
              username,
              fullname,
              interests,
            };
            const result = onChange(modelFields);
            value = result?.status ?? value;
          }
          if (errors.status?.hasError) {
            runValidationTasks("status", value);
          }
          setStatus(value);
        }}
        onBlur={() => runValidationTasks("status", status)}
        errorMessage={errors.status?.errorMessage}
        hasError={errors.status?.hasError}
        {...getOverrideProps(overrides, "status")}
      ></TextField>
      <ArrayField
        onChange={async (items) => {
          let values = items;
          if (onChange) {
            const modelFields = {
              email,
              phone,
              address,
              profile,
              gender,
              ethnicity,
              birthday,
              country,
              isFirstLogin,
              followers,
              status,
              products: values,
              account,
              username,
              fullname,
              interests,
            };
            const result = onChange(modelFields);
            values = result?.products ?? values;
          }
          setProducts(values);
          setCurrentProductsValue("");
        }}
        currentFieldValue={currentProductsValue}
        label={"Products"}
        items={products}
        hasError={errors?.products?.hasError}
        runValidationTasks={async () =>
          await runValidationTasks("products", currentProductsValue)
        }
        errorMessage={errors?.products?.errorMessage}
        setFieldValue={setCurrentProductsValue}
        inputFieldRef={productsRef}
        defaultFieldValue={""}
      >
        <TextField
          label="Products"
          isRequired={false}
          isReadOnly={false}
          value={currentProductsValue}
          onChange={(e) => {
            let { value } = e.target;
            if (errors.products?.hasError) {
              runValidationTasks("products", value);
            }
            setCurrentProductsValue(value);
          }}
          onBlur={() => runValidationTasks("products", currentProductsValue)}
          errorMessage={errors.products?.errorMessage}
          hasError={errors.products?.hasError}
          ref={productsRef}
          labelHidden={true}
          {...getOverrideProps(overrides, "products")}
        ></TextField>
      </ArrayField>
      <TextField
        label="Account"
        isRequired={false}
        isReadOnly={false}
        value={account}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              email,
              phone,
              address,
              profile,
              gender,
              ethnicity,
              birthday,
              country,
              isFirstLogin,
              followers,
              status,
              products,
              account: value,
              username,
              fullname,
              interests,
            };
            const result = onChange(modelFields);
            value = result?.account ?? value;
          }
          if (errors.account?.hasError) {
            runValidationTasks("account", value);
          }
          setAccount(value);
        }}
        onBlur={() => runValidationTasks("account", account)}
        errorMessage={errors.account?.errorMessage}
        hasError={errors.account?.hasError}
        {...getOverrideProps(overrides, "account")}
      ></TextField>
      <TextField
        label="Username"
        isRequired={false}
        isReadOnly={false}
        value={username}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              email,
              phone,
              address,
              profile,
              gender,
              ethnicity,
              birthday,
              country,
              isFirstLogin,
              followers,
              status,
              products,
              account,
              username: value,
              fullname,
              interests,
            };
            const result = onChange(modelFields);
            value = result?.username ?? value;
          }
          if (errors.username?.hasError) {
            runValidationTasks("username", value);
          }
          setUsername(value);
        }}
        onBlur={() => runValidationTasks("username", username)}
        errorMessage={errors.username?.errorMessage}
        hasError={errors.username?.hasError}
        {...getOverrideProps(overrides, "username")}
      ></TextField>
      <TextField
        label="Fullname"
        isRequired={false}
        isReadOnly={false}
        value={fullname}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              email,
              phone,
              address,
              profile,
              gender,
              ethnicity,
              birthday,
              country,
              isFirstLogin,
              followers,
              status,
              products,
              account,
              username,
              fullname: value,
              interests,
            };
            const result = onChange(modelFields);
            value = result?.fullname ?? value;
          }
          if (errors.fullname?.hasError) {
            runValidationTasks("fullname", value);
          }
          setFullname(value);
        }}
        onBlur={() => runValidationTasks("fullname", fullname)}
        errorMessage={errors.fullname?.errorMessage}
        hasError={errors.fullname?.hasError}
        {...getOverrideProps(overrides, "fullname")}
      ></TextField>
      <ArrayField
        onChange={async (items) => {
          let values = items;
          if (onChange) {
            const modelFields = {
              email,
              phone,
              address,
              profile,
              gender,
              ethnicity,
              birthday,
              country,
              isFirstLogin,
              followers,
              status,
              products,
              account,
              username,
              fullname,
              interests: values,
            };
            const result = onChange(modelFields);
            values = result?.interests ?? values;
          }
          setInterests(values);
          setCurrentInterestsValue("");
        }}
        currentFieldValue={currentInterestsValue}
        label={"Interests"}
        items={interests}
        hasError={errors?.interests?.hasError}
        runValidationTasks={async () =>
          await runValidationTasks("interests", currentInterestsValue)
        }
        errorMessage={errors?.interests?.errorMessage}
        setFieldValue={setCurrentInterestsValue}
        inputFieldRef={interestsRef}
        defaultFieldValue={""}
      >
        <TextField
          label="Interests"
          isRequired={false}
          isReadOnly={false}
          value={currentInterestsValue}
          onChange={(e) => {
            let { value } = e.target;
            if (errors.interests?.hasError) {
              runValidationTasks("interests", value);
            }
            setCurrentInterestsValue(value);
          }}
          onBlur={() => runValidationTasks("interests", currentInterestsValue)}
          errorMessage={errors.interests?.errorMessage}
          hasError={errors.interests?.hasError}
          ref={interestsRef}
          labelHidden={true}
          {...getOverrideProps(overrides, "interests")}
        ></TextField>
      </ArrayField>
      <Flex
        justifyContent="space-between"
        {...getOverrideProps(overrides, "CTAFlex")}
      >
        <Button
          children="Reset"
          type="reset"
          onClick={(event) => {
            event.preventDefault();
            resetStateValues();
          }}
          isDisabled={!(idProp || usersModelProp)}
          {...getOverrideProps(overrides, "ResetButton")}
        ></Button>
        <Flex
          gap="15px"
          {...getOverrideProps(overrides, "RightAlignCTASubFlex")}
        >
          <Button
            children="Submit"
            type="submit"
            variation="primary"
            isDisabled={
              !(idProp || usersModelProp) ||
              Object.values(errors).some((e) => e?.hasError)
            }
            {...getOverrideProps(overrides, "SubmitButton")}
          ></Button>
        </Flex>
      </Flex>
    </Grid>
  );
}
