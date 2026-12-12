/* Meter Manager v1.0.4 — reverse-engineered from the PrepaidPro APK+
   Talks directly to the official DESCO prepaid portal APIs. */
'use strict';

/* ================= i18n ================= */
const I18N = {
  en: {
    'app.name': 'Meter Manager',
        'brand.sub1': 'Track DESCO & NESCO meters',
    'brand.gm': 'Good morning', 'brand.ga': 'Good afternoon', 'brand.ge': 'Good evening', 'brand.gn': 'Good night',
    'nav.home': 'Home', 'nav.settings': 'Settings', 'nav.help': 'Help & Support', 'nav.about': 'About',
    'drawer.foot': 'Data is fetched directly from the official DESCO portal. We don\'t store your data.',
    'home.title': 'My Meters', 'home.add': 'Add meter', 'home.add.sub': 'Track a DESCO or NESCO prepaid meter',
    'home.empty.title': 'No meter added yet', 'home.empty.text': 'Enter your 8-digit DESCO account number, 12-digit meter number, or NESCO consumer number to see live balance, consumption and recharge history.',
    'home.hero': 'Check your DESCO / NESCO prepaid electricity meter: live balance, daily & monthly usage, average daily cost and recharge history — all in a web.',
    'hero.live': 'Live balance & meter info', 'hero.cost': 'Average Daily Cost', 'hero.history': 'Total use of this month & last month', 'hero.consumption': 'Daily & monthly consumption', 'hero.recharge': 'Recharge history',
    'home.reorder': 'Drag to reorder', 'home.avg_day': 'Avg. Daily Cost: {v}',
    'home.desc': 'Your prepaid meter balances and usage, pulled live from DESCO and NESCO Server.',
    'home.last_updated': 'Updated {t}', 'home.updated_never': 'Not updated yet', 'home.low': 'Low balance',
    'home.refreshing': 'Updating…', 'home.stale': 'Last synced', 'home.pull_refresh': 'Pull to refresh', 'home.max': 'Maximum 5 meters allowed.',
    'meter.desco': 'DESCO', 'meter.nesco': 'NESCO',
    'meter.remove_q': 'Remove this meter?', 'meter.remove_text': 'The meter will be removed from this device only.',
    'btn.cancel': 'Cancel', 'btn.remove': 'Remove', 'btn.add': 'Add meter', 'btn.close': 'Close', 'btn.ok': 'OK', 'btn.edit': 'Edit',
    'btn.refresh': 'Update',
    'btn.copy': 'Copy token', 'btn.check': 'Check payment status', 'btn.done': 'Done',
    'add.title': 'Add meter', 'add.provider': 'Provider',
    'add.number': 'Account or meter number', 'add.number.hint': 'Enter the 8-digit account number or 12-digit meter number printed on your bill.',
    'add.number.placeholder': 'e.g. 12345678',
    'add.search': 'Search', 'add.search_desc': 'Search in DESCO database', 'add.search_nes': 'Search in NESCO database',
    'add.found': 'Meter found!', 'add.checking': 'Searching…',
    'add.nickname': 'Nickname (optional)', 'add.nickname_hint': 'e.g. Home, Office',
    'add.low_optional': 'Low balance threshold (optional)', 'add.low_hint': 'Leave empty to use the default threshold.',
    'add.notfound': 'Not found in the DESCO database. Check the number and try again.',
    'add.exists': 'This meter is already added.',
    'add.error': 'DESCO server is temporarily unreachable. Try again in a moment.',
    'detail.balance': 'Remaining balance', 'detail.balance_note': 'Meter may be temporarily offline',
    'detail.customer': 'Customer info', 'detail.info': 'Info', 'detail.history': 'Usage',
    'detail.name': 'Name', 'detail.account': 'Account', 'detail.meter': 'Meter', 'detail.route': 'Route',
    'detail.load': 'Sanctioned load', 'detail.tariff': 'Tariff', 'detail.phase': 'Phase', 'detail.status': 'Status',
    'detail.reading_time': 'Collected: {t}',
    'detail.reading_value': 'Last reading: {v} kWh',
    'detail.daily': 'Daily consumption (last 15 days)', 'detail.monthly': 'Monthly consumption (last 12 months)',
    'detail.recharge_history': 'Recharge History', 'detail.recharge_empty': 'No recharges in the last year.', 'detail.stale': 'Showing last synced data. Refresh in the Android app for live values.',
    'detail.total': 'Total', 'detail.energy': 'Energy', 'detail.vat': 'VAT', 'detail.rebate': 'Rebate', 'detail.meter_rent': 'Meter Rent', 'detail.demand_charge': 'Demand Charge',
    'detail.date': 'Date', 'detail.order': 'Order', 'detail.token': 'Token', 'detail.kwh': 'kWh', 'detail.bdt': '৳',
    'detail.chart_unit': 'kWh', 'detail.chart_taka': '৳',
    'detail.consumption_empty': 'No consumption data for this period.',
    'detail.daily_short': 'Daily', 'detail.monthly_short': 'Monthly',
    'detail.metric_energy': 'Energy (kWh)', 'detail.metric_cost': 'Cost (Tk)',
    'detail.month_reset': 'Month reset', 'detail.no_reading': 'No reading',
    'detail.cost': 'Cost', 'detail.cost_mtd': 'Cost (month-to-date)', 'detail.new_month': 'new month',
    'detail.usage': 'Usage',
    'detail.avg_daily': 'Avg. daily cost: {v}',
    'detail.mobile': 'Mobile', 'detail.address': 'Address', 'detail.office': 'Office',
    'detail.meter_type': 'Meter type', 'detail.father': 'Father/Husband', 'detail.feed': 'Feeder',
    'detail.total_use': 'Total use', 'detail.this_month': 'This month', 'detail.last_month': 'Last month',
    'detail.units': 'Units', 'detail.install_date': 'Install date', 'detail.min_recharge': 'Min. recharge', 'detail.last_reading': 'Last reading', 'detail.method': 'Method',
    'edit.title': 'Edit meter', 'edit.nickname': 'Nickname', 'edit.nickname_hint': 'e.g. Home, Office', 'edit.low_threshold': 'Low balance threshold',
    'settings.title': 'Settings', 'settings.subtitle': 'Manage your account, profile, and app preferences.',
    'settings.general': 'General Settings', 'settings.device_theme': 'Device Theme', 'settings.device_theme_hint': 'Automatically switch theme based on system',
    'settings.oled_theme': 'OLED Theme', 'settings.oled_theme_hint': 'Use OLED black backdrop for eye comfort',
    'settings.language': 'Language', 'settings.auto_update': 'Auto Update', 'settings.low_threshold': 'Low balance threshold', 'settings.low_threshold_hint': 'Default threshold (BDT)',
    'settings.share': 'Share App', 'settings.get_app': 'Get Android App', 'settings.android_app_url': 'https://u2l.ai/MeterManager', 'settings.link_copied': 'Link copied!', 'settings.import_export': 'Import/Export Meter Data', 'settings.delete_all': 'Delete All Meters',
    'settings.about': 'About App', 'settings.contact': 'Contact Developer',
    'settings.no_desc': 'No description available.', 'settings.no_contact': 'No contact information available.',
    'detail.energy_amount': 'Energy Amount', 'detail.energy_kwh': 'Energy (kWh)', 'detail.vat_other': 'VAT & Other Charges',
    'home.low': 'Low balance',
    'nesco.portal_open': 'View Recharge History on NESCO Portal',
    'nesco.portal_tip': 'Install once, then portal links open history by themselves:',
    'add.nesco_hint': 'Enter your 8 to 11 digit NESCO consumer / customer number.',
    'nesco.needs_server': 'NESCO needs the local server running. Start it with `node server.js`.',
    'nesco.no_data': 'Not found in the NESCO database. Check the number and try again.',
    'alerts.title': 'Balance alert', 'alerts.body': 'Meter {n} balance fell to {b}. Recharge soon to avoid disconnection.',
    'alerts.perm': 'Notifications are blocked. Enable them in your browser settings.',
    'settings.theme': 'Theme',
    'settings.alerts': 'Balance alerts', 'settings.alerts.enable': 'Low-balance & recharge notifications',
    'settings.alerts.threshold': 'Alert when balance falls below (BDT)', 'settings.alerts.freq': 'Check every',
    'settings.alerts.note': 'Alerts need notification permission. On mobile, install this page (PWA) and keep it open to receive them.',
    'settings.auto': 'Auto update', 'settings.auto.enable': 'Auto-update balances in background',
    'settings.auto.freq': 'Update every',
    'settings.data': 'Meter data', 'settings.data.note': 'Your meters are stored only in this browser (localStorage) and are never sent to any server other than the official DESCO portal API.',
    'settings.clear': 'Remove all meters & reset', 'settings.cleared': 'All meter data cleared.',
    'settings.perm': 'Enable notifications', 'settings.perm.granted': 'Notifications enabled',
    'settings.update': 'Check for Updates', 'settings.update.title': 'Update App', 'settings.update.available': 'Update available', 'settings.update.new': 'A new version is available ({v})',
    'settings.update.current': 'Current: {v} (build {b})', 'settings.update.download': 'Download & Install',
    'settings.update.no_new': 'You are using the latest version.', 'settings.update.downloading': 'Downloading update...',
    'settings.update.installed': 'Download complete. Tap Install on the system prompt to update.', 'settings.update.failed': 'Update failed: {e}',
    'settings.update.checking': 'Checking for Updates...', 'settings.update.android_only': 'Updates are available in the Android app only.',
    'help.q1': 'How do I add a meter?', 'help.a1': 'Open Home, tap Add meter, choose DESCO, then enter your DESCO prepaid account number (8 digits) or meter number (12 digits). If it exists in the DESCO database, its info will load.',
    'help.q2': 'Why does it say "Account No. does not exist"?', 'help.a2': 'The number was not found in the official DESCO prepaid database. Check the number printed on your meter, bill or receipt and try again.',
    'help.q3': 'Is my data safe?', 'help.a3': 'Yes. Your meter numbers stay in your browser only. All meter data is fetched live from the official DESCO portal and is never stored by this app.',
    'help.contact': 'Need more help?', 'help.contact_text': 'For meter problems, contact the DESCO call centre 16116. For app problems, contact us on WhatsApp.',
    'about.text': 'A simple, private tool to keep an eye on your DESCO or NESCO prepaid electricity meter: live balance, daily & monthly consumption and recharge history.',
    'about.data': 'Data source: prepaid.desco.org.bd',
    'about.disclaimer': 'This is an unofficial viewer. Meter Manager is not affiliated with DESCO. All trademarks belong to their owners.',
    'err.network': 'Network error. Check your connection and try again.',
    'err.server': 'DESCO server is temporarily unreachable.',
    'err.session': 'DESCO login expired. Please log in again from Settings → DESCO Login.',
    'err.rejected': 'DESCO rejected the saved login. Check your email/mobile number and password in Settings → DESCO Login.',
    'time.just': 'just now', 'time.min': '{m} min ago', 'time.hour': '{h} hour ago', 'time.hours': '{h} hours ago',
    'time.day': '{d} day ago', 'time.days': '{d} days ago', 'time.month': '{m} month ago', 'time.months': '{m} months ago',
    'detail.balance_updated': 'Updated {t}',
    'today': 'Today',
    'auth.subtitle': 'Track your DESCO / NESCO prepaid meter',
    'auth.welcome': 'Welcome', 'auth.welcome_hint': 'Log in to sync your meters across devices',
    'auth.login_email': 'Login with Email', 'auth.login_google': 'Login with Google',
    'auth.no_account': "Don't have an account?", 'auth.sign_up': 'Sign up',
    'auth.welcome_back': 'Welcome Back', 'auth.email_ph': 'Email address', 'auth.pass_ph': 'Password',
    'auth.login': 'Log in', 'auth.forgot': 'Forgot Password?',
    'auth.or': 'or', 'auth.no_account_signup': 'Not registered? Sign Up',
    'auth.back': 'Back', 'auth.create_account': 'Create Account', 'auth.name_ph': 'Full name',
    'auth.sign_up_btn': 'SIGN UP', 'auth.signup_google': 'Sign up with Google',
    'auth.have_account': 'Already have account? Log In',
    'auth.forgot_title': 'Forgot Password', 'auth.forgot_hint': "We'll send you a reset link",
    'auth.send_reset': 'Send Reset Link', 'auth.fill_all': 'Fill all fields', 'auth.reset_sent': 'Reset link sent!',
    'settings.account': 'Account', 'settings.account_name': 'Name', 'settings.account_email': 'Email',
    'settings.desco_login': 'DESCO Login', 'settings.desco_logout': 'Remove DESCO Account', 'settings.desco_web_hint': 'The DESCO portal blocks websites from reading live data, so logging in here cannot refresh this website. Use the Android app to log in — the website then shows your last synced balance.', 'settings.desco_open_portal': 'Open Portal',
    'settings.desco_hint': 'Saved only for background sign-in: when you refresh and the session has expired, the app signs back in by itself and then loads your data.',
    'settings.desco_user_label': 'Email or mobile number', 'settings.desco_user_ph': 'e.g. name@example.com or 01712345678',
    'settings.desco_pass_label': 'Password', 'settings.desco_pass_ph': 'Portal password',
    'settings.desco_pass_keep': 'Leave blank to keep the password already saved.',
    'settings.desco_save': 'Save', 'settings.desco_cancel': 'Cancel',
    'settings.desco_saved': 'Login saved — used automatically on the next refresh',
    'settings.desco_user_required': 'Enter your email or mobile number',
    'settings.desco_user_err': 'Enter the email address or mobile number you sign in to the DESCO portal with — not your meter/account number.',
    'settings.desco_rejected': 'DESCO rejected this login. Check the email/mobile number and password, then save again.',
    'settings.desco_save_failed': 'Could not save the login',
    'settings.desco_add_account': 'Add account', 'settings.desco_no_accounts': 'No DESCO account added yet.',
    'settings.desco_active': 'Active',
    'settings.desco_reactivate': 'Reactivate', 'settings.desco_use': 'Use',
    'settings.desco_remove_confirm': 'Remove this DESCO account? Its saved session and login will be deleted.',
    'settings.desco_removed': 'DESCO account removed', 'settings.desco_switched': 'DESCO account switched', 'settings.desco_reactivating': 'Reactivating DESCO account...', 'settings.desco_reactivating': 'Reactivating DESCO account…',
    'settings.desco_added': 'DESCO account added: {n}',
    'settings.sign_out': 'Sign Out', 'settings.delete_account': 'Delete Account',
    'settings.reset_password': 'Reset Password',
    'settings.cloud_sync': 'Cloud Sync', 'settings.cloud_synced': 'Meters synced to your account',
    'settings.cloud_offline': 'Offline – data saved locally',
  },
  bn: {
    'app.name': 'মিটার ম্যানেজার',
        'brand.sub1': 'ডেসকো ও নেসকো মিটার ট্র্যাক করুন',
    'brand.gm': 'শুভ সকাল', 'brand.ga': 'শুভ অপরাহ্ন', 'brand.ge': 'শুভ সন্ধ্যা', 'brand.gn': 'শুভ রাত্রি',
    'nav.home': 'হোম', 'nav.settings': 'সেটিংস', 'nav.help': 'সাহায্য ও সহায়তা', 'nav.about': 'সম্পর্কে',
    'drawer.foot': 'সরকারি ডেসকো পোর্টাল থেকে সরাসরি তথ্য আনা হয়। আমরা আপনার তথ্য সংরক্ষণ করি না।',
    'home.title': 'আমার মিটারসমূহ', 'home.add': 'মিটার যোগ করুন', 'home.add.sub': 'ডেসকো প্রিপেইড মিটার ট্র্যাক করুন',
    'home.empty.title': 'এখনো কোনো মিটার যোগ করা হয়নি', 'home.empty.text': 'ডেসকো ৮ অंকের অ্যাকাউন্ট নম্বর, ১২ অংকের মিটার নম্বর অথবা নেসকো কনজিউমার নম্বর দিন — লাইভ ব্যালেন্স, ব্যবহার ও রিচার্জ ইতিহাস দেখুন।',
    'home.hero': 'ডেসকো/নেসকো প্রিপেইড বিদ্যুৎ মিটার যাচাই করুন: লাইভ ব্যালেন্স, দৈনিক-মাসিক ব্যবহার, গড় দৈনিক খরচ ও রিচার্জ ইতিহাস — সব এক জায়গায়।',
    'hero.live': 'লাইভ ব্যালেন্স ও মিটারের তথ্য', 'hero.cost': 'গড় দৈনিক খরচ', 'hero.history': 'এই মাস ও গত মাসের মোট ব্যবহার', 'hero.consumption': 'দৈনিক ও মাসিক ব্যবহার', 'hero.recharge': 'রিচার্জ ইতিহাস',
    'home.reorder': 'সাজাতে টেনে আনুন', 'home.avg_day': 'গড় দৈনিক খরচ (৭ দিন): {v}',
    'home.desc': 'ডেসকো ও নেসকো সার্ভার থেকে সরাসরি আনা আপনার প্রিপেইড মিটারের ব্যালেন্স ও ব্যবহার।',
    'home.last_updated': 'আপডেট হয়েছে {t}', 'home.updated_never': 'এখনো আপডেট হয়নি', 'home.low': 'ব্যালেন্স কম',
    'home.refreshing': 'আপডেট হচ্ছে…', 'home.stale': 'সর্বশেষ সিঙ্ক', 'home.pull_refresh': 'রিফ্রেশ করতে টানুন', 'home.max': 'সর্বোচ্চ ৫টি মিটার যোগ করা যাবে।',
    'meter.desco': 'ডেসকো', 'meter.nesco': 'নেসকো',
    'meter.remove_q': 'এই মিটারটি মুছে ফেলবেন?', 'meter.remove_text': 'মিটারটি শুধু এই ডিভাইস থেকে সরানো হবে।',
    'btn.cancel': 'বাতিল', 'btn.remove': 'মুছে ফেলুন', 'btn.add': 'মিটার যোগ করুন', 'btn.close': 'বন্ধ', 'btn.ok': 'ঠিক আছে', 'btn.edit': 'সম্পাদনা',
    'btn.refresh': 'আপডেট',
    'btn.copy': 'টোকেন কপি', 'btn.check': 'পেমেন্ট স্ট্যাটাস দেখুন', 'btn.done': 'সম্পন্ন',
    'add.title': 'মিটার যোগ করুন', 'add.provider': 'প্রোভাইডার',
    'add.number': 'অ্যাকাউন্ট বা মিটার নম্বর', 'add.number.hint': 'বিলে লেখা ৮ সংখ্যার অ্যাকাউন্ট নম্বর বা ১২ সংখ্যার মিটার নম্বর দিন।',
    'add.number.placeholder': 'যেমন: ১২৩৪৫৬৭৮',
    'add.search': 'খুঁজুন', 'add.search_desc': 'ডেসকো ডাটাবেজে খুঁজুন', 'add.search_nes': 'নেসকো ডাটাবেজে খুঁজুন',
    'add.found': 'মিটার পাওয়া গেছে!', 'add.checking': 'খোঁজা হচ্ছে…',
    'add.nickname': 'ডাকনাম (ঐচ্ছিক)', 'add.nickname_hint': 'যেমন: বাসা, অফিস',
    'add.low_optional': 'কম ব্যালেন্স সীমা (ঐচ্ছিক)', 'add.low_hint': 'খালি রাখলে ডিফল্ট সীমা ব্যবহার হবে।',
    'add.notfound': 'ডেসকো ডাটাবেজে পাওয়া যায়নি। নম্বর মিলিয়ে দেখুন।',
    'add.exists': 'এই মিটারটি আগেই যোগ করা হয়েছে।',
    'add.error': 'ডেসকো সার্ভার সাময়িকভাবে অনুপলব্ধ। একটু পরে চেষ্টা করুন।',
    'detail.balance': 'অবশিষ্ট ব্যালেন্স', 'detail.balance_note': 'মিটার সাময়িকভাবে অফলাইনে থাকতে পারে',
    'detail.customer': 'গ্রাহকের তথ্য', 'detail.info': 'তথ্য', 'detail.history': 'ব্যবহার',
    'detail.name': 'নাম', 'detail.account': 'অ্যাকাউন্ট', 'detail.meter': 'মিটার', 'detail.route': 'রুট',
    'detail.load': 'অনুমোদিত লোড', 'detail.tariff': 'ট্যারিফ', 'detail.phase': 'ফেজ', 'detail.status': 'স্ট্যাটাস',
    'detail.reading_time': 'সংগ্রহ: {t}',
    'detail.reading_value': 'শেষ রিডিং: {v} kWh',
    'detail.daily': 'দৈনিক ব্যবহার (শেষ ১৫ দিন)', 'detail.monthly': 'মাসিক ব্যবহার (শেষ ১২ মাস)',
    'detail.recharge_history': 'রিচার্জ ইতিহাস', 'detail.recharge_empty': 'গত এক বছরে কোনো রিচার্জ নেই।', 'detail.stale': 'সর্বশেষ সিঙ্ক করা ডেটা দেখানো হচ্ছে। লাইভ আপডেটের জন্য অ্যান্ড্রয়েড অ্যাপ ব্যবহার করুন।',
    'detail.total': 'মোট', 'detail.energy': 'এনার্জি', 'detail.vat': 'ভ্যাট', 'detail.rebate': 'রিবেট', 'detail.meter_rent': 'মিটার রেন্ট', 'detail.demand_charge': 'ডিমান্ড চার্জ',
    'detail.date': 'তারিখ', 'detail.order': 'অর্ডার', 'detail.token': 'টোকেন', 'detail.kwh': 'কিলোওয়াট', 'detail.bdt': '৳',
    'detail.chart_unit': 'কিলোওয়াট', 'detail.chart_taka': '৳',
    'detail.consumption_empty': 'এই সময়ের কোনো ব্যবহারের তথ্য নেই।',
    'detail.daily_short': 'দৈনিক', 'detail.monthly_short': 'মাসিক',
    'detail.metric_energy': 'শক্তি (kWh)', 'detail.metric_cost': 'খরচ (টাকা)',
    'detail.month_reset': 'নতুন মাস শুরু', 'detail.no_reading': 'কোনো রিডিং নেই',
    'detail.cost': 'খরচ', 'detail.cost_mtd': 'খরচ (মাসের শুরু থেকে)', 'detail.new_month': 'নতুন মাস',
    'detail.usage': 'ব্যবহার',
    'detail.avg_daily': 'গড় দৈনিক খরচ: {v}',
    'detail.mobile': 'মোবাইল', 'detail.address': 'ঠিকানা', 'detail.office': 'অফিস',
    'detail.meter_type': 'মিটারের ধরন', 'detail.father': 'বাবা/স্বামীর নাম', 'detail.feed': 'ফিডার',
    'detail.total_use': 'মোট ব্যবহার', 'detail.this_month': 'এই মাস', 'detail.last_month': 'গত মাস',
    'detail.units': 'ইউনিট', 'detail.install_date': 'ইনস্টল তারিখ', 'detail.min_recharge': 'সর্বনিম্ন রিচার্জ', 'detail.last_reading': 'শেষ রিডিং', 'detail.method': 'পদ্ধতি',
    'edit.title': 'মিটার সম্পাদনা', 'edit.nickname': 'ডাকনাম', 'edit.nickname_hint': 'যেমন: বাসা, অফিস', 'edit.low_threshold': 'কম ব্যালেন্স সীমা',
    'settings.title': 'সেটিংস', 'settings.subtitle': 'প্রয়োজন অনুযায়ী সেটিংস ও থিম পরিবর্তন করুন।',
    'settings.general': 'সাধারণ সেটিংস', 'settings.device_theme': 'ডিভাইস থিম', 'settings.device_theme_hint': 'সিস্টেমের উপর ভিত্তি করে স্বয়ংক্রিয়ভাবে থিম পরিবর্তন করুন',
    'settings.oled_theme': 'OLED থিম', 'settings.oled_theme_hint': 'চোখের আরামের জন্য OLED কালো ব্যাকড্রপ ব্যবহার করুন।',
    'settings.language': 'ভাষা', 'settings.auto_update': 'স্বয়ংক্রিয় আপডেট', 'settings.low_threshold': 'কম ব্যালেন্স সীমা', 'settings.low_threshold_hint': 'ডিফল্ট সীমা (টাকায়)',
    'settings.share': 'শেয়ার অ্যাপ', 'settings.get_app': 'অ্যান্ড্রয়েড অ্যাপ নিন', 'settings.android_app_url': 'https://u2l.ai/MeterManager', 'settings.link_copied': 'লিংক কপি হয়েছে!', 'settings.import_export': 'মিটার ডেটা ইমপোর্ট/এক্সপোর্ট', 'settings.delete_all': 'সমস্ত মিটার মুছে ফেলুন',
    'settings.about': 'অ্যাপ সম্পর্কে', 'settings.contact': 'ডেভেলপারের সাথে যোগাযোগ করুন',
    'settings.update': 'আপডেট দেখুন', 'settings.update.title': 'অ্যাপ আপডেট', 'settings.update.available': 'আপডেট পাওয়া গেছে', 'settings.update.new': 'নতুন সংস্করণ পাওয়া গেছে ({v})',
    'settings.update.current': 'বর্তমান: {v} (বিল্ড {b})', 'settings.update.download': 'ডাউনলোড ও ইনস্টল',
    'settings.update.no_new': 'আপনি সর্বশেষ সংস্করণ ব্যবহার করছেন।', 'settings.update.downloading': 'আপডেট ডাউনলোড হচ্ছে...',
    'settings.update.checking': 'Google Drive-এ আপডেট খোঁজা হচ্ছে...', 'settings.update.android_only': 'আপডেট শুধু Android অ্যাপে পাওয়া যায়।',
    'settings.no_desc': 'কোনো বর্ণনা পাওয়া যায়নি।', 'settings.no_contact': 'কোনো যোগাযোগের তথ্য পাওয়া যায়নি।',
    'detail.energy_amount': 'এনার্জি অ্যামাউন্ট', 'detail.energy_kwh': 'এনার্জি (kWh)', 'detail.vat_other': 'ভ্যাট ও অন্যান্য চার্জ',
    'home.low': 'ব্যালেন্স কম',
    'nesco.portal_open': 'NESCO পোর্টালে রিচার্জ হিস্ট্রি দেখুন',
    'nesco.portal_tip': 'একবার ইনস্টল করুন, তারপর পোর্টাল লিংক নিজেই হিস্ট্রি খুলবে:',    'add.nesco_hint': 'আপনার ৮ থেকে ১১ ডিজিটের নেসকো কনজিউমার / কাস্টমার নম্বরটি প্রবেশ করান।',
    'nesco.needs_server': 'নেসকোর জন্য লোকাল সার্ভার দরকার। `node server.js` দিয়ে চালু করুন।',
    'nesco.no_data': 'নেসকো ডাটাবেজে পাওয়া যায়নি। নম্বর মিলিয়ে দেখুন।',
    'alerts.title': 'ব্যালেন্স অ্যালার্ট', 'alerts.body': 'মিটার {n} এর ব্যালেন্স {b} এ নেমে এসেছে। সংযোগ বিচ্ছিন্ন হওয়ার আগে রিচার্জ করুন।',
    'alerts.perm': 'নোটিফিকেশন ব্লক করা আছে। ব্রাউজার সেটিংস থেকে অনুমতি দিন।',
    'settings.theme': 'থিম',
    'settings.alerts': 'ব্যালেন্স অ্যালার্ট', 'settings.alerts.enable': 'কম ব্যালেন্স ও রিচার্জ নোটিফিকেশন',
    'settings.alerts.threshold': 'কত টাকার নিচে নেমে গেলে অ্যালার্ট দেবে', 'settings.alerts.freq': 'প্রতি',
    'settings.alerts.note': 'অ্যালার্টের জন্য নোটিফিকেশন অনুমতি প্রয়োজন। মোবাইলে এই পৃষ্ঠাটি (PWA) ইনস্টল করে খোলা রাখুন।',
    'settings.auto': 'স্বয়ংক্রিয় আপডেট', 'settings.auto.enable': 'পটভূমিতে ব্যালেন্স অটো-আপডেট',
    'settings.auto.freq': 'প্রতি',
    'settings.data': 'মিটারের তথ্য', 'settings.data.note': 'আপনার মিটারগুলো শুধু এই ব্রাউজারে (localStorage) থাকে এবং কোনো সার্ভারে পাঠানো হয় না — শুধু সরকারি ডেসকো পোর্টাল API-তে।',
    'settings.clear': 'সব মিটার মুছে রিসেট করুন', 'settings.cleared': 'সব তথ্য মুছে ফেলা হয়েছে।',
    'settings.perm': 'নোটিফিকেশন চালু করুন', 'settings.perm.granted': 'নোটিফিকেশন চালু আছে',
    'help.q1': 'মিটার কীভাবে যোগ করব?', 'help.a1': 'হোম খুলে Add meter চাপুন, ডেসকো বেছে নিন, তারপর বিলে লেখা ৮ সংখ্যার অ্যাকাউন্ট বা ১২ সংখ্যার মিটার নম্বর দিন।',
    'help.q2': '"অ্যাকাউন্ট নম্বর পাওয়া যায়নি" কেন দেখায়?', 'help.a2': 'নম্বরটি সরকারি ডেসকো প্রিপেইড ডাটাবেজে নেই। মিটার, বিল বা রসিদে লেখা নম্বরটি মিলিয়ে আবার চেষ্টা করুন।',
    'help.q3': 'আমার তথ্য কি নিরাপদ?', 'help.a3': 'হ্যাঁ। মিটার নম্বর শুধু আপনার ব্রাউজারে থাকে। সব তথ্য সরাসরি সরকারি ডেসকো পোর্টাল থেকে আসে — এই অ্যাপে সংরক্ষণ হয় না।',
    'help.contact': 'আরও সাহায্য দরকার?', 'help.contact_text': 'মিটার সমস্যায় ডেসকো কল সেন্টার ১৬১১৬। অ্যাপ সমস্যায় হোয়াটসঅ্যাপে যোগাযোগ করুন।',
    'about.text': 'আপনার ডেসকো প্রিপেইড বিদ্যুৎ মিটারের ওপর নজর রাখার একটি সহজ ও গোপনীয় টুল: লাইভ ব্যালেন্স, দৈনিক-মাসিক ব্যবহার ও রিচার্জ ইতিহাস।',
    'about.data': 'তথ্যের উৎস: prepaid.desco.org.bd',
    'about.disclaimer': 'এটি একটি অনানুষ্ঠানিক ভিউয়ার। প্রিপেইডপ্রো ডেসকোর সাথে সম্পর্কিত নয়। সব ট্রেডমার্ক স্ব-স্ব মালিকের।',
    'err.network': 'নেটওয়ার্ক সমস্যা। সংযোগ পরীক্ষা করে আবার চেষ্টা করুন।',
    'err.server': 'ডেসকো সার্ভার সাময়িকভাবে অনুপলব্ধ।',
    'err.session': 'ডেসকো লগইনের মেয়াদ শেষ হয়েছে। সেটিংস → DESCO Login থেকে আবার লগইন করুন।',
    'err.rejected': 'ডেসকো সেভ করা লগইন গ্রহণ করেনি। সেটিংস → DESCO Login থেকে ইমেইল/মোবাইল ও পাসওয়ার্ড মিলিয়ে দেখুন।',
    'time.just': 'এইমাত্র', 'time.min': '{m} মিনিট আগে', 'time.hour': '{h} ঘণ্টা আগে', 'time.hours': '{h} ঘণ্টা আগে',
    'time.day': '{d} দিন আগে', 'time.days': '{d} দিন আগে', 'time.month': '{m} মাস আগে', 'time.months': '{m} মাস আগে',
    'detail.balance_updated': '{t} আপডেট হয়েছে',
    'today': 'আজ',
    'auth.subtitle': 'ডেসকো/নেসকো প্রিপেইড মিটার ট্র্যাক করুন',
    'auth.welcome': 'স্বাগতম', 'auth.welcome_hint': 'ডিভাইস জুড়ে মিটার সিঙ্ক করতে লগ ইন করুন',
    'auth.login_email': 'ইমেইল দিয়ে লগ ইন', 'auth.login_google': 'গুগল দিয়ে লগ ইন',
    'auth.no_account': 'অ্যাকাউন্ট নেই?', 'auth.sign_up': 'সাইন আপ',
    'auth.welcome_back': 'স্বাগতম পুনরায়', 'auth.email_ph': 'ইমেইল ঠিকানা', 'auth.pass_ph': 'পাসওয়ার্ড',
    'auth.login': 'লগ ইন', 'auth.forgot': 'পাসওয়ার্ড ভুলে গেছেন?',
    'auth.or': 'অথবা', 'auth.no_account_signup': 'নিবন্ধন হয়নি? সাইন আপ',
    'auth.back': 'পেছনে', 'auth.create_account': 'অ্যাকাউন্ট তৈরি', 'auth.name_ph': 'পুরো নাম',
    'auth.sign_up_btn': 'সাইন আপ', 'auth.signup_google': 'গুগল দিয়ে সাইন আপ',
    'auth.have_account': 'ইতিমধ্যে অ্যাকাউন্ট আছে? লগ ইন',
    'auth.forgot_title': 'পাসওয়ার্ড ভুলে গেছেন', 'auth.forgot_hint': 'আমরা আপনাকে রিসেট লিংক পাঠাবো',
    'auth.send_reset': 'রিসেট লিংক পাঠান', 'auth.fill_all': 'সব ঘর পূরণ করুন', 'auth.reset_sent': 'রিসেট লিংক পাঠানো হয়েছে!',
    'settings.account': 'অ্যাকাউন্ট', 'settings.account_name': 'নাম', 'settings.account_email': 'ইমেইল',
    'settings.sign_out': 'সাইন আউট', 'settings.delete_account': 'অ্যাকাউন্ট মুছে ফেলুন',
    'settings.reset_password': 'পাসওয়ার্ড রিসেট',
    'settings.desco_login': 'DESCO লগইন', 'settings.desco_web_hint': 'ডেসকো পোর্টাল ওয়েবসাইট থেকে লাইভ ডেটা আনা বন্ধ রেখেছে, তাই এখানে লগইন করলেও ডেটা রিফ্রেশ হবে না। অ্যান্ড্রয়েড অ্যাপে লগইন করুন — ওয়েবসাইটে তখন সর্বশেষ ব্যালেন্স দেখাবে।', 'settings.desco_open_portal': 'পোর্টাল খুলুন',
    'settings.desco_hint': 'শুধু ব্যাকগ্রাউন্ড সাইন-ইনের জন্য সংরক্ষিত: রিফ্রেশে সেশনের মেয়াদ শেষ থাকলে অ্যাপ নিজে থেকেই আবার লগইন করে, তারপর আপনার ডেটা লোড করে।',
    'settings.desco_user_label': 'ইমেইল বা মোবাইল নম্বর', 'settings.desco_user_ph': 'যেমন: name@example.com বা 01712345678',
    'settings.desco_pass_label': 'পাসওয়ার্ড', 'settings.desco_pass_ph': 'পোর্টাল পাসওয়ার্ড',
    'settings.desco_pass_keep': 'খালি রাখলে আগে সংরক্ষিত পাসওয়ার্ডই থাকবে।',
    'settings.desco_save': 'সংরক্ষণ', 'settings.desco_cancel': 'বাতিল',
    'settings.desco_saved': 'লগইন সংরক্ষিত — পরবর্তী রিফ্রেশে নিজে থেকেই ব্যবহার হবে',
    'settings.desco_user_required': 'আপনার ইমেইল বা মোবাইল নম্বর দিন',
    'settings.desco_user_err': 'ডেসকো পোর্টালে যে ইমেইল বা মোবাইল নম্বর দিয়ে লগইন করেন সেটি লিখুন — মিটার/অ্যাকাউন্ট নম্বর নয়।',
    'settings.desco_rejected': 'ডেসকো এই লগইন গ্রহণ করেনি। ইমেইল/মোবাইল ও পাসওয়ার্ড মিলিয়ে দেখুন, তারপর আবার সংরক্ষণ করুন।',
    'settings.desco_save_failed': 'লগইন সংরক্ষণ করা যায়নি',
    'settings.desco_add_account': 'অ্যাকাউন্ট যোগ করুন', 'settings.desco_no_accounts': 'এখনো কোনো DESCO অ্যাকাউন্ট যোগ করা হয়নি।',
    'settings.desco_active': 'সক্রিয়',
    'settings.desco_reactivate': 'পুনরায় সক্রিয়',
    'settings.desco_reactivate': 'রিঅ্যাক্টিভেট', 'settings.desco_use': 'ব্যবহার করুন',
    'settings.desco_remove_confirm': 'এই DESCO অ্যাকাউন্টটি মুছে ফেলবেন? এর সংরক্ষিত সেশন ও লগইন মুছে যাবে।',
    'settings.desco_removed': 'DESCO অ্যাকাউন্ট মুছে ফেলা হয়েছে', 'settings.desco_switched': 'DESCO অ্যাকাউন্ট পরিবর্তন হয়েছে', 'settings.desco_reactivating': 'DESCO অ্যাকাউন্ট পুনরায় সক্রিয় করা হচ্ছে...',
    'settings.desco_added': 'DESCO অ্যাকাউন্ট যোগ হয়েছে: {n}',
    'settings.cloud_sync': 'ক্লাউড সিঙ্ক', 'settings.cloud_synced': 'মিটার আপনার অ্যাকাউন্টে সিঙ্ক হয়েছে',
    'settings.cloud_offline': 'অফলাইন – তথ্য স্থানীয়ভাবে সংরক্ষিত',
  }
};

