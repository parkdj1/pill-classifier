import Foundation
import React
import UIKit

@objc(PillClassifierViewManager)
class PillClassifierViewManager: NSObject {
    
    @objc
    static func requiresMainQueueSetup() -> Bool {
        return true
    }
    
    @ReactMethod
    func showPillClassifierView(_ resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
        DispatchQueue.main.async {
            self.presentPillClassifierView(resolve: resolve, reject: reject)
        }
    }
    
    @ReactMethod
    func showPillClassifierViewWithProps(_ initialProperties: [String: Any], resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
        DispatchQueue.main.async {
            self.presentPillClassifierView(resolve: resolve, reject: reject, initialProperties: initialProperties)
        }
    }
    
    private func presentPillClassifierView(resolve: @escaping RCTPromiseResolveBlock, reject: @escaping RCTPromiseRejectBlock, initialProperties: [String: Any]? = nil) {
        guard let bridge = RCTBridge.current() else {
            reject("ERROR", "React Native bridge not available", nil)
            return
        }
        
        // Create the RCTRootView with the PillClassifierRootView component
        let rootView = RCTRootView(
            bridge: bridge,
            moduleName: "PillClassifierRootView", // This should match the component name in JS
            initialProperties: initialProperties
        )
        
        // Create a view controller to present the root view
        let viewController = UIViewController()
        viewController.view = rootView
        viewController.title = "Pill Classifier"
        
        // Add a close button
        let closeButton = UIBarButtonItem(
            barButtonSystemItem: .close,
            target: self,
            action: #selector(dismissViewController)
        )
        viewController.navigationItem.leftBarButtonItem = closeButton
        
        // Create a navigation controller
        let navigationController = UINavigationController(rootViewController: viewController)
        navigationController.modalPresentationStyle = .fullScreen
        
        // Find the current view controller to present from
        guard let currentViewController = self.getCurrentViewController() else {
            reject("ERROR", "No view controller available to present from", nil)
            return
        }
        
        // Store the resolve block for later use
        self.currentResolve = resolve
        self.currentReject = reject
        
        // Present the navigation controller
        currentViewController.present(navigationController, animated: true) {
            // Successfully presented
            resolve(["success": true, "message": "Pill Classifier view presented successfully"])
        }
    }
    
    @objc
    private func dismissViewController() {
        guard let currentViewController = self.getCurrentViewController() else { return }
        
        currentViewController.dismiss(animated: true) {
            // Notify that the view was dismissed
            if let resolve = self.currentResolve {
                resolve(["success": true, "message": "Pill Classifier view dismissed"])
            }
            self.currentResolve = nil
            self.currentReject = nil
        }
    }
    
    private func getCurrentViewController() -> UIViewController? {
        guard let windowScene = UIApplication.shared.connectedScenes.first as? UIWindowScene,
              let window = windowScene.windows.first else {
            return nil
        }
        
        var currentViewController = window.rootViewController
        
        while let presentedViewController = currentViewController?.presentedViewController {
            currentViewController = presentedViewController
        }
        
        return currentViewController
    }
    
    // Properties to store the promise blocks
    private var currentResolve: RCTPromiseResolveBlock?
    private var currentReject: RCTPromiseRejectBlock?
}

// MARK: - React Native Module Export
extension PillClassifierViewManager {
    @objc
    static func moduleName() -> String! {
        return "PillClassifierViewManager"
    }
}
