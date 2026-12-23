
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

android.permissions = 
android.api = 35
android.minapi = 23
android.archs = arm64-v8a

android.sdk_path = /home/runner/android-sdk
android.skip_update = True
android.accept_sdk_license = True

[buildozer]

log_level = 2
warn_on_root = 1