/* ================= state ================= */
const LS_METERS = 'prepaidpro.meters.v1';
const LS_SETTINGS = 'prepaidpro.settings.v1';
/* '0' = known signed-out device, '1' = has/had a session. Lets startup skip the
   "wait for a restored session" pause when there is nothing to restore. */
const LS_SIGNED_IN = 'prepaidpro.signed_in.v1';
const MAX_METERS = Infinity;
const LOW_BALANCE = 200;
const WHATSAPP = 'https://wa.me/8801721665453';
const DESCO = 'https://prepaid.desco.org.bd';
const NESCO_API = '/nesco';

var state = {
  meters: [],
  settings: null,
  /** When a forced update dialog is active, all meter reads must show "--" instead of live data. */
  updatingForUpdate: false,
  /** True from launch until the first refresh ends: the cards show one
      "Updating…" state, then the values, with no flash in between. */
  starting: false
};
var currentView = 'home';
var currentMeterId = null;
let homeScrollY = 0;
let langs = I18N.en;

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* v856 briefly defaulted the metric to kWh — normalize that once. Runs after the
   local load AND after the cloud merge, so a stale cloud copy synced before that
   build can't carry the old 'unit' default back past the migration. Only a metric
   pill tap records an explicit choice (usageV3), which is what we protect. */
function normalizeUsageDefaults() {
  if (!state.settings) return;
  if (state.settings.usageMetric === 'unit' && !state.settings.usageV3) state.settings.usageMetric = 'taka';
  if (state.settings.usageTab !== 'daily' && state.settings.usageTab !== 'monthly') state.settings.usageTab = 'daily';
  state.settings.usageV2 = 1;
}
function loadState() {
  try { state.meters = JSON.parse(localStorage.getItem(LS_METERS)) || []; } catch { state.meters = []; }
  try {
    state.settings = JSON.parse(localStorage.getItem(LS_SETTINGS)) || {};
  } catch { state.settings = {}; }
  state.settings = Object.assign({
    lang: 'en', theme: 'system', alerts: false, alertThreshold: 200, autoUpdate: true,
    alertFreq: 60, autoRefresh: true, autoFreq: 600,
    usageTab: 'daily', usageMetric: 'taka'
  }, state.settings);
  normalizeUsageDefaults();
}
function saveMeters() { localStorage.setItem(LS_METERS, JSON.stringify(state.meters)); if (currentUser) saveToCloud(); }
function saveSettings() { localStorage.setItem(LS_SETTINGS, JSON.stringify(state.settings)); if (currentUser) saveSettingsToCloud(); }

const DRIVE_FOLDER_ID = '1PBrhSIvDk0QrgNS6XeTeA1RDLFPeTqKV';
const DRIVE_API_KEY = 'AIzaSyAX7T6Vd75LnhQg15IydOLEYqjfGUT8TO8';

async function driveFetchMdByName(fileName) {
  try {
    let q = encodeURIComponent(`'${DRIVE_FOLDER_ID}' in parents and name='${fileName}' and trashed=false`);
    let listUrl = `https://www.googleapis.com/drive/v3/files?q=${q}&key=${DRIVE_API_KEY}&fields=files(id)`;
    let listRes = await fetch(listUrl);
    let listData = listRes.ok ? await listRes.json() : { files: [] };
    if (!listData.files || !listData.files.length) {
      const subQ = encodeURIComponent(`name='Android' and trashed=false`);
      const subUrl = `https://www.googleapis.com/drive/v3/files?q=${subQ}&key=${DRIVE_API_KEY}&fields=files(id)`;
      const subRes = await fetch(subUrl);
      const subData = subRes.ok ? await subRes.json() : { files: [] };
      if (subData.files && subData.files.length) {
        const subId = subData.files[0].id;
        q = encodeURIComponent(`'${subId}' in parents and name='${fileName}' and trashed=false`);
        listUrl = `https://www.googleapis.com/drive/v3/files?q=${q}&key=${DRIVE_API_KEY}&fields=files(id)`;
        listRes = await fetch(listUrl);
        listData = listRes.ok ? await listRes.json() : { files: [] };
      }
    }
    if (!listData.files || !listData.files.length) {
      q = encodeURIComponent(`name='${fileName}' and trashed=false`);
      listUrl = `https://www.googleapis.com/drive/v3/files?q=${q}&key=${DRIVE_API_KEY}&fields=files(id)`;
      listRes = await fetch(listUrl);
      listData = listRes.ok ? await listRes.json() : { files: [] };
    }
    if (!listData.files || !listData.files.length) return null;
    const fileId = listData.files[0].id;
    const contentUrl = `https://www.googleapis.com/drive/v3/files/${fileId}?alt=media&key=${DRIVE_API_KEY}`;
    const contentRes = await fetch(contentUrl);
    if (!contentRes.ok) return null;
    return (await contentRes.text()).trim();
  } catch { return null; }
}

async function driveFetchCached(key, fileName) {
  const cached = localStorage.getItem(key);
  if (cached) return cached;
  const content = await driveFetchMdByName(fileName);
  if (content) localStorage.setItem(key, content);
  return content;
}

