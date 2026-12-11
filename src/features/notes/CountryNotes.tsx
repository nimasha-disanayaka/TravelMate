import { spacing, radius, sizes } from '@/theme/spacing';
import { typography } from '@/theme/typography';
import { useState } from "react";

import {
    ActivityIndicator,
    Alert,
    Image,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

import { Feather } from "@expo/vector-icons";

import { colors } from "@/theme/colors";

import { useAppDispatch, useAppSelector } from "@/store/hooks";

import { removeNote, removePhoto, saveNote, savePhoto } from "./notesSlice";

import { pickPhoto, takePhoto } from "@/services/photoService";

interface Props {
  countryId: string;
}

export default function CountryNotes({ countryId }: Props) {
  const dispatch = useAppDispatch();

  const memory = useAppSelector((state) => state.notes.memories[countryId]);

  const [note, setNote] = useState(memory?.note || "");

  const [loading, setLoading] = useState(false);

  const photoUri = memory?.photoUri;

  // Save or update personal note
  const handleSaveNote = () => {
    if (!note.trim()) {
      Alert.alert("Empty Note", "Please enter a personal note.");
      return;
    }

    dispatch(
      saveNote({
        countryId,
        note: note.trim(),
      }),
    );

    Alert.alert("Success", "Your personal note has been saved.");
  };

  // Remove personal note
  const handleRemoveNote = () => {
    Alert.alert("Remove Note", "Are you sure you want to remove this note?", [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Remove",
        style: "destructive",

        onPress: () => {
          dispatch(removeNote(countryId));
          setNote("");
        },
      },
    ]);
  };

  // Take or select a photo
  const handlePhoto = async (source: "camera" | "gallery") => {
    setLoading(true);

    try {
      const uri = source === "camera" ? await takePhoto() : await pickPhoto();

      if (!uri) return;

      dispatch(
        savePhoto({
          countryId,
          photoUri: uri,
        }),
      );
    } catch (error) {
      Alert.alert(
        "Photo Error",
        error instanceof Error ? error.message : "Unable to access photo.",
      );
    } finally {
      setLoading(false);
    }
  };

  // Remove photo
  const handleRemovePhoto = () => {
    Alert.alert("Remove Photo", "Are you sure you want to remove this photo?", [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Remove",
        style: "destructive",

        onPress: () => {
          dispatch(removePhoto(countryId));
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>My Travel Memories</Text>

      <Text style={styles.subtitle}>
        Save your personal notes and travel photos.
      </Text>

      {/* Personal Note */}

      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Feather name="edit-3" size={22} color={colors.primary} />

          <Text style={styles.cardTitle}>Personal Note</Text>
        </View>

        <TextInput
          style={styles.noteInput}
          placeholder="Write your travel memories..."
          placeholderTextColor={colors.textSecondary}
          value={note}
          onChangeText={setNote}
          multiline
          maxLength={1000}
          textAlignVertical="top"
          accessibilityLabel="Personal note"
        />

        <Text style={styles.characterCount}>{note.length}/1000</Text>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={handleSaveNote}
          accessibilityRole="button"
        >
          <Feather name="save" size={20} color={colors.white} />

          <Text style={styles.buttonText}>
            {memory?.note ? "Update Note" : "Save Note"}
          </Text>
        </TouchableOpacity>

        {!!memory?.note && (
          <TouchableOpacity
            style={styles.removeButton}
            onPress={handleRemoveNote}
            accessibilityRole="button"
          >
            <Feather name="trash-2" size={20} color={colors.error} />

            <Text style={styles.removeText}>Remove Note</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Travel Photo */}

      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Feather name="image" size={22} color={colors.primary} />

          <Text style={styles.cardTitle}>My Travel Photo</Text>
        </View>

        {photoUri ? (
          <Image
            source={{ uri: photoUri }}
            style={styles.photo}
            resizeMode="cover"
            accessibilityLabel="Saved travel photo"
          />
        ) : (
          <View style={styles.photoPlaceholder}>
            <Feather name="image" size={45} color={colors.textSecondary} />

            <Text style={styles.placeholderText}>No photo added yet</Text>
          </View>
        )}

        {loading ? (
          <ActivityIndicator
            size="large"
            color={colors.primary}
            style={styles.loader}
          />
        ) : (
          <View style={styles.photoButtons}>
            <TouchableOpacity
              style={styles.outlineButton}
              onPress={() => handlePhoto("camera")}
              accessibilityRole="button"
            >
              <Feather name="camera" size={24} color={colors.primary} />

              <Text style={styles.outlineText}>Camera</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.outlineButton}
              onPress={() => handlePhoto("gallery")}
              accessibilityRole="button"
            >
              <Feather name="image" size={24} color={colors.primary} />

              <Text style={styles.outlineText}>Gallery</Text>
            </TouchableOpacity>
          </View>
        )}

        {!!photoUri && !loading && (
          <TouchableOpacity
            style={styles.removeButton}
            onPress={handleRemovePhoto}
            accessibilityRole="button"
          >
            <Feather name="trash-2" size={20} color={colors.error} />

            <Text style={styles.removeText}>Remove Photo</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: spacing.spacious,
  },

  heading: {
    fontSize: typography.fontSize.sectionTitle,
    fontWeight: typography.fontWeight.bold,
    color: colors.text,
  },

  subtitle: {
    fontSize: typography.fontSize.body,
    color: colors.textSecondary,
    marginTop: spacing.compact,
    marginBottom: spacing.large,
  },

  card: {
    backgroundColor: colors.white,
    borderRadius: radius.card,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },

  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.small,
    marginBottom: spacing.lg,
  },

  cardTitle: {
    fontSize: typography.fontSize.subtitle,
    fontWeight: typography.fontWeight.bold,
    color: colors.text,
  },

  noteInput: {
    minHeight: 120,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.md,
    fontSize: typography.fontSize.regular,
    color: colors.text,
  },

  characterCount: {
    fontSize: typography.fontSize.caption,
    color: colors.textSecondary,
    textAlign: "right",
    marginTop: spacing.compact,
    marginBottom: spacing.md,
  },

  primaryButton: {
    backgroundColor: colors.primary,
    minHeight: sizes.touchTarget,
    borderRadius: radius.md,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    padding: spacing.md,
  },

  buttonText: {
    color: colors.white,
    fontSize: typography.fontSize.regular,
    fontWeight: typography.fontWeight.bold,
  },

  removeButton: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    minHeight: sizes.touchTarget,
    gap: spacing.sm,
    marginTop: spacing.sm,
  },

  removeText: {
    color: colors.error,
    fontSize: typography.fontSize.body,
    fontWeight: typography.fontWeight.semiBold,
  },

  photo: {
    width: "100%",
    height: 220,
    borderRadius: radius.lg,
    backgroundColor: colors.background,
  },

  photoPlaceholder: {
    height: 180,
    backgroundColor: colors.background,
    borderRadius: radius.lg,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.border,
    borderStyle: "dashed",
  },

  placeholderText: {
    color: colors.textSecondary,
    fontSize: typography.fontSize.body,
    marginTop: spacing.md,
  },

  photoButtons: {
    flexDirection: "row",
    gap: spacing.md,
    marginTop: spacing.lg,
  },

  outlineButton: {
    flex: 1,
    minHeight: 70,
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.small,
    gap: spacing.compact,
  },

  outlineText: {
    color: colors.primary,
    fontSize: typography.fontSize.body,
    fontWeight: typography.fontWeight.semiBold,
  },

  loader: {
    marginVertical: spacing.xl,
  },
});
