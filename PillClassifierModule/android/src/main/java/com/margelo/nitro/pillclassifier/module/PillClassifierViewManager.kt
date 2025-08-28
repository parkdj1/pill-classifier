package com.margelo.nitro.pillclassifier.module

import android.app.Activity
import android.content.Intent
import com.facebook.react.bridge.*
import com.facebook.react.modules.core.DeviceEventManagerModule

@ReactModule(name = PillClassifierViewManager.NAME)
class PillClassifierViewManager(reactContext: ReactApplicationContext) : ReactContextBaseJavaModule(reactContext) {

    companion object {
        const val NAME = "PillClassifierViewManager"
        const val REQUEST_CODE = 1001
        const val RESULT_SUCCESS = "success"
        const val RESULT_ERROR = "error"
        const val RESULT_DISMISSED = "dismissed"
    }

    override fun getName(): String {
        return NAME
    }

    @ReactMethod
    fun showPillClassifierView(promise: Promise) {
        val activity = currentActivity
        if (activity == null) {
            promise.reject("ERROR", "Activity is null")
            return
        }

        try {
            // Create intent for the pill classifier activity
            val intent = Intent(activity, PillClassifierActivity::class.java)
            
            // Store the promise to resolve later
            PillClassifierActivity.setPromise(promise)
            
            // Start the activity for result
            activity.startActivityForResult(intent, REQUEST_CODE)
            
        } catch (e: Exception) {
            promise.reject("ERROR", "Failed to start PillClassifierActivity: ${e.message}")
        }
    }

    @ReactMethod
    fun showPillClassifierViewWithProps(initialProperties: ReadableMap, promise: Promise) {
        val activity = currentActivity
        if (activity == null) {
            promise.reject("ERROR", "Activity is null")
            return
        }

        try {
            // Create intent for the pill classifier activity
            val intent = Intent(activity, PillClassifierActivity::class.java)
            
            // Convert ReadableMap to Bundle for passing to Activity
            val bundle = Arguments.toBundle(initialProperties)
            intent.putExtra("initialProperties", bundle)
            
            // Store the promise to resolve later
            PillClassifierActivity.setPromise(promise)
            
            // Start the activity for result
            activity.startActivityForResult(intent, REQUEST_CODE)
            
        } catch (e: Exception) {
            promise.reject("ERROR", "Failed to start PillClassifierActivity: ${e.message}")
        }
    }

    @ReactMethod
    fun addListener(eventName: String) {
        // Required for RN built in Event Emitter
    }

    @ReactMethod
    fun removeListeners(count: Int) {
        // Required for RN built in Event Emitter
    }

    private fun sendEvent(eventName: String, params: WritableMap?) {
        reactApplicationContext
            .getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter::class.java)
            .emit(eventName, params)
    }
}
