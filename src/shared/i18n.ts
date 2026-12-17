import type { SourceStatus } from './types/metrics'
import type { AppLanguage, ShortcutAction, WidgetType } from './types/settings'

export interface AppStrings {
  settingsWindowTitle: string
  settingsHeaderSuffix: string
  loading: string
  statusText: Record<SourceStatus['state'], string>
  sourceNames: Record<string, string>
  widgetLabels: Record<WidgetType, string>
  tray: {
    tooltip: string
    hideOverlay: string
    showOverlay: string
    enterEditMode: string
    lockOverlay: string
    markLap: string
    resetRide: string
    openSettings: string
    quit: string
  }
  watcher: {
    message: string
    detail: string
    btnLaunch: string
    btnDecline: string
    btnAlwaysAuto: string
  }
  editToolbar: {
    editMode: string
    hint: string
    lap: string
    settings: string
    lockPrefix: string
  }
  athlete: {
    title: string
    description: string
    weight: string
    wPrime: string
    rangeSep: string
  }
  overlay: {
    title: string
    description: string
    enterEditMode: string
    lock: string
    display: string
    primaryDisplay: string
    primarySuffix: string
    gridSnap: string
    noSnap: string
    launchBehavior: string
    launchAsk: string
    launchAuto: string
    launchAlways: string
    fontFamily: string
    fontDefault: string
    fontHelvetica: string
    fontSans: string
    fontMono: string
    fontSerif: string
    currentStatus: string
    statusEdit: string
    statusLocked: string
    autoCloseTitle: string
    autoCloseDesc: string
    quitOnCloseTitle: string
    quitOnCloseDesc: string
    runAtLoginTitle: string
    runAtLoginDesc: string
  }
  widgets: {
    title: string
    description: string
    editLayout: string
    resetLayout: string
    bgOpacity: string
    fontScale: string
    defaultBtn: string
    posSizeLabel: string
    customLabelLabel: string
    customLabelPlaceholder: string
    rideStatsItemsLabel: string
    mapTrailLabel: string
    showElevationLabel: string
    trailFull: string
    trail5m: string
    trail3m: string
    trailOff: string
    bulkLabel: string
    showAll: string
    transparentBg: string
    defaultBg: string
  }
  shortcuts: {
    title: string
    description: string
    labels: Record<ShortcutAction, string>
    errUnsupported: string
    errNeedModifier: string
    recordingHint: string
    notSet: string
    registered: string
  }
  dataSource: {
    title: string
    description: string
    lap: string
    resetRide: string
    modeLabel: string
    modeLive: string
    emailLabel: string
    passwordLabel: string
    playerIdLabelPrefix: string
    notDetected: string
    connectBtn: string
    infoNotePrefix: string
    infoNoteMiddle: string
    infoNoteSuffix: string
    debugLogs: string
    hideLogs: string
    showLogs: string
    openLogFolder: string
    clearLogs: string
    noLogs: string
    cells: {
      power: string
      power3s: string
      power5s: string
      power1m: string
      power5m: string
      power20m: string
      np: string
      wkg: string
      hr: string
      cadence: string
      rideTime: string
    }
  }
  map: {
    toggleHeading: string
    recenter: string
    toggleFollow: string
    zoomIn: string
    zoomOut: string
    reloadRoute: string
  }
}

