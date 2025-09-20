import { VisionCameraProxy, Frame } from 'react-native-vision-camera'

const plugin = VisionCameraProxy.initFrameProcessorPlugin('getDepthMap')

/**
 * Returns the depth of the image as a B64 string
 */
export function getDepthMap(frame: Frame): object {
  'worklet'
  if (plugin == null) throw new Error('Failed to load Frame Processor Plugin "getDepthMap"!')
  return plugin.call(frame) as object
}