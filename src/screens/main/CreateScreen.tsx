import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert,
  Image,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { colors, commonStyles } from '../../utils/styles';

export default function CreateScreen() {
  const [step, setStep] = useState(1);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [pollType, setPollType] = useState<'binary' | 'multiple_choice' | 'dynamic'>('binary');
  const [options, setOptions] = useState(['', '']);
  const [hashtags, setHashtags] = useState('');
  const [isPublic, setIsPublic] = useState(true);

  const pickImage = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    
    if (permissionResult.granted === false) {
      Alert.alert('Permission required', 'Permission to access camera roll is required!');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      allowsEditing: true,
      aspect: [16, 9],
      quality: 1,
    });

    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
    }
  };

  const takePhoto = async () => {
    const permissionResult = await ImagePicker.requestCameraPermissionsAsync();
    
    if (permissionResult.granted === false) {
      Alert.alert('Permission required', 'Permission to access camera is required!');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [16, 9],
      quality: 1,
    });

    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
    }
  };

  const addOption = () => {
    if (options.length < 6) {
      setOptions([...options, '']);
    }
  };

  const removeOption = (index: number) => {
    if (options.length > 2) {
      const newOptions = options.filter((_, i) => i !== index);
      setOptions(newOptions);
    }
  };

  const updateOption = (index: number, value: string) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const nextStep = () => {
    if (step < 4) {
      setStep(step + 1);
    }
  };

  const previousStep = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const renderStep1 = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>Add Media</Text>
      <Text style={styles.stepDescription}>Choose a photo or video for your poll</Text>

      <View style={styles.mediaContent}>
        {selectedImage ? (
          <View style={styles.imageContainer}>
            <Image source={{ uri: selectedImage }} style={styles.selectedImage} />
          </View>
        ) : (
          <View style={styles.placeholderContainer}>
            <Ionicons name="camera" size={64} color={colors.gray[400]} />
            <Text style={styles.placeholderText}>No media selected</Text>
          </View>
        )}

        <View style={styles.mediaButtons}>
          <TouchableOpacity
            style={[styles.mediaButton, { backgroundColor: colors.primary[500] }]}
            onPress={takePhoto}
          >
            <Ionicons name="camera" size={24} color={colors.white} />
            <Text style={styles.mediaButtonText}>Take Photo</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.mediaButton, { backgroundColor: colors.secondary[500] }]}
            onPress={pickImage}
          >
            <Ionicons name="images" size={24} color={colors.white} />
            <Text style={styles.mediaButtonText}>Choose from Library</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  const renderStep2 = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>Add Details</Text>
      <Text style={styles.stepDescription}>Tell us about your poll</Text>

      <View style={styles.formContainer}>
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Poll Title *</Text>
          <TextInput
            style={styles.textInput}
            placeholder="What's your question?"
            value={title}
            onChangeText={setTitle}
            maxLength={100}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Description (optional)</Text>
          <TextInput
            style={[styles.textInput, styles.textArea]}
            placeholder="Add more context..."
            value={description}
            onChangeText={setDescription}
            multiline
            maxLength={500}
          />
        </View>
      </View>
    </View>
  );

  const renderStep3 = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>Poll Type</Text>
      <Text style={styles.stepDescription}>Choose how people will answer</Text>

      <View style={styles.pollTypeContainer}>
        {[
          { type: 'binary' as const, title: 'Binary Choice', desc: 'Yes/No or A/B options' },
          { type: 'multiple_choice' as const, title: 'Multiple Choice', desc: 'Choose from several options' },
          { type: 'dynamic' as const, title: 'Open Response', desc: 'Free-form text answers' },
        ].map(({ type, title: typeTitle, desc }) => (
          <TouchableOpacity
            key={type}
            style={[
              styles.pollTypeOption,
              pollType === type && styles.pollTypeOptionSelected
            ]}
            onPress={() => setPollType(type)}
          >
            <Text style={[
              styles.pollTypeTitle,
              pollType === type && styles.pollTypeTitleSelected
            ]}>
              {typeTitle}
            </Text>
            <Text style={styles.pollTypeDescription}>{desc}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {pollType !== 'dynamic' && (
        <View style={styles.optionsContainer}>
          <View style={styles.optionsHeader}>
            <Text style={styles.optionsLabel}>Options</Text>
            {options.length < 6 && (
              <TouchableOpacity onPress={addOption}>
                <Ionicons name="add-circle" size={24} color="#3b82f6" />
              </TouchableOpacity>
            )}
          </View>

          <View style={styles.optionsList}>
            {options.map((option, index) => (
              <View key={index} style={styles.optionItem}>
                <TextInput
                  style={styles.optionInput}
                  placeholder={`Option ${index + 1}`}
                  value={option}
                  onChangeText={(value) => updateOption(index, value)}
                />
                {options.length > 2 && (
                  <TouchableOpacity
                    style={styles.removeOptionButton}
                    onPress={() => removeOption(index)}
                  >
                    <Ionicons name="close-circle" size={24} color="#ef4444" />
                  </TouchableOpacity>
                )}
              </View>
            ))}
          </View>
        </View>
      )}
    </View>
  );

  const renderStep4 = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>Settings</Text>
      <Text style={styles.stepDescription}>Final touches</Text>

      <View style={styles.formContainer}>
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Hashtags</Text>
          <TextInput
            style={styles.textInput}
            placeholder="#programming #tech #career"
            value={hashtags}
            onChangeText={setHashtags}
          />
          <Text style={styles.inputHint}>Separate with spaces</Text>
        </View>

        <TouchableOpacity
          style={[
            styles.privacyOption,
            isPublic && styles.privacyOptionSelected
          ]}
          onPress={() => setIsPublic(!isPublic)}
        >
          <View style={styles.privacyContent}>
            <Ionicons
              name={isPublic ? 'globe' : 'lock-closed'}
              size={24}
              color={isPublic ? '#3b82f6' : '#6b7280'}
            />
            <View style={styles.privacyText}>
              <Text style={[
                styles.privacyTitle,
                isPublic && styles.privacyTitleSelected
              ]}>
                {isPublic ? 'Public Poll' : 'Private Poll'}
              </Text>
              <Text style={styles.privacyDescription}>
                {isPublic ? 'Anyone can see and vote' : 'Only you can see this poll'}
              </Text>
            </View>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderCurrentStep = () => {
    switch (step) {
      case 1: return renderStep1();
      case 2: return renderStep2();
      case 3: return renderStep3();
      case 4: return renderStep4();
      default: return renderStep1();
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Text style={styles.headerTitle}>Create Poll</Text>
          <Text style={styles.stepIndicator}>Step {step} of 4</Text>
        </View>
        <View style={styles.progressContainer}>
          {[1, 2, 3, 4].map((i) => (
            <View
              key={i}
              style={[
                styles.progressDot,
                i <= step && styles.progressDotActive
              ]}
            />
          ))}
        </View>
      </View>

      {/* Content */}
      <ScrollView style={styles.content}>
        {renderCurrentStep()}
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <View style={styles.footerButtons}>
          {step > 1 && (
            <TouchableOpacity style={styles.previousButton} onPress={previousStep}>
              <Text style={styles.previousButtonText}>Previous</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity
            style={[
              styles.nextButton,
              { backgroundColor: colors.primary[500] }
            ]}
            onPress={nextStep}
          >
            <Text style={styles.nextButtonText}>
              {step === 4 ? 'Create Poll' : 'Next'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.main,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 24,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[200],
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text.primary,
  },
  stepIndicator: {
    fontSize: 16,
    color: colors.gray[600],
  },
  progressContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  progressDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.gray[300],
  },
  progressDotActive: {
    backgroundColor: colors.primary[500],
  },
  content: {
    flex: 1,
  },
  stepContainer: {
    flex: 1,
    padding: 24,
  },
  stepTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text.primary,
    marginBottom: 8,
  },
  stepDescription: {
    fontSize: 16,
    color: colors.gray[600],
    marginBottom: 32,
  },
  mediaContent: {
    alignItems: 'center',
  },
  imageContainer: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 24,
  },
  selectedImage: {
    width: '100%',
    height: '100%',
  },
  placeholderContainer: {
    width: '100%',
    height: 200,
    backgroundColor: colors.gray[100],
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  placeholderText: {
    fontSize: 16,
    color: colors.gray[600],
    marginTop: 12,
  },
  mediaButtons: {
    flexDirection: 'row',
    gap: 16,
  },
  mediaButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    gap: 8,
  },
  mediaButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  formContainer: {
    gap: 24,
  },
  inputGroup: {
    gap: 8,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text.primary,
  },
  inputHint: {
    fontSize: 14,
    color: colors.gray[500],
  },
  textInput: {
    borderWidth: 1,
    borderColor: colors.gray[300],
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: colors.text.primary,
  },
  textArea: {
    height: 96,
    textAlignVertical: 'top',
  },
  pollTypeContainer: {
    gap: 16,
    marginBottom: 32,
  },
  pollTypeOption: {
    padding: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: colors.gray[200],
  },
  pollTypeOptionSelected: {
    borderColor: colors.primary[500],
    backgroundColor: colors.primary[50],
  },
  pollTypeTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text.primary,
    marginBottom: 4,
  },
  pollTypeTitleSelected: {
    color: colors.primary[500],
  },
  pollTypeDescription: {
    fontSize: 14,
    color: colors.gray[600],
  },
  optionsContainer: {
    gap: 16,
  },
  optionsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  optionsLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text.primary,
  },
  optionsList: {
    gap: 12,
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  optionInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.gray[300],
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: colors.text.primary,
  },
  removeOptionButton: {
    padding: 4,
  },
  privacyOption: {
    padding: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: colors.gray[200],
  },
  privacyOptionSelected: {
    borderColor: colors.primary[500],
    backgroundColor: colors.primary[50],
  },
  privacyContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  privacyText: {
    flex: 1,
  },
  privacyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text.primary,
    marginBottom: 4,
  },
  privacyTitleSelected: {
    color: colors.primary[500],
  },
  privacyDescription: {
    fontSize: 14,
    color: colors.gray[600],
  },
  footer: {
    padding: 24,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.gray[200],
  },
  footerButtons: {
    flexDirection: 'row',
    gap: 16,
  },
  previousButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.gray[300],
    alignItems: 'center',
  },
  previousButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text.primary,
  },
  nextButton: {
    flex: 2,
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  nextButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.white,
  },
});