#import <VisionCamera/FrameProcessorPlugin.h>
#import <VisionCamera/FrameProcessorPluginRegistry.h>

#if __has_include("EyeSpy/EyeSpy-Swift.h")
#import "EyeSpy/EyeSpy-Swift.h"
#else
#import "EyeSpy-Swift.h"
#endif

VISION_EXPORT_SWIFT_FRAME_PROCESSOR(GetDepthMapPlugin, getDepthMap)