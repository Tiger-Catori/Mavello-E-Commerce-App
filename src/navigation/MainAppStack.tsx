import { createStackNavigator } from "@react-navigation/stack";
import AuthStackComponent from "./AuthStack";
import MainAppBottomTabsComponent from "./MainAppBottomTabs";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { AppColors } from "../styles/colors";
import CheckoutScreenComponent from "../screens/cart/CheckoutScreen";
import MyOrdersScreenComponent from "../screens/profile/MyOrdersScreen";
import { useTranslation } from "react-i18next";
import AsyncStorage from "@react-native-async-storage/async-storage"
import { useDispatch, useSelector } from "react-redux";
import { setLoading, setUserData } from "../store/reducers/userSlice";
import { useEffect } from "react";
import { RootState } from "../store/store";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../config/firebase";

const Stack = createStackNavigator()

const MainAppStackComponent = () => {
  return (
    <MainAppStack />
  )
}
export default MainAppStackComponent

const MainAppStack = () => {
  const { t } = useTranslation()

  const dispatch = useDispatch()
  const { userData, isLoading } = useSelector((state: RootState) => state.userSlice);

  const isUserLoggedIn = async () => {
    try {
      const storedUserData = await AsyncStorage.getItem("USER_DATA");
      console.log(storedUserData);

      if (storedUserData) {
        dispatch(setUserData(JSON.parse(storedUserData)));
      } else {
        dispatch(setLoading(false))
      }

    } catch (error) {
      console.error("Error reading stored user", error);
      dispatch(setLoading(false))
    }
  }

  useEffect(() => {
    isUserLoggedIn()
  }, [])

  useEffect(() => {
    onAuthStateChanged(auth, (userData) => {
      if (userData) {
        console.log("User is Signed In")
      } else {
        console.log("User is Signed Out")
      }
    })
  }, [])

  if (isLoading) {
    return (
      <View style={styles.loadScreen}>
        <ActivityIndicator size={"large"}
          color={AppColors.accentColor1}
        />
      </View>
    )
  }

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false
      }}
      initialRouteName={userData ? "MainAppBottomTabs" : "AuthStack"}
    >
      <Stack.Screen name="AuthStack" component={AuthStackComponent}/>
      <Stack.Screen name="MainAppBottomTabs" component={MainAppBottomTabsComponent} />
      <Stack.Screen name="CheckoutScreen" options={{
        headerShown: true,
        title: t("cart_checkout_screen")
      }} component={CheckoutScreenComponent} />
      <Stack.Screen name="MyOrdersScreen"
        options={{
          headerShown: true, title: t("profile_my_orders")
        }}
        component={MyOrdersScreenComponent}
      />
    </Stack.Navigator>
  )
}

const styles = StyleSheet.create({
  container: {
     backgroundColor: AppColors.white
  },
  loadScreen: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1
  }
 })