/* ================= helpers ================= */
function t(key, vars) {
  let s = langs[key] ?? I18N.en[key] ?? key;
  if (vars) for (const k in vars) s = s.replaceAll('{' + k + '}', vars[k]);
  return s;
}
function esc(s) { return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
const BN_DIGITS = ['০','১','২','৩','৪','৫','৬','৭','৮','৯'];
function toBangla(n) {
  return String(n).replace(/[0-9]/g, d => BN_DIGITS[Number(d)]);
}
function fmtNum(n) {
  n = Number(n); if (!isFinite(n)) return '–';
  const s = n.toLocaleString('en-IN', { maximumFractionDigits: 2 });
  return (state.settings.lang === 'bn') ? toBangla(s) : s;
}
function fmtBdt(n) { return '৳' + fmtNum(n); }
function fmtUnits(n) { n = Number(n); if (!isNaN(n)) return fmtNum(n) + ' kWh'; return '–'; }
function fmtToken(s) {
  if (!s) return '';
  const digits = s.replace(/\D/g, '');
  if (!digits) return s;
  const formatted = digits.replace(/(.{4})/g, '$1<br>').replace(/<br>$/, '');
  return (state.settings.lang === 'bn') ? toBangla(formatted) : formatted;
}
function descoTakaToKwh(taka) {
  if (taka <= 0) return 0;
  const tiers = [
    { kwh: 75, rate: 6.18 },
    { kwh: 125, rate: 8.50 },
    { kwh: 100, rate: 9.10 },
    { kwh: 100, rate: 9.62 },
    { kwh: 200, rate: 15.01 },
    { kwh: Infinity, rate: 17.75 }
  ];
  let remaining = taka;
  let totalKwh = 0;
  for (const tier of tiers) {
    const tierCost = tier.kwh * tier.rate;
    if (remaining < tierCost) {
      totalKwh += remaining / tier.rate;
      return Math.round(totalKwh * 100) / 100;
    }
    totalKwh += tier.kwh;
    remaining -= tierCost;
  }
  return Math.round(totalKwh * 100) / 100;
}
function fmtDate(s) {
  if (!s) return '';
  const d = new Date(s); if (isNaN(d)) return String(s);
  return d.toLocaleDateString(langs === I18N.bn ? 'bn-BD' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}
function fmtDateTime(s) {
  if (!s) return '';
  const d = new Date(s); if (isNaN(d)) return String(s);
  const dateLoc = langs === I18N.bn ? 'bn-BD' : 'en-GB';
  const timeLoc = langs === I18N.bn ? 'bn-BD' : 'en-US';
  /* Recharge-history cells show exactly four lines:
     Wednesday,
     18 November
     2026,
     2:08:27 PM
     Rendered with white-space:pre, so \n is the break and no line re-wraps. */
  const weekday = d.toLocaleDateString(dateLoc, { weekday: 'long' });
  const dayMonth = d.toLocaleDateString(dateLoc, { day: 'numeric', month: 'long' });
  const year = d.toLocaleDateString(dateLoc, { year: 'numeric' });
  const time = d.toLocaleTimeString(timeLoc, { hour: 'numeric', minute: '2-digit', second: '2-digit' }).replace(/\u202f/g, ' ');
  return weekday + ',\n' + dayMonth + '\n' + year + ',\n' + time;
}
function timeAgo(ts) {
  if (!ts) return t('home.updated_never');
  const m = Math.floor((Date.now() - ts) / 60000);
  if (m < 1) return t('time.just');
  if (m < 60) return t('time.min', { m });
  const h = Math.floor(m / 60);
  if (h < 24) return h === 1 ? t('time.hour', { h }) : t('time.hours', { h });
  const d = Math.floor(h / 24);
  if (d < 30) return d === 1 ? t('time.day', { d }) : t('time.days', { d });
  const mo = Math.floor(d / 30);
  return mo === 1 ? t('time.month', { m: mo }) : t('time.months', { m: mo });
}
function toast(msg, isErr = false) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.toggle('err', isErr);
  el.hidden = false;
  clearTimeout(el._tm);
  el._tm = setTimeout(() => { el.hidden = true; }, 3200);
}
function pad(n) { return String(n).padStart(2, '0'); }
function todayStr(offsetDays = 0) {
  const d = new Date(); d.setDate(d.getDate() - offsetDays);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
function monthStr(offsetMonths = 0) {
  const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() - offsetMonths);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}`;
}
function bdDigits(str) {
  const map = { '০': '0', '১': '1', '২': '2', '৩': '3', '৪': '4', '৫': '5', '৬': '6', '৭': '7', '৮': '8', '৯': '9' };
  return String(str).replace(/[০-৯]/g, c => map[c]);
}
function notify(title, body) {
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  try { new Notification(title, { body, icon: 'icons/icon-317.png' }); } catch { /* ignored */ }
}

/* ================= API layer ================= */
function isDemo() {
  return location.search.includes('demo') || localStorage.getItem('prepaidpro.demo') === '1';
}
function mockResponse(path) {
  const now = new Date();
  /* Portal v2 path aliases — same demo payloads as the legacy names. */
  if (path.includes('/accounts/link')) return { code: 200, desc: 'OK', data: { accountId: 'demo', accountNo: '10000001', sourceSystem: 'UNIFIED' } };
  if (path.includes('/summary')) return { code: 200, desc: 'OK', data: { accountNo: '10000001', meterNo: '123456789012', customerName: 'Demo Customer', route: 'R-12', sanctionLoad: '5 kW', tariffSolution: 'D', phaseType: 'Single', status: 'Active' } };
  if (path.includes('/usage/daily')) return mockResponse('getCustomerDailyConsumption');
  if (path.includes('/usage/monthly')) return mockResponse('getCustomerMonthlyConsumption');
  if (path.includes('/transactions')) return mockResponse('getRechargeHistory');
  if (path.includes('/balance')) return mockResponse('getBalance');
  if (path.includes('/accounts')) return { code: 200, desc: 'OK', data: { accounts: [{ accountId: 'demo', accountNo: '10000001', sourceSystem: 'UNIFIED', nickname: null }] } };
  if (path.includes('getCustomerInfo')) return { code: 200, desc: 'OK', data: { accountNo: '10000001', meterNo: '123456789012', customerName: 'Demo Customer', route: 'R-12', sanctionLoad: '5 kW', tariffSolution: 'D', phaseType: 'Single', status: 'Active' } };
  if (path.includes('getBalance')) return { code: 200, desc: 'OK', data: { balance: 480.5, readingTime: new Date(now.getTime() - 3600000).toISOString() } };
  if (path.includes('getCustomerDailyConsumption')) {
    const data = [];
    for (let i = 14; i >= 0; i--) {
      const d = new Date(); d.setDate(d.getDate() - i);
      const unit = Math.round(6 + Math.sin(i * 1.7) * 4 + Math.random() * 3);
      data.push({ consumptionDate: d.toISOString().slice(0, 10), consumedUnit: unit, consumedTaka: Math.round(unit * 6.7) });
    }
    return { code: 200, desc: 'OK', data };
  }
  if (path.includes('getCustomerMonthlyConsumption')) {
    const data = [];
    for (let i = 11; i >= 0; i--) {
      const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() - i);
      const unit = Math.round(150 + Math.sin(i * 0.9) * 45 + Math.random() * 20);
      data.push({ month: `${d.getFullYear()}-${pad(d.getMonth() + 1)}`, consumedUnit: unit, consumedTaka: Math.round(unit * 6.7) });
    }
    return { code: 200, desc: 'OK', data };
  }
  if (path.includes('getRechargeHistory')) {
    const data = [];
    for (let i = 1; i <= 8; i++) {
      const d = new Date(); d.setDate(d.getDate() - i * 24);
      const total = [500, 1000, 500, 2000, 1000, 500, 1000, 500][i - 1];
      data.push({ orderID: 'PP' + (100000 + i), meterNo: '123456789012', rechargeDate: d.toISOString().slice(0, 10), totalAmount: total, energyAmount: Math.round(total / 1.15), VAT: Math.round(total * 0.05), rebate: i % 3 === 0 ? 25 : 0, tokenNo: 'TOK' + (200000 + i), chargeItems: [{ tokenNo: 'TOK' + (200000 + i) }], status: 'Successful' });
    }
    return { code: 200, desc: 'OK', data };
  }
  if (path.includes('min/recharge')) return { code: 200, desc: 'OK', data: 200 };
  return { code: 200, desc: 'OK', data: null };
}
/* Set while the user asks for a hard refresh, so every API call carries a
   cache-busting value and no proxy or portal cache can answer with old data. */
let _forceFresh = 0;
async function apiGet(url, params, timeoutMs = 25000) {
  if (isDemo()) return mockResponse(url);
  const u = new URL(url);
  if (params) for (const k in params) if (params[k] !== undefined && params[k] !== null && params[k] !== '') u.searchParams.set(k, params[k]);
  if (_forceFresh) u.searchParams.set('_t', _forceFresh);

  /* The DESCO portal API rejects every cross-origin browser request (CORS), so
     inside the app the call is routed through the native bridge, which sends
     the saved session cookie directly.  Cookies never leave the device.
     Rejections propagate — no fall-through to fetch, which would only mask
     the real error behind a CORS failure. */
  if (window.NescoBridge && u.origin === DESCO) {
    return await descoNativeCall('GET', u.toString(), null, timeoutMs);
  }

  const ctrl = new AbortController();
  const tm = setTimeout(() => ctrl.abort(), timeoutMs);

  /* Inject DESCO session cookies captured from the official portal login. */
  let finalHeaders = { Accept: 'application/json' };
  try {
    const bridge = window.NescoBridge;
    if (bridge && typeof bridge.getDescoCookies === 'function') {
      const cookies = bridge.getDescoCookies();
      if (cookies) finalHeaders['Cookie'] = cookies;
    }
  } catch (e) { /* ignore bridge errors */ }

  try {
    const res = await fetch(u, { method: 'GET', headers: finalHeaders, signal: ctrl.signal, cache: 'no-store', credentials: 'include' });
    if (!res.ok) throw new Error('http ' + res.status);
    const json = await res.json().catch(() => ({ code: -1, desc: 'bad json', data: null }));
    return json;
  } finally {
    clearTimeout(tm);
  }
}
/* Native bridge reply for descoApiGetAsync/descoApiPostAsync — mirrors the fetch contract. */
window.__descoApiResult = function(cbId, payload) {
  const pending = window.__descoApiPending || {};
  const cb = pending[cbId];
  if (!cb) return;
  let res = null;
  try { res = typeof payload === 'string' ? JSON.parse(payload) : payload; } catch (e) {}
  if (!res || res.ok !== true) {
    const st = res && res.status ? res.status : 0;
    const err = new Error('http ' + st);
    err.status = st; /* callers use this to spot an expired session (401) */
    cb.reject(err);
    return;
  }
  try { cb.resolve(JSON.parse(res.body)); }
  catch (e) { cb.resolve({ code: -1, desc: 'bad json', data: null }); }
};
/* Shared pending-callback plumbing for native DESCO requests. */
function descoNativeCall(method, url, body, timeoutMs) {
  return new Promise((resolve, reject) => {
    const cbId = 'dapi' + Date.now() + Math.random().toString(36).slice(2, 7);
    const pending = (window.__descoApiPending = window.__descoApiPending || {});
    const tm = setTimeout(() => { delete pending[cbId]; reject(new Error('timeout')); }, timeoutMs);
    pending[cbId] = {
      resolve: json => { clearTimeout(tm); delete pending[cbId]; resolve(json); },
      reject: err => { clearTimeout(tm); delete pending[cbId]; reject(err); }
    };
    try {
      const bridge = window.NescoBridge;
      if (method === 'POST') bridge.descoApiPostAsync(url, JSON.stringify(body || {}), cbId);
      else bridge.descoApiGetAsync(url, cbId);
    } catch (e) { clearTimeout(tm); delete pending[cbId]; reject(e); }
  });
}
async function apiPost(url, bodyObj, timeoutMs = 25000) {
  if (isDemo()) return mockResponse(url);
  const u = new URL(url);
  if (window.NescoBridge && u.origin === DESCO) return await descoNativeCall('POST', u.toString(), bodyObj, timeoutMs);
  const ctrl = new AbortController();
  const tm = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(u, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(bodyObj || {}), signal: ctrl.signal, cache: 'no-store', credentials: 'include' });
    if (!res.ok) { const err = new Error('http ' + res.status); err.status = res.status; throw err; }
    return await res.json().catch(() => null);
  } finally { clearTimeout(tm); }
}
/* ================= DESCO prepaid portal v2 =================
   DESCO launched a new prepaid portal: data now comes from
   /api/accounts/{accountId}/… endpoints bound to the LINKED accounts of the
   signed-in portal session (the old /api/{tkdes,unified}/customer/* paths
   are gone).  accountId — not accountNo — selects the meter. */
function descoApiBase() { return `${DESCO}/api`; }
function descoUnwrap(r) {
  /* demo/mock replies still use the legacy {code,data} envelope */
  if (r && typeof r === 'object' && r.code !== undefined && 'data' in r) return r.code === 200 ? r.data : null;
  return r;
}
function descoDailyAdapter(r) {
  let d = descoUnwrap(r);
  /* v2 wraps the rows: {accountId, period, days:[…]} — unwrap like monthly. */
  if (d && !Array.isArray(d) && Array.isArray(d.days)) d = d.days;
  if (!Array.isArray(d)) return null;
  /* v2 reports per-day deltas (dailyConsumedUnit); flag them so normalizeDaily
     does not mistake a monotonically rising series for cumulative readings. */
  return d.map(x => (x && (x.dailyConsumedUnit !== undefined || x.dailyConsumedTaka !== undefined))
    ? { date: x.date, consumedUnit: x.dailyConsumedUnit, consumedTaka: x.dailyConsumedTaka, _delta: true }
    : x);
}
function descoMonthlyAdapter(r) {
  let d = descoUnwrap(r);
  if (d && !Array.isArray(d) && Array.isArray(d.months)) d = d.months;
  return Array.isArray(d) ? d : null;
}
function descoHistoryAdapter(r) {
  const d = descoUnwrap(r);
  if (!Array.isArray(d)) return null;
  return d.map(x => Object.assign({}, x, (x && x.orderId && !x.orderID) ? { orderID: x.orderId } : {}));
}
function descoBalanceAdapter(r) {
  const d = descoUnwrap(r);
  return (d && d.balance !== undefined && d.balance !== null) ? d : null;
}
/* Resolves a DESCO account number to the portal's accountId, linking the
   account to the signed-in portal session when it is not linked yet. */
async function descoResolveAccount(accountNo, meterNo) {
  if (isDemo()) {
    return { accountId: 'demo', accountNo: accountNo || '10000001', sourceSystem: 'UNIFIED', info: descoUnwrap(mockResponse('getCustomerInfo')) };
  }
  const key = String(accountNo || '').replace(/\D/g, '');
  if (!key) throw Object.assign(new Error(t('add.notfound')), { code: 'notfound' });
  const norm = v => String(v || '').replace(/\D/g, '');
  const pick = list => (list || []).find(a => norm(a.accountNo) === key) || null;
  const listAccounts = async () => {
    try {
      const r = descoUnwrap(await apiGet(`${descoApiBase()}/accounts`));
      return (r && Array.isArray(r.accounts)) ? r.accounts : [];
    } catch (e) { if (e && e.status === 401) throw e; return []; }
  };
  let found = pick(await listAccounts());
  if (!found) {
    /* Not linked to this portal session yet — link it (the portal's own
       "Link account" form posts the same body). */
    const linked = await apiPost(`${descoApiBase()}/accounts/link`, { accountNo: key, meterNo: meterNo || undefined }).catch(() => null);
    if (linked && linked.accountId !== undefined && linked.accountId !== null) found = linked;
    if (!found) found = pick(await listAccounts()); /* linking may have raced/failed */
  }
  if (!found || found.accountId === undefined || found.accountId === null) {
    throw Object.assign(new Error(t('add.notfound')), { code: 'notfound' });
  }
  let info = null;
  try { info = descoUnwrap(await apiGet(`${descoApiBase()}/accounts/${found.accountId}/summary`)); } catch (e) { /* optional */ }
  return {
    accountId: found.accountId,
    accountNo: (info && info.accountNo) || found.accountNo || key,
    sourceSystem: found.sourceSystem || 'UNIFIED',
    info: (info && typeof info === 'object') ? info : { accountNo: found.accountNo || key }
  };
}
/* Compatibility wrapper for window.__pp / older call sites. */
async function probeSystemType(accountNo, meterNo) {
  try {
    const r = await descoResolveAccount(accountNo, meterNo);
    return { sys: String(r.sourceSystem || 'unified').toLowerCase(), info: r.info };
  } catch (e) { return null; }
}
function balanceOf(meter) {
  if (state && state.updatingForUpdate) return null;
  if (meter.loading) return null;
  return meter.balance !== null && meter.balance !== undefined ? Number(meter.balance) : null;
}
function lowBalance(meter) { const b = balanceOf(meter); const th = (typeof isSharedView !== 'undefined' && isSharedView && currentView === 'meter') ? 0 : (meter.lowThreshold ?? state.settings.alertThreshold ?? LOW_BALANCE); return b !== null && b < th; }
/* DESCO "Avg. Daily Cost (7 Days)" = plain mean of the last 7 days: sum of the
   cost of the 7 most recent days that have a portal reading, divided by 7.
   Days the portal hasn't published yet (the "No reading" dots) are skipped —
   counting them as ৳0 would drag the average down every time the portal lags. */
function avgDailyCost(normalizedDays) {
  const vals = normalizedDays.filter(d => !d.gap).slice(-7).map(d => Number(d.taka) || 0);
  if (!vals.length) return null;
  const sum = vals.reduce((s, v) => s + v, 0);
  return Math.round(sum / Math.min(7, vals.length));
}
function nescoAvgDailyCost(history) {
  const rows = (history || []).map(r => {
    const d = parseNescoDate(r.rechargeDate);
    if (!d) return null;
    return { t: new Date(d + 'T00:00:00').getTime(), amt: Number(r.rechargeAmount) || 0 };
  }).filter(Boolean).sort((a, b) => a.t - b.t);
  if (rows.length < 2) return null;
  const span = (rows[rows.length - 1].t - rows[0].t) / 86400000;
  if (span <= 0) return null;
  const total = rows.reduce((s, r) => s + r.amt, 0);
  return Math.round(total / Math.max(span, 7));
}

async function refreshMeter(meter, opts = {}) {
  meter.loading = true;
  if (!opts.silent) renderHome();
  const maxTries = opts.tries ?? 3;
  for (let i = 1; i <= maxTries; i++) {
    try {
      await refreshMeterOnce(meter);
      break;
    } catch (e) {
      /* Never blank values we already have — mark them stale instead, so the
         web (which cannot reach the DESCO portal at all) still shows the
         last synced balance from the database. */
      if (meter.balance != null) { meter.stale = true; meter.err = null; }
      else meter.err = t('err.network');
      if (i < maxTries) await new Promise(r => setTimeout(r, 1000 * i));
    }
  }
  meter.updatedAt = Date.now();
  meter.loading = false;
  /* Persist the refreshed values so the web app can load them from the
     database with the same account. */
  if (!opts.silent) { saveMeters(); renderHome(); if (currentView === 'meter' && currentMeterId === meter.id) renderMeterDetail(); }
}

/* Why the DESCO session isn't usable: the portal rejecting the SAVED LOGIN is
   a different (and more actionable) problem than a merely expired session, so
   the card says which one it is. */
function descoSessionErr() {
  try {
    if (window.NescoBridge && typeof window.NescoBridge.getDescoSavedLogin === 'function') {
      if (JSON.parse(window.NescoBridge.getDescoSavedLogin() || '{}').rejected) return t('err.rejected');
    }
  } catch (e) { /* fall through */ }
  return t('err.session');
}

async function refreshMeterOnce(meter) {
  if (meter.provider === 'desco') {
    try {
      /* Portal v2: everything hangs off the linked account's accountId. */
      if (!meter.accountId) {
        const r = await descoResolveAccount(meter.accountNo, meter.meterNo);
        meter.accountId = r.accountId;
        meter.sys = String(r.sourceSystem || meter.sys || 'unified').toLowerCase();
        meter.accountNo = r.accountNo || meter.accountNo;
        if (r.info && r.info.meterNo) meter.meterNo = r.info.meterNo;
        if (r.info) meter.info = r.info;
        saveMeters();
      }
      if (!meter.info) {
        try {
          const s = descoUnwrap(await apiGet(`${descoApiBase()}/accounts/${meter.accountId}/summary`));
          if (s && typeof s === 'object') {
            meter.info = s;
            if (s.accountNo) meter.accountNo = s.accountNo;
            if (s.meterNo) meter.meterNo = s.meterNo;
          }
        } catch (e) { /* customer card stays partial */ }
      }
      let balErr = null;
      const [balR, dailyR] = await Promise.all([
        apiGet(`${descoApiBase()}/accounts/${meter.accountId}/balance`).catch(e => { balErr = e; return null; }),
        apiGet(`${descoApiBase()}/accounts/${meter.accountId}/usage/daily`, { dateFrom: todayStr(29), dateTo: todayStr(0) }).catch(() => null)
      ]);
      const daily = descoDailyAdapter(dailyR);
      if (daily) {
        meter.avgDailyCost = avgDailyCost(normalizeDaily(daily));
        meter.dailyData = daily;
      }
      const bal = descoBalanceAdapter(balR);
      if (bal) {
        meter.balance = Number(bal.balance);
        meter.readingTime = bal.readingTime || bal.receivedAt || meter.readingTime;
        if (bal.meterNo) meter.meterNo = bal.meterNo;
        meter.err = null;
        meter.stale = false;
      } else if (balErr && balErr.status === 401) {
        meter.err = descoSessionErr();
      } else if (balErr) {
        throw balErr; /* network/timeout → retry loop */
      } else {
        meter.err = t('err.server');
      }
    } catch (e) {
      /* The DESCO portal rejects every website with CORS (403), so on the web
         a refresh can never succeed — show the last synced values from the
         database instead of an error. */
      if (!window.NescoBridge) {
        if (meter.balance != null) { meter.stale = true; meter.err = null; }
        else meter.err = t('err.network');
        return;
      }
      if (e && e.status === 401) { meter.err = descoSessionErr(); return; }
      if (e && e.code === 'notfound') { meter.err = t('add.notfound'); return; }
      throw e;
    }
  } else if (meter.provider === 'nesco') {
    const r = await nescoQuery(meter.consumerNo);
    if (!r.ok) throw new Error(r.error || t('nesco.no_data'));
    meter.info = Object.assign({}, meter.info, r.info);
    meter.history = r.history || [];
    meter.monthlyUsage = r.monthlyUsage || [];
    if (!meter._cachedHistoryLen || meter._cachedHistoryLen !== meter.history.length) {
      meter.avgDailyCost = nescoAvgDailyCost(meter.history);
      meter._cachedHistoryLen = meter.history.length;
    }
    const bal = Number(r.info.balance);
    if (!isNaN(bal)) { meter.balance = bal; }
    if (r.info.lastReading) {
      meter.lastReading = r.info.lastReading;
    }
    if (r.info.readingDate) {
      const rd = parseNescoReadingDate(r.info.readingDate);
      if (rd) meter.readingTime = rd;
    }
    if (!meter.readingTime) meter.readingTime = new Date().toISOString();
    meter.consumerNo = r.info.consumerNo || meter.consumerNo;
    meter.err = null;
    meter.stale = false;
  }
}

async function refreshAllMeters(opts = {}) {
  if (!navigator.onLine) {
    state.meters.forEach(m => { m.loading = false; });
    renderHome();
    return;
  }
  /* Hard refresh: every request bypasses cached responses. */
  if (opts.hard) _forceFresh = Date.now();
  state.meters.forEach(m => { m.loading = true; m.err = null; });
  renderHome();
  try {
    await Promise.all(state.meters.map(async (m) => {
      try {
        await refreshMeter(m, { silent: true, tries: opts.tries ?? 2 });
      } catch (e) {
        /* Keep the last synced values when a refresh fails. */
        if (m.balance != null) { m.stale = true; m.err = null; }
        else { m.err = e.message || 'Error'; m.balance = null; }
      } finally {
        m.loading = false;
      }
    }));
  } finally {
    if (opts.hard) _forceFresh = 0;
  }
  /* Persist refreshed balances/info so the web can load them from the
     database with the same account. */
  /* On the very first refresh (state.starting) boot() clears the flag and
     renders the values itself, so skip a render that would briefly show
     "Updating…" gone but balances still "--". */
  saveMeters();
  if (!state.starting) renderHome();
}

/* ================= dialogs ================= */
function openDialog(title, bodyHtml, actions = [], canClose = true) {
  $('#dlg').classList.remove('dlg-update');
  $('#dlgTitle').textContent = title;
  $('#dlgBody').innerHTML = bodyHtml;
  $('#dlgActions').innerHTML = actions.map(a => {
    let extra = '';
    if (a.cls === '' || a.cls === 'primary') extra = 'primary-action';
    else if (a.cls === 'danger') extra = 'danger-action';
    return `<button class="btn ${extra}" data-act="${a.key}">${esc(a.label)}</button>`;
  }).join('');
  $('#dlg').hidden = false;
  $('#dlgActions').onclick = ev => {
    const btn = ev.target.closest('[data-act]'); if (!btn) return;
    const act = actions.find(a => a.key === btn.dataset.act);
    if (act && act.fn) act.fn(btn);
  };
  const dlg = $('#dlg');
  dlg.onclick = e => { if (canClose && e.target === dlg) closeDialog(); };
  let _closeCb = null;
  if (typeof canClose === 'function') _closeCb = canClose;
  dlg.querySelectorAll('.btn').forEach(b => {
    b.ontouchstart = () => b.classList.add('pressed');
    b.ontouchend = () => b.classList.remove('pressed');
    b.ontouchcancel = () => b.classList.remove('pressed');
  });
}
function closeDialog() {
  // Block dismissal while forced update is showing — no way out except the Update button
  if (state.updatingForUpdate) return;
  $('#dlg').hidden = true;
}

/* ================= add meter ================= */
function showAddMeter() {
  openDialog(t('add.title'), `
    <label>${esc(t('add.provider'))}</label>
    <div id="addProvider" style="display:flex;gap:8px;margin-bottom:12px">
      <button type="button" class="btn secondary sm prov-btn" data-prov="desco" style="flex:1">${esc(t('meter.desco'))}</button>
      <button type="button" class="btn secondary sm prov-btn" data-prov="nesco" style="flex:1">${esc(t('meter.nesco'))}</button>
    </div>
    <label>${esc(t('add.number'))}</label>
    <input type="text" id="dlgMeterNo" inputmode="numeric" maxlength="14" placeholder="${esc(t('add.number.placeholder'))}" autocomplete="off">
    <div class="hint" id="addHint">${esc(t('add.number.hint'))}</div>
    <label>${esc(t('add.nickname'))}</label>
    <input type="text" id="dlgNickname" placeholder="${esc(t('add.nickname_hint'))}" maxlength="30" autocomplete="off">
    <label style="margin-top:12px">${esc(t('add.low_optional'))}</label>
    <input type="number" id="dlgAddLow" min="0" max="99999" step="1" inputmode="numeric" placeholder="${esc(String(state.settings.alertThreshold ?? LOW_BALANCE))}">
    <div class="hint">${esc(t('add.low_hint'))}</div>
    <div id="addStatus" style="margin-top:10px;font-size:13.5px;min-height:18px"></div>`,
    [
      { key: 'search', label: t('add.search_desc'), cls: '', fn: () => doAddMeter(prov) }
    ]);
  let prov = 'desco';
  $$('#addProvider .prov-btn').forEach(b => {
    b.onclick = () => {
      prov = b.dataset.prov;
      $$('#addProvider .prov-btn').forEach(x => x.style.outline = x === b ? '3px solid var(--primary)' : '');
      $('#addHint').textContent = prov === 'nesco'
        ? t('add.nesco_hint')
        : t('add.number.hint');
      $('#dlgActions [data-act="search"]').textContent = prov === 'nesco' ? t('add.search_nes') : t('add.search_desc');
    };
  });
  $$('#addProvider .prov-btn')[0].style.outline = '3px solid var(--primary)';
  const no = $('#dlgMeterNo');
  no.addEventListener('keydown', e => { if (e.key === 'Enter') doAddMeter(prov); });
  no.focus();
  if (window.visualViewport) {
    const scrollInput = () => { const el = document.activeElement; if (el && el.tagName === 'INPUT') el.scrollIntoView({ block: 'nearest' }); };
    window.visualViewport.addEventListener('resize', scrollInput);
    window.addEventListener('focusout', () => setTimeout(scrollInput, 100), { once: true });
  }
}

function exportMetersTxt() {
  return state.meters.map(m => {
    const num = m.accountNo || m.meterNo || m.consumerNo || '';
    const prov = m.provider || '';
    const nick = m.nickname || '';
    return nick ? `${nick} ${prov} ${num}` : `${prov} ${num}`;
  }).join('\n');
}
function importMetersFromText(text) {
  const lines = text.split(/\r?\n/).map(l => l.trim()).filter(l => l && !l.startsWith('#'));
  if (!lines.length) { toast('No valid lines found.', true); return; }
  let added = 0, skipped = 0, failed = 0;
  for (const line of lines) {
    const parts = line.split(/\s+/);
    let nickname = '', prov = '', num = '';
    if (parts.length >= 3) {
      prov = parts[parts.length - 2].toLowerCase();
      num = parts[parts.length - 1].replace(/[\s\-]/g, '');
      if (prov !== 'desco' && prov !== 'nesco') {
        prov = parts[0].toLowerCase();
        num = parts[1].replace(/[\s\-]/g, '');
        nickname = parts.slice(2).join(' ');
      } else {
        nickname = parts.slice(0, parts.length - 2).join(' ');
      }
    } else if (parts.length === 2) {
      prov = parts[0].toLowerCase();
      num = parts[1].replace(/[\s\-]/g, '');
      nickname = '';
    } else { failed++; continue; }
    if (prov !== 'desco' && prov !== 'nesco') { failed++; continue; }
    if (state.meters.some(m => m.consumerNo === num || m.accountNo === num || m.meterNo === num)) { skipped++; continue; }
    if (prov === 'nesco' && !/^\d{8,11}$/.test(num)) { failed++; continue; }
    if (prov === 'desco' && !/^\d{8,12}$/.test(num)) { failed++; continue; }
    const isAccount = num.length === 8;
    state.meters.push({
      id: 'm' + Date.now() + added,
      provider: prov,
      consumerNo: prov === 'nesco' ? num : undefined,
      accountNo: prov === 'desco' && isAccount ? num : undefined,
      meterNo: prov === 'desco' && !isAccount ? num : undefined,
      nickname,
      balance: null, readingTime: null, updatedAt: null, err: null, loading: true
    });
    added++;
  }
  saveMeters(); renderHome();
  toast(`Added: ${added}, Skipped: ${skipped}, Failed: ${failed}. Updating…`);
  refreshAllMeters().then(() => renderHome());
}
function showImportExport() {
  const txt = exportMetersTxt();
  openDialog('Import / Export', `
    <textarea id="ieText" placeholder="Home desco 12345678&#10;Office nesco 87654321&#10;desco 11223344" style="width:100%;min-height:120px;font-family:monospace;font-size:13px;padding:10px;border-radius:8px;border:1px solid var(--border);background:var(--surface);color:var(--text);resize:vertical">${esc(txt)}</textarea>
    <div class="hint" style="margin:6px 0 0">Format: &lt;name&gt; desco/nesco &lt;number&gt; (one per line)</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px">
      <button class="btn secondary sm" onclick="ieExport()" style="white-space:nowrap">Export to file</button>
      <button class="btn secondary sm" onclick="ieImport()" style="white-space:nowrap">Import from file</button>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-top:8px">
      <button class="btn secondary sm" onclick="ieCopy()" style="white-space:nowrap">Copy</button>
      <button class="btn secondary sm" onclick="iePaste()" style="white-space:nowrap">Paste</button>
      <button class="btn secondary sm" onclick="ieSave()" style="white-space:nowrap">Save</button>
    </div>`, []);
  $('#dlgTitle').style.textAlign = 'center';
}
window.ieCopy = () => {
  const text = $('#ieText').value;
  if (window.NescoBridge && NescoBridge.clipboardWrite) {
    NescoBridge.clipboardWrite(text);
    toast('Copied');
  } else {
    navigator.clipboard.writeText(text).then(() => toast('Copied')).catch(() => toast('Copy failed', true));
  }
};
window.iePaste = async () => {
  if (window.NescoBridge && NescoBridge.clipboardRead) {
    const text = NescoBridge.clipboardRead();
    if (text) { $('#ieText').value = text; toast('Pasted'); }
    else toast('Clipboard is empty', true);
  } else {
    try {
      const text = await navigator.clipboard.readText();
      $('#ieText').value = text;
      toast('Pasted');
    } catch (e) {
      toast('Paste failed – check clipboard permission', true);
    }
  }
};
window.ieSave = () => {
  const text = $('#ieText').value.trim();
  if (!text) { toast('Nothing to save', true); return; }
  const current = exportMetersTxt().trim();
  if (text === current) { toast('No changes'); closeDialog(); return; }
  state.meters = [];
  saveMeters();
  importMetersFromText(text);
  closeDialog();
  if (currentView !== 'home') { currentView = 'home'; currentMeterId = null; $('#view-home').style.display=''; $('#view-settings').style.display='none'; }
  renderHome();
  toast('Meters imported');
};
window.ieExport = async () => {
  const text = $('#ieText').value;
  try {
    if (window.NescoBridge && NescoBridge.saveFileWithPicker) {
      NescoBridge.saveFileWithPicker(text, 'meters.txt');
      return;
    }
    const blob = new Blob([text], { type: 'text/plain' });
    const file = new File([blob], 'meters.txt', { type: 'text/plain' });
    if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file], title: 'Export meters' });
      toast('File exported');
    } else if (window.showSaveFilePicker) {
      const handle = await window.showSaveFilePicker({
        suggestedName: 'meters.txt',
        types: [{ description: 'Text file', accept: { 'text/plain': ['.txt'] } }]
      });
      const writable = await handle.createWritable();
      await writable.write(text);
      await writable.close();
      toast('File exported');
    } else {
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = 'meters.txt';
      document.body.appendChild(a); a.click();
      setTimeout(() => { document.body.removeChild(a); URL.revokeObjectURL(url); }, 1000);
      toast('File exported');
    }
  } catch (e) {
    if (e.name !== 'AbortError') toast('Export failed', true);
  }
};
window.ieImport = () => {
  if (window.NescoBridge && NescoBridge.loadFileWithPicker) {
    window._onFileLoaded = (content) => {
      $('#ieText').value = content.replace(/\\n/g, '\n');
      delete window._onFileLoaded;
    };
    NescoBridge.loadFileWithPicker();
  } else {
    const inp = document.createElement('input');
    inp.type = 'file'; inp.accept = '.txt,text/plain';
    inp.onchange = async () => { const f = inp.files[0]; if (f) { const t = await f.text(); $('#ieText').value = t; } };
    inp.click();
  }
};

async function doAddMeter(prov) {
  if (!prov || prov.tagName) {
    const sel = $('#addProvider .prov-btn[style*="3px solid var(--primary)"]') ||
      $$('#addProvider .prov-btn').find(b => getComputedStyle(b).outlineStyle === 'solid');
    prov = sel ? sel.dataset.prov : 'desco';
  }
  const raw = bdDigits($('#dlgMeterNo').value.trim().replace(/[\s\-]/g, ''));
  const nickname = ($('#dlgNickname')?.value || '').trim();
  const lowRaw = ($('#dlgAddLow')?.value || '').trim();
  const lowVal = lowRaw === '' ? null : Number(lowRaw);
  const status = $('#addStatus');
  const btn = $('#dlgActions [data-act="search"]');
  if (!raw) { status.textContent = t('add.number.hint'); return; }
  if (prov === 'nesco') {
    if (!/^\d{8,11}$/.test(raw)) { status.textContent = 'NESCO consumer number is 8 to 11 digits.'; return; }
  } else if (!/^\d{8,12}$/.test(raw)) { status.textContent = t('add.number.hint'); return; }
  if (state.meters.length >= MAX_METERS) { toast(t('home.max')); return; }
  if (state.meters.some(m => m.provider === prov && (m.consumerNo === raw || m.accountNo === raw || m.meterNo === raw))) {
    toast(t('add.exists')); return;
  }
  btn.disabled = true; btn.style.opacity = .6;
  status.textContent = t('add.checking');
  try {
    let meter;
    if (prov === 'nesco') {
      const r = await nescoQuery(raw);
      if (!r.ok) throw new Error(r.error || t('nesco.no_data'));
      if (!r.info || (!r.info.name && !r.info.consumerNo && !r.info.meterNo && (!r.history || r.history.length === 0))) {
        throw new Error('Not found in the NESCO database. Check the number and try again.');
      }
      meter = {
        id: 'm' + Date.now(), provider: 'nesco',
        consumerNo: raw, nickname: nickname || '',
        info: r.info, history: r.history || [], balance: null, readingTime: new Date().toISOString(),
        updatedAt: null, err: null, loading: true
      };
    } else {
      /* DESCO portal v2 links by ACCOUNT number; a bare meter number can no
         longer be looked up on its own. */
      if (!/^\d{6,10}$/.test(raw)) { status.textContent = t('add.notfound'); return; }
      let r;
      try { r = await descoResolveAccount(raw); }
      catch (e) {
        status.textContent = (e && e.code === 'notfound') ? t('add.notfound')
          : (t('add.error') + (e && e.message ? ' (' + e.message + ')' : ''));
        return;
      }
      meter = {
        id: 'm' + Date.now(), provider: 'desco', sys: String(r.sourceSystem || 'unified').toLowerCase(),
        accountId: r.accountId,
        accountNo: r.accountNo, meterNo: (r.info && r.info.meterNo) || '',
        nickname: nickname || '',
        info: r.info, balance: null, readingTime: null, updatedAt: null, err: null, loading: true
      };
    }
    if (lowVal !== null && !isNaN(lowVal)) meter.lowThreshold = lowVal;
    state.meters.push(meter); saveMeters();
    closeDialog(); renderHome();
    await refreshMeter(meter, { silent: true });
    if (currentView === 'home') renderHome();
    toast(t('add.found'));
  } catch (e) {
    status.textContent = e.message && e.message.includes('node server.js') ? t('nesco.needs_server') : (prov === 'nesco' ? (e.message || t('nesco.no_data')) : (t('add.error') + (e.message ? ' (' + e.message + ')' : '')));
  } finally {
    btn.disabled = false; btn.style.opacity = 1;
  }
}

let __nescoCbSeq = 0;
const __nescoCbs = {};
window.__nescoResult = function(id, json) {
  const cb = __nescoCbs[id];
  if (cb) { delete __nescoCbs[id]; cb(json); }
};
async function nescoQuery(custNo) {
  if (isDemo()) {
    return {
      ok: true,
      info: {
        name: 'Demo NESCO Customer', address: 'Rajshahi', mobile: '+880 17********',
        office: 'Rajshahi S&D1', consumerNo: custNo, meterNo: '20410021308',
        sanctionedLoad: '3', tariff: 'LT-A', meterType: 'Single-Phase Meter',
        meterStatus: 'Install With Active', installDate: '21/08/2024 17:53:30',
        minimumRecharge: '235.2', balance: '412.6'
      },
      history: [
        { orderId: '1242636780101181440', rechargeDate: '30-JUL-2026 8:41 AM', rechargeAmount: 500, energyUnit: 50.96, vat: 23.81, method: 'BKASH' },
        { orderId: '1242636780101181441', rechargeDate: '28-JUN-2026 9:12 AM', rechargeAmount: 1000, energyUnit: 102.4, vat: 47.62, method: 'NAGAD' },
        { orderId: '1242636780101181442', rechargeDate: '25-MAY-2026 7:05 PM', rechargeAmount: 300, energyUnit: 30.1, vat: 14.29, method: 'ROCKET' }
      ]
    };
  }
  if (window.NescoBridge && typeof window.NescoBridge.nescoLookupAsync === 'function') {
    return new Promise((resolve) => {
      const id = 'n' + (++__nescoCbSeq);
      __nescoCbs[id] = (json) => {
        try { resolve(JSON.parse(json)); }
        catch (e) { resolve({ ok: false, error: 'parse error' }); }
      };
      try {
        window.NescoBridge.nescoLookupAsync(custNo, id);
      } catch (e) {
        delete __nescoCbs[id];
        resolve({ ok: false, error: e.message });
        return;
      }
      setTimeout(() => {
        if (__nescoCbs[id]) { delete __nescoCbs[id]; resolve({ ok: false, error: 'timeout' }); }
      }, 60000);
    });
  }
  if (window.NescoBridge && typeof window.NescoBridge.nescoLookupSync === 'function') {
    try {
      var r = JSON.parse(window.NescoBridge.nescoLookupSync(custNo));
      return r;
    } catch(e) { return { ok: false, error: e.message }; }
  }
  const base = await findNescoBase();
  if (!base) return { ok: false, error: 'run node server.js' };
  try {
    const buster = _forceFresh ? `&_t=${_forceFresh}` : '';
    const res = await fetch(`${base}?cust=${encodeURIComponent(custNo)}${buster}`, { cache: 'no-store' });
    return await res.json();
  } catch { return { ok: false, error: 'run node server.js' }; }
}

/* Find a working NESCO proxy endpoint: same-origin /nesco first, then the
   bundled local server on 127.0.0.1/localhost:3000. The winner is cached. */
var nescoBase = null;
var nescoBaseChecked = false;
async function findNescoBase() {
  if (nescoBaseChecked) return nescoBase;
  nescoBaseChecked = true;
  const custom = new URLSearchParams(location.search).get('proxy');
  const candidates = [];
  if (custom) candidates.push(custom.replace(/\/+$/, '') + '/nesco');
  try { candidates.push(new URL('/nesco', location.href).toString().replace(/\/+$/, '/nesco')); } catch { candidates.push('/nesco'); }
  if (location.protocol === 'file:') {
    candidates.push('http://127.0.0.1:3000/nesco', 'http://localhost:3000/nesco');
  } else {
    const host = location.hostname;
    candidates.push('https://prepaidmetermanager.up.railway.app/nesco');
    if (host !== '127.0.0.1' && host !== 'localhost') {
      candidates.push(`http://${host}:3000/nesco`);
    }
    candidates.push(`http://127.0.0.1:3000/nesco`, `http://localhost:3000/nesco`);
  }
  for (const c of [...new Set(candidates)]) {
    try {
      const r = await fetch(c + '?probe=1', { method: 'GET' });
      if (r.ok) { nescoBase = c.replace(/\/+$/, ''); return nescoBase; }
    } catch { /* try next */ }
  }
  return null;
}

