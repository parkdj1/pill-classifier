package com.margelo.nitro.pillclassifier.module
  
import com.facebook.proguard.annotations.DoNotStrip

@DoNotStrip
class PillClassifierModule : HybridPillClassifierModuleSpec() {
  override fun multiply(a: Double, b: Double): Double {
    return a * b
  }
}