const JA: AppStrings = {
  settingsWindowTitle: 'ZOverlay 設定',
  settingsHeaderSuffix: '設定',
  loading: '読み込み中…',
  statusText: {
    idle: '待機中',
    connecting: '接続中',
    connected: '受信中',
    error: 'エラー',
    stopped: '停止'
  },
  sourceNames: {
    'zwift-api': 'Zwift ライブ通信 (Relay API)',
    'zwift-udp': 'ローカル UDP 受信',
    'sauce-ws': 'Sauce4Zwift ローカル API',
    'zwift-log': 'Zwift ローカル自動連携',
    'zwift-fit-replay': 'Zwift 実ライドリプレイ',
    mock: 'モックデータ',
    none: '未接続'
  },
  widgetLabels: {
    power: 'パワー',
    power3s: '3秒平均パワー',
    power5s: '5秒ベストパワー (5s Best)',
    power1m: '1分ベストパワー (1m Best)',
    power5m: '5分ベストパワー (5m Best)',
    power20m: '20分ベストパワー (20m Best)',
    normalizedPower: 'Normalized Power (NP)',
    rideStats: 'Ride Stats (まとめ表示)',
    wkg: 'W/kg',
    heartRate: '心拍数',
    cadence: 'ケイデンス',
    powerZone: 'パワーゾーン',
    lap: 'ラップ / インターバル',
    groups: 'グループギャップ (Mind the Gap)',
    map: 'インタラクティブマップ',
    wbal: "W'bal タコメーター",
    workoutGraph: 'ワークアウト & パワー/心拍グラフ'
  },
  tray: {
    tooltip: 'ZOverlay (バックグラウンド待機中 / クリックで設定)',
    hideOverlay: 'オーバーレイを隠す（待機状態にする）',
    showOverlay: 'オーバーレイを表示する',
    enterEditMode: '編集モードにする',
    lockOverlay: 'ロックする（クリックスルー）',
    markLap: 'ラップ',
    resetRide: 'ライドをリセット',
    openSettings: '設定を開く',
    quit: '終了'
  },
  watcher: {
    message: 'Zwift の起動を検出しました。\nZOverlay を起動（表示）しますか？',
    detail:
      '「起動する」を選ぶとオーバーレイを表示して Zwift への接続を開始します。\n（Zwift 終了時にはオーバーレイも自動的にオフになります）',
    btnLaunch: '起動する（はい）',
    btnDecline: '今回は起動しない（いいえ）',
    btnAlwaysAuto: '今後は毎回自動で起動する'
  },
  editToolbar: {
    editMode: '編集モード',
    hint: 'ウィジェットをドラッグで移動、右下をつまんでリサイズ',
    lap: 'ラップ',
    settings: '設定',
    lockPrefix: 'ロック'
  },
  athlete: {
    title: 'アスリート',
    description: 'W/kg とパワーゾーン、W\'bal の計算に使用します。入力欄からフォーカスを外すと保存されます。',
    weight: '体重',
    wPrime: "W' (無酸素仕事容量)",
    rangeSep: '〜'
  },
  overlay: {
    title: 'オーバーレイ',
    description:
      'Zwift は「ボーダーレスウィンドウ」または「ウィンドウ」モードで起動してください（排他的フルスクリーンでは重ねて表示できません）。',
    enterEditMode: '編集モードにする',
    lock: 'ロックする',
    display: '表示するディスプレイ',
    primaryDisplay: 'プライマリディスプレイ',
    primarySuffix: '・プライマリ',
    gridSnap: 'グリッド間隔（編集時のスナップ）',
    noSnap: 'スナップなし',
    launchBehavior: 'Zwift 起動時の動作',
    launchAsk: 'Zwift 起動時にオーバーレイを起動するか確認する (Ask)',
    launchAuto: 'Zwift 起動時に自動でオーバーレイを表示する',
    launchAlways: '常にオーバーレイを表示する（Zwift 未起動時も表示）',
    fontFamily: 'HUD フォント',
    fontDefault: 'Zwift 風スポーツ (Bahnschrift / 游ゴシック・標準)',
    fontHelvetica: 'Helvetica / 游ゴシック',
    fontSans: 'モダンゴシック (Segoe UI / メイリオ)',
    fontMono: '等幅デジタル (Consolas / BIZ UDゴシック)',
    fontSerif: 'クラシック明朝 (Georgia / 游明朝)',
    currentStatus: '現在:',
    statusEdit: '編集モード',
    statusLocked: 'ロック中（クリックスルー）',
    autoCloseTitle: 'Zwift アプリ（ZwiftApp.exe）終了時にオーバーレイも自動的にオフにする',
    autoCloseDesc:
      'ON にすると、ライドを終えて Zwift 本体を閉じた瞬間にオーバーレイと設定ウィンドウを自動的にオフ（非表示の待機状態）に切り替えます。',
    quitOnCloseTitle: '設定ウィンドウを閉じたときにアプリ（Electron）自体も終了する',
    quitOnCloseDesc:
      'ON にすると、設定ウィンドウの × ボタンで閉じたときにオーバーレイごとアプリを完全に終了します（OFF の場合はシステムトレイに常駐してオーバーレイを継続します）。',
    runAtLoginTitle: 'Windows ログオン時にバックグラウンド（システムトレイ）で自動待機する',
    runAtLoginDesc:
      'ON にすると Windows スタートアップとデスクトップにショートカットが作成され、普段は画面に何も出さずトレイで静かに待機します。'
  },
  widgets: {
    title: 'ウィジェット',
    description:
      '表示の ON/OFF、位置 (X/Y) とサイズ (W/H) の 1px 単位の微調整、背景の不透明度、文字サイズを設定します（編集モード中は矢印キーでも 1px 単位で移動できます）。',
    editLayout: '配置を編集',
    resetLayout: '配置をリセット',
    bgOpacity: '背景の不透明度',
    fontScale: '文字サイズ',
    defaultBtn: '既定値',
    posSizeLabel: '位置・サイズ微調整 (px):',
    customLabelLabel: '表示ラベル:',
    customLabelPlaceholder: '空欄で既定値',
    rideStatsItemsLabel: '表示する項目:',
    mapTrailLabel: '走行軌跡表示:',
    showElevationLabel: '断面プロファイルを表示',
    trailFull: 'ライド全体を表示',
    trail5m: '直近 5 分のみ表示',
    trail3m: '直近 3 分のみ表示',
    trailOff: '軌跡を表示しない',
    bulkLabel: '一括設定:',
    showAll: 'すべて表示',
    transparentBg: '背景を透明に',
    defaultBg: '背景を標準に'
  },
  shortcuts: {
    title: 'グローバルショートカット',
    description: 'Zwift の操作中でも有効です。ボタンをクリックしてから新しいキーの組み合わせを押してください。',
    labels: {
      toggleMode: 'ロック / 編集モードの切替',
      toggleOverlay: 'オーバーレイの表示 / 非表示',
      markLap: 'ラップを切る',
      openSettings: '設定画面を開く'
    },
    errUnsupported: 'このキーは使用できません',
    errNeedModifier: 'Ctrl / Alt / Shift のいずれかと組み合わせてください',
    recordingHint: 'キーを押してください…（Esc で取消）',
    notSet: '未設定',
    registered: '登録済み'
  },
  dataSource: {
    title: 'データソース / ライド',
    description: 'Zwift ライブ通信（Sauce 方式の Relay API / Protobuf 取得）でリアルタイムの走行データと周囲ライダー情報を取得します。',
    lap: 'ラップ',
    resetRide: 'ライドをリセット',
    modeLabel: 'データ取得モード',
    modeLive: 'Zwift ライブ通信 (Relay API / 遅延ゼロ)',
    emailLabel: '観戦用 Zwift メールアドレス',
    passwordLabel: 'パスワード',
    playerIdLabelPrefix: '対象 Player ID（空欄で自動:',
    notDetected: '未検出',
    connectBtn: '接続する',
    infoNotePrefix:
      'Sauce for Zwift と同じ方式です。観戦用（Monitor）のサブアカウント（課金不要の無料アカウントでOK。※メインと同じアカウントを使うと Zwift 側の同時ログイン制限で片方が切断されることがあるため別アカウント推奨）で Zwift 公式 Relay サーバーへ認証し、メインアカウント（自動検出 Player ID: ',
    infoNoteMiddle: '）の ',
    infoNoteSuffix: ' と周囲のライダー情報をリアルタイム取得します。',
    debugLogs: 'デバッグログ',
    hideLogs: 'ログを隠す',
    showLogs: 'ログを表示',
    openLogFolder: 'ログフォルダを開く',
    clearLogs: 'クリア',
    noLogs: 'ログはまだありません',
    cells: {
      power: 'パワー',
      power3s: '3秒平均',
      power5s: '5秒ベスト',
      power1m: '1分ベスト',
      power5m: '5分ベスト',
      power20m: '20分ベスト',
      np: 'NP',
      wkg: 'W/kg',
      hr: '心拍',
      cadence: 'ケイデンス',
      rideTime: 'ライド時間'
    }
  },
  map: {
    toggleHeading: '視点切替 (ノースアップ / 3D鳥瞰 / 2D進行方向)',
    recenter: '自車位置にセンター復帰',
    toggleFollow: '自車ズーム追従 / ワールド全体俯瞰切替',
    zoomIn: 'ズームイン',
    zoomOut: 'ズームアウト',
    reloadRoute: '現在位置のコースを再読込'
  }
}

