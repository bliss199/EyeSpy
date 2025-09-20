import { getDepthMap } from "@/hooks/getDepthMapFP";
import { useRef, useState } from "react";
import { StyleSheet } from "react-native";
import { Text } from "react-native-paper";
import { Camera, runAsync, useCameraDevice, useCameraDevices, useCameraFormat, useCameraPermission, useFrameProcessor } from "react-native-vision-camera";
import { useRunOnJS } from "react-native-worklets-core";

interface Props {
  onDepthUpdate: (newDepth: number) => void
}

export function DepthWatcher(props: Props) {
  const devices = useCameraDevices();
  const device = devices?.find((device) => device.formats.some(format => format.supportsDepthCapture) && device.position === 'front');
  
  if (!device) {
    // props.onDepthUpdate(0.5); // Default to 0.5m if no depth data available
    return <></>;
  }

  const ROLLING_COUNT = 20 // 20fps, so average over 1second
  const rollingDepths = useRef<number[]>(Array(ROLLING_COUNT).fill(0))
  const nextDepthIndex = useRef<number>(0);

  function getDepthAverage() {
    return rollingDepths.current.reduce((acc, cur) => acc + cur, 0)/ROLLING_COUNT;
  }

  const useUpdateResults = useRunOnJS(newDepth => {
    rollingDepths.current[++nextDepthIndex.current % ROLLING_COUNT] = newDepth;
    props.onDepthUpdate(getDepthAverage())
  }, [])

  const frameProcessor = useFrameProcessor((frame) => {
    'worklet';
    const depthM = getDepthMap(frame) as any as number|undefined;

    if (depthM === undefined) return;

    if (depthM < Infinity) {
        useUpdateResults(depthM);
    }
  }, [])

  const { hasPermission, requestPermission } = useCameraPermission();

  const [isRequesting, setIsRequesting] = useState(false);

  if (!hasPermission) {
    if (!isRequesting) {
      setIsRequesting(true);
      requestPermission();
    }

    return (
      <Text variant="bodyMedium">Requesting camera permission...</Text>
    );
  }

  if (!device) {
    return (
      <Text variant="bodyMedium">Loading camera...</Text>
    );
  }

  return (
    <>
      <Camera
        style={{display: "none"}}
        device={device}
        isActive={true}
        enableDepthData={true}
        frameProcessor={frameProcessor}
        fps={[20, 21]}
      />
    </>
  )
}