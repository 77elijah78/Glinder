import { CustomBottomSheetProps } from "@/types/type";
import { colors } from "@/theme/colors";
import {
  BottomSheetModal,
  BottomSheetView
} from "@gorhom/bottom-sheet";
import { forwardRef, useCallback, useMemo } from "react";
import { StyleSheet, View } from "react-native";


export const CustomBottomSheetModal =forwardRef<
BottomSheetModal,
CustomBottomSheetProps
> (({children},ref) => {

  const snapPoints = useMemo(() => ["25%", "50%", "80%"], []);
  const handleSheetChanges = useCallback((index: number) => {}, []);

  return (
    <BottomSheetModal
      snapPoints={snapPoints}
      style={styles.bottomSheetContainer}
      ref={ref}
      index={1}
      onChange={handleSheetChanges}
      enablePanDownToClose={true}
      detached={true}
    >
      <BottomSheetView>
        <View style={styles.ViewContainer}>
          {children}
        </View>
      </BottomSheetView>
    </BottomSheetModal>
  );
});

const styles = StyleSheet.create({
  bottomSheetContainer: {
    flex: 1,
    backgroundColor: colors.background.input,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  ViewContainer: {
    flex: 1,
    padding: 36,
    alignItems: "center",
    backgroundColor: colors.background.input,
  },
});
