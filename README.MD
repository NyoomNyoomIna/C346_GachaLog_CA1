Gacha Pull Logger

A React Native mobile utility application for logging 5-star gacha drops, tracking pull history across banners, and auditing account luck against community averages.

Features Highlight

Categorized Pull Ledger (SectionList): Organizes all logged 5-star characters and weapons into color-coded sections (Won 50/50, Lost 50/50, and Early Pity (< 40)) displaying the item name, banner type, and pity count.

Log New Drops (Add Screen): Add new 5-star entries with input validation (1–90 pity range), banner selection (Character Event, Weapon / Light Cone, Standard Banner), and automatic categorization into Early Pity (< 40) when pity is under 40.

Edit & Delete Entries (Edit Screen): Tap any pull card to update its character name, pity count, banner type, or outcome category (automatically moving items across sections if the outcome changes), or delete entries with a confirmation prompt.

Account Luck Audit (Audit Account Luck): Calculates total 5-stars logged, total pulls spent, average pity per 5-star, and 50/50 win rate (%) in an instant summary alert box.

Local Persistence (AsyncStorage): Automatically saves and loads pull records on the device so your history persists across app restarts.

Screenshots

![img.png](img.png)
![img_1.png](img_1.png)
![img_2.png](img_2.png)