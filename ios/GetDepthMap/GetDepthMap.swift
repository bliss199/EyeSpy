import VisionCamera

@objc(GetDepthMapPlugin)
public class GetDepthMapPlugin: FrameProcessorPlugin {
  public override init(proxy: VisionCameraProxyHolder, options: [AnyHashable: Any]! = [:]) {
    super.init(proxy: proxy, options: options)
  }

  public override func callback(_ frame: Frame, withArguments arguments: [AnyHashable: Any]?) -> Any? {
    if let depthDataMap = frame.depth {
      // Get the min value of the depth data map
      // https://stackoverflow.com/questions/46794561/depthdata-get-per-pixel-depth-data-cvpixelbuffer-data-analysis
      // With additional influence from
      //  https://forums.kodeco.com/t/tutorial-on-obtaining-depth-data-from-iphone-cameras/169552/3
      let width = CVPixelBufferGetWidth(depthDataMap) //768 on an iPhone 7+
      let height = CVPixelBufferGetHeight(depthDataMap) //576 on an iPhone 7+

      CVPixelBufferLockBaseAddress(depthDataMap, .readOnly)

      let floatBuffer = unsafeBitCast(CVPixelBufferGetBaseAddress(depthDataMap), to: UnsafeMutablePointer<Float32>.self)

      // Since the Array is 1D, we need to convert (x, y) to a position along this Array
      // Only consider inner ninth of image in depth min (most likely place for face)
      let startHeight = Int(Double(height)/Double(3))
      let endHeight = Int(Double(height)*Double(2)/Double(3))

      let startWidth = Int(Double(width)/Double(3))
      let endWidth = Int(Double(width)*Double(2)/Double(3))

      var minValue = Double(Double.infinity)
      for y in startHeight..<endHeight {
        for x in startWidth..<endWidth {
          let pos = y * width + x

          let depth = Double(floatBuffer[pos])
          if depth < minValue {
            minValue = depth
          }
        }
      }

      CVPixelBufferUnlockBaseAddress(depthDataMap, .readOnly)
      
      return minValue
    }
    // code goes here
    return nil
  }
}
