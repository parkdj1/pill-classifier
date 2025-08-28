package com.margelo.nitro.pillclassifier.module

import android.app.Activity
import android.content.Intent
import android.os.Bundle
import android.view.MenuItem
import androidx.appcompat.app.AppCompatActivity
import com.facebook.react.ReactActivity
import com.facebook.react.ReactActivityDelegate
import com.facebook.react.ReactRootView
import com.facebook.react.bridge.*
import com.facebook.react.modules.core.DefaultHardwareBackBtnHandler

class PillClassifierActivity : AppCompatActivity(), DefaultHardwareBackBtnHandler {

    companion object {
        private var currentPromise: Promise? = null
        
        fun setPromise(promise: Promise) {
            currentPromise = promise
        }
        
        fun resolvePromise(result: WritableMap) {
            currentPromise?.resolve(result)
            currentPromise = null
        }
        
        fun rejectPromise(code: String, message: String) {
            currentPromise?.reject(code, message)
            currentPromise = null
        }
    }

    private lateinit var reactRootView: ReactRootView
    private lateinit var reactInstanceManager: com.facebook.react.ReactInstanceManager

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        
        // Initialize React Native
        initializeReactNative()
        
        // Set up the React Root View
        setupReactRootView()
        
        // Set up the toolbar
        setupToolbar()
    }

    private fun initializeReactNative() {
        // Get the React Instance Manager from the main application
        val application = application as? com.facebook.react.ReactApplication
        reactInstanceManager = application?.reactNativeHost?.reactInstanceManager
            ?: throw IllegalStateException("ReactInstanceManager not available")
    }

    private fun setupReactRootView() {
        reactRootView = ReactRootView(this)
        
        // Get initial properties from intent
        val initialProperties = intent.getBundleExtra("initialProperties")
        val props = if (initialProperties != null) {
            Arguments.fromBundle(initialProperties)
        } else {
            null
        }
        
        // Start the React Native app with the PillClassifierRootView component
        reactRootView.startReactApplication(
            reactInstanceManager,
            "PillClassifierRootView", // This should match the component name in JS
            props
        )
        
        setContentView(reactRootView)
    }

    private fun setupToolbar() {
        supportActionBar?.apply {
            setDisplayHomeAsUpEnabled(true)
            setDisplayShowHomeEnabled(true)
            title = "Pill Classifier"
        }
    }

    override fun onOptionsItemSelected(item: MenuItem): Boolean {
        return when (item.itemId) {
            android.R.id.home -> {
                onBackPressed()
                true
            }
            else -> super.onOptionsItemSelected(item)
        }
    }

    override fun onBackPressed() {
        // Send result back to the calling activity
        val result = Arguments.createMap().apply {
            putString("status", "dismissed")
            putString("message", "Pill Classifier view dismissed by user")
        }
        
        val intent = Intent().apply {
            putExtra("result", result.toString())
        }
        setResult(Activity.RESULT_CANCELED, intent)
        
        // Resolve the promise
        resolvePromise(result)
        
        super.onBackPressed()
    }

    override fun invokeDefaultOnBackPressed() {
        onBackPressed()
    }

    override fun onDestroy() {
        super.onDestroy()
        reactRootView.unmountReactApplication()
    }

    // Handle results from React Native
    fun handleReactNativeResult(result: WritableMap) {
        val intent = Intent().apply {
            putExtra("result", result.toString())
        }
        setResult(Activity.RESULT_OK, intent)
        
        // Resolve the promise
        resolvePromise(result)
        
        finish()
    }

    // Handle errors from React Native
    fun handleReactNativeError(code: String, message: String) {
        val intent = Intent().apply {
            putExtra("error", message)
        }
        setResult(Activity.RESULT_CANCELED, intent)
        
        // Reject the promise
        rejectPromise(code, message)
        
        finish()
    }
}
