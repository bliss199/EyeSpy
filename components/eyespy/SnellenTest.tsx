import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  View,
  Text,
  Button,
  Alert,
  Dimensions,
  PixelRatio,
} from "react-native";
import { DepthWatcher } from "./helpers/DepthWatcher"; 
import {
  ExpoSpeechRecognitionModule,
  useSpeechRecognitionEvent,
} from "expo-speech-recognition";

export enum SnellenRowName {
  "20/200" = "20/200",
  "20/100" = "20/100",
  "20/70" = "20/70",
  "20/50" = "20/50",
  "20/40" = "20/40",
  "20/30" = "20/30",
  "20/25" = "20/25",
  "20/20" = "20/20",
}

export interface OnCompleteResponse {
  finalRowReached: SnellenRowName;
}

interface SnellenTestProps {
  onComplete: (results: OnCompleteResponse) => void;
}

// Helper functions for Snellen chart logic
export const SNELLEN_ROWS = [
  { name: SnellenRowName["20/200"], arcminutes: 50 },
  { name: SnellenRowName["20/100"], arcminutes: 25 },
  { name: SnellenRowName["20/70"], arcminutes: 17 },
  { name: SnellenRowName["20/50"], arcminutes: 12 },
  { name: SnellenRowName["20/40"], arcminutes: 10 },
  { name: SnellenRowName["20/30"], arcminutes: 7 },
  { name: SnellenRowName["20/25"], arcminutes: 6 },
  { name: SnellenRowName["20/20"], arcminutes: 5 },
];

export const AVAILABLE_LETTERS = [
  "C",
  "D",
  "E",
  "F",
  "H",
  "K",
  "N",
  "P",
  "R",
  "U",
  "V",
  "Z",
];

/** Incomplete, but should help. Catches speech detection that annunciates the sound into a word instead of a character  */
export const catchWords = {
  YOU: "U",
  ARE: "R",
  SEE: "C",
  EYE: "I",
  OH: "O",
  BEE: "B",
  DEE: "D",
  PEE: "P",
  PEA: "P",
  TEE: "T",
  TEA: "T",
  ZED: "Z",
  ZEDD: "Z",
};

export function metersToPixels(meters: number) {
  const dpi = 160 * PixelRatio.get(); // base is 160 pixels per inch, PixelRatio says if that's doubled or not
  const inches = meters * 39.3701;

  return inches * dpi;
}

function arcminutesToRadians(arcminutes: number) {
  return arcminutes * (Math.PI / (60 * 180)); // equivalent to radians(arcminutes/60)
}

export function getLetterHeight(distance: number, arcminutes: number) {
  const height = 2 * distance * Math.tan(arcminutesToRadians(arcminutes) / 2); // Distance in meters, use radians because Math.tan uses radians

  return metersToPixels(height);
}

export function getLetters(numLetters = 5) {
  // Get 1 random non-repeating letter from the available letters
  const picked = new Set<string>();
  while (picked.size < numLetters) {
    picked.add(
      AVAILABLE_LETTERS[Math.floor(Math.random() * AVAILABLE_LETTERS.length)]
    );
  }

  return Array.from(picked);
}

