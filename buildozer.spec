[app]
title = Calculator
package.name = calculator
package.domain = org.example
source.dir = .
source.include_exts = py,kv,png,jpg,atlas
version = 1.0
requirements = python3,kivy
orientation = portrait
fullscreen = 0

[buildozer]
log_level = 2
warn_on_root = 1

[app:android]
# Buildozer uses this section for Android-specific settings on current versions.
android.permissions =
android.api = 35
android.minapi = 23
android.archs = arm64-v8a
android.build_tools_version = 35.0.0
