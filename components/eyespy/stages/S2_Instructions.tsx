import React, { useState } from 'react';
import { View, Modal, ScrollView, StyleSheet, TouchableOpacity, Linking, StatusBar, SafeAreaView} from 'react-native';
import { Button, Text, IconButton } from 'react-native-paper';

interface Props {
  onContinue: () => void;
}

export function EyeSpyInstructions(props: Props) {
  const [isModalVisible, setIsModalVisible] = useState(false);

  const openModal = () => {
    setIsModalVisible(true);
  };

  const closeModal = () => {
    setIsModalVisible(false);
  };

  const openSnellenChartLink = () => {
    Linking.openURL('https://www.britannica.com/science/Snellen-chart'); 
  };
  return (
    
    <SafeAreaView  style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#4B0082"
        translucent={false}
      />
      <Button onPress={openModal} mode="contained" style={styles.button}>
        View Instructions
      </Button>

      <Modal
        visible={isModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={closeModal}
        supportedOrientations={['landscape']}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <ScrollView contentContainerStyle={styles.scrollView}>
              <Text variant="bodyLarge" style={styles.header}>
                Instructions
              </Text>
              <Text variant="bodyMedium" style={styles.text}>
                1. Position yourself about 2 feet (50-60cm) away from the screen {"\n"}
                <Text style={styles.subText}>- Ensure there are no other object nearby that could obstruct the camera's view of your face. {"\n"}</Text>
              </Text>
              <Text variant="bodyMedium" style={styles.text}>
                2. You will complete two eye tests, one per eye. {"\n"}
                <Text style={styles.subText}>- Cover your right eye on the first test, and your left eye on the second. {"\n"}</Text>
              </Text>
              <Text variant="bodyMedium" style={styles.text}>
                3. On each test, you will be shown a series of 5-letter rows. {'\n'}
                <Text style={styles.subText}>- Clearly speak all 5 letters aloud, to the best of your ability. {'\n'}</Text>
              </Text>
              <Text variant="bodyMedium" style={styles.text}>
                4. If you correctly identify at least 3 letters, you will be shown another row. {'\n'}
                <Text style={styles.subText}>- Each row get progressively smaller. {'\n'}</Text>
                <Text style={styles.subText}>- Failing to correctly identify 3 letters ends that eye's test. {'\n'}</Text>
              </Text>
              <Text variant="bodyMedium" style={styles.text}>
                5. At the conclusion of both eye tests, your results will be displayed. {'\n'}
                <Text style={styles.subText}>- A perfect score is 20/20 in both eyes. {'\n'}</Text>
              </Text>
              <Text variant="bodyMedium" style={styles.text}>
                {"\n"}
                Although the size of the rows will update based on how far from the screen you are, try to stay as still as possible during the test. {'\n'}
                <Text style={styles.subText}>- Avoid the impulse to move closer to the screen if you are having trouble reading.</Text>
              </Text>
              <Text variant="bodyMedium" style={styles.text}>
                {"\n"}
                The Snellen Chart is being utilized for this test.
              </Text>
              <TouchableOpacity onPress={openSnellenChartLink}>
                <Text style={styles.linkText}>
                  Click here for more information on the Snellen Chart.
                </Text>
              </TouchableOpacity>
            </ScrollView>

            <IconButton
              icon="close"
              size={30}
              onPress={closeModal}
              iconColor='#FFF'
              style={styles.closeButton}
            />
          </View>
        </View>
      </Modal>

      <Button
        onPress={props.onContinue}
        mode="contained"
        style={styles.continueButton}
      >
        Proceed
      </Button>
      {/* Reset button to navigate back to the landing page */}
    </SafeAreaView >
    //</View>

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#4B0082',
    width: '100%',
    paddingHorizontal: 0, 
    //padding: 50,//20
    //borderRadius: 10,
  },
  button: {
    width: '40%',
    marginBottom: 20,
  },
  continueButton: {
    marginTop: 30,
    width: '40%',
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: '#CCC',
    padding: 20,
    borderRadius: 10,
    width: '80%',
    maxHeight: '80%',
    position: 'relative',
  },
  scrollView: {
    paddingBottom: 60,
  },
  header: {
    fontSize: 24,
    marginBottom: 20,
    fontWeight: 'bold',
    textAlign: 'left',
  },
  text: {
    fontSize: 18,
    marginBottom: 10,
    textAlign: 'left',
  },
  subText: {
    fontSize: 16,
    color: '#666',
  },
  closeButton: {
    position: 'absolute',
    top: 10,
    right: 10
  },
  linkText: {
    fontSize: 18,
    color: '#1E90FF',
    marginTop: 10,
    textDecorationLine: 'underline',
    textAlign: 'left',
  },
  resetButton: {
    position: 'absolute',
    bottom: 10, // Position the button at the bottom
    left: 10, // Align the button to the left
    backgroundColor: '#871F78', // Background color for the button
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  resetButtonText: {
    fontSize: 16,
    color: '#FFF',
    fontWeight: 'bold',
  },
});