const EN: AppStrings = {
  settingsWindowTitle: 'ZOverlay Settings',
  settingsHeaderSuffix: 'Settings',
  loading: 'Loading…',
  statusText: {
    idle: 'Idle',
    connecting: 'Connecting',
    connected: 'Connected',
    error: 'Error',
    stopped: 'Stopped'
  },
  sourceNames: {
    'zwift-api': 'Zwift Live Telemetry (Relay API)',
    'zwift-udp': 'Local UDP Receiver',
    'sauce-ws': 'Sauce4Zwift Local API',
    'zwift-log': 'Zwift Local Auto Sync',
    'zwift-fit-replay': 'Zwift FIT Replay',
    mock: 'Mock Data',
    none: 'Disconnected'
  },
  widgetLabels: {
    power: 'Power',
    power3s: '3s Avg Power',
    power5s: '5s Best Power',
    power1m: '1m Best Power',
    power5m: '5m Best Power',
    power20m: '20m Best Power',
    normalizedPower: 'Normalized Power (NP)',
    rideStats: 'Ride Stats (Compact Summary)',
    wkg: 'W/kg',
    heartRate: 'Heart Rate',
    cadence: 'Cadence',
    powerZone: 'Power Zone',
    lap: 'Lap / Interval',
    groups: 'Group Gaps (Mind the Gap)',
    map: 'Interactive Map',
    wbal: "W'bal Tachometer",
    workoutGraph: 'Workout & Power/HR Graph'
  },
  tray: {
    tooltip: 'ZOverlay (Running in background / Click for Settings)',
    hideOverlay: 'Hide Overlay (Standby)',
    showOverlay: 'Show Overlay',
    enterEditMode: 'Enter Edit Mode',
    lockOverlay: 'Lock Overlay (Click-Through)',
    markLap: 'Mark Lap',
    resetRide: 'Reset Ride',
    openSettings: 'Open Settings',
    quit: 'Quit'
  },
  watcher: {
    message: 'Zwift has been detected.\nWould you like to launch ZOverlay?',
    detail:
      'Selecting "Launch" will show the HUD overlay and start connecting to Zwift.\n(The overlay will automatically hide when Zwift closes.)',
    btnLaunch: 'Launch (Yes)',
    btnDecline: 'Not This Time (No)',
    btnAlwaysAuto: 'Always Launch Automatically'
  },
  editToolbar: {
    editMode: 'Edit Mode',
    hint: 'Drag widgets to move, grab bottom-right corner to resize',
    lap: 'Lap',
    settings: 'Settings',
    lockPrefix: 'Lock'
  },
  athlete: {
    title: 'Athlete',
    description: "Used to calculate W/kg, power zones, and W'bal. Changes are saved automatically when leaving a field.",
    weight: 'Weight',
    wPrime: "W' (Anaerobic Capacity)",
    rangeSep: '–'
  },
  overlay: {
    title: 'Overlay',
    description:
      'Run Zwift in Borderless Windowed or Windowed mode (exclusive fullscreen prevents other overlays from appearing on top).',
    enterEditMode: 'Enter Edit Mode',
    lock: 'Lock Overlay',
    display: 'Target Display',
    primaryDisplay: 'Primary Display',
    primarySuffix: ' · Primary',
    gridSnap: 'Grid Snap (Edit Mode)',
    noSnap: 'No Snap',
    launchBehavior: 'When Zwift Launches',
    launchAsk: 'Ask whether to launch overlay (Ask)',
    launchAuto: 'Automatically show overlay',
    launchAlways: 'Always show overlay (even without Zwift)',
    fontFamily: 'HUD Font',
    fontDefault: 'Zwift-style Sport (Bahnschrift / Default)',
    fontHelvetica: 'Helvetica / Classic Sans',
    fontSans: 'Modern Sans (Segoe UI)',
    fontMono: 'Monospace Digital (Consolas)',
    fontSerif: 'Classic Serif (Georgia / Times)',
    currentStatus: 'Status:',
    statusEdit: 'Edit Mode',
    statusLocked: 'Locked (Click-Through)',
    autoCloseTitle: 'Automatically hide overlay when Zwift (ZwiftApp.exe) closes',
    autoCloseDesc:
      'When enabled, closing Zwift automatically hides the overlay and settings window and resets metrics for the next ride.',
    quitOnCloseTitle: 'Quit app completely when Settings window is closed',
    quitOnCloseDesc:
      'When enabled, clicking the X button on Settings exits the entire app. When disabled, the app stays in the system tray.',
    runAtLoginTitle: 'Start minimized in system tray on Windows sign-in',
    runAtLoginDesc: 'Creates a Windows Startup shortcut and waits silently in the system tray until Zwift launches.'
  },
  widgets: {
    title: 'Widgets',
    description:
      'Toggle visibility, fine-tune position (X/Y) and size (W/H) in 1px increments, and adjust background opacity or font scale. In Edit Mode, arrow keys also move the selected widget by 1px.',
    editLayout: 'Edit Layout',
    resetLayout: 'Reset Layout',
    bgOpacity: 'BG Opacity',
    fontScale: 'Font Scale',
    defaultBtn: 'Default',
    posSizeLabel: 'Position / Size (px):',
    customLabelLabel: 'Custom Label:',
    customLabelPlaceholder: 'Default if empty',
    rideStatsItemsLabel: 'Displayed Items:',
    mapTrailLabel: 'Map Trail:',
    showElevationLabel: 'Show Elevation Profile',
    trailFull: 'Full Ride',
    trail5m: 'Last 5 Minutes',
    trail3m: 'Last 3 Minutes',
    trailOff: 'Hidden',
    bulkLabel: 'Bulk Actions:',
    showAll: 'Show All',
    transparentBg: 'Transparent BG',
    defaultBg: 'Default BG'
  },
  shortcuts: {
    title: 'Global Shortcuts',
    description: 'Works even while Zwift is focused. Click a button and press a new key combination.',
    labels: {
      toggleMode: 'Toggle Lock / Edit Mode',
      toggleOverlay: 'Show / Hide Overlay',
      markLap: 'Mark Lap',
      openSettings: 'Open Settings'
    },
    errUnsupported: 'This key cannot be used',
    errNeedModifier: 'Combine with Ctrl, Alt, or Shift',
    recordingHint: 'Press a key combination… (Esc to cancel)',
    notSet: 'Not set',
    registered: 'Registered'
  },
  dataSource: {
    title: 'Data Source / Ride',
    description: 'Streams real-time telemetry and nearby riders via the Zwift Relay API (zero-latency protobuf stream).',
    lap: 'Lap',
    resetRide: 'Reset Ride',
    modeLabel: 'Telemetry Mode',
    modeLive: 'Zwift Live Telemetry (Relay API / Zero Latency)',
    emailLabel: 'Monitor Zwift Account Email',
    passwordLabel: 'Password',
    playerIdLabelPrefix: 'Target Player ID (Auto:',
    notDetected: 'Not detected',
    connectBtn: 'Connect',
    infoNotePrefix:
      'Uses the same Relay API method as Sauce for Zwift. Sign in with a separate free monitor Zwift account (no paid subscription needed; using your main account may disconnect Zwift due to single-login limits) to stream real-time telemetry for your main account (Auto-detected Player ID: ',
    infoNoteMiddle: ') including ',
    infoNoteSuffix: ' and nearby riders.',
    debugLogs: 'Debug Logs',
    hideLogs: 'Hide Logs',
    showLogs: 'Show Logs',
    openLogFolder: 'Open Log Folder',
    clearLogs: 'Clear',
    noLogs: 'No logs yet',
    cells: {
      power: 'Power',
      power3s: '3s Avg',
      power5s: '5s Best',
      power1m: '1m Best',
      power5m: '5m Best',
      power20m: '20m Best',
      np: 'NP',
      wkg: 'W/kg',
      hr: 'Heart Rate',
      cadence: 'Cadence',
      rideTime: 'Ride Time'
    }
  },
  map: {
    toggleHeading: 'Switch View (North-Up / 3D Chase / 2D Heading-Up)',
    recenter: 'Re-center on Rider',
    toggleFollow: 'Toggle Follow Rider / Full World View',
    zoomIn: 'Zoom In',
    zoomOut: 'Zoom Out',
    reloadRoute: 'Reload route at current position'
  }
}

export const STRINGS: Record<AppLanguage, AppStrings> = { ja: JA, en: EN }

export function getStrings(lang?: AppLanguage): AppStrings {
  return lang === 'en' ? EN : JA
}

export function getSourceDisplayName(sourceId: string, fallback: string, lang?: AppLanguage): string {
  return getStrings(lang).sourceNames[sourceId] ?? fallback
}
