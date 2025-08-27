#include <jni.h>
#include "pillclassifier_moduleOnLoad.hpp"

JNIEXPORT jint JNICALL JNI_OnLoad(JavaVM* vm, void*) {
  return margelo::nitro::pillclassifier_module::initialize(vm);
}