/* ================= meter detail ================= */
function scrollToTop() {
  try {
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    const v = document.getElementById('view-home');
    if (v) v.scrollTop = 0;
  } catch (e) { /* ignore */ }
}
/* Hides the app header and marks the shell so the CSS can tighten the top
   spacing of pages that bring their own title bar. */
function setHeaderHidden(hidden) {
  const tb = document.querySelector('.topbar');
  if (tb) tb.style.display = hidden ? 'none' : '';
  const app = document.getElementById('app');
  if (app) app.classList.toggle('no-topbar', !!hidden);
}
function openMeter(id) {
  currentMeterId = id;
  currentView = 'meter';
  /* The detail page has its own title bar — drop the app header. */
  setHeaderHidden(true);
  homeScrollY = window.scrollY || document.documentElement.scrollTop || 0;
  history.pushState({ view: 'meter', id }, '', '');
  scrollToTop();
  renderMeterDetail();
  requestAnimationFrame(scrollToTop);
  setTimeout(scrollToTop, 100);
}
function currentMeter() { return state.meters.find(m => m.id === currentMeterId) || (typeof previewMeter !== 'undefined' && previewMeter && previewMeter.id === currentMeterId ? previewMeter : null); }
var previewMeter = null;
var isSharedView = false;
/* Direct-link preview pages are chrome-free: no topbar, forced light theme, threshold 0. */
function applyViewChrome() {
  const shared = isSharedView && currentView === 'meter';
  /* Detail and Settings pages carry their own title bar. */
  setHeaderHidden(shared || currentView === 'meter' || currentView === 'settings');
  if (shared) {
    document.documentElement.dataset.theme = 'light';
    try { document.querySelector('meta[name="theme-color"]').content = '#f2f4f8'; } catch (e) {}
    if (window.NescoBridge && NescoBridge.setStatusBarColor) { try { NescoBridge.setStatusBarColor('#f2f4f8'); } catch (e) {} }
  } else {
    try { applyTheme(); } catch (e) {}
  }
}
/* Login-free transient preview of a shared meter: loads live data, saves nothing. */
async function openSharedPreview(prov, num) {
  const isAcct = prov === 'desco' && num.length === 8;
  const meter = {
    id: 'mx' + Date.now(), provider: prov,
    consumerNo: prov === 'nesco' ? num : undefined,
    accountNo: isAcct ? num : undefined, meterNo: (prov === 'desco' && !isAcct) ? num : undefined,
    nickname: '', info: null, history: [], balance: null, readingTime: null,
    updatedAt: null, err: null, loading: true
  };
  previewMeter = meter;
  showApp();
  try { applyLang(); } catch (e) {}
  openMeter(meter.id);
  isSharedView = true;
  applyViewChrome();
  try {
    const base = location.pathname.replace(/\/$/, '').replace(/\/(desco|nesco)\/[^/]+$/i, '');
    history.replaceState({ view: 'meter', id: meter.id }, '', base + '/' + prov + '/' + num);
  } catch (e) {}
  renderMeterDetail();
  try { await refreshMeter(meter, { silent: true }); } catch (e) {}
  if (currentMeterId === meter.id) renderMeterDetail();
  return true;
}
/* Open a shared direct link (/desco/<no> or /nesco/<no>): the meter is added
   to the account (after login) and opened. Returns true if handled. */
async function openSharedMeter() {
  let r = null;
  try { r = sessionStorage.getItem('mm_deeplink'); sessionStorage.removeItem('mm_deeplink'); } catch (e) {}
  if (!r) return false;
  const pm = String(r).replace(/^\/+|\/+$/g, '').match(/^(desco|nesco)\/([0-9\u09E6-\u09EF]+)$/i);
  if (!pm) return false;
  const prov = pm[1].toLowerCase();
  const num = bdDigits(pm[2]).replace(/\D/g, '');
  if (prov === 'nesco' && !/^\d{8,11}$/.test(num)) { toast('Invalid NESCO number'); return false; }
  if (prov === 'desco' && !/^\d{8,12}$/.test(num)) { toast(t('add.number.hint')); return false; }
  if (!currentUser) return openSharedPreview(prov, num);
  let meter = state.meters.find(x => x.provider === prov && (x.consumerNo === num || x.accountNo === num || x.meterNo === num));
  if (!meter) {
    try {
      if (prov === 'nesco') {
        const res = await nescoQuery(num);
        if (!res.ok) throw new Error(res.error || t('nesco.no_data'));
        if (!res.info || (!res.info.name && !res.info.consumerNo && !res.info.meterNo && (!res.history || res.history.length === 0))) throw new Error('Not found');
        meter = {
          id: 'm' + Date.now(), provider: 'nesco',
          consumerNo: num, nickname: '',
          info: res.info, history: res.history || [], balance: null, readingTime: new Date().toISOString(),
          updatedAt: null, err: null, loading: true
        };
      } else {
        /* DESCO portal v2 links by ACCOUNT number; a bare meter number can no
           longer be looked up on its own. */
        if (!/^\d{6,12}$/.test(num)) throw new Error(t('add.notfound'));
        const r = await descoResolveAccount(num);
        meter = {
          id: 'm' + Date.now(), provider: 'desco', sys: String(r.sourceSystem || 'unified').toLowerCase(),
          accountId: r.accountId,
          accountNo: r.accountNo, meterNo: (r.info && r.info.meterNo) || '',
          nickname: '',
          info: r.info, balance: null, readingTime: null, updatedAt: null, err: null, loading: true
        };
      }
      state.meters.push(meter); saveMeters();
      toast(t('add.found'));
    } catch (e) {
      toast(e.message && e.message.includes('node server.js') ? t('nesco.needs_server') : (e.message || t('add.error')));
      return false;
    }
  }
  openMeter(meter.id);
  try {
    const base = location.pathname.replace(/\/$/, '').replace(/\/(desco|nesco)\/[^/]+$/i, '');
    history.replaceState({ view: 'meter', id: meter.id }, '', base + '/' + prov + '/' + num);
  } catch (e) {}
  renderMeterDetail();
  try { await refreshMeter(meter, { silent: true }); } catch (e) {}
  if (currentMeterId === meter.id) renderMeterDetail();
  return true;
}
window._copyMeterLink = function() {
  const m = currentMeter();
  if (!m) return;
  const num = m.provider === 'nesco' ? (m.consumerNo || '') : (m.accountNo || m.meterNo || '');
  if (!num) return;
  let path = location.pathname.replace(/\/$/, '').replace(/\/(desco|nesco)\/[^/]+$/i, '');
  let base = (location.origin && location.origin !== 'null') ? (location.origin + path) : 'https://mhasanbogura.github.io/metermanager';
  base = base.replace(/\/$/, '');
  const url = base + '/' + m.provider + '/' + num;
  if (window.NescoBridge && window.NescoBridge.shareText) {
    try { window.NescoBridge.shareText('Meter Manager', url); } catch (e) {}
  } else {
    navigator.clipboard.writeText(url).then(() => toast(t('settings.link_copied') || 'Link copied!')).catch(() => {});
  }
};
async function renderMeterDetail() {
  const m = currentMeter();
  const c = $('#homeContent');
  if (!m) { showView('home'); return; }
  c.innerHTML = `
    <div class="page-head">
      <h2 style="flex:1">${esc(m.nickname || m.info?.customerName || m.info?.name || m.accountNo || m.meterNo || m.consumerNo)}</h2>
      <button class="icon-btn" style="width:34px;height:34px" onclick="window.ppRemove('${m.id}')" title="${esc(t('btn.remove'))}"><svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg></button>
      <button class="icon-btn" style="width:34px;height:34px" onclick="window.ppEditMeter('${m.id}')" title="${esc(t('btn.edit'))}"><svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 000-1.41l-2.34-2.34a1 1 0 00-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg></button>
    </div>
    <div class="balance-hero">
      <div class="bh-label"><span>${esc(t('detail.balance'))}</span><span><b style="font-size:11px;letter-spacing:.6px;text-transform:uppercase;color:var(--primary-2)">${m.provider === 'nesco' ? 'NESCO' : 'DESCO'}</b> · ${esc(m.info?.accountNo || m.accountNo || m.consumerNo || '')}</span></div>
      <div class="bh-amount${m.balance != null ? (lowBalance(m) ? ' low' : ' ok') : ''}">${m.balance === null ? '––' : fmtBdt(m.balance)}${lowBalance(m) ? ' <span style="font-size:13px;font-weight:700;color:var(--bal-low)">' + esc(t('home.low')) + '</span>' : ''}</div>
      <div class="bh-meta">
        <span>${esc(t('detail.meter'))}: ${esc(m.info?.meterNo || m.meterNo || m.consumerNo || '–')}</span>
        ${m.avgDailyCost != null ? `<span class="bh-avg">${esc(t('home.avg_day', { v: fmtBdt(m.avgDailyCost) }))}</span>` : ''}
        ${m.provider === 'nesco' && m.lastReading ? `<span>${esc(t('detail.reading_value', { v: m.lastReading }))}</span>` : ''}
        <span>${esc(t('detail.balance_updated', { t: timeAgo(m.readingTime ? new Date(m.readingTime).getTime() : m.updatedAt) }))}</span>
      </div>
      ${m.loading ? '<div style="opacity:.9;font-size:12.5px">' + esc(t('home.refreshing')) + '</div>' : (m.err ? `<div class="bh-error" style="font-size:12.5px">${esc(m.err)}${window.NescoBridge ? '' : ' <a href="' + t('settings.android_app_url') + '" style="color:var(--primary-2);text-decoration:underline;font-weight:600">' + esc(t('settings.get_app')) + '</a> to continue.'}</div>` : (m.stale ? `<div class="bh-stale" style="font-size:12.5px">${esc(t('detail.stale'))}</div>` : ''))}
    </div>
    ${m.provider === 'desco' ? renderInfoCard(m) : ''}
    ${m.provider === 'desco' ? '<div id="totalUseWrap"></div>' : ''}
    ${m.provider === 'nesco' ? renderNescoInfoCard(m) : ''}
    ${m.provider === 'nesco' ? renderNescoTotalUse(m) : ''}
    ${m.provider === 'desco' ? '<div id="consumptionWrap"></div>' : ''}
    ${m.provider === 'nesco' ? '<div id="nescoConsumptionWrap"></div>' : ''}
    ${m.provider === 'desco' ? '<div id="historyWrap"></div>' : ''}
    ${m.provider === 'nesco' ? renderNescoHistory(m) : ''}
  `;
  if (m.provider === 'desco') loadDetailData(m);
  else if (m.provider === 'nesco') loadNescoUsageData(m);
}
function renderNescoInfoCard(m) {
  const i = m.info || {};
  return `<section class="card">
    <h3>${esc(t('detail.customer'))}</h3>
    <table class="list"><tbody>
      ${kv(t('detail.name'), i.name)}${kv(t('detail.father'), i.fatherOrHusband)}${kv(t('detail.address'), i.address)}
      ${kv(t('detail.mobile'), i.mobile)}${kv(t('detail.office'), i.office)}${kv(t('detail.account'), i.consumerNo)}
      ${kv(t('detail.meter'), i.meterNo)}${kv(t('detail.load'), i.sanctionedLoad)}${kv(t('detail.tariff'), i.tariff)}
      ${kv(t('detail.meter_type'), i.meterType)}${kv(t('detail.status'), i.meterStatus)}
      ${kv(t('detail.install_date'), i.installDate)}${kv(t('detail.min_recharge'), i.minimumRecharge)}
      ${i.lastReading ? kv(t('detail.last_reading'), i.lastReading) : ''}
    </tbody></table>
  </section>`;
}

/* ---------- recharge history rows with monthly totals ----------
   History rows are grouped by calendar month and each month opens with a
   total row (except the running month). Totals sum every listed row. */
function histMonthKey(s) {
  const d = new Date(s);
  return isNaN(d) ? String(s || '') : d.getFullYear() + '-' + pad(d.getMonth() + 1);
}
function histMonthLabel(s) {
  const d = new Date(s);
  if (isNaN(d)) return String(s || '');
  const loc = langs === I18N.bn ? 'bn-BD' : 'en-GB';
  return d.toLocaleDateString(loc, { month: 'long', year: 'numeric' });
}
function histVisible(list, max) {
  const rows = list.slice(0, max);
  if (rows.length === max && list.length > max) {
    const key = histMonthKey(rows[rows.length - 1].rechargeDate);
    for (let i = max; i < list.length && histMonthKey(list[i].rechargeDate) === key; i++) rows.push(list[i]);
  }
  return rows;
}
function renderHistRows(items) {
  /* Each month's total row is emitted BEFORE that month's recharges — the
     month opens with its total, then the entries. The running (current) month
     is still in progress, so it gets no total row. */
  const groups = [];
  items.forEach(it => {
    const key = histMonthKey(it.date);
    const last = groups[groups.length - 1];
    if (last && last.key === key) last.items.push(it);
    else groups.push({ key, items: [it] });
  });
  const now = new Date();
  const runningKey = now.getFullYear() + '-' + pad(now.getMonth() + 1);
  return groups.map(g => {
    const sum = { total: 0, ea: 0, units: 0, rent: 0, dem: 0, vat: 0, reb: 0 };
    g.items.forEach(it => {
      for (const k in sum) sum[k] += Number(it.nums[k]) || 0;
    });
    const totalRow = g.key === runningKey ? '' : `<tr class="hist-month-total"><td colspan="2">${esc(histMonthLabel(g.items[0].date))} ${esc(t('detail.total'))}</td>`
      + `<td>${fmtBdt(sum.total)}</td><td>${fmtBdt(sum.ea)}</td><td>${fmtUnits(sum.units)}</td>`
      + `<td>${fmtBdt(sum.rent)}</td><td>${fmtBdt(sum.dem)}</td><td>${fmtBdt(sum.vat)}</td><td>${fmtBdt(sum.reb)}</td><td>–</td></tr>`;
    return totalRow + g.items.map(it => '<tr>' + it.cells.join('') + '</tr>').join('');
  }).join('');
}
function renderNescoHistory(m) {
  const rows = histVisible(m.history || [], 60);
  const items = rows.map(r => {
    const total = Number(r.rechargeAmount) || 0;
    const ea = Number(r.electricityAmount) || 0;
    const units = Number(r.energyUnit) || 0;
    const rent = Number(r.meterRent) || 0;
    const dem = Number(r.demandCharge) || 0;
    const vat = Number(r.vat) || 0;
    const reb = Number(r.subsidy) || 0;
    const st = r.rechargeStatus || '';
    const stLow = st.toLowerCase();
    const stColor = stLow.includes('success') ? 'var(--success)' : (stLow.includes('fail') ? '#ff6b6b' : 'inherit');
    return {
      date: r.rechargeDate,
      nums: { total, ea, units, rent, dem, vat, reb },
      cells: [
        `<td style="white-space:pre">${esc(fmtDateTime(r.rechargeDate))}</td>`,
        `<td style="white-space:normal;word-break:break-all;max-width:140px">${fmtToken(r.tokenNo || r.orderId || '')}</td>`,
        `<td style="font-weight:600">${fmtBdt(total)}</td>`,
        `<td>${fmtBdt(ea)}</td>`,
        `<td>${fmtUnits(units)}</td>`,
        `<td>${fmtBdt(rent)}</td>`,
        `<td>${fmtBdt(dem)}</td>`,
        `<td>${fmtBdt(vat)}</td>`,
        `<td>${fmtBdt(reb)}</td>`,
        `<td style="color:${stColor};font-weight:600">${esc(st || '–')}</td>`
      ]
    };
  });
  return `<section class="card">
    <h3>${esc(t('detail.recharge_history'))}</h3>
    ${rows.length
      ? `<div class="tbl-scroll"><table class="list hist"><thead><tr><th>${esc(t('detail.date'))}</th><th>${esc(t('detail.token'))}</th><th>${esc(t('detail.total'))}</th><th>${esc(t('detail.energy_amount'))}</th><th>${esc(t('detail.energy_kwh'))}</th><th>${esc(t('detail.meter_rent'))}</th><th>${esc(t('detail.demand_charge'))}</th><th>${esc(t('detail.vat'))}</th><th>${esc(t('detail.rebate'))}</th><th>${esc(t('detail.status'))}</th></tr></thead><tbody>
        ${renderHistRows(items)}
      </tbody></table></div>`
      : `<p class="muted">${esc(t('detail.recharge_empty'))}</p>`}
  </section>`;
}
const NESCO_MONTHS = { 'JAN':'01','FEB':'02','MAR':'03','APR':'04','MAY':'05','JUN':'06','JUL':'07','AUG':'08','SEP':'09','OCT':'10','NOV':'11','DEC':'12' };
const NESCO_SLABS = [
  { upTo: 75, rate: 6.18 },
  { upTo: 200, rate: 8.50 },
  { upTo: 300, rate: 9.10 },
  { upTo: 400, rate: 9.62 },
  { upTo: 600, rate: 15.01 },
  { upTo: Infinity, rate: 17.35 }
];
function nescoTakaToUnits(taka) {
  let remaining = Math.max(0, taka);
  let units = 0;
  let prev = 0;
  for (const s of NESCO_SLABS) {
    const slabUnits = s.upTo - prev;
    const slabCost = slabUnits * s.rate;
    if (remaining <= slabCost) { units += remaining / s.rate; return Math.round(units * 100) / 100; }
    units += slabUnits;
    remaining -= slabCost;
    prev = s.upTo;
  }
  return Math.round(units * 100) / 100;
}
function nescoUnitsToTaka(units) {
  let remaining = Math.max(0, units);
  let taka = 0;
  let prev = 0;
  for (const s of NESCO_SLABS) {
    const slabUnits = s.upTo - prev;
    if (remaining <= slabUnits) { taka += remaining * s.rate; return Math.round(taka * 100) / 100; }
    taka += slabUnits * s.rate;
    remaining -= slabUnits;
    prev = s.upTo;
  }
  return Math.round(taka * 100) / 100;
}
function parseNescoDate(s) {
  const str = String(s || '').trim();
  if (!str) return null;
  const FULL_MONTHS = { 'january':'01','february':'02','march':'03','april':'04','may':'05','june':'06','july':'07','august':'08','september':'09','october':'10','november':'11','december':'12' };
  let m = /^(\d{1,2})-([A-Z]{3})-(\d{4})/i.exec(str);
  if (m && NESCO_MONTHS[m[2].toUpperCase()]) return `${m[3]}-${NESCO_MONTHS[m[2].toUpperCase()]}-${m[1].padStart(2, '0')}`;
  m = /^(\d{1,2})-([A-Za-z]+)-(\d{4})/i.exec(str);
  if (m && FULL_MONTHS[m[2].toLowerCase()]) return `${m[3]}-${FULL_MONTHS[m[2].toLowerCase()]}-${m[1].padStart(2, '0')}`;
  m = /^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})/i.exec(str);
  if (m && FULL_MONTHS[m[2].toLowerCase()]) return `${m[3]}-${FULL_MONTHS[m[2].toLowerCase()]}-${m[1].padStart(2, '0')}`;
  m = /^(\d{4})-([A-Za-z]+)-(\d{1,2})/i.exec(str);
  if (m && FULL_MONTHS[m[2].toLowerCase()]) return `${m[1]}-${FULL_MONTHS[m[2].toLowerCase()]}-${m[3].padStart(2, '0')}`;
  m = /^(\d{4})-(\d{2})-(\d{2})/.exec(str);
  if (m) return `${m[1]}-${m[2]}-${m[3]}`;
  m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})/.exec(str);
  if (m) return `${m[3]}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`;
  m = /^(\d{1,2})-(\d{1,2})-(\d{4})/.exec(str);
  if (m) return `${m[3]}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`;
  m = /^(\d{4})\/(\d{1,2})\/(\d{1,2})/.exec(str);
  if (m) return `${m[1]}-${m[2].padStart(2, '0')}-${m[3].padStart(2, '0')}`;
  m = /^(\d{1,2})\.(\d{1,2})\.(\d{4})/.exec(str);
  if (m) return `${m[3]}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`;
  m = /^(\d{4})\.(\d{1,2})\.(\d{1,2})/.exec(str);
  if (m) return `${m[1]}-${m[2].padStart(2, '0')}-${m[3].padStart(2, '0')}`;
  return null;
}
function parseNescoReadingDate(s) {
  if (!s) return null;
  const FULL_MONTHS = { 'january':'01','february':'02','march':'03','april':'04','may':'05','june':'06','july':'07','august':'08','september':'09','october':'10','november':'11','december':'12' };
  const m1 = /^(\d{1,2})-([A-Z]{3})-(\d{4})/.exec(s);
  if (m1 && NESCO_MONTHS[m1[2]]) return `${m1[3]}-${NESCO_MONTHS[m1[2]]}-${m1[1].padStart(2,'0')}T00:00:00+06:00`;
  const m2 = /^(\d{1,2})\s+(\w+)\s+(\d{4})/.exec(s);
  if (m2 && FULL_MONTHS[m2[2].toLowerCase()]) return `${m2[3]}-${FULL_MONTHS[m2[2].toLowerCase()]}-${m2[1].padStart(2,'0')}T00:00:00+06:00`;
  const m3 = /^(\d{1,2})\/(\d{1,2})\/(\d{4})/.exec(s);
  if (m3) return `${m3[3]}-${m3[2].padStart(2,'0')}-${m3[1].padStart(2,'0')}T00:00:00+06:00`;
  return null;
}
function renderNescoTotalUse(m) {
  const hist = m.history || [];
  if (!hist.length) return '';
  const safeNum = v => { const n = parseFloat(String(v || 0).replace(/,/g, '')); return isNaN(n) ? 0 : n; };
  const now = new Date();

  const mu = m.monthlyUsage || [];
  const byMonth = {};
  for (const row of mu) {
    if (row.key && row.nums && row.nums.length >= 5) {
      byMonth[row.key] = { taka: row.nums[3], unit: row.unit != null ? row.unit : row.nums[row.nums.length - 1] };
    }
  }

  if (!Object.keys(byMonth).length) {
    for (const r of hist) {
      const full = parseNescoDate(r.rechargeDate);
      if (!full) continue;
      const key = full.slice(0, 7);
      if (!byMonth[key]) byMonth[key] = { taka: 0, unit: 0 };
      byMonth[key].taka += safeNum(r.rechargeAmount);
      byMonth[key].unit += safeNum(r.energyUnit);
    }
  }

  const lm = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const lastKey = `${lm.getFullYear()}-${pad(lm.getMonth() + 1)}`;
  const lastMonth = byMonth[lastKey] || { taka: 0, unit: 0 };
  let totalTaka = 0, totalUnit = 0;
  let earliestDate = null;
  for (const r of hist) {
    totalTaka += safeNum(r.rechargeAmount);
    totalUnit += safeNum(r.energyUnit);
    const d = parseNescoDate(r.rechargeDate);
    if (d && (!earliestDate || d < earliestDate)) earliestDate = d;
  }
  if (!earliestDate || totalTaka <= 0) return renderTotalUseCard({ taka: 0, unit: 0 }, lastMonth);
  const balance = Number(m.balance);
  if (!isNaN(balance) && balance < totalTaka) {
    const consumedTaka = totalTaka - balance;
    const consumedUnit = nescoTakaToUnits(consumedTaka);
    const startDate = new Date(earliestDate);
    const daysDiff = Math.max(1, Math.round((now - startDate) / 864e5));
    const dailyTaka = consumedTaka / daysDiff;
    const dailyUnit = consumedUnit / daysDiff;
    const thisMonthDays = now.getDate();
    return renderTotalUseCard(
      { taka: Math.round(dailyTaka * thisMonthDays * 100) / 100, unit: Math.round(dailyUnit * thisMonthDays * 100) / 100 },
      lastMonth
    );
  }
  const thisKey = `${now.getFullYear()}-${pad(now.getMonth() + 1)}`;
  return renderTotalUseCard(byMonth[thisKey] || { taka: 0, unit: 0 }, lastMonth);
}
function renderInfoCard(m) {
  const i = m.info || {};
  return `<section class="card">
    <h3>${esc(t('detail.customer'))}</h3>
    <table class="list"><tbody>
      ${kv(t('detail.name'), i.customerName)}${kv(t('detail.account'), i.accountNo)}${kv(t('detail.meter'), i.meterNo)}
      ${kv(t('detail.route'), i.route)}${kv(t('detail.load'), i.sanctionLoad)}${kv(t('detail.tariff'), i.tariffSolution)}
      ${kv(t('detail.phase'), i.phaseType)}${kv(t('detail.status'), i.status)}
    </tbody></table>
  </section>`;
}
function kv(k, v) { return v ? `<tr><td style="color:var(--text-2)">${esc(k)}</td><td style="font-weight:600">${esc(v)}</td></tr>` : ''; }

