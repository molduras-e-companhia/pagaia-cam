import UIKit
import Capacitor

// O Xcode recente obriga as apps a usar o "ciclo de vida por cenas" (UIScene).
// A janela é criada automaticamente a partir do Main.storyboard (ver UISceneConfigurations no Info.plist).
class SceneDelegate: UIResponder, UIWindowSceneDelegate {

    var window: UIWindow?

    // Endereços abertos na app (ex.: links) seguem para o Capacitor, como antes no AppDelegate
    func scene(_ scene: UIScene, openURLContexts URLContexts: Set<UIOpenURLContext>) {
        for context in URLContexts {
            _ = ApplicationDelegateProxy.shared.application(UIApplication.shared, open: context.url, options: [:])
        }
    }

    func scene(_ scene: UIScene, continue userActivity: NSUserActivity) {
        _ = ApplicationDelegateProxy.shared.application(UIApplication.shared, continue: userActivity, restorationHandler: { _ in })
    }
}
