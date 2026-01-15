# 🌟 Star Rating PCF Control

A custom **Power Apps Component Framework (PCF)** control that replaces standard "Whole Number" fields with an interactive 5-star visual slider.

### 🚀 Features
* **Visual Interface:** Converts standard integer fields (1-5) into interactive gold stars.
* **Interactive:** Users can click on a star to set the value.
* **Model-Driven & Canvas:** Fully compatible with both app types.
* **Lightweight:** Built with pure TypeScript and CSS (No heavy libraries like React or jQuery).

---

### 📋 Prerequisites & Field Configuration
To use this control in your environment, ensure you are binding it to the correct field type:
* **Data Type:** Whole Number (Integer)
* **Minimum Value:** 0 or 1
* **Maximum Value:** 5

---

### 📥 Installation (For Non-Developers)
If you just want to use the control without writing code:
1. [**Click here to download the Unmanaged Solution (.zip)**](./Solution/bin/Debug/Solution.zip)
2. Go to **make.powerapps.com** -> **Solutions** -> **Import Solution**.
3. Select the `.zip` file you downloaded.
4. Once imported, open your Form, select a **Whole Number** field, and change the "Component" to **Star Rating Control**.

---

### 🛠️ Developer Guide (Build & Modify)
Follow these steps if you want to modify the source code or build it yourself.

#### 1. System Requirements
* **Node.js** (LTS Version)
* **VS Code** (Visual Studio Code)
* **Microsoft Power Platform CLI** (Install via VS Code Extension or MSI)

#### 2. Clone & Install
```bash
git clone [https://github.com/BalaGowtham5/PCF-StarRating](https://github.com/YOUR_USERNAME/PCF-StarRating.git)
cd PCF-StarRating/Control
npm install