async function loadDetailData(m) {
  const wrap = $('#consumptionWrap'); if (!wrap) return;
  wrap.innerHTML = '<div class="spinner"></div>';
  /* Portal v2 needs the linked account's accountId; resolve it for meters
     saved before the portal migration. */
  if (!m.accountId) {
    try {
      const r = await descoResolveAccount(m.accountNo, m.meterNo);
      m.accountId = r.accountId;
      m.sys = String(r.sourceSystem || m.sys || 'unified').toLowerCase();
      if (r.info) m.info = r.info;
      if (r.info && r.info.meterNo) m.meterNo = r.info.meterNo;
      saveMeters();
    } catch (e) { /* charts stay empty; refresh will retry */ }
  }
  let daily = [], monthly = [], hist = [];
  if (m.accountId) {
    const base = `${descoApiBase()}/accounts/${m.accountId}`;
    const [dR, mR, hR] = await Promise.all([
      apiGet(`${base}/usage/daily`, { dateFrom: todayStr(29), dateTo: todayStr(0) }).catch(() => null),
      apiGet(`${base}/usage/monthly`, { monthFrom: monthStr(11), monthTo: monthStr(0) }).catch(() => null),
      apiGet(`${base}/transactions`, { dateFrom: todayStr(364), dateTo: todayStr(0) }).catch(() => null)
    ]);
    daily = descoDailyAdapter(dR) || [];
    monthly = descoMonthlyAdapter(mR) || [];
    hist = descoHistoryAdapter(hR) || [];
  }
  /* The portal blocks every web origin (CORS 403), so on the website the
     fetches come back empty — fall back to the charts saved with the meter,
     which sync from Firebase after a refresh in the Android app. */
  if (!daily.length && !monthly.length && !hist.length) {
    daily = m.dailyData || [];
    monthly = m.monthlyData || [];
    hist = m.histData || [];
  }

  if (currentMeterId !== m.id) return;
  const days = normalizeDaily(daily);
  m.avgDailyCost = avgDailyCost(days);
  if (daily.length) m.dailyData = daily;
  if (monthly.length) m.monthlyData = monthly;
  if (hist.length) m.histData = hist;
  saveMeters();
  const dWrap = $('#consumptionWrap'); if (!dWrap) return;
  renderUsageCard(dWrap, m, daily, monthly);
  const hWrap = $('#historyWrap'); if (!hWrap) return;
  hWrap.innerHTML = renderHistory(hist);
  const tWrap = $('#totalUseWrap');
  if (tWrap) tWrap.innerHTML = renderTotalUse(m, monthly, hist, m.balance);
  if (hist.length > 0) {
    const total = hist.reduce((s, r) => s + (Number(r.totalAmount) || 0), 0);
    const el = $('#histTotal'); if (el) el.textContent = fmtBdt(total);
  }
}
/* ---- NESCO combined Usage card (same portal style as DESCO) ----
   Collects monthly consumption from the NESCO panel's monthly-usage table
   (e.g. October 2026 = ৳1,828.39 / 240.81 kWh) and renders it through the
   shared renderUsageCard so NESCO gets the identical Daily/Monthly + Energy/
   Cost card DESCO has. NESCO's panel exposes monthly (not daily) readings, so
   the Daily tab shows gaps and the card auto-opens on Monthly. */
function loadNescoUsageData(m) {
  const wrap = $('#nescoConsumptionWrap'); if (!wrap) return;
  wrap.innerHTML = '<div class="spinner"></div>';
  const safeNum = v => { const n = parseFloat(String(v || 0).replace(/,/g, '')); return isNaN(n) ? 0 : n; };
  const byMonth = {};
  for (const row of (m.monthlyUsage || [])) {
    if (row.key && row.nums && row.nums.length >= 4) {
      byMonth[row.key] = { taka: safeNum(row.nums[3]), unit: row.unit != null ? safeNum(row.unit) : safeNum(row.nums[row.nums.length - 1]) };
    }
  }
  /* Fallback: build monthly totals from recharge history when the monthly
     table isn't available. */
  if (!Object.keys(byMonth).length) {
    for (const r of (m.history || [])) {
      const key = (r.rechargeDate || '').slice(0, 7);
      if (!key) continue;
      if (!byMonth[key]) byMonth[key] = { taka: 0, unit: 0 };
      byMonth[key].taka += safeNum(r.rechargeAmount);
      byMonth[key].unit += safeNum(r.energyUnit);
    }
  }
  const monthly = [];
  for (let i = 11; i >= 0; i--) {
    const key = monthStr(i);
    const b = byMonth[key] || { taka: 0, unit: 0 };
    monthly.push({ month: key, consumedUnit: b.unit, consumedTaka: b.taka });
  }
  /* NESCO panel has no per-day breakdown — Daily tab will show gaps (dots). */
  const daily = [];

  if (currentMeterId !== m.id) return;
  saveMeters();
  const nWrap = $('#nescoConsumptionWrap'); if (!nWrap) return;
  renderUsageCard(nWrap, m, daily, monthly);
}

function normalizeDaily(daily) {
  const rows = [];
  for (const r of daily) {
    const d = r.consumptionDate || r.date || r.readingDate || (r.month ? r.month + '-01' : '');
    if (!d) continue;
    rows.push({
      d: d.slice(0, 10),
      unit: Number(r.consumedUnit) || Number(r.consumptionUnit) || 0,
      taka: Number(r.consumedTaka) || Number(r.consumptionTaka) || 0,
      _delta: !!r._delta
    });
  }
  rows.sort((a, b) => a.d < b.d ? -1 : a.d > b.d ? 1 : 0);
  /* Portal v2 daily rows are already per-day deltas — never diff them. */
  const anyDelta = rows.some(r => r._delta);
  let cumulative = !anyDelta && rows.length > 1;
  if (cumulative) {
    for (let i = 1; i < rows.length; i++) {
      if (rows[i].unit < rows[i - 1].unit) { cumulative = false; break; }
    }
  }
  const byDate = {};
  if (cumulative) {
    for (let i = 0; i < rows.length; i++) {
      const prev = i > 0 ? rows[i - 1] : null;
      byDate[rows[i].d] = {
        unit: prev ? Math.max(0, rows[i].unit - prev.unit) : 0,
        taka: prev ? (rows[i].taka - prev.taka > 0 ? rows[i].taka - prev.taka : rows[i].taka) : 0
      };
    }
  } else {
    for (const r of rows) byDate[r.d] = { unit: r.unit, taka: r.taka };
  }
  const days = [];
  for (let i = 29; i >= 0; i--) {
    const d = todayStr(i);
    /* Days the portal has no reading for stay gaps (drawn as a dot), not 0. */
    days.push({ d, unit: byDate[d]?.unit || 0, taka: byDate[d]?.taka || 0, gap: !byDate[d] });
  }
  return days;
}
function normalizeMonthly(monthly) {
  const byMonth = {};
  for (const r of monthly) byMonth[(r.month || '').slice(0, 7)] = { unit: Number(r.consumedUnit) || 0, taka: Number(r.consumedTaka) || 0 };
  const out = [];
  for (let i = 11; i >= 0; i--) {
    const m = monthStr(i);
    out.push({ m, unit: byMonth[m]?.unit || 0, taka: byMonth[m]?.taka || 0, gap: !byMonth[m] });
  }
  return out;
}

/* ---- combined portal-style Usage card: account header + Daily/Monthly and
   Energy/Cost pill toggles + one bar chart with tap tooltip ---- */
let _usage = null;
function renderUsageCard(wrap, m, daily, monthly) {
  const days = normalizeDaily(daily), months = normalizeMonthly(monthly);
  const hasD = days.some(d => !d.gap && (d.unit > 0 || d.taka > 0));
  const hasM = months.some(x => !x.gap && (x.unit > 0 || x.taka > 0));
  const loc = langs === I18N.bn ? 'bn-BD' : 'en-GB';
  const items = {
    daily: days.map(d => {
      const dt = new Date(d.d);
      return {
        label: dt.toLocaleDateString(loc, { day: 'numeric' }),
        full: dt.toLocaleDateString(loc, { day: 'numeric', month: 'short', year: 'numeric' }),
        unit: d.unit, taka: d.taka, gap: !!d.gap, boundary: d.d.slice(8, 10) === '01'
      };
    }),
    monthly: months.map(x => {
      const dt = new Date(x.m + '-01');
      return {
        label: dt.toLocaleDateString(loc, { month: 'short', year: '2-digit' }),
        full: dt.toLocaleDateString(loc, { month: 'long', year: 'numeric' }),
        unit: x.unit, taka: x.taka, gap: !!x.gap, boundary: false
      };
    })
  };
  /* NESCO's panel only exposes monthly readings, so it defaults to Monthly;
     DESCO defaults to Daily. A global user choice overrides both. */
  let tab = state.settings.usageTab === 'monthly' ? 'monthly' : (m.provider === 'nesco' ? 'monthly' : 'daily');
  if (tab === 'monthly' && !hasM && hasD) tab = 'daily';
  if (tab === 'daily' && !hasD && hasM) tab = 'monthly';
  _usage = { items, tab, metric: state.settings.usageMetric === 'taka' ? 'taka' : 'unit', sel: null };
  wrap.innerHTML = `
    <section class="card">
      <div class="usage-head">
        <span class="usage-acct" style="color:var(--primary)">${esc(t('detail.usage'))}</span>
        <div class="tabs">
          <button type="button" class="tab${tab === 'daily' ? ' active' : ''}" data-utab="daily">${esc(t('detail.daily_short'))}</button>
          <button type="button" class="tab${tab === 'monthly' ? ' active' : ''}" data-utab="monthly">${esc(t('detail.monthly_short'))}</button>
        </div>
      </div>
      <div class="tabs usage-metric" id="usageMetricRow">
        <button type="button" class="tab${_usage.metric === 'unit' ? ' active' : ''}" data-umetric="unit">${esc(t('detail.metric_energy'))}</button>
        <button type="button" class="tab${_usage.metric === 'taka' ? ' active' : ''}" data-umetric="taka">${esc(t('detail.metric_cost'))}</button>
      </div>
      <div id="usagePlot">
        <div class="chart-wrap usage-chart"><canvas id="chUsage"></canvas><div class="chart-tip" id="usageTip" hidden></div></div>
        <div class="chart-legend legend-row" id="usageLegend"></div>
      </div>
      <p class="muted" id="usageEmpty" style="display:none">${esc(t('detail.consumption_empty'))}</p>
    </section>
  `;
  wrap.querySelectorAll('[data-utab]').forEach(b => {
    b.onclick = () => {
      if (_usage.tab === b.dataset.utab) return;
      _usage.tab = b.dataset.utab;
      state.settings.usageTab = _usage.tab; saveSettings();
      wrap.querySelectorAll('[data-utab]').forEach(x => x.classList.toggle('active', x.dataset.utab === _usage.tab));
      updateUsageView();
    };
  });
  wrap.querySelectorAll('[data-umetric]').forEach(b => {
    b.onclick = () => {
      if (_usage.metric === b.dataset.umetric) return;
      _usage.metric = b.dataset.umetric;
      /* usageV3 = "the user picked this metric on purpose" — it tells
         normalizeUsageDefaults() apart from a stale pre-v859 cloud value. */
      state.settings.usageMetric = _usage.metric; state.settings.usageV3 = 1; saveSettings();
      wrap.querySelectorAll('[data-umetric]').forEach(x => x.classList.toggle('active', x.dataset.umetric === _usage.metric));
      updateUsageView();
    };
  });
  const canvas = $('#chUsage');
  if (canvas) {
    let dx0 = 0, dy0 = 0;
    canvas.addEventListener('pointerdown', e => { dx0 = e.clientX; dy0 = e.clientY; });
    canvas.addEventListener('pointerup', e => {
      const u = _usage; if (!u || !canvas._geom) return;
      /* a pan/scroll gesture is not a tap — ignore it */
      if (Math.abs(e.clientX - dx0) > 12 || Math.abs(e.clientY - dy0) > 12) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      let i = Math.floor((x - canvas._geom.padL) / canvas._geom.slot);
      if (x < canvas._geom.padL || i < 0 || i >= canvas._geom.n) i = -1;
      u.sel = (i === -1 || u.sel === i) ? null : i;
      drawUsageChart();
      if (u.sel != null) showUsageTip(); else hideUsageTip();
    });
  }
  updateUsageView();
}
function updateUsageView() {
  const u = _usage; if (!u) return;
  const items = u.items[u.tab];
  const has = items.some(i => !i.gap && (i.unit > 0 || i.taka > 0));
  const plot = $('#usagePlot'), pills = $('#usageMetricRow'), empty = $('#usageEmpty');
  if (plot) plot.style.display = has ? '' : 'none';
  if (pills) pills.style.display = has ? '' : 'none';
  if (empty) empty.style.display = has ? 'none' : '';
  u.sel = null; hideUsageTip();
  const cv = $('#chUsage'); if (cv) cv._seen = 0; /* toggles reopen on the newest bar */
  if (!has) return;
  const leg = $('#usageLegend');
  if (leg) {
    const parts = [];
    if (u.tab === 'daily' && items.some(i => i.boundary)) parts.push('<span><span class="dash-swatch"></span>' + esc(t('detail.month_reset')) + '</span>');
    if (items.some(i => i.gap)) parts.push('<span><span class="dot round"></span>' + esc(t('detail.no_reading')) + '</span>');
    leg.innerHTML = parts.join('');
    leg.style.display = parts.length ? '' : 'none';
  }
  drawUsageChart();
}
function hideUsageTip() { const tip = $('#usageTip'); if (tip) tip.hidden = true; }
function showUsageTip() {
  const u = _usage;
  const tip = $('#usageTip'), canvas = $('#chUsage');
  if (!u || u.sel == null || !tip || !canvas || !canvas._geom) return;
  const it = u.items[u.tab][u.sel];
  const g = canvas._geom;
  tip.innerHTML = '<div class="t-month">' + esc(it.full + (it.boundary ? ' · ' + t('detail.new_month') : '')) + '</div>'
    + '<div class="t-row"><span>' + esc(t('detail.energy')) + '</span><b>' + esc(it.gap ? '–' : fmtUnits(it.unit)) + '</b></div>'
    + '<div class="t-row"><span>' + esc(it.boundary && u.tab === 'daily' ? t('detail.cost_mtd') : t('detail.cost')) + '</span><b>' + esc(it.gap ? '–' : fmtBdt(it.taka)) + '</b></div>';
  tip.hidden = false;
  const v = Number(u.metric === 'taka' ? it.taka : it.unit) || 0;
  const barTop = it.gap ? g.y0 - 4 : g.yFor(v);
  const tw = tip.offsetWidth, th = tip.offsetHeight;
  let left = g.cx(u.sel);
  left = Math.min(Math.max(left, tw / 2 + 4), g.w - tw / 2 - 4);
  let top = barTop - 10 - th;
  if (top < 0) top = 0;
  tip.style.left = Math.round(left) + 'px';
  tip.style.top = Math.round(top) + 'px';
}
function renderTotalUse(m, monthly, hist, balance) {
  const nm = normalizeMonthly(monthly);
  const lastMonth = nm[nm.length - 2] || { taka: 0, unit: 0 };
  
  // Use daily data for accurate month-to-date calculation
  const dailyDays = normalizeDaily(m.dailyData || []);
  let totalUnit = 0;
  let totalTaka = 0;
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();
  
  for (const d of dailyDays) {
    const date = new Date(d.d);
    if (date.getMonth() === currentMonth && date.getFullYear() === currentYear) {
      totalUnit += d.unit;
      totalTaka += d.taka;
    }
  }

  const thisMonth = (totalUnit > 0 || totalTaka > 0) ? { taka: totalTaka, unit: totalUnit } : (nm[nm.length - 1] || { taka: 0, unit: 0 });
  return renderTotalUseCard(thisMonth, lastMonth);
}
function renderTotalUseCard(thisMonth, lastMonth) {
  return `<section class="card">
    <h3 style="color:var(--primary);text-align:center">${esc(t('detail.total_use'))}</h3>
    <table class="list"><tbody>
      <tr><td style="color:var(--text-2)">${esc(t('detail.this_month'))}</td><td style="text-align:right"><strong>${fmtBdt(thisMonth.taka)}</strong></td><td style="text-align:right">${fmtUnits(thisMonth.unit)}</td></tr>
      <tr><td style="color:var(--text-2)">${esc(t('detail.last_month'))}</td><td style="text-align:right"><strong>${fmtBdt(lastMonth.taka)}</strong></td><td style="text-align:right">${fmtUnits(lastMonth.unit)}</td></tr>
    </tbody></table>
  </section>`;
}

function renderHistory(hist) {
  const rows = histVisible(hist, 60);
  const items = rows.map(r => {
    const total = Number(r.totalAmount) || 0;
    const ea = Number(r.energyAmount) || 0;
    const units = descoTakaToKwh(ea);
    const tokens = (r.chargeItems || []).map(c => c.tokenNo || c.token || '').filter(Boolean).join(', ');
    const tokenDisplay = tokens || r.tokenNo || r.token || r.orderID || '';
    const chFind = (re) => { const c = (r.chargeItems || []).find(c => re.test(c.chargeItemName || c.name || '')); return c ? Number(c.chargeAmount) : null; };
    const flat = (v) => (v !== undefined && v !== null && v !== '') ? Number(v) : null;
    /* v2 rows carry flat meterRent/demandCharge/vat keys; chargeItems is the legacy fallback. */
    const rent = flat(r.meterRent) ?? chFind(/rent/i);
    const dem = flat(r.demandCharge) ?? chFind(/demand/i);
    const vatV = flat(r.vat) ?? flat(r.VAT) ?? chFind(/vat/i);
    const reb = flat(r.rebate);
    const money = v => (v === null || v === undefined || isNaN(v)) ? '–' : fmtBdt(v);
    const st = r.orderStatus || r.status || r.rechargeStatus || '';
    const stLow = String(st).toLowerCase();
    const stColor = stLow.includes('success') ? 'var(--success)' : (stLow.includes('fail') ? '#ff6b6b' : 'inherit');
    return {
      date: r.rechargeDate,
      nums: { total, ea, units, rent: rent || 0, dem: dem || 0, vat: vatV || 0, reb: reb || 0 },
      cells: [
        `<td style="white-space:pre">${esc(fmtDateTime(r.rechargeDate))}</td>`,
        `<td style="white-space:normal;word-break:break-all;max-width:140px">${fmtToken(tokenDisplay)}</td>`,
        `<td style="font-weight:600">${fmtBdt(total)}</td>`,
        `<td>${fmtBdt(ea)}</td>`,
        `<td>${fmtUnits(units)}</td>`,
        `<td>${money(rent)}</td>`,
        `<td>${money(dem)}</td>`,
        `<td>${money(vatV)}</td>`,
        `<td>${money(reb)}</td>`,
        `<td style="color:${stColor};font-weight:600">${esc(st || '–')}</td>`
      ]
    };
  });
  return `<section class="card">
    <h3>${esc(t('detail.recharge_history'))}</h3>
    ${rows.length
      ? `<div class="tbl-scroll"><table class="list hist"><thead><tr><th>${esc(t('detail.date'))}</th><th>${esc(t('detail.token'))}</th><th>${esc(t('detail.total'))}</th><th>${esc(t('detail.energy_amount'))}</th><th>${esc(t('detail.energy_kwh'))}</th><th>${esc(t('detail.meter_rent'))}</th><th>${esc(t('detail.demand_charge'))}</th><th>${esc(t('detail.vat'))}</th><th>${esc(t('detail.rebate'))}</th><th>${esc(t('detail.status'))}</th></tr></thead><tbody>
        ${renderHistRows(items)}
      </tbody></table></div>`
      : `<p class="muted">${esc(t('detail.recharge_empty'))}</p>`}
  </section>`;
}

/* ================= home ================= */
function renderHome() {
  const c = $('#homeContent');
  if (currentView === 'meter') return;
  const demoBanner = isDemo() ? '<div class="banner">Demo mode – showing sample data. Remove `?demo=1` to use live DESCO/NESCO data.</div>' : '';
  if (!state.meters.length) {
    c.innerHTML = demoBanner + `
      <section class="card hero-card">
        <img src="icons/icon-electricity.svg" alt="" class="hero-logo" width="72" height="72">
        <h1>${esc(t('app.name'))}</h1>
        <p class="muted" style="font-size:13.5px;line-height:1.6">${esc(t('home.hero'))}</p>
        <ul class="hero-list">
          <li>${esc(t('hero.live'))}</li>
          <li>${esc(t('hero.cost'))}</li>
          <li>${esc(t('hero.history'))}</li>
          <li>${esc(t('hero.consumption'))}</li>
          <li>${esc(t('hero.recharge'))}</li>
        </ul>
      </section>
      <div class="empty card">
        <h3>${esc(t('home.empty.title'))}</h3>
        <button class="add-meter" onclick="window.ppShowAdd()">
          <svg width="22" height="22" fill="currentColor" viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>
          ${esc(t('home.add'))}
        </button>
        <p class="muted">${esc(t('home.empty.text'))}</p>
      </div>`;
    return;
  }
  const list = state.meters.map(m => {
     const b = balanceOf(m);
     const low = lowBalance(m);
     const errShort = m.err ? (m.err.length > 30 ? m.err.slice(0, 29) + '…' : m.err) : '';
     const badge = (state.starting || m.loading) ? `<span class="mc-badge ok">${esc(t('home.refreshing'))}</span>`
       : m.err ? `<span class="mc-badge err" title="${esc(m.err)}">${esc(errShort)}</span>`
       : m.stale ? `<span class="mc-badge" style="background:rgba(255,196,0,.14);color:#ffc400">${esc(t('home.stale'))}</span>`
       : ``;
     /* While a refresh runs, keep the value already on screen and only show
        the badge, so the card never flashes back to "--". */
     const avg = (state.starting || m.avgDailyCost == null) ? `--` : `<span class="mc-avg">${esc(t('home.avg_day', { v: fmtBdt(m.avgDailyCost) }))}</span>`;
     return `<div class="meter-card" draggable="true" data-id="${m.id}" onclick="window.ppOpen('${m.id}')">
           <div class="mc-top">
             <span class="mc-provider">${m.provider === 'nesco' ? 'NESCO' : 'DESCO' + (m.sys === 'unified' ? ' · Unified' : '')}</span>
             <div class="mc-actions">
               <button class="mc-action" title="${esc(t('btn.refresh'))}" onclick="event.stopPropagation();window.ppRefresh('${m.id}')">
                 <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.65 6.35A7.958 7.958 0 0012 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08A5.99 5.99 0 0112 18c-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"/></svg>
               </button>
             </div>
           </div>
       <div class="mc-number">${esc(m.nickname || m.info?.customerName || m.info?.name || '')}${(m.nickname || m.info?.customerName || m.info?.name) ? '<br>' : ''}${esc(m.accountNo || m.meterNo || m.consumerNo)}</div>
        <div class="mc-balance ${b !== null ? (low ? 'low' : 'ok') : ''}">${(state.updatingForUpdate || state.starting || (m.err && b === null)) ? '--' : (b === null ? '––' : fmtBdt(b))}${low ? ' <span style="font-size:12px;font-weight:700;color:var(--bal-low)">' + esc(t('home.low')) + '</span>' : ''}</div>
       <div class="mc-sub"><span>${avg}</span><span>${state.starting ? esc(t('home.last_updated', { t: '--' })) : (m.readingTime ? esc(t('home.last_updated', { t: timeAgo(new Date(m.readingTime).getTime()) })) : (m.updatedAt ? esc(t('home.last_updated', { t: timeAgo(m.updatedAt) })) : esc(t('home.updated_never'))))}</span>${badge}</div>
     </div>`;
  }).join('');
  c.innerHTML = demoBanner + `
    <div style="display:flex;align-items:center;justify-content:space-between">
      <h2 class="section-title">${esc(t('home.title'))}</h2>
      <span style="font-size:12px;color:var(--text-2)">${esc(t('home.last_updated', { t: timeAgo(Math.max(...state.meters.map(m => m.updatedAt || 0))) }))}</span>
    </div>
    <p class="home-desc">${esc(t('home.desc'))}</p>
    <div class="meter-grid">${list}</div>
    ${state.meters.length < MAX_METERS
      ? `<button class="add-meter" onclick="window.ppShowAdd()">
          <svg width="22" height="22" fill="currentColor" viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>
          ${esc(t('home.add'))}
        </button>`
      : `<p class="muted" style="text-align:center">${esc(t('home.max'))}</p>`}
  `;
}
let dragId = null;
$('#homeContent').addEventListener('dragstart', e => {
  const card = e.target.closest('.meter-card[draggable]');
  if (!card) return;
  dragId = card.dataset.id;
  card.classList.add('dragging');
  e.dataTransfer.effectAllowed = 'move';
  try { e.dataTransfer.setData('text/plain', card.dataset.id); } catch { }
});
$('#homeContent').addEventListener('dragover', e => {
  const card = e.target.closest('.meter-card[draggable]');
  if (!card || !dragId || card.dataset.id === dragId) return;
  e.preventDefault();
  e.dataTransfer.dropEffect = 'move';
  card.classList.add('drop-target');
});
$('#homeContent').addEventListener('dragleave', e => {
  const card = e.target.closest('.meter-card[draggable]');
  if (card) card.classList.remove('drop-target');
});
$('#homeContent').addEventListener('drop', e => {
  e.preventDefault();
  const grid = $('.meter-grid'); if (!grid || !dragId) return;
  const target = e.target.closest('.meter-card[draggable]');
  if (!target || target.dataset.id === dragId) { cleanupDrag(); return; }
  const from = state.meters.findIndex(m => m.id === dragId);
  const to = state.meters.findIndex(m => m.id === target.dataset.id);
  if (from >= 0 && to >= 0) {
    const [moved] = state.meters.splice(from, 1);
    state.meters.splice(to, 0, moved);
    saveMeters();
    renderHome();
  }
  cleanupDrag();
});
$('#homeContent').addEventListener('dragend', e => {
  const card = e.target.closest('.meter-card[draggable]');
  if (card) card.classList.remove('dragging');
  cleanupDrag();
});
function cleanupDrag() {
  dragId = null;
  $$('.meter-card.drop-target, .meter-card.dragging').forEach(c => c.classList.remove('drop-target', 'dragging'));
}
window.ppOpen = id => openMeter(id);
window.ppRefresh = id => { const m = state.meters.find(x => x.id === id); if (m) refreshMeter(m); };
window.ppRemove = id => {
  openDialog(t('meter.remove_q'), `<p class="body-text">${esc(t('meter.remove_text'))}</p>`, [
    { key: 'cancel', label: t('btn.cancel'), cls: 'secondary', fn: closeDialog },
    { key: 'remove', label: t('btn.remove'), cls: 'danger', fn: () => { state.meters = state.meters.filter(m => m.id !== id); saveMeters(); closeDialog(); renderHome(); } }
  ]);
};
window.ppEditMeter = id => {
  const m = state.meters.find(x => x.id === id);
  if (!m) return;
  let prov = m.provider === 'nesco' ? 'nesco' : 'desco';
  const curNum = bdDigits(String(m.consumerNo || m.accountNo || m.meterNo || ''));
  openDialog(t('edit.title'), `
    <label>${esc(t('add.provider'))}</label>
    <div id="editProvider" style="display:flex;gap:8px;margin-bottom:12px">
      <button type="button" class="btn secondary sm prov-btn" data-prov="desco" style="flex:1">${esc(t('meter.desco'))}</button>
      <button type="button" class="btn secondary sm prov-btn" data-prov="nesco" style="flex:1">${esc(t('meter.nesco'))}</button>
    </div>
    <label>${esc(t('add.number'))}</label>
    <input type="text" id="dlgEditNo" value="${esc(curNum)}" inputmode="numeric" maxlength="14" autocomplete="off">
    <div class="hint" id="editHint">${esc(t('add.number.hint'))}</div>
    <label style="margin-top:12px">${esc(t('edit.nickname'))}</label>
    <input type="text" id="dlgEditNick" value="${esc(m.nickname || '')}" placeholder="${esc(t('edit.nickname_hint'))}" maxlength="30" autocomplete="off">
    <label style="margin-top:12px">${esc(t('edit.low_threshold'))}</label>
    <input type="number" id="dlgEditLow" value="${m.lowThreshold ?? state.settings.alertThreshold ?? LOW_BALANCE}" min="0" max="99999" step="1" inputmode="numeric">`, [
    { key: 'cancel', label: t('btn.cancel'), cls: 'secondary', fn: closeDialog },
    { key: 'save', label: t('btn.ok'), cls: 'primary', fn: () => {
      const num = bdDigits($('#dlgEditNo').value.trim().replace(/[\s\-]/g, ''));
      const hint = $('#editHint');
      if (!num) { hint.textContent = t('add.number.hint'); return; }
      if (prov === 'nesco' && !/^\d{8,11}$/.test(num)) { hint.textContent = 'NESCO consumer number is 8 to 11 digits.'; return; }
      if (prov === 'desco' && !/^\d{8,12}$/.test(num)) { hint.textContent = t('add.number.hint'); return; }
      const dup = state.meters.some(x => x.id !== m.id && x.provider === prov &&
        (x.consumerNo === num || x.accountNo === num || x.meterNo === num));
      if (dup) { hint.textContent = t('add.exists'); return; }
      m.nickname = $('#dlgEditNick').value.trim();
      const newLow = Number($('#dlgEditLow').value);
      m.lowThreshold = isNaN(newLow) ? (state.settings.alertThreshold ?? LOW_BALANCE) : newLow;
      const changed = prov !== m.provider || num !== curNum;
      if (changed) {
        m.provider = prov;
        m.accountId = null; m.sys = null; m.info = null; m.history = []; m.monthlyUsage = [];
        m.balance = null; m.readingTime = null; m.lastReading = null; m.avgDailyCost = null;
        m.dailyData = null; m.err = null; m.stale = false; m.loading = true;
        if (prov === 'nesco') {
          m.consumerNo = num;
          delete m.accountNo;
          delete m.meterNo;
        } else {
          delete m.consumerNo;
          if (num.length === 8) { m.accountNo = num; delete m.meterNo; }
          else { m.meterNo = num; delete m.accountNo; }
        }
      }
      saveMeters(); closeDialog(); renderHome();
      if (changed) {
        refreshMeter(m, { silent: true }).then(() => {
          if (currentView === 'meter') renderMeterDetail(); else renderHome();
        }).catch(() => {});
      }
    }}
  ]);
  $$('#editProvider .prov-btn').forEach(b => {
    b.onclick = () => {
      prov = b.dataset.prov;
      $$('#editProvider .prov-btn').forEach(x => x.style.outline = x === b ? '3px solid var(--primary)' : '');
      $('#editHint').textContent = prov === 'nesco' ? t('add.nesco_hint') : t('add.number.hint');
    };
  });
  const picked = $('#editProvider .prov-btn[data-prov="' + prov + '"]');
  if (picked) picked.style.outline = '3px solid var(--primary)';
  if (window.visualViewport) {
    const scrollInput2 = () => { const el = document.activeElement; if (el && el.tagName === 'INPUT') el.scrollIntoView({ block: 'nearest' }); };
    window.visualViewport.addEventListener('resize', scrollInput2);
    window.addEventListener('focusout', () => setTimeout(scrollInput2, 100), { once: true });
  }
};
window.ppShowAdd = showAddMeter;

