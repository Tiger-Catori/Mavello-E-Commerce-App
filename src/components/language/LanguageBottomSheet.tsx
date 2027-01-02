import { ScrollView, StyleSheet, View } from "react-native"
import ActionSheet, { SheetManager } from 'react-native-actions-sheet'
import AppTextComponent from "../texts/AppText"
import AppButtonComponent from "../buttons/AppButton"
import { AppColors } from "../../styles/colors"
import { s, vs } from 'react-native-size-matters'
import RadioWithTitleComponent from "../inputs/RadioWithTitle"
import { languagesArr } from "../../localization/languagesList"
import { useEffect, useState } from "react"
import i18n from "../../localization/i18n"
import { useTranslation } from "react-i18next"

const LanguageBottomSheetComponent = () => {
  return <LanguageBottomSheet />
}
export default LanguageBottomSheetComponent

const LanguageBottomSheet = () => {
  const [selectedLang, setSelectedLang] = useState(i18n.language)
  const { t } = useTranslation()

  // Keep selection in sync if language changes elsewhere
  useEffect(() => {
    setSelectedLang(i18n.language)
  }, [i18n.language])

  const onLanguagePress = (code: string) => {
    setSelectedLang(code)
  }

  const handleConfirm = async () => {
    await SheetManager.hide("LANG_SHEET")
    await i18n.changeLanguage(selectedLang)
  }

  return (
    <ActionSheet id='LANG_SHEET'>
      <View style={styles.wrapper}>
        <AppTextComponent style={styles.heading}>
          {t("change_language")}
        </AppTextComponent>

        <ScrollView
          style={styles.list}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        >
          {languagesArr.map((lang) => (
            <RadioWithTitleComponent
              key={lang.code}
              title={lang.label}
              selected={selectedLang === lang.code}
              onPress={() => onLanguagePress(lang.code)}
            />
          ))}
        </ScrollView>

        <View style={styles.footer}>
          <AppButtonComponent
            title={t("confirm")}
            backgroundColor={AppColors.accentColor1}
            onPress={handleConfirm}
          />
        </View>
      </View>
    </ActionSheet>
  )
}

const styles = StyleSheet.create({
  wrapper: {
    padding: s(16),
    height: vs(550),
    flexDirection: 'column',
  },
  heading: {
    marginBottom: vs(20),
    textAlign: 'center',
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingBottom: vs(12),
  },
  footer: {
    paddingTop: vs(12),
  },
})