export function SnellenTest({
  onComplete,
}: SnellenTestProps) {
  const [currentRow, setCurrentRow] = useState(0);

  /**
   * Randomly generated letters, changes when the row changes
   */
  const lettersForRow = useMemo(() => {
    return getLetters(5);
  }, [currentRow]);

  /**
   * Automatically start speech recognition when the letters change (such as when test starts or new row)
   */
  useEffect(() => {
    console.log("Attempting to start speech for next row...");
    handleSpeechStart();
  }, lettersForRow);

  /** enabled if no speech is detected so the user can try again */
  const [canRestart, setCanRestart] = useState(false);

  /** true/false array that indicates if the spoken letters matches the letters on the row */
  const [accuracyArray, setAccuracyArray] = useState<boolean[]>([]);
  const [lastSpeechResult, setLastSpeechResult] = useState<string[]>([]);

  const [currentDistanceMeters, setCurrentDistance] = useState(0.5);
  const letterSize = useMemo(
    () =>
      getLetterHeight(
        currentDistanceMeters,
        SNELLEN_ROWS[currentRow].arcminutes
      ),
    [currentDistanceMeters, currentRow]
  );

  useEffect(() => {
    // If no speech results, do nothing so that this doesn't trigger immediately on mount
    if (lastSpeechResult.length === 0) return;
  
    // Score accuracy
    const results: boolean[] = [];
    for (let i = 0; i < lettersForRow.length; i++) {
      if (i >= lastSpeechResult.length) {
        results.push(false);
      } else {
        results.push(lastSpeechResult[i] === lettersForRow[i]);
      }
    }
  
    setAccuracyArray(results);
  
    // Wait 2 seconds before doing end-of-row checks so user can see results
    setTimeout(() => {
      const correctCount = results.filter((result) => result).length;
      if (correctCount >= 3) {
        // Move to the next row if at least 3/5 are correct
        if (currentRow + 1 < SNELLEN_ROWS.length) {
          setCurrentRow(currentRow + 1);
          setAccuracyArray([]);
          setLastSpeechResult([]);
        } else {
          // If all rows are complete, finish the test
          onComplete({ finalRowReached: SNELLEN_ROWS[currentRow].name });
        }
      } else {
        // If fewer than 3/5 correct, end the test
        onComplete({ finalRowReached: SNELLEN_ROWS[currentRow].name });
      }
    }, 2000);
  }, [lastSpeechResult]);
  

  useSpeechRecognitionEvent("result", (event) => {
    const transcript = event.results[0]?.transcript;

    console.log(event);

    if (transcript) {
      // Replace catch words with their single-letter closest match
      const words = transcript.toUpperCase().trim().split(" ");
      const wordReplace = (
        words.length === 1 
          ? words // No words to replace
          : words
          .map((word) =>
            word in catchWords
              ? catchWords[word as keyof typeof catchWords]
              : word
          )
        ).join("");
      console.log("Word replace", wordReplace)

      // Split each character
      const spokenText = wordReplace
        .split("").map(letter => AVAILABLE_LETTERS.includes(letter) ? letter : '_');

      console.log("Spoken text:", spokenText);

      setLastSpeechResult(spokenText);
    } else {
      console.log("No speech detected or event value is undefined");
      setCanRestart(true);
    }
  });

  useSpeechRecognitionEvent("error", (event) => {
    if (event.error === "no-speech") {
      console.log("No speech detected");
      setCanRestart(true);
    } else {
      console.error("Speech Error Details:", event);
      setCanRestart(true)
    }
  });

  const handleSpeechStart = async () => {
    setCanRestart(false);
    try {
      console.log("Starting speech recognition...");

      const permission =
        await ExpoSpeechRecognitionModule.requestPermissionsAsync();

      if (!permission.granted) {
        console.error("Speech recognition permission denied");
        Alert.alert(
          "Permission Denied",
          "Please enable microphone access in settings."
        );
        return;
      }

      console.log("Speech recognition started");
      ExpoSpeechRecognitionModule.start({
        lang: "en-US",
        maxAlternatives: 1,
        addsPunctuation: false,
        continuous: false,
        contextualStrings: AVAILABLE_LETTERS,
        iosTaskHint: 'confirmation'
      });
    } catch (error) {
      console.error("Error starting speech recognition:", error);
      Alert.alert(
        "Error",
        "Failed to start speech recognition. Please try again."
      );
    }
  };

  const textScore = useMemo(
    () =>
      lettersForRow.map((letter, index) => {
        if (index >= accuracyArray.length)
          return <Text key={index}>{letter}</Text>;

        return (
          <Text
            key={index}
            style={{ color: accuracyArray[index] ? "green" : "red" }}
          >
            {letter}
          </Text>
        );
      }),
    [lettersForRow, accuracyArray]
  );

  return (
    <>
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          padding: 20,
        }}
      >
        <Text style={{ fontSize: 24, marginBottom: 20 }}>
          Speak the following letters:
        </Text>
        <Text
          style={{
            fontSize: letterSize, // Dynamically set size based on index
            fontWeight: "bold",
            marginBottom: 40,
            letterSpacing: letterSize * 0.5,
            fontFamily: "Optiker-K",
          }}
        >
          {textScore}
        </Text>

        {canRestart && (
          <Button title={"Enable microphone"} onPress={handleSpeechStart} />
        )}
      </View>
      <DepthWatcher onDepthUpdate={setCurrentDistance} />
    </>
  );
}