/* ================= charts ================= */
function getCss(prop) { return getComputedStyle(document.body).getPropertyValue(prop).trim() || '#0b3d91'; }
/* ---- portal-style bar chart for the combined Usage card ---- */
function niceStep(raw) {
  if (!(raw > 0)) return 1;
  const p = Math.pow(10, Math.floor(Math.log10(raw)));
  const n = raw / p;
  return (n <= 1 ? 1 : n <= 1.5 ? 1.5 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 3 ? 3 : n <= 4 ? 4 : n <= 5 ? 5 : n <= 7.5 ? 7.5 : 10) * p;
}
function roundTopRect(ctx, x, y, w, h, r) {
  r = Math.max(0, Math.min(r, w / 2, h));
  ctx.beginPath();
  ctx.moveTo(x, y + h);
  ctx.lineTo(x, y + r);
  ctx.arcTo(x, y, x + r, y, r);
  ctx.lineTo(x + w - r, y);
  ctx.arcTo(x + w, y, x + w, y + r, r);
  ctx.lineTo(x + w, y + h);
  ctx.closePath();
}
function drawUsageChart() {
  const u = _usage;
  const canvas = $('#chUsage');
  if (!u || !canvas) return;
  const items = u.items[u.tab];
  const vals = items.map(i => Number(u.metric === 'taka' ? i.taka : i.unit) || 0);
  const maxV = Math.max(1, ...vals);
  const gStep = niceStep(maxV / 4);
  const top = gStep * 4;
  const padL = 52, padR = 10, padT = 76, padB = 30;
  const n = items.length;
  /* Portal's min bar slot (58px): below this width the chart scrolls
     sideways inside its card — exactly like the Recharge history table. */
  const SLOT_MIN = 58;
  const dpr = window.devicePixelRatio || 1;
  const holder = canvas.parentElement;
  const cw = holder ? holder.clientWidth : canvas.clientWidth;
  if (!cw) return; /* detail view hidden — nothing to size against */
  const w = Math.max(cw, Math.round(n * SLOT_MIN + padL + padR));
  const h = 260;
  const prevLeft = holder ? holder.scrollLeft : 0;
  canvas.style.width = w + 'px';
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  canvas.style.height = h + 'px';
  if (holder) {
    /* First paint opens on the newest bar (right edge, like the history
       table's newest-first rows); taps/resizes keep the user's position. */
    holder.scrollLeft = canvas._seen ? Math.min(prevLeft, holder.scrollWidth - holder.clientWidth) : holder.scrollWidth;
    canvas._seen = 1;
  }
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);
  const css = getComputedStyle(document.body);
  const txt2 = css.getPropertyValue('--text-2').trim() || '#5b6472';
  const grid = css.getPropertyValue('--chart-grid').trim() || css.getPropertyValue('--border').trim() || '#e6e9ef';
  const series = css.getPropertyValue('--series-1').trim() || '#2a78d6';
  const neutral = css.getPropertyValue('--n-400').trim() || '#98a1ac';
  const iw = w - padL - padR, ih = h - padT - padB;
  const slot = iw / Math.max(1, n);
  const bw = Math.min(28, slot * 0.6);
  const y0 = padT + ih;
  const yFor = v => y0 - (Math.max(0, v) / top) * ih;
  const cx = i => padL + slot * (i + 0.5);
  canvas._geom = { padL, slot, n, w, y0, yFor, cx };

  /* y axis: gridlines + tick labels (৳-prefixed on the cost view) */
  ctx.font = '10.5px sans-serif';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'alphabetic';
  for (let i = 0; i <= 4; i++) {
    const v = gStep * i;
    const y = yFor(v);
    ctx.strokeStyle = grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padL, Math.round(y) + 0.5);
    ctx.lineTo(w - padR, Math.round(y) + 0.5);
    ctx.stroke();
    ctx.fillStyle = txt2;
    ctx.fillText(u.metric === 'taka' ? fmtBdt(v) : fmtNum(v), padL - 7, y + 3.5);
  }

  /* dashed "Month reset" divider on the daily view */
  if (u.tab === 'daily') {
    items.forEach((it, i) => {
      if (!it.boundary || i === 0) return;
      const x = Math.round(padL + slot * i) + 0.5;
      ctx.save();
      ctx.strokeStyle = neutral;
      ctx.globalAlpha = 0.7;
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(x, padT - 16);
      ctx.lineTo(x, y0);
      ctx.stroke();
      ctx.restore();
      ctx.save();
      ctx.font = '600 9.5px sans-serif';
      ctx.fillStyle = neutral;
      ctx.textAlign = 'left';
      const lbl = t('detail.month_reset');
      let lx = x + 5;
      if (lx + ctx.measureText(lbl).width > w - padR) { ctx.textAlign = 'right'; lx = x - 5; }
      ctx.fillText(lbl, lx, padT - 20);
      ctx.restore();
    });
  }

  /* rounded-top bars + value labels; missing readings become dots */
  items.forEach((it, i) => {
    ctx.globalAlpha = (u.sel != null && u.sel !== i) ? 0.38 : 1;
    if (it.gap) {
      ctx.fillStyle = neutral;
      ctx.beginPath();
      ctx.arc(cx(i), y0 - 4, 2.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
      return;
    }
    const v = vals[i];
    const y = yFor(v);
    const bh = Math.max(0, y0 - y);
    const x = cx(i) - bw / 2;
    ctx.fillStyle = series;
    if (bh < 2) {
      ctx.fillRect(x, y0 - 2, bw, 2);
    } else {
      roundTopRect(ctx, x, y, bw, bh, 3);
      ctx.fill();
    }
    if (v > 0) {
      ctx.fillStyle = txt2;
      ctx.font = '600 10.5px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(u.metric === 'taka' ? fmtBdt(v) : fmtNum(v), cx(i), y - 7);
    }
    ctx.globalAlpha = 1;
  });

  /* x axis: day numbers / month labels */
  ctx.globalAlpha = 1;
  ctx.fillStyle = txt2;
  ctx.font = '10.5px sans-serif';
  ctx.textAlign = 'center';
  items.forEach((it, i) => {
    ctx.fillText(it.label, cx(i), h - 12);
  });
}
let _usageRT = 0;
window.addEventListener('resize', () => {
  clearTimeout(_usageRT);
  _usageRT = setTimeout(() => {
    if (!_usage || !$('#chUsage')) return;
    _usage.sel = null;
    hideUsageTip();
    drawUsageChart();
  }, 160);
});

/* ================= views / nav ================= */
function showView(name) {
  const prev = currentView;
  currentView = name;
  /* Settings and the meter detail page both have their own title bar — the app
     header would just repeat it and eat vertical space, so it stays hidden on
     those views. */
  setHeaderHidden(name === 'settings' || name === 'meter');
  if (name === 'home' && typeof currentUser !== 'undefined' && !currentUser) {
    currentMeterId = null;
    showApp(); showAuthScreen('auth-screen');
    return;
  }
  if (name === 'home') {
    currentMeterId = null;
    $('#view-home').style.display=''; $('#view-settings').style.display='none';
    renderHome();
    if (prev !== 'meter') scrollToTop();
    else requestAnimationFrame(() => window.scrollTo(0, homeScrollY));
  }
  if (name === 'meter') renderMeterDetail();
  if (name === 'settings') {
    currentMeterId = null;
    $('#view-home').style.display='none'; $('#view-settings').style.display='';
    renderSettings();
  }
  if (name !== 'home' || prev === 'home') scrollToTop();
}
function navTo(name) {
  showView(name);
  try {
    const s = history.state || {};
    if (s.view !== currentView || (currentView === 'meter' && s.id !== currentMeterId)) {
      history.pushState({ view: currentView, id: currentMeterId }, '', '');
    }
  } catch (e) { /* ignore */ }
}
function initUi() {
  $('#btnBrand').onclick = () => navTo('home');
  $('#btnSettings').onclick = () => navTo(currentView === 'settings' ? 'home' : 'settings');
  try { history.replaceState({ view: currentView, id: currentMeterId }, '', ''); } catch (e) {}
  window.addEventListener('popstate', (e) => {
    const s = (e && e.state) || {};
    if (s.view === 'meter') {
      currentMeterId = s.id || null;
      if (!currentMeter()) { showView('home'); return; }
      showView('meter');
    } else if (s.view === 'settings') {
      showView('settings');
    } else {
      if (typeof currentUser !== 'undefined' && !currentUser) { currentMeterId = null; showApp(); showAuthScreen('auth-screen'); }
      else showView('home');
    }
  });
  $('#btnRefreshAll').onclick = async () => {
    const el = $('#refreshIcon'); el.parentElement.classList.add('spinning');
    /* Drop focus at once: the Android WebView paints its own gray focus
       highlight over a focused button, which looks like a background. */
    $('#btnRefreshAll').blur();
    refreshUserAvatar(currentUser);
    /* Hard refresh: bypass every cache. The avatar is re-read without a cache
       (above), the API calls get a fresh cache-buster, and the service worker
       checks for a new app shell in the background. */
    try {
      if ('serviceWorker' in navigator && navigator.serviceWorker.getRegistration) {
        const reg = await navigator.serviceWorker.getRegistration();
        if (reg) reg.update().catch(() => {});
      }
    } catch (e) {}
    await refreshAllMeters({ tries: 3, hard: true });
    saveMeters();
    el.parentElement.classList.remove('spinning');
    if (currentView === 'home') renderHome();
    toast(t('home.last_updated', { t: t('time.just') }));
  };
  document.addEventListener('click', e => {
    const back = e.target.closest('[data-back]');
    if (back) { e.preventDefault(); if (!$('#dlg').hidden) { closeDialog(); return; } currentMeterId = null; showView('home'); return; }
    if (currentView === 'meter' && !isSharedView &&
      (e.target === $('#homeContent') || e.target === $('#view-home') ||
       (e.target.classList && (e.target.classList.contains('home-content') || e.target.classList.contains('view'))))) {
      currentMeterId = null; showView('home');
    }
  });
  syncSettingsUi();
}
function renderSettings() {
  const lang = state.settings.lang || 'en';
  const threshold = state.settings.alertThreshold ?? LOW_BALANCE;
  const initial = currentUser ? (currentUser.displayName || currentUser.email || '?')[0].toUpperCase() : '';
  const profileHtml = currentUser ? `
    <div class="sett-profile">
      <div class="sett-avatar">${avatarMarkup(initial)}</div>
      <div class="sett-profile-info">
        <div class="sett-profile-name">${esc(currentUser.displayName || 'User')}</div>
        <div class="sett-profile-email">${esc(currentUser.email || '')}</div>
      </div>
    </div>` : '';

  /* DESCO portal sessions are stored natively (SharedPreferences) and
     backed up to Firebase (users/{uid}/desco) — only the account list
     (id/label) is read here for the UI. */
  let descoCount = 0;
  try {
    if (window.NescoBridge && typeof window.NescoBridge.getDescoAccounts === 'function') {
      descoCount = JSON.parse(window.NescoBridge.getDescoAccounts() || '[]').length;
    }
  } catch (e) {}

  $('#settingsContent').innerHTML = `
    <div class="sett-head">
      <h2 class="page-title">${esc(t('settings.title'))}</h2>
      <p class="muted">${esc(t('settings.subtitle'))}</p>
    </div>

    ${profileHtml}

    <div class="sett-section">
      <div class="sett-section-title">${esc(t('settings.general'))}</div>
      <div class="sett-section-card">

        <div class="row" style="justify-content:space-between;gap:12px">
          <div style="display:flex;align-items:center;gap:12px;flex:1">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" style="opacity:.6"><path d="M17 1.01L7 1c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.99-2-1.99zM17 19H7V5h10v14z"/></svg>
            <div>
              <div>${esc(t('settings.device_theme'))}</div>
            </div>
          </div>
          <label class="toggle"><input type="checkbox" id="settDeviceTheme" ${state.settings.theme === 'system' ? 'checked' : ''}><span class="toggle-slider"></span></label>
        </div>

        <div class="row" style="justify-content:space-between;gap:12px;border-bottom:0">
          <div style="display:flex;align-items:center;gap:12px;flex:1">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" style="opacity:.6"><path d="M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36-.98 1.37-2.58 2.26-4.4 2.26-3.03 0-5.5-2.47-5.5-5.5 0-1.82.89-3.42 2.26-4.4-.44-.06-.9-.1-1.36-.1z"/></svg>
            <div>
              <div>${esc(t('settings.oled_theme'))}</div>
            </div>
          </div>
          <label class="toggle"><input type="checkbox" id="settDarkTheme" ${state.settings.theme === 'oled' ? 'checked' : ''}><span class="toggle-slider"></span><span class="toggle-ico toggle-ico-off"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"><circle cx="12" cy="12" r="4" fill="#fff" stroke="none"/><path d="M12 5.4V2.2M12 18.6v3.2M5.4 12H2.2M18.6 12h3.2M16.67 7.33 18.93 5.07M7.33 7.33 5.07 5.07M7.33 16.67 5.07 18.93M16.67 16.67 18.93 18.93"/></svg></span><span class="toggle-ico toggle-ico-on"><svg width="15" height="15" viewBox="0 0 24 24" fill="#fff"><path d="M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36-.98 1.37-2.58 2.26-4.4 2.26-3.03 0-5.5-2.47-5.5-5.5 0-1.82.89-3.42 2.26-4.4-.44-.06-.9-.1-1.36-.1z"/></svg></span></label>
        </div>

        <div class="row" style="justify-content:space-between;gap:12px">
          <div style="display:flex;align-items:center;gap:12px;flex:1">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" style="opacity:.6"><path d="M12.87 15.07l-2.54-2.51.03-.03A17.52 17.52 0 0014.07 6H17V4h-7V2H8v2H1v2h11.17C11.5 7.92 10.44 9.75 9 11.35 8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.17 2.98 4.56l-5.09 5.02L4 19l5-5 3.11 3.11.76-2.04M18.5 10h-2L12 22h2l1.12-3h4.75L21 22h2l-4.5-12m-2.62 7l1.62-4.33L19.12 17h-3.24z"/></svg>
            <div>${esc(t('settings.language'))}</div>
          </div>
          <div class="lang-toggle" id="settLangToggle" data-lang="${lang}">
            <span class="lt-knob"></span>
            <span class="lt-text">${lang === 'bn' ? 'BN' : 'EN'}</span>
          </div>
        </div>

        ${hasNativeDriveScan() ? `
        <div class="row" style="justify-content:space-between;gap:12px">
          <div style="display:flex;align-items:center;gap:12px;flex:1">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="opacity:.6"><path d="M21 12a9 9 0 1 1-3.2-6.9"/><path d="M21 3v6h-6"/></svg>
            <div>${esc(t('settings.auto_update'))}</div>
          </div>
          <label class="toggle"><input type="checkbox" id="settAutoUpdate" ${state.settings.autoUpdate === false ? '' : 'checked'}><span class="toggle-slider"></span></label>
        </div>` : ''}

        <div class="row" style="justify-content:space-between;gap:12px;border-bottom:0">
          <div style="display:flex;align-items:center;gap:12px;flex:1">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" style="opacity:.6"><path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/></svg>
            <div style="min-width:0">
              <div class="sett-threshold-label">${esc(t('settings.low_threshold'))}</div>
              <div class="hint" style="margin:0">${esc(t('settings.low_threshold_hint'))}</div>
            </div>
          </div>
          <input type="number" id="settThreshold" class="sett-threshold-input" value="${threshold}" min="0" max="99999" step="50" inputmode="numeric" style="text-align:right">
        </div>

      </div>
    </div>

    ${currentUser ? `
    <div class="sett-section">
      <div class="sett-section-title">ACCOUNT</div>
      <div class="sett-section-card">
        <div class="sett-item" onclick="window._settingsDescoLogin()">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="opacity:.6"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><path d="M3 12h9.5"/><path d="M12.5 8.4 17 12l-4.5 3.6z" fill="currentColor" stroke="none"/></svg>
          <span style="flex:1">${esc(t('settings.desco_login'))}</span>
          ${descoCount ? `<span class="hint" style="margin:0 8px 0 0">${descoCount}</span>` : ''}
          <svg class="sett-chevron" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z"/></svg>
        </div>
        <div class="sett-item" onclick="showImportExport()">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="opacity:.6"><path d="M7 19.5V4.5"/><path d="M4 7.5 7 4l3 3.5"/><path d="M17 4.5v15"/><path d="M14 16.5 17 20l3-3.5"/></svg>
          <span style="flex:1">${esc(t('settings.import_export'))}</span>
          <svg class="sett-chevron" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z"/></svg>
        </div>
        <div class="sett-item danger" onclick="window._settingsDeleteAll()">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>
          <span style="flex:1">${esc(t('settings.delete_all'))}</span>
          <svg class="sett-chevron" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z"/></svg>
        </div>
        <div class="sett-item" onclick="window._settingsSignOut()">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="opacity:.6"><path d="M11 21H6.5A2.5 2.5 0 0 1 4 18.5v-13A2.5 2.5 0 0 1 6.5 3H11"/><path d="M7 12h9.5"/><path d="M16 8.5 22 12l-6 3.5z" fill="currentColor" stroke="none"/></svg>
          <span style="flex:1">${esc(t('settings.sign_out'))}</span>
          <svg class="sett-chevron" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z"/></svg>
        </div>
        <div class="sett-item" onclick="showResetPasswordDialog()">
          <svg width="20" height="20" viewBox="0 -960 960 960" fill="currentColor" style="opacity:.6"><path d="M520-120q-74 0-138.5-27.5T268-223l57-57q38 37 88 58.5T520-200q116 0 198-82t82-198q0-116-82-198t-198-82q-116 0-198 82t-82 198v7l73-73 57 56-170 170L30-490l57-56 73 74v-8q0-75 28.5-140.5t77-114q48.5-48.5 114-77T520-840q75 0 140.5 28.5t114 77q48.5 48.5 77 114T880-480q0 150-105 255T520-120Z"/><path d="M390-520h260a50 50 0 0 1 50 50v160a50 50 0 0 1-50 50H390a50 50 0 0 1-50-50v-160a50 50 0 0 1 50-50z"/><path d="M400-500v-60a120 120 0 0 1 240 0v60" fill="none" stroke="currentColor" stroke-width="80"/></svg>
          <span style="flex:1">${esc(t('settings.reset_password') || 'Reset password')}</span>
          <svg class="sett-chevron" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z"/></svg>
        </div>
        <div class="sett-item danger" onclick="window._settingsDeleteAccount()">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" fill-rule="evenodd"><path d="M10.5 6V4.5A1 1 0 0 1 11.5 3.5h1A1 1 0 0 1 13.5 4.5V6H19A1 1 0 0 1 20 7v.5A1 1 0 0 1 19 8.5h-1.5V19a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2V8.5H5A1 1 0 0 1 4 8V7a1 1 0 0 1 1-1z"/><path d="M10.1 11.4 12 13.3l1.9-1.9 1.2 1.2-1.9 1.9 1.9 1.9-1.2 1.2L12 15.7l-1.9 1.9-1.2-1.2 1.9-1.9-1.9-1.9z"/></svg>
          <span style="flex:1">${esc(t('settings.delete_account'))}</span>
          <svg class="sett-chevron" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z"/></svg>
        </div>
      </div>
    </div>` : ''}

    <div class="sett-section">
      <div class="sett-section-title">MORE</div>
      <div class="sett-section-card">
        ${hasNativeDriveScan() ? `
        <div class="sett-item${_updateRowAvailable() ? ' update-available' : ''}" id="btnUpdateApp" onclick="window.onForcedUpdateClick()">
          <svg class="sett-update-ico" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13.6 5h3.9A2.5 2.5 0 0 1 20 7.5v11A2.5 2.5 0 0 1 17.5 21h-11A2.5 2.5 0 0 1 4 18.5v-11A2.5 2.5 0 0 1 6.5 5h3.9"/><path d="M12 2.5V14.4"/><path d="M8.4 13.4 12 18.4l3.6-5z" fill="currentColor" stroke="none"/></svg>
          <span class="sett-update-label" style="flex:1">${esc(_updateRowAvailable() ? t('settings.update.available') : t('settings.update.title'))}</span>
          <span class="sett-update-badge">!</span>
          <svg class="sett-chevron" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z"/></svg>
        </div>` : ''}
        ${!hasNativeDriveScan() ? `
        <div class="sett-item" onclick="location.href='https://u2l.ai/MeterManager'">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" style="opacity:.6"><path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/></svg>
          <span style="flex:1">${esc(t('settings.get_app'))}</span>
          <svg class="sett-chevron" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z"/></svg>
        </div>` : ''}
        <div class="sett-item" onclick="window._settingsShare()">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" style="opacity:.6"><path d="M15.4 7.15 8.6 10.85"/><path d="M8.6 13.15 15.4 16.85"/><circle cx="17.5" cy="6" r="2.4" fill="currentColor" stroke="none"/><circle cx="6.5" cy="12" r="2.4" fill="currentColor" stroke="none"/><circle cx="17.5" cy="18" r="2.4" fill="currentColor" stroke="none"/></svg>
          <span style="flex:1">${esc(t('settings.share'))}</span>
          <svg class="sett-chevron" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z"/></svg>
        </div>
        <div class="sett-item" id="btnAbout" onclick="window._settingsAbout(this)">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" style="opacity:.6"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
          <span style="flex:1">${esc(t('settings.about'))}</span>
          <svg class="sett-chevron" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z"/></svg>
        </div>
        <div class="sett-item" id="btnContact" onclick="window._settingsContact(this)">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" style="opacity:.6"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
          <span style="flex:1">${esc(t('settings.contact'))}</span>
          <svg class="sett-chevron" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z"/></svg>
        </div>
      </div>
    </div>

    <div style="text-align:center;margin-top:40px;padding:16px 0;border-top:1px solid var(--border)">
      <span style="font-size:11px;color:var(--text-2);font-family:serif;letter-spacing:0.5px">Version ${'1.4.27'} (build ${'1124'})</span>
    </div>`;

  const autoUpdateToggle = $('#settAutoUpdate');
  if (autoUpdateToggle) {
    autoUpdateToggle.onchange = (e) => {
      state.settings.autoUpdate = e.target.checked;
      saveSettings();
    };
  }

  $('#settDeviceTheme').onchange = (e) => {
    if (e.target.checked) {
      state.settings.theme = 'system';
    } else {
      state.settings.theme = 'light';
    }
    saveSettings(); applyTheme(); renderSettings();
  };
  $('#settDarkTheme').onchange = (e) => {
    if (e.target.checked) {
      state.settings.theme = 'oled';
    } else {
      state.settings.theme = 'light';
    }
    saveSettings(); applyTheme(); renderSettings();
  };
  $('#settLangToggle').onclick = () => {
    state.settings.lang = state.settings.lang === 'bn' ? 'en' : 'bn';
    saveSettings(); applyLang(); renderSettings();
  };
  $('#settThreshold').onchange = (e) => {
    const v = Number(e.target.value);
    state.settings.alertThreshold = isNaN(v) ? LOW_BALANCE : v;
    saveSettings();
  };
}
function syncSettingsUi() {
}
/* ---------- DESCO portal accounts ----------
   Session cookies AND the portal credentials live natively in
   SharedPreferences (Firebase keeps only a backup copy under users/{uid}/
   desco, restored on boot when it's newer). When a session expires, the
   native side re-logs in with those credentials in the background — the
   401 retry happens inside descoApiGetAsync/descoApiPostAsync, so callers
   here never see it. This popup lists saved accounts with per-account
   Use/Remove + Add account. */
function descoAccountsList() {
  try {
    if (window.NescoBridge && typeof window.NescoBridge.getDescoAccounts === 'function') {
      return JSON.parse(window.NescoBridge.getDescoAccounts() || '[]');
    }
  } catch (e) {}
  return [];
}
/* DESCO Login row -> the same dialog style as everywhere else: it only
   SAVES the portal user ID + password (the password itself never leaves
   native storage). No sign-in happens here — the saved login is used when a
   refresh finds an expired session: the app re-logs in in the background and
   then loads the data. */
