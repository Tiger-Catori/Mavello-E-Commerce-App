import { StyleSheet, View, Text } from "react-native";
import AppSaveViewComponent from "../../components/views/AppSaveView";
import HomeHeaderComponent from "../../components/headers/HomeHeader";
import ProfileSectionButtonComponent from "../../components/buttons/ProfileSectionButton";
import { sharedPaddingHorizontal } from "../../styles/sharedStyles";
import AppTextComponent from "../../components/texts/AppText";
import {vs, s} from 'react-native-size-matters'
import { AppFonts } from "../../styles/fonts";
import { useNavigation } from "@react-navigation/native";
import {NativeStackNavigationProp} from "@react-navigation/native-stack"
import { SheetManager } from "react-native-actions-sheet";
import LanguageBottomSheetComponent from "../../components/language/LanguageBottomSheet";
import { useTranslation } from "react-i18next";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { RootStackParamList } from "../../navigation/types";
import {signOut} from "firebase/auth"
import { auth } from "../../config/firebase";

type ProfileScreenNavigationProp = NativeStackNavigationProp<RootStackParamList>;

const ProfileScreenComponent = () => {
  return (
    <ProfileScreen/>
  )
}
export default ProfileScreenComponent;

const ProfileScreen = () => {
  const navigation = useNavigation<ProfileScreenNavigationProp>();

  const { t } = useTranslation()

  const handleLogout = async () => {
    // Adding logout logic here
    await AsyncStorage.removeItem("USER_DATA");
    navigation.navigate("AuthStack")
    await signOut(auth)
  }

  return (
    <AppSaveViewComponent>
      <HomeHeaderComponent />

      <View style={styles.profileView}>
        <ProfileSectionButtonComponent
          title={t("profile_my_orders")}
          onPress={() => navigation.navigate("MyOrdersScreen")}
        />
        <ProfileSectionButtonComponent
          title={t("profile_language")}
          onPress={() => SheetManager.show("LANG_SHEET")}
        />
        {/*<LanguageBottomSheetComponent />*/}
        <ProfileSectionButtonComponent
          title={t("profile_logout")}
          onPress={handleLogout}
        />
        <AppTextComponent style={styles.profileText}>{t("profile_welcome", { userName: "Michael" })}</AppTextComponent>
      </View>
      <LanguageBottomSheetComponent />
    </AppSaveViewComponent>
  )
}

const styles = StyleSheet.create({
  profileView: {
    paddingHorizontal: sharedPaddingHorizontal
  },
  profileText: {
    fontSize: s(18),
    marginTop: vs(10),
    fontFamily: AppFonts.MontserratMedium
  }
})