window._settingsDescoLogin = function() {
  /* Web build has no native storage: the portal itself is the only place to
     sign in, so fall back to opening it. */
  if (!(window.NescoBridge && typeof window.NescoBridge.saveDescoLogin === 'function')) {
    window._settingsDescoAddAccount();
    return;
  }
  let saved = { user: '', hasPass: false, rejected: false };
  try { saved = JSON.parse(window.NescoBridge.getDescoSavedLogin() || '{}') || saved; } catch (e) {}
  /* Just the two fields — no explanatory paragraph. Save sits on the right. */
  openDialog(t('settings.desco_login'), `
    <label>${esc(t('settings.desco_user_label'))}</label>
    <input type="text" id="descoUser" placeholder="${esc(t('settings.desco_user_ph'))}" value="${esc(saved.user || '')}" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" inputmode="email">
    <label>${esc(t('settings.desco_pass_label'))}</label>
    <input type="password" id="descoPass" placeholder="${esc(t('settings.desco_pass_ph'))}" autocomplete="current-password">
    <div id="descoSaveStatus" style="font-size:13.5px;min-height:18px;color:var(--text-2)">${saved.rejected ? esc(t('settings.desco_rejected')) : ''}</div>
    <div style="text-align:center;margin-top:6px"><a href="#" id="descoOpenPortal" style="font-size:13px">${esc(t('settings.desco_open_portal'))}</a></div>`,
    [
      { key: 'cancel', label: t('settings.desco_cancel'), cls: 'secondary', fn: closeDialog },
      { key: 'save', label: t('settings.desco_save'), cls: '', fn: window.saveDescoLoginFromDialog }
    ]);
  const u = $('#descoUser'), p = $('#descoPass');
  [u, p].forEach(el => { if (el) el.addEventListener('keydown', e => { if (e.key === 'Enter') window.saveDescoLoginFromDialog(); }); });
  if (saved.rejected) { const st = $('#descoSaveStatus'); if (st) st.style.color = 'var(--danger, #d64545)'; }
  const link = $('#descoOpenPortal');
  if (link) link.onclick = e => { e.preventDefault(); closeDialog(); window._settingsDescoAddAccount(); };
  if (u) u.focus();
};
window.saveDescoLoginFromDialog = function() {
  const u = $('#descoUser'), p = $('#descoPass'), status = $('#descoSaveStatus');
  const user = ((u && u.value) || '').trim();
  if (status) status.style.color = '';
  if (!user) { if (status) status.textContent = t('settings.desco_user_required'); return; }
  /* The portal only ever registers an email address or a Bangla mobile
     number (its own sign-in form validates exactly that) — anything else is
     almost always the 8-digit meter/account number, which the portal turns
     down with a 401. Say so here instead of failing in the background. */
  const digits = user.replace(/[\s\-()]/g, '');
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(user);
  const isMobile = /^(?:\+?880|0)1[3-9]\d{8}$/.test(digits);
  if (!isEmail && !isMobile) {
    if (status) { status.style.color = 'var(--danger, #d64545)'; status.textContent = t('settings.desco_user_err'); }
    if (u) u.focus();
    return;
  }
  let res = null;
  try { res = JSON.parse(window.NescoBridge.saveDescoLogin(user, (p && p.value) || '') || 'null'); } catch (e) {}
  if (!res || !res.ok) { if (status) status.textContent = t('settings.desco_save_failed'); return; }
  closeDialog();
  toast(t('settings.desco_saved'));
  saveDescoSessionToCloud(); /* back the saved login up to Firebase */
  if (typeof currentView !== 'undefined' && currentView === 'settings') renderSettings();
  /* Data comes from the refresh: that refresh is what triggers the
     background re-login with the login just saved. */
  refreshAllMeters();
};
window._settingsDescoAddAccount = function() {
  try {
    if (window.NescoBridge && typeof window.NescoBridge.openDescoLogin === 'function') {
      window.NescoBridge.openDescoLogin();
      return;
    }
  } catch (e) {}
  window.open('https://prepaid.desco.org.bd/', '_blank');
};
window._settingsDescoUse = function(id) {
  try { window.NescoBridge && window.NescoBridge.setDescoActive && window.NescoBridge.setDescoActive(id); } catch (e) {}
  saveDescoSessionToCloud();
  window._settingsDescoAddAccount(); /* switching account: sign in on the portal */
  toast(t('settings.desco_switched'));
};
window._settingsDescoRemove = function(id) {
  openDialog(t('btn.remove'), `<p class="body-text">${esc(t('settings.desco_remove_confirm'))}</p>`, [
    { key: 'cancel', label: t('btn.cancel'), cls: 'secondary', fn: closeDialog },
    { key: 'remove', label: t('btn.remove'), cls: 'danger', fn: () => {
        closeDialog();
        try { window.NescoBridge && window.NescoBridge.removeDescoAccount && window.NescoBridge.removeDescoAccount(id); } catch (e) {}
        saveDescoSessionToCloud();
        toast(t('settings.desco_removed'));
        if (typeof currentView !== 'undefined' && currentView === 'settings') renderSettings();
      } }
  ]);
};
/* Native calls this after a portal login finished and the app is back in view. */
window.__descoAccountAdded = function(info) {
  toast(t('settings.desco_added', { n: (info && info.label) || '' }));
  if (typeof currentView !== 'undefined' && currentView === 'settings') renderSettings();
  saveDescoSessionToCloud(); /* back the fresh session up to Firebase */
};
window._settingsSignOut = function() {
  openDialog(t('settings.sign_out'), '<p class="body-text">Sign out from your account?</p>', [
    { key: 'cancel', label: t('btn.cancel'), cls: 'secondary', fn: closeDialog },
    { key: 'signout', label: t('settings.sign_out'), cls: 'danger', fn: () => { closeDialog(); signOut(); } }
  ]);
};
window._settingsDeleteAccount = deleteAccount;
window._settingsShare = function() {
  const url = 'https://u2l.ai/MeterManager';
  const msg = 'Check out Meter Manager – A web-based electricity meter management app that helps users monitor and track their DESCO and NESCO prepaid electricity meters in Bangladesh. It provides live meter information, usage statistics, average daily costs, and recharge history all in one convenient place.\n\nDownload: ' + url;
  if (window.NescoBridge && window.NescoBridge.shareText) {
    window.NescoBridge.shareText('Meter Manager', msg);
  } else if (navigator.share) {
    navigator.share({ title: 'Meter Manager', text: msg, url: url }).catch(() => {});
  } else {
    navigator.clipboard.writeText(msg).then(() => toast(t('settings.link_copied') || 'Link copied!')).catch(() => {});
  }
};
window._settingsDeleteAll = function() {
  if (!state.meters.length) { toast(t('home.empty.title')); return; }
  openDialog(t('settings.clear'), '<p class="body-text">' + esc(t('meter.remove_text')) + '</p>', [
    { key: 'cancel', label: t('btn.cancel'), cls: 'secondary', fn: closeDialog },
    { key: 'remove', label: t('btn.remove'), cls: 'danger', fn: () => { state.meters = []; saveMeters(); closeDialog(); renderHome(); toast(t('settings.cleared')); } }
  ]);
};
window._settingsAbout = async function(el) {
  const span = el.querySelector('span');
  if (span) span.textContent = state.settings.lang === 'bn' ? 'লোড হচ্ছে...' : 'Loading...';
  let md = await driveFetchMdByName('Meter Manager_com.mahmuduls.metermanager.md');
  if (!md) md = localStorage.getItem('cached_about_md');
  if (md) localStorage.setItem('cached_about_md', md);
  if (span) span.textContent = t('settings.about');
  if (!md) md = '## Overview\n\nMeter Manager is a web-based electricity meter management app that helps users monitor and track their DESCO and NESCO prepaid electricity meters. It provides live meter information, usage statistics, average daily costs, and recharge history in one convenient place.\n\n## Features\n\n- Check live prepaid meter balance\n- View meter information\n- Monitor average electricity cost per day\n- View total electricity usage for the current month\n- Compare usage with the previous month\n- Track daily electricity consumption\n- Track monthly electricity consumption\n- View recharge history\n- Monitor electricity usage trends\n- Simple and convenient web-based interface\n\n## Best for\n\nDESCO and NESCO prepaid electricity meter users who want to conveniently check their live balance, monitor daily and monthly electricity consumption, track average daily costs, compare usage, and review recharge history from one place.';
  let html = '<div style="text-align:center;margin-bottom:8px"><img src="icons/icon-512.png" class="about-logo" style="width:64px;height:64px;border-radius:16px"><div style="font-weight:700;font-size:15px;margin-top:2px">Meter Manager</div></div>';
  for (const line of md.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed) { html += '<div style="height:4px"></div>'; continue; }
    if (trimmed.startsWith('## ')) { html += `<div style="font-weight:700;font-size:13px;color:var(--primary);margin:6px 0 2px">${esc(trimmed.slice(3))}</div>`; }
    else if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
      const txt = trimmed.slice(2).replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
      html += `<div style="font-size:12px;line-height:1.5;margin-left:8px">• ${txt}</div>`;
    } else { html += `<div style="font-size:12px;line-height:1.5">${trimmed.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/`([^`]+)`/g, '<code style="background:var(--surface-2);padding:1px 4px;border-radius:3px">$1</code>')}</div>`; }
  }
  openDialog('', html, []);
};
window._settingsContact = async function(el) {
  const span = el.querySelector('span');
  if (span) span.textContent = state.settings.lang === 'bn' ? 'লোড হচ্ছে...' : 'Loading...';
  let md = localStorage.getItem('cached_contact_md');
  if (!md) md = await driveFetchCached('cached_contact_md', 'Contact.md');
  if (span) span.textContent = t('settings.contact');
  if (!md) { openDialog(t('settings.contact'), '<p class="body-text">' + esc(t('settings.no_contact')) + '</p>', []); return; }
  let developerName = 'Developer';
  let bio = '';
  const entries = [];
  for (const line of md.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    if (trimmed.startsWith('## ')) continue;
    const cleaned = trimmed.replace(/^[-*]\s*/, '');
    if (!cleaned.includes(':')) { if (!developerName || bio) bio += (bio ? '\n' : '') + trimmed; continue; }
    const idx = cleaned.indexOf(':');
    const label = cleaned.slice(0, idx).trim();
    const value = cleaned.slice(idx + 1).trim();
    if (!label || !value) continue;
    if (label.toLowerCase() === 'name') { developerName = value; continue; }
    if (label.toLowerCase() === 'bio' || label.toLowerCase() === 'description' || label.toLowerCase() === 'about') { bio = value; continue; }
    entries.push({ label, value });
  }
  const icons = {
    whatsapp: '<svg width="20" height="20" viewBox="0 0 24 24" fill="#25D366"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>',
    messenger: '<svg width="20" height="20" viewBox="0 0 24 24" fill="#00B2FF"><path d="M12 2C6.477 2 2 6.145 2 11.243c0 2.907 1.438 5.502 3.681 7.18V22l3.436-1.885c.915.252 1.887.385 2.883.385 5.523 0 10-4.145 10-9.257C22 6.145 17.523 2 12 2zm1.062 12.517l-2.55-2.735-4.979 2.735 5.494-5.832 2.614 2.735 4.916-2.735-5.495 5.832z"/></svg>',
    email: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>',
    github: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2A10 10 0 002 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0012 2z"/></svg>',
    facebook: '<svg width="20" height="20" viewBox="0 0 24 24" fill="#1877F2"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>',
    instagram: '<svg width="20" height="20" viewBox="0 0 24 24" fill="url(#ig)"><defs><linearGradient id="ig" x1="0" y1="24" x2="24" y2="0"><stop offset="0%" stop-color="#feda75"/><stop offset="25%" stop-color="#fa7e1e"/><stop offset="50%" stop-color="#d62976"/><stop offset="75%" stop-color="#962fbf"/><stop offset="100%" stop-color="#4f5bd5"/></linearGradient></defs><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>',
    telegram: '<svg width="20" height="20" viewBox="0 0 24 24" fill="#0088cc"><path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.479.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>',
    twitter: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>',
    mobile: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17 1.01L7 1c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.99-2-1.99zM17 19H7V5h10v14z"/></svg>',
    phone: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>',
    website: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>'
  };
  let html = `<div style="text-align:center;margin-bottom:16px"><div style="font-weight:700;font-size:22px;margin-bottom:12px">${esc(developerName)}</div>`;
  if (bio) html += `<div style="font-size:14px;line-height:1.7;color:var(--text-2);margin-bottom:16px;text-align:center">${esc(bio)}</div>`;
  html += '</div><div style="display:flex;flex-direction:column;gap:10px">';
  for (const { label, value } of entries) {
    const lower = label.toLowerCase();
    let href = value;
    if (lower.includes('whatsapp')) { const digits = value.replace(/[^0-9]/g, ''); href = digits.length >= 7 ? 'https://wa.me/' + digits : 'https://wa.me/' + value.replace(/^https?:\/\/(www\.)?(wa\.me|api\.whatsapp\.com\/send)\//, ''); }
    else if (lower.includes('messenger')) href = 'https://m.me/' + value.replace(/^https?:\/\/(www\.)?(m\.me|facebook\.com\/messages)\//, '');
    else if (lower.includes('email') || lower.includes('mail')) href = 'mailto:' + value;
    else if (lower.includes('github')) href = 'https://github.com/' + value.replace(/^https?:\/\/github\.com\//, '');
    else if (lower.includes('instagram')) href = 'https://instagram.com/' + value.replace(/^https?:\/\/(www\.)?instagram\.com\//, '');
    else if (lower.includes('facebook')) href = 'https://facebook.com/' + value.replace(/^https?:\/\/(www\.)?facebook\.com\//, '');
    else if (lower.includes('telegram')) href = 'https://t.me/' + value.replace(/^https?:\/\/t\.me\//, '');
    else if (lower.includes('twitter') || lower === 'x') href = 'https://x.com/' + value.replace(/^https?:\/\/(www\.)?(twitter|x)\.com\//, '');
    else if (lower.includes('phone') || lower.includes('mobile') || lower.includes('মোবাইল')) href = 'tel:' + value.replace(/[^0-9+]/g, '');
    else if (lower.includes('website') || lower.includes('url')) href = value.startsWith('http') ? value : 'https://' + value;
    const isPhone = lower.includes('phone') || lower.includes('mobile') || lower.includes('মোবাইল');
    const iconKey = lower.includes('messenger') ? 'messenger' : isPhone ? 'mobile' : lower.includes('instagram') ? 'instagram' : Object.keys(icons).find(k => lower.includes(k));
    html += `<a href="${esc(href)}" ${isPhone ? '' : 'target="_blank" rel="noopener"'} class="settings-box" style="text-decoration:none;display:flex;align-items:center;justify-content:center;gap:10px"><span style="display:flex;align-items:center">${iconKey ? icons[iconKey] : '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z"/></svg>'}</span><span style="text-align:center">${esc(label)}</span></a>`;
  }
  html += '</div>';
  openDialog('', html, []);
};

/* ================= app update · native Google Drive scan =================
   Update availability is decided by the native Drive scanner (the same system
   the App Store app uses): it lists the release folder in Google Drive, reads
   the newest "Meter Manager_..._vX.Y.Z_build_NNN.apk" file and compares it with
   the installed package. The browser build has no update channel, so nothing
   runs there. */
var _updateInfo = null;
var _driveScanSeq = 0;
var _driveScanCbs = {};

window.__driveUpdateResult = function (cbId, json) {
  var cb = _driveScanCbs[cbId];
  if (!cb) return;
  delete _driveScanCbs[cbId];
  var data = null;
  try { data = (typeof json === 'string') ? JSON.parse(json) : json; } catch (e) { data = null; }
  cb(data);
};

function hasNativeDriveScan() {
  return !!(window.NescoBridge && typeof window.NescoBridge.scanDriveForUpdate === 'function');
}

/* Resolves with the scanner JSON, or null when unsupported / timed out. */
function scanDriveForUpdate() {
  return new Promise(function (resolve) {
    if (!hasNativeDriveScan()) { resolve(null); return; }
    var id = 'driveupd' + (++_driveScanSeq);
    var done = false;
    var timer = setTimeout(function () {
      if (!done && _driveScanCbs[id]) { delete _driveScanCbs[id]; resolve(null); }
    }, 25000);
    _driveScanCbs[id] = function (data) {
      if (done) return;
      done = true;
      clearTimeout(timer);
      resolve(data);
    };
    try { window.NescoBridge.scanDriveForUpdate(id); }
    catch (e) { clearTimeout(timer); delete _driveScanCbs[id]; resolve(null); }
  });
}

function startUpdateDownload(info) {
  toast(t('settings.update.downloading'), false);
  // Use the Drive file ID when available, so the APK is downloaded from Google Drive
  // directly and the DownloadManager + install flow in MainActivity handles the rest.
  if (window.NescoBridge && typeof window.NescoBridge.downloadDriveUpdate === 'function') {
    if (info.fileId) {
      window.NescoBridge.downloadDriveUpdate(info.fileId, info.fileName || 'MeterManager-update.apk');
    } else if (typeof window.NescoBridge.downloadAndInstallApk === 'function' && info.downloadUrl) {
      window.NescoBridge.downloadAndInstallApk(info.downloadUrl);
    }
  } else if (typeof window.NescoBridge !== 'undefined' && typeof window.NescoBridge.downloadAndInstallApk === 'function') {
    window.NescoBridge.downloadAndInstallApk(info.downloadUrl);
  } else {
    try { location.href = info.downloadUrl; } catch (e) {}
  }
}

/* Forced (non-dismissible) update dialog — only shown when a newer build exists. */
function showForcedUpdatePopup(info) {
  // Prevent duplicate popups
  if ($('#dlg').hidden === false) return;

  state.updatingForUpdate = true;
  try { renderHome(); } catch (e) {}
  _updateInfo = info;

  /* Same markup, size and style as the Mess Manager forced update dialog:
     small icon, "Update Available" line, version line, one blue Update
     button across the card. */
  openDialog(
    '',
    `<div class="body-text" style="text-align:center; padding: 0;">
       <img src="icons/icon-512.png" alt="" class="dlg-update-icon">
       <p class="body-text" style="margin: 0; font-size: 15px; font-weight: bold;">Update Available</p>
       <p class="body-text" style="margin: 2px 0 2px 0; font-size: 12.5px; color: #64748b;">A new version (${esc(info.latestName || '')}) is available.</p>
     </div>`,
    [{
      key: 'update',
      label: 'Update',
      cls: 'primary',
      fn: function(btn) {
        btn.textContent = 'Downloading... 0%';
        /* Start download and pass a progress callback */
        startUpdateDownloadWithProgress(info, (percent) => {
          btn.textContent = percent < 100 ? 'Downloading... ' + percent + '%' : 'Installing...';
        });
      }
    }],
    false
  );
  $('#dlg').classList.add('dlg-update');

  // Disable background click for forced update
  $('#dlg').onclick = e => { if (e.target === $('#dlg')) return; };
}

function startUpdateDownloadWithProgress(info, progressCb) {
  if (window.NescoBridge && typeof window.NescoBridge.downloadAndInstallApk === 'function') {
    window.NescoBridge.downloadAndInstallApk(info.downloadUrl);
    
    // Poll for download progress
    let checkProgress = setInterval(() => {
      if (window.NescoBridge && typeof window.NescoBridge.getDownloadProgress === 'function') {
         let p = window.NescoBridge.getDownloadProgress();
         progressCb(p);
         if (p >= 100) clearInterval(checkProgress);
      } else {
         clearInterval(checkProgress);
         progressCb(100); // Simulate install transition
      }
    }, 500);
    
  } else {
    try { location.href = info.downloadUrl; } catch (e) {}
  }
}

/* True while a newer build is known, so the Settings → More row can render
   its "Update available" state (purple icon + ! badge) after a re-render. */
function _updateRowAvailable() {
  return !!(_updateInfo && _updateInfo.available);
}

function setUpdateButtonLabel(info) {
  _updateInfo = info || null;
  var btn = document.getElementById('btnUpdateApp');
  if (!btn) return;
  var avail = _updateRowAvailable();
  btn.classList.toggle('update-available', avail);
  var span = btn.querySelector('.sett-update-label');
  if (span) span.textContent = avail ? t('settings.update.available') : t('settings.update.title');
}

async function checkAppUpdate() {
  /* Never re-read localStorage here: loadState() swaps state.meters for the
     copies saved last session (old loading flags and stored error badges),
     which made the cards flash a blank/error state while the first refresh
     was still running. In-memory settings are already current. */
  /* Settings → Auto Update off: never nag on its own. Update App in Settings
     still checks on demand (window.onForcedUpdateClick). */
  if (state.settings.autoUpdate === false) { state.updatingForUpdate = false; return; }
  if (!hasNativeDriveScan()) {
    // No native scanning available (web/browser): clear flag immediately
    state.updatingForUpdate = false;
    renderHome(); // Ensure balances show
    return;
  }

  // Skip setting updatingForUpdate = true here to avoid the intermediate state
  var info = await scanDriveForUpdate();

  if (!info || !info.ok || !info.available) {
    // No update: clear flag and restore balances immediately
    state.updatingForUpdate = false;
    try { renderHome(); } catch (e) {}
    return;
  }

  // Set flag to show '--' ONLY when an update is actually found
  state.updatingForUpdate = true;
  try { renderHome(); } catch (e) {}

  setUpdateButtonLabel(info);
  showForcedUpdatePopup(info);
}

window.onForcedUpdateClick = async function() {
  if (!hasNativeDriveScan()) {
    toast(t('settings.update.android_only'), true);
    return;
  }
  toast(t('settings.update.checking'), false);
  var info = await scanDriveForUpdate();
  setUpdateButtonLabel(info);
  if (info && info.ok && info.available) {
    showForcedUpdatePopup(info);
  } else if (info && info.ok) {
    toast(t('settings.update.no_new'), true);
  } else {
    toast(t('settings.update.failed', { e: (info && info.error) || 'Drive scan failed' }), true);
  }
};

/* Header rotation (same pattern as the Mess Manager header): every 2s the brand
   block swaps between the app identity — icon + app name + tagline — and the
   signed-in user — avatar initial + time-of-day greeting + name. */
let brandSubTimer = null;
function brandGreetingKey() {
  const h = new Date().getHours();
  if (h < 12) return 'brand.gm';
  if (h < 17) return 'brand.ga';
  if (h < 21) return 'brand.ge';
  return 'brand.gn';
}
function brandUserName() {
  if (!currentUser) return '';
  return currentUser.displayName || (currentUser.email ? currentUser.email.split('@')[0] : '') || '';
}
/* Gmail (Google account) profile picture. Cached per user id so the header
   paints immediately on the next launch and while offline; every load and
   every Refresh re-reads the picture bytes so a change made in Gmail shows up
   here too (the photo URL itself never changes). */
const LS_AVATAR = 'mm.userAvatar';
var avatarFetchSeq = 0;
/* The cache-busted (or data-URL) copy used while this session is online. The
   plain URL is saved separately for the next offline launch. */
var avatarLiveSrc = '';
function gmailPhotoUrl(u) {
  if (!u) return '';
  if (typeof u.photoURL === 'string' && u.photoURL.trim()) return u.photoURL.trim();
  /* Some sessions expose the Google picture only on the provider entry. */
  const provs = Array.isArray(u.providerData) ? u.providerData : [];
  const p = provs.find(x => x && typeof x.photoURL === 'string' && x.photoURL.trim());
  return p ? p.photoURL.trim() : '';
}
function readAvatarCache() {
  try {
    const saved = JSON.parse(localStorage.getItem(LS_AVATAR) || 'null');
    if (saved && currentUser && saved.uid === currentUser.uid) return saved.src || '';
  } catch (e) {}
  return '';
}
function avatarSrc() {
  const cached = readAvatarCache();
  const base = cached || gmailPhotoUrl(currentUser);
  if (!base) return '';
  /* Online show the copy just downloaded (so a picture changed at Google shows
     immediately); offline the plain URL points at the image the WebView cached. */
  return (navigator.onLine && avatarLiveSrc) ? avatarLiveSrc : base;
}
function saveAvatarCache(uid, src) {
  try { localStorage.setItem(LS_AVATAR, JSON.stringify({ uid: uid, src: src })); } catch (e) {}
}
function setAvatar(el, initial) {
  if (!el) return;
  const src = avatarSrc();
  const img = el.querySelector('img.avatar-img');
  if (!src) {
    if (img) img.remove();
    el.textContent = initial;
    return;
  }
  if (img) {
    if (img.getAttribute('src') !== src) img.src = src;
    return;
  }
  el.textContent = '';
  const next = document.createElement('img');
  next.className = 'avatar-img';
  next.alt = '';
  next.decoding = 'async';
  next.onerror = () => { next.remove(); el.textContent = initial; };
  next.src = src;
  el.appendChild(next);
}
function avatarMarkup(initial) {
  const src = avatarSrc();
  if (!src) return esc(initial);
  const fallback = esc(initial).replace(/'/g, '&#39;');
  return `<img class="avatar-img" alt="" decoding="async" src="${esc(src)}" onerror="this.parentNode.textContent='${fallback}';this.remove();">`;
}
function updateAvatars() {
  const name = brandUserName();
  setAvatar(document.getElementById('brandAvatar'), (name || '?').charAt(0).toUpperCase());
  const sett = document.querySelector('.sett-avatar');
  if (sett) {
    const initial = currentUser ? (currentUser.displayName || currentUser.email || '?').charAt(0).toUpperCase() : '';
    setAvatar(sett, initial);
  }
}
async function refreshUserAvatar(user) {
  if (!user || !user.uid) return;
  /* Re-read the Google profile so a picture changed at Google shows up here too:
     Firebase caches the user record from the last sign-in, so its photoURL can
     be old until the user is reloaded (Mess Manager does the same). */
  if (navigator.onLine && typeof user.reload === 'function') {
    try { await user.reload(); } catch (e) {}
  }
  const fresh = (typeof auth !== 'undefined' && auth.currentUser) ? auth.currentUser : user;
  const uid = fresh.uid;
  const url = gmailPhotoUrl(fresh);
  if (!url) { avatarLiveSrc = ''; saveAvatarCache(uid, ''); updateAvatars(); return; }
  /* Save the plain URL: it is what an offline launch can load from the WebView's
     image cache. Prime that cache while we are online. */
  saveAvatarCache(uid, url);
  try { const pre = new Image(); pre.src = url; } catch (e) {}
  /* Render a cache-busted copy for this session so a picture changed at Google
     replaces the old one (Google's image CDN ignores the extra parameter). */
  const busted = url + (url.indexOf('?') === -1 ? '?' : '&') + 'cb=' + Date.now();
  avatarLiveSrc = busted;
  const seq = ++avatarFetchSeq;
  updateAvatars();
  try {
    const res = await fetch(busted, { cache: 'no-store' });
    if (res.ok) {
      const blob = await res.blob();
      if (blob && blob.size > 0 && blob.size < 500000) {
        const dataUrl = await new Promise((ok, fail) => {
          const fr = new FileReader();
          fr.onload = () => ok(String(fr.result || ''));
          fr.onerror = fail;
          fr.readAsDataURL(blob);
        });
        if (seq !== avatarFetchSeq || !currentUser || currentUser.uid !== uid) return;
        avatarLiveSrc = dataUrl;
        updateAvatars();
      }
    }
  } catch (e) { /* CORS or offline: the <img> still loads the URL directly */ }
}
function startBrandSub() {
  clearInterval(brandSubTimer);
  const appFace = document.getElementById('brandApp');
  const userFace = document.getElementById('brandUser');
  const sub = document.getElementById('brandSub');
  if (!appFace || !userFace || !sub) return;
  const name = brandUserName();
  const nameEl = document.getElementById('brandUserName');
  const greetEl = document.getElementById('brandGreet');
  const avatarEl = document.getElementById('brandAvatar');
  if (nameEl) nameEl.textContent = name;
  if (avatarEl) updateAvatars();
  sub.textContent = t('brand.sub1');
  let step = 0;
  const swap = el => {
    el.classList.remove('swap');
    void el.offsetWidth; /* restart the animation */
    el.classList.add('swap');
  };
  /* Signed out: the tagline is all there is to show, so leave it in place. */
  if (!name) {
    userFace.hidden = true;
    appFace.hidden = false;
    brandSubTimer = null;
    return;
  }
  const show = () => {
    if (step % 2 === 1) {
      if (greetEl) greetEl.textContent = t(brandGreetingKey());
      appFace.hidden = true;
      userFace.hidden = false;
      swap(userFace);
    } else {
      userFace.hidden = true;
      appFace.hidden = false;
      swap(appFace);
    }
    step += 1;
  };
  show();
  brandSubTimer = setInterval(show, 5000);
}
function applyLang() {
  langs = I18N[state.settings.lang] || I18N.en;
  document.documentElement.lang = state.settings.lang;
  document.body.style.fontFamily = state.settings.lang === 'bn' ? '"Kalpurush", "SolaimanLipi", "Inter", sans-serif' : '';
  document.title = t('app.name');
  $$('[data-i18n]').forEach(el => { el.innerHTML = t(el.dataset.i18n); });
  startBrandSub();
  renderHome();
}
function applyTheme() {
  let t1;
  if (state.settings.theme === 'system') {
    if (window._androidDarkMode !== undefined) {
      t1 = window._androidDarkMode ? 'oled' : 'light';
    } else {
      t1 = (window.NescoBridge && NescoBridge.isSystemDarkMode) ? (NescoBridge.isSystemDarkMode() ? 'oled' : 'light') : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'oled' : 'light');
    }
  } else {
    t1 = state.settings.theme;
  }
  document.documentElement.dataset.theme = t1;
  const themeColor = t1 === 'oled' ? '#000000' : t1 === 'dark' ? '#0f1218' : '#f2f4f8';
  document.querySelector('meta[name="theme-color"]').content = themeColor;
  if (window.NescoBridge && NescoBridge.setStatusBarColor) {
    NescoBridge.setStatusBarColor(themeColor);
  }
  if (window.NescoBridge && NescoBridge.saveTheme) {
    NescoBridge.saveTheme(state.settings.theme);
  }
}
async function enableNotifications() {
  if (!('Notification' in window)) { toast(t('alerts.perm'), true); return; }
  if (Notification.permission === 'granted') { toast(t('settings.perm.granted')); return; }
  const res = await Notification.requestPermission();
  if (res !== 'granted') toast(t('alerts.perm'), true);
}
let alertTimer = null, autoTimer = null, autoBusy = false;
function scheduleAlerts() {
  clearInterval(alertTimer);
  if (!state.settings.alerts) return;
  alertTimer = setInterval(checkAlerts, state.settings.alertFreq * 60000);
}
function scheduleAutoRefresh() {
  clearInterval(autoTimer);
  if (!state.settings.autoRefresh) return;
  autoTimer = setInterval(() => {
    if (autoBusy) return;
    autoBusy = true;
    refreshAllMeters().then(() => { autoBusy = false; renderHome(); });
  }, state.settings.autoFreq * 1000);
}
async function checkAlerts() {
  for (const m of state.meters) {
    const b = balanceOf(m);
    if (b !== null && b < state.settings.alertThreshold && !m._alerted) {
      m._alerted = true; saveMeters();
      notify(t('alerts.title'), t('alerts.body', { n: m.accountNo || m.consumerNo, b: fmtBdt(b) }));
    } else if (b !== null && b >= state.settings.alertThreshold) {
      m._alerted = false;
    }
  }
}

/* ================= auth ================= */
var currentUser = null;
function showAuthScreen(screenId) {
  ['auth-screen', 'auth-login-screen', 'auth-register-screen', 'auth-forgot-screen'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.display = id === screenId ? '' : 'none';
  });
  const appEl = document.getElementById('app');
  if (appEl) appEl.style.display = 'none';
}
function showApp() {
  ['auth-screen', 'auth-login-screen', 'auth-register-screen', 'auth-forgot-screen'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.display = 'none';
  });
  const appEl = document.getElementById('app');
  if (appEl) appEl.style.display = '';
}
function hideSplash(immediate) {
  const elapsed = (typeof performance !== 'undefined') ? performance.now() : 1000;
  /* Short floor: avoids a one-frame flash of the login screen on a very fast
     load without holding the splash on screen during a quick start. */
  const wait = immediate ? 0 : Math.max(0, 120 - elapsed);
  setTimeout(() => {
    const splash = document.getElementById('splash-screen');
    if (splash && !splash.classList.contains('hidden')) {
      splash.classList.add('hidden');
      setTimeout(() => splash.remove(), 400);
    }
    try {
      if (window.NescoBridge && typeof window.NescoBridge.hideSplash === 'function') window.NescoBridge.hideSplash();
    } catch {}
  }, wait);
}
function initAuth() {
  const byId = id => document.getElementById(id);
  const bind = (id, evt, fn) => { const el = byId(id); if (el) el.addEventListener(evt, fn); };
  bind('authShowLogin', 'click', () => showAuthScreen('auth-login-screen'));
  bind('authShowRegister', 'click', () => showAuthScreen('auth-register-screen'));
  bind('forgotPasswordBtn', 'click', () => showAuthScreen('auth-forgot-screen'));
  bind('loginToRegister', 'click', () => showAuthScreen('auth-register-screen'));
  bind('registerToLogin', 'click', () => showAuthScreen('auth-login-screen'));
  bind('loginBtn', 'click', () => emailLogin());
  bind('registerBtn', 'click', () => emailRegister());
  bind('sendResetBtn', 'click', () => sendResetEmail());
  bind('authGoogleLogin', 'click', () => googleLogin());
  bind('loginGoogleBtn', 'click', () => googleLogin());
  bind('registerGoogleBtn', 'click', () => googleLogin());
}
async function emailLogin() {
  const email = document.getElementById('loginEmail').value.trim();
  const pass = document.getElementById('loginPassword').value;
  if (!email || !pass) { toast(t('auth.fill_all') || 'Fill all fields', true); return; }
  const btn = document.getElementById('loginBtn');
  btn.disabled = true; const orig = btn.textContent; btn.textContent = '...';
  try {
    await auth.signInWithEmailAndPassword(email, pass);
  } catch (e) {
    let m = e.message;
    if (e.code === 'auth/invalid-credential' || e.code === 'auth/user-not-found' || e.code === 'auth/wrong-password') {
      try {
        const methods = await auth.fetchSignInMethodsForEmail(email);
        if (methods && methods.includes('google.com') && !methods.includes('password')) m = 'This account was created with Google. Use "Login with Google".';
        else m = 'Incorrect email or password. Check your password or use "Forgot Password?".';
      } catch { m = 'Incorrect email or password. Check your password or use "Forgot Password?".'; }
    }
    toast(m, true);
  } finally { btn.disabled = false; btn.textContent = orig; }
}
async function emailRegister() {
  const name = document.getElementById('regName').value.trim();
  const email = document.getElementById('regEmail').value.trim();
  const pass = document.getElementById('regPassword').value;
  if (!name || !email || !pass) { toast('Fill all fields', true); return; }
  if (pass.length < 6) { toast('Password min 6 chars', true); return; }
  const btn = document.getElementById('registerBtn');
  btn.disabled = true; const orig = btn.textContent; btn.textContent = '...';
  try {
    const c = await auth.createUserWithEmailAndPassword(email, pass);
    await c.user.updateProfile({ displayName: name });
    await db.ref('users/' + c.user.uid).set({ name: name, email: email, createdAt: Date.now() });
  } catch (e) {
    let m = e.message;
    if (e.code === 'auth/email-already-in-use') m = 'Already registered. Please log in.';
    toast(m, true);
  } finally { btn.disabled = false; btn.textContent = orig; }
}
let _googleAuthInProgress = false;
async function googleLogin() {
  if (_googleAuthInProgress) return;
  _googleAuthInProgress = true;
  const btns = document.querySelectorAll('.auth-btn-google');
  btns.forEach(b => { b.disabled = true; });
  try {
    const provider = new firebase.auth.GoogleAuthProvider();
    const isAndroid = !!(window.NescoBridge && typeof window.NescoBridge.shareText === 'function');
    if (isAndroid) {
      NescoBridge.googleSignIn();
      return;
    }
    const c = await auth.signInWithPopup(provider);
    const s = await db.ref('users/' + c.user.uid).once('value');
    if (!s.exists()) await db.ref('users/' + c.user.uid).set({ name: c.user.displayName, email: c.user.email, createdAt: Date.now() });
  } catch (e) {
    let m = e.message || 'Google login failed';
    if (e.code === 'auth/popup-closed-by-user') m = 'Cancelled';
    else if (e.code === 'auth/popup-blocked') m = 'Popup blocked. Allow popups for this site.';
    toast(m, true);
  } finally { btns.forEach(b => { b.disabled = false; }); _googleAuthInProgress = false; }
}
window.onGoogleSignInResult = async function(idToken, email) {
  hideSplash(true);
  if (_googleAuthInProgress) return;
  if (currentUser) return;
  _googleAuthInProgress = true;
  const btns = document.querySelectorAll('.auth-btn-google');
  btns.forEach(b => { b.disabled = true; });
  try {
    /* The native Google sign-in activity has already shown Google's own consent
       screen by the time this callback fires, so sign in immediately — no in-app
       imitation of Google's consent UI. */
    if (!idToken) { toast('Google sign-in cancelled', true); return; }
    const credential = firebase.auth.GoogleAuthProvider.credential(idToken);
    const c = await auth.signInWithCredential(credential);
    const s = await db.ref('users/' + c.user.uid).once('value');
    if (!s.exists()) await db.ref('users/' + c.user.uid).set({ name: c.user.displayName, email: c.user.email, createdAt: Date.now() });
  } catch (e) {
    toast(e.message || 'Google login failed', true);
  } finally {
    btns.forEach(b => { b.disabled = false; });
    _googleAuthInProgress = false;
  }
};
async function sendResetEmail() {
  const email = document.getElementById('resetEmail').value.trim();
  if (!email) { toast('Enter email', true); return; }
  try {
    await auth.sendPasswordResetEmail(email);
    toast('Reset link sent!');
    setTimeout(() => showAuthScreen('auth-login-screen'), 2000);
  } catch (e) { toast(e.message, true); }
}
function showResetPasswordDialog() {
  if (!currentUser) return;
  openDialog(t('settings.reset_password') || 'Reset password',
    '<p class="body-text">A password reset link will be sent to <strong>' + esc(currentUser.email) + '</strong>.</p>' +
    '<p style="color:var(--danger);font-size:13px;margin-top:8px">It can take a few minutes and may land in your Spam / Junk folder — please check there too.</p>',
    [
      { key: 'cancel', label: t('btn.cancel') || 'Cancel', cls: 'secondary', fn: closeDialog },
      { key: 'send', label: t('auth.send_reset') || 'Send link', cls: '', fn: () => {
        closeDialog();
        auth.sendPasswordResetEmail(currentUser.email)
          .then(() => toast(t('auth.reset_sent') || 'Reset link sent!'))
          .catch(e => toast(e.message, true));
      }}
    ]);
}
async function signOut() {
  try { localStorage.setItem(LS_SIGNED_IN, '0'); } catch (e) {}
  try { await auth.signOut(); } catch {}
}
async function deleteAccount() {
  if (!currentUser) return;
  openDialog(t('settings.delete_account'), '<p class="body-text">This will permanently delete your account and all saved meters.</p>', [
    { key: 'cancel', label: t('btn.cancel'), cls: 'secondary', fn: closeDialog },
    { key: 'delete', label: t('settings.delete_account'), cls: 'danger', fn: async () => {
      closeDialog();
      try {
        await db.ref('users/' + currentUser.uid).remove();
        await currentUser.delete();
      } catch (e) { toast(e.message, true); }
    }}
  ]);
}

/* ================= cloud sync ================= */
async function loadFromCloud() {
  if (!currentUser) return;
  try {
    const snap = await db.ref('users/' + currentUser.uid + '/meters').once('value');
    const cloudMeters = snap.val();
    console.log('Cloud load', currentUser.uid, '->', Array.isArray(cloudMeters) ? cloudMeters.length : (cloudMeters ? Object.keys(cloudMeters).length : 0), 'meter(s)');
    if (cloudMeters && Array.isArray(cloudMeters) && cloudMeters.length > 0) {
      /* Merge, never replace: the first refresh may already be running on the
         objects in memory, and swapping in a new array would discard the
         values it just fetched (and repaint the older saved copy). */
      const keyOf = m => m.provider + '|' + (m.provider === 'nesco'
        ? (m.consumerNo || '') : (m.accountNo || m.meterNo || m.accountId || ''));
      const liveById = new Map(state.meters.map(m => [m.id, m]));
      const liveByKey = new Map(state.meters.map(m => [keyOf(m), m]));
      const covered = new Set();
      const merged = [];
      const added = [];
      cloudMeters.forEach(cm => {
        if (!cm) return;
        if (!cm.id) { merged.push(cm); return; }
        const live = liveById.get(cm.id) || liveByKey.get(keyOf(cm));
        if (live) {
          merged.push(live);
          covered.add(live);
        } else {
          merged.push(cm);
          added.push(cm);
        }
      });
      /* Keep meters this device has but the cloud copy doesn't yet. */
      state.meters.forEach(m => { if (!covered.has(m)) merged.push(m); });
      state.meters = merged;
      saveMeters();
      /* Meters only the cloud had (added on another device) need live values. */
      if (added.length) {
        added.forEach(m => { m.loading = true; m.err = null; });
        renderHome();
        await Promise.all(added.map(m => refreshMeter(m, { silent: true, tries: 1 })));
        saveMeters();
        renderHome();
      }
    } else if (state.meters.length > 0) {
      await saveToCloud();
    }
  } catch (e) {
    console.warn('Cloud load failed, using local:', e);
  }
}
async function saveToCloud() {
  if (!currentUser) return;
  try {
    await db.ref('users/' + currentUser.uid + '/meters').set(state.meters);
    console.log('Cloud saved', state.meters.length, 'meter(s) for', currentUser.uid, 'first bal=', state.meters[0] ? state.meters[0].balance : '-');
  } catch (e) {
    console.warn('Cloud save failed:', e);
  }
}
async function loadSettingsFromCloud() {
  if (!currentUser) return;
  try {
    const snap = await db.ref('users/' + currentUser.uid + '/settings').once('value');
    const cloud = snap.val();
    if (cloud && typeof cloud === 'object') {
      state.settings = Object.assign({}, state.settings, cloud);
      normalizeUsageDefaults();
      saveSettings();
    }
  } catch (e) {}
}
async function saveSettingsToCloud() {
  if (!currentUser) return;
  try {
    await db.ref('users/' + currentUser.uid + '/settings').set(state.settings);
  } catch (e) {}
}

/* ================= DESCO session cloud backup =================
   The session is still USED natively (SharedPreferences + cookie jar);
   Firebase keeps a backup copy under users/{uid}/desco so a refresh,
   reinstall, or new device restores it automatically. The saved portal
   credentials ride along inside each account, which is what lets the app
   sign back in by itself whenever DESCO expires the session server-side.
   Every local change pushes, boot pulls — newest updatedAt wins. An empty
   cloud copy is never imported (importDescoState also refuses empty
   lists), so a missing backup can never wipe a working local session.
   Android only: the session originates in the native WebView and the web
   build can't reach the DESCO API anyway (portal CORS). */
function descoBridge() {
  return (window.NescoBridge &&
    typeof window.NescoBridge.exportDescoState === 'function' &&
    typeof window.NescoBridge.importDescoState === 'function') ? window.NescoBridge : null;
}
async function saveDescoSessionToCloud() {
  const b = descoBridge();
  if (!b || !currentUser) return;
  try {
    const local = JSON.parse(b.exportDescoState() || '{}');
    await db.ref('users/' + currentUser.uid + '/desco').set({
      accounts: local.accounts || [],
      activeId: local.activeId || '',
      updatedAt: local.updatedAt || Date.now()
    });
  } catch (e) { console.warn('DESCO cloud save failed:', e); }
}
/* True when this device already has a native DESCO session, so a refresh can
   start immediately without waiting for the cloud backup to be imported. */
function hasLocalDescoSession() {
  const b = descoBridge();
  if (!b) return true;
  try {
    const s = JSON.parse(b.exportDescoState() || '{}');
    return !!(s && Array.isArray(s.accounts) && s.accounts.length);
  } catch (e) { return true; }
}
async function loadDescoSessionFromCloud() {
  const b = descoBridge();
  if (!b || !currentUser) return;
  try {
    const local = JSON.parse(b.exportDescoState() || '{}');
    const localAt = local.updatedAt || 0;
    const snap = await db.ref('users/' + currentUser.uid + '/desco').once('value');
    const cloud = snap.val();
    const cloudAt = (cloud && cloud.updatedAt) || 0;
    if (cloudAt > localAt) {
      b.importDescoState(JSON.stringify(cloud));
      return true;
    } else if (localAt > cloudAt) {
      await saveDescoSessionToCloud(); /* local is newer — refresh the backup */
    }
  } catch (e) { console.warn('DESCO cloud load failed:', e); }
}

/* ================= PWA ================= */
window.__pp = { get state() { return state; }, refreshMeter, probeSystemType, apiGet, t, DESCO };
function registerSw() {
  if (!('serviceWorker' in navigator)) return;
  navigator.serviceWorker.register('service-worker.js')
    /* Ask for a fresh worker on every start and every return to the app, so a
       newly published shell is ready on the next launch (the cache-first
       worker otherwise keeps serving the copy it already has). */
    .then(reg => { try { reg.update(); } catch (e) {} })
    .catch(() => { /* offline optional */ });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'visible') return;
    navigator.serviceWorker.getRegistration().then(reg => { if (reg) reg.update(); }).catch(() => {});
  });
}

/* ================= boot ================= */
function dailyCacheCleanup() {
  const today = new Date().toISOString().slice(0, 10);
  const lastCleanup = localStorage.getItem('last_cache_cleanup');
  if (lastCleanup === today) return;
  localStorage.removeItem('cached_about_md');
  localStorage.removeItem('cached_contact_md');
  localStorage.setItem('last_cache_cleanup', today);
}
async function boot() {
  loadState();
  /* One loading state until the first refresh ends. */
  state.starting = true;
  /* Theme first: painting the first frame with the saved theme avoids a flash
     and a full repaint right after start. */
  applyTheme();
  
  /* Initial load: Set m.loading = true
     to show "--" and "Updating..." (Step 1/3) */
  state.updatingForUpdate = false;
  state.meters.forEach(m => { m.loading = true; m.err = null; });
  renderHome();
  
  /* LOCAL is already the default persistence; awaiting its IndexedDB write only
     delays the auth listener below, so fire it in the background instead. */
  try { auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL).catch(() => {}); } catch {}
  try {
    const rq = new URLSearchParams(location.search).get('r');
    if (rq) { try { sessionStorage.setItem('mm_deeplink', rq); } catch (e) {} }
    else {
      const dm = location.pathname.match(/\/(desco|nesco)\/([^/]+)\/?$/i);
      if (dm) { try { sessionStorage.setItem('mm_deeplink', dm[1].toLowerCase() + '/' + dm[2]); } catch (e) {} }
    }
  } catch (e) {}
  dailyCacheCleanup();
  initUi();
  initAuth();
  registerSw();
  let authResolved = false;
  let loginTimer = null;
  let signedInHint = null;
  try { signedInHint = localStorage.getItem(LS_SIGNED_IN); } catch (e) {}
  /* Start the first live refresh right away from the saved meters: it only
     needs local data and the native bridge, so it must not wait for Firebase
     to restore the session or for the cloud copy to arrive. Auth + cloud load
     run alongside it instead of adding ~2s in front of it. */
  let firstRefresh = null;
  const endStarting = () => { if (!state.starting) return; state.starting = false; renderHome(); };
  if (signedInHint === '1' && state.meters.length &&
      (hasLocalDescoSession() || !state.meters.some(m => m.provider === 'desco'))) {
    firstRefresh = refreshAllMeters();
    firstRefresh.then(endStarting, endStarting);
  }
  /* Safety cap: a slow portal lookup must not keep the cards blank for long.
     After 8s the saved values show, and the update continues. */
  setTimeout(() => { if (state.starting) { state.starting = false; renderHome(); } }, 8000);
  /* Fast start: a device that already had a session and has cached meters
     shows the home screen at once, instead of holding the splash until
     Firebase restores the session. The auth callback below re-renders with
     live account data, or shows the login screen if the session is gone. */
  if (signedInHint === '1' && state.meters.length) {
    applyLang();
    showApp();
    setHeaderHidden(false);
    $('#view-home').style.display = '';
    $('#view-settings').style.display = 'none';
    renderHome();
    hideSplash();
  }
  let accountStarted = false;
  auth.onAuthStateChanged(async (user) => {
    if (user) {
      authResolved = true;
      try { localStorage.setItem(LS_SIGNED_IN, '1'); } catch (e) {}
      if (loginTimer) { clearTimeout(loginTimer); loginTimer = null; }
      currentUser = user;
      refreshUserAvatar(user);
      /* Firebase can repeat this callback (token restore, token refresh).
         Run the cloud load and the first refresh only once, so the cards
         keep one loading state instead of starting a second one. */
      if (accountStarted) { renderHome(); return; }
      accountStarted = true;
      showApp();
      applyLang();
      showView('home');
      renderHome();
      hideSplash();
      /* Cloud restore runs alongside the refresh that already started above.
         loadFromCloud merges into the live meter objects instead of replacing
         them, so values the in-flight refresh produces are never thrown away. */
      const descoJob = loadDescoSessionFromCloud();
      const needsDescoImport = state.meters.some(m => m.provider === 'desco') && !hasLocalDescoSession();
      Promise.all([loadFromCloud(), loadSettingsFromCloud(), descoJob])
        .then(async ([, , imported]) => {
          applyTheme();
          applyLang();
          /* The refresh above may have used an older local DESCO session. If the
             cloud copy was newer and just replaced it, retry a DESCO refresh
             that failed so the fresh session gets used. */
          if (!imported || !firstRefresh) return;
          await firstRefresh;
          const retry = state.meters.filter(m => m.provider === 'desco' && m.err && !m.loading);
          if (!retry.length) return;
          retry.forEach(m => { m.loading = true; m.err = null; });
          renderHome();
          await Promise.all(retry.map(m => refreshMeter(m, { silent: true, tries: 1 })));
          saveMeters();
          renderHome();
        })
        .catch(() => {});
      if (!firstRefresh) {
        /* No early refresh (signed-out hint / no local DESCO session): start it
           now. When the session only exists in the cloud, import it first so
           the DESCO refresh can succeed. */
        if (needsDescoImport) { try { await descoJob; } catch (e) {} }
        state.meters.forEach(m => { m.loading = true; m.err = null; });
        renderHome();
        firstRefresh = refreshAllMeters();
        firstRefresh.then(endStarting, endStarting);
      }
      openSharedMeter();
      scheduleAlerts();
      scheduleAutoRefresh();
    } else if (authResolved) {
      currentUser = null;
      accountStarted = false;
      state.starting = false;
      hideSplash();
      try { if (!(await openSharedMeter())) showAuthScreen('auth-screen'); }
      catch (e) { showAuthScreen('auth-screen'); }
    } else {
      /* First null may fire before the saved session restores — wait briefly
         (keep splash) instead of flashing the login screen on every refresh. */
      if (loginTimer) clearTimeout(loginTimer);
      /* 400ms: enough for a restored session to arrive from IndexedDB, and a
         cold start no longer sits on the splash for an extra second.
         A device already known to be signed out has nothing to restore, so it
         skips the pause entirely and opens straight away. */
      loginTimer = setTimeout(async () => {
        loginTimer = null;
        if (currentUser) return;
        authResolved = true;
        currentUser = null;
        try { localStorage.setItem(LS_SIGNED_IN, '0'); } catch (e) {}
        hideSplash();
        try { if (!(await openSharedMeter())) showAuthScreen('auth-screen'); }
        catch (e) { showAuthScreen('auth-screen'); }
      }, signedInHint === '0' ? 0 : 400);
    }
  });
  if (window.NescoBridge && typeof window.NescoBridge.getPendingGoogleToken === 'function') {
    const pendingToken = window.NescoBridge.getPendingGoogleToken();
    if (pendingToken && typeof window.onGoogleSignInResult === 'function') {
      const pendingEmail = (typeof window.NescoBridge.getPendingGoogleEmail === 'function')
        ? window.NescoBridge.getPendingGoogleEmail() : '';
      window.onGoogleSignInResult(pendingToken, pendingEmail);
      if (typeof window.NescoBridge.clearPendingGoogleToken === 'function') {
        window.NescoBridge.clearPendingGoogleToken();
      }
    }
  }
  try { await db.enablePersistence({ synchronizeTabs: true }); } catch {}
  /* Check for a newer APK only after the first frame is on screen, so the
     native drive scan does not compete with the start-up work. */
  requestAnimationFrame(() => setTimeout(checkAppUpdate, 0));
}
document.addEventListener('DOMContentLoaded', boot);

/* ================= Pull-to-refresh ================= */
(function() {
  let startY = 0, pulling = false;
  const home = document.getElementById('view-home');
  if (!home) return;
  const pill = document.createElement('div');
  pill.className = 'pull-refresh-indicator';
  pill.innerHTML = '<svg class="pull-refresh-icon" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.65 6.35A7.95 7.95 0 0 0 12 4a8 8 0 1 0 7.73 10h-2.08A6 6 0 1 1 12 6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"/></svg><span class="pull-refresh-text"></span>';
  document.body.appendChild(pill);
  const label = pill.querySelector('.pull-refresh-text');
  const show = y => { pill.style.transform = 'translateX(-50%) translateY(' + y + 'px)'; };
  const hide = () => { pill.classList.remove('spinning'); show(-70); };
  /* The page scrolls on <body>, not on #view-home, so the old home.scrollTop
     check was always 0 and any upward swipe (even from the bottom of the list)
     started a refresh. Read the real page offset instead. */
  const pageTop = () => Math.max(
    window.scrollY || 0,
    document.documentElement ? document.documentElement.scrollTop : 0,
    document.body ? document.body.scrollTop : 0
  );
  home.addEventListener('touchstart', e => {
    /* A pull can only begin with the list already at the very top and no
       update in flight; every other touch is a normal scroll. */
    pulling = pageTop() <= 0 && !state.starting && !state.meters.some(m => m.loading);
    if (pulling) startY = e.touches[0].clientY;
    else hide();
  }, { passive: true });
  home.addEventListener('touchmove', e => {
    if (!pulling) return;
    /* The page scrolled during this gesture: it is a scroll, not a pull. It
       must not turn into a refresh when the finger comes back to the top. */
    if (pageTop() > 0) { pulling = false; hide(); return; }
    const dy = e.touches[0].clientY - startY;
    if (dy <= 0) { hide(); return; }
    label.textContent = t('home.pull_refresh');
    show(Math.min(dy * 0.45, 44) - 62);
    if (dy > 80) {
      pulling = false;
      label.textContent = t('home.refreshing');
      pill.classList.add('spinning');
      show(14);
      refreshAllMeters().then(() => { renderHome(); checkAppUpdate(); hide(); });
    }
  }, { passive: true });
  const stopPull = () => { if (pulling) { pulling = false; hide(); } };
  home.addEventListener('touchend', stopPull, { passive: true });
  home.addEventListener('touchcancel', stopPull, { passive: true });
})